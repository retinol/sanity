# Sanity Animation Sample

A sample project where **Sanity.io** (headless CMS) drives on-page animations
built with **Motion**. Single Next.js (App Router) app with an embedded
Sanity Studio at `/studio`. Ships with Docker Compose for quick remote deploys.

- **Frontend** (`/`) — fetches `animatedSection` documents from Sanity and
  renders each with a CMS-selected animation.
- **Studio** (`/studio`) — edit content in the browser.
- Stack: Next.js 15 · React 19 · Sanity v3 · Motion (`motion/react`) · Lenis
  smooth-scroll · Tailwind CSS · pnpm · Node 22.
- Animation types (per section, chosen in Studio): `fade`, `slide`, `scale`,
  `stagger`, `staggerChars`, `blur` (scroll blur→sharp), `parallax`, `mask`
  (clip reveal), `card3d` (3D rotate), `marquee`. Plus a global scroll-progress
  bar. Effect strength is controlled by the `intensity` field.

## 1. Create a Sanity project (one-time)

You need a free Sanity account and a project id.

```bash
pnpm dlx sanity@latest login       # opens a browser
pnpm dlx sanity@latest init --env  # create project + `production` dataset
```

`init` writes `.env.local` with your `NEXT_PUBLIC_SANITY_PROJECT_ID` and
`NEXT_PUBLIC_SANITY_DATASET`. Otherwise copy `.env.example` to `.env` and fill
them in. Keep the dataset **public** so the site reads without a token.

## 2. Run locally

```bash
pnpm install
pnpm dev
```

- App: http://localhost:3000
- Studio: http://localhost:3000/studio

## 3. Seed demo content

Create an **Editor** token at https://manage.sanity.io → API → Tokens, put it in
`.env` as `SANITY_API_TOKEN`, then:

```bash
pnpm seed
```

This creates 4 demo sections (fade / slide / scale / stagger). Or add content
manually in `/studio`.

## 4. Run with Docker

Fill in `.env` (copy from `.env.example`), then:

```bash
docker compose up -d --build
```

The app is published on `http://<host>:${PORT}` (default 3000). `NEXT_PUBLIC_*`
values are baked in at build time, so rebuild after changing them.

Configurable via `.env`: `PORT`, `NEXT_PUBLIC_SANITY_PROJECT_ID`,
`NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`.

## 5. Deploy to a remote server

On the server (Docker + Compose installed):

```bash
git clone <your-remote> && cd sanity_test   # first time
# create .env with your values
docker compose up -d --build

# subsequent updates
git pull && docker compose up -d --build
```

## Content model

`animatedSection` — `title`, `body`, `animationType`
(`fade | slide | scale | stagger`), `duration`, `delay`, `order`.
See `src/sanity/schemaTypes/animatedSection.ts`. The animation mapping lives in
`src/components/AnimatedSection.tsx`.
