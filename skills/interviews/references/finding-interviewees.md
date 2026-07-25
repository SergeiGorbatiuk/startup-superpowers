# Finding Interviewees

This reference file guides the conversation when a founder has a script (or is ready to run interviews) but doesn't know who to talk to.

It is loaded by the `interviews` skill when the founder asks how to find people to interview. It is **not** a skill and should not be invoked independently.

---

## Context

The script is ready — or the founder is ready to start talking to people — but they're stuck on the actual logistics of finding someone to interview. This is one of the most common blockers in early customer discovery, and it's practical, not conceptual: most founders know they should be talking to customers, but don't have a clear starting point.

---

## The real problem

If the founder can't name a single person to reach out to, that's worth acknowledging directly — not as a failure, but as signal:

> "Not being able to name anyone often means you haven't spent much time in the spaces where your target customers actually talk about this problem. That's fixable — and fixing it is part of the validation work, not a detour from it."

Proceed anyway. The goal of this conversation is to get the founder to a short list of real people to contact, by the end.

---

## Approach: Personal outreach

Start with people you already know or have found online. This is the highest-leverage first move — a personal email from someone the recipient recognizes converts far better than any cold outreach, and the effort of writing it forces clarity about who exactly you're targeting.

This approach is inspired by Justin Jackson's [Write 100 emails to people you know](https://justinjackson.ca/100-emails), in which he credits personal outreach with landing Transistor's first 10 customers.

### Step 1 — Get the prospect list

**Read `startup/audience-map.md`.** Its `## Prospect List` is the shared list of named, reachable people, and it is not specific to interviews — the same list serves survey distribution and MVP launches, with each row's `Ask` column recording what the founder currently wants from that person. Pull the rows whose `Ask` is `interview`, plus anything at `open` status that would fit.

Rows already at `done` are worth a second look: someone who gave up twenty minutes once is often willing again, and they're warmer than anyone new.

**If there is no audience map, or the list is too thin to work with,** don't build one here — that's what the `first-users` skill does, and duplicating it would mean two lists drifting apart. Say so and hand off:

> "Finding people to talk to is the same problem as finding your first users, so it's worth building the list once and reusing it. The `first-users` skill does that — it'll map where your audience actually spends their time and get you to 10–20 names. Want to do that first, then come back and start booking calls?"

If the founder would rather just name two or three people right now and get moving, do that — momentum beats completeness. Add them to the map's `## Prospect List` with `Ask: interview`, creating the file if needed, so the work isn't lost.

**Write back as you go.** When an interview gets scheduled or completed, update that person's `Status` in the map. Don't touch `## Log` or the frontmatter — those belong to `first-users`.

### Step 2 — Write a short, personal email

For each person on the list, the outreach should be:

- **Short** — 3–5 sentences max
- **Specific** — reference something real about them ("I've followed your work on X", "we worked together at Y")
- **Honest** — "I'm working on an idea and want to understand the problem before I build anything" is more compelling than a pitch
- **Low ask** — a 20-minute call, not a demo or a signup

A simple template:

> Hi [name],
>
> I've been [following your work on X / thinking about the problem of Y] and wanted to reach out. I'm exploring an idea in [space] and trying to understand how people actually deal with [problem] today — before I build anything.
>
> Would you be up for a 20-minute call sometime this week or next? I'm mostly looking to listen.
>
> [Name]

The founder should personalize every email. Mass outreach defeats the purpose.

### Step 3 — Send and note responses

A non-response after one follow-up is information: this person either doesn't have the problem acutely enough to spend 20 minutes on it, or the framing didn't land. Both are useful signal. Don't chase.

A "yes" from someone who wasn't already in the founder's network is a stronger signal than a "yes" from a close friend — flag that distinction when it comes up.

---

## What comes next

Once the founder has 3–5 people scheduled:

- Return to the `interviews` skill to prep the script and run the sessions
- After each interview, bring the transcript (or recollection) back to analyze and update hypotheses

Keep the prospect list in `startup/audience-map.md` alive — add names as you find them, and keep statuses current. The goal isn't to do 100 outreach emails at once; it's to always have a short list of people to reach out to next.

If the founder is running out of people to talk to, that's the `first-users` skill's territory rather than something to solve here — it carries the plays for reaching people beyond the immediate network.
