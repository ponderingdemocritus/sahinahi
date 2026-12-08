/*
 * SahiNahi app: hash router + views. Plain JS, no build step.
 * Routes:
 *   #/                       home
 *   #/browse?q=&lang=&genre=&type=&sort=
 *   #/title/<id>
 *   #/login, #/signup
 *   #/about
 */
(function () {
  'use strict';

  var DATA = window.SAHINAHI_DATA;
  var S = window.SahiStore;
  var P = window.SahiPoster;
  var RULE = DATA.certifiedRule;
  var app = document.getElementById('app');

  var GENRES = Array.from(new Set(DATA.titles.reduce(function (a, t) { return a.concat(t.genres); }, []))).sort();
  var byId = {};
  DATA.titles.forEach(function (t) { byId[t.id] = t; });

  /* ---------- helpers ---------- */

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fmtDate(iso) {
    var p = iso.split('-');
    var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return parseInt(p[2], 10) + ' ' + months[parseInt(p[1], 10) - 1] + ' ' + p[0];
  }

  function parseHash() {
    var h = location.hash.replace(/^#/, '') || '/';
    var qi = h.indexOf('?');
    var path = qi >= 0 ? h.slice(0, qi) : h;
    var params = new URLSearchParams(qi >= 0 ? h.slice(qi + 1) : '');
    return { path: path, params: params };
  }

  function browseHref(p) {
    var u = new URLSearchParams();
    Object.keys(p).forEach(function (k) { if (p[k]) u.set(k, p[k]); });
    var s = u.toString();
    return '#/browse' + (s ? '?' + s : '');
  }

  function icon(kind, cls) {
    if (kind === 'sahi') {
      return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="var(--sahi)"/>' +
        '<path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="var(--on-sahi)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }
    if (kind === 'nahi') {
      return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="var(--nahi)"/>' +
        '<path d="M8 8l8 8M16 8l-8 8" fill="none" stroke="var(--on-nahi)" stroke-width="2.6" stroke-linecap="round"/></svg>';
    }
    if (kind === 'none') {
      return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="3 3"/></svg>';
    }
    // certified rosette
    var pts = '';
    for (var i = 0; i < 24; i++) {
      var r = i % 2 ? 9.2 : 11.5;
      var a = (Math.PI * 2 * i) / 24;
      pts += (12 + Math.cos(a) * r).toFixed(2) + ',' + (12 + Math.sin(a) * r).toFixed(2) + ' ';
    }
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><polygon points="' + pts + '" fill="var(--gold)"/>' +
      '<circle cx="12" cy="12" r="7" fill="none" stroke="var(--on-gold)" stroke-width="1.2"/>' +
      '<path d="M8.6 12.3l2.3 2.3 4.6-4.8" fill="none" stroke="var(--on-gold)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function verdictOf(percent) {
    if (percent == null) return 'none';
    return percent >= 60 ? 'sahi' : 'nahi';
  }

  function certifiedBadge(small) {
    return '<span class="cert ' + (small ? 'cert-sm' : '') + '" title="Certified Sahi: critic Sahi% ≥ ' + RULE.minPercent +
      ' with at least ' + RULE.minReviews + ' critic reviews">' + icon('cert') + '<span>Certified Sahi</span></span>';
  }

  function scoreChip(label, s) {
    var v = verdictOf(s.percent);
    return '<span class="chip chip-' + v + '">' + icon(v) +
      '<span class="chip-val">' + (s.percent == null ? '--' : s.percent + '%') + '</span>' +
      '<span class="chip-lbl">' + label + '</span></span>';
  }

  function card(t) {
    var c = S.criticScore(t);
    var a = S.audienceScore(t);
    var cert = S.isCertified(t);
    return '<li class="card" data-id="' + esc(t.id) + '">' +
      '<a class="card-link" href="#/title/' + esc(t.id) + '">' +
      '<div class="poster">' + P.poster(t) + (cert ? '<span class="poster-cert">' + certifiedBadge(true) + '</span>' : '') + '</div>' +
      '<div class="card-body"><h3 class="card-title">' + esc(t.title) + '</h3>' +
      '<p class="card-meta">' + t.year + ' · ' + esc(t.language) + (t.type === 'series' ? ' · ' + esc(t.platform) : '') + '</p>' +
      '<div class="card-scores">' + scoreChip('Critics', c) + scoreChip('Audience', a) + '</div>' +
      '</div></a></li>';
  }

  function grid(list, extraClass) {
    if (!list.length) return '';
    return '<ul class="grid ' + (extraClass || '') + '" role="list">' + list.map(card).join('') + '</ul>';
  }

  function setTitle(t) { document.title = t ? t + ' · SahiNahi' : 'SahiNahi · Indian movie & OTT reviews'; }

  function focusMain() {
    var h = app.querySelector('h1');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }

  /* ---------- views ---------- */

  function viewHome() {
    setTitle();
    var trending = DATA.titles.filter(function (t) { return t.trending; });
    var fresh = DATA.titles.filter(function (t) { return t.newRelease; })
      .sort(function (a, b) { return b.releaseDate.localeCompare(a.releaseDate); });
    var certified = DATA.titles.filter(S.isCertified)
      .sort(function (a, b) { return S.criticScore(b).percent - S.criticScore(a).percent; }).slice(0, 6);
    var hero = trending[0];
    var hc = S.criticScore(hero), ha = S.audienceScore(hero);

    app.innerHTML =
      '<section class="hero">' +
        '<div class="hero-copy">' +
          '<p class="eyebrow">Indian cinema, one verdict at a time</p>' +
          '<h1>Sahi ya Nahi?</h1>' +
          '<p class="lede">Every review is a simple call: <strong class="t-sahi">Sahi</strong> (worth it) or <strong class="t-nahi">Nahi</strong> (skip it). ' +
          'A title’s score is the share of Sahi reviews, for critics and audiences separately, across Bollywood, Tamil, Telugu, Malayalam, Kannada, Bengali, Marathi and OTT.</p>' +
          '<form class="hero-search" role="search" data-search>' +
            '<label for="hero-q" class="sr-only">Search titles, cast or directors</label>' +
            '<input id="hero-q" name="q" type="search" placeholder="Search RRR, Panchayat, Fahadh Faasil…" autocomplete="off">' +
            '<button class="btn btn-primary" type="submit">Search</button>' +
          '</form>' +
          '<ul class="lang-pills" role="list">' + DATA.languages.map(function (l) {
            return '<li><a class="pill" href="' + browseHref({ lang: l }) + '">' + esc(l) + '</a></li>';
          }).join('') + '<li><a class="pill" href="' + browseHref({ type: 'series' }) + '">OTT series</a></li></ul>' +
        '</div>' +
        '<a class="hero-feature" href="#/title/' + hero.id + '" aria-label="Featured: ' + esc(hero.title) + '">' +
          '<div class="poster">' + P.poster(hero) + '</div>' +
          '<div class="hero-feature-body"><span class="tag">Featured · Trending</span>' +
          '<h2>' + esc(hero.title) + '</h2><p class="card-meta">' + hero.year + ' · ' + esc(hero.language) + ' · dir. ' + esc(hero.director) + '</p>' +
          '<div class="card-scores">' + scoreChip('Critics', hc) + scoreChip('Audience', ha) + '</div>' +
          (S.isCertified(hero) ? certifiedBadge() : '') + '</div>' +
        '</a>' +
      '</section>' +
      section('trending', 'Trending', 'Curated picks people are talking about', trending, browseHref({ sort: 'audience' })) +
      section('new-releases', 'New Releases', 'The most recent additions to the catalogue', fresh, browseHref({ sort: 'newest' })) +
      section('certified', 'Certified Sahi', 'Critic Sahi% ≥ ' + RULE.minPercent + ' with at least ' + RULE.minReviews + ' critic reviews', certified, browseHref({ certified: '1' })) +
      '<section class="rule-card" aria-labelledby="how-h"><h2 id="how-h">How scores work</h2>' +
        '<div class="rule-grid">' +
          '<div>' + icon('sahi', 'ico-lg') + '<h3>Sahi / Nahi</h3><p>Each review is a single verdict. A title’s Sahi% is Sahi reviews ÷ all reviews. 60% or more shows as Sahi, below 60% as Nahi.</p></div>' +
          '<div>' + icon('cert', 'ico-lg') + '<h3>Certified Sahi</h3><p>Awarded only when critic Sahi% is <strong>' + RULE.minPercent + '% or higher</strong> and the title has <strong>at least ' + RULE.minReviews + ' critic reviews</strong>.</p></div>' +
          '<div>' + icon('none', 'ico-lg') + '<h3>Your vote counts</h3><p><a href="#/signup">Create a demo account</a> to rate any title Sahi or Nahi with a short review. The audience score updates instantly.</p></div>' +
        '</div></section>';
  }

  function section(id, title, sub, list, moreHref) {
    return '<section class="shelf" aria-labelledby="' + id + '-h">' +
      '<div class="shelf-head"><div><h2 id="' + id + '-h">' + esc(title) + '</h2><p class="muted">' + esc(sub) + '</p></div>' +
      '<a class="more" href="' + moreHref + '">See all</a></div>' +
      grid(list, 'grid-shelf') + '</section>';
  }

  function viewBrowse(params) {
    var q = (params.get('q') || '').trim();
    var lang = params.get('lang') || '';
    var genre = params.get('genre') || '';
    var type = params.get('type') || '';
    var sort = params.get('sort') || 'critic';
    var certOnly = params.get('certified') === '1';
    setTitle(q ? 'Search: ' + q : 'Browse');

    var needle = q.toLowerCase();
    var list = DATA.titles.filter(function (t) {
      if (lang && t.language !== lang) return false;
      if (genre && t.genres.indexOf(genre) < 0) return false;
      if (type && t.type !== type) return false;
      if (certOnly && !S.isCertified(t)) return false;
      if (needle) {
        var hay = [t.title, t.director, t.language, t.platform || '', t.year].concat(t.cast, t.genres).join(' ').toLowerCase();
        if (hay.indexOf(needle) < 0) return false;
      }
      return true;
    });
    var sorters = {
      critic: function (a, b) { return (S.criticScore(b).percent - S.criticScore(a).percent) || a.title.localeCompare(b.title); },
      audience: function (a, b) { return (S.audienceScore(b).percent - S.audienceScore(a).percent) || a.title.localeCompare(b.title); },
      newest: function (a, b) { return b.releaseDate.localeCompare(a.releaseDate); },
      title: function (a, b) { return a.title.localeCompare(b.title); }
    };
    list.sort(sorters[sort] || sorters.critic);

    function opt(v, label, cur) { return '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(label) + '</option>'; }

    app.innerHTML =
      '<section class="browse">' +
        '<h1>' + (q ? 'Results for “' + esc(q) + '”' : 'Browse titles') + '</h1>' +
        '<form class="filters" data-filters>' +
          '<div class="field field-q"><label for="f-q">Search</label><input id="f-q" name="q" type="search" value="' + esc(q) + '" placeholder="Title, cast, director…" autocomplete="off"></div>' +
          '<div class="field"><label for="f-lang">Language</label><select id="f-lang" name="lang">' + opt('', 'All languages', lang) +
            DATA.languages.map(function (l) { return opt(l, l, lang); }).join('') + '</select></div>' +
          '<div class="field"><label for="f-genre">Genre</label><select id="f-genre" name="genre">' + opt('', 'All genres', genre) +
            GENRES.map(function (g) { return opt(g, g, genre); }).join('') + '</select></div>' +
          '<div class="field"><label for="f-type">Type</label><select id="f-type" name="type">' + opt('', 'Movies & series', type) +
            opt('movie', 'Movies', type) + opt('series', 'OTT series', type) + '</select></div>' +
          '<div class="field"><label for="f-sort">Sort by</label><select id="f-sort" name="sort">' + opt('critic', 'Critic Sahi%', sort) +
            opt('audience', 'Audience Sahi%', sort) + opt('newest', 'Newest', sort) + opt('title', 'Title A–Z', sort) + '</select></div>' +
          '<label class="check"><input type="checkbox" name="certified" value="1"' + (certOnly ? ' checked' : '') + '> ' + icon('cert') + ' Certified Sahi only</label>' +
          '<noscript><button type="submit">Apply</button></noscript>' +
        '</form>' +
        '<p class="result-count" role="status" aria-live="polite">' + list.length + ' title' + (list.length === 1 ? '' : 's') +
          ((q || lang || genre || type || certOnly) ? ' · <a href="#/browse">Clear filters</a>' : '') + '</p>' +
        (list.length ? grid(list) : '<div class="empty"><p>No titles match those filters.</p><a class="btn" href="#/browse">Clear filters</a></div>') +
      '</section>';
  }

  function viewTitle(id) {
    var t = byId[id];
    if (!t) return viewNotFound();
    setTitle(t.title);
    var c = S.criticScore(t);
    var a = S.audienceScore(t);
    var cert = S.isCertified(t);
    var userReviews = S.ratingsFor(t.id).sort(function (x, y) { return y.updatedAt - x.updatedAt; });
    var me = S.currentUser();
    var mine = S.myRating(t.id);

    var certExplain = cert
      ? 'Certified Sahi: ' + c.percent + '% of ' + c.total + ' critic reviews are Sahi.'
      : (c.total < RULE.minReviews
        ? 'Not Certified Sahi: only ' + c.total + ' critic review' + (c.total === 1 ? '' : 's') + ' (needs at least ' + RULE.minReviews + ').'
        : 'Not Certified Sahi: critic Sahi% is ' + c.percent + '% (needs ' + RULE.minPercent + '% or more).');

    var dirLabel = t.directorLabel || 'Director';

    app.innerHTML =
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a> <span aria-hidden="true">/</span> <a href="' + browseHref({ lang: t.language }) + '">' + esc(t.language) + '</a> <span aria-hidden="true">/</span> <span aria-current="page">' + esc(t.title) + '</span></nav>' +
      '<article class="title-page">' +
        '<div class="tp-poster"><div class="poster">' + P.poster(t) + '</div><p class="fine">Poster art generated by SahiNahi</p></div>' +
        '<div class="tp-main">' +
          '<p class="eyebrow">' + esc(t.language) + ' · ' + (t.type === 'series' ? 'OTT series · ' + esc(t.platform) : 'Movie') + '</p>' +
          '<h1>' + esc(t.title) + ' <span class="year">(' + t.year + ')</span></h1>' +
          (cert ? certifiedBadge() : '') +
          '<p class="synopsis">' + esc(t.synopsis) + '</p>' +
          '<div class="scores" aria-live="polite">' +
            scoreBlock('Critic Sahi%', c, 'critic reviews', 'critic-score') +
            scoreBlock('Audience Sahi%', a, 'audience ratings', 'audience-score') +
          '</div>' +
          '<p class="cert-note">' + icon(cert ? 'cert' : 'none') + '<span>' + esc(certExplain) + ' <a href="#/about">How it works</a></span></p>' +
          '<dl class="facts">' +
            '<div><dt>Language</dt><dd><a href="' + browseHref({ lang: t.language }) + '">' + esc(t.language) + '</a></dd></div>' +
            '<div><dt>' + (t.type === 'series' ? 'Premiered' : 'Release date') + '</dt><dd>' + fmtDate(t.releaseDate) + '</dd></div>' +
            '<div><dt>Type</dt><dd>' + (t.type === 'series' ? 'OTT series' : 'Movie') + '</dd></div>' +
            (t.platform ? '<div><dt>Platform</dt><dd>' + esc(t.platform) + '</dd></div>' : '') +
            '<div><dt>Genres</dt><dd>' + t.genres.map(function (g) { return '<a class="pill pill-sm" href="' + browseHref({ genre: g }) + '">' + esc(g) + '</a>'; }).join(' ') + '</dd></div>' +
            '<div><dt>' + esc(dirLabel) + '</dt><dd><a href="' + browseHref({ q: t.director }) + '">' + esc(t.director) + '</a></dd></div>' +
            (t.producer ? '<div><dt>Produced by</dt><dd>' + esc(t.producer) + '</dd></div>' : '') +
            '<div class="facts-cast"><dt>Cast</dt><dd><ul class="cast" role="list">' + t.cast.map(function (p) {
              return '<li><a href="' + browseHref({ q: p }) + '"><span class="avatar" aria-hidden="true">' + esc(initials(p)) + '</span>' + esc(p) + '</a></li>';
            }).join('') + '</ul></dd></div>' +
          '</dl>' +
          (t.note ? '<p class="fine">' + esc(t.note) + '</p>' : '') +
        '</div>' +
      '</article>' +
      '<section class="rate" aria-labelledby="rate-h"><h2 id="rate-h">Your verdict</h2>' + rateForm(t, me, mine) + '</section>' +
      '<div class="reviews">' +
        '<section aria-labelledby="aud-h"><h2 id="aud-h">Audience reviews</h2>' +
          '<p class="muted">' + a.total.toLocaleString('en-IN') + ' ratings, including ' + a.userCount + ' from accounts in this browser. Written reviews shown below; demo ratings are marked.</p>' +
          '<ul class="review-list" role="list">' + userReviews.map(function (r) {
            return reviewItem(r.username + (r.username === me ? ' (you)' : ''), '', r.verdict, r.text, false);
          }).join('') + t.seedAudienceReviews.map(function (r) {
            return reviewItem(r.username, 'Demo rating', r.verdict, r.text, true);
          }).join('') + '</ul></section>' +
        '<section aria-labelledby="crit-h"><h2 id="crit-h">Critic reviews</h2>' +
          '<p class="demo-note" role="note">' + icon('none') + '<span>Critic reviews are illustrative demo data. Critic names and outlets are fictional; no real reviews are quoted.</span></p>' +
          '<ul class="review-list" role="list">' + t.criticReviews.map(function (r) {
            return reviewItem(r.critic, r.outlet, r.verdict, r.text, true);
          }).join('') + '</ul></section>' +
      '</div>';
    bindRate(t);
  }

  function initials(name) {
    return name.replace(/[^A-Za-z\s]/g, ' ').split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
  }

  function scoreBlock(label, s, noun, cls) {
    var v = verdictOf(s.percent);
    return '<div class="score score-' + v + ' ' + cls + '">' +
      '<div class="score-top">' + icon(v, 'ico-xl') + '<span class="score-num" data-score>' + (s.percent == null ? '--' : s.percent + '%') + '</span></div>' +
      '<div class="score-label">' + esc(label) + '</div>' +
      '<div class="bar" aria-hidden="true"><span style="width:' + (s.percent || 0) + '%"></span></div>' +
      '<div class="score-count">' + s.sahi.toLocaleString('en-IN') + ' Sahi · ' + s.nahi.toLocaleString('en-IN') + ' Nahi · ' + s.total.toLocaleString('en-IN') + ' ' + noun + '</div>' +
      '</div>';
  }

  function reviewItem(who, sub, verdict, text, demo) {
    return '<li class="review">' + icon(verdict, 'ico-md') +
      '<div><p class="review-who"><strong>' + esc(who) + '</strong>' + (sub ? ' <span class="muted">· ' + esc(sub) + '</span>' : '') +
      ' <span class="vtag vtag-' + verdict + '">' + (verdict === 'sahi' ? 'Sahi' : 'Nahi') + '</span>' +
      (demo ? ' <span class="demo-tag">demo</span>' : '') + '</p>' +
      (text ? '<p class="review-text">' + esc(text) + '</p>' : '') + '</div></li>';
  }

  function rateForm(t, me, mine) {
    if (!me) {
      return '<div class="rate-cta"><p>Log in to rate <strong>' + esc(t.title) + '</strong> Sahi or Nahi and add a short review.</p>' +
        '<a class="btn btn-primary" href="#/login?next=' + encodeURIComponent('/title/' + t.id) + '">Log in</a> ' +
        '<a class="btn" href="#/signup?next=' + encodeURIComponent('/title/' + t.id) + '">Sign up</a></div>';
    }
    var v = mine ? mine.verdict : '';
    return '<form class="rate-form" data-rate novalidate>' +
      (mine ? '<p class="muted">You rated this <strong class="t-' + v + '">' + (v === 'sahi' ? 'Sahi' : 'Nahi') + '</strong>. Change it below or delete it.</p>' : '<p class="muted">Rating as <strong>' + esc(me) + '</strong>. One rating per title.</p>') +
      '<fieldset class="verdict"><legend>Is it Sahi or Nahi?</legend>' +
        '<input type="radio" id="v-sahi" name="verdict" value="sahi"' + (v === 'sahi' ? ' checked' : '') + ' required>' +
        '<label for="v-sahi" class="vbtn vbtn-sahi">' + icon('sahi', 'ico-md') + ' Sahi</label>' +
        '<input type="radio" id="v-nahi" name="verdict" value="nahi"' + (v === 'nahi' ? ' checked' : '') + '>' +
        '<label for="v-nahi" class="vbtn vbtn-nahi">' + icon('nahi', 'ico-md') + ' Nahi</label>' +
      '</fieldset>' +
      '<label for="r-text">Short review <span class="muted">(optional, up to ' + S.MAX_REVIEW + ' characters)</span></label>' +
      '<textarea id="r-text" name="text" rows="3" maxlength="' + S.MAX_REVIEW + '" placeholder="What worked, what didn’t?">' + esc(mine ? mine.text : '') + '</textarea>' +
      '<div class="rate-actions"><span class="counter" aria-live="polite"><span data-count>' + (mine ? mine.text.length : 0) + '</span>/' + S.MAX_REVIEW + '</span>' +
      (mine ? '<button type="button" class="btn btn-ghost" data-delete>Delete my rating</button>' : '') +
      '<button type="submit" class="btn btn-primary">' + (mine ? 'Update rating' : 'Submit rating') + '</button></div>' +
      '<p class="form-msg" role="alert" data-msg></p>' +
      '</form>';
  }

  function bindRate(t) {
    var form = app.querySelector('[data-rate]');
    if (!form) return;
    var ta = form.querySelector('textarea');
    var count = form.querySelector('[data-count]');
    ta.addEventListener('input', function () { count.textContent = ta.value.length; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = form.querySelector('input[name=verdict]:checked');
      if (!v) { form.querySelector('[data-msg]').textContent = 'Pick Sahi or Nahi first.'; return; }
      try {
        S.saveRating(t.id, v.value, ta.value);
        toast('Rating saved. Audience score updated.');
        rerender('#rate-h');
      } catch (err) { form.querySelector('[data-msg]').textContent = err.message; }
    });
    var del = form.querySelector('[data-delete]');
    if (del) del.addEventListener('click', function () {
      if (!window.confirm('Delete your rating for ' + t.title + '?')) return;
      S.deleteRating(t.id);
      toast('Rating deleted.');
      rerender('#rate-h');
    });
  }

  function rerender(focusSel) {
    var y = window.scrollY;
    route(true);
    window.scrollTo(0, y);
    var el = focusSel && app.querySelector(focusSel);
    if (el) { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
  }

  function viewAuth(mode, params) {
    var next = params.get('next') || '/';
    if (!/^\/[\w\-\/]*$/.test(next)) next = '/';
    var signup = mode === 'signup';
    setTitle(signup ? 'Sign up' : 'Log in');
    var me = S.currentUser();
    app.innerHTML =
      '<section class="auth">' +
        '<h1>' + (signup ? 'Create a demo account' : 'Log in') + '</h1>' +
        (me ? '<p class="muted">You are logged in as <strong>' + esc(me) + '</strong>.</p>' : '') +
        '<p class="muted">Demo only: accounts are stored in <em>this browser</em> (localStorage). Passwords are salted and hashed with SHA-256, never stored in plain text. Do not reuse a real password.</p>' +
        (S.persistent() ? '' : '<p class="warn" role="note">Storage is blocked in this browser, so your account and ratings will be lost when you leave the page.</p>') +
        '<form data-auth novalidate>' +
          '<label for="a-user">Username</label>' +
          '<input id="a-user" name="username" autocomplete="username" required minlength="3" maxlength="20" pattern="[a-z0-9_]{3,20}" ' + (signup ? 'aria-describedby="a-user-hint"' : '') + '>' +
          (signup ? '<p class="fine" id="a-user-hint">3–20 characters: lowercase letters, numbers, underscore.</p>' : '') +
          '<label for="a-pass">Password</label>' +
          '<input id="a-pass" name="password" type="password" autocomplete="' + (signup ? 'new-password' : 'current-password') + '" required minlength="6">' +
          '<p class="form-msg" role="alert" data-msg></p>' +
          '<button class="btn btn-primary" type="submit">' + (signup ? 'Sign up' : 'Log in') + '</button>' +
        '</form>' +
        '<p>' + (signup ? 'Already have an account? <a href="#/login?next=' + encodeURIComponent(next) + '">Log in</a>' :
          'New here? <a href="#/signup?next=' + encodeURIComponent(next) + '">Create a demo account</a>') + '</p>' +
      '</section>';
    var form = app.querySelector('[data-auth]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('[data-msg]');
      var btn = form.querySelector('button');
      msg.textContent = '';
      btn.disabled = true;
      var fn = signup ? S.signUp : S.logIn;
      fn(form.username.value, form.password.value).then(function (u) {
        toast((signup ? 'Welcome, ' : 'Welcome back, ') + u + '!');
        renderHeader();
        location.hash = '#' + next;
      }).catch(function (err) {
        msg.textContent = err.message;
        btn.disabled = false;
      });
    });
  }

  function viewAbout() {
    setTitle('About');
    var q = DATA.titles.filter(S.isCertified).map(function (t) { return t.title; });
    app.innerHTML =
      '<section class="prose">' +
        '<h1>About SahiNahi</h1>' +
        '<p><strong>Sahi</strong> means “right”; <strong>Nahi</strong> means “no”. On SahiNahi every review is one of the two, and a title’s score is simply the percentage of reviews that say Sahi.</p>' +
        '<h2 id="certified">The Certified Sahi rule</h2>' +
        '<p class="rule-box">' + icon('cert', 'ico-lg') + '<span>A title is <strong>Certified Sahi</strong> when its <strong>critic Sahi% is ' + RULE.minPercent + '% or higher</strong> and it has <strong>at least ' + RULE.minReviews + ' critic reviews</strong>. Audience ratings do not affect the badge.</span></p>' +
        '<p>Currently certified (' + q.length + ' of ' + DATA.titles.length + '): ' + q.map(esc).join(', ') + '.</p>' +
        '<h2>How scores are computed</h2>' +
        '<ul><li><strong>Critic Sahi%</strong> = Sahi critic reviews ÷ all critic reviews, rounded to the nearest whole number.</li>' +
        '<li><strong>Audience Sahi%</strong> = (seeded demo Sahi ratings + Sahi ratings from accounts in this browser) ÷ all of those ratings.</li>' +
        '<li>A score of 60% or more is shown with the Sahi mark; below 60% with the Nahi mark.</li></ul>' +
        '<h2>About the data</h2>' +
        '<ul><li>Titles and their facts (language, release date, director or creator, cast, platform) are real.</li>' +
        '<li><strong>Critic reviews are illustrative demo data.</strong> Critic names and outlets are fictional and no real reviews are quoted.</li>' +
        '<li>Seeded audience ratings are demo data too, so audience scores aren’t empty on a fresh visit.</li>' +
        '<li>“Trending” and “New Releases” are curated flags, not live data.</li>' +
        '<li>Poster art is generated by the site; no studio posters are used.</li>' +
        '<li>Accounts and ratings live only in your browser’s localStorage. Nothing is sent to a server.</li></ul>' +
      '</section>';
  }

  function viewNotFound() {
    setTitle('Not found');
    app.innerHTML = '<section class="empty"><h1>Nahi mila</h1><p>We couldn’t find that page.</p><a class="btn btn-primary" href="#/">Go home</a></section>';
  }

  /* ---------- chrome ---------- */

  function renderHeader() {
    var me = S.currentUser();
    var slot = document.getElementById('account');
    slot.innerHTML = me
      ? '<span class="who" title="Logged in">' + '<span class="avatar" aria-hidden="true">' + esc(me.slice(0, 2).toUpperCase()) + '</span><span class="who-name">' + esc(me) + '</span></span>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-logout>Log out</button>'
      : '<a class="btn btn-ghost btn-sm" href="#/login">Log in</a><a class="btn btn-primary btn-sm" href="#/signup">Sign up</a>';
    var lo = slot.querySelector('[data-logout]');
    if (lo) lo.addEventListener('click', function () {
      S.logOut();
      toast('Logged out.');
      renderHeader();
      route(true);
    });
  }

  var toastTimer;
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  function route(keepScroll) {
    var r = parseHash();
    var parts = r.path.split('/').filter(Boolean);
    var headerQ = document.getElementById('q');
    if (headerQ && document.activeElement !== headerQ) headerQ.value = parts[0] === 'browse' ? (r.params.get('q') || '') : '';
    document.querySelectorAll('.nav a').forEach(function (a) {
      var target = a.getAttribute('href').replace(/^#\/?/, '').split('?')[0];
      var on = (parts[0] || '') === target;
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (!parts.length) viewHome();
    else if (parts[0] === 'browse') viewBrowse(r.params);
    else if (parts[0] === 'title' && parts[1]) viewTitle(decodeURIComponent(parts[1]));
    else if (parts[0] === 'login') viewAuth('login', r.params);
    else if (parts[0] === 'signup') viewAuth('signup', r.params);
    else if (parts[0] === 'about') viewAbout();
    else viewNotFound();
    if (!keepScroll) { window.scrollTo(0, 0); focusMain(); }
  }

  /* ---------- global events ---------- */

  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f.matches('[data-search]')) {
      e.preventDefault();
      var q = f.querySelector('input[name=q]').value.trim();
      location.hash = browseHref({ q: q });
    } else if (f.matches('[data-filters]')) {
      e.preventDefault();
    }
  });

  function applyFilters(f, focusName) {
    var p = {
      q: f.q.value.trim(), lang: f.lang.value, genre: f.genre.value,
      type: f.type.value, sort: f.sort.value === 'critic' ? '' : f.sort.value,
      certified: f.certified.checked ? '1' : ''
    };
    history.replaceState(null, '', browseHref(p));
    var pos = f.q.selectionStart;
    viewBrowse(parseHash().params);
    var el = app.querySelector('[name="' + focusName + '"]');
    if (el) {
      el.focus({ preventScroll: true });
      if (focusName === 'q' && pos != null) { try { el.setSelectionRange(pos, pos); } catch (err) { /* noop */ } }
    }
  }

  document.addEventListener('change', function (e) {
    var f = e.target.form;
    if (f && f.matches('[data-filters]') && e.target.name !== 'q') applyFilters(f, e.target.name);
  });

  var qTimer;
  document.addEventListener('input', function (e) {
    var f = e.target.form;
    if (f && f.matches('[data-filters]') && e.target.name === 'q') {
      clearTimeout(qTimer);
      qTimer = setTimeout(function () { applyFilters(f, 'q'); }, 180);
    }
  });

  document.getElementById('theme-toggle').addEventListener('click', function () {
    var root = document.documentElement;
    var dark = root.getAttribute('data-theme') === 'dark' ||
      (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var next = dark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    S.setPref('theme', next);
    this.setAttribute('aria-pressed', String(next === 'dark'));
  });

  (function initTheme() {
    var t = S.getPref('theme', null);
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    var dark = t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.getElementById('theme-toggle').setAttribute('aria-pressed', String(dark));
  })();

  // Skip link: move focus without touching the hash (the hash is our router).
  document.querySelector('.skip').addEventListener('click', function (e) {
    e.preventDefault();
    app.focus();
    focusMain();
  });

  window.addEventListener('hashchange', function () { route(false); });
  window.addEventListener('storage', function () { renderHeader(); route(true); });
  renderHeader();
  route(true);
})();
