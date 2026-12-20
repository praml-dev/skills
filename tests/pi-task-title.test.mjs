import assert from "node:assert/strict";
import { setImmediate } from "node:timers/promises";
import { test } from "node:test";
import taskTitle from "../extensions/praml-task-title.ts";

function assistant(text, stopReason = "stop") {
  return { stopReason, content: [{ type: "text", text }] };
}

function fixture(entries = [], mode = "tui", complete = async () => assistant("Summarized task")) {
  const handlers = new Map();
  const commands = new Map();
  const titles = [];
  const requests = [];
  const ctx = {
    mode,
    model: { id: "test-model" },
    modelRegistry: {
      streamSimple: (_model, context, options) => {
        requests.push({ context, options });
        return { result: () => complete(context, options) };
      },
    },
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
    requests,
    emit,
    input: (text, options) => emit("input", { text, source: "interactive", ...options }),
    command: (value) => commands.get("task-title")(value, ctx),
  };
}

const tick = () => setImmediate();

test("summarizes the completed prompt with the selected model and stores the concise title", async () => {
  const pi = fixture();
  pi.input("/skill:implement Add password reset with expiring email links");
  assert.equal(pi.titles.at(-1), "Impl");
  assert.equal(pi.requests.length, 0);

  pi.emit("agent_settled", { aborted: false });
  await tick();
  assert.equal(pi.requests.length, 1);
  assert.match(pi.requests[0].context.messages[0].content, /Add password reset with expiring email links/);
  assert.equal(pi.requests[0].options.maxTokens, 64);
  assert.equal(pi.titles.at(-1), "Summarized task");
  assert.equal(pi.entries.at(-1).data, "Summarized task");
});

test("ignores stale summaries and explicit titles invalidate pending generation", async () => {
  let resolveFirst;
  const pi = fixture([], "tui", () => new Promise((resolve) => { resolveFirst = resolve; }));
  pi.input("Implement the first task");
  pi.emit("agent_settled", { aborted: false });
  await tick();

  pi.input("Review the second task");
  resolveFirst(assistant("Stale first task"));
  await tick();
  assert.notEqual(pi.titles.at(-1), "Stale first task");

  await pi.command("Manual task title");
  assert.equal(pi.titles.at(-1), "Manual task title");
});

test("cleans and bounds custom titles and restores the latest title on reload", async () => {
  const pi = fixture();
  await pi.command(" \u001b\u0007 Impl:\r\n Login\u202e " + "🧪".repeat(80));
  const title = pi.titles.at(-1);
  assert.equal(title, "Impl: Login " + "🧪".repeat(27) + "…");
  await pi.command("   ");
  assert.equal(pi.titles.length, 1);

  const resumed = fixture(pi.entries);
  resumed.emit("session_start", { reason: "reload" });
  await tick();
  resumed.emit("session_info_changed", { name: "Separate session name" });
  assert.deepEqual(resumed.titles, [title, title]);
  resumed.emit("session_shutdown");
});

test("fresh sessions use a neutral title and headless modes have no title side effects", async () => {
  const fresh = fixture();
  fresh.emit("session_start");
  await tick();
  assert.deepEqual(fresh.titles, ["Task"]);
  assert.deepEqual(fresh.entries, []);

  for (const mode of ["rpc", "json", "print"]) {
    const pi = fixture([], mode);
    pi.emit("session_start");
    pi.input("Implement #23");
    pi.emit("agent_settled", { aborted: false });
    await pi.command("My task");
    await tick();
    assert.deepEqual(pi.titles, []);
    assert.deepEqual(pi.entries, []);
    assert.deepEqual(pi.requests, []);
  }
});

test("summarizes the latest interactive follow-up and ignores extension messages", async () => {
  const pi = fixture();
  pi.input("Implement an account settings page");
  pi.input("Review the accessibility of the settings page", { streamingBehavior: "followUp" });
  pi.input("Ignore this extension message", { source: "extension" });
  pi.emit("agent_settled", { aborted: false });
  await tick();
  assert.equal(pi.requests.length, 1);
  assert.match(pi.requests[0].context.messages[0].content, /Review the accessibility/);
  assert.doesNotMatch(pi.requests[0].context.messages[0].content, /Ignore this extension message/);
});

test("summarizes cancelled runs", async () => {
  const pi = fixture();
  pi.input("Implement the login flow");
  pi.emit("agent_settled", { aborted: true });
  await tick();
  assert.equal(pi.requests.length, 1);
  assert.equal(pi.titles.at(-1), "Summarized task");
});

test("summary failures leave the inferred title unchanged", async () => {
  const pi = fixture([], "tui", async () => { throw new Error("offline"); });
  pi.input("Review #42");
  pi.emit("agent_settled", { aborted: false });
  await tick();
  assert.equal(pi.titles.at(-1), "Code Review #42");
});
