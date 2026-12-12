# Setup Log

## Step 1: Environment Setup
**Date:** 2026-11-30

### Tools installed
| Tool | Version | Purpose |
|---|---|---|
| Node.js | v24.16.0 | JavaScript runtime |
| npm | 11.13.0 | Package manager |
| Git | 2.56.1.windows.1 | Version control |
| VS Code | 1.148.0 | Code editor |

### Problems encountered
- Typo in `git --version` (wrote `--versiob`), fixed by re-running the command.
- Accidentally set a placeholder email, found it with `git config --global --list`, and corrected it.

### Screenshot
![Versions](../screenshots/01-versions.png)

## Step 3: Create the Next.js project
**Date:** 2026-11-30

### Command
`npx create-next-app@latest temp-app` (TypeScript, ESLint, Tailwind, src directory, App Router)

### Why a temp folder
The repo already contained docs and a README, so I generated the app in a subfolder and moved the files up.

### Result
`npm run dev` shows the default Next.js page at localhost:3000.

### Screenshot
![Next.js running](../screenshots/02-nextjs-running.png)

## Step 4: Layout and branding


- Defined the color palette in `globals.css` using Tailwind v4 `@theme`
- Loaded Inter and Noto Naskh Arabic with `next/font/google`
- Built `Logo`, `Navbar` (with mobile menu) and `Footer` components
- Added a temporary hero section on the home page

![Desktop](../screenshots/03-layout-desktop.png)
![Mobile](../screenshots/03-layout-mobile.png)

## Step 5: Inner pages
- Created a reusable `PageHeader` component
- Built About, Teams, Fixtures, News, Gallery, Sponsors and Contact pages with placeholder content
- Learned: in the Next.js App Router, a folder with a `page.tsx` becomes a route

## Step 6: Database nd Backend
- created the Supabase project, ran the schema SQL, enabled RLS, connected with .env.local, and built a live fixtures page.

## Step 7: News and Teams from the database
- Teams page groups teams by category and lists players using a nested Supabase query
- News list and dynamic `news/[slug]` detail page, with `generateMetadata` for page titles
- Verified RLS: unpublished posts return 404
- Learned: dynamic routes, `notFound()`, `await params`

## Step 8: Admin login and dashboard
- Supabase Auth with public sign-ups disabled; admins listed in an `admins` table
- `is_admin()` database function plus RLS policies so only admins can write
- Server-side client (`@supabase/ssr`) and a `proxy.ts` that refreshes the session for /admin
- Login page, dashboard to add and delete news, logout
- Every server action re-checks admin status on the server
![Admin](../screenshots/07-admin.png)
![Fixture](../screenshots/09-admin-sections.png)


## Step 9: Admin sections
- Shared helpers: `requireAdmin`, safe image upload (type and size checks, random file names), Kabul time conversion
- Admin pages: Fixtures (add, edit, scores, status, delete), Teams & Players (with photo upload), Gallery
- Supabase Storage bucket `photos` (public read, admin-only write via policies)
- Public Gallery page and player photos now load from the database
- Learned: Next.js server actions have a 1 MB default body limit; raised to 4 MB for photos

## Step 10: Forms and inbox
- Contact/sponsorship and registration forms using server actions
- Validation on the server, a honeypot field against bots, and size limits enforced by database constraints
- Registration policy forces status "pending"; visitors can insert but never read
- Admin inbox to read messages, update registration status and delete