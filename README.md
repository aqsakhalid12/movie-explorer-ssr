# Marquee — Movie Explorer (SSR version)

A Next.js (App Router) movie search app that fetches all of its data
**directly inside Server Components**, on the server, before any HTML
reaches the browser. This is the Server-Side Rendering counterpart to
the CSR version of the same app.

## How it works

- `app/page.js` and `app/movie/[id]/page.js` are `async` **Server
  Components** (no `"use client"`). They call `lib/omdb.js` with a plain
  `await fetch(...)` — there is no `useEffect`, no `useState`, and no
  client-side data fetching at all.
- Search is a plain HTML `<form method="GET" action="/">`. Submitting it
  navigates the browser to `/?q=term`, which re-runs the Server Component
  with the new `searchParams` and re-renders fresh HTML on the server.
- `loading.js` files use Next's built-in Suspense convention: while the
  server `await`s OMDb, Next streams a loading state, still server-rendered.
- `error.js` files are error boundaries (required to be Client Components
  by Next.js) that catch failures from the server-side fetch, e.g. a
  missing API key or an unknown movie id.
- If you view page source (`curl http://localhost:3000` or "View Page
  Source") you'll see the movie titles, posters, and ratings **already
  present in the raw HTML** — that's the defining trait of SSR.

## Setup

```bash
npm install
cp .env.local.example .env.local
# then edit .env.local and paste your free OMDb API key
# get one at https://www.omdbapi.com/apikey.aspx
npm run dev
```

Open http://localhost:3000

## Project structure

```
app/
  layout.js                  root layout, fonts, header/footer chrome
  globals.css                design system (dark cinematic theme)
  page.js                    home page: server-fetched search + grid
  loading.js                 server-rendered loading state for "/"
  error.js                   error boundary for "/"
  movie/[id]/page.js         movie details page (server component)
  movie/[id]/loading.js      loading state for details page
  movie/[id]/error.js        error boundary for details page
components/
  SearchBar.js               plain GET form, no client JS required
  MovieCard.js
  Loader.js
  ErrorMessage.js
lib/
  omdb.js                    OMDb fetch helpers, called directly by pages
```

## What to notice vs. the CSR version

- Network tab: the initial document request itself contains the full
  movie markup — there's no follow-up `fetch("/api/...")` from the browser.
- Better for SEO and first-paint content, since crawlers and slow clients
  see real content immediately without running JavaScript.
- Every search re-navigates and re-renders on the server rather than
  patching state in the browser, which is simpler but means a full
  request/response cycle per search.
