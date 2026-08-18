# Photographynet — Agent Guide

Hebrew (RTL) photography studio website: React + TypeScript SPA (`client/`) talking to a .NET 9 clean-architecture Web API (`server/`).

## Architecture

- **Backend** (`server/`, solution `Photographynet.sln`) — Clean architecture, dependency flow: `Api → Application → Domain`, `Infrastructure → Application + Domain`.
  - `Photographynet.Domain` — pure entities ([Entities/](server/src/Photographynet.Domain/Entities/)) + enums; no external packages.
  - `Photographynet.Application` — service contracts ([Contracts/](server/src/Photographynet.Application/Contracts/)) and DTOs ([Dtos/](server/src/Photographynet.Application/Dtos/)); framework-free.
  - `Photographynet.Infrastructure` — EF Core `AppDbContext` ([Persistence/](server/src/Photographynet.Infrastructure/Persistence/)) + service implementations ([Services/](server/src/Photographynet.Infrastructure/Services/)); DI wired in [DependencyInjection.cs](server/src/Photographynet.Infrastructure/DependencyInjection.cs).
  - `Photographynet.Api` — controllers ([Controllers/](server/src/Photographynet.Api/Controllers/)) + [Program.cs](server/src/Photographynet.Api/Program.cs).
- **Frontend** (`client/`) — Vite + React 19 + React Router 7 SPA. Pages in [src/pages/](client/src/pages/), components in [src/components/](client/src/components/), API calls centralized in [src/lib/api.ts](client/src/lib/api.ts).

## Build and Run

Backend (from repo root):
- Build: `dotnet build server/Photographynet.sln`
- Run API: `dotnet run --project server/src/Photographynet.Api` (HTTP `http://localhost:5057`, HTTPS `https://localhost:7111`, Swagger at `/swagger`)
- DB: EF Core + SQL Server LocalDB, auto-created/seeded via `EnsureCreated()` on startup — no migrations to run.

Frontend (from `client/`):
- Install: `npm install`
- Dev: `npm run dev` (Vite, `http://localhost:5173`)
- Build: `npm run build` (runs `tsc -b` then `vite build`)
- Lint: `npm run lint`
- Optimize images: `npm run optimize:images`

## Conventions

### Backend
- Add a feature end-to-end across layers: entity/enum in `Domain` → DTO (`record` for reads, class with `[Required]`/`[EmailAddress]`/`[MaxLength]` for writes) + `I…Service` contract in `Application` → implementation in `Infrastructure` (register in `DependencyInjection.cs`) → thin controller in `Api`.
- Services take `AppDbContext` via constructor; use `AsNoTracking()` + `.Where().Select(new XxxDto(...))` projection for reads.
- All service methods are `async`, return `Task<T>`, and accept a trailing `CancellationToken`.
- Business-rule violations throw `InvalidOperationException`; controllers catch it and return `400 BadRequest { message }`. Controllers check `ModelState.IsValid` before calling services.
- Routes: `[Route("api/...")]`, lowercase resource segments (e.g. `api/bookings`, `api/public`).
- If you change/seed entities in `OnModelCreating`, drop the LocalDB database so `EnsureCreated()` regenerates it (there are no migrations).

### Client ↔ Server connection
- **Single API layer**: every request goes through [src/lib/api.ts](client/src/lib/api.ts). Reads use the `getJson<T>()` helper; writes (`POST`) use raw `fetch` with `method: 'POST'`, `headers: { 'Content-Type': 'application/json' }` and a `JSON.stringify(payload)` body. Add new endpoints and their TS types here — never call `fetch` directly from pages/components.
- **Base URL**: `baseUrl` is hardcoded in [src/lib/api.ts](client/src/lib/api.ts) as `https://localhost:7129/api`; the server's HTTPS profile listens on `https://localhost:7111` (see [launchSettings.json](server/src/Photographynet.Api/Properties/launchSettings.json)). Align these before debugging fetch failures. Use the HTTPS URL — the API calls `app.UseHttpsRedirection()`, so HTTP requests get redirected.
- **CORS**: the `ClientPolicy` in [Program.cs](server/src/Photographynet.Api/Program.cs) allows only `http://localhost:5173` and `https://localhost:5173` (any header/method). Add new frontend origins there.
- **Routes/shape**: reads live under `/public/*` and `/photo-reviews`; writes under `/bookings/sessions`, `/bookings/orders`, `/photo-reviews`. Keep the TS payload types in `api.ts` in sync with the server write DTOs ([Dtos/](server/src/Photographynet.Application/Dtos/)).
- **Errors**: `getJson<T>()` throws `Request failed: {status}` on a non-OK response; `POST` helpers throw with an inline Hebrew message (e.g. `submitSessionBooking`). Callers catch and surface Hebrew messages to the user; keep code identifiers, comments, and non-UI literals in English.

### Frontend
- All HTTP goes through [src/lib/api.ts](client/src/lib/api.ts) (the `getJson<T>()` helper + typed request functions). Keep new endpoints and their TypeScript types here.
- UI is Hebrew-first and RTL — new user-facing strings and error messages must be in Hebrew; use `dir="rtl"` where layout needs it and `localeCompare(…, 'he')` for sorting.
- Hebrew user-facing strings are currently written **inline** in components/pages ([App.tsx](client/src/App.tsx), [PhotoReviewForm.tsx](client/src/components/PhotoReviewForm.tsx)) and as `throw`n messages in [api.ts](client/src/lib/api.ts) — there is no shared strings file. Match this existing pattern; keep code identifiers, comments, and non-UI literals in English.
- Styling is a single global stylesheet [src/index.css](client/src/index.css) (dark luxury theme, `--gold`/`--bg`/`--text-main` CSS vars, `.grid-2`/`.grid-3` helpers); prefer these vars/classes plus inline styles for dynamic cases over adding new CSS files.
- Gallery images are loaded from local folders via `import.meta.glob('../assets/pics/**')` (folders have Hebrew names); run `npm run optimize:images` after adding photos.
- TypeScript is strict (`noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`) — use `import type` for type-only imports.

## Known Pitfalls

- **API base URL mismatch**: [src/lib/api.ts](client/src/lib/api.ts) hardcodes `https://localhost:7129/api`, but the API's HTTPS profile listens on `https://localhost:7111` (see [launchSettings.json](server/src/Photographynet.Api/Properties/launchSettings.json)). Align these before debugging fetch failures. See [Client ↔ Server connection](#client--server-connection).
- **CORS**: `Program.cs` allows only `http://localhost:5173` and `https://localhost:5173`; add new frontend origins there.
- **HTTPS redirect**: the API runs `app.UseHttpsRedirection()`, so point the client at the HTTPS base URL to avoid redirected/blocked fetches.
