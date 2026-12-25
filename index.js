/* dsh-miemie-subagentsidebar v0.1.0 — MIT License. Bundled host plugin (self-contained). */

// src/host/process-activity.ts
var PROCESS_WINDOW_EVENTS = 400;
var PROCESS_DETAIL_MAX_CHARS = 160;
var PROCESS_TEXT_MAX_CHARS = 400;
function activityOf(name2) {
  if (name2 === "read")
    return "read";
  if (name2 === "read_image")
    return "readImage";
  if (name2 === "grep" || name2 === "glob" || name2.endsWith("_inspect"))
    return "search";
  if (name2 === "write")
    return "write";
  if (name2 === "edit" || name2 === "apply_patch")
    return "edit";
  if ([
    "bash",
    "pwsh",
    "exec_command",
    "write_stdin"
  ].includes(name2) || name2.startsWith("terminal_")) {
    return "commands";
  }
  if (name2 === "run_code")
    return "code";
  if (name2 === "web_search")
    return "webSearch";
  if (name2 === "web_fetch")
    return "webFetch";
  if (name2 === "subagent" || name2.startsWith("subagent_"))
    return "subagents";
  if ([
    "todo_write",
    "create_goal",
    "update_goal",
    "get_goal"
  ].includes(name2)) {
    return "plan";
  }
  if (name2 === "ask_user_question" || name2 === "request_user_input")
    return "questions";
  return "tools";
}
var LIVE_TOOL_DETAIL_KEYS = [
  "title",
  "description",
  "objective",
  "task",
  "task_name",
  "name",
  "question",
  "questions",
  "prompt",
  "message",
  "command",
  "cmd",
  "queries",
  "query",
  "pattern",
  "url",
  "uri",
  "file_path",
  "path",
  "target",
  "action",
  "status"
];
var SEGMENTER = typeof Intl !== "undefined" && typeof Intl.Segmenter === "function" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : void 0;
function graphemes(text) {
  if (SEGMENTER === void 0)
    return Array.from(text);
  return Array.from(SEGMENTER.segment(text), (part) => part.segment);
}
function normalizeDetail(value) {
  const flat = (typeof value === "string" ? value : Array.isArray(value) && value.every((item) => typeof item === "string") ? value.join(", ") : "").replace(/\s+/g, " ").trim();
  const chars = graphemes(flat);
  if (chars.length <= PROCESS_DETAIL_MAX_CHARS)
    return flat;
  return `${chars.slice(0, PROCESS_DETAIL_MAX_CHARS - 1).join("").trimEnd()}\u2026`;
}
function questionDetail(value) {
  if (!Array.isArray(value))
    return "";
  for (const item of value) {
    if (item === null || typeof item !== "object")
      continue;
    const detail = normalizeDetail(item.question);
    if (detail !== "")
      return detail;
  }
  return "";
}
function liveToolDetail(name2, argsRaw) {
  let args;
  try {
    args = JSON.parse(argsRaw);
  } catch {
    return normalizeDetail(name2);
  }
  if (args === null || typeof args !== "object")
    return normalizeDetail(name2);
  const record = args;
  for (const key of LIVE_TOOL_DETAIL_KEYS) {
    if (!(key in record))
      continue;
    const value = record[key];
    const detail = key === "questions" ? questionDetail(value) : normalizeDetail(value);
    if (detail !== "")
      return detail;
  }
  return normalizeDetail(name2);
}
function contentText(content) {
  if (!Array.isArray(content))
    return void 0;
  const parts = [];
  for (const block of content) {
    if (block === null || typeof block !== "object")
      continue;
    const candidate = block;
    if (candidate.type === "text" && typeof candidate.text === "string") {
      parts.push(candidate.text);
    }
  }
  return parts.length > 0 ? parts.join("\n") : void 0;
}
function announcedCalls(content) {
  if (!Array.isArray(content))
    return [];
  const found = [];
  for (const block of content) {
    if (block === null || typeof block !== "object")
      continue;
    const candidate = block;
    if (candidate.type !== "tool-call" && candidate.type !== "tool_use")
      continue;
    const rawId = candidate.id ?? candidate.callId;
    if (typeof rawId !== "string" || typeof candidate.name !== "string")
      continue;
    found.push({
      callId: rawId,
      name: candidate.name,
      args: typeof candidate.arguments === "string" ? candidate.arguments : ""
    });
  }
  return found;
}
function resultCallId(data) {
  const message = data.message;
  for (const candidate of [
    data.callId,
    message?.source?.callId,
    message?.toolCallId,
    data.toolCallId
  ]) {
    if (typeof candidate === "string" && candidate !== "")
      return candidate;
  }
  return void 0;
}
function summarize(calls, live) {
  const counts = /* @__PURE__ */ new Map();
  let running;
  let preparing;
  let runningDetail = "";
  let runningSeq = -Infinity;
  const ordered = calls.slice().sort((left, right) => left.seq - right.seq);
  for (const call of ordered) {
    const kind = activityOf(call.name);
    counts.set(kind, (counts.get(kind) ?? 0) + 1);
    if (call.settled || !live)
      continue;
    if (call.seq < runningSeq)
      continue;
    runningSeq = call.seq;
    running = kind;
    preparing = call.preparing ? true : void 0;
    runningDetail = call.preparing ? kind === "tools" ? call.name : "" : liveToolDetail(call.name, call.args);
  }
  const ranked = [...counts].map(([kind, count]) => ({ kind, count }));
  ranked.sort((left, right) => right.count - left.count);
  return {
    counts: ranked,
    ...running === void 0 ? {} : { running },
    runningDetail,
    ...preparing === true ? { preparing: true } : {}
  };
}
function truncateText(text) {
  const chars = graphemes(text);
  if (chars.length <= PROCESS_TEXT_MAX_CHARS)
    return text;
  return `${chars.slice(0, PROCESS_TEXT_MAX_CHARS - 1).join("").trimEnd()}\u2026`;
}
function openRange() {
  return {
    calls: [],
    ids: /* @__PURE__ */ new Set()
  };
}
function addCall(range, call) {
  if (range.ids.has(call.callId))
    return;
  range.calls.push(call);
  range.ids.add(call.callId);
}
function foldProcess(events, options) {
  const live = options.live;
  const maxEvents = Math.max(1, options.maxEvents ?? PROCESS_WINDOW_EVENTS);
  let range = openRange();
  let answer;
  let answerLive = false;
  const settled = /* @__PURE__ */ new Set();
  let latestText;
  let lastEventTime;
  let crossed = 0;
  for (let index = events.length - 1, scanned = 0; index >= 0; index -= 1) {
    if (scanned >= maxEvents)
      break;
    const event = events[index];
    if (event === void 0)
      continue;
    scanned += 1;
    lastEventTime ??= event.time;
    const { type, data } = event;
    if (type === "tool/result") {
      const callId = resultCallId(data);
      if (callId !== void 0)
        settled.add(callId);
      continue;
    }
    if (type === "tool/call") {
      const callId = typeof data.callId === "string" && data.callId !== "" ? data.callId : `anon-${event.seq}`;
      addCall(range, {
        callId,
        name: typeof data.name === "string" ? data.name : "tool",
        args: typeof data.arguments === "string" ? data.arguments : "",
        seq: event.seq,
        settled: settled.has(callId),
        preparing: false
      });
      continue;
    }
    if (type !== "assistant/message" && type !== "user/message")
      continue;
    const message = type === "assistant/message" ? data.message : void 0;
    if (message !== void 0) {
      for (const announced of announcedCalls(message.content)) {
        const isSettled = settled.has(announced.callId);
        addCall(range, {
          callId: announced.callId,
          name: announced.name,
          args: announced.args,
          seq: event.seq,
          settled: isSettled,
          preparing: !isSettled
        });
      }
    }
    const text = message === void 0 ? void 0 : contentText(message.content);
    if (text !== void 0)
      latestText ??= text;
    if (type !== "user/message" && text === void 0)
      continue;
    if (range.calls.length > 0) {
      answer = range.calls;
      answerLive = crossed === 0;
      break;
    }
    crossed += 1;
    if (crossed > 1)
      break;
    range = openRange();
  }
  const calls = answer ?? range.calls;
  const newest = answer === void 0 ? crossed === 0 : answerLive;
  return {
    current: summarize(calls, live && newest),
    ...latestText === void 0 ? {} : {
      text: truncateText(latestText)
    },
    ...lastEventTime === void 0 ? {} : { lastEventTime }
  };
}

