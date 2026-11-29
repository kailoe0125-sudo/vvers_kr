/* Starlight Melody — loader for the imweb code widgets.
   Widget markup (same on every page):  <div class="slm" data-page="auto"></div> + slm.css + slm.js
   - draws the yellow header (all menus + JP | KR switch) and hides imweb's own header
   - picks the language (Japanese by default, Korean when chosen; ?lang=ko / ?lang=ja also works)
   - loads pages/<page>.html from GitHub Pages into the widget
   - fills news / story lists from the site's own boards, so new posts show up by themselves
   - opens a board post inside the page (?ep=… on STORY, ?post=… on NEWS) */
(function () {
  var root = document.querySelector('.slm');
  if (!root || root.getAttribute('data-slm-on')) return;
  root.setAttribute('data-slm-on', '1');

  var BASE = window.SLM_BASE || 'https://kailoe0125-sudo.github.io/vvers_kr/slm/';
  var V = '6';
  var KEY = 'slm_lang';
  var html = document.documentElement;
  var qs;
  try { qs = new URLSearchParams(location.search); } catch (e) { qs = { get: function () { return null; } }; }

  var page = root.getAttribute('data-page') || 'auto';
  if (page === 'auto') {
    var seg = (location.pathname.split('/')[1] || 'home').toLowerCase();
    page = { home: 'home', news: 'news', music: 'music', story: 'story', characters: 'characters', shop: 'shop', contact: 'contact', kr: 'kr' }[seg] || '';
  }
  var pv = qs.get('preview_mode');
  function withPreview(url) { return pv ? url + (url.indexOf('?') < 0 ? '?' : '&') + 'preview_mode=' + encodeURIComponent(pv) : url; }

  /* ---- language ---- */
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
  function T(ja, ko) { return '<span class="slm-t-ja">' + ja + '</span><span class="slm-t-ko">' + ko + '</span>'; }

  var readId = page === 'story' ? qs.get('ep') : (page === 'news' ? qs.get('post') : null);
  if (readId && !/^\d+$/.test(readId)) readId = null;
  html.setAttribute('data-slm-page', page);
  html.setAttribute('data-slm-view', readId ? 'read' : (qs.get('bmode') === 'view' ? 'post' : 'list'));
  apply(lang);

  /* ---- intro: the first time someone lands on HOME in a visit, the name fades in, then the page ---- */
  (function () {
    if (page !== 'home' || !document.body) return;
    try { if (sessionStorage.getItem('slm_intro')) return; sessionStorage.setItem('slm_intro', '1'); } catch (e) { return; }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var o = document.createElement('div'), gone = false;
    o.className = 'slm-intro';
    o.innerHTML = '<span>STARLIGHT MELODY</span>';
    document.body.appendChild(o);
    window.__slmIntroAt = window.performance ? Math.round(performance.now()) : 0;
    function leave() {
      if (gone) return;
      gone = true;
      o.classList.add('slm-intro-out');
      setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 1100);
    }
    o.addEventListener('click', leave);
    setTimeout(leave, 2300);
  })();

  /* The old /KR page only hosts the Korean episode board now: send visits to the Korean home. */
  if (page === 'kr' && qs.get('bmode') !== 'view') {
    keep('ko');
    location.replace(withPreview('/home?lang=ko'));
    return;
  }

  /* ---- clicks: language switch, mobile menu, preview links, song filter ---- */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    var set = t.closest('[data-slm-set]');
    if (set) { e.preventDefault(); e.stopPropagation(); keep(set.getAttribute('data-slm-set')); apply(set.getAttribute('data-slm-set')); return; }
    var mb = t.closest('.slm-menu-btn');
    if (mb) {
      var hd = mb.closest('.slm-header'), open = !hd.classList.contains('slm-open');
      hd.classList.toggle('slm-open', open);
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
      return;
    }
    var chip = t.closest('[data-slm-filter]');
    if (chip) {
      var key = chip.getAttribute('data-slm-filter'), scope = chip.closest('.slm-ja, .slm-ko') || root;
      var chips = scope.querySelectorAll('[data-slm-filter]'), rows = scope.querySelectorAll('[data-vocal]'), i;
      for (i = 0; i < chips.length; i++) chips[i].setAttribute('aria-pressed', chips[i] === chip ? 'true' : 'false');
      for (i = 0; i < rows.length; i++) {
        var on = key === 'ALL' || (',' + rows[i].getAttribute('data-vocal') + ',').indexOf(',' + key + ',') >= 0;
        rows[i].classList.toggle('slm-hidden', !on);
      }
      return;
    }
    /* imweb preview: stay in preview when moving between pages */
    var a = pv ? t.closest('a[href]') : null;
    if (a) {
      var h = a.getAttribute('href');
      if (!h || h.charAt(0) === '#' || /^(javascript:|mailto:|tel:)/i.test(h)) return;
      try {
        var u = new URL(h, location.href);
        if (u.origin !== location.origin || u.searchParams.get('preview_mode') || /^\/admin/.test(u.pathname)) return;
        u.searchParams.set('preview_mode', pv);
        a.setAttribute('href', u.pathname + u.search + u.hash);
      } catch (err) {}
    }
  }, true);

  /* ---- header ---- */
  var MENU = [['HOME', '/home', 'home'], ['NEWS', '/NEWS', 'news'], ['MUSIC', '/MUSIC', 'music'], ['STORY', '/STORY', 'story'],
              ['CHARACTERS', '/CHARACTERS', 'characters'], ['SHOP', '/SHOP', 'shop'], ['CONTACT', '/CONTACT', 'contact']];
  function buildHeader() {
    if (document.querySelector('.slm-header')) return;
    var links = '';
    for (var i = 0; i < MENU.length; i++) {
      links += '<a href="' + MENU[i][1] + '"' + (MENU[i][2] === page ? ' aria-current="page"' : '') + '>' + MENU[i][0] + '</a>';
    }
    var hd = document.createElement('div');
    hd.className = 'slm-header';
    hd.innerHTML = '<div class="slm-header-in">' +
      '<a class="slm-logo" href="/home">' + T('スターライトメロディ', '스타라이트멜로디') + '</a>' +
      '<div class="slm-header-right">' +
      '<nav class="slm-nav" aria-label="Menu">' + links + '</nav>' +
      '<span class="slm-switch" role="group" aria-label="Language"><button type="button" data-slm-set="ja">JP</button><button type="button" data-slm-set="ko">KR</button></span>' +
      '<button type="button" class="slm-menu-btn" aria-expanded="false" aria-label="Menu"><span></span><span></span><span></span></button>' +
      '</div></div>';
    var native = document.getElementById('doz_header_wrap');
    if (native && native.parentNode) native.parentNode.insertBefore(hd, native);
    else document.body.insertBefore(hd, document.body.firstChild);
    apply(lang);
  }

  /* ---- board lists ---- */
  var cache = {};
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function epOf(title) {
    var m = String(title).replace(/^\s*\[[^\]]*\]\s*/, '').match(/^\s*EP\s*\.?\s*(\d+)\s*\.?\s*(.*)$/i);
    return m ? { no: parseInt(m[1], 10), name: m[2].trim() } : null;
  }
  function linkTitle(a) {
    var c = a.cloneNode(true), x = c.querySelectorAll('.icons, .addon-badge, em, i, img, svg');
    for (var i = 0; i < x.length; i++) if (x[i].parentNode) x[i].parentNode.removeChild(x[i]);
    return (c.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function ymd(d) { return d.getFullYear() + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + ('0' + d.getDate()).slice(-2); }
  /* "2026-06-27" as written, or a relative time such as "2분전" / "3시간 전" / "5일 전" turned into a date */
  function toDate(txt, absOnly) {
    txt = String(txt || '');
    var m = txt.match(/(20\d{2})[-.\/]\s?(\d{1,2})[-.\/]\s?(\d{1,2})/);
    if (m) return m[1] + '.' + ('0' + m[2]).slice(-2) + '.' + ('0' + m[3]).slice(-2);
    if (absOnly) return '';
    var d = new Date(), r = txt.match(/(\d+)\s*(분|시간|일|주|개월|달|년|分|時間|日)\s*(전|前)/);
    if (r) {
      var n = parseInt(r[1], 10), u = r[2];
      if (u === '분' || u === '分') d = new Date(d.getTime() - n * 6e4);
      else if (u === '시간' || u === '時間') d = new Date(d.getTime() - n * 36e5);
      else if (u === '일' || u === '日') d.setDate(d.getDate() - n);
      else if (u === '주') d.setDate(d.getDate() - 7 * n);
      else if (u === '개월' || u === '달') d.setMonth(d.getMonth() - n);
      else d.setFullYear(d.getFullYear() - n);
      return ymd(d);
    }
    return /방금|조금\s*전|たった今/.test(txt) ? ymd(d) : '';
  }
  function posts(src) {
    if (!cache[src]) {
      cache[src] = fetch(withPreview(src)).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
        var d = new DOMParser().parseFromString(t, 'text/html');
        var as = d.querySelectorAll('a[href*="bmode=view"]'), map = {}, list = [];
        for (var i = 0; i < as.length; i++) {
          var m = (as[i].getAttribute('href') || '').match(/idx=(\d+)/);
          if (!m) continue;
          var title = linkTitle(as[i]);
          var p = map[m[1]];
          if (!p) { p = map[m[1]] = { idx: m[1], title: '', date: '', cat: '' }; list.push(p); }
          if (title.length > p.title.length) p.title = title;
          if (title && !p.cat && as[i].parentElement) {
            var c = (as[i].parentElement.textContent || '').replace(/\s+/g, ' ').trim();
            if (c !== title && c.indexOf(title) > 0) { c = c.slice(0, c.indexOf(title)).trim(); if (c && c.length <= 20) p.cat = c; }
          }
          if (!p.date) {
            var el = as[i], hop = 0, loose = '';
            while (el && hop < 8 && !p.date) {
              var own = el.querySelectorAll ? el.querySelectorAll('a[href*="bmode=view"]') : [], ids = {};
              for (var k = 0; k < own.length; k++) { var mm = (own[k].getAttribute('href') || '').match(/idx=(\d+)/); if (mm) ids[mm[1]] = 1; }
              if (Object.keys(ids).length > 1) break;
              var dEl = el.querySelector ? el.querySelector('[class*="date"]') : null;
              if (dEl) p.date = toDate(dEl.textContent);
              if (!p.date) loose = loose || toDate((el.textContent || '').replace(title, ''), true);
              el = el.parentElement; hop++;
            }
            if (!p.date && loose) p.date = loose;
          }
        }
        return list.filter(function (x) { return x.title; });
      }).catch(function () { return []; });
    }
    return cache[src];
  }
  function epHref(src, idx) { return '/STORY?ep=' + idx + (src === '/KR' ? '&b=kr' : ''); }
  function episodes(src) {
    return posts(src).then(function (list) {
      var eps = [];
      list.forEach(function (p) { var e = epOf(p.title); if (e) eps.push({ no: e.no, name: e.name, idx: p.idx, href: epHref(src, p.idx) }); });
      eps.sort(function (a, b) { return a.no - b.no; });
      return eps;
    });
  }
  function fillLists() {
    var boxes = root.querySelectorAll('[data-slm-list]');
    Array.prototype.forEach.call(boxes, function (box) {
      var kind = box.getAttribute('data-slm-list'), src = box.getAttribute('data-src');
      var empty = '<p class="slm-empty">' + esc(box.getAttribute('data-empty') || '') + '</p>';
      if (kind === 'news') {
        posts(src).then(function (list) {
          var out = '', lim = parseInt(box.getAttribute('data-limit') || '0', 10) || list.length;
          list.slice(0, lim).forEach(function (p) {
            out += '<a class="slm-row slm-news" href="/NEWS?post=' + p.idx + '">' + (p.date ? '<span class="slm-date">' + esc(p.date) + '</span>' : '') +
              (p.cat ? '<span class="slm-cat">' + esc(p.cat) + '</span>' : '') + '<span class="slm-title">' + esc(p.title) + '</span></a>';
          });
          box.innerHTML = out || empty;
        });
      } else {
        var lo = parseInt(box.getAttribute('data-min') || '0', 10), hi = parseInt(box.getAttribute('data-max') || '999', 10);
        episodes(src).then(function (eps) {
          var out = '';
          eps.forEach(function (e) {
            if (e.no < lo || e.no > hi) return;
            out += '<a class="slm-row" href="' + e.href + '"><span class="slm-no">EP.' + ('0' + e.no).slice(-2) + '</span><span class="slm-title">' + esc(e.name) + '</span></a>';
          });
          if (eps.length && lo <= 1) {
            var scope = box.closest('.slm-ja, .slm-ko') || root, first = scope.querySelectorAll('[data-slm-first]');
            for (var i = 0; i < first.length; i++) first[i].setAttribute('href', eps[0].href);
          }
          box.innerHTML = out || empty;
        });
      }
    });
  }

  /* ---- reading a post inside the page ---- */
  function cleanBody(el) {
    var bad = el.querySelectorAll('script, style, iframe:not([src*="youtube"]):not([src*="spotify"]), link, meta, form, input, button');
    for (var i = 0; i < bad.length; i++) bad[i].parentNode.removeChild(bad[i]);
    var all = el.querySelectorAll('*');
    for (i = 0; i < all.length; i++) {
      var at = all[i].attributes;
      for (var k = at.length - 1; k >= 0; k--) if (/^on/i.test(at[k].name)) all[i].removeAttribute(at[k].name);
      all[i].style.fontFamily = ''; all[i].style.fontSize = ''; all[i].style.lineHeight = '';
    }
    return el.innerHTML;
  }
  function openReader() {
    var isStory = page === 'story';
    var src = isStory ? (qs.get('b') === 'kr' ? '/KR' : '/STORY') : '/NEWS';
    var back = isStory ? '/STORY' : '/NEWS';
    var box = document.createElement('div');
    box.className = 'slm-reader' + (src === '/KR' ? ' slm-reader-ko' : '');
    box.innerHTML = '<p class="slm-empty">' + T('読み込み中…', '불러오는 중…') + '</p>';
    root.appendChild(box);
    var postP = fetch(withPreview(src + '/?bmode=view&idx=' + readId + '&t=board')).then(function (r) { return r.ok ? r.text() : ''; });
    var listP = isStory ? episodes(src) : posts(src);
    Promise.all([postP, listP]).then(function (res) {
      var d = new DOMParser().parseFromString(res[0], 'text/html');
      var tEl = d.querySelector('.view_tit'), bEl = d.querySelector('.board_txt_area .fr-view') || d.querySelector('.board_txt_area');
      if (!tEl || !bEl) {
        box.innerHTML = '<p class="slm-empty">' + T('この記事は見つかりませんでした。', '글을 찾을 수 없습니다.') + '</p><nav class="slm-reader-nav"><span></span><a href="' + back + '">' + T('一覧へ', '목록으로') + '</a><span></span></nav>';
        return;
      }
      var raw = (tEl.textContent || '').replace(/\s+/g, ' ').trim();
      var cat = (raw.match(/^\[([^\]]*)\]/) || [])[1] || '';
      var title = raw.replace(/^\[[^\]]*\]\s*/, '');
      var kicker = cat, nav = '';
      if (isStory) {
        var e = epOf(title), eps = res[1], pos = -1;
        for (var i = 0; i < eps.length; i++) if (eps[i].idx === readId) pos = i;
        if (e) { kicker = (cat ? cat + ' · ' : '') + 'EP.' + ('0' + e.no).slice(-2); title = e.name; }
        var prev = pos > 0 ? eps[pos - 1] : null, next = pos >= 0 && pos < eps.length - 1 ? eps[pos + 1] : null;
        nav = (prev ? '<a href="' + prev.href + '">' + T('前の話', '이전 화') + '　EP.' + ('0' + prev.no).slice(-2) + '</a>' : '<span></span>') +
          '<a href="' + back + '">' + T('一覧', '목록') + '</a>' +
          (next ? '<a class="slm-next" href="' + next.href + '">' + T('次の話', '다음 화') + '　EP.' + ('0' + next.no).slice(-2) + ' ' + esc(next.name) + '</a>' : '<span></span>');
      } else {
        var list = res[1], me = null;
        for (var j = 0; j < list.length; j++) if (list[j].idx === readId) me = list[j];
        if (me) kicker = (me.date || '') + (me.date && (cat || me.cat) ? ' · ' : '') + (cat || me.cat || '');
        nav = '<span></span><a href="' + back + '">' + T('一覧', '목록') + '</a><span></span>';
      }
      box.innerHTML = '<a class="slm-reader-back" href="' + back + '">' + (isStory ? T('STORY 一覧へ', 'STORY 목록으로') : T('NEWS 一覧へ', 'NEWS 목록으로')) + '</a>' +
        '<header class="slm-reader-head">' + (kicker ? '<span class="slm-reader-kicker">' + esc(kicker) + '</span>' : '') + '<h1>' + esc(title) + '</h1></header>' +
        '<div class="slm-reader-body">' + cleanBody(bEl) + '</div>' +
        '<nav class="slm-reader-nav">' + nav + '</nav>';
      try { document.title = title + ' : ' + document.title.replace(/^.* : /, ''); } catch (err) {}
    }).catch(function () {
      box.innerHTML = '<p class="slm-empty">' + T('読み込めませんでした。', '불러오지 못했습니다.') + '</p>';
    });
  }

  /* ---- native widgets that the designed blocks replace ---- */
  function tidyNative() {
    var secs = document.querySelectorAll('.section_wrap'), i;
    if (page === 'story' || page === 'shop' || page === 'news') {
      /* story, news: the designed list / reader replaces the board. shop: not open yet. */
      for (i = 0; i < secs.length; i++) if (!secs[i].contains(root)) secs[i].classList.add('slm-hidden');
    }
  }

  /* The footer icon still carries the old YouTube address: point it at the real channel. */
  function fixOldLinks() {
    var as = document.querySelectorAll('a[href*="youtube.com/@"]');
    for (var i = 0; i < as.length; i++) {
      var h = as[i].getAttribute('href') || '';
      if (h.indexOf('%EC%8A%A4%ED%83%80') >= 0 || h.indexOf('\uC2A4\uD0C0\uB77C\uC774\uD2B8') >= 0) as[i].setAttribute('href', 'https://www.youtube.com/@starlightmelody_official');
    }
  }

  function start() {
    fixOldLinks();
    buildHeader();
    tidyNative();
    if (readId) { openReader(); return; }
    if (!page) return;
    fetch(BASE + 'pages/' + page + '.html?v=' + V).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      if (t) { root.innerHTML = t; fillLists(); }
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
