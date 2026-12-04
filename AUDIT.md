# Security and compliance audit (2026-12-03)

Scope: this repository as deployed to GitHub Pages: 15 static HTML pages, `css/site.css`, `js/site.js`. No backend, no forms, no accounts, no analytics, no cookies set by the site.

> **Not legal advice.** The compliance section was produced with the `compliance-auditor` skill. It helps engineers reason about privacy obligations; it is not a substitute for a qualified lawyer. Have one review it before relying on it, especially if this concept becomes the Society's real site.

## 1. Security (`security-audit` skill, guidance mode)

No confirmed vulnerabilities. The site has no logins, no user data and no server, so there is no trust boundary an attacker could cross beyond the visitor's own browser.

Checked:

| Area | Result |
|---|---|
| DOM sinks (`innerHTML`, `document.write`, `eval`, `postMessage`, storage) | None used. `js/site.js` only toggles classes and creates one iframe. |
| Click-to-load calendar | Hardened: the script now refuses any `data-embed-src` that is not `https://calendar.google.com/calendar/embed?…`, and the iframe is sandboxed (`allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox`) with `strict-origin-when-cross-origin` referrer policy. |
| Content Security Policy | Added to every page as a `<meta>` tag: `default-src 'none'`; scripts only from the site plus the one inline line (pinned by SHA-256 hash); fonts from Google Fonts; images from the site, `i0.wp.com` and `whigclio.princeton.edu`; frames only from `calendar.google.com`; no `connect`, `form-action`, `base-uri` or plugins. Verified in the browser: no violations, fonts, images and the calendar all load. |
| Referrer | `strict-origin-when-cross-origin` on every page. |
| Links | No `target="_blank"` (no reverse-tabnabbing risk); no `http://` links in page markup. |
| Supply chain | No third-party JavaScript. Google Fonts CSS cannot carry Subresource Integrity because Google varies it per browser. |

Hardening notes (not vulnerabilities):
- GitHub Pages cannot set response headers, so `frame-ancestors` / `X-Frame-Options` (clickjacking) and HSTS preload are unavailable. Risk is negligible here because no page has a state-changing action. If the site moves to a host that allows headers (Netlify, Cloudflare Pages, Princeton's WordPress), send the same CSP as a header plus `frame-ancestors 'none'`.
- `style-src` allows `'unsafe-inline'` because three pages have small `<style>` blocks. Moving those rules into `site.css` would allow removing it.

## 2. Compliance (`compliance-auditor` skill, scaled down)

The skill's full pipeline drafts a privacy policy and terms for a product that collects data. This site collects nothing itself, so I ran its intake, code data-flow audit (Phase 3) and code/UI punch list (Phase 9), and did not draft legal documents.

Intake (assumptions, confirm if wrong): unofficial student concept, not the Society's site; visitors are Princeton students and staff, possibly anywhere; no existing privacy page; no attorney involved.

### Data flows found in the code

| Third party | Triggered by | What it receives | File |
|---|---|---|---|
| Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`) | Every page load | Visitor IP address, user agent, referring page | `<head>` of every page |
| Automattic image CDN (`i0.wp.com`) and `whigclio.princeton.edu` | Pages with photos | IP address, user agent | `index.html`, `history.html`, `senate.html`, `subsidiaries.html`, `join.html`, `madison-award.html` |
| GitHub Pages (host) | Every request | IP address in GitHub's server logs | hosting |
| Google Calendar | Only after the visitor clicks "Show the public calendar" | IP address, Google cookies if signed in | `events.html`, `index.html` |
| Google Forms (mailing list), Google Calendar links | Only when the visitor follows the link | Whatever they submit on Google's site | links only |

The site sets no cookies and uses no local storage.

### Findings and punch list

1. **Google Fonts sends every visitor's IP address to Google.** EU courts have treated this as a GDPR problem when done without consent (LG München I, 3 O 17493/20, January 2022). Fix: self-host the three font families (all SIL Open Font License) in `/fonts` and drop the Google Fonts link and its CSP entries. *Not done yet: it means downloading the font files; awaiting approval.*
2. **Hotlinked photos** send visitor IPs to Automattic and Princeton, and the images vanish if the live site changes. Fix: copy the photos into `/img` with permission from the Society.
3. **Calendar embed**: already fixed by click-to-load; nothing is sent to Google until the visitor asks.
4. **Privacy note**: if this becomes the real site, add a short privacy page listing the flows above (host, fonts if not self-hosted, calendar, Google Forms). Use only real mailboxes: the only confirmed one is `whigcliosociety@gmail.com`.
5. **Accessibility** (WCAG 2.1 AA, partial check): text contrast passes (lowest pair 5.45:1), every image has alt text, one `h1` per page with no skipped heading levels, visible focus ring, skip link, 44px tap targets, no horizontal scroll at 375px. Not tested: screen readers, full keyboard walkthrough, zoom to 400%.
6. **People's names**: the Governing Council and alumni pages republish names from the Society's own public site. Fine for a concept; the Society should approve before any official use.
