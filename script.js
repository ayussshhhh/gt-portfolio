(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  /* 1. Preloader: CSS runs the curtain, JS removes it afterwards */
  var pre = doc.getElementById('preloader');
  if (pre) {
    if (reduce) { pre.remove(); }
    else {
      var gone = function () { if (pre.parentNode) pre.remove(); };
      pre.addEventListener('animationend', gone);
      setTimeout(gone, 2200);
    }
  }

  /* 12. Theme toggle */
  var toggle = doc.querySelector('[data-theme-toggle]');
  function syncTheme() {
    var dark = root.getAttribute('data-theme') === 'dark';
    if (toggle) toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  syncTheme();
  if (toggle) toggle.addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') === 'dark';
    if (dark) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', 'dark');
    try { localStorage.setItem('theme', dark ? 'light' : 'dark'); } catch (e) {}
    syncTheme();
  });

  /* 13. Experience tabs */
  root.classList.add('js');
  var tabs = $$('.tab[data-tab]'), cards = $$('.exp-card[data-tags]');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var key = tab.getAttribute('data-tab');
      tabs.forEach(function (t) { t.setAttribute('aria-pressed', t === tab ? 'true' : 'false'); });
      cards.forEach(function (c) {
        var match = key === 'all' || c.getAttribute('data-tags').split(/\s+/).indexOf(key) !== -1;
        if (match) c.removeAttribute('hidden'); else c.setAttribute('hidden', '');
      });
    });
  });

  /* 14. Logo fallback */
  function fallback(img) {
    if (!img.parentNode) return;
    var span = doc.createElement('span');
    span.className = 'initial';
    span.textContent = (img.getAttribute('data-logo-alt') || '').charAt(0);
    img.parentNode.replaceChild(span, img);
  }
  $$('.exp-logo [data-logo]').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) fallback(img);
    else img.addEventListener('error', function () { fallback(img); });
  });

  /* 10. Count-up */
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target) || reduce) return;
    var start = null, dur = 1200;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString('en-US');
    }
    el.textContent = '0';
    requestAnimationFrame(step);
  }

  /* 11. Reveal on scroll (also drives charts and counts) */
  var targets = $$('.reveal, .chart-card, .ring-card, .funnel-card');
  function show(el) {
    el.classList.add('is-in');
    $$('.count[data-count]', el).forEach(countUp);
  }
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    targets.forEach(function (el) { io.observe(el); });
  }
})();
