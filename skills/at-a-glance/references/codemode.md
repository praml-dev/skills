# Compact execution in Pi

Use `codemode` when available (Pi: `pi --tools +codemode`). Discover only the tool signatures needed with `api`. No settings changes or installation are part of this skill. On an agent without Codemode, use equivalent batched Git/shell calls with compact output.

1. In one Codemode call, collect and validate destination evidence. Pin the registry commit. Enumerate canonical paths with `git ls-tree`; batch blob reads (`git cat-file --batch` or an equivalent loop in one shell call). Extract only project keys, task IDs, titles, states, PR targets and repository bindings. Keep the records in the sandbox, not in `text()`. If splitting calls, use `store` for compact structured values under a revision-scoped key; never put full records, raw remote output or credentials in the store.
2. Run the history helper and authorized provider lookups through Codemode too. Deduplicate PR requests by repository/number and collect remote refs once per repository, with bounded parallelism and per-result error handling. Check `exit_code` and `truncated` before using shell output. Use the same pinned revision throughout. If a necessary input is missing or truncated, retry in smaller batches or stop; a failed provider check means unverified, not deleted.
3. Compute the effective states, metadata, Markdown and checks inside Codemode. Compare to the committed snapshot: ignore the source revision and check time when deciding whether anything substantive changed. Keep existing provenance if the rendered rows, effective counts, metadata schema and branch outcomes are unchanged. Otherwise stamp the pinned commit and actual verification time in UTC. After the write guards in the skill, pass the finished Markdown directly to the write tool. Return only the destination, counts, change/no-change result, and concise errors or verification gaps. Inspect and publish the resulting diff under registry rules, without printing the entire document to the model.

The bundled history helper needs Python 3.9+ and Git. It scans regular canonical task records on the registry's first-parent history using one raw log and one batched object read, not one Git call per commit or per task. Required arguments are the verified registry root, full pinned commit ID and one `project=docs` per catalogued project. Execute the helper only from the loaded skill's trusted files. Example for the batched tool call (adapt input values and tool signatures to the session):

```js
const quote = s => "'" + s.replace(/'/g, "'\\''") + "'";
const args = [helperPath, root, revision, ...projects.map(p => p.key + "=" + p.docs)];
const r = await tools.bash({command: "python3 " + args.map(quote).join(" "), timeout: 60});
if (r.exit_code !== 0 || r.truncated) throw new Error("Committed task history could not be verified");
const historicalDone = JSON.parse(r.output);
store("at-a-glance:history:" + revision, historicalDone);
return {historyKeys: historicalDone.length};
```

If Python is unavailable, the equivalent is to batch Git reads across first-parent snapshots, extracting only the matching canonical `x-taskid` and `x-taskstate` frontmatter fields. Do not silently substitute the current state or PR history.
