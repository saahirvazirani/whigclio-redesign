# Whig-Clio website redesign: plan

Redesign of https://whigclio.princeton.edu as a static, multi-page mockup the Governing Council can review. Same content, new structure and visual system. Nothing here is published or sent to the live site.

## 1. Goals

1. Look like a 260-year-old society: editorial, institutional, confident. Not a stock WordPress theme.
2. Fix what the audit found: a broken public-calendar link, a stale events page, a homepage photo that crops off heads, missing alt text on 40+ images, the "Calender" typo, the `2024-` page address, no meta description, no Join call to action.
3. Make joining and attending obvious: every page ends with a path to the mailing list and the calendar.
4. Keep every word of the governing documents verbatim, but make them readable (table of contents, anchors).

## 2. Skills and tools used

| Stage | Skill / tool | Use |
|---|---|---|
| Research | gstack `/browse` | Scraped all 20 pages to `content/*.md`, captured image URLs, audited the live site |
| Design system | `ui-ux-pro-max` (`--design-system`, `typography`, `color`, `style`, `landing`, `gsap` domains) | Base palette (institutional navy + gold), serif pairing, Editorial Grid / Magazine style, subtle scroll-reveal spec, a11y checklist. Persisted to `design-system/whig-clio/MASTER.md` |
| Tokens | `design-system` skill (primitive → semantic → component tokens) | Shape of `css/tokens` section in `site.css` |
| Build | Subagents: Sonnet for the foundation (sets the aesthetic), Haiku for page fill-in | See section 6 |
| QA | gstack `/browse` + `ui-ux-pro-max` pre-delivery checklist + gstack `/design-review` criteria | Screenshots at 390 / 768 / 1440, contrast, alt text, link check, console errors |

Where the skill's output did not fit, this plan overrides it: the skill proposed a "Portfolio Grid" landing pattern and a bright secondary blue (`#2563EB`). Neither suits a debating society, so the layout is editorial and the second accent is Clio oxblood.

## 3. Design direction: "The Hall"

Editorial heritage. Think a well-set university press book crossed with a modern magazine site. Whig Hall's Ionic columns are the visual anchor. Two parties, two colors: **Whig navy** and **Clio oxblood**, with **gold** for small honours (rules, numerals, focus rings on dark).

Signature moves:
- Oversized serif display type, tight leading, with a small-caps "eyebrow" above every section (e.g. `EST. 1765 · PRINCETON`).
- Hairline rules and a double rule (`border-top: 3px double`) as section dividers, like a printed programme.
- Drop cap on the first paragraph of long-form pages (History, About, Senate).
- Pull quotes in large italic with an oxblood left rule.
- Roman-numeral or old-style figures for facts (`font-variant-numeric: oldstyle-nums`).
- Whig / Clio split motif: a two-tone 50/50 band used on the Senate page and the Join band.
- Full-bleed dark navy hero with the columns photo, a gradient scrim for legibility.

### Tokens (all pairs checked against WCAG 2.1)

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--paper` | `#F6F1E7` | page background (parchment) | |
| `--paper-2` | `#EDE5D6` | alternate section bg | |
| `--card` | `#FFFDF8` | cards | |
| `--ink` | `#1A1F2B` | body text | 14.6:1 on paper |
| `--ink-muted` | `#5B5E66` | meta, captions | 5.8:1 on paper |
| `--whig` | `#1E3A5F` | primary, links, headings accents | 10.2:1 on paper |
| `--whig-deep` | `#13233B` | hero, footer, dark bands | paper text 14.0:1 |
| `--clio` | `#7A2331` | second accent, pull-quote rule, primary button | white text 9.9:1 |
| `--gold` | `#9A5B0B` | numerals, small accents on light | 4.8:1 on paper |
| `--gold-light` | `#D9B26A` | accents and focus ring on dark | 7.9:1 on whig-deep |
| `--rule` | `#CDBFA6` | hairlines | decorative |

Typography (Google Fonts, `display=swap`, preconnect):
- Display / headings: **EB Garamond** 500–700 (skill pick). Hero `clamp(2.75rem, 6vw, 5.5rem)`, letter-spacing `-0.01em`.
- Body: **Crimson Pro** 400/600, 1.1875rem (19px), line-height 1.6, measure max 68ch. (Crimson Text was the skill pick; Crimson Pro is its variable successor with better screen hinting.)
- UI (nav, buttons, eyebrows, meta, tables): **Inter** 500/600, 0.8125–0.9375rem; eyebrows uppercase, letter-spacing 0.14em.

Spacing: spacious scale (skill density 3): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px. Container 1200px; prose 68ch. Radius: 2px (print feel). Shadows: almost none; cards use a 1px `--rule` border, hover lifts with `translateY(-2px)` and a soft shadow.

Motion (skill motion 4, "Subtle Scroll Reveal"): elements with `data-reveal` fade up 12px over 400ms `cubic-bezier(.2,.7,.2,1)` via IntersectionObserver, 60ms stagger for groups, no library. Content is visible by default; JS adds `.js` to `<html>` before hiding. Fully disabled under `prefers-reduced-motion`. Hover transitions 150–250ms.

Icons: inline SVG (Lucide shapes), `aria-hidden="true"` when decorative. No emoji.

## 4. Information architecture

