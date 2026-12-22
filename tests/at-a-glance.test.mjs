import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { refresh } from '../skills/at-a-glance/scripts/refresh.mjs';
import { overviewPRs } from '../skills/git-for-github/scripts/overview-prs.mjs';

const github = 'https://github.com/acme/source';
const git = (root, ...args) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const task = (id, fields = '', body = '') => `---\nx-taskid: "${id}"\n${fields}---\n\n${body}\n`;
const row = (md, id, key = 'alpha') => md.split('\n').find(l => l.includes(`[${id} – `) && l.includes(` · ${key} · `));
const meta = md => JSON.parse(md.match(/^<!-- at-a-glance-meta (.+) -->$/m)[1]);
const time = new Date('2026-04-04T10:00:00Z');

function fixture(t) {
  const base = mkdtempSync(join(tmpdir(), 'at-a-glance-'));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const root = join(base, 'project');
  function put(path, data) {
    const to = join(root, path);
    mkdirSync(dirname(to), { recursive: true });
    writeFileSync(to, data);
  }
  function init(where, remote) {
    mkdirSync(where, { recursive: true });
    git(where, 'init', '-b', 'main');
    git(where, 'config', 'user.name', 'Overview Test');
    git(where, 'config', 'user.email', 'overview@example.invalid');
    git(where, 'config', 'commit.gpgsign', 'false');
    git(where, 'config', 'core.hooksPath', '/dev/null');
    if (remote) git(where, 'remote', 'add', 'origin', remote);
  }
  const source = join(base, 'source');
  init(root, 'git@github.com:praml-dev/project.git');
  init(source, 'git@github.com:acme/source.git');
  git(source, 'commit', '--allow-empty', '-m', 'source');
  put('AGENTS.md', '# Test registry\n');
  put('project.md', '# Project\n');
  put('bundles/pilot/project.md', '# Pilot\n');
  put('projects.yaml', `version: 1
projects:
  alpha:
    docs: .
    repositories:
      source:
        url: git@github.com:acme/source.git
  pilot:
    docs: bundles/pilot
    repositories:
      fixture:
        provider: local-fixture
        checkout: fixture
`);
  put('repositories/source.md', '---\nx-giturl: git@github.com:acme/source.git\n---\n');
  put('bundles/pilot/repositories/fixture.md', '---\ntitle: Fixture\n---\n');
  put('tasks/0001-done/task.md', task('0001', 'title: Original\nx-taskstate: done\n', `${github}/pull/7/files#diff-example`));
  put('tasks/0002-cancel/task.md', task('0002', 'x-taskstate: cancelled\n'));
  put('tasks/0003-open/task.md', task('0003', `title: 'Active [with] _markup_'
x-taskstate: in-progress
resource: ${github}/pull/8?tab=files
x-taskrepositories:
  - repository: /repositories/source.md
    branch: refs/heads/stale
`, `[duplicate](${github}/pull/8#issuecomment-99) ${github}/pull/9. ${github}/issues/10`));
  put('tasks/0003-open/notes/task.md', task('0090', 'x-taskstate: done\n'));
  put('tasks/archive/0091-archived/task.md', task('0091', 'x-taskstate: done\n'));
  put('bundles/pilot/tasks/0003-untitled/task.md', `---
x-taskrepositories:
  - repository: /repositories/fixture.md
    branch: refs/heads/local
---
`);
  function commit() {
    git(root, 'add', '--all');
    git(root, 'commit', '-m', 'Test snapshot');
    return git(root, 'rev-parse', 'HEAD');
  }
  commit();
  const output = join(root, 'AT_A_GLANCE.md');
  const read = () => readFileSync(output, 'utf8');
  const queried = [];
  const lookups = [];
  const ref = (repo, name) => ({ host: 'github.com', repo, ref: 'refs/heads/' + name });
  const provider = new Map([
    [7, { symbol: '🔍', head: ref('acme/source', 'finished') }],
    [8, { symbol: '🔍', head: ref('fork/source', 'active') }],
    [9, { symbol: '❌', head: ref('acme/source', 'stale') }],
  ]);
  const live = new Map([['acme/source', new Set(['refs/heads/finished', 'refs/heads/topic/refs/heads/stale'])],
    ['fork/source', new Set(['refs/heads/active'])]]);
  const options = { cwd: root, now: () => time,
    async lookupPRs(prs) {
      queried.push(prs.map(p => p.number));
      return new Map(prs.filter(p => provider.has(p.number)).map(p => [p.key, provider.get(p.number)]));
    },
    async lookupRefs(_, branch, refs) {
      lookups.push([branch.repo, refs]);
      if (!live.has(branch.repo)) throw new Error('simulated unavailable remote');
      return live.get(branch.repo);
    } };
  return { root, source, output, put, init, read, commit, queried, lookups, provider, live, options };
}

