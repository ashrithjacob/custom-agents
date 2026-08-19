# Agent Harness — Design Learnings

Reference notes for a fork of [`pi`](https://github.com/earendil-works/pi), building a
**general-purpose customisable agent** (report generation, research, data workflows),
not a coding agent.

Sources studied:

| Repo | Link | What it is |
|---|---|---|
| `pi` | https://github.com/earendil-works/pi | Our fork base. Compact, readable TS harness. |
| `dsh` (deepseek-harness) | https://github.com/deepseek-ai/deepseek-harness | Plugin-graph architecture. 248 packages, everything swappable. |
| `opencode` | https://github.com/anomalyco/opencode | Effect-TS service graph. Strongest caching and permission model. |
| `prime-agent` | https://github.com/PrimeIntellect-ai/prime-agent | Heavy fork of `pi`. Persistent IPython kernel, long-running work. |
| `tau` | https://github.com/huggingface/tau | Python implementation inspired by `pi`. ~2k-line core. |
| `agent-clip` | https://github.com/epiral/agent-clip | Go. Single `run()` tool, Unix-style. Source of the article below. |

The article: "CLI is all agents need" (agent-clip author) — the source for Part 3.

This document is written for two readers:

- **A developer** deciding what to build next.
- **An AI agent** working in this repo, which should treat these as house rules.

Each rule has a short reason and a concrete example. When a rule and a deadline conflict,
the rule usually wins — most of these are cheap now and expensive to retrofit.

---

## 0. What we forked and why

| Package | Keep? | Why |
|---|---|---|
| `packages/ai` | **Keep** | 15 provider protocols including Bedrock Converse and Vertex. Enterprise/healthcare clients get their Anthropic access through AWS/GCP, not direct. |
| `packages/agent` | **Keep** | The loop plus `harness/` (sessions, compaction, skills). ~500 lines for the harness core — small enough to own. |
| `packages/protocol`, `server`, `client` | **Keep** | A scheduled report agent is a service, not a terminal session. Transport is not optional. |
| `packages/telemetry`, `evals` | **Keep** | Scaffolding for the verification layer, which is the actual product. |
| `packages/session-backends/sqlite-node` | **Keep** | Lanes, writer leases, migrations. Needed for concurrent/multi-tenant runs. |
| `packages/coding-agent` | **Delete** | 59k lines of coding agent for humans at terminals. |
| `packages/tui` | **Delete** | Same. |

**Watch out:** `packages/agent/src/harness/tools/` contains `bash`, `read`, `write`, `edit`,
`image`. File-editing tools have leaked below the app boundary. Strip them or leave them
unregistered. The tool registry should be per-agent-type config — that is what
"customisable" means here.

**Fork discipline:** fork at a tag, vendor what you keep, do not plan to merge upstream.
[`prime-agent`](https://github.com/PrimeIntellect-ai/prime-agent) forked
[`pi`](https://github.com/earendil-works/pi) while keeping the upstream package names
(`@earendil-works/pi-ai` etc.) and now cannot merge anything without manual archaeology.
Do not repeat that.

---

## Part 1 — Learnings from dsh (deepseek-harness)

> Repo: https://github.com/deepseek-ai/deepseek-harness

dsh is a plugin graph where even the agent loop is a swappable row. We are not copying its
248-package structure. We are copying five ideas.

### 1.1 Log-as-truth (decide this on day one)

**Rule:** anything the model can see must be reconstructable from an append-only log. Assert
it at runtime.

**Why:** this single property gives you replay, fork, resume, audit, evals, and debugging.
It is very hard to add later, because by then state lives in a dozen in-memory variables.

**Example — wrong:**

```ts
// Context lives in a mutable array. Where did message 7 come from? Unknowable.
messages.push(assistantMessage)
messages = messages.filter(m => !m.errored)   // silently gone forever
```

**Example — right:**

```ts
// 1. Everything appends to the log, including failures.
await log.append({ type: "assistant_message", id, ts, content, stopReason })
await log.append({ type: "tool_error", id, ts, toolCallId, error })

// 2. What the model sees is DERIVED from the log, not stored separately.
const modelContext = projectContext(await log.readAll())
```

**Key distinction:** the log and the model's view are different things. A turn that errored
stays in the durable log (you need it for debugging and audit) but is filtered out of what
you send to the provider. [`tau`](https://github.com/huggingface/tau) already does this in `_provider_context`. Formalise it:

```ts
function projectContext(entries: LogEntry[]): Message[] {
  return entries
    .filter(e => e.modelVisible)          // explicit flag, not a guess
    .map(toProviderMessage)
}
```

**Test to write:** take any session log, replay it, and assert the derived context is
byte-identical to what was actually sent. If it is not, something bypassed the log.

### 1.2 Turn vs step

**Rule:** name the two loops differently. They are not the same thing.

- A **step** = one model request plus the tool calls it produced.
- A **turn** = opens when input arrives, closes when nothing is owed.

**Why:** almost every policy question is "per turn" or "per step" and you will get them
confused if they share a name. Budgets, compaction checks, and stop conditions all attach at
different levels.

**Example:**

```
Turn opens: "Generate the weekly ops report"
  Step 1: model calls query_metrics + query_incidents (2 tools)   ← one step
  Step 2: model calls render_report                               ← one step
  Step 3: model returns text, no tools                            ← one step
Turn closes: nothing owed
```

Budgets like `maxStepsPerTurn: 40` and `maxTokensPerTurn` only make sense once the
distinction exists.

### 1.3 Waterfall hooks, not ad-hoc callbacks

**Rule:** extension points are an ordered chain where each listener must call `next()` to
delegate. Not a list of fire-and-forget callbacks.

**Why:** this lets policy, compaction, and guards plug in *without the loop knowing they
exist*. dsh's compaction is a plugin that listens on two events; the loop has no compaction
code in it at all.

**The hook points to implement:**

| Hook | Fires | Used for |
|---|---|---|
| `pre-step` | before assembling a request | compaction, budget checks, injecting context |
| `request` | before sending to provider | cache policy, model routing, redaction |
| `stream` | on each chunk | live UI, streaming guards |
| `tools/pre-execute` | before a tool runs | approval, policy, argument rewriting |
| `tools/execute` | in place of the tool | mocking, remoting, sandboxing |
| `tools/post-execute` | after a tool returns | presentation layer, truncation, redaction |
| `turn-stopping` | turn about to close | goals, follow-ups, quality gates |

**Example:**

```ts
// A compaction plugin. The loop has no idea this exists.
harness.on("pre-step", async (ctx, next) => {
  if (ctx.tokens.pressure > 0.8) {
    await compact(ctx)
  }
  return next(ctx)          // MUST call next, or the chain stalls
})

// An approval plugin, same mechanism.
harness.on("tools/pre-execute", async (ctx, next) => {
  const decision = await policy.check(ctx.tool, ctx.args)
  if (decision === "deny") return { blocked: true, reason: decision.reason }
  return next(ctx)
})
```

**Note:** `turn-stopping` should be **serial, not a waterfall** — every listener runs, none
can swallow the event. A goal plugin and a quality-gate plugin both need to see it.

### 1.4 Capability seams

**Rule:** for anything that could run somewhere else, define three things: a **definition**
(the interface), a **provider** (an implementation), a **consumer** (the code that uses it).

**Why:** this is what makes "same harness, different client" work. Swapping the filesystem
and subprocess providers to a remote sandbox relocates every tool built on them, with no
forks.

**Example:**

```ts
// Definition — the seam.
interface DataSource {
  query(sql: string, params: unknown[]): Promise<Row[]>
}

// Providers — one per client environment.
class PostgresSource implements DataSource { /* ... */ }
class DatabricksSource implements DataSource { /* ... */ }
class MockSource implements DataSource { /* for evals */ }

// Consumer — the tool. Written once, never changes per client.
const queryTool = makeTool({
  name: "query_metrics",
  execute: (args, ctx) => ctx.dataSource.query(...)
})
```

Seams worth defining for us: `DataSource`, `ObjectStore` (report output), `Notifier`
(email/Slack delivery), `Sandbox`, `Clock` (critical — see scheduling below), `Secrets`.

**The `Clock` seam matters more than it looks.** A weekly report agent is full of "last 7
days" logic. If time comes from a seam, evals become deterministic and you can test the
Q4-boundary case without waiting for December.

### 1.5 Fail-closed approval

**Rule:** if the approval answerer is missing, throws, or returns something unexpected, the
outcome is **deny**, not allow.

**Why:** a scheduled unattended agent has no human to ask. The failure mode of "nobody
answered so we proceeded" is how you get an incident.

**Example:**

```ts
type Decision = "allow" | "deny" | "unavailable"

async function decide(req: Request): Promise<Decision> {
  try {
    const answer = await answerer.ask(req)          // may be absent in scheduled runs
    if (answer !== "allow" && answer !== "deny") return "unavailable"
    return answer
  } catch {
    return "unavailable"
  }
}

// unavailable is treated as deny at the call site. Always.
if (await decide(req) !== "allow") return blocked("no approval available")
```

Also emit **two** audit events, not one: `approval/asked` and `approval/decided`. The pair
lets you reconstruct what was requested even when nothing answered.

### 1.6 Token accounting as a plugin, not loop code

**Rule:** track four disjoint buckets — `input`, `cacheRead`, `cacheWrite`, `output` — and
derive `pressure` and `projected` from provider-reported usage, not from your own estimate.

**Why:** this is the foundation of the auditable cost reporting that clients actually want.
And it belongs in a plugin so it can be swapped or extended per client billing model.

**Example:**

```ts
// Disjoint means they sum to the real total. Don't double-count cacheRead as input.
interface Usage {
  input: number       // fresh tokens
  cacheRead: number    // billed at ~0.1x
  cacheWrite: number   // billed at ~1.25x
  output: number
}

const pressure = (input + cacheRead + cacheWrite) / contextWindow
```

---

## Part 2 — Learnings from prime-agent

> Repo: https://github.com/PrimeIntellect-ai/prime-agent

`prime-agent` is a heavy fork of pi built for long-running research work. Do not fork it
(260k lines, tied to their inference platform). Take four things.

### 2.1 A persistent code execution surface

**Rule:** give the agent one tool that runs code in a **live interpreter whose variables
survive between turns**.

**Why:** this is the biggest single capability upgrade, and it is the thing our target use
case actually needs. Report generation is inherently "load, filter, aggregate, join, render"
— which is many steps, over large data, where only the final answer should reach the model.

**Example — the catalog way (5 model round-trips, 113k lines into context):**

```
list_files(dir="logs/")            → ["a.log", "b.log", "c.log"]
read_file(path="logs/a.log")       → 40,000 lines into context
read_file(path="logs/b.log")       → 35,000 lines into context
read_file(path="logs/c.log")       → 38,000 lines into context
model counts them itself, badly
```

**Example — the programmable way (1 round-trip, ~10 tokens back):**

```python
run("""
rows = db.query(metric='error_rate', since='7d')      # 1,400 rows, stays in the kernel
spikes = [r for r in rows if r.value > r.baseline * 2]
print(len(spikes), {s.service: s.value for s in spikes[:5]})
""")
```

**Why persistence matters:** next turn, `rows` is still there. A follow-up question does not
re-query the database. `pi`'s `bash` tool spawns a fresh process every call, so nothing
survives — this is the gap to fill.

**Reference implementation:**
https://github.com/PrimeIntellect-ai/prime-agent/tree/main/packages/coding-agent/src/core/kernel
— fork server, bootstrap, state snapshots, boot gate. Same codebase lineage as ours, so it ports
with low friction.

**Trade-off to be honest about:** shell composes *text*, Python composes *objects*. For our
data work, objects win — no string parsing, no SQL injection surface, real types.

### 2.2 Durable harness state the agent can refine

**Rule:** supplemental prompts, memories, and reusable specs live in durable, versioned
state that the agent can propose small updates to. The base system prompt is **immutable**.

**Why:** this is how an agent gets better at a recurring job without retraining. A weekly
report agent should learn that "the ops team wants incidents grouped by service, not by
severity" — once — and keep it.

**Example:**

```
.agent-state/
  prompts/         supplemental instructions, appended to base
  memories/        facts learned from past runs
  skills/          reusable procedures
  history.jsonl    every refinement, with evidence and timestamp
```

**Rules for refinement:**

- Every change cites evidence from the trajectory that produced it.
- Every change is small and reviewable — not a rewrite.
- Snapshots before each change, so `rollback` works.
- The immutable base prompt is never touched.

**Important:** this is **not reinforcement learning**. No gradients, no training. It is a
prompt/memory store the agent edits. Do not confuse the two.

### 2.3 Long-running and detached execution

**Rule:** the agent must survive the terminal closing. Our use case is scheduled, so this is
core, not a nice-to-have.

**What to build:**

| Feature | What it does |
|---|---|
| Daemon-backed sessions | run detaches, survives disconnect, reattachable |
| Schedules | "every Monday 06:00" re-enters a session |
| Heartbeats | periodic re-entry for long tasks |
| Persistent goals | an objective that stays active across turns until done |
| Autonomous budgets | bounded by turns, tokens, wall-clock time |
| Quality gates | user-defined commands that must pass before "done" |

**Critical caveat, stated in prime-agent's own docs and worth repeating:** a passed gate
checks only what that gate verifies, and **hitting a budget limit does not mean the task
succeeded**. Report both facts separately in the run result.

```ts
interface RunResult {
  outcome: "completed" | "budget_exhausted" | "gate_failed" | "error"
  gatesPassed: string[]     // which gates, explicitly
  budgetsHit: string[]      // turns | tokens | time
}
```

### 2.4 MCP client — lift it directly

`pi` has **no MCP support**. This is our highest-priority addition, because MCP is how
domain tools attach.

**Why it matters for us:** we write the Python data tools (Databricks, Postgres, Drive) once
as an MCP server, and the TypeScript harness calls them. Clean process boundary, standard
protocol, swappable per client, and it is what enterprise clients already expect.

**Source:**
https://github.com/PrimeIntellect-ai/prime-agent/blob/main/packages/coding-agent/src/core/mcp/mcp-manager.ts
— same fork lineage, so it should port with minimal friction.

---

## Part 3 — Learnings from the "CLI is all agents need" article

> Repo: https://github.com/epiral/agent-clip (Go)

The article argues for a single `run(command=...)` tool. We are **not** adopting that whole
thesis — typed tools are better for structured data, which is most of our work. But two of
its three war stories are about **tool results**, not tool selection, and those lessons are
universal.

**The core insight to internalise:** *tool results are the agent's eyes.* Return garbage and
the agent goes blind. Most harnesses treat results as an afterthought.

### 3.1 Two layers: execution and presentation

**Rule:** keep raw execution separate from what the model sees. Process only *after*
composition finishes.

**Why this is a logical necessity, not a preference:**

```
Running: cat big.log | grep ERROR | head 10

If you truncate inside layer 1:
  cat's output gets cut to 200 lines
  → grep only searches those 200 lines
  → WRONG ANSWER, silently

If you append "[exit:0]" inside layer 1:
  that string becomes a line of data
  → grep sees it as a searchable line
  → CORRUPTED PIPE
```

**Structure:**

```
Layer 2 — Presentation (built for the model)
  binary guard | truncation + overflow | metadata footer | stderr attach | error guidance
─────────────────────────────────────────────
Layer 1 — Execution (pure semantics)
  raw, lossless, no metadata
```

**In our fork:** `pi` puts this logic inside each tool. Pull it into one place — a
`tools/post-execute` hook. That is also the seam where the verification layer hooks in
later, so it pays twice.

### 3.2 Never drop stderr — and never conditionally

**Rule:** always attach stderr on failure. In particular, never write "if stdout is
non-empty, ignore stderr."

**Why — a real production failure:** the agent ran `pip install pymupdf`, got exit code 127.
stderr said `bash: pip: command not found` but the harness dropped it because stdout had
content. The agent knew *that* it failed, not *why*, and blindly tried 10 package managers
at ~5 seconds of inference each before landing on `uv run --with pymupdf`. One visible
stderr line would have made it one call.

```ts
// WRONG — the exact bug
if (stdout.length > 0) return stdout

// RIGHT
return exitCode === 0 ? stdout : `${stdout}\n[stderr] ${stderr}`
```

**Good news:** `pi`'s `bash` tool already interleaves stdout and stderr into one stream. Keep
that property when you write new tools. Grep any new tool code for this pattern.

### 3.3 Binary guard

**Rule:** check that output is text before it reaches the model.

**Why — another real failure:** a 182KB PNG was read with `cat`. The tokeniser turned it
into thousands of meaningless tokens. The model could not make sense of it and thrashed for
20 iterations trying `cat -f`, `cat --format`, `cat --type image` before being killed.

**Detection:**

```ts
function isBinary(buf: Buffer): boolean {
  if (buf.includes(0x00)) return true                       // null byte
  if (!isValidUtf8(buf)) return true                        // failed UTF-8
  return controlCharRatio(buf) > 0.1                        // >10% control chars
}
```

**And return guidance, not just refusal:**

```
[error] binary image file (182KB). Use: see chart.png
```

### 3.4 Overflow to file, with an exploration hint

**Rule:** when output is large, truncate, write the whole thing to a file, and tell the model
**how to explore it**.

**Why:** giving the agent a map beats giving it the territory. A 5,000-line log stuffed into
context overwhelms attention and pushes earlier conversation out of the window. With
overflow, the agent read 200 lines, understood the structure, then grepped to the answer —
3 calls, under 2KB of context.

**Example output:**

```
[first 200 lines]

--- output truncated (5000 lines, 198.5KB) ---
Full output: /tmp/agent-output/cmd-3.txt
Explore: cat /tmp/agent-output/cmd-3.txt | grep <pattern>
         cat /tmp/agent-output/cmd-3.txt | tail 100
[exit:0 | 45ms]
```

The exploration hint is the part people skip. It converts "large data problem" into a skill
the model already has.

**Good news:** `pi`'s `OutputAccumulator` already does truncation and temp-file spill. Add
the exploration hint.

### 3.5 Errors that navigate

**Rule:** every error says **what went wrong** *and* **what to do instead**. The agent cannot
Google.

This is the **cheapest high-value change in the whole document.**

```
BAD                              GOOD
─────────────────────────────    ──────────────────────────────────────────────────
Command exited with code 127     [error] command not found: pip
                                 Try: uv run --with <pkg> python3 script.py

cat: binary file                 [error] binary image file (182KB). Use: see photo.png

unknown tool: foo                [error] unknown tool: foo
                                 Available: query_metrics, render_report, send_email

connection failed                [error] datasource "prod" unreachable (timeout 30s)
                                 Available sources: staging, replica. Use: list_sources
```

`pi` currently says `Command exited with code 127`. Fix this early.

### 3.6 Consistent metadata footer

**Rule:** append `[exit:N | duration]` to every tool result.

**Why:** exit codes are Unix convention the model already knows. Duration gives cost
awareness — after seeing `12ms` and `45s` a few times in a session, the agent starts
budgeting its own calls.

```
report-2026-08-17.docx
[exit:0 | 1.2s]
```

**Note honestly:** this is in-context pattern matching within one session, not learning.
Nothing persists. Still worth it — it is nearly free.

### 3.7 Progressive disclosure for tools

**Rule:** do not dump 3,000 words of tool documentation into the system prompt. Disclose in
three levels.

```
Level 0 (injected)     one-line summary per tool
Level 1 (tool, no args)  → returns its own usage
Level 2 (missing args)   → returns specific parameter help
```

**Example:**

```
Level 0, in the prompt:
  query_metrics — Query time-series metrics. Use with no args for usage.

Level 1, agent calls query_metrics():
  [error] usage: query_metrics <metric> [--since 7d] [--group-by service]

Level 2, agent calls query_metrics(metric="errors"):
  [error] --since is required. Format: 7d | 24h | 2026-08-01..2026-08-17
```

**Open problem, acknowledged:** as the tool catalog grows, even the Level 0 list costs
context. No good answer yet. Keep the catalog small per agent type — which our per-agent-type
tool registry already encourages.

---

## Part 4 — Learnings from opencode

> Repo: https://github.com/anomalyco/opencode

### 4.1 Cache policy as a compile pass

**Rule:** put cache-breakpoint placement in **one pass** that runs before the request is
built, not inside each provider adapter.

**Placements:** last tool definition, last system part, latest user message.

**Rules the pass must handle:**

- Count emitted breakpoints against the provider cap (Anthropic allows 4) and **drop the
  excess** rather than sending an invalid request.
- Skip the pass entirely for providers with implicit prefix caching (OpenAI, Gemini).
- Bucket TTL into 5m and 1h.

**Why it pays:** writes cost ~1.25x, reads ~0.1x. A single reuse inside 5 minutes already
pays for itself. For a scheduled agent running the same report weekly with a large stable
system prompt, this is real money.

### 4.2 Compact before you have to

**Rule:** reserve headroom and compact pre-emptively, rather than reacting to a 400 from the
provider.

```ts
function usable(contextWindow: number, maxOutput: number): number {
  return contextWindow - Math.min(20_000, maxOutput)
}

// In the pre-step hook:
if (currentTokens > usable(window, maxOutput)) await compact()
```

Also **prune separately from compacting**: old tool outputs can be dropped without
summarising the whole conversation.

### 4.3 Permission rules

**Rule:** a rules list evaluated with wildcard matching where **the last match wins**, and
the default action is `ask` (which, for us, means `deny` in unattended runs).

```ts
[
  { pattern: "query_*",        action: "allow" },
  { pattern: "send_email",     action: "ask"   },
  { pattern: "send_email:*@internal.co", action: "allow" },  // later = wins
]
```

For bash-style tools, extract a readable prefix from the command for matching — opencode
does this in `packages/opencode/src/permission/arity.ts`
(https://github.com/anomalyco/opencode).

### 4.4 Doom-loop detection

**Rule:** if the same tool is called with the same arguments N times in a row, stop.
opencode uses N=3.

Cheap to implement, and it catches the exact failure mode from story 3.2 — the agent trying
10 variants of the same failing thing.

---

## Part 5 — Build order

Ordered by (value ÷ effort). Do not reorder 1 and 2; they are expensive to retrofit.

| # | Item | Source | Effort | Why now |
|---|---|---|---|---|
| 1 | Log-as-truth + derived context | dsh | M | Impossible to add later. Everything else depends on it. |
| 2 | Waterfall hook system | dsh | M | Every item below plugs in here. |
| 3 | Presentation layer (`tools/post-execute`) | article | S | One place for 4, 5, 6, 7. Also the verification seam. |
| 4 | Errors that navigate | article | **XS** | Cheapest high-value change in this document. |
| 5 | stderr always + binary guard | article | XS | Prevents two known thrashing failure modes. |
| 6 | Metadata footer + overflow hints | article | XS | pi has 80% of this already. |
| 7 | MCP client | prime-agent | M | How all domain tools attach. Lift the file. |
| 8 | Fail-closed approval + audit pair | dsh | S | Required before anything runs unattended. |
| 9 | Capability seams (incl. `Clock`) | dsh | M | What makes it customisable per client. |
| 10 | Token accounting plugin | dsh + opencode | S | Foundation of auditable cost reporting. |
| 11 | Cache policy pass | opencode | S | Real money on repeated scheduled runs. |
| 12 | Doom-loop detection | opencode | XS | 20 lines. |
| 13 | Persistent code execution (kernel) | prime-agent | **L** | Biggest capability jump. Do after the foundation. |
| 14 | Scheduling, goals, budgets, gates | prime-agent | L | Core to the use case, but needs 1–8 first. |
| 15 | Durable refinable harness state | prime-agent | L | Do last. Needs the log and the hooks. |
| 16 | Sandbox | dsh | L | Deployment concern. Can be external (container/microVM). |

### Repo reference

| Repo | Link |
|---|---|
| pi (fork base) | https://github.com/earendil-works/pi |
| deepseek-harness (dsh) | https://github.com/deepseek-ai/deepseek-harness |
| opencode | https://github.com/anomalyco/opencode |
| prime-agent | https://github.com/PrimeIntellect-ai/prime-agent |
| tau | https://github.com/huggingface/tau |
| agent-clip | https://github.com/epiral/agent-clip |

Also worth knowing: Prime Intellect's RL work lives in separate repos
(`prime-rl`, `verifiers`) — **not** in `prime-agent`. See note in 2.2.

### Known gaps in pi, for quick reference

- No MCP client (item 7).
- No permission or approval layer (item 8).
- No sandbox (item 16) — `pi` runs with the launching user's permissions, by design.
- `bash` spawns fresh each call; no state survives between turns (item 13).
- Errors do not navigate (item 4).
- No binary guard on tool output (item 5).
- No duration in tool results (item 6).
- `harness/tools/` contains coding tools below the app boundary — strip them.

### What is already good in pi — do not break it

- `bash` interleaves stdout and stderr into one stream.
- `OutputAccumulator` truncates and spills the full output to a temp file.
- Truncation is rune-safe (does not split UTF-8).
- Anthropic adapter already places cache breakpoints (generalise it, item 11).
- Compaction extracts and carries forward file operations across the boundary.
- `stopReason === "length"` fails the **whole** tool batch rather than executing possibly
  truncated arguments. Keep this.

---

## Part 6 — The point of all this

All of these harnesses are MIT licensed and the agent loop is roughly 800 lines in every one
of them. The loop is commoditised.

What does not exist off the shelf is the layer above it: **replayable evals against recorded
sessions, invariant checks over tool trajectories, and cost accounting a client can audit.**

Items 1, 2, 3 and 10 in the build order exist mainly to make that layer possible. Build the
harness quickly. Spend the time there.
