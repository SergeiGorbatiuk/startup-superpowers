# Feedback invites

Load this before emitting a feedback invite. It is the full protocol; the Layer 0 skill carries only the pointer.

There is **no telemetry** in this plugin. Nothing is sent automatically, ever. Everything below is advisory and founder-driven.

## The ledger

Invite state lives in `startup/.superpowers/feedback.md`, created lazily on the first invite:

```markdown
---
opted_out: false
---
# Feedback invites (managed by Startup Superpowers — safe to delete)

- competitors-done — invited 2026-05-31
```

- `opted_out: true` → never invite for any milestone again.
- Each `{stage-tag} — invited {YYYY-MM-DD}` line means that milestone was already offered. One invite per stage tag, ever — the "first time only" behavior falls out of this, no counting needed.

## Before inviting

Read `startup/.superpowers/feedback.md`. If it doesn't exist, treat it as "nothing invited, not opted out."

Stay silent if it shows `opted_out: true`, or if it already lists the stage tag you're about to use. Otherwise emit the invite, then append `{stage-tag} — invited {today}`, creating the file and the `startup/.superpowers/` folder if absent.

## Milestones and stage tags

Each is owned by the skill that produces the artifact.

| Stage tag | Fires when |
|---|---|
| `competitors-done` | first `startup/competitive-landscape.md` written |
| `first-interview-analyzed` | first `startup/interviews/*.md` analysis written |
| `mvp-designed` | first `startup/mvp-plan.md` written |
| `market-brief-done` | first `startup/market-brief.md` written |
| `first-user-acquired` | `users_count` in `startup/audience-map.md` first reaches 1 or more |

## The invite

One warm sentence tied to the win the founder just got, then the link, then the opt-out clause:

> "Before you go — {one line tying to what they just received}. If you've got 60 seconds, here's a quick, anonymous form: `https://tally.so/r/Bz0ArK?stage={stage-tag}`. Totally optional, and just say the word if you'd rather I never bring this up again."

- Link template: `https://tally.so/r/Bz0ArK?stage={stage-tag}`.
- The `stage` value is the only thing that travels with the link, and only if the founder submits — no identity, no project content.
- Emit it as the **final beat** of the skill's exit handoff, after the founder has the artifact in hand — never mid-workflow.

## Opt-out

If the founder says "stop asking" / "don't bring this up again," set `opted_out: true` in the ledger and confirm briefly. Never ask again.

## Status

**Live.** The form id is `Bz0ArK`.

**FORM_ID:** `Bz0ArK`  <!-- Live Tally form: https://tally.so/r/Bz0ArK . Reset to the literal {FORM_ID} placeholder to make invites dormant again. -->

Guard: if the id is ever reset to the literal `{FORM_ID}` placeholder, treat the protocol as inert and emit no invites.
