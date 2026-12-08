/*
 * Browser-only storage, demo accounts and ratings.
 * Everything lives in this visitor's localStorage. If storage is blocked,
 * we fall back to an in-memory map so the site still renders.
 */
(function () {
  'use strict';

  var PREFIX = 'sahinahi:';
  var memory = {};
  var persistent = true;

  function read(key, fallback) {
    var raw = null;
    try {
      raw = window.localStorage.getItem(PREFIX + key);
    } catch (e) {
      persistent = false;
      raw = Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : null;
    }
    if (raw == null) return fallback;
    try { return JSON.parse(raw); } catch (e) { return fallback; }
  }

  function write(key, value) {
    var raw = JSON.stringify(value);
    memory[key] = raw;
    try {
      window.localStorage.setItem(PREFIX + key, raw);
    } catch (e) {
      persistent = false;
    }
  }

  function remove(key) {
    delete memory[key];
    try { window.localStorage.removeItem(PREFIX + key); } catch (e) { persistent = false; }
  }

  // Probe once so the UI can warn when storage is unavailable.
  try {
    var probe = PREFIX + 'probe';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
  } catch (e) {
    persistent = false;
  }

  /* ---------- crypto helpers ---------- */

  function toHex(buf) {
    var bytes = new Uint8Array(buf);
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += bytes[i].toString(16).padStart(2, '0');
    return s;
  }

  function randomSalt() {
    var a = new Uint8Array(16);
    window.crypto.getRandomValues(a);
    return toHex(a.buffer);
  }

  function sha256(text) {
    if (!window.crypto || !window.crypto.subtle) {
      return Promise.reject(new Error('Secure hashing needs HTTPS or localhost.'));
    }
    return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(toHex);
  }

  function hashPassword(salt, password) {
    return sha256(salt + ':' + password);
  }

  /* ---------- accounts ---------- */

  var USERNAME_RE = /^[a-z0-9_]{3,20}$/;

  function users() { return read('users', {}); }

  function signUp(username, password) {
    username = String(username || '').trim().toLowerCase();
    if (!USERNAME_RE.test(username)) {
      return Promise.reject(new Error('Username must be 3–20 characters: lowercase letters, numbers or _.'));
    }
    if (/^demo_viewer_/.test(username)) {
      return Promise.reject(new Error('That username is reserved for demo data.'));
    }
    if (String(password || '').length < 6) {
      return Promise.reject(new Error('Password must be at least 6 characters.'));
    }
    var all = users();
    if (all[username]) return Promise.reject(new Error('That username is taken in this browser.'));
    var salt = randomSalt();
    return hashPassword(salt, password).then(function (hash) {
      all = users();
      all[username] = { username: username, salt: salt, hash: hash, createdAt: Date.now() };
      write('users', all);
      write('session', { username: username });
      return username;
    });
  }

  function logIn(username, password) {
    username = String(username || '').trim().toLowerCase();
    var u = users()[username];
    if (!u) return Promise.reject(new Error('Wrong username or password.'));
    return hashPassword(u.salt, String(password || '')).then(function (hash) {
      if (hash !== u.hash) throw new Error('Wrong username or password.');
      write('session', { username: username });
      return username;
    });
  }

  function logOut() { remove('session'); }

  function currentUser() {
    var s = read('session', null);
    if (!s || !s.username) return null;
    return users()[s.username] ? s.username : null;
  }

  /* ---------- ratings ---------- */

  var MAX_REVIEW = 280;

  function allRatings() { return read('ratings', []); }

  function ratingsFor(titleId) {
    return allRatings().filter(function (r) { return r.titleId === titleId; });
  }

  function myRating(titleId) {
    var me = currentUser();
    if (!me) return null;
    return allRatings().find(function (r) { return r.titleId === titleId && r.username === me; }) || null;
  }

  function saveRating(titleId, verdict, text) {
    var me = currentUser();
    if (!me) throw new Error('Log in to rate.');
    if (verdict !== 'sahi' && verdict !== 'nahi') throw new Error('Pick Sahi or Nahi.');
    text = String(text || '').trim().slice(0, MAX_REVIEW);
    var list = allRatings();
    var now = Date.now();
    var existing = list.find(function (r) { return r.titleId === titleId && r.username === me; });
    if (existing) {
      existing.verdict = verdict;
      existing.text = text;
      existing.updatedAt = now;
    } else {
      list.push({ titleId: titleId, username: me, verdict: verdict, text: text, createdAt: now, updatedAt: now });
    }
    write('ratings', list);
  }

  function deleteRating(titleId) {
    var me = currentUser();
    if (!me) return;
    write('ratings', allRatings().filter(function (r) { return !(r.titleId === titleId && r.username === me); }));
  }

  /* ---------- scores ---------- */

  var RULE = window.SAHINAHI_DATA.certifiedRule;

  function pct(sahi, total) { return total ? Math.round((sahi / total) * 100) : null; }

  function criticScore(t) {
    var total = t.critic.sahi + t.critic.nahi;
    return { sahi: t.critic.sahi, nahi: t.critic.nahi, total: total, percent: pct(t.critic.sahi, total) };
  }

  function audienceScore(t) {
    var user = ratingsFor(t.id);
    var userSahi = user.filter(function (r) { return r.verdict === 'sahi'; }).length;
    var sahi = t.audience.sahi + userSahi;
    var nahi = t.audience.nahi + (user.length - userSahi);
    var total = sahi + nahi;
    return { sahi: sahi, nahi: nahi, total: total, percent: pct(sahi, total), userCount: user.length };
  }

  /* Certified Sahi: critic Sahi% >= 75 AND at least 5 critic reviews.
     Uses the exact ratio (not the rounded %) so 74.6% never sneaks in. */
  function isCertified(t) {
    var total = t.critic.sahi + t.critic.nahi;
    return total >= RULE.minReviews && t.critic.sahi * 100 >= RULE.minPercent * total;
  }

  window.SahiStore = {
    persistent: function () { return persistent; },
    signUp: signUp, logIn: logIn, logOut: logOut, currentUser: currentUser,
    ratingsFor: ratingsFor, myRating: myRating, saveRating: saveRating, deleteRating: deleteRating,
    criticScore: criticScore, audienceScore: audienceScore, isCertified: isCertified,
    MAX_REVIEW: MAX_REVIEW,
    getPref: function (k, d) { return read('pref:' + k, d); },
    setPref: function (k, v) { write('pref:' + k, v); }
  };
})();
