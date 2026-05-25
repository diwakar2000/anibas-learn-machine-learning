# Anibas

Anibas is a machine-learning learning app built with Astro and Svelte. The first course is **ML Prerequisites**, covering algebra, functions and graphs, basic statistics, vectors and matrices, derivatives, and probability basics.

## Stack

- Astro + Svelte for the web experience
- Astro Node adapter for API routes and server deployment
- Postgres for users, sessions, progress, and activity events
- Docker Compose for local app + database
- SVG brand assets in `public/anibas-logo.svg` and `public/anibas-banner.svg`

This keeps the mobile path flexible: wrap the web app with Capacitor if the product stays web-shaped, or split shared learning/domain logic into a package and build a native Expo app if the mobile experience needs deeper native behavior.

## Local Commands

```bash
npm install
npm run dev
npm run build
npm run test
```

For API routes that need the database:

```bash
cp .env.example .env
docker compose up --build
```

The app runs at `http://127.0.0.1:4321`.

## Database

The schema lives in `scripts/db/schema.sql`.

```bash
npm run db:migrate
```

Activity events are written only for signed-in users who have `activity_consent = true`.

## Lesson Markers

Paged lessons use Markdown markers:

```html
<anibas-page title="Calculate a prediction" kind="example"></anibas-page>
```

Everything after a marker belongs to that chapter until the next marker. `kind="interactive-line-lab"` adds the line explorer to that chapter.
