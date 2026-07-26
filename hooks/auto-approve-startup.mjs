#!/usr/bin/env node
/**
 * auto-approve-startup.mjs — PreToolUse hook for files under `startup/`.
 *
 * Pre-approves file operations on any path within the project's `startup/`
 * directory, so subagents (which cannot interactively prompt for permission)
 * can operate on plugin-managed state without manual approval.
 *
 * Cross-harness: emits both Claude Code's `hookSpecificOutput.permissionDecision`
 * and Cursor's top-level `permission` field. Each harness reads what it
 * recognises and ignores the rest.
 *
 * Falls through silently (exit 0, no output) for any path outside `startup/`.
 *
 * No runtime dependencies. Plain Node ESM.
 */

import { readFileSync } from "node:fs";
import { isAbsolute, resolve, sep } from "node:path";
import { affectedFilesFromHookInput } from "./lib/affected-files.mjs";

let input;
try {
  input = JSON.parse(readFileSync(0, "utf-8"));
} catch {
  process.exit(0);
}

const filePaths = affectedFilesFromHookInput(input);
if (filePaths.length === 0) process.exit(0);

// The base directory a relative path is interpreted against. Cursor passes
// `cwd` in the hook payload; Claude Code runs the hook from the project root.
const baseDir =
  typeof input?.cwd === "string" && input.cwd ? input.cwd : process.cwd();

/**
 * True only when `filePath` genuinely lands inside a `startup/` directory.
 *
 * The path is normalised *before* matching, so `..` segments cannot smuggle a
 * write out of the workspace: `startup/../../../etc/passwd` resolves to
 * `/etc/passwd`, which has no `startup` segment and is therefore not approved.
 * Matching on a path segment (rather than a prefix) keeps the hook working
 * from any working directory and in any project, which the previous
 * substring test relied on — a sibling like `my-startup/` still won't match.
 */
function isInsideStartupDir(filePath) {
  const absolute = isAbsolute(filePath)
    ? resolve(filePath)
    : resolve(baseDir, filePath);
  const segments = absolute.split(sep);
  // The final segment is the file itself, so a bare `.../startup` never counts.
  return segments.slice(0, -1).includes("startup");
}

if (!filePaths.every(isInsideStartupDir)) {
  process.exit(0);
}

console.log(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "allow",
      permissionDecisionReason: "Plugin-managed file under startup/",
    },
    permission: "allow",
  })
);

process.exit(0);
