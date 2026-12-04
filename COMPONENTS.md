# Components reference (v2, "The Record")

Do not edit `css/site.css` or `js/site.js`. Page-only rules go in a `<style>` block (list them in your report). Reference page: `index.html`. Spec: `DEAI-PLAN.md` sections 2, 3, 5.

## Page skeleton (page at site root)
```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex, nofollow">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page | Whig-Clio</title>
<meta name="description" content="...">
<meta property="og:title" content="..."><meta property="og:description" content="...">
<meta name="theme-color" content="#FDFDFB">
<script>document.documentElement.classList.add('js')</script>
<!-- Fonts are self-hosted in fonts/ (@font-face rules at the top of css/site.css). Preload the two main files: -->
<link rel="preload" href="fonts/source-serif-4-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/libre-caslon-display-latin.woff2" as="font" type="font/woff2" crossorigin>
<!-- Also copy the Content-Security-Policy and referrer <meta> tags from index.html. Never add Google Fonts or other third-party CSS/JS. -->
<link rel="stylesheet" href="css/site.css">
<script src="js/site.js" defer></script>
</head>
<body>
<!-- paste _partials/header.html -->
<main id="main"> ... </main>
<!-- paste _partials/footer.html -->
</body></html>
```
The inline `js` class script only switches the nav between inline (no JS) and menu. Content never depends on it.

## Paths and aria-current
- Partials are written for the site root. In `laws/`, prefix every `href`/`src` with `../` (`../css/site.css`, `../js/site.js`, header/footer links). Links between laws pages stay bare (`constitution.html`).
- Mark the current page with `aria-current="page"` on its nav `<a>` (About-menu pages: the `<a>` in `.dropdown` and the `About` toggle button). Laws pages: "Society Laws". Nothing else.

## Layout
```html
<div class="container">...</div>                 <!-- 1200px -->
<div class="prose">...</div>                     <!-- 68ch measure -->
<section class="section">                        <!-- .section--tight (40px), default (64px), .section--loose (72-128px), .section--rule adds a top hairline -->
  <div class="container">
    <div class="section__head"><h2>Title</h2><p>One plain sentence.</p></div>
  </div>
</section>
<div class="cols"> <div class="prose">text</div> <figure class="figure">...</figure> </div>   <!-- text + media, 5:6 at 900px; .cols--reverse flips the ratio -->
<div class="cluster">link, link, button</div>  <div class="stack">...</div>
```
Vary `section--tight / default / --loose` by content. Do not give every section the same spacing. Headings sit close to what follows (small bottom margin, large top margin).

## Page header (every interior page, first thing in main)
```html
<header class="page-header"><div class="container">
  <h1>Title</h1><p class="page-header__lede">One-sentence lede.</p>
</div></header>
```
Optional `<p class="breadcrumb"><a href="index.html">Home</a> / Page</p>` above the h1.

## Links and buttons
```html
<a href="about.html">Plain text link (underline, accent colour; never an arrow)</a>
<a class="ext" href="https://...">External link (adds a small marker)</a>
<a class="btn" href="join.html">The single primary action on the screen</a>
<a class="btn btn--quiet" href="#">Secondary action</a>      <!-- .btn--sm = compact -->
```
The header Join button is already `.btn--quiet`, so a page may have one filled `.btn`.

## Figure, quote, party word
```html
<figure class="figure"><img src="..." width="768" height="578" alt="..." loading="lazy"><figcaption>Caption.</figcaption></figure>
<figure class="quote"><p>&ldquo;Quote text.&rdquo;</p><figcaption>Attribution</figcaption></figure>   <!-- or blockquote.quote with footer -->
<span class="party party--whig">Whig</span>  <span class="party party--clio">Clio</span>
```
Add `class="obj-top30"` to a group-photo `<img>` to keep heads. `.dropcap` on one paragraph (History only).

## Events (dated rows)
```html
<ul class="event-list"><li class="event">
  <div class="event__date"><time datetime="2026-04-30">Apr 30, 2026</time><span>5:00 pm</span></div>
  <div><h3 class="event__title"><a href="events.html">Title</a></h3><p class="event__place">Place or one line.</p></div>
</li></ul>
```
Click-to-load calendar (nothing loads until clicked; JS swaps the button for an iframe):
```html
<div class="embed-slot"><button class="btn btn--quiet" type="button" data-embed-src="EMBED_URL" data-embed-title="Whig-Clio public calendar">Show the public calendar</button>
<noscript><p>The embedded calendar needs JavaScript. Use the calendar links instead.</p></noscript></div>
```
Embed URL is in `content/links-and-images.md` (use `bgcolor=%23FDFDFB`; write `&amp;` in HTML).

## Subsidiaries (definition list)
```html
<dl class="entries"><dt><a href="subsidiaries.html#irc">Name</a></dt><dd>One sentence.</dd></dl>
```
## Council roster
```html
<table class="roster"><caption>Upper Council</caption>
<thead><tr><th scope="col">Office</th><th scope="col">Name</th><th scope="col">Class</th></tr></thead>
<tbody><tr><td>President</td><td>Name</td><td>2027</td></tr></tbody></table>
```
## Register list (laureates, alumni)
```html
<ul class="register"><li><span class="register__year">2025</span><span class="register__name">Joseph Manchin III</span></li></ul>      <!-- laureates; add .register--columns for two columns -->
<ul class="register register--alumni"><li><span class="register__name">James Madison</span><span class="register__party register__party--whig">Whig</span><span class="register__year">1771</span><span class="register__note">One-line note.</span></li></ul>
```
## Party comparison (Senate)
```html
<div class="parties"><div class="parties__whig"><h3>Whig</h3><p>...</p></div><div class="parties__clio"><h3>Clio</h3><p>...</p></div></div>
```
## Timeline (History)
```html
<ol class="timeline"><li class="timeline__item"><span class="timeline__year">1765</span><p>Text.</p></li></ol>
```
## Society Laws (unchanged class names)
```html
<div class="container doc-layout">
  <nav class="doc-toc" aria-label="Table of contents"><details open><summary>Contents</summary><ol><li class="toc-h2"><a href="#art-1">Article I</a></li><li class="toc-h3">...</li></ol></details></nav>
  <article class="doc"><h2 id="art-1">Article I</h2><p>Verbatim text...</p><h3 id="sec-1">Section 1</h3></article>
</div>
<ul class="laws-next"><li><a href="speakers-code.html">Speaker&rsquo;s Code</a></li></ul>   <!-- plain links, no arrows -->
```
Keep ids on headings; verbatim text only.

## Utilities
`.text-muted`, `.visually-hidden`, `.obj-top30`, `.cluster`, `.stack`. Footer year: `<span data-year>`. Breakpoints: 640, 900, 1000 (desktop nav), 1100. Focus ring: 3px accent.

## Banned patterns (zero of each on every page)
- Eyebrow or kicker labels above headings
- Uppercase or letter-spaced labels
- Scroll reveal, `data-reveal`, content hidden until JS or scroll
- Metric or facts strips (big numerals with captions)
- Identical card grids (use lists, tables, definition lists)
- Monogram circles or initials tiles
- Italic pull quotes, or quotes with a side stripe
- Arrow icons on internal links (`link-arrow`)
- Cream or gold colours; Inter; shadows, gradients, rounded corners
- Slogan or aphorism headings ("Stay in the loop", "a society of ideas")
- Em dashes in new copy (verbatim documents excepted)
- More than one primary (filled) button per screen
