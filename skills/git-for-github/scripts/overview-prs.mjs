// Read-only GitHub metadata adapter for the task overview.
const fields = 'number url state merged mergedAt headRefName headRepository { nameWithOwner }';

export async function overviewPRs(prs, run) {
  const groups = new Map();
  for (const pr of prs) {
    const key = pr.repo.toLowerCase();
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(pr);
  }
  const batches = [];
  for (const [repo, items] of groups) {
    for (let i = 0; i < items.length; i += 50) batches.push([repo, items.slice(i, i + 50)]);
  }
  const results = new Map();
  // Cap concurrent requests, independent of how many repositories are linked.
  for (let i = 0; i < batches.length; i += 4) {
    await Promise.all(batches.slice(i, i + 4).map(async ([repo, items]) => {
      const [owner, name] = repo.split('/');
      const aliases = items.map(pr => `p${pr.number}: pullRequest(number: ${pr.number}) { ${fields} }`);
      const query = `query { repository(owner: ${JSON.stringify(owner)}, name: ${JSON.stringify(name)}) {
        nameWithOwner ${aliases.join(' ')}
      } }`;
      try {
        const stdout = await run('gh', ['api', '--hostname', 'github.com', 'graphql', '-f', 'query=' + query])
          .catch(error => error.stdout || '');
        // GraphQL can return good aliases alongside an error for another alias.
        const { data } = JSON.parse(stdout);
        const repository = data?.repository;
        if (repository?.nameWithOwner?.toLowerCase() !== repo) return;
        for (const pr of items) {
          const info = repository['p' + pr.number];
          if (info?.number !== pr.number || info.url?.toLowerCase() !== pr.url.toLowerCase()) continue;
          let symbol = '❓';
          if (info.merged === true && info.state === 'MERGED' && Number.isFinite(Date.parse(info.mergedAt))) symbol = '✅';
          if (info.merged === false && info.mergedAt === null) {
            if (info.state === 'OPEN') symbol = '🔍';
            if (info.state === 'CLOSED') symbol = '❌';
          }
          const headRepo = info.headRepository?.nameWithOwner;
          const head = typeof headRepo === 'string' && /^[\w.-]+\/[\w.-]+$/.test(headRepo)
            && typeof info.headRefName === 'string' && info.headRefName
            ? { host: 'github.com', repo: headRepo, ref: 'refs/heads/' + info.headRefName } : null;
          results.set(pr.key, { symbol, head });
        }
      } catch {
        // A missing CLI, expired credentials, timeout or provider failure is not proof of status.
      }
    }));
  }
  return results;
}
