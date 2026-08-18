---
name: client-component
description: "Use when creating OR editing any React + TypeScript component under client/src/components/ for the Photographynet SPA — new files, adding props, changing markup/styles, adding state, wiring API calls, refactors, or bug fixes. Covers Hebrew/RTL UI, the dark luxury theme (CSS vars in client/src/index.css), routing all HTTP through client/src/lib/api.ts, and picking the right template by usage: presentational, interactive, data-display (GET), or form (POST). Triggers: 'קומפוננטה חדשה', 'ערוך קומפוננטה', 'עדכן רכיב', 'שנה קומפוננטה', 'תקן רכיב', 'new component', 'edit component', 'update component', 'modify component', 'client component', 'רכיב חדש', 'תבנית קומפוננטה'."
argument-hint: "<ComponentName> [new|edit] [presentational|interactive|data-display|form]"
---

# Client Component (Create or Edit)

Create a new React component **or** edit an existing one under [client/src/components/](../../../client/src/components/) so it fits the project's Hebrew-first RTL UI, single-stylesheet theme, and centralized API layer.

## When to Use
- User asks for a **new** file under `client/src/components/`.
- User asks to **edit / update / refactor / fix** an existing file in `client/src/components/` (add prop, change markup, tweak styles, add state, swap API call, etc.).
- User asks for a Hebrew/RTL widget, a form that posts to the API, or a data display that reads from the API.
- User asks for a "template" or "boilerplate" for a client component.

Do **not** use for pages ([client/src/pages/](../../../client/src/pages/)) — pages compose components; the same conventions apply, but they're routed via `App.tsx`, not this skill.

## Non-negotiable Rules

Always enforce these — they mirror [.github/instructions/client.instructions.md](../../instructions/client.instructions.md):

1. **Hebrew, RTL, inline strings.** Every user-facing string is Hebrew, hard-coded inline in the component (no shared strings file). Wrap RTL layout with `dir="rtl"`. Sort Hebrew with `localeCompare(…, 'he')`.
2. **English for code.** Identifiers, comments, prop names, and non-UI literals stay in English.
3. **No direct `fetch`.** All HTTP goes through [client/src/lib/api.ts](../../../client/src/lib/api.ts). If the endpoint doesn't exist there yet, add a typed helper (`getJson<T>()` for reads, raw `fetch` + `JSON.stringify` for POST) and a matching TS type — do not call `fetch` from the component.
4. **Theme only via CSS vars + `index.css` classes.** Use `var(--gold)`, `var(--bg)`, `var(--bg-elevated)`, `var(--text-main)`, `var(--text-muted)`, `var(--border)`, `var(--danger)`, `var(--gold-soft)` and helper classes `.form-card`, `.grid-2`, `.grid-3`. Prefer inline `style={{…}}` for dynamic cases. **Never add a new CSS file.**
5. **Strict TS.** `import type { … }` for type-only imports (`verbatimModuleSyntax` is on). No unused locals/params. Prop interfaces are named `<Component>Props`.
6. **File shape.** One component per file, named export (`export function Xxx`), file name matches component (`Xxx.tsx`), placed in `client/src/components/`.

## Procedure

