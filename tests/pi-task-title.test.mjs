import assert from "node:assert/strict";
import { setImmediate } from "node:timers/promises";
import { test } from "node:test";
import taskTitle from "../extensions/praml-task-title.ts";

function fixture(entries = [], mode = "tui") {
  const handlers = new Map();
  const commands = new Map();
  const titles = [];
  const ctx = {
    mode,
    sessionManager: { getEntries: () => entries },
    ui: { setTitle: (value) => titles.push(value), notify: () => {} },
  };
  taskTitle({
    on: (name, handler) => handlers.set(name, handler),
    registerCommand: (name, command) => commands.set(name, command.handler),
    appendEntry: (customType, data) => entries.push({ type: "custom", customType, data }),
  });
  const emit = (event, data) => handlers.get(event)?.(data, ctx);
  return {
    titles,
    entries,
    emit,
    input: (text, options) => emit("input", { text, source: "interactive", ...options }),
    command: (value) => commands.get("task-title")(value, ctx),
  };
}

test("derives short task titles and keeps them through follow-ups, completion and cancellation", () => {
  const pi = fixture();
  assert.equal(pi.input("/skill:code-review #123 for an internal change"), undefined);
  assert.equal(pi.input("Review https://github.com/acme/example/pull/456"), undefined);
  pi.input("/skill:implement #78");
  pi.input("Bitte implementiere #90");
  pi.input("/skill:develop");
  pi.input("What about the tests?");
  pi.input("Review #11", { streamingBehavior: "followUp" });
  pi.input("Review #12", { source: "extension" });
  pi.emit("agent_end");
  pi.emit("agent_settled", { aborted: false });
  pi.emit("agent_settled", { aborted: true });
  assert.deepEqual(pi.titles, ["Code Review #123", "Code Review #456", "Impl: #78", "Impl: #90", "Impl"]);
  assert.deepEqual(pi.entries.map((entry) => entry.data), pi.titles);
});

test("cleans and bounds custom titles and restores the latest title on reload", async () => {
  const pi = fixture();
  pi.input("/skill:research #42");
  await pi.command(" \u001b\u0007 Impl:\r\n Login\u202e " + "🧪".repeat(80));
  const title = pi.titles.at(-1);
  assert.equal(title, "Impl: Login " + "🧪".repeat(27) + "…");
  await pi.command("   ");
  assert.equal(pi.titles.length, 2);

  const resumed = fixture(pi.entries);
  resumed.emit("session_start", { reason: "reload" });
  await setImmediate();
  resumed.emit("session_info_changed", { name: "Separate session name" });
  assert.deepEqual(resumed.titles, [title, title]);
  resumed.emit("session_shutdown");
  assert.deepEqual(resumed.titles, [title, title]);
});

test("a fresh session has a neutral title and headless modes have no title side effects", async () => {
  const fresh = fixture();
  fresh.emit("session_start");
  await setImmediate();
  assert.deepEqual(fresh.titles, ["Task"]);
  assert.deepEqual(fresh.entries, []);

  for (const mode of ["rpc", "json", "print"]) {
    const pi = fixture([], mode);
    pi.emit("session_start");
    pi.input("Review #23");
    await pi.command("My task");
    await setImmediate();
    assert.deepEqual(pi.titles, []);
    assert.deepEqual(pi.entries, []);
  }
});
