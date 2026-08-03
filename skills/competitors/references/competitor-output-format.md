# Competitor output format

The `web-researcher` agent is generic — it does not assume a competitor shape. Any dispatch that should come back as competitor profiles passes this file's contents as the agent's `output_shape`.

Load this from wherever you dispatch: first-time discovery, the scout and expansion passes, a watch refresh, filling in thin files, ad-hoc research on a single competitor, or onboarding a founder who already has a landscape. It is the single definition of the shape — don't retype it into a brief.

## The shape

```
For each competitor, return:
### [Company Name]
- **URL:** https://...
- **Type:** direct / indirect
- **Maturity:** incumbent / scaleup / startup / unknown
- **Description:** One sentence on what they do and who they target.
- **Key Features:** 2–4 bullet points of notable capabilities
- **Differentiation note:** How they compare to our project — what overlaps, and where gaps exist.
- **Sources:** [source 1](url), [source 2](url)
```

## Field definitions to pass with it

**Type**
- `direct` — solves the same core problem for the same audience. A founder would evaluate these head-to-head.
- `indirect` — an adjacent tool that could be adapted, or one that solves a related problem. Customers might consider these partial substitutes or complements.

**Maturity** — classify from funding stage, founding year, headcount, and market presence (Crunchbase, LinkedIn, YC, press):
- `incumbent` — established: significant funding or revenue, large headcount, long in market, recognized brand
- `scaleup` — growing fast: Series A+, moderate headcount, a few years in market
- `startup` — early: pre-seed/seed or bootstrapped, small team, recently launched
- `unknown` — signals insufficient to classify confidently

Confidence flagging and the closing coverage summary are part of the agent's own default contract — it supplies them without being asked.
