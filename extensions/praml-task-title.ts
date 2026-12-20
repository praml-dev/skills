import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

const ENTRY = "praml-task-title";
const EMPTY_TITLE = "Task";
const MAX_TITLE_LENGTH = 40;

const skillTitles = new Map([
  ["code-review", "Code Review"],
  ["develop", "Impl"],
  ["implement", "Impl"],
  ["research", "Research"],
  ["design", "Design"],
  ["plan", "Plan"],
  ["verify", "Verify"],
]);

function inferTitle(input: string): string | undefined {
  const line = input.trimStart().split(/\r?\n/, 1)[0];
  const skill = /^\/skill:([\w-]+)(?=\s|$)/.exec(line);
  const request = line.replace(/^(?:please|bitte)\s+/i, "");
  let label: string | undefined;
  if (skill) label = skillTitles.get(skill[1]);
  else if (/^(?:code[- ]review|reviewe?)\b/i.test(request)) label = "Code Review";
  else if (/^(?:impl|implement(?:iere)?|develop|fix|behebe)\b/i.test(request)) label = "Impl";
  if (!label) return;

  // Copy only the reference, not the prompt or URL, to the terminal title.
  const ref = /(?:^|[\s(])([#!]\d{1,12})(?![\w/])/.exec(line)?.[1]
    ?? /https?:\/\/[^\s]+?\/(?:pull|issues|merge_requests)\/(\d{1,12})(?![\w/])/.exec(line)?.[1];
  if (!ref) return label;
  const number = /^[#!]/.test(ref) ? ref : `#${ref}`;
  return label === "Impl" ? `Impl: ${number}` : `${label} ${number}`;
}

function cleanTitle(value: string): string {
  const chars = Array.from(value.replace(/[\p{Cc}\p{Bidi_Control}]/gu, " ").replace(/\s+/g, " ").trim());
  return chars.length <= MAX_TITLE_LENGTH ? chars.join("") : `${chars.slice(0, MAX_TITLE_LENGTH - 1).join("").trimEnd()}…`;
}

export default function taskTitle(pi: ExtensionAPI) {
  let title = EMPTY_TITLE;
  let startupWrite: ReturnType<typeof setImmediate> | undefined;

  function setTitle(value: string, ctx: ExtensionContext) {
    if (value !== title) {
      title = value;
      pi.appendEntry(ENTRY, title);
    }
    ctx.ui.setTitle(title);
  }

  pi.on("session_start", (_event, ctx) => {
    if (ctx.mode !== "tui") return;
    const saved = ctx.sessionManager.getEntries().findLast((entry) => entry.type === "custom" && entry.customType === ENTRY);
    title = saved?.type === "custom" && typeof saved.data === "string" ? cleanTitle(saved.data) || EMPTY_TITLE : EMPTY_TITLE;
    // Pi writes its default title after binding the session's extensions.
    startupWrite = setImmediate(() => ctx.ui.setTitle(title));
  });

  pi.on("session_info_changed", (_event, ctx) => {
    if (ctx.mode === "tui") ctx.ui.setTitle(title);
  });

  pi.on("session_shutdown", () => {
    if (startupWrite) clearImmediate(startupWrite);
  });

  pi.on("input", (event, ctx) => {
    if (ctx.mode !== "tui" || event.source !== "interactive" || event.streamingBehavior) return;
    const inferred = inferTitle(event.text);
    if (inferred) setTitle(inferred, ctx);
  });

  pi.registerCommand("task-title", {
    description: "Set a short terminal task title: /task-title <title>",
    async handler(args, ctx) {
      if (ctx.mode !== "tui") return;
      const value = cleanTitle(args);
      if (value) setTitle(value, ctx);
      else ctx.ui.notify("Usage: /task-title <title>", "info");
    },
  });
}
