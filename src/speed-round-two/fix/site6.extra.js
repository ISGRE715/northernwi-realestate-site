// Main site script: take the side menu tab's endless animation out of the header copy the home page uses.
// On "/" the script swaps the page's header for its own stored copy of the standard header (STD_HDR, base64 text). That copy still
// carries the animation isgTabNudge that was taken out of the real headers on 12/25 (site-release/menu-tab-animation.md): the tab's
// width is fixed with !important, so nothing moves in Chrome's engine, but the phone runs the animation on every frame, and in
// Safari's engine the tab really pulsed. Only the animation declaration and its keyframes are removed; nothing else in the copy changes.
// The swap is computed from the file being patched (the in file given to patch-min.js), so it cannot drift from it.
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
const OPEN = 't.STD_HDR="';
const a = src.indexOf(OPEN);
if (a < 0 || src.indexOf(OPEN, a + 1) >= 0) throw new Error('site6: the stored header copy was not found exactly once');
const b = src.indexOf('"', a + OPEN.length);
const oldB64 = src.slice(a + OPEN.length, b);
if (!/^[A-Za-z0-9+/]+=*$/.test(oldB64)) throw new Error('site6: the stored header copy is not base64 text');
const oldText = Buffer.from(oldB64, 'base64').toString('utf8');
if (Buffer.from(oldText, 'utf8').toString('base64') !== oldB64) throw new Error('site6: the stored header copy does not read back the same');
const DECL = ' animation:isgTabNudge 7s ease-in-out 2s infinite;';
const KEYS = '@keyframes isgTabNudge { 0%,86%,100% { width:30px } 90% { width:42px } 94% { width:30px } 97% { width:38px } }';
const count = (s, f) => { let n = 0, i = -1; while ((i = s.indexOf(f, i + 1)) > -1) n++; return n; };
if (count(oldText, DECL) !== 1 || count(oldText, KEYS) !== 1) throw new Error('site6: animation text found ' + count(oldText, DECL) + ' and ' + count(oldText, KEYS) + ' times, wanted 1 and 1');
const newText = oldText.split(DECL).join('').split(KEYS).join('');
if (newText.indexOf('isgTabNudge') >= 0) throw new Error('site6: the animation name is still in the copy');
if (oldText.length - newText.length !== DECL.length + KEYS.length) throw new Error('site6: more than the two texts changed');
const newB64 = Buffer.from(newText, 'utf8').toString('base64');
module.exports = [{
  why: 'home page: the stored header copy loses the side menu tab animation (' + oldText.length + ' > ' + newText.length + ' chars of markup)',
  find: OPEN + oldB64 + '"',
  put: OPEN + newB64 + '"',
}];