Primary nav (desktop: inline with dropdown; mobile: full-screen sheet, 44px targets):
`About ▾ (About · History · Notable Alumni · Governing Council)` · `The Senate` · `Subsidiaries` · `Madison Award` · `Events` · `Society Laws` · **[Join Whig-Clio]** button.

| File | Source content | Notes |
|---|---|---|
| `index.html` | home, the-senate, subsidiaries, history, JMA | Full redesign, see section 5 |
| `about.html` | about, membership | Mission + how membership works + leadership link |
| `history.html` | history | Long-form with drop cap, pull quotes, a 1765→today timeline |
| `alumni.html` | notable-alumni | Card grid of alumni, party tag (Whig / Clio) where stated |
| `council.html` | governing-council-text (+ portrait URLs) | Officer cards with portrait, role, name, class year; replaces `2024-governing-council` |
| `senate.html` | the-senate | Whig/Clio split band, how a Senate debate works |
| `subsidiaries.html` | subsidiaries + irc, pdp, mock-trial, model-congress, honorary-debate-panel | Overview grid → anchored sections `#irc #pdp #mock-trial #model-congress #hdp` |
| `madison-award.html` | james-madison-award | Award story + laureate list (as given) |
| `events.html` | events | Embedded Public Google Calendar (iframe, lazy) + "Recent events" (3 past events) + subscribe buttons |
| `join.html` | home, membership, contact-us | Steps to join, mailing list button, both calendars, contact email, open-to-all statement |
| `laws/index.html` | society-laws | Hub of the four documents |
| `laws/constitution.html`, `laws/speakers-code.html`, `laws/senate-constitution.html`, `laws/free-expression.html` | matching content files | Verbatim text, sticky table of contents on desktop, anchored headings |

Links: mailing list `https://forms.gle/dryNSvXdaiHqgxig6`; Student calendar and Public calendar URLs from `content/home.md` notes (use the clean `https://calendar.google.com/...` URL only; the live site's public link is broken). Contact: `whigcliosociety@gmail.com` as a `mailto:` link.

## 5. Homepage sections

1. **Hero**: full-bleed columns photo (`PXL_20230224_221932831`) with navy scrim. Eyebrow `EST. 1765 · PRINCETON UNIVERSITY`. H1 "The American Whig‑Cliosophic Society". Lede: "The nation's oldest collegiate literary and debating society, founded by students like James Madison and Aaron Burr." Buttons: **Join the mailing list** (clio) · See upcoming events (outline, light).
2. **Facts strip** (four old-style numerals): `1765` founded · `250+ years` of Senate debate · `5` subsidiary organizations · `1960` first James Madison Award.
3. **What we do**: three editorial cards: Senate Debates → senate.html; Speakers & Events → events.html; Literary & Social life → about.html. Each with a photo from the existing gallery.
4. **Upcoming events**: left: three most recent event cards (date block in gold numerals); right: "Add the calendar" panel with both calendar buttons and the mailing list.
5. **The Subsidiaries**: five cards (IRC, PDP, Mock Trial, Model Congress, HDP) with one-line descriptions.
6. **From the archive**: history teaser, drop-cap paragraph, pull quote, link to History and Notable Alumni.
7. **James Madison Award** band (navy, gold rule) → madison-award.html.
8. **Join band** (Whig/Clio split): "Three events and you're a Member in Good Standing." + Join button.
9. **Footer** (whig-deep): society name + tagline, nav columns (Society · Programs · Governance), contact email, mailing list, calendars, "Open to all Princeton University students…" statement, Princeton University credit, Accessibility Help and Diversity & Non-Discrimination links (keep both from the live footer).

## 6. Build plan (subagents)

Stack: plain HTML + one stylesheet + one small script. No build step, no framework, no CDN JS. Images hotlinked from the live site at full size (strip `?resize=` params, use `?w=` widths via i0.wp.com for `srcset`). Every `<img>` has width/height (no layout shift), `loading="lazy"` below the fold, and real alt text.

| Phase | Agent | Model | Output |
|---|---|---|---|
| 1 Foundation | general-purpose | Sonnet | `css/site.css` (tokens, base, layout, components), `js/site.js` (nav, dropdown, mobile menu, reveal), `index.html`, `_partials/header.html` + `_partials/footer.html` (canonical copies), `COMPONENTS.md` listing every class |
| 2a Pages | haiku-worker | Haiku | about, history, alumni, council |
| 2b Pages | haiku-worker | Haiku | senate, subsidiaries, madison-award, events, join |
| 2c Pages | haiku-worker | Haiku | laws/index + 4 governing documents |
| 3 QA | main session | Opus | `/browse` screenshots at 390/768/1440, link check, alt check, console, contrast; fixes |

Phase 2 agents may not edit `css/site.css` or `js/site.js`; they reuse existing classes, and put any page-only rule in a `<style>` block, listed in their report. The header and footer must be pasted from `_partials/` unchanged except for the `aria-current="page"` marker and relative path prefix (`../` inside `laws/`).

## 7. Definition of done

- 15 pages, all nav links resolve, no console errors.
- No horizontal scroll at 375px; tap targets ≥ 44px; visible focus ring everywhere; skip link works.
- Every image has meaningful alt text (or `alt=""` if decorative).
- Text contrast ≥ 4.5:1 (all tokens above pass).
- `<title>` and meta description on every page; `lang="en"`.
- Governing documents match the scraped text word for word.
- Reduced motion: no animation.
