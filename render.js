/* ==========================================================================
   render.js: builds the page from data.js. You do not need to edit this file.
   It reads data.js and fills in the page, so a change in data.js shows up
   on your site.
   ========================================================================== */
(function () {
  'use strict';
  var S = window.SITE;
  var R = window.R = {};

  if (!S) {
    document.addEventListener('DOMContentLoaded', function () {
      document.body.insertAdjacentHTML('afterbegin',
        '<p style="margin:0;padding:16px;background:#fde8e8;color:#600;font:16px/1.4 sans-serif">' +
        'The content file (data.js) did not load. Check that data.js is in the same folder as this page, ' +
        'and that it has no typing slips (a missing quote or comma). editor.html can write a safe copy for you.</p>');
    });
    return;
  }
  R.S = S;

  /* ---------- tiny helpers ---------- */
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }
  R.esc = esc;

  /* *italic*, **bold** and [text](https://link) inside any text in data.js */
  function md(s) {
    var h = esc(s);
    /* {papers}, {first}, {writing}, {patents}, {citations}, {hIndex} are replaced by the live numbers */
    h = h.replace(/\{(papers|first|writing|patents|citations|hIndex)\}/g, function (m, k) {
      var P = S.publications.items;
      var n = { papers: P.filter(function (p) { return p.kind !== 'writing'; }).length,
                first: P.filter(function (p) { return p.kind === 'first'; }).length,
                writing: P.filter(function (p) { return p.kind === 'writing'; }).length,
                patents: S.patents.items.length, citations: S.metrics.citations, hIndex: S.metrics.hIndex }[k];
      return String(n);
    });
    h = h.replace(/\[([^\]]+)\]\(((?:https?:\/\/|#|mailto:)[^)\s]*)\)/g, function (m, t, u) {
      var ext = /^https?:/.test(u);
      return '<a href="' + u + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + t + '</a>';
    });
    h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return h;
  }
  R.md = md;

  function get(path) {
    return String(path).split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, S);
  }
  R.get = get;

  function ext(url) { return /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ''; }
  var KIND = { first: 'First author', co: 'Co-author', writing: 'Public writing' };
  R.kindLabel = function (k) { return KIND[k] || k; };

  /* ---------- icons for the profile links ---------- */
  var ICONS = {
    orcid: '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="12" y="16" text-anchor="middle" font-size="10.5" font-weight="700" font-family="Arial,sans-serif" fill="currentColor">iD</text>',
    scholar: '<path d="M12 3 1.5 8.5 12 14l8.5-4.45V16h2V8.5L12 3z" fill="currentColor"/><path d="M5.5 13.2v3.6c0 1.7 2.9 3.2 6.5 3.2s6.5-1.5 6.5-3.2v-3.6L12 16.6l-6.5-3.4z" fill="currentColor" opacity=".72"/>',
    researchgate: '<rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="12" y="16" text-anchor="middle" font-size="9.5" font-weight="700" font-family="Arial,sans-serif" fill="currentColor">RG</text>',
    linkedin: '<rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="12" y="16.5" text-anchor="middle" font-size="11" font-weight="700" font-family="Arial,sans-serif" fill="currentColor">in</text>',
    youtube: '<rect x="1.8" y="5" width="20.4" height="14" rx="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9l5.2 3L10 15z" fill="currentColor"/>'
  };
  R.icon = function (key) {
    var inner = ICONS[key] || '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/>';
    return '<svg class="ico" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' + inner + '</svg>';
  };

  /* ---------- numbers ---------- */
  R.stats = function () {
    var P = S.publications.items;
    var peer = P.filter(function (p) { return p.kind !== 'writing'; });
    var first = peer.filter(function (p) { return p.kind === 'first'; });
    var pat = S.patents.items;
    var granted = pat.filter(function (p) { return p.status === 'granted'; }).length;
    var pending = pat.length - granted;
    var countries = {};
    S.talks.items.forEach(function (t) { countries[String(t.country).split(',')[0].trim()] = 1; });
    var nC = Object.keys(countries).length;
    var m = S.metrics, src = m.source + ', ' + m.updated;
    return [
      { key: 'papers', label: 'Peer-reviewed papers', short: 'Papers', value: peer.length, note: first.length + ' as first author', n: first.length },
      { key: 'citations', label: 'Citations', short: 'Citations', value: m.citations, note: src },
      { key: 'hIndex', label: 'h-index', short: 'h-index', value: m.hIndex, note: src },
      { key: 'patents', label: 'Patents', short: 'Patents', value: pat.length, note: granted + ' granted' + (pending ? ', ' + pending + ' under examination' : '') },
      { key: 'places', label: 'Talks and schools', short: 'Talks and schools', value: S.talks.items.length, note: 'in ' + nC + ' countries' }
    ];
  };
  function statHTML(s) {
    var srcNote = (s.key === 'citations' || s.key === 'hIndex') ? ' data-src-note' : '';
    return '<div class="stat" data-stat-key="' + s.key + '"><dt>' + esc(s.label) + '</dt><dd>' +
      '<span class="stat-v" data-stat="' + s.key + '">' + esc(s.value) + '</span>' +
      '<small class="stat-n"' + srcNote + '>' + esc(s.note) + '</small></dd></div>';
  }
  R.statHTML = statHTML;

  /* tally marks (groups of five) as an inline picture */
  R.tally = function (n, o) {
    o = o || {};
    var step = 8, group = 5, gap = 16, h = o.h || 34, x = 3, out = '';
    var groups = Math.ceil(n / group);
    for (var g = 0; g < groups; g++) {
      var cnt = Math.min(group, n - g * group), startX = x;
      for (var i = 0; i < Math.min(cnt, 4); i++) {
        out += '<line x1="' + (x + i * step) + '" y1="3" x2="' + (x + i * step + (i % 2 ? 0.8 : -0.6)) + '" y2="' + (h - 3) + '"/>';
      }
      if (cnt === 5) out += '<line x1="' + (startX - 5) + '" y1="' + (h - 7) + '" x2="' + (startX + 3 * step + 6) + '" y2="8"/>';
      x += 3 * step + gap;
    }
    return '<svg class="tally" viewBox="0 0 ' + x + ' ' + h + '" width="' + Math.round(x * h / h) + '" height="' + h + '" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" role="img" aria-label="' + n + ' tally marks">' + out + '</svg>';
  };

  /* ---------- builders: each returns an HTML string ---------- */
  var B = {};

  B.aka = function () {
    var a = S.aka;
    return '<aside class="aka" aria-label="' + esc(a.title) + '"><h3 class="aka-title">' + esc(a.title) + '</h3><ul class="aka-list">' +
      a.rows.map(function (r) { return '<li><b>' + esc(r.name) + '</b><span>' + esc(r.note) + '</span></li>'; }).join('') +
      '</ul><p class="aka-foot">' + esc(a.foot) + '</p></aside>';
  };

  B.about = function () {
    var A = S.about, h = A.paragraphs.map(function (p) { return '<p>' + md(p) + '</p>'; }).join('');
    if (A.topics && A.topics.length) {
      h += '<ul class="about-topics">' + A.topics.map(function (t) { return '<li>' + md(t) + '</li>'; }).join('') + '</ul>';
    }
    if (A.closing) h += '<p class="about-close">' + md(A.closing) + '</p>';
    return h;
  };

  B.links = function () {
    return '<ul class="plinks">' + S.links.map(function (l) {
      return '<li><a class="plink" data-key="' + esc(l.key) + '" href="' + esc(l.url) + '"' + ext(l.url) + '>' +
        '<span class="ico-wrap">' + R.icon(l.key) + '</span><span class="pl-label">' + esc(l.label) + '</span>' +
        '<span class="pl-note">' + esc(l.note) + '</span></a></li>';
    }).join('') + '</ul>';
  };

  var SHAPES = [
    '<svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="19" fill="#F6BD2D"/><circle cx="16" cy="15" r="5" fill="#fff" opacity=".55"/></svg>',
    '<svg viewBox="0 0 46 46" aria-hidden="true"><path d="M3 30 Q12 8 23 23 T43 14" fill="none" stroke="#F29BA8" stroke-width="6" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 46 46" aria-hidden="true"><polygon points="6,34 13,6 40,14 36,40" fill="#4FB3AE"/></svg>',
    '<svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="16" fill="none" stroke="#fff" stroke-width="6"/><circle cx="36" cy="10" r="5" fill="#F6BD2D"/></svg>'
  ];
  R.shape = function (i) { return SHAPES[i % SHAPES.length]; };

  function readLine(list) {
    if (!list || !list.length) return '';
    var a = list.map(function (r) { return '<a href="' + esc(r.url) + '"' + ext(r.url) + '>' + esc(r.label) + '</a>'; });
    var s = a.length === 2 ? a[0] + ' and ' + a[1] : a.join('; ');
    return '<p class="pillar-read">Read: ' + s + '</p>';
  }
  B.pillars = function () {
    return S.research.pillars.map(function (p, i) {
      return '<article class="pillar"><span class="pillar-shape">' + R.shape(i) + '</span>' +
        '<h3>' + esc(p.title) + '</h3><p class="pillar-q">' + esc(p.question) + '</p><p>' + md(p.text) + '</p>' + readLine(p.read) + '</article>';
    }).join('');
  };

  function pubItem(p) {
    return '<li class="pub" data-kind="' + esc(p.kind) + '"><span class="pub-year">' + esc(p.year) + '</span>' +
      '<div class="pub-main"><span class="pub-kind" data-k="' + esc(p.kind) + '">' + esc(R.kindLabel(p.kind)) + '</span>' +
      '<h3 class="pub-title"><a href="' + esc(p.url) + '"' + ext(p.url) + '>' + esc(p.title) + '</a></h3>' +
      '<p class="pub-authors">' + md(p.authors) + '</p><p class="pub-venue">' + md(p.venue) + '</p>' +
      (p.plain ? '<p class="pub-plain">' + md(p.plain) + '</p>' : '') +
      '</div></li>';
  }
  function pubRow(p) {
    return '<tr class="pub" data-kind="' + esc(p.kind) + '"><td class="pub-year">' + esc(p.year) + '</td><td class="pub-main">' +
      '<a class="pub-title" href="' + esc(p.url) + '"' + ext(p.url) + '>' + esc(p.title) + '</a>' +
      '<span class="pub-authors">' + md(p.authors) + '</span><span class="pub-venue">' + md(p.venue) + '</span>' +
      (p.plain ? '<span class="pub-plain">' + md(p.plain) + '</span>' : '') +
      '</td><td class="pub-kind" data-k="' + esc(p.kind) + '">' + esc(R.kindLabel(p.kind)) + '</td></tr>';
  }
  B.pubs = function (variant) {
    var items = S.publications.items;
    var chips = [['all', 'All'], ['first', 'First author'], ['co', 'Co-author'], ['writing', 'Public writing']].map(function (c) {
      return '<button type="button" class="chip" data-filter="' + c[0] + '" aria-pressed="' + (c[0] === 'all') + '">' + c[1] + '</button>';
    }).join('');
    var body = variant === 'table'
      ? '<table class="pubtable"><thead><tr><th scope="col">Year</th><th scope="col">Publication</th><th scope="col">Role</th></tr></thead><tbody>' + items.map(pubRow).join('') + '</tbody></table>'
      : '<ul class="pubs">' + items.map(pubItem).join('') + '</ul>';
    return '<div class="chips" role="group" aria-label="Filter publications">' + chips + '</div>' +
      '<p class="count" data-count aria-live="polite"></p>' + body;
  };

  B.beyond = function () {
    return S.beyond.items.map(function (it) {
      return '<div class="b-item"><h3>' + esc(it.title) + '</h3>' + (it.text ? '<p>' + md(it.text) + '</p>' : '') +
        (it.list ? '<ul>' + it.list.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>' : '') +
        (it.link ? '<p class="b-link"><a href="' + esc(it.link.url) + '"' + ext(it.link.url) + '>' + esc(it.link.label) + '</a></p>' : '') + '</div>';
    }).join('');
  };

  B.edu = function () {
    return S.education.items.map(function (e) {
      return '<div class="tl"><span class="yr">' + esc(e.years) + '</span><div><h3>' + esc(e.title) + '</h3><p>' + md(e.text) + '</p>' +
        (e.thesis ? '<p class="thesis">Thesis: <em>' + esc(e.thesis) + '</em></p>' : '') + '</div></div>';
    }).join('');
  };

  B.awards = function () {
    return S.awards.items.map(function (a) {
      return '<div class="award"><b>' + esc(a.year) + '</b><span>' + md(a.text) + '</span></div>';
    }).join('');
  };

  B.talks = function () {
    return S.talks.items.map(function (t) {
      return '<article class="place"><h3>' + esc(t.place) + '</h3><p class="where">' + esc(t.country) + ', ' + esc(t.year) + '</p>' +
        '<p class="event">' + esc(t.event) + '</p><p class="topic">' + esc(t.topic) + '</p></article>';
    }).join('');
  };

  B.news = function () {
    var N = S.news;
    if (!N || !N.items) return '';
    return N.items.map(function (n) {
      var meta = [n.place, n.when].filter(Boolean).map(esc).join(', ');
      return '<article class="news-item">' + (meta ? '<p class="where">' + meta + '</p>' : '') +
        '<h3>' + esc(n.outlet) + '</h3><p class="topic">' + esc(n.text) + '</p>' +
        '<a class="news-link" href="' + esc(n.url) + '"' + ext(n.url) + '>' + esc(n.action || 'Read the article') + '<span class="vh"> in ' + esc(n.outlet) + '</span></a></article>';
    }).join('');
  };

  /* Photo gallery: one block per trip or event, photos in even-height rows. */
  B.gallery = function () {
    var G = S.gallery;
    if (!G || !G.groups) return '';
    var n = 0, solo = [];
    var blocks = G.groups.map(function (g, gi) {
      var ph = g.photos || [];
      solo.push(ph.length === 1);
      var items = ph.map(function (p) {
        var i = n++;
        var known = p.w > 0 && p.h > 0;
        return '<li class="g-item" style="--ar:' + (known ? p.w / p.h : 1.33).toFixed(4) + '"' + (known ? '' : ' data-guess="1"') + '>' +
          '<button class="g-open" type="button" data-i="' + i + '" aria-haspopup="dialog">' +
          '<img src="' + esc(p.thumb || p.src) + '" alt="' + esc(p.alt || p.caption || '') + '" loading="lazy"' + (known ? ' width="' + p.w + '" height="' + p.h + '"' : '') + '>' +
          '<span class="vh"> (enlarge)</span></button></li>';
      }).join('');
      return '<article class="g-group" aria-labelledby="gg' + gi + '"><div class="g-text"><h3 id="gg' + gi + '">' + esc(g.title) + '</h3>' +
        (g.when ? '<p class="g-when">' + esc(g.when) + '</p>' : '') + (g.text ? '<p>' + md(g.text) + '</p>' : '') + '</div>' +
        '<ul class="g-photos' + (ph.length === 1 ? ' solo' : '') + '">' + items + '</ul></article>';
    });
    // two single-photo groups in a row sit side by side instead of leaving a gap beside each photo
    var out = [];
    for (var i = 0; i < blocks.length; i++) {
      if (solo[i] && solo[i + 1]) { out.push('<div class="g-pair">' + blocks[i] + blocks[i + 1] + '</div>'); i++; }
      else out.push(blocks[i]);
    }
    return out.join('');
  };

  B.patents = function () {
    return S.patents.items.map(function (p) {
      var label = p.status === 'granted' ? 'Granted' : 'Under examination';
      return '<div class="patent" data-status="' + esc(p.status) + '"><h3>' + esc(p.title) + '</h3><p>' + md(p.text) + '</p>' +
        '<span class="pstatus">' + label + '</span></div>';
    }).join('');
  };

  B.skills = function () {
    return '<dl class="skills-dl">' + S.skills.items.map(function (s) {
      return '<div><dt>' + esc(s.group) + '</dt><dd>' + esc(s.text) + '</dd></div>';
    }).join('') + '</dl>';
  };

  B.stats = function () {
    return '<dl class="glance">' + R.stats().map(statHTML).join('') + '</dl>';
  };

  R.builders = B;

  /* ---------- behaviours ---------- */
  function setupFilters(root) {
    var btns = [].slice.call(root.querySelectorAll('[data-filter]'));
    var items = [].slice.call(root.querySelectorAll('[data-kind]'));
    var out = root.querySelector('[data-count]');
    function apply(f) {
      var n = 0;
      items.forEach(function (li) {
        var show = f === 'all' || li.getAttribute('data-kind') === f;
        li.hidden = !show;
        if (show) n++;
      });
      btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-filter') === f ? 'true' : 'false'); });
      if (out) out.textContent = 'Showing ' + n + ' of ' + items.length;
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); }); });
    apply('all');
  }

  /* Enlarged photo viewer: a native <dialog>, so Esc, focus and the page behind are handled by the browser. */
  function setupGallery() {
    var G = S.gallery;
    var btns = [].slice.call(document.querySelectorAll('.g-open'));
    if (!G || !btns.length) return;

    // photos that had no width and height in data.js: learn the shape once the picture has loaded
    [].forEach.call(document.querySelectorAll('.g-item[data-guess]'), function (li) {
      var im = li.querySelector('img');
      function fix() { if (im.naturalWidth) li.style.setProperty('--ar', (im.naturalWidth / im.naturalHeight).toFixed(4)); }
      if (im.complete) fix(); else im.addEventListener('load', fix);
    });

    var flat = [];
    G.groups.forEach(function (g) { (g.photos || []).forEach(function (p) { flat.push({ p: p, g: g }); }); });

    var ARROW = function (d) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
    var dlg = document.createElement('dialog');
    dlg.className = 'lb';
    dlg.setAttribute('aria-label', 'Photo viewer');
    dlg.innerHTML =
      '<div class="lb-inner">' +
      '<button class="lb-btn lb-x" type="button" aria-label="Close photo">' + ARROW('M6 6l12 12M18 6L6 18') + '</button>' +
      '<button class="lb-btn lb-nav prev" type="button" aria-label="Previous photo">' + ARROW('M15 5l-7 7 7 7') + '</button>' +
      '<figure class="lb-fig"><img alt=""><figcaption aria-live="polite"><span class="lb-cap"></span><span class="lb-where"></span><span class="lb-count"></span></figcaption></figure>' +
      '<button class="lb-btn lb-nav next" type="button" aria-label="Next photo">' + ARROW('M9 5l7 7-7 7') + '</button>' +
      '</div>';
    document.body.appendChild(dlg);
    var img = dlg.querySelector('img'), cap = dlg.querySelector('.lb-cap'), where = dlg.querySelector('.lb-where'), count = dlg.querySelector('.lb-count');
    var cur = 0;

    function preload(i) { var f = flat[(i + flat.length) % flat.length]; if (f) new Image().src = f.p.src; }
    function show(i) {
      cur = (i + flat.length) % flat.length;
      var f = flat[cur], p = f.p, g = f.g;
      img.alt = p.alt || p.caption || '';
      img.src = p.thumb || p.src;                       // the small copy is already cached, so something appears at once
      var big = new Image();
      big.onload = function () { if (flat[cur] === f) img.src = p.src; };
      big.src = p.src;
      cap.textContent = p.caption || g.title || '';
      where.textContent = g.title ? g.title + (g.when ? ' (' + g.when + ')' : '') : '';
      count.textContent = (cur + 1) + ' of ' + flat.length;
      preload(cur + 1); preload(cur - 1);
    }
    function open(i) {
      show(i);
      if (typeof dlg.showModal !== 'function') { window.open(flat[cur].p.src, '_blank', 'noopener'); return; }
      document.documentElement.classList.add('lb-open');
      dlg.showModal();
      dlg.querySelector('.lb-x').focus({ preventScroll: true });
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { open(parseInt(b.getAttribute('data-i'), 10) || 0); }); });
    dlg.querySelector('.lb-x').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('.prev').addEventListener('click', function () { show(cur - 1); });
    dlg.querySelector('.next').addEventListener('click', function () { show(cur + 1); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.classList.contains('lb-inner')) dlg.close(); });
    dlg.addEventListener('close', function () { document.documentElement.classList.remove('lb-open'); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); }
      else if (e.key === 'Home') { e.preventDefault(); show(0); }
      else if (e.key === 'End') { e.preventDefault(); show(flat.length - 1); }
    });
    var x0 = null;                                       // swipe left or right on a touch screen
    dlg.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    dlg.addEventListener('touchend', function (e) {
      if (x0 == null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 56) show(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  function setupMenu() {
    var btn = document.querySelector('[data-menu-btn]');
    var nav = document.querySelector('[data-menu]');
    if (!btn || !nav) return;
    var host = btn.closest('[data-menu-host]') || nav.parentNode;
    function set(open) {
      host.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    }
    btn.addEventListener('click', function () { set(!host.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  }

  function setupCopy() {
    [].forEach.call(document.querySelectorAll('[data-copy]'), function (btn) {
      var st = document.querySelector('[data-copy-status]');
      var txt = document.querySelector('[data-email]');
      btn.addEventListener('click', function () {
        var email = S.email;
        function done() { if (st) { st.textContent = 'Email copied.'; setTimeout(function () { st.textContent = ''; }, 3000); } }
        function fail() {
          try { var r = document.createRange(); r.selectNodeContents(txt); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); } catch (e) { }
          if (st) st.textContent = 'Email selected. Press Ctrl+C or Cmd+C to copy.';
        }
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(email).then(done, fail); else fail();
        } catch (e) { fail(); }
      });
    });
  }

  /* optional: pull citations and h-index from OpenAlex when metrics.live.enabled is true */
  function setupLive() {
    var L = S.metrics.live;
    if (!L || !L.enabled || !window.fetch) return;
    fetch('https://api.openalex.org/authors/orcid:' + encodeURIComponent(L.orcid))
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || typeof j.cited_by_count !== 'number') return;
        var d = new Date(), months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        var note = 'OpenAlex, ' + months[d.getMonth()] + ' ' + d.getFullYear();
        [].forEach.call(document.querySelectorAll('[data-stat="citations"]'), function (e) { e.textContent = j.cited_by_count; });
        if (j.summary_stats) [].forEach.call(document.querySelectorAll('[data-stat="hIndex"]'), function (e) { e.textContent = j.summary_stats.h_index; });
        [].forEach.call(document.querySelectorAll('[data-src-note]'), function (e) { e.textContent = note; });
      }).catch(function () { /* keep the numbers from data.js */ });
  }

  function jsonld() {
    var alt = [S.name.short];
    S.aka.rows.forEach(function (r) { if (r.name !== S.name.full && alt.indexOf(r.name) < 0) alt.push(r.name); });
    var o = {
      '@context': 'https://schema.org', '@type': 'Person', name: S.name.full, alternateName: alt,
      honorificPrefix: S.name.prefix, jobTitle: 'Environmental researcher',
      description: S.hero.lead,
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Cochin University of Science and Technology' },
      address: { '@type': 'PostalAddress', addressRegion: 'Kerala', addressCountry: 'IN' },
      sameAs: S.links.map(function (l) { return l.url; }).filter(function (u) { return u.indexOf('/search') < 0; })
    };
    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(o);
    document.head.appendChild(s);
  }

  /* ---------- fill the page ---------- */
  R.init = function () {
    document.documentElement.classList.add('js');

    [].forEach.call(document.querySelectorAll('[data-t]'), function (e) { var v = get(e.getAttribute('data-t')); if (v != null) e.textContent = v; });
    [].forEach.call(document.querySelectorAll('[data-md]'), function (e) { var v = get(e.getAttribute('data-md')); if (v != null) e.innerHTML = md(v); });
    [].forEach.call(document.querySelectorAll('[data-href]'), function (e) { var v = get(e.getAttribute('data-href')); if (v != null) e.setAttribute('href', v); });
    [].forEach.call(document.querySelectorAll('[data-link]'), function (e) {
      var k = e.getAttribute('data-link');
      var l = S.links.filter(function (x) { return x.key === k; })[0];
      if (l) { e.setAttribute('href', l.url); if (/^https?:/.test(l.url)) { e.setAttribute('target', '_blank'); e.setAttribute('rel', 'noopener'); } }
      else e.hidden = true;
    });
    [].forEach.call(document.querySelectorAll('[data-img]'), function (e) {
      var im = S.images[e.getAttribute('data-img')];
      if (im) { e.setAttribute('src', im.src); e.setAttribute('alt', im.alt || ''); }
    });
    [].forEach.call(document.querySelectorAll('[data-caption]'), function (e) {
      var im = S.images[e.getAttribute('data-caption')];
      if (im) e.textContent = im.caption || '';
    });
    [].forEach.call(document.querySelectorAll('[data-email]'), function (e) { e.textContent = S.email; });
    [].forEach.call(document.querySelectorAll('[data-mailto]'), function (e) { e.setAttribute('href', 'mailto:' + S.email); });
    [].forEach.call(document.querySelectorAll('[data-year]'), function (e) { e.textContent = new Date().getFullYear(); });
    [].forEach.call(document.querySelectorAll('[data-stat]'), function (e) {
      var k = e.getAttribute('data-stat');
      var s = R.stats().filter(function (x) { return x.key === k; })[0];
      if (s && !e.children.length && !e.textContent) e.textContent = s.value;
    });

    [].forEach.call(document.querySelectorAll('[data-mount]'), function (e) {
      var fn = B[e.getAttribute('data-mount')];
      if (fn) e.innerHTML = fn(e.getAttribute('data-variant') || '');
    });

    [].forEach.call(document.querySelectorAll('[data-pubs]'), setupFilters);
    setupGallery();
    setupMenu();
    setupCopy();
    setupLive();
    jsonld();
  };
})();
