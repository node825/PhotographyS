# Client-Component Skill — Learnings Log

Append-only log of concrete lessons captured while using the `client-component` skill.
The skill's **Self-Improvement Loop** reads this file at the start of every task and updates it at the end.

## Format

Each entry is a single bullet, dated, tagged, and one line where possible:

```
- YYYY-MM-DD [tag] Short lesson. Optional: → action taken (e.g., "added rule to SKILL.md", "updated form.tsx.template").
```

**Tags** (pick one):
- `[api]` — anything about `client/src/lib/api.ts` (helpers, error text, base URL, DTO drift)
- `[rtl]` — Hebrew / RTL layout / `dir` / `localeCompare`
- `[style]` — CSS vars, `index.css`, inline styles
- `[types]` — strict TS, `import type`, prop interfaces
- `[state]` — hooks, effects, deps arrays
- `[wiring]` — imports, call sites, page composition
- `[process]` — how the skill itself was used (missed step, ambiguous prompt, etc.)

## Promotion rules

- A lesson seen **3+ times** with the same tag ⇒ promote it into `SKILL.md` (rule table or Common Pitfalls) or into a template under `assets/`, then mark the log entries with `→ promoted`.
- A lesson that contradicts an existing rule ⇒ do **not** silently override. Add the entry, flag it `[conflict]`, and ask the user before changing `SKILL.md`.

## Entries

<!-- newest first -->