First, decide the **mode**: `new` (file doesn't exist) or `edit` (file exists). If unclear, check `client/src/components/` before asking.

### Mode A — New component

1. **Confirm the usage type** with the user (or infer from the request):
   | Type | Signal | Template |
   |---|---|---|
   | `presentational` | Pure props → UI, no state, no I/O | [presentational.tsx.template](./assets/presentational.tsx.template) |
   | `interactive` | Local `useState`/`useRef`/handlers, no network | [interactive.tsx.template](./assets/interactive.tsx.template) |
   | `data-display` | Reads from API (`GET`), renders list/detail | [data-display.tsx.template](./assets/data-display.tsx.template) |
   | `form` | Writes to API (`POST`), validation + status feedback | [form.tsx.template](./assets/form.tsx.template) |
2. **Ask for the component name** (PascalCase, e.g. `SessionCard`) and the props it needs.
3. **If the template is `data-display` or `form`:** check [client/src/lib/api.ts](../../../client/src/lib/api.ts) for an existing helper. If missing, add it there first (typed request + Hebrew error message on failure) — do **not** inline the `fetch`.
4. **Copy the chosen template** into `client/src/components/<Name>.tsx`, replace `Xxx` / placeholder Hebrew strings / placeholder props, and remove template comments.
5. **Wire it up** where the user needs it (usually a page in [client/src/pages/](../../../client/src/pages/)); import as `import { Xxx } from '../components/Xxx'`.
6. Run the **validation checklist** below.

### Mode B — Edit existing component

1. **Read the target file in full** before editing — never patch based on the name alone. Note its current usage type (presentational / interactive / data-display / form) using the table above; the edit must preserve or intentionally change that shape.
2. **Classify the change** and follow the matching rule:
   | Change | Rule |
   |---|---|
   | New prop | Extend `<Component>Props`; keep new props optional if any caller can omit them; update all call sites. |
   | New UI text | Hebrew inline, no shared strings file. Keep `dir="rtl"` on the containing block. |
   | New styles | Only CSS vars from `index.css` + inline `style={{…}}` or helpers `.form-card`, `.grid-2`, `.grid-3`. No new CSS file, no new class name that isn't already in `index.css`. |
   | New state / effect | Add `useState`/`useEffect`/`useCallback` in the existing top-of-component block; keep deps arrays correct. Component may cross from `presentational` → `interactive` — that's fine. |
   | New API call | Add / extend the helper in [client/src/lib/api.ts](../../../client/src/lib/api.ts) first, then import it. Never call `fetch` from the component. Reuse `getJson<T>()` for GET and the raw `fetch` + `JSON.stringify` pattern (with a Hebrew `throw`) for POST. |
   | Error / loading / empty states | Match the [data-display template](./assets/data-display.tsx.template) pattern (`isLoading`, `hasError`, empty message in `var(--text-muted)`, error in `var(--danger)`). |
   | Refactor / rename | Preserve public API (props, exports) unless the user asked to change it. Update every import site under `client/src/`. |
   | Bug fix | Keep the diff minimal; do not "tidy" surrounding code that isn't part of the fix. |
3. **Do not add** a docstring, prop-type comments, or wrapping abstractions the user didn't request. Keep the file's existing style (named export, `import type` for types, English identifiers).
4. **Update call sites** in [client/src/pages/](../../../client/src/pages/) and other components if props or the export shape changed.
5. Run the **validation checklist** below.

### Validation checklist (both modes)

- No direct `fetch(` in the component — grep the file.
- No new `.css` file created; no `className` used that isn't defined in `client/src/index.css`.
- All user-visible strings are Hebrew; all identifiers/comments are English.
- `dir="rtl"` is present on any block whose layout is direction-sensitive.
- `import type` used for types from `api.ts`.
- `npm run lint` from `client/` passes.
- `npm run build` passes (`tsc -b` catches strict-mode issues).
- Visual check in `npm run dev` — RTL layout looks right, gold accents match other components.

## Self-Improvement Loop

This skill learns from its own use. The append-only log lives at [LEARNINGS.md](./LEARNINGS.md).

### Before starting (every invocation)

1. **Read [LEARNINGS.md](./LEARNINGS.md)** — scan the entries; treat every non-`[conflict]` bullet as an active rule for this task.
2. If an entry contradicts the user's current request, surface it and ask before ignoring it.

### After finishing (every invocation)

Run a short retrospective before ending the turn:

1. **Diagnose signals** — was any of the following true during the task?
   - The user corrected the output (style, Hebrew text, API shape, prop name, RTL, imports…).
   - The lint / `tsc -b` step failed and required a follow-up edit.
   - A template needed manual patching in the same spot more than once.
   - The user asked a clarifying question the skill should have answered up front.
   - A rule in `SKILL.md` turned out to be wrong or stale.
2. **Write a log entry** to [LEARNINGS.md](./LEARNINGS.md) for each real signal, using the format defined there. One bullet, dated `YYYY-MM-DD`, tagged. No entry needed for a clean, uneventful task.
3. **Promote when a pattern repeats** — apply the promotion rules in `LEARNINGS.md`:
   - `[api]`/`[rtl]`/`[style]`/`[types]`/`[state]`/`[wiring]` lesson seen 3+ times ⇒ fold it into the matching rule table, "Common Pitfalls", or an `assets/*.template` file, then mark the source entries `→ promoted`.
   - `[process]` lesson seen 2+ times ⇒ adjust the procedure (Mode A / Mode B steps or the validation checklist).
4. **Never rewrite history** — the log is append-only. Correct a wrong past entry with a new dated entry that supersedes it (`→ supersedes 2026-08-10 [rtl]`).
5. **Keep the log small** — one line per lesson, no prose. If an entry needs a code example, put the example in an `assets/` file and link to it from the bullet.

### Guardrails

- Do **not** invent lessons to fill the log. An uneventful task ends with no new entry.
- Do **not** promote a lesson on the same turn it was first recorded — wait for the count to reach the threshold across independent tasks.
- Do **not** capture user-specific secrets, file paths outside the workspace, or PII.
- The log is for **repeatable engineering lessons**, not task history. Session-specific notes belong in session memory.

## Reference Examples in the Codebase

- Form (POST + validation + status): [client/src/components/PhotoReviewForm.tsx](../../../client/src/components/PhotoReviewForm.tsx)
- Data display (GET + loading/error/empty states): [client/src/components/PhotoReviewList.tsx](../../../client/src/components/PhotoReviewList.tsx)
- Interactive (portal, refs, hover state): [client/src/components/ZoomableImage.tsx](../../../client/src/components/ZoomableImage.tsx)

## Common Pitfalls

- **Calling `fetch` directly** in the component instead of extending `api.ts` — breaks the "single API layer" rule and drops the Hebrew error path.
- **Adding a `.css` file** or using Tailwind/CSS-modules — the project uses one global stylesheet. Use CSS vars + inline styles.
- **English UI strings** ("Submit", "Loading…") — everything the user sees must be Hebrew.
- **Missing `dir="rtl"`** on flex/grid containers — punctuation and star rows render backwards without it (see the `flexDirection: 'row-reverse'` pattern in `PhotoReviewForm`).
- **Forgetting `import type`** for interfaces from `api.ts` — trips `verbatimModuleSyntax`.
- **Wrong API base URL debugging** — `api.ts` uses `https://localhost:7129/api`; the server listens on `https://localhost:7111`. Fix the base URL in `api.ts`, not in the component.
