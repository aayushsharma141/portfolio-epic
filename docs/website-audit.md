# Portfolio Website Audit

**Audit date:** 2026-11-30<br>
**Branch:** `arena/8a67a74b-portfolio-epic`<br>
**Requested scope:** Main portfolio and Experience Lab<br>
**Status:** Local production-build and source audit completed; deployed-site verification is pending.

## URL and verification boundary

The repository declares **https://aayushsharma.dev/** as the canonical URL in `index.html`. This is the current configured website URL, not an assertion that the deployment is reachable or serving this branch. The sandbox cannot make outbound requests to that domain, and it has no installed browser automation/runtime for a real-device visit. The local Vite preview returned HTTP 200, but that does not verify the public deployment.

Consequently, this report separates confirmed local evidence from items that need a production browser or network check. It does **not** invent traffic, authority, analytics, user-feedback, Core Web Vitals, or competitor-comparison data.

## Executive summary

The local production build is healthy: typecheck, tests, build, and diff checks pass. The audit also fixed several concrete interaction and accessibility problems: reduced-motion could leave content hidden, heading words could clip on narrow screens, mobile section links could fail after SPA navigation, template actions were nonfunctional, the gallery trigger lacked keyboard support, and several displayed claims or prompts were misleading or unsupported.

The current codebase is **not yet approved as a verified deployed experience**. Live links and remote images, production console behavior, actual responsive layouts, Lighthouse/Core Web Vitals, crawler-visible route metadata, and competitive positioning remain unverified. No overall weighted score is published until those checks can be performed honestly.

## Validation evidence

| Check | Result |
|---|---|
| `npm run typecheck` | Passed |
| `npm test -- --reporter=dot` | Passed: 6 tests across 3 files |
| `npm run build` | Passed |
| `git diff --check` | Passed |
| `npm run lint` | Passed with 0 errors and 10 Fast Refresh warnings |
| Local Vite preview | HTTP 200; not the deployed site |
| Production browser / mobile device run | Not available in this sandbox |
| Lighthouse / Core Web Vitals | Not measured |
| External link and image reachability | Not checked; network policy blocks the target hosts |
| Analytics / traffic / authority data | Not available |

### Largest production output chunks (build report)

These are build artifacts, not measured page-load or Core Web Vitals results:

- Main JS: 298.97 kB raw / 96.72 kB gzip
- Motion vendor: 140.06 kB raw / 47.07 kB gzip
- GSAP vendor: 113.95 kB raw / 45.24 kB gzip
- CSS: 174.97 kB raw / 26.56 kB gzip
- Experience Lab route chunk: 74.90 kB raw / 21.44 kB gzip

## Findings resolved in the current branch

| Area | Finding and impact | Status / evidence |
|---|---|---|
| Reduced motion | Inline `opacity: 0` styles caused About, Resume, Contact, marquee, and Experience Lab content to remain invisible when GSAP was skipped. | Fixed by removing hidden-by-default styles and keeping animation as progressive enhancement. |
| Mobile typography | Kinetic text used non-breaking spaces, so multiword headings could overflow or clip on narrow viewports. | Fixed by restoring normal break opportunities between words. |
| Navigation | Mobile section links could navigate to a hash before the lazy home page rendered; the destination could be missed. | Fixed with a DOM-observed hash scroll and focus restoration; header tests cover Escape, navigation, and focus. |
| Menu accessibility | Mobile menu state was not exposed, Escape did not close it, and focus could be lost when the menu unmounted. | Added `aria-expanded`, `aria-controls`, accessible labels, Escape handling, and focus restoration. |
| Testimonials / claims | Unverified attributed quotes and unsupported satisfaction/support metrics weakened trust. | Replaced home testimonial carousel with first-party work highlights and replaced the hero metrics with profile-sourced outcomes. |
| Template actions | Preview and Download buttons had no destinations. | Removed dead actions; actions now render only for configured links, otherwise the card says links are coming soon. Removed `#` placeholders from template data. |
| Resume action | The button invoked the print dialog despite promising a download. | Renamed it “Print or Save as PDF” and changed the icon to match. |
| Lightbox | Gallery trigger was a pointer-only `div`, and the modal lacked a programmatic title. | Added keyboard activation, focus styling, a dialog title/description, reduced-motion handling, and a test for Enter/Space activation. |
| Contact form | A stalled request could leave the visitor on “Sending…” indefinitely; confirmation disappeared automatically. | Added a 15-second abort timeout with a specific error and a persistent confirmation with “Send another message.” |
| ROI calculator | Results could look like promises without showing the assumptions. | Labeled outputs as estimates and disclosed the fixed model assumptions and non-guarantee. |
| Experience Lab profiles | Hover-only cards concealed information from keyboard and reduced-motion users. | Added keyboard interaction and focus disclosure; reduced-motion mode shows the traits without animation. |
| Performance | Some portfolio imagery loaded eagerly and touch swipes triggered state updates on every move. | Added lazy/async image behavior where appropriate and moved swipe tracking into refs. |
| Footer | “Live Chat” linked to the contact page, but no live chat existed. | Replaced the false service label with real portfolio actions. |
| Not found / route content | A stale photographer-project route could surface unrelated sample portfolio claims. | Removed the stale route so unknown project URLs resolve to the not-found page. |

