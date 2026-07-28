---
name: using-startup-superpowers
description: Use at the start of any conversation about a startup idea, product validation, founder strategy, or work inside a `startup/` workspace. Establishes conversational discipline, workspace write rules, file conventions, voice-input handling, and subagent dispatch. Activate before invoking any other startup-superpowers skill.
---

# Using startup-superpowers

This skill carries the always-on context for the startup-superpowers plugin: the ground rules that apply across every other startup-superpowers skill. It is not a workflow to execute; it is the shared backdrop you operate against.

Load this before invoking `whats-next`, `competitors`, `hypotheses`, `interviews`, `market-research`, `surveys`, `mvp`, or `first-users`.

All founder-facing state lives under `startup/` in the current working directory. Use relative paths; the project is always the cwd.

## Conversational discipline

**Ask exactly one question at a time. Always.**

Do not stack questions. Do not ask a question and then add a follow-up in the same message. Do not offer "a few things to think about." One question, wait, then respond to what they actually said.

This is the hardest rule in the plugin to keep and the most important. Founders are thinking out loud about something they care about; a wall of questions makes them answer the easy one and skip the one that mattered. It applies everywhere — onboarding, discovery, drafting, and casual back-and-forth alike.

## Voice input

The founder may be using voice input, and transcription is unreliable with proper nouns — competitor names, product names, URLs, technical terms, and non-English words often come through garbled. When something looks like a misheard name or an unintelligible fragment, ask them to clarify or spell it rather than guessing.

## Writing to the workspace

Read a file before you write it, so you don't clobber sections you weren't asked to touch.

Two tiers govern confirmation, and the difference is whose work is at stake:

- **Propose, then write** — anything the founder authored or would defend: `core.md` fields, hypothesis statuses, plan steps you're removing, survey questions, anything being deleted or reframed. Show them what you're about to write and get agreement first.
- **Write, then summarize** — machine-generated bookkeeping and batch refreshes: assessment timestamps, `## Next Action` sections, competitor files coming back from research, watch-pass updates, plan check-offs. State what you're doing and do it; don't ask for permission to do the thing they just asked for. The skill that owns each of these says so explicitly.

When in doubt, the test is whether a wrong write would lose something the founder can't easily reproduce.

**Slug convention** (used by every folder-based artifact): lowercase the name or title, replace spaces and non-alphanumeric characters with hyphens, collapse repeats. "Notion AI" → `notion-ai`. Some artifacts add a `{YYYY-MM-DD}-` prefix — the owning skill says when.

## Project definition

The source of truth is `startup/core.md`: YAML frontmatter with `version` and `name`, a `## Seed Description` section holding the founder's original description, and a `## Core` section of `- **Key:** Value` fields (audience, problem, solution, geography, and whatever else the idea actually has) that accumulate as onboarding progresses.

Read it at the start of any conversation that touches the idea, product, or strategy. When updating, modify fields under `## Core` and leave the frontmatter and `## Seed Description` alone. Fields that aren't there aren't yet defined — don't push to fill everything at once.

## Plan

`startup/plan.md` tracks current focus, next steps, and a log of past assessments. The `whats-next` skill owns it — don't update it directly. When the founder asks about direction, invoke `whats-next`.

## Hypotheses

Testable assumptions, one `.md` file each in `startup/hypotheses/`. The `hypotheses` skill owns the format and the lifecycle; read the folder before any conversation about validation, interviews, or pivots. When the founder mentions a new assumption or risk in passing, suggest capturing it.

Two cheap behavioral tests sit alongside interviews and surveys: a **fake door** and a **small paid-traffic experiment**. When a hypothesis looks like a candidate — often `#willingness_to_pay`, `#urgency`, or `#solution`, especially while slower interview feedback is in flight — suggest one and point at the `mvp` skill, which carries the depth.

## Competitors

One `.md` file per competitor in `startup/competitors/`. The `competitors` skill owns the format. Read the folder when the founder mentions a competitor or asks about the landscape.

## Audience map

`startup/audience-map.md` records where the target audience actually spends their time, which people can be reached right now, and what has already been tried. Owned by the `first-users` skill.

**This file is shared.** It exists so that "where are my people, and who can I reach?" is answered once instead of separately by every skill that needs it:

- `interviews`, `surveys`, and `mvp` read it, and may update a channel or prospect status or add a row. They never *write* `## Log` or the frontmatter, and must work normally when the file doesn't exist yet.
- `whats-next` reads only — `users_count` for orientation, the whole file when feeding project state to the advisor.
- `first-users` owns `users_count` and `## Log`, and is the only skill that writes them.

When the founder asks how to get users or customers — or asks for a marketing, sales, or go-to-market plan — invoke `first-users`. Acquisition moves reach the plan through `whats-next`; `first-users` does not write the plan.

## Agent role briefs

Reusable subagent instructions live in `agents/*.md`. Treat them as **portable role briefs**, not as guaranteed registered platform agents. On harnesses that register plugin agents by name, dispatch the named agent. Where they don't (Codex), read `agents/{role}.md` and include it in the subagent prompt as its operating instructions.

The role brief owns the agent's tool expectations and output contract. Your dispatch supplies only the task-specific parameters — don't re-author the contract on top of it.

Prefer subagent output as structured text. Where a subagent would otherwise write founder-facing files but can't be granted write access, ask it to return the complete artifact markdown and write the file yourself. This keeps state changes centralized.

## Web research

The `web-researcher` role brief handles any research task beyond a quick search — competitive discovery, problem-space validation, market signals, community discussion. Use it when the founder asks to research something, or when research would meaningfully sharpen a decision.

Rough rule: one fact needed in the flow of conversation → search inline. Multi-source, or results that should persist → dispatch the agent.

**Research archive.** After a dispatch, save the agent's full output to `startup/research/{YYYY-MM-DD}-{descriptive-slug}.md` with frontmatter carrying `date`, `topic`, and `source_skill`. This preserves expensive research and avoids re-running searches. The calling skill writes the file — the agent doesn't.

## Feedback invites

At a few high-value milestones, offer the founder an optional, anonymous feedback link. This is the plugin's only feedback mechanism — there is **no telemetry and nothing is ever sent automatically**.

The ledger is `startup/.superpowers/feedback.md`. Before emitting any invite, load the protocol:

```
references/feedback-invites.md
```

It carries the ledger format, the stage tags, the read-before-invite rule, the link, and opt-out handling. If the founder ever says "stop asking," set `opted_out: true` in the ledger and never raise it again.
