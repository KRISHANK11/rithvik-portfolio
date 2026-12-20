(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nav = document.getElementById('nav');
  var btn = document.getElementById('menuBtn');
  var links = document.getElementById('links');
  var desktop = window.matchMedia('(min-width: 821px)');

  document.getElementById('yr').textContent = new Date().getFullYear();

  // Mobile menu
  function setMenu(open, returnFocus) {
    links.classList.toggle('open', open);
    nav.classList.toggle('menu-open', open);
    document.documentElement.classList.toggle('lock', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open && returnFocus) btn.focus();
  }
  function isOpen() { return btn.getAttribute('aria-expanded') === 'true'; }
  btn.addEventListener('click', function () { setMenu(!isOpen()); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) setMenu(false, true); });
  document.addEventListener('click', function (e) { if (isOpen() && !nav.contains(e.target)) setMenu(false); });
  (desktop.addEventListener ? desktop.addEventListener('change', onBreak) : desktop.addListener(onBreak));
  function onBreak() { if (desktop.matches) setMenu(false); }

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Active nav link
  var map = {};
  links.querySelectorAll('a[href^="#"]').forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(map).forEach(function (k) { map[k].classList.remove('on'); map[k].removeAttribute('aria-current'); });
        var a = map[e.target.id];
        if (a) { a.classList.add('on'); a.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { so.observe(s); });
  }

  // Nav background + light hero parallax
  var par = document.querySelector('[data-parallax]');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('solid', y > 24);
    if (par && !reduce && desktop.matches && y < window.innerHeight) {
      par.style.transform = 'translateY(' + (-y * parseFloat(par.dataset.parallax)).toFixed(1) + 'px)';
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
})();
