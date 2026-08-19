# Fork provenance

Forked from [`earendil-works/pi`](https://github.com/earendil-works/pi) via
`ashrithjacob/pi` at commit `2509b5c03` ("feat(agent): expose provider context
construction", 2026-08-17). No upstream tags existed on the fork at that time, so the
SHA is the anchor.

## What changed at fork time

| upstream | here | name |
|---|---|---|
| `packages/agent` | `core/agent` | `@ash/core-agent` |
| `packages/ai` | `core/ai` | `@ash/core-ai` |
| `packages/protocol` | `core/protocol` | `@ash/core-protocol` |
| `packages/server` | `core/server` | `@ash/core-server` |
| `packages/client` | `core/client` | `@ash/core-client` |
| `packages/telemetry` | `core/telemetry` | `@ash/core-telemetry` |
| `packages/evals` | `core/evals` | `@ash/core-evals` |
| `packages/session-backends/sqlite-node` | `core/session-sqlite` | `@ash/core-session-sqlite` |
| `packages/tui` | `packages/tui` | `@ash/tui` |
| `packages/agent/src/harness/tools` | `packages/tools-fs` | `@ash/tools-fs` |
| `packages/coding-agent` | `agents/coding` | `@ash/agent-coding` |

`@earendil-works/gondolin*` are genuine external packages and were left untouched.
`CHANGELOG.md` files keep their historical package names on purpose.

## Layout rules

- `core/` — the harness runtime. No domain knowledge, ever.
- `packages/` — shared libraries that are not the harness.
- `agents/` — deployable products. Each owns its prompts, schema, tools and eval fixtures.

`tools-fs` exists because `bash`/`read`/`write`/`edit` were sitting below the harness
boundary inside `packages/agent`. The tool registry is now per-agent config.

## Pulling fixes from upstream

```bash
git fetch upstream
git log upstream/main --oneline -- packages/agent/
git cherry-pick <sha>
```

Conflicts are expected — paths and package names both moved. That friction is deliberate:
nothing enters core without being read first. Do not add a merge relationship to upstream.
