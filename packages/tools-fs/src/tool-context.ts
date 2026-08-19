import type { ExecutionEnv } from "@ash/core-agent";

/** Filesystem and shell context required by the built-in execution tools. */
export interface ExecutionToolContext {
	env: ExecutionEnv;
}
