# Creating the Audience Map

This reference file guides the conversation that produces `startup/audience-map.md` for the first time.

It is loaded by the `first-users` skill when no map exists. It is **not** a skill and should not be invoked independently.

---

## Goal

Produce one file that answers two questions concretely:

1. **Where do these people actually spend their time?**
2. **Which specific, named people can the founder reach right now?**

By the end there should be 10–20 names. A map with a beautiful channel analysis and no names has failed.

---

## Why the buyer-day audit comes first

Most founders pick a channel before they understand their buyer, and they nearly always pick the one that's easiest to do from a laptop. That works fine when the buyer also lives on a laptop — selling developer tools to developers, or sales software to sales leaders. It fails badly for the many buyers who don't: people on job sites, in clinics, driving, on the shop floor, or in a school office. Their inbox is not where their work happens.

The cost of getting this wrong is months. A founder can spend that long refining subject lines for an audience that was never going to read email, conclude that outreach doesn't work, and never learn that three days at the right industry event would have beaten all of it.

So the audit isn't preamble. It's the thing that determines whether any later effort is aimed at a real surface.

*Source: this framing and the first-ten tactics in `plays.md` are drawn from a Y Combinator talk by Max, "How To Get Your First 10 Customers" (<https://www.youtube.com/watch?v=_FBivfgOvuE>), which compiles what dozens of YC founders reported about how they actually landed their first customers.*

---

## Step 1 — Seed from research, if it exists

Check for `startup/market-research.md`. If it exists, read `## Buying Behavior` and `## Customer Segments`.

That research already covers much of the audit — how buyers discover and evaluate solutions, which communities they're in, what triggers a purchase. Use it. Pre-fill a draft of `## Where They Spend Their Day` and some candidate `## Channels` from it.

Leave every seeded entry **unmarked**. Research is a guess about this founder's specific buyer until someone real confirms it.

If there's no market research, skip to Step 3.

---

## Step 2 — Present the draft for correction, not approval

This is the most important move in the workflow. Do not ask the founder to approve the draft. Ask them to **correct** it:

> "Here's what the research suggests about where your audience spends their time. Some of this is probably wrong — you know this space better than a web search does. What's off?"

Then show the draft.

Correcting a wrong draft is far easier than answering "where do your customers hang out?" from a blank page, and the founder's disagreement is exactly what surfaces their lived knowledge. "Nobody in this industry is on LinkedIn, they're all in two Facebook groups and one Slack" is worth more than any amount of research — and you only get it by showing them something wrong first.

Corrections stay **unmarked** too. A founder's confident belief about their space is still an assumption; `*(verified)*` is earned by contact with real people, not by conviction. Say this once, lightly, and move on — it matters later when a channel underperforms and the question becomes "did we ever actually check this?"

---

## Step 3 — Run the audit conversationally

Whether you're filling gaps in a corrected draft or starting from nothing, work through the buyer's day. **One question at a time** — this is a hard rule.

Cover:

- What does an average working day look like for this person?
- How often do they check email? Is it central to their work or an afterthought?
- Do they go to conferences, trade shows, or industry meetups? Which ones?
- Which online communities are they in — subreddits, Facebook groups, Discord servers, Slack groups, industry forums?
- Do they answer the phone from a number they don't recognize?
- How do they normally find out about new tools or services? Peer recommendation, search, a trade publication, a newsletter?

Don't ask all six mechanically. Follow what opens up — if the founder mentions a specific forum, ask about it before moving on.

**If the founder can't answer most of these,** name it directly and without judgement:

> "Not being able to answer these concretely usually means you haven't spent much time around real customers yet. That's fixable, and fixing it *is* the validation work — not a detour from it."

Then keep going with whatever they do know.

**Optional research dispatch.** If the founder is genuinely unsure where their audience congregates, dispatch the `web-researcher` agent to find out — which online communities are active for this segment, which small industry events exist, where this problem gets discussed publicly. Save the raw output to `startup/research/{YYYY-MM-DD}-{topic-slug}.md` per convention, and fold the findings in as unmarked entries.

---

## Step 4 — Build the prospect list

Now get to names. Ask the founder to think out loud, and write down whatever surfaces:

- Who do you follow online who fits this profile?
- Who have you worked with, hired, or been on a team with who matches this segment?
- Who do you know from communities, Slack groups, Discord servers, or industry events?
- Who has complained about this problem in public — a post, a forum thread, a comment?
- Who do the people above know? Whose introduction could you ask for?

Target 10–20. They don't all need to be warm contacts — someone whose work the founder follows counts, as long as there's a real connection point to reference.

That last question does disproportionate work. Second-degree connections are the most systematically underused resource at this stage: founders will happily spend a week configuring outreach tooling rather than asking three people for an introduction, because the tooling is less uncomfortable. Push on it.

**Use first name plus initial, or a public handle.** Never full names, email addresses, or phone numbers — `startup/` usually gets committed to a repository. Say this once as you start writing.

**If they stall at two or three names:**

> "Having trouble filling this list usually means you're not yet embedded where your customers talk. Worth spending time there — not just to find people, but because it's where you'll pick up the real signal about the problem."

Proceed anyway. Two names is enough to start; the list stays alive and grows.

---

## Step 5 — Write the file

Propose the full content before writing. Get confirmation.

```markdown
---
version: 1
last_updated: {today}
users_count: {real users today — usually 0}
---

# Audience Map — {Project Name}

## Where They Spend Their Day

{`- **Key:** Value` bullets from the audit. Add *(verified)* only to entries
confirmed by actual contact with people in the segment.}

## Channels

| Channel | Why it fits | Status |
|---|---|---|
| {channel} | {why this reaches them, in one line} | candidate |

## Prospect List

| Person | Source | Ask | Status | Notes |
|---|---|---|---|---|
| {first name + initial, or handle} | warm | interview | open | {connection point} |

## Log

### {today}

Map created. {One line on what it was built from — market research, the
founder's own knowledge, or both.}
```

Notes on filling this in:

- **`## Channels` should include what's ruled out.** If the audit established that this buyer never reads email, add cold email with `ruled out` and the reason. A ruled-out channel is a finding worth keeping — it stops the founder relitigating it in three weeks.
- **`Ask` reflects what the founder wants from that person now.** Early on most rows will be `interview`. That's correct — and it's why this list is shared with the `interviews` skill rather than duplicated.
- **`users_count` is real users**, not signups. At map creation it's usually 0. Don't inflate it to feel better about the starting point.

---

## Step 6 — Close with one move

Confirm the file is saved, then name a single concrete next move with a person attached — not a category of activity. Pick the highest-leverage row in the list, which at this stage is almost always a warm contact or an introduction the founder can ask for today.

Then point them onward:

- The plays for their stage are available any time — just ask how to reach people, or come back after trying something.
- To fold the move into the project plan, run `/whats-next`.
- When results come in, come back with what happened. It goes in the log and shapes the next play.
