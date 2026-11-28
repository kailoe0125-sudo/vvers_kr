/* Starlight Melody — loader for the imweb code widgets.
   Widget markup:  <div class="slm" data-page="home"></div>
   - picks the language (Japanese by default, Korean when chosen; ?lang=ko / ?lang=ja also works)
   - loads pages/<page>.html from GitHub Pages into the widget
   - fills news / story lists from the site's own boards, so new posts show up by themselves */
(function () {
  var root = document.querySelector('.slm');
  if (!root || root.getAttribute('data-slm-on')) return;
  root.setAttribute('data-slm-on', '1');

  var BASE = window.SLM_BASE || 'https://kailoe0125-sudo.github.io/vvers_kr/slm/';
  var V = '2';
  var KEY = 'slm_lang';
  var page = root.getAttribute('data-page') || 'auto';
  if (page === 'auto') {
    var seg = (location.pathname.split('/')[1] || 'home').toLowerCase();
    page = { home: 'home', news: 'news', music: 'music', story: 'story', characters: 'characters', shop: 'shop', contact: 'contact', kr: 'kr' }[seg] || '';
  }
  var html = document.documentElement;
  var qs;
  try { qs = new URLSearchParams(location.search); } catch (e) { qs = { get: function () { return null; } }; }

  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function keep(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }
  var q = qs.get('lang');
  var lang = (q === 'ko' || q === 'ja') ? q : (saved() === 'ko' ? 'ko' : 'ja');
  if (q === 'ko' || q === 'ja') keep(q);

  function apply(l) {
    lang = l;
    html.setAttribute('data-slm-lang', l);
    var b = document.querySelectorAll('[data-slm-set]');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', b[i].getAttribute('data-slm-set') === l ? 'true' : 'false');
  }
  html.setAttribute('data-slm-page', page);
  html.setAttribute('data-slm-view', qs.get('bmode') === 'view' ? 'post' : 'list');
  apply(lang);

  /* ---- imweb preview: keep preview mode when moving between pages ---- */
  var pv = qs.get('preview_mode');
  if (pv) {
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var h = a.getAttribute('href');
      if (!h || h.charAt(0) === '#' || /^(javascript:|mailto:|tel:)/i.test(h)) return;
      try {
        var u = new URL(h, location.href);
        if (u.origin !== location.origin || u.searchParams.get('preview_mode') || /^\/admin/.test(u.pathname)) return;
        u.searchParams.set('preview_mode', pv);
        a.setAttribute('href', u.pathname + u.search + u.hash);
      } catch (err) {}
    }, true);
  }

  /* ---- JP | KR switch ---- */
  function makeSwitch() {
    var s = document.createElement('span');
    s.className = 'slm-switch';
    s.setAttribute('role', 'group');
    s.setAttribute('aria-label', 'Language');
    s.innerHTML = '<button type="button" data-slm-set="ja">JP</button><button type="button" data-slm-set="ko">KR</button>';
    return s;
  }
  function placeSwitch() {
    var placed = 0, links = document.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.closest('.slm')) continue;
      if ((a.textContent || '').replace(/\s+/g, '') !== 'KR') continue;
      var li = a.closest('li');
      if (!li || li.querySelector('.slm-switch')) continue;
      a.style.display = 'none';
      li.classList.add('slm-switch-li');
      li.appendChild(makeSwitch());
      placed++;
    }
    if (!placed && !document.querySelector('.slm-bar')) {
      var bar = document.createElement('div');
      bar.className = 'slm-bar';
      bar.appendChild(makeSwitch());
      root.parentNode.insertBefore(bar, root);
    }
    apply(lang);
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-slm-set]') : null;
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    keep(b.getAttribute('data-slm-set'));
    apply(b.getAttribute('data-slm-set'));
  }, true);

  /* ---- board lists ---- */
  var cache = {};
  function posts(src) {
    if (!cache[src]) {
      cache[src] = fetch(src, { credentials: 'omit' }).then(function (r) { return r.text(); }).then(function (t) {
        var d = new DOMParser().parseFromString(t, 'text/html');
        var as = d.querySelectorAll('a[href*="bmode=view"]'), map = {}, list = [];
        for (var i = 0; i < as.length; i++) {
          var href = as[i].getAttribute('href') || '';
          var m = href.match(/idx=(\d+)/);
          if (!m) continue;
          var title = (as[i].textContent || '').replace(/\s+/g, ' ').trim();
          var p = map[m[1]];
          if (!p) {
            p = map[m[1]] = { idx: m[1], title: '', date: '', cat: '', href: src.replace(/\/$/, '') + '/?bmode=view&idx=' + m[1] + '&t=board' };
            list.push(p);
          }
          if (title.length > p.title.length) p.title = title;
          if (title && !p.cat && as[i].parentElement) {
            var c = (as[i].parentElement.textContent || '').replace(/\s+/g, ' ').trim();
            if (c !== title && c.indexOf(title) > 0) { c = c.slice(0, c.indexOf(title)).trim(); if (c && c.length <= 20) p.cat = c; }
          }
          if (!p.date) {
            var el = as[i], hop = 0;
            while (el && hop < 5 && !p.date) {
              var own = el.querySelectorAll ? el.querySelectorAll('a[href*="bmode=view"]') : [];
              var ids = {};
              for (var k = 0; k < own.length; k++) { var mm = (own[k].getAttribute('href') || '').match(/idx=(\d+)/); if (mm) ids[mm[1]] = 1; }
              if (Object.keys(ids).length > 1) break;
              var dm = (el.textContent || '').match(/(20\d{2})[-.\/]\s?(\d{1,2})[-.\/]\s?(\d{1,2})/);
              if (dm) p.date = dm[1] + '.' + ('0' + dm[2]).slice(-2) + '.' + ('0' + dm[3]).slice(-2);
              el = el.parentElement; hop++;
            }
          }
        }
        return list.filter(function (x) { return x.title; });
      }).catch(function () { return []; });
    }
    return cache[src];
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function epOf(title) {
    var m = title.match(/^\s*EP\s*\.?\s*(\d+)\s*\.?\s*(.*)$/i);
    return m ? { no: parseInt(m[1], 10), name: m[2].trim() } : null;
  }
  function fillLists() {
    var boxes = root.querySelectorAll('[data-slm-list]');
    Array.prototype.forEach.call(boxes, function (box) {
      var kind = box.getAttribute('data-slm-list'), src = box.getAttribute('data-src');
      var empty = '<p class="slm-empty">' + esc(box.getAttribute('data-empty') || '') + '</p>';
      posts(src).then(function (list) {
        var out = '';
        if (kind === 'news') {
          var lim = parseInt(box.getAttribute('data-limit') || '0', 10) || list.length;
          list.slice(0, lim).forEach(function (p) {
            out += '<a class="slm-row slm-news" href="' + esc(p.href) + '">' + (p.date ? '<span class="slm-date">' + esc(p.date) + '</span>' : '') + (p.cat ? '<span class="slm-cat">' + esc(p.cat) + '</span>' : '') +
              '<span class="slm-title">' + esc(p.title) + '</span></a>';
          });
        } else {
          var lo = parseInt(box.getAttribute('data-min') || '0', 10), hi = parseInt(box.getAttribute('data-max') || '999', 10), eps = [];
          list.forEach(function (p) { var e = epOf(p.title); if (e && e.no >= lo && e.no <= hi) eps.push({ no: e.no, name: e.name, href: p.href }); });
          eps.sort(function (a, b) { return a.no - b.no; });
          eps.forEach(function (e) {
            out += '<a class="slm-row" href="' + esc(e.href) + '"><span class="slm-no">EP.' + ('0' + e.no).slice(-2) + '</span><span class="slm-title">' + esc(e.name) + '</span></a>';
          });
          if (eps.length && lo <= 1) {
            var scope = box.closest('.slm-ja, .slm-ko') || root, first = scope.querySelectorAll('[data-slm-first]');
            for (var i = 0; i < first.length; i++) first[i].setAttribute('href', eps[0].href);
          }
        }
        box.innerHTML = out || empty;
      });
    });
  }

  /* ---- song filter ---- */
  root.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-slm-filter]') : null;
    if (!b) return;
    var key = b.getAttribute('data-slm-filter'), scope = b.closest('.slm-ja, .slm-ko') || root;
    var chips = scope.querySelectorAll('[data-slm-filter]'), rows = scope.querySelectorAll('[data-vocal]'), i;
    for (i = 0; i < chips.length; i++) chips[i].setAttribute('aria-pressed', chips[i] === b ? 'true' : 'false');
    for (i = 0; i < rows.length; i++) {
      var on = key === 'ALL' || (',' + rows[i].getAttribute('data-vocal') + ',').indexOf(',' + key + ',') >= 0;
      rows[i].classList.toggle('slm-hidden', !on);
    }
  });

  /* ---- native widgets that the designed lists replace ---- */
  function widgetOf(el) {
    while (el && el !== document.body) { if (el.id && /^w20\d+/.test(el.id)) return el; el = el.parentElement; }
    return null;
  }
  function tidyNative() {
    var view = html.getAttribute('data-slm-view'), boards = document.querySelectorAll('.section_wrap .widget.board'), i;
    if (page === 'story' && view === 'list') {
      for (i = 0; i < boards.length; i++) { var w = boards[i].closest('.section_wrap') || widgetOf(boards[i]); if (w && !w.contains(root)) w.classList.add('slm-hidden'); }
    }
    if (page === 'shop') {
      /* Shop is not open yet: keep only the "coming soon" block, hide the empty product list. */
      var secs = document.querySelectorAll('.section_wrap');
      for (i = 0; i < secs.length; i++) if (!secs[i].contains(root)) secs[i].classList.add('slm-hidden');
    }
    if (page === 'kr' && view === 'post') {
      var keepers = [], mine = widgetOf(root);
      for (i = 0; i < boards.length; i++) { var bw = widgetOf(boards[i]); if (bw) keepers.push(bw); }
      if (!keepers.length) return;
      var all = document.querySelectorAll('.section_wrap [id^="w20"]');
      for (i = 0; i < all.length; i++) {
        var el = all[i], ok = el === mine;
        for (var k = 0; k < keepers.length && !ok; k++) ok = el === keepers[k] || el.contains(keepers[k]) || keepers[k].contains(el);
        if (mine && (el.contains(mine) || mine.contains(el))) ok = true;
        if (!ok) el.classList.add('slm-hidden');
      }
    }
  }

  function start() {
    /* The old /KR page only hosts the Korean episode board now: send list visits to the Korean home. */
    if (page === 'kr' && html.getAttribute('data-slm-view') === 'list') {
      keep('ko');
      location.replace('/home?lang=ko' + (qs.get('preview_mode') ? '&preview_mode=' + qs.get('preview_mode') : ''));
      return;
    }
    placeSwitch();
    tidyNative();
    if (!page) return;
    fetch(BASE + 'pages/' + page + '.html?v=' + V).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      if (t) { root.innerHTML = t; fillLists(); }
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
