# مسار الموظفين · Masar Employees

Frontend demo of an Arabic-first (RTL) HR web app — a Nahj Tech workshop project.
Employee journey: add employee, fingerprint enrolment status, and clearance with
parallel department approvals.

**Frontend only.** Login, data and sessions come from an in-memory mock
(`src/lib/api/mock-server.ts`); nothing is stored on a server. Route guards and
hidden buttons only shape the UI — a real backend must enforce authentication,
authorisation and validation on every request.

## Stack

React 19 · TypeScript · Vite · React Router 8 (data mode) · Tailwind CSS v4 ·
`motion` + a few React Bits components (`src/components/reactbits`, MIT).

## Run

```bash
npm install
cp .env.example .env   # optional: a local dev admin login for the mock
npm run dev            # http://localhost:5173
npm run lint && npm run build
```

`.env` values are bundled into the dev page only (`import.meta.env.DEV`); never put
a real password there. `.env` is git-ignored.

## Structure

```
src/app        router, layouts (public frame, nav, footer), route modules, guards
src/features   landing (home, dashboard entry, contact, 404), auth forms,
               dashboard (signed-in app shell + pages), style guide
src/components ui building blocks; reactbits (third-party, MIT)
src/lib        mock API, session, i18n (ar.ts / en.ts + provider)
design/        original ChatGPT-generated artwork (logo, figure, footer scene)
```
