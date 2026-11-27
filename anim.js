/* Seed concept animation layer: GSAP + ScrollTrigger + Lenis. Transform and opacity only (one clip-path wipe in the pinned story). */
(function () {
  var root = document.documentElement;
  if (!window.gsap || !window.ScrollTrigger || !root.classList.contains('anim')) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* one shared rAF loop for Lenis and GSAP (touch keeps native scrolling) */
  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href'), el = id.length > 1 && $(id); if (!el) return;
        e.preventDefault(); lenis.scrollTo(el, { offset: 0, duration: 1.6 });
      });
    });
  }
  root.style.scrollBehavior = 'auto';

  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: function (s) { gsap.set('.progress i', { scaleX: s.progress }); } });

  /* split headlines into masked words (keeps <em>) */
  function split(el) {
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w'; var i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w);
          });
          n.parentNode.replaceChild(f, n);
        } else if (n.nodeType === 1) walk(n);
      });
    })(el);
    el.setAttribute('aria-label', el.textContent);
    return $$('.w>span', el);
  }

  /* hero entrance */
  var h1w = split($('.hero h1'));
  gsap.set(h1w, { yPercent: 115 });
  gsap.set(['.hero .eyebrow', '.hero-sub', '.hero-cta'], { opacity: 0, y: 24 });
  gsap.set('.hero-float', { opacity: 0, y: 40, scale: .9 });
  gsap.set('.badge', { opacity: 0, scale: .6 });
  gsap.timeline({ defaults: { ease: 'power3.out' }, delay: .15 })
    .to('.hero-bg img', { scale: 1, duration: 2.2, ease: 'power2.out' }, 0)
    .to('.hero .eyebrow', { opacity: 1, y: 0, duration: .8 }, .2)
    .to(h1w, { yPercent: 0, duration: 1.1, stagger: .09 }, .3)
    .to('.hero-sub', { opacity: 1, y: 0, duration: .9 }, .95)
    .to('.hero-cta', { opacity: 1, y: 0, duration: .9 }, 1.1)
    .to('.hero-float', { opacity: 1, y: 0, scale: 1, duration: 1.1, stagger: .15 }, 1.1)
    .to('.badge', { opacity: 1, scale: 1, duration: .9, ease: 'back.out(1.6)' }, 1.4);

  /* hero parallax on scroll */
  gsap.to('.hero-bg img', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-in', { yPercent: -10, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });
  gsap.to('.f1', { yPercent: -40, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.f2', { yPercent: -22, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* headline word reveals */
  $$('.split').forEach(function (h) {
    if (h.closest('.hero')) return;
    var w = split(h); gsap.set(w, { yPercent: 115 });
    ScrollTrigger.create({ trigger: h, start: 'top 88%', once: true, onEnter: function () { gsap.to(w, { yPercent: 0, duration: 1, stagger: .07, ease: 'power3.out' }); } });
  });

  /* generic rise-in */
  gsap.set('.rv', { opacity: 0, y: 40 });
  ScrollTrigger.batch('.rv', { start: 'top 90%', once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: .9, stagger: .12, ease: 'power3.out', overwrite: true }); } });

  /* ---- A DAY AT SEED: one pinned, scrubbed timeline ---- */
  var imgs = $$('.di'), texts = $$('.dt'), times = $$('.day-time span'), bgs = $$('.day-bg i'), dots = $$('.day-dots li');
  var CLIP = function (t) { return 'inset(' + t + '% 0% 0% 0% round 260px 260px 22px 22px)'; };
  gsap.set(imgs.slice(1), { clipPath: CLIP(100) });
  gsap.set(texts.slice(1), { opacity: 0, y: 30 }); gsap.set(times.slice(1), { opacity: 0, y: 40 });
  var day = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
    trigger: '.day-pin', start: 'top top', end: function () { return '+=' + Math.round(innerHeight * 3.4); },
    pin: true, scrub: .6, anticipatePin: 1, invalidateOnRefresh: true,
    onUpdate: function (s) { var k = Math.min(3, Math.round(s.progress * 3)); dots.forEach(function (d, i) { d.classList.toggle('on', i <= k); }); }
  } });
  dots[0].classList.add('on');
  for (var i = 1; i < 4; i++) {
    (function (i) {
      var t = (i - 1) + .55;
      day.to(imgs[i], { clipPath: CLIP(0), duration: .45 }, t)
         .to(imgs[i - 1], { scale: 1.08, duration: .45 }, t)
         .to(bgs[i], { opacity: 1, duration: .45 }, t)
         .to(texts[i - 1], { opacity: 0, y: -26, duration: .25 }, t)
         .to(texts[i], { opacity: 1, y: 0, duration: .3 }, t + .2)
         .to(times[i - 1], { opacity: 0, y: -40, duration: .25 }, t)
         .to(times[i], { opacity: 1, y: 0, duration: .3 }, t + .15);
    })(i);
  }
  day.to({}, { duration: .4 });

  /* ---- layout-dependent: horizontal heritage pin on desktop only ---- */
  var mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', function () {
    root.classList.add('anim-hz');
    var track = $('.hz-track');
    var amount = function () { return Math.max(0, track.scrollWidth - innerWidth); };
    gsap.to(track, { x: function () { return -amount(); }, ease: 'none', scrollTrigger: {
      trigger: '.hz-pin', start: 'top top', end: function () { return '+=' + amount(); }, pin: true, scrub: .5, anticipatePin: 1, invalidateOnRefresh: true
    } });
    return function () { root.classList.remove('anim-hz'); };
  });

  /* bar 2.0 parallax */
  gsap.to('.bar2-bg img', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.bar2', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* menu cards: rise on first view and on every tab change; 3D tilt on pointer devices */
  var grid = $('#mGrid');
  function rise(cards) { gsap.fromTo(cards, { opacity: 0, y: 46, rotationX: -8, transformPerspective: 900 }, { opacity: 1, y: 0, rotationX: 0, duration: .8, stagger: .07, ease: 'power3.out', overwrite: true, clearProps: 'transform' }); }
  gsap.set('.m-card', { opacity: 0 });
  ScrollTrigger.create({ trigger: grid, start: 'top 85%', once: true, onEnter: function () { rise($$('.m-card', grid)); } });
  document.addEventListener('menu:render', function () { if (grid.getBoundingClientRect().top < innerHeight) rise($$('.m-card', grid)); else gsap.set('.m-card', { opacity: 1 }); });
  if (fine) {
    grid.addEventListener('pointermove', function (e) {
      var c = e.target.closest('.m-card'); if (!c) return; var r = c.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      gsap.to(c, { rotationY: px * 9, rotationX: -py * 9, transformPerspective: 900, duration: .4, ease: 'power2.out', overwrite: 'auto' });
    });
    grid.addEventListener('pointerout', function (e) { var c = e.target.closest('.m-card'); if (c && !c.contains(e.relatedTarget)) gsap.to(c, { rotationX: 0, rotationY: 0, duration: .6, ease: 'power3.out' }); });
    $$('.btn').forEach(function (b) {
      var qx = gsap.quickTo(b, 'x', { duration: .4, ease: 'power3.out' }), qy = gsap.quickTo(b, 'y', { duration: .4, ease: 'power3.out' });
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * .25); qy((e.clientY - r.top - r.height / 2) * .35); });
      b.addEventListener('pointerleave', function () { qx(0); qy(0); });
    });
  }

  /* gallery + visit */
  gsap.set('.masonry button', { opacity: 0, y: 50 });
  ScrollTrigger.batch('.masonry button', { start: 'top 94%', once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: .8, stagger: .07, ease: 'power3.out', overwrite: true }); } });
  gsap.from('.s-card', { opacity: 0, y: 40, duration: .8, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.s-grid', start: 'top 88%', once: true } });
  gsap.from('.v1', { yPercent: 14, rotate: -9, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.visit-media', start: 'top 85%', once: true } });
  gsap.from('.v2', { yPercent: 22, rotate: 10, opacity: 0, duration: 1.1, delay: .15, ease: 'power3.out', scrollTrigger: { trigger: '.visit-media', start: 'top 85%', once: true } });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