## Remaining findings and severity

Severity definitions: **P1** blocks production sign-off; **P2** should be addressed before a polished public launch; **P3** is a lower-priority improvement.

| Severity | Finding | Evidence / next verification |
|---|---|---|
| P1 | The public deployment has not been opened or exercised. | Verify the configured canonical URL, deployed commit, direct route loads, network requests, console, and mobile/desktop layouts in a real browser. The local preview is not evidence of deployment health. |
| P1 | External social, project, and Unsplash image URLs have not been checked for redirects, 404s, or stale preview hosts. | Run a production link/image checker from a network that can reach those domains; verify each link’s ownership and destination. |
| P2 | Route-specific SEO metadata is updated by client-side React effects. Crawlers that do not execute the app may see the generic `index.html` metadata on every route. | Inspect the raw HTML for `/about`, `/portfolio`, `/resume`, `/contact`, and `/experience-lab`; consider prerendering/SSR or route-specific static metadata if route SEO matters. |
| P2 | There is no browser-level end-to-end suite covering full user journeys. Current automated coverage is six tests for form states, header behavior, and image keyboard activation. | Add Playwright/Cypress coverage for home-to-section navigation, route reloads, filter controls, print flow, modal close/focus return, and mobile menu behavior. |
| P2 | No field performance data or Lighthouse run is available. Bundle sizes alone cannot predict LCP, INP, CLS, or real-device performance. | Run Lighthouse on the deployed site at mobile and desktop settings; collect Core Web Vitals only if analytics/RUM is actually configured. |
| P2 | Competitive positioning is not independently evaluated. | Compare the live portfolio with an agreed set of peers using real pages; avoid claiming a market ranking without evidence. |
| P3 | Lint reports 10 `react-refresh/only-export-components` warnings in shared/generated UI modules. | Non-blocking; split shared exports or add narrowly scoped lint configuration if clean lint output is a release requirement. |

## Audit scoring

The requested weights are retained, but live scores are **deferred** because the deployed site and its rendered behavior have not been verified. Assigning a weighted score now would imply evidence that is not available.

| Category | Weight | Status |
|---|---:|---|
| UX & Navigation | 20% | Source/local evidence only; live responsive behavior pending |
| UI & Visual Design | 20% | Not scored; no rendered browser review |
| Functionality | 25% | Partial automated coverage; end-to-end production flows pending |
| Performance & SEO | 20% | Build artifacts/source review only; no Lighthouse, CWV, or crawler verification |
| Competitive Positioning | 15% | Not scored; no live competitor comparison |
| **Overall** | **100%** | **Deferred pending production verification** |

## Improvement roadmap

### Immediate — production validation

1. Confirm `https://aayushsharma.dev/` is the current production URL and identify the deployed commit.
2. Load every route directly and through in-app navigation; exercise the home section anchors from both the homepage and interior pages.
3. Check the browser console and network panel; verify external images, social links, project links, and the contact endpoint.
4. Test at narrow mobile, tablet, and desktop widths; repeat with reduced motion and keyboard-only navigation.
5. Run Lighthouse mobile/desktop and a screen-reader smoke test; record results without substituting estimates for measurements.

### Short term — reliability and SEO

1. Add browser-level end-to-end tests for core journeys and dialogs.
2. If direct-route metadata is absent in raw HTML, prerender the primary pages or adopt a rendering strategy that supplies route-specific metadata to crawlers.
3. Remove or replace any project/social URLs that are unavailable, preview-only, or not owned by the portfolio author.
4. Revisit the ten lint warnings only if they affect the team’s HMR workflow or release policy.

### Longer term — growth and differentiation

1. Add analytics only with a defined privacy policy and consent approach; until then, keep traffic and conversion claims unavailable.
2. Use observed user journeys and accessibility feedback—not assumed preferences—to refine the information hierarchy.
3. Compare the Experience Lab against selected public portfolios after the deployed build can be reviewed.

## Copy-paste Lovable instructions

```text
Audit the deployed portfolio at https://aayushsharma.dev/ and its /experience-lab route. Do not assume the deployed site matches the repository. First verify the live deployment and direct route loading. Test mobile (320px, 375px, 768px) and desktop widths, keyboard-only navigation, reduced-motion preference, every CTA/link/form/modal/slider, print-to-PDF behavior, and console/network errors. Check that all remote images and external links resolve and point to intended destinations. Run Lighthouse mobile and desktop, report actual LCP/INP/CLS and accessibility findings with evidence, and do not invent analytics, authority, traffic, user feedback, or competitor rankings. Keep existing working content and interactions; propose fixes by severity and validate each fix on the deployed preview before claiming completion.
```
