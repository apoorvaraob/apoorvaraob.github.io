/* Editorial motion layer — all vanilla, no dependencies.
   Every effect is a progressive enhancement and respects
   prefers-reduced-motion. If this file fails to load, the page
   renders and behaves exactly as before. */
(function () {
  'use strict';

  var reduce = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------
     1. Reading-progress bar
     --------------------------------------------------------------- */
  (function () {
    var bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    var ticking = false;
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      var y = window.pageYOffset || doc.scrollTop || 0;
      var p = max > 0 ? y / max : 0;
      bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)) + ')';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  })();

  /* ---------------------------------------------------------------
     2. Count-up statistics
     --------------------------------------------------------------- */
  (function () {
    var nums = document.querySelectorAll('.stat-num');
    if (!nums.length || reduce || !('IntersectionObserver' in window)) return;

    function parse(txt) {
      var m = String(txt).trim().match(/^(\D*?)([\d,]*\.?\d+)(.*)$/);
      if (!m) return null;
      var raw = m[2].replace(/,/g, '');
      var dec = raw.indexOf('.') >= 0 ? raw.split('.')[1].length : 0;
      return { pre: m[1], val: parseFloat(raw), suf: m[3], dec: dec };
    }

    function run(el) {
      var info = parse(el.textContent);
      if (!info) return;
      var dur = 1500, start = null;
      function fmt(v) { return info.pre + v.toFixed(info.dec) + info.suf; }
      function step(ts) {
        if (start === null) start = ts;
        var t = Math.min(1, (ts - start) / dur);
        var e = 1 - Math.pow(1 - t, 3); // easeOutCubic
        el.textContent = fmt(info.val * e);
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = fmt(info.val);
      }
      el.textContent = fmt(0);
      requestAnimationFrame(step);
    }

    var done = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
    var ob = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        if (done && done.has(en.target)) return;
        if (done) done.add(en.target);
        run(en.target);
        ob.unobserve(en.target);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { ob.observe(n); });
  })();

  /* ---------------------------------------------------------------
     3. Split-word reveal on the hero heading
     --------------------------------------------------------------- */
  (function () {
    var h1 = document.querySelector('.header h1');
    if (!h1 || reduce || h1.dataset.split) return;
    h1.dataset.split = '1';
    var parts = h1.textContent.split(/(\s+)/); // keep whitespace tokens
    h1.textContent = '';
    var i = 0;
    parts.forEach(function (p) {
      if (/^\s+$/.test(p)) { h1.appendChild(document.createTextNode(p)); return; }
      var span = document.createElement('span');
      span.className = 'rw';
      span.textContent = p;
      span.style.transitionDelay = (i * 0.06) + 's';
      h1.appendChild(span);
      i++;
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { h1.classList.add('in'); });
    });
  })();

  /* ---------------------------------------------------------------
     4. Smooth (inertia) scrolling — desktop pointer only
     --------------------------------------------------------------- */
  (function () {
    if (reduce) return;
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;

    var target = window.pageYOffset;
    var current = target;
    var animating = false;

    function maxScroll() {
      return document.documentElement.scrollHeight - window.innerHeight;
    }
    function clamp(v) { return Math.max(0, Math.min(v, maxScroll())); }

    function loop() {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.4) {
        current = target;
        window.scrollTo(0, Math.round(current));
        animating = false;
        return;
      }
      window.scrollTo(0, current);
      requestAnimationFrame(loop);
    }

    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey) return; // allow pinch-zoom
      var dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 16;             // lines -> px
      else if (e.deltaMode === 2) dy *= window.innerHeight; // pages -> px
      e.preventDefault();
      target = clamp((animating ? target : window.pageYOffset) + dy);
      if (!animating) {
        animating = true;
        current = window.pageYOffset;
        requestAnimationFrame(loop);
      }
    }, { passive: false });

    // Keep target in sync when the user scrolls by other means
    window.addEventListener('scroll', function () {
      if (!animating) target = window.pageYOffset;
    }, { passive: true });
  })();
})();