// src/host/live-route.ts
var ROUTE_PATH = "/miemie-subagentsidebar/live";
var SIDE_LABEL_PREFIX = "Side: ";
var ROOT_ID_PATTERN = /^[A-Za-z0-9._:-]{1,200}$/;
function mountLiveRoute(ctx, webServer) {
  const folds = /* @__PURE__ */ new Map();
  return webServer.register({
    kind: "exact",
    path: ROUTE_PATH,
    handler: async (request, response) => {
      if (request.method !== "GET") {
        response.writeHead(405, { allow: "GET" });
        response.end();
        return;
      }
      try {
        const url = new URL(request.url ?? "/", "http://127.0.0.1");
        const rootSessionId = url.searchParams.get("rootSessionId") ?? "";
        if (!ROOT_ID_PATTERN.test(rootSessionId)) {
          sendJson(response, 400, { error: "invalid rootSessionId" });
          return;
        }
        const subagents = ctx.get("subagents");
        const sessions = ctx.get("sessions");
        if (subagents?.listDescendants === void 0 || sessions?.get === void 0) {
          sendJson(response, 503, { error: "subagents or sessions service unavailable" });
          return;
        }
        const signal = AbortSignal.timeout(15e3);
        let descendants;
        try {
          descendants = await subagents.listDescendants(rootSessionId, signal);
        } catch (error) {
          sendJson(response, 502, { error: error instanceof Error ? error.message : String(error) });
          return;
        }
        const tree = /* @__PURE__ */ new Set([rootSessionId]);
        for (const entry of descendants) {
          if (typeof entry["id"] === "string") tree.add(entry["id"]);
        }
        for (const key of folds.keys()) {
          if (!tree.has(key)) folds.delete(key);
        }
        const live = {};
        const foldInto = (sessionId, running) => {
          const view = running === void 0 ? {} : { running };
          try {
            const session = sessions.get?.(sessionId);
            const events = session?.snapshotEvents?.() ?? [];
            const length = events.length;
            const lastSeq = length === 0 ? -1 : events[length - 1].seq;
            const cached = folds.get(sessionId);
            if (cached !== void 0 && cached.length === length && cached.lastSeq === lastSeq && cached.running === running) {
              live[sessionId] = cached.view;
              return;
            }
            const fold = foldProcess(events, { live: running !== false });
            if (fold.current.counts.length > 0 || fold.current.running !== void 0) view.summary = fold.current;
            if (fold.text !== void 0) view.text = fold.text;
            if (fold.lastEventTime !== void 0) view.lastEventTime = fold.lastEventTime;
            folds.set(sessionId, { length, lastSeq, running, view });
          } catch {
          }
          live[sessionId] = view;
        };
        foldInto(rootSessionId, void 0);
        for (const entry of descendants) {
          if (entry["kind"] !== "child") continue;
          const label = typeof entry["label"] === "string" ? entry["label"] : "";
          if (label.startsWith(SIDE_LABEL_PREFIX)) continue;
          const id = entry["id"];
          if (typeof id !== "string") continue;
          foldInto(id, entry["activity"] === "running");
        }
        sendJson(response, 200, { live });
      } catch (error) {
        sendJson(response, 500, { error: error instanceof Error ? error.message : String(error) });
      }
    }
  });
}
function sendJson(response, status, value) {
  response.writeHead(status, { "cache-control": "no-store", "content-type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(value));
}

// src/host/index.ts
var name = "dsh-miemie-subagentsidebar";
function apply(ctx) {
  ctx.inject(["webServer"], (host) => {
    const webServer = host.webServer;
    if (webServer === void 0) return;
    ctx.effect(() => mountLiveRoute(ctx, webServer), `${name}: live route`);
  });
}
export {
  apply,
  name
};
