# next/link app-router fragment handling in production can append duplicate hashes and restore stale fragments

## Summary

In a minimal App Router app, `next/link` behaves differently between development and production when the current URL already contains a fragment.

In local production (`next build && next start`):

- a same-page hash link can append a second fragment instead of replacing the existing one
- a pathname-only link can restore a stale fragment when navigating back to a page that was originally opened with a hash

The same flows do not reproduce in `next dev` in this repro app.

Native anchors do not show either issue in the same local production run.

## Versions

- `next`: `16.2.6`
- `react`: `19.2.4`
- `react-dom`: `19.2.4`
- Browser: Chromium
- OS: macOS

## Minimal repro

Standalone repro app:

- `/Users/timonreyturak/Documents/GitHub/next-link-hash-repro`

Relevant files:

- [package.json](/Users/timonreyturak/Documents/GitHub/next-link-hash-repro/package.json)
- [app/page.js](/Users/timonreyturak/Documents/GitHub/next-link-hash-repro/app/page.js)
- [app/other/page.js](/Users/timonreyturak/Documents/GitHub/next-link-hash-repro/app/other/page.js)
- [app/UrlDebugger.js](/Users/timonreyturak/Documents/GitHub/next-link-hash-repro/app/UrlDebugger.js)

## Setup

```bash
cd /Users/timonreyturak/Documents/GitHub/next-link-hash-repro
npm install
```

## Repro 1: duplicate fragment on same-page hash navigation

### Start production locally

```bash
npm run build
npm run start
```

### Steps

1. Open `http://localhost:3100/#section-a`
2. Click `Next hash link to section B`

### Expected

- URL becomes `http://localhost:3100/#section-b`

### Actual

- URL becomes `http://localhost:3100/#section-a#section-b`

### Extra detail

The URL debugger in the repro logs:

```text
pushState(/#section-a#section-b) -> http://localhost:3100/#section-a#section-b
```

The link itself is just `href="#section-b"`.

## Repro 2: stale fragment restored during pathname navigation

### Start production locally

```bash
npm run build
npm run start
```

### Steps

1. Open `http://localhost:3100/#section-a`
2. Click `Go to other page with Next pathname string`
3. On `/other`, click `Back home with Next pathname string`

### Expected

- URL becomes `http://localhost:3100/`

### Actual

- URL becomes `http://localhost:3100/#section-a`

The same stale-fragment restoration also reproduces with pathname objects:

1. Open `http://localhost:3100/#section-a`
2. Click `Go to other page with Next pathname object`
3. On `/other`, click `Back home with Next pathname object`

Expected:

- `http://localhost:3100/`

Actual:

- `http://localhost:3100/#section-a`

## Controls

Native anchors behave as expected in the same local production run.

### Native same-page hash

1. Open `http://localhost:3100/#section-a`
2. Click `Native hash link to section B`

Result:

- URL becomes `http://localhost:3100/#section-b`

### Native cross-page navigation

1. Open `http://localhost:3100/#section-a`
2. Click `Go to other page with native link`
3. On `/other`, click `Back home with native link`

Result:

- URL becomes `http://localhost:3100/`

## Dev versus production distinction

In this repro app:

- `npm run dev`: could not reproduce either issue in the tested flows
- `npm run build && npm run start`: both issues reproduced consistently

## Notes

- This repro uses the App Router.
- The issue appears to be in client-side navigation behavior rather than in authored link values.
- The problem is reproducible in a minimal app outside the original repository.
