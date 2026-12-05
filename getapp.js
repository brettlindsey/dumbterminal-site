// Dumb Terminal's site, part 11: the way to the App Store. Each visit shows one of four, never the same twice in a
// row: a command line to "install", ./get-the-app with a modem progress bar, a Return key, or a floppy disk. All four
// open the same App Store page (iPhone, iPad and Mac). Without JavaScript the command line shows.
(function () {
  'use strict';
  var DT = window.DT;
  var ways = Array.prototype.slice.call(document.querySelectorAll('[data-getapp]'));
  if (!DT || !ways.length) return;

  var names = ways.map(function (el) { return el.getAttribute('data-getapp'); });
  // `?getapp=disk` shows one on purpose (scripts/site-check.mjs walks through all four this way).
  var asked = new URLSearchParams(location.search).get('getapp');
  var last = DT.session('dt-getapp');
  var pool = names.filter(function (n) { return n !== last; });
  var pick = names.indexOf(asked) >= 0 ? asked : pool[Math.floor(Math.random() * pool.length)];
  DT.session('dt-getapp', pick);
  ways.forEach(function (el) { el.hidden = el.getAttribute('data-getapp') !== pick; });
})();
