# Components reference (Phase 2)

Do not edit `css/site.css` or `js/site.js`. Page-only rules go in a `<style>` block (list them in your report). Reference page: `index.html`.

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
<script>document.documentElement.classList.add('js')</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="(copy the Google Fonts URL from index.html)" rel="stylesheet">
<link rel="stylesheet" href="css/site.css">
<script src="js/site.js" defer></script>
</head>
<body>
<!-- paste _partials/header.html -->
<main id="main"> ... </main>
<!-- paste _partials/footer.html -->
</body></html>
```
## Paths and aria-current
- Partials are written for the site root. In `laws/`, prefix every `href`/`src` with `../` (`../css/site.css`, `../js/site.js`, header/footer links, images are absolute so unchanged). Links between laws pages stay bare (`constitution.html`).
- Mark the current page: add `aria-current="page"` to its nav `<a>` (for About-menu pages that is the `<a>` inside `.dropdown`; also add it to the `About` toggle button). Laws pages: mark "Society Laws". Do not mark anything else.

## Layout
```html
<div class="container">...</div>          <!-- 1200px -->
<div class="prose">...</div>              <!-- 68ch -->
<section class="section">                 <!-- also .section--alt (paper-2), .section--dark, .section--tight -->
  <div class="container">
    <div class="section__head"><p class="eyebrow">Label</p><h2>Title</h2><p>Lede</p></div>
  </div>
</section>
<div class="grid grid--2|grid--3|grid--4">...</div>   <!-- 1 col mobile, 2 at 640, 3/4 at 900 -->
<div class="split split--wide-text"><div>text</div><div class="split__media"><img ...></div></div>
<div class="cluster">buttons</div>  <div class="stack">...</div>
<hr class="rule-double">  <hr class="rule-hair">
```
## Page header (every interior page, first thing in main)
```html
<header class="page-header"><div class="container">
  <p class="eyebrow">Section</p><h1>Title</h1><p class="page-header__lede">One-sentence lede.</p>
</div></header>
```
Optional `<p class="breadcrumb"><a href="index.html">Home</a> / Page</p>` above the eyebrow.

## Buttons and links
```html
<a class="btn btn--primary" href="join.html">Join</a>   <!-- clio -->
<a class="btn btn--outline" href="#">Outline</a>
<a class="btn btn--light" href="#">On dark</a>          <!-- .btn--sm = smaller -->
<a class="link-arrow" href="#">Read more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
```
## Editorial card
```html
<article class="card" data-reveal style="--i:0">
  <div class="card__media"><img src="..." width="768" height="578" alt="..." loading="lazy"></div>
  <div class="card__body"><p class="eyebrow">Eyebrow</p>
    <h3 class="card__title"><a href="x.html">Title</a></h3>
    <p class="card__text">Text.</p><span class="link-arrow">Label (arrow svg)</span></div>
</article>
```
Title link stretches over the whole card. Add `class="obj-top30"` to a group-photo `<img>` to keep heads.

## Events
```html
<div class="event-list"><article class="event">
  <div class="event__date" aria-hidden="true"><span class="event__month">Apr</span><span class="event__day">30</span></div>
  <div><p class="event__time">Apr 30, 2026 &middot; 5:00 pm</p><h3 class="event__title">Title</h3><p class="event__meta">Where / blurb</p></div>
</article></div>
```
Side panel: `<aside class="panel"><p class="eyebrow">..</p><h3>..</h3><p>..</p><a class="btn btn--primary">..</a><a class="btn btn--light">..</a></aside>`; two-column wrapper `.events-layout` (list + panel, sticky panel at 900). Calendar iframe: `<iframe class="calendar-embed" loading="lazy" title="...">`.

## Subsidiaries
```html
<div class="sub-grid"><a class="sub-card" href="subsidiaries.html#irc"><span class="sub-card__abbr">IRC</span><h3 class="sub-card__title">Name (arrow svg)</h3><p>One line.</p></a></div>
```
## Long-form
```html
<p class="dropcap">First paragraph...</p>
<figure class="pullquote"><p>&ldquo;Quote&rdquo;</p><figcaption>Source</figcaption></figure>   <!-- or blockquote.pullquote with cite -->
<figure class="figure"><img ...><figcaption>Caption</figcaption></figure>
<ol class="timeline"><li class="timeline__item"><span class="timeline__year">1765</span><p>Text.</p></li></ol>
```
## Bands
```html
<section class="band-dark"><div class="container band-dark__inner"><div>eyebrow, h2, p, .btn--light</div><div class="band-dark__num" aria-hidden="true">1960</div></div></section>
<section class="split-band"><div class="split-band__side split-band__side--whig"><span class="split-band__label">Whig</span><h2>..</h2><p>..</p></div><div class="split-band__side split-band__side--clio">...</div></section>
<section class="join-band"> see index.html (ghost "Whig"/"Clio" spans + .btn--join) </section>
<section class="facts"><div class="container"><ul class="facts__list"><li class="fact"><span class="fact__num">1765</span><span class="fact__label">Founded</span></li>...</ul></div></section>
```
## Document layout (laws pages)
```html
<div class="container doc-layout">
  <nav class="doc-toc" aria-label="Table of contents"><p class="doc-toc__title">Contents</p><ol><li><a href="#art-1">Article I</a></li></ol></nav>
  <article class="doc"><h2 id="art-1">Article I</h2><p>Verbatim text...</p><h3 id="sec-1">Section 1</h3><ol>..</ol></article>
</div>
```
`.doc-toc` is sticky from 900px; keep headings in `.doc` with `id`s. Verbatim text only.
## People and alumni
```html
<div class="person-grid"><article class="person"><span class="monogram" aria-hidden="true">IR</span><div><p class="person__role">President</p><h3 class="person__name">Name</h3><p class="person__meta">Class of 2027</p></div></article></div>   <!-- .monogram--clio for oxblood -->
<div class="alumni-grid"><article class="alumni-card [alumni-card--clio]"><p class="alumni-card__tag">Whig</p><h3 class="alumni-card__name">James Madison</h3><p>Description.</p></article></div>
```
## Reveal motion
Add `data-reveal` (and `style="--i:N"` for 60ms stagger within a group) to blocks. Content is visible without JS; reduced motion disables it. Do not put it on the page-header or first-screen hero text.

## Utilities
`.eyebrow`, `.text-muted`, `.center`, `.visually-hidden`, `.on-dark` (gold focus ring), `.obj-top30`. Footer year: `<span data-year>`.
Breakpoints: 640, 900, 1000 (desktop nav), 1200. Focus ring: 3px clio (gold-light on dark sections).
