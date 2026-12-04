# Removing the AI tells: plan (v2 of the redesign)

Method: the checklist of 62 AI design patterns that Impeccable (https://impeccable.style/slop) catches, plus its `critique` / `audit` / `polish` / `distill` workflow (https://impeccable.style/docs). Every change below names the rule it answers. Content and page structure stay; the governing documents stay word for word.

## 1. What the v1 site gets wrong

Counted on the v1 build (15 pages):

| Impeccable rule | Where it shows in v1 | Count |
|---|---|---|
| `kicker-above-heading`, `wide-tracking`, `all-caps-body` | Small gold uppercase label (0.14–0.18em tracking) above almost every heading | 64 eyebrows |
| `content-hidden-at-rest` | Sections fade in on scroll; invisible until JS runs and you scroll | 155 `data-reveal` |
| `hero-metric-layout` | Homepage facts strip: 1765 / 250+ / 5 / 1960 in big numerals | 1 |
| `identical-card-grids`, `icon-tile-stack` | 3 "What we do" cards, 10 subsidiary cards, 11 alumni cards, 42 council cards with circular monograms | 66 cards |
| `cream-palette`, `ai-color-palette` | Parchment background with navy + gold, the reflexive "heritage" palette | site-wide |
| `overused-font` | Inter for all UI text | site-wide |
| `single-font` | EB Garamond headings + Crimson Pro body: two near-identical old-style serifs | site-wide |
| `oversized-h1` | Homepage H1 up to 5.5rem over a dark scrim | 1 |
| `italic-serif-display`, `side-tab` / `border-accent-on-rounded` | Italic pull quotes with an oxblood left stripe | 4 |
| decorative filler | Giant outline "1960", faded "Whig" / "Clio" words in the split band, arrows on every link | 29 arrow links |
| `aphoristic-cadence`, `theater-slop-phrase` | "a society of ideas", "Many members call one of these groups home", "Stay in the loop", "Three events and you're a Member in Good Standing." | ~10 headings |
| `monotonous-spacing` | Every section has the same top/bottom padding | site-wide |

## 2. Direction: "The Record"

Stop dressing the site up as heritage and let the Society's own material carry it. The site should read like the Society's register: dated, specific, plainly set, with type that has a reason to be here.

- **Type with provenance.** Headings in **Libre Caslon Display**: Caslon is the face of the Declaration of Independence, set eleven years after the Society's founding. Body in **Source Serif 4** (a sturdy screen serif, clearly different from the display face). Interface text (nav, buttons, dates, table headers) in **Public Sans**, the U.S. government's open typeface, instead of Inter. No uppercase tracked labels; small caps only for real abbreviations.
- **Color with meaning.** White marble paper `#FDFDFB`, ink `#16181D`, rules `#D9D6CE`. One accent: Princeton orange, darkened for text `#A84F00` (5.4:1 on paper; check), used for links and the current page only. **Whig blue `#1F3A60` and Clio red `#8A2432` appear only where they mean the party** (party labels, the Senate page, alumni party tags). No cream, no gold.
- **Hierarchy from content, not labels.** Headings say what the section is ("Upcoming events", "Subsidiaries", "Membership"). Dates, places and class years carry the detail.
- **Lists and tables where the content is a list.** Council = a roster table (Office, Name, Class). Subsidiaries = a list of five entries with a sentence each. Alumni = a register (Name, Party, Class, note). Events = dated rows. Laureates = year + name columns. No cards except where an item genuinely has a photo.
- **Nothing hidden at rest.** Remove scroll-reveal. Motion only for hover/focus colour and underline changes (150 ms) and the mobile menu.
- **Varied rhythm.** Headings sit close to their content; sections get different spacing depending on what is in them; one strong image per page at most above the fold.
- **Square, flat.** Radius 0, no shadows, hairline rules only where they separate things.

## 3. Page-by-page

**Homepage**
- Hero: H1 "The American Whig‑Cliosophic Society" at a moderate size (max ~3.25rem) beside the Whig Hall columns photo, not over it. One factual sentence: founded 1765, oldest collegiate literary and debating society in the U.S., founded by students including James Madison and Aaron Burr. One primary button (Join the mailing list) and one text link (Upcoming events). Delete the facts strip.
- Next, what visitors came for: **Upcoming events** (dated list + both calendar links) and **How to join** (the real three-event rule, in one paragraph).
- "What we do": one image + three short headed paragraphs (Senate debates, Speakers, Literary and social life), not three identical cards.
- Subsidiaries: the five as a simple list.
- History: two paragraphs and a link; at most one quote, set in roman with attribution, no side stripe.
- James Madison Award: plain section with the three most recent laureates and a link. No giant "1960".
- Remove the split Whig/Clio band; the closing call to action becomes one line with the Join link.
- Footer: keep content, drop decorative rules.

**About, History, Senate**: remove eyebrows and reveal; one drop cap at most per site (History only); pull quotes in roman without stripes; Senate's Whig/Clio comparison becomes two plain columns headed in party colours.

**Council**: roster tables per body (Upper, Lower, Subsidiary leaders, Compliance Committee); trustees as a sentence. Drop monograms.

**Alumni**: register list. **Subsidiaries**: overview list linking to the five sections; each section keeps its photo. **Madison Award**: two-column year/name list without gold. **Events**: dated rows; the Google Calendar loads only when the visitor clicks "Show calendar" (also a privacy improvement, see the compliance audit). **Join**: numbered steps stay (they are a real sequence) but plain.

**Society Laws**: no content change; swap fonts, drop eyebrows, keep TOC.

**Copy rules**: plain informative headings; no slogans, no "Stay in the loop"; no em dashes in our own copy (documents excepted, verbatim); one primary button per screen.

## 4. Execution

| Phase | Agent | Model | Scope |
|---|---|---|---|
| A | general-purpose | Sonnet | New tokens and components in `css/site.css`; remove reveal from `js/site.js`; new partials; rebuilt `index.html`; rewrite `COMPONENTS.md` with the banned-pattern list |
| B1 | haiku-worker | Haiku | about, history, alumni, council, senate |
| B2 | haiku-worker | Haiku | subsidiaries, madison-award, events, join, laws/* |
| C | main | Opus | Re-run the counts in section 1 (target zero for every row), screenshots at 390 / 1440, contrast, links |
| D | main | Opus | `security-audit` (guidance mode) and `compliance-auditor` passes; fixes; push |

## 5. Done when

- Section 1 counts are all zero (eyebrows, reveal, metric strip, identical card grids, cream, Inter, italic stripe quotes, arrows on internal links, slogan headings).
- No horizontal scroll at 375px; every page passes link, alt, console and contrast checks again.
- Governing documents still match the source word for word.
