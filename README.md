# CMS Assignment — Headless CMS + Public Frontend

A decoupled, block-based CMS: an authenticated Admin Dashboard manages pages
made of structured content blocks (headings, paragraphs, lists, tables,
LaTeX equations), and a separate public frontend renders published pages
by fetching them from the same API.

```
cms-assignment/
├── backend/            Express + MongoDB API (auth + content)
├── admin-frontend/      React + Redux Toolkit admin dashboard (Vite)
├── public-frontend/      React public site that renders published pages (Vite)
└── docker-compose.yml   Runs all four services together
```

## Architecture

- **Content model**: a `Page` has a `title`, unique `slug`, `status`
  (`draft` | `published`), and an ordered array of `blocks`. Each block has
  a `type` (`header`, `paragraph`, `list`, `table`, `equation`) and a
  `data` payload whose shape depends on the type. This is the same
  block-based schema sketched in the reference doc, kept intentionally
  flat so any future block type is just a new `type` + renderer pair.
- **Auth**: a single `Admin` collection, bcrypt-hashed passwords, JWT
  issued on login and required (via middleware) on every admin content
  route. The public API never requires a token and only ever returns
  `status: 'published'` pages.
- **Admin editor**: rather than wiring in a general-purpose rich text
  editor (TipTap/Editor.js) with a custom LaTeX node, I built a small
  purpose-built block editor (`admin-frontend/src/components/BlockEditor`)
  — one React component per block type, all producing the same
  `{ type, data }` shape the API expects. This keeps the data
  100% predictable (no messy HTML to sanitize) and was the faster path
  to a fully working, testable editor for the block types this
  assignment actually needs. Swapping in TipTap later would mean writing
  a serializer from its JSON doc to this same block array — the rest of
  the stack wouldn't need to change.
- **Public rendering**: `public-frontend/src/components/BlockRenderer.jsx`
  is the parser component from the reference doc, adapted to this
  project's exact block shapes, using `react-katex` for LaTeX.

## Prerequisites

- Node.js 20 LTS
- Docker & Docker Compose (for the one-command run)
- MongoDB (only if running the backend outside Docker)

## Quick start (Docker)

```bash
cp .env.example .env        # edit JWT_SECRET at minimum
docker compose up --build
```

- Public site: http://localhost:4174
- Admin dashboard: http://localhost:4173
- API: http://localhost:5000/api

Then create the first admin account:

```bash
docker compose exec backend node src/seed.js
```

This prints a generated email/password (or uses `SEED_ADMIN_EMAIL` /
`SEED_ADMIN_USERNAME` / `SEED_ADMIN_PASSWORD` env vars if set). Log in
with those at the admin dashboard, then change the password by creating
a new admin and retiring the seed one (no self-service password change
endpoint is included — see Known limitations).

## Running locally without Docker

**Backend**

```bash
cd backend
cp .env.example .env        # point MONGO_URI at your local Mongo
npm install
npm run seed                # creates the first admin
npm run dev                 # http://localhost:5000
```

**Admin frontend**

```bash
cd admin-frontend
cp .env.example .env
npm install
npm run dev                 # http://localhost:5173
```

**Public frontend**

```bash
cd public-frontend
cp .env.example .env
npm install
npm run dev                 # http://localhost:5174
```

## Using it

1. Log into the admin dashboard with the seeded credentials.
2. Click **New page**, give it a title (the slug auto-fills), and add
   blocks — heading, paragraph, list, table, equation — using the
   buttons under the block list. Blocks can be reordered or removed.
3. For equations, type raw LaTeX (e.g. `E = mc^2`) — there's a live
   KaTeX preview inside the block.
4. **Save page** keeps it as a draft; **Save & publish** makes it live.
5. To make a page the site's homepage, give it the slug `home` — the
   public frontend's `/` route reads that slug specifically. Any other
   published slug is reachable at `/<slug>`.

## API reference

| Method | Route                     | Auth | Description                          |
|--------|---------------------------|------|---------------------------------------|
| POST   | `/api/auth/register`      | none | Create an admin account               |
| POST   | `/api/auth/login`         | none | Log in, returns JWT                   |
| GET    | `/api/auth/me`            | JWT  | Current admin profile                 |
| GET    | `/api/pages`               | JWT  | List all pages (any status)           |
| GET    | `/api/pages/:id`            | JWT  | Get one page by id                    |
| POST   | `/api/pages`                | JWT  | Create a page                         |
| PUT    | `/api/pages/:id`            | JWT  | Update a page                         |
| DELETE | `/api/pages/:id`            | JWT  | Delete a page                         |
| GET    | `/api/public/pages`         | none | List published pages (title/slug only)|
| GET    | `/api/public/pages/:slug`   | none | Get one published page by slug        |

## Known limitations / next steps

- `POST /api/auth/register` is open — fine for the seed/bootstrap step
  described above, but in a real deployment it should be removed or
  restricted to an already-authenticated superadmin.
- No password reset / change-password flow yet.
- No image/file upload block — content blocks are text/table/equation
  only, matching the block types called out in the assignment brief.
- No automated test suite; validation was done via `npm run build` on
  both frontends and manual `require()`-level smoke checks on the
  backend (see below).

## Verification performed

- Backend: all route/controller/middleware/model modules load cleanly
  against the real installed dependencies (`node -e "require(...)"`).
- Admin frontend: `npm run build` completes with no errors.
- Public frontend: `npm run build` completes with no errors.
- Full request/response cycle (login → create page → publish → public
  fetch) was not run against a live MongoDB instance in this environment
  — do that first thing after `docker compose up` to confirm your local
  setup, and check `docker compose logs backend` if anything looks off.
