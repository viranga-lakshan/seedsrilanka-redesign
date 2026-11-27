/* Seed concept: content + interaction (no animation library needed here). */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var SZ = {'avo':[720,900],'bananatoast':[1000,659],'bar':[1800,1200],'bar1':[799,1000],'bar2':[799,1000],'blueberry':[721,900],'bowls':[751,1000],'breakfast':[800,1000],'ceiling1':[901,1200],'ceiling2':[900,1200],'ceiling3':[901,1200],'ceiling4':[901,1200],'combo':[752,1000],'corridor':[1050,1400],'corridor2':[900,1200],'croissant':[1000,667],'dining':[1400,933],'eggs':[750,1000],'eggs2':[750,1000],'entrance':[751,1000],'entrance2':[1362,906],'espresso':[750,1000],'facade':[1800,1199],'flatlay':[800,1000],'frenchtoast':[801,1000],'garden':[1350,1800],'garden2':[750,1000],'granola':[802,1000],'hall':[900,1200],'house':[800,1000],'house2':[800,1000],'hummus':[804,1000],'iced':[676,900],'jerk':[801,1000],'latte-light':[584,778],'latte-marble':[799,1000],'latte-tile':[623,830],'latte-top':[1000,667],'latte-tray':[750,1000],'mac':[751,1000],'matcha':[900,900],'papaya':[720,900],'pour':[802,1000],'pour2':[800,1000],'salad':[720,900],'sideboard':[800,1000],'smoothie':[900,599],'spread':[751,1000],'stools':[751,1000],'table':[752,1000],'terrace':[900,1200],'tacos':[1000,666],'thai':[720,900],'turkish':[1000,666],'whisk':[900,900]};

  function img(slug, alt, lazy) {
    var s = SZ[slug];
    return '<img src="img/' + slug + '.webp" alt="' + alt + '" width="' + s[0] + '" height="' + s[1] + '"' + (lazy === false ? '' : ' loading="lazy"') + ' decoding="async">';
  }

  /* ---- menu: wording taken from Seed's own Instagram captions; no prices are invented ---- */
  var MENU = {
    brunch: [
      ['croissant', 'Chilli crab croissant', 'Seed’s all-day classic: flaky croissant, Sri Lankan chilli crab and folded eggs. Served until it runs out.', 'Signature', 'A chilli crab croissant with eggs'],
      ['eggs', 'Golden folded eggs', 'Folded eggs finished with goat’s cheese and truffle oil. Available all day.', 'All day', 'Golden folded eggs on toast'],
      ['hummus', 'Red pepper hummus toast', 'Roasted red pepper hummus, caramelised onion, spicy peanut dukkah and tofu crumb on sourdough.', 'Vegan-friendly', 'Hummus toast on a patterned tile'],
      ['frenchtoast', 'Salted caramel &amp; mango French toast', 'Sourdough French toast, fresh Alfonso mango, cashew praline, whipped mascarpone and salted caramel gelato.', 'Sweet', 'Mango sourdough French toast'],
      ['granola', 'Chocolate tahini granola', 'House tahini granola, whipped curd, chia pudding, mango, banana, dark chocolate and orange zest.', 'Bowl', 'A granola bowl on a teak table'],
      ['turkish', 'Turkish style eggs', 'A Monday-morning favourite, poached eggs served Turkish style.', 'Morning', 'Turkish style eggs in a bowl'],
      ['avo', 'Avo toast, poached egg', 'Avocado on sourdough topped with a golden poached egg.', 'Morning', 'Avocado toast with a poached egg']
    ],
    lunch: [
      ['jerk', 'Seed’s jerk chicken', 'Overnight-marinated, grilled chicken leg with brown butter sweet potato cream, spiced mango relish and lemon dill garlic curd.', 'New', 'Jerk chicken plate'],
      ['mac', 'Creamy macaroni, Nashville chilli oil', 'Cheesy macaroni, sourdough crumbs and oven-fried chicken in smoked chilli, pickled onion and kithul treacle.', 'Classic', 'A bowl of macaroni with chicken'],
      ['tacos', 'Tacos', 'Pulled chicken, slow-cooked pulled beef or jackfruit aubergine. Lunch, from 11 am.', 'Lunch', 'Tacos on a plate'],
      ['thai', 'Thai style chicken bowl', 'Thai style chicken with coconut rice, with an option of extra king prawn.', 'Lunch', 'A Thai style chicken bowl'],
      ['salad', 'Garden salads', 'Fresh seasonal salads for a lighter tropical lunch.', 'Light', 'A fresh salad bowl']
    ],
    drinks: [
      ['latte-marble', 'Espresso &amp; flat white', 'Pulled on Modbar and La Marzocco machines, served over Italian red marble.', 'Coffee', 'A latte on red marble'],
      ['matcha', 'Peach &amp; mango matcha', 'Whisked matcha layered over tropical fruit.', 'Matcha', 'Iced peach and mango matcha'],
      ['blueberry', 'Blueberry lemonade', 'House blueberry compote, sparkling water and a cloud of lemon curd foam. All syrups made in house.', 'House-made', 'Blueberry lemonade with foam'],
      ['iced', 'Iced coffee', 'Cold, strong and over ice, with a Seed coaster.', 'Cold', 'Iced coffee on a tiled table'],
      ['latte-tile', 'Latte art', 'A heart in the foam, on tile in the afternoon light.', 'Coffee', 'Latte art on a patterned tile']
    ]
  };
  var grid = $('#mGrid');
  function renderMenu(key) {
    grid.innerHTML = MENU[key].map(function (m) {
      return '<article class="m-card"><span class="tag">' + m[3] + '</span>' + img(m[0], m[4], m === MENU[key][0] ? false : true) + '<div><h3>' + m[1] + '</h3><p>' + m[2] + '</p></div></article>';
    }).join('');
    document.dispatchEvent(new CustomEvent('menu:render'));
  }
  renderMenu('brunch');
  $$('.tab').forEach(function (t) {
    t.addEventListener('click', function () {
      $$('.tab').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-selected', 'false'); });
      t.classList.add('on'); t.setAttribute('aria-selected', 'true'); renderMenu(t.dataset.tab);
    });
  });

  /* ---- gallery + lightbox ---- */
  var G = [
    ['garden', 'Tropical garden under a canopy', 'space'], ['spread', 'A table of brunch dishes', 'food'], ['ceiling3', 'Painted ceiling detail', 'space'],
    ['latte-light', 'Latte art in window light', 'coffee'], ['corridor2', 'Sunlit verandah with patterned tiles', 'space'], ['bowls', 'Breakfast bowls and coffee on a round table', 'food'],
    ['terrace', 'Terrace tables under shade sails', 'space'], ['pour2', 'A latte being poured', 'coffee'], ['stools', 'Teak stools on hexagon tiles', 'space'],
    ['combo', 'Brunch combo with coffee', 'food'], ['house2', 'The heritage house', 'space'], ['flatlay', 'Eggs and coffee flatlay', 'food'],
    ['dining', 'The dining room', 'space'], ['espresso', 'Espresso on dark marble', 'coffee'], ['sideboard', 'Teak sideboard with books', 'space'],
    ['table', 'A table at Seed', 'food'], ['latte-tray', 'Latte on a tray over geometric tiles', 'coffee'], ['smoothie', 'Smoothie bowl', 'food'],
    ['ceiling4', 'Ornate ceiling pattern', 'space'], ['entrance', 'The entrance steps', 'space'], ['matcha', 'Iced matcha', 'coffee'], ['jerk', 'Jerk chicken plate', 'food']
  ];
  $('#masonry').innerHTML = G.map(function (g) {
    var s = SZ[g[0]];
    return '<button type="button" data-cat="' + g[2] + '" data-src="img/' + g[0] + '.webp" data-alt="' + g[1] + '" aria-label="Open photo: ' + g[1] + '"><img src="img/' + g[0] + '.webp" alt="' + g[1] + '" width="' + s[0] + '" height="' + s[1] + '" loading="lazy" decoding="async"></button>';
  }).join('');
  $$('.gf').forEach(function (f) {
    f.addEventListener('click', function () {
      $$('.gf').forEach(function (x) { x.classList.remove('on'); }); f.classList.add('on');
      var c = f.dataset.cat;
      $$('#masonry button').forEach(function (b) { b.hidden = !(c === 'all' || b.dataset.cat === c); });
      document.dispatchEvent(new CustomEvent('gallery:filter'));
    });
  });

  /* ---- instagram strip: two rows moving in opposite directions (CSS only) ---- */
  function strip(id, list) {
    var html = list.map(function (n) { var s = SZ[n]; return '<img src="img/' + n + '.webp" alt="" width="' + s[0] + '" height="' + s[1] + '" loading="lazy" decoding="async">'; }).join('');
    $('#' + id).innerHTML = html + html;
  }
  strip('igA', ['jerk', 'latte-marble', 'croissant', 'garden2', 'hummus', 'pour', 'eggs', 'corridor2', 'granola', 'iced']);
  strip('igB', ['matcha', 'frenchtoast', 'stools', 'mac', 'latte-tile', 'house', 'bowls', 'blueberry', 'terrace', 'spread']);

  var lb = $('#lb'), lbImg = $('#lbImg');
  $('#masonry').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    lbImg.src = b.dataset.src; lbImg.alt = b.dataset.alt;
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
  });
  lb.addEventListener('click', function (e) { if (e.target !== lbImg) lb.close(); });
  $('.lb-x').addEventListener('click', function () { lb.close(); });

  /* ---- header + mobile nav ---- */
  var hdr = $('#hdr'), burger = $('#burger'), nav = $('#nav');
  function solid() { hdr.classList.toggle('solid', window.scrollY > 60); }
  window.addEventListener('scroll', solid, { passive: true }); solid();
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', open);
  });
  $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });
  /* ---- live "open now" (Colombo time) + today's row ---- */
  (function () {
    var OPEN = 7, CLOSE = 19;
    function now() {
      var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
      var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
      return { d: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[o.weekday], h: (+o.hour) % 24, m: +o.minute };
    }
    function paint() {
      var t = now(), open = t.h >= OPEN && t.h < CLOSE;
      var msg = open ? 'Open now · until 7:00 pm' : (t.h < OPEN ? 'Closed · opens 7:00 am' : 'Closed · opens tomorrow 7:00 am');
      $$('#openNow,#openNow2').forEach(function (el) { el.dataset.s = open ? 'open' : 'closed'; el.lastElementChild.textContent = msg; });
      $$('#hours li').forEach(function (li) { li.classList.toggle('today', +li.dataset.d === t.d); });
    }
    paint(); setInterval(paint, 60000);
  })();

  /* ---- map: loaded only on request (no third-party request until then) ---- */
  var mapBtn = $('#mapLoad');
  if (mapBtn) mapBtn.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.openstreetmap.org/export/embed.html?bbox=79.8665%2C6.9085%2C79.8745%2C6.9143&layer=mapnik&marker=6.911374%2C79.870465';
    f.title = 'Map showing Seed at 60 Horton Place, Colombo 07'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer';
    var c = $('#mapCard'); c.appendChild(f); c.classList.add('loaded');
  });

  /* ---- the pour video: starts only near the screen, pauses off screen, sound is opt-in ---- */
  var vid = $('#pourVid'), frame = $('.pour-frame'), snd = $('#soundBtn'), pbtn = $('#pourPlay');
  if (vid) {
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, wanted = !reduce, ready = false;
    function load() { if (!ready) { vid.src = vid.dataset.src; ready = true; } }
    function play() { load(); var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
    vid.addEventListener('playing', function () { frame.classList.add('playing'); });
    vid.addEventListener('pause', function () { if (!vid.ended) frame.classList.remove('playing'); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { load(); if (wanted) play(); } else vid.pause(); });
      }, { rootMargin: '200px', threshold: .35 }).observe(frame);
    }
    pbtn.addEventListener('click', function () { wanted = true; play(); });
    vid.addEventListener('click', function () { if (vid.paused) { wanted = true; play(); } else { wanted = false; vid.pause(); } });
    snd.addEventListener('click', function () {
      var on = snd.getAttribute('aria-pressed') !== 'true';
      snd.setAttribute('aria-pressed', on); vid.muted = !on; snd.lastElementChild.textContent = on ? 'Sound on' : 'Sound off';
      if (on) { wanted = true; play(); }
    });
  }

  /* ---- mobile quick-action dock appears after the hero ---- */
  var dock = $('.dock');
  if (dock) window.addEventListener('scroll', function () { dock.classList.toggle('show', window.scrollY > innerHeight * .8); }, { passive: true });
})();
