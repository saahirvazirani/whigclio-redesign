/* Whig-Clio redesign: vanilla JS, deferred. */
(function () {
  'use strict';
  /* 'js' class only switches the nav between inline (no JS) and menu; content never depends on it */
  document.documentElement.classList.add('js');

  var desktop = window.matchMedia('(min-width: 1000px)');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  /* ---- mobile menu ---- */
  function setMenu(open) {
    if (!toggle || !nav) return;
    if (open) { var hb = document.querySelector('.site-header').getBoundingClientRect().bottom; document.documentElement.style.setProperty('--nav-top', Math.max(0, hb) + 'px'); }
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || desktop.matches || !nav.classList.contains('is-open')) return;
      var f = Array.prototype.slice.call(nav.querySelectorAll('a[href], button')).filter(function (el) { return el.offsetParent !== null; });
      f.unshift(toggle);
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && !desktop.matches) setMenu(false);
    });
    var onChange = function () { if (desktop.matches) setMenu(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', onChange); else desktop.addListener(onChange);
  }

  /* ---- dropdowns ---- */
  var dds = Array.prototype.slice.call(document.querySelectorAll('.has-dropdown'));
  function setDD(item, open) {
    var btn = item.querySelector('.nav-dd-toggle');
    var menu = item.querySelector('.dropdown');
    if (!btn || !menu) return;
    btn.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  }
  dds.forEach(function (item) {
    var btn = item.querySelector('.nav-dd-toggle');
    var timer;
    if (!btn) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      dds.forEach(function (o) { if (o !== item) setDD(o, false); });
      setDD(item, open);
    });
    item.addEventListener('mouseenter', function () {
      if (!desktop.matches) return;
      clearTimeout(timer); setDD(item, true);
    });
    item.addEventListener('mouseleave', function () {
      if (!desktop.matches) return;
      timer = setTimeout(function () { setDD(item, false); }, 120);
    });
    item.addEventListener('focusout', function (e) {
      if (desktop.matches && !item.contains(e.relatedTarget)) setDD(item, false);
    });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setDD(item, false); btn.focus(); e.stopPropagation();
      }
    });
  });
  document.addEventListener('click', function (e) {
    if (!desktop.matches) return;
    dds.forEach(function (item) { if (!item.contains(e.target)) setDD(item, false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false); toggle.focus();
    }
  });
})();

/* ---- footer year ---- */
(function () {
  var y = document.querySelectorAll('[data-year]');
  for (var i = 0; i < y.length; i++) y[i].textContent = new Date().getFullYear();
})();

/* Table of contents: open on desktop, collapsed on small screens */
(function () {
  var d = document.querySelector('.doc-toc details');
  if (!d) return;
  var mq = window.matchMedia('(min-width: 900px)');
  function sync() { d.open = mq.matches; }
  sync();
  if (mq.addEventListener) mq.addEventListener('change', sync);
  d.addEventListener('click', function (e) { if (e.target.closest('a') && !mq.matches) d.open = false; });
})();

/* Click-to-load embeds: <button data-embed-src="..." data-embed-title="...">; nothing loads until asked */
(function () {
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-embed-src]');
    if (!btn) return;
    var src = btn.getAttribute('data-embed-src') || '';
    /* Only allow the Google Calendar embed origin */
    if (src.indexOf('https://calendar.google.com/calendar/embed?') !== 0) return;
    var f = document.createElement('iframe');
    f.src = src;
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
    f.title = btn.getAttribute('data-embed-title') || 'Embedded content';
    f.loading = 'lazy';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.className = 'calendar-embed';
    btn.replaceWith(f);
    f.focus();
  });
})();
