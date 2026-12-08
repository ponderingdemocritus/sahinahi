/*
 * Generated poster art. No copyrighted posters, no external images:
 * each poster is an inline SVG built from the title, year and language.
 */
(function () {
  'use strict';

  var PALETTES = {
    Hindi:     ['#ff9933', '#b3124a', '#2a0a1f'],
    Tamil:     ['#ff5a36', '#8c1027', '#1f0710'],
    Telugu:    ['#f7c331', '#a4161a', '#250808'],
    Malayalam: ['#3ecf8e', '#0b6e63', '#06231f'],
    Kannada:   ['#ffd23f', '#d1352b', '#2b0b07'],
    Bengali:   ['#f25f5c', '#3b2c85', '#120c2b'],
    Marathi:   ['#ff8c42', '#6a2c70', '#1d0b22']
  };

  var counter = 0;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function hash(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return h;
  }

  function wrap(text, max) {
    var words = text.split(/\s+/);
    var lines = [];
    var line = '';
    words.forEach(function (w) {
      if (!line) line = w;
      else if ((line + ' ' + w).length <= max) line += ' ' + w;
      else { lines.push(line); line = w; }
    });
    if (line) lines.push(line);
    return lines;
  }

  function motif(kind, light) {
    var s = '';
    var i;
    if (kind === 0) {
      // Sunburst rays from the bottom: a nod to old single-screen hoardings.
      for (i = 0; i < 18; i++) {
        var a = (Math.PI * i) / 17;
        var x = 100 + Math.cos(a) * 260;
        var y = 300 - Math.sin(a) * 260;
        if (i % 2 === 0) s += '<path d="M100 300 L' + x.toFixed(1) + ' ' + y.toFixed(1) + ' L' +
          (100 + Math.cos(a + 0.09) * 260).toFixed(1) + ' ' + (300 - Math.sin(a + 0.09) * 260).toFixed(1) +
          ' Z" fill="' + light + '" opacity="0.10"/>';
      }
    } else if (kind === 1) {
      // Concentric arches, like a temple gopuram / proscenium.
      for (i = 0; i < 6; i++) {
        var r = 40 + i * 22;
        s += '<path d="M' + (100 - r) + ' 300 A' + r + ' ' + r + ' 0 0 1 ' + (100 + r) +
          ' 300" fill="none" stroke="' + light + '" stroke-width="2" opacity="' + (0.28 - i * 0.04).toFixed(2) + '"/>';
      }
    } else {
      // Rangoli-ish dotted rings.
      for (i = 0; i < 3; i++) {
        var rr = 34 + i * 26;
        for (var k = 0; k < 12 + i * 6; k++) {
          var t = (Math.PI * 2 * k) / (12 + i * 6);
          s += '<circle cx="' + (150 + Math.cos(t) * rr).toFixed(1) + '" cy="' + (70 + Math.sin(t) * rr).toFixed(1) +
            '" r="' + (3 - i * 0.6).toFixed(1) + '" fill="' + light + '" opacity="0.22"/>';
        }
      }
    }
    return s;
  }

  function poster(t, opts) {
    opts = opts || {};
    var pal = PALETTES[t.language] || ['#ff9933', '#7a1f3d', '#1a0b14'];
    var id = 'pg' + (++counter);
    var h = hash(t.id);
    var lines = wrap(t.title.toUpperCase(), 12);
    if (lines.length > 4) lines = wrap(t.title.toUpperCase(), 16);
    var longest = lines.reduce(function (m, l) { return Math.max(m, l.length); }, 0);
    var size = Math.min(34, Math.floor(176 / Math.max(longest, 4) * 1.55));
    var lineH = size * 1.05;
    var startY = 200 - (lines.length - 1) * lineH;
    var text = lines.map(function (l, i) {
      return '<text x="16" y="' + (startY + i * lineH).toFixed(1) + '" font-size="' + size +
        '" class="pt">' + esc(l) + '</text>';
    }).join('');
    var tag = t.type === 'series' ? (t.platform || 'Series') : 'Film';

    return '<svg class="poster-svg" viewBox="0 0 200 300" role="img" aria-label="' +
      esc('Generated poster art for ' + t.title + ' (' + t.year + ')') +
      '" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="' + (h % 2 ? 1 : 0.3) + '" y2="1">' +
      '<stop offset="0" stop-color="' + pal[0] + '"/>' +
      '<stop offset="0.55" stop-color="' + pal[1] + '"/>' +
      '<stop offset="1" stop-color="' + pal[2] + '"/></linearGradient></defs>' +
      '<rect width="200" height="300" fill="url(#' + id + ')"/>' +
      motif(h % 3, '#fff6e0') +
      '<rect x="8" y="8" width="184" height="284" rx="4" fill="none" stroke="#fff6e0" stroke-opacity="0.35"/>' +
      '<text x="16" y="30" class="pl">' + esc(t.language.toUpperCase()) + ' · ' + esc(tag.toUpperCase()) + '</text>' +
      text +
      '<line x1="16" x2="70" y1="' + (startY + (lines.length - 1) * lineH + 16).toFixed(1) + '" y2="' +
      (startY + (lines.length - 1) * lineH + 16).toFixed(1) + '" stroke="#fff6e0" stroke-width="2"/>' +
      '<text x="16" y="278" class="py">' + t.year + '</text>' +
      '</svg>';
  }

  window.SahiPoster = { poster: poster, palettes: PALETTES };
})();
