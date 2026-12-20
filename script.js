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

/* Background music */
(function () {
  'use strict';
  var audio = document.getElementById('bgm');
  var btn = document.getElementById('musicBtn');
  if (!audio || !btn) return;

  var KEY = 'rr-music-off';
  var tip = btn.querySelector('.tip');
  var gestures = ['pointerup', 'touchend', 'keydown', 'click'];
  var opts = { capture: true, passive: true };
  var userOff = false, tipTimer;
  try { userOff = localStorage.getItem(KEY) === '1'; } catch (e) {}

  audio.volume = 0.2;

  // Keep the button in sync with real playback
  function render() {
    var on = !audio.paused && !audio.ended;
    btn.setAttribute('data-on', on);
    btn.setAttribute('aria-label', on ? 'Turn music off' : 'Turn music on');
    tip.textContent = on ? 'Music On' : 'Music Off';
  }
  ['play', 'playing', 'pause', 'ended'].forEach(function (ev) { audio.addEventListener(ev, render); });

  function flashTip() {
    btn.classList.add('show');
    clearTimeout(tipTimer);
    tipTimer = setTimeout(function () { btn.classList.remove('show'); }, 1600);
  }
  function save(off) {
    try { if (off) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch (e) {}
  }
  function play() {
    var p;
    try { p = audio.play(); } catch (e) { return Promise.resolve(false); }
    return p && p.then ? p.then(function () { return true; }, function () { return false; }) : Promise.resolve(!audio.paused);
  }

  // Autoplay blocked: start on the first real interaction (never if the visitor turned music off)
  function onGesture(e) {
    if (btn.contains(e.target) || (e.type === 'keydown' && e.key === 'Escape')) return;
    if (userOff || !audio.paused) { disarm(); return; }
    play().then(function (ok) { if (ok) disarm(); });
  }
  function arm() { gestures.forEach(function (g) { document.addEventListener(g, onGesture, opts); }); }
  function disarm() { gestures.forEach(function (g) { document.removeEventListener(g, onGesture, opts); }); }

  // Missing or unsupported file: hide the button, stay silent
  function unavailable() { disarm(); btn.hidden = true; }
  audio.addEventListener('error', unavailable);
  if (audio.error) { unavailable(); return; }
  setTimeout(function () { if (audio.error) unavailable(); }, 2500); // in case the error fired before this script ran

  function reveal() { btn.hidden = false; render(); }
  if (audio.readyState >= 1) reveal(); else audio.addEventListener('loadedmetadata', reveal, { once: true });

  btn.addEventListener('click', function () {
    disarm();
    if (audio.paused) {
      userOff = false; save(false);
      play().then(render);
    } else {
      userOff = true; save(true);
      audio.pause(); render();
    }
    flashTip();
  });

  if (!userOff) play().then(function (ok) { if (!ok) arm(); });
})();
