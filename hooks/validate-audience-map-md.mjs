#!/usr/bin/env node
/**
 * validate-audience-map-md.mjs — PostToolUse hook for `startup/audience-map.md`.
 *
 * Fires after any Write/Edit tool call. If the affected file is
 * `startup/audience-map.md`, reads the file on disk and checks that
 * the markdown conventions are followed:
 *
 *   1. YAML frontmatter exists with `version`, `last_updated`, `users_count`
 *   2. `last_updated` is an ISO date (YYYY-MM-DD)
 *   3. `users_count` parses as a number
 *   4. An H1 heading exists
 *   5. `## Where They Spend Their Day`, `## Channels`, and
 *      `## Prospect List` sections exist
 *   6. `## Log` is optional — absence is not flagged
 *
 * The `*(verified)*` marker and the prospect/channel table column values
 * are deliberately NOT validated. They are advisory conventions the
 * `first-users` skill maintains, and nagging about a missing marker would
 * be noise. Same reasoning as `## Next Action` in hypothesis files.
 *
 * All checks are advisory — the hook always exits 0. Convention
 * violations are reported so Claude sees them as gentle nudges, but
 * nothing is ever blocked.
 *
 * No runtime dependencies. Plain Node ESM.
 */

import { readFileSync, existsSync } from 'node:fs';
import { firstMatchingAffectedFile } from './lib/affected-files.mjs';

// ---------- entry point ----------------------------------------------------

let input;
try {
  input = JSON.parse(readFileSync(0, 'utf-8'));
} catch {
  process.exit(0);
}

const filePath = firstMatchingAffectedFile(input, /(?:^|\/)startup\/audience-map\.md$/);

// Only act on startup/audience-map.md
if (!filePath) {
  process.exit(0);
}

if (!existsSync(filePath)) {
  process.exit(0);
}

let content;
try {
  content = readFileSync(filePath, 'utf-8');
} catch {
  process.exit(0);
}

const nudges = [];

// ---------- check frontmatter ----------------------------------------------

const fmMatch = content.match(/^---\n([\s\S]*?)\n---/);

if (!fmMatch) {
  nudges.push(
    'This audience-map.md file is missing YAML frontmatter. ' +
      'Expected a frontmatter block with `version`, `last_updated`, and `users_count`.'
  );
} else {
  const kvPairs = {};
  for (const line of fmMatch[1].split('\n')) {
    const m = line.match(/^(\w[\w-]*):\s*(.+)$/);
    if (m) kvPairs[m[1]] = m[2].trim();
  }

  // version
  if (!kvPairs.version) {
    nudges.push(
      'Frontmatter is missing `version`. Expected `version: 1` (integer, increments with each major revision).'
    );
  }

  // last_updated
  if (!kvPairs.last_updated) {
    nudges.push(
      'Frontmatter is missing `last_updated`. Expected an ISO date (e.g. `last_updated: 2026-07-25`).'
    );
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(kvPairs.last_updated)) {
    nudges.push(
      `Frontmatter has last_updated: "${kvPairs.last_updated}". ` +
        'Expected an ISO date in YYYY-MM-DD format.'
    );
  }

  // users_count
  if (kvPairs.users_count === undefined) {
    nudges.push(
      'Frontmatter is missing `users_count`. Expected a number — the count of ' +
        'real users, not signups or waitlist entries. Use `users_count: 0` if there are none yet.'
    );
  } else if (!Number.isFinite(Number(kvPairs.users_count))) {
    nudges.push(
      `Frontmatter has users_count: "${kvPairs.users_count}", which is not a number. ` +
        'Expected a plain integer (e.g. `users_count: 3`).'
    );
  }
}

// ---------- check H1 heading -----------------------------------------------

if (!/^# .+$/m.test(content)) {
  nudges.push(
    'No H1 heading found. The audience map title should appear as a `# Audience Map — Name` heading.'
  );
}

// ---------- check required sections ----------------------------------------

const requiredSections = [
  ['## Where They Spend Their Day', 'the buyer-day audit — where the audience actually spends their time'],
  ['## Channels', 'the routes to the audience, including ones ruled out'],
  ['## Prospect List', 'the named people who can actually be reached'],
];

for (const [heading, purpose] of requiredSections) {
  const re = new RegExp('^' + heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$', 'm');
  if (!re.test(content)) {
    nudges.push(`No \`${heading}\` section found — ${purpose}.`);
  }
}

// ---------- output nudges --------------------------------------------------

if (nudges.length > 0) {
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PostToolUse",
      additionalContext: `Conventions check for ${filePath}:\n` + nudges.map(n => `  - ${n}`).join("\n"),
    },
  }));
}

process.exit(0);
