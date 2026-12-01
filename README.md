# Aayush Sharma Portfolio

A personal brand platform with a public React/TypeScript portfolio and a separately built private admin application. The public site includes home, portfolio, project details, resume, about, contact, and the interactive Experience Lab. The admin workspace is being introduced in phases so existing portfolio content remains intact while CMS capabilities are added.

## Requirements

- Node.js 20 or newer
- npm

## Local development

```sh
git clone <repository-url>
cd portfolio-epic
npm ci
cp .env.example .env.local
npm run dev
```

`npm run dev` starts both applications: the portfolio at `http://localhost:8080` and the admin workspace at `http://localhost:8081`. The contact form works without a provider configuration by preparing an email in the visitor's mail app. To submit through Formspree instead, set `VITE_FORMSPREE_ENDPOINT` in `.env` to the HTTPS endpoint for the form, for example:

```dotenv
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
```

Do not put private API keys in `VITE_*` variables; Vite exposes them in the browser bundle. Supabase variables are only needed if the Supabase integration is used.

## Useful commands

```sh
npm run dev                # Start the portfolio (:8080) and admin (:8081)
npm run dev:portfolio      # Start only the public app
npm run dev:admin          # Start only the admin app
npm run build              # Build both applications
npm run build:portfolio    # Build public app into dist/
npm run build:admin        # Build admin app into apps/admin/dist/
npm run preview            # Preview the public production build
npm run lint               # Lint the public app
npm run typecheck          # Type-check both applications
npm test                   # Run the automated public-app tests
```

The `tailwind-plus/` directory contains third-party UI examples kept for reference; it is intentionally excluded from application linting and Tailwind class scanning.

## Routes

- `/` — Home
- `/portfolio` — Websites, social work, and templates
- `/about`, `/resume`, `/contact` — Profile, printable resume, and contact form
- `/experience-lab` — Interactive strategy experience

The admin Vite app lives in `apps/admin/`; shared CMS contracts live in `packages/contracts/`. This is an incremental monorepo: the existing public app remains at the repository root to avoid a risky move of the active site.

## Supabase CMS foundation

The migration at `supabase/migrations/20261130000000_cms_foundation.sql` creates content tables, an admin allowlist, published-only public reads, anonymous enquiry inserts, private admin message reads, and the `portfolio-media` bucket. The admin dashboard verifies both the Supabase session and `public.is_site_admin()`; RLS remains the security boundary for every data query.

Before signing in to the admin app:

1. Apply the checked-in migration to the configured Supabase project (for example, with the Supabase CLI `db push` or the SQL editor).
2. Create the owner account in Supabase Auth.
3. Add that exact Auth user to the admin allowlist from a trusted SQL session, replacing the email below:

   ```sql
   insert into public.site_admins (user_id)
   select id from auth.users where email = 'owner@example.com'
   on conflict (user_id) do nothing;
   ```

4. Ensure `.env` contains the public Supabase URL and publishable key. Never put a service-role key in a `VITE_*` variable or browser environment.

The admin shell and overview are Phase 1 foundation work. Content CRUD and public-site database reads are not connected yet; the public site intentionally continues to use its current data until those modules are implemented and tested. Do not use the dashboard counts as published analytics metrics. The public message insert policy is not rate limiting or spam filtering; before switching the contact form to direct database writes, add a server-side/edge-function abuse-control layer and validate it end to end.

When deploying as static SPAs, configure each app's host to serve its own `index.html` fallback for direct client-side routes. The public domain versus admin subdomain/path is a deployment decision to settle before release.