test('pins committed canonical tasks, verifies exact refs in the correct fork, and renders once', async t => {
  const f = fixture(t);
  const pinned = git(f.root, 'rev-parse', 'HEAD');
  f.put('tasks/0003-open/task.md', task('0003', 'title: Staged title\nx-taskstate: done\n'));
  git(f.root, 'add', '--', 'tasks/0003-open/task.md');
  f.put('tasks/0003-open/task.md', task('0003', 'title: Unstaged title\nx-taskstate: done\n'));
  const staged = git(f.root, 'rev-parse', ':tasks/0003-open/task.md');
  assert.equal((await refresh({ ...f.options, cwd: f.source, check: true })).status, 'would-update');
  assert.equal(existsSync(f.output), false);
  f.queried.length = f.lookups.length = 0;
  const result = await refresh(f.options);
  assert.equal(result.status, 'updated');
  assert.equal(result.revision, pinned);
  assert.equal(git(f.root, 'rev-parse', ':tasks/0003-open/task.md'), staged);
  assert.deepEqual(result.tasks, { total: 4, open: 2, cancelled: 1, done: 1 });
  assert.deepEqual(result.branches, { verified: 2, absent: 1, unverified: 1, checked_at: '2026-04-04T10:00:00Z' });
  assert.deepEqual(f.queried, [[7, 8, 9]]);
  assert.deepEqual(f.lookups, [['acme/source', ['refs/heads/finished', 'refs/heads/stale']], ['fork/source', ['refs/heads/active']]]);
  const md = f.read();
  assert.match(md, /- \[ \] \[0003 – Active \\\[with\\\] \\_markup\\_\].*In progress/);
  assert.match(md, /0003 – 0003-untitled.*pilot · Unknown status \(missing\)/);
  assert.match(md, /## Cancelled \(1\)\n\n- \[ \] \[0002/);
  assert.match(md, /## Done \(1\)\n\n- \[x\] \[0001/);
  assert.ok(row(md, '0001').includes(`[#7](${github}/pull/7) 🔍`));
  assert.ok(row(md, '0003').includes(`[#8](${github}/pull/8) 🔍, [#9](${github}/pull/9) ❌ · Branches: [active](https://github.com/fork/source/tree/active)`));
  assert.doesNotMatch(md, /Staged|Unstaged|0090|0091|#10\]|tree\/stale|tree\/local/);
  assert.deepEqual(meta(md).tasks, result.tasks);
});

test('prunes confirmed-absent done branches, reopens from current state, and skips provenance-only rewrites', async t => {
  const f = fixture(t);
  await refresh(f.options);
  f.commit();
  const initial = f.read();
  assert.equal((await refresh({ ...f.options, now: () => new Date('2026-04-05') })).status, 'unchanged');
  assert.equal(f.read(), initial);
  assert.equal(git(f.root, 'status', '--porcelain'), '');
  f.put('tasks/0001-done/task.md', task('0001', 'title: Edited\nx-taskstate: done\n', `${github}/pull/10`));
  f.provider.set(7, { ...f.provider.get(7), symbol: '✅' });
  f.live.set('acme/source', new Set());
  f.commit();
  const outcome = await refresh(f.options);
  assert.equal(outcome.status, 'updated');
  assert.match(row(f.read(), '0001'), /\[#7\].*✅$/);
  assert.doesNotMatch(row(f.read(), '0001'), / · Branches: /);
  assert.deepEqual(outcome.gaps.carriedNotLive.targets, [{ repo: 'github.com/acme/source', ref: 'refs/heads/finished' }]);
  assert.deepEqual(f.queried.at(-1), [7, 8, 9]);
  f.put('tasks/0001-done/task.md', task('0001', 'title: Reopened\nx-taskstate: ready\n', `${github}/pull/10`));
  f.put('tasks/0003-open/task.md', task('0003', 'title: Newly done\nx-taskstate: done\n'));
  f.commit();
  await refresh(f.options);
  assert.match(row(f.read(), '0001'), /- \[ \] \[0001 – Reopened\].*Ready.*\[#10\].*❓/);
  assert.match(row(f.read(), '0003'), /- \[x\] \[0003 – Newly done\]/);
  assert.doesNotMatch(f.read(), /\[#7\]/);
});

test('retains carried done branches when remote verification is unavailable', async t => {
  const f = fixture(t);
  await refresh(f.options);
  f.commit();
  const initialRow = row(f.read(), '0001');
  const result = await refresh({ ...f.options, async lookupRefs() { throw new Error('simulated unavailable remote'); } });
  assert.equal(result.status, 'updated');
  assert.equal(row(f.read(), '0001'), initialRow);
  assert.deepEqual(result.gaps.carriedNotLive.targets, [{ repo: 'github.com/acme/source', ref: 'refs/heads/finished' }]);
});

test('reports failed remote observations as unverified, not absent', async t => {
  const f = fixture(t);
  f.live.clear();
  f.provider.clear();
  const result = await refresh(f.options);
  assert.deepEqual(result.prs, { checked: 0, total: 3 });
  assert.equal(result.gaps.unverifiedPRs.length, 3);
  assert.deepEqual(result.branches, { verified: 0, absent: 0, unverified: 2, checked_at: '2026-04-04T10:00:00Z' });
  assert.doesNotMatch(f.read(), / · Branches: /);
});

test('resolves registry, explicit path and source worktrees, but refuses an unregistered checkout', async t => {
  const f = fixture(t);
  const linked = join(dirname(f.root), 'worktrees', 'source-linked');
  git(f.source, 'worktree', 'add', '--detach', linked, 'HEAD');
  assert.equal((await refresh({ ...f.options, cwd: linked, check: true })).path, f.output);
  assert.equal((await refresh({ ...f.options, cwd: join(f.root, 'tasks'), check: true })).path, f.output);
  git(f.source, 'remote', 'set-url', 'origin', 'git@github.com:wrong/repo.git');
  await assert.rejects(refresh({ ...f.options, cwd: linked, check: true }), /not registered/);
  assert.equal((await refresh({ ...f.options, cwd: linked, registry: f.root, check: true })).status, 'would-update');
  assert.equal(existsSync(f.output), false);
});

test('refuses symlinks, unmarked files, dirty output, incomplete bundles and a moved HEAD', async t => {
  const f = fixture(t);
  const target = join(f.root, 'project.md');
  symlinkSync(target, f.output);
  await assert.rejects(refresh(f.options), /Uncommitted changes|symlink/);
  assert.equal(readFileSync(target, 'utf8'), '# Project\n');
  rmSync(f.output);
  f.put('AT_A_GLANCE.md', 'handwritten\n');
  f.commit();
  await assert.rejects(refresh(f.options), /unmarked/);
  f.put('AT_A_GLANCE.md', 'unrelated edit\n');
  await assert.rejects(refresh(f.options), /Uncommitted changes/);
  assert.equal(f.read(), 'unrelated edit\n');
  rmSync(f.output);
  f.commit();
  await assert.rejects(refresh({ ...f.options, async lookupPRs() {
    git(f.root, 'commit', '--allow-empty', '-m', 'Concurrent change');
    return new Map();
  } }), /HEAD changed/);
  assert.equal(existsSync(f.output), false);
  rmSync(join(f.root, 'bundles/pilot/tasks'), { recursive: true });
  f.commit();
  await assert.rejects(refresh(f.options), /Unreadable task directory/);
  assert.equal(existsSync(f.output), false);
});

test('GitHub batches PRs and uses explicit merge metadata, including partial responses', async () => {
  const prs = [7, 8, 9, 10, 11].map(number => ({ repo: 'acme/source', key: `pr${number}`, number, url: `${github}/pull/${number}` }));
  const info = (n, fields) => ({ number: n, url: `${github}/pull/${n}`, ...fields });
  let calls = 0;
  const output = await overviewPRs(prs, async (command, args) => {
    calls++;
    assert.equal(command, 'gh');
    assert.deepEqual(args.slice(0, 4), ['api', '--hostname', 'github.com', 'graphql']);
    assert.match(args.at(-1), /p7: pullRequest\(number: 7\).*merged mergedAt headRefName/);
    const repository = { nameWithOwner: 'Acme/Source',
      p7: info(7, { merged: true, mergedAt: '2026-04-04T10:00:00Z', state: 'MERGED' }),
      p8: info(8, { merged: false, mergedAt: null, state: 'CLOSED' }),
      p9: info(9, { merged: false, mergedAt: null, state: 'OPEN', headRefName: 'a', headRepository: { nameWithOwner: 'fork/source' } }),
      p10: info(10, { state: 'CLOSED' }), p11: null };
    throw Object.assign(new Error('one inaccessible alias'), { stdout: JSON.stringify({ data: { repository }, errors: [{}] }) });
  });
  assert.equal(calls, 1);
  assert.deepEqual([...output.values()].map(x => x.symbol), ['✅', '❌', '🔍', '❓']);
  assert.deepEqual(output.get('pr9').head, { host: 'github.com', repo: 'fork/source', ref: 'refs/heads/a' });
  assert.equal(output.has('pr11'), false);
  assert.equal((await overviewPRs(prs, async () => { throw new Error('offline'); })).size, 0);
});
