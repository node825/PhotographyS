---
name: "Client (Frontend) Guidelines"
description: "Use when writing or editing the React + TypeScript client (client/): API calls, Hebrew/RTL UI, styling, imports, and gallery images."
applyTo: "/**/*.ts, client/**/*.tsx, client/**/*.js, client/**/*.jsx"
---
# Client (Frontend) Guidelines

Vite + React 19 + React Router 7 SPA. Pages in `client/src/pages/`, components in `client/src/components/`.

## API access
- Route every HTTP request through `client/src/lib/api.ts`. Never call `fetch` directly from pages or components.
- Reads use the `getJson<T>()` helper; writes use raw `fetch` with `method: 'POST'`, `headers: { 'Content-Type': 'application/json' }`, and a `JSON.stringify(payload)` body.
- Add new endpoints and their TypeScript types in `api.ts`, keeping the payload types in sync with the server write DTOs.
- `baseUrl` is hardcoded to the API's HTTPS URL; the API uses `UseHttpsRedirection()`, so always target the HTTPS base.
- Route shape: reads live under `/public/*` and `/photo-reviews`; writes under `/bookings/sessions`, `/bookings/orders`, and `/photo-reviews`.
- Each `POST` helper (e.g. `submitSessionBooking`, `submitPhotoOrder`, `submitPhotoReview`) throws its own inline Hebrew error message on a non-OK response; callers catch it and surface the Hebrew text to the user.

## Hebrew & RTL
- The UI is Hebrew-first and RTL. All user-facing strings and error messages must be in Hebrew.
- Keep code identifiers, comments, and non-UI literals in English.
- Hebrew strings are written inline in components/pages and as `throw`n messages in `api.ts` — there is no shared strings file. Match this pattern.
- Use `dir="rtl"` where layout needs it, and `localeCompare(…, 'he')` for sorting.

## Styling
- Use the single global stylesheet `client/src/index.css` (dark luxury theme). Prefer its CSS vars (`--gold`, `--bg`, `--text-main`) and helper classes (`.grid-2`, `.grid-3`) plus inline styles for dynamic cases.
- Do not add new CSS files.

## TypeScript
- Strict mode is on (`noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`).
- Use `import type` for type-only imports.

## Images
- Gallery images load from local folders via `import.meta.glob('../assets/pics/**')` (folders have Hebrew names).
- Run `npm run optimize:images` after adding photos.
