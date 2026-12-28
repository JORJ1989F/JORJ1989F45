/* Rumble: vibration for controllers and phones that follows what happens in the game. Produced by Jack Orville Rose Jr.
   <script src="../shared/rumble.js" data-power="1" data-map='{"coin":"tick"}'></script>   after gamekit.js, before the game's own scripts.

   How a game uses it, one line where the game makes its sounds or shakes its camera:
     Rumble.sfx('crash')          an event by name. The names below say how it feels; data-map changes that for one game.
     Rumble.hit(.8, .4, 160)      strong motor 0 to 1, weak motor 0 to 1, milliseconds
     Rumble.shake(k)              a camera shake of strength 0 to 1
     Rumble.phone(k, ms)          the phone only: for games that already drive the controller themselves
   data-power    how strong this game is overall (1)
   data-map      "event name": "feel name", or "" for nothing
   data-bridge   "1": the game only knows navigator.vibrate, so a controller gets the same pulses
   data-listen   "1": the game cannot be hooked, so heavy low thumps in its own sound are felt instead

   It goes to whatever was touched last: the controller, or the phone. Mouse and keyboard players feel nothing.
   The Vibration setting in the pause menu (GameKit) turns it down or off. iPhones do not let web pages vibrate. */
(function (g) {
  'use strict';
  if (g.Rumble) return;
  const D = (document.currentScript && document.currentScript.dataset) || {}, POWER = +D.power || 1; let MAP = {}; try { MAP = JSON.parse(D.map || '{}'); } catch (e) { console.warn('Rumble map:', e); }
  // feel: strong, weak, milliseconds, how much it matters
  const FEEL = { tick: [0, .28, 28, 1], tap: [.12, .38, 40, 2], bump: [.38, .4, 75, 3], gun: [.42, .55, 75, 3], dig: [.4, .3, 65, 3], bad: [.4, .15, 170, 4], hurt: [.7, .5, 150, 5], heavy: [.95, .6, 240, 6], boom: [1, .9, 380, 7], good: [.35, .5, 0, 4] };
  const NAMES = [
    [/^(step|foot|ui|menu|click|tick|tock|hover|move|select|sel|talk|speak|type|page|open|close|music|title|wind|air|ambien|idle|back|ok|say|voice|v_|hm_|loop|room|amb|bird|purr|meow|moan|chirp|caw|crow$)/i, null],
    [/boom|explo|blast|bomb|nuke|boss_?(die|dead|down)|thunder|quake|collapse|geyser|barrel/i, 'boom'],
    [/crash|slam|stomp|smash|^ko$|death|^dead|^die|^b?die|caught|wreck|crumble|roar|shatter|wave$|fall$/i, 'heavy'],
    [/hurt|ouch|^b?hit|damage|bonk|clash|punch|kick|whack|bite|shock|thud|pound|kill|splat|squish|bosshit|thump|clang|clank/i, 'hurt'],
    [/shoot|shot|gun|cannon|fire|rocket|laser|bolt|beam|missile|zap|plasma|warp|flare|flame/i, 'gun'],
    [/chop|dig|hoe|cut|build|break|crack|block|hammer|rivet|snap|stamp|crunch|mine|stone|wood|chest|door|lever|knock/i, 'dig'],
    [/land|bump|bounce|boing|drop|splash|spring|dash|launch|swing|slide|grind|skid|drift|reel|cast|hook|shield|parry|swap|gear/i, 'bump'],
    [/win|clear|level|goal|unlock|tada|fanfare|trophy|perfect|1up|oneup|victory|finish|solve|medal|great/i, 'good'],
    [/lose|lost|fail|wrong|^no$|nope|deny|error|gameover|over$|alarm|warn|alert|undo|debuff/i, 'bad'],
    [/jump|hop|whoosh|swish|throw|toss|pop|plop|spin|flip|pour|dodge/i, 'tap'],
    [/coin|gem|pick|collect|star|catch|heal|power|buy|cash|heart|lamp|gift|friend|place|plant|spark|chime|bell|good|buff/i, 'tick']
  ];
  const seen = {}, feel = n => { n = String(n); if (n in seen) return seen[n]; if (n in MAP) return seen[n] = MAP[n] || null; for (const [re, f] of NAMES) if (re.test(n)) return seen[n] = f; return seen[n] = null; };

  /* ---------- what is in the player's hands ---------- */
  const now = () => performance.now(); let other = 0, last = '';   // other: when something that is not a controller was last used
  const mark = t => () => { last = t; other = now(); };
  addEventListener('touchstart', mark('touch'), { capture: true, passive: true });
  addEventListener('pointerdown', e => { last = e.pointerType === 'touch' ? 'touch' : 'mouse'; other = now(); }, { capture: true, passive: true });
  addEventListener('keydown', e => { if (!e.__gk && e.isTrusted) { last = 'keys'; other = now(); } }, true);
  const pads = () => { try { return [...navigator.getGamepads()].filter(p => p && p.connected && (p.vibrationActuator || (p.hapticActuators && p.hapticActuators.length))); } catch (e) { return []; } };
  let P0 = null; const live = () => pads().filter(p => { if (p.timestamp > other || p.buttons.some(b => b.pressed)) { if (last !== 'pad') last = 'pad'; return true; } return false; });
  const off = () => { if (document.hidden) return true; try { if (g.GameKit) return g.GameKit.open || g.GameKit.settings.buzz === 0; if (P0 === null) P0 = JSON.parse(localStorage.getItem('gamekit:all') || '{}').buzz === 0; return P0; } catch (e) { return false; } };

  /* ---------- the motors ---------- */
  const vib = navigator.vibrate ? navigator.vibrate.bind(navigator) : null; let until = 0, rank = 0;
  const cl = v => Math.max(0, Math.min(1, +v || 0));
  function drive(list, s, w, ms) { for (const p of list) try { const a = p.vibrationActuator, h = p.hapticActuators && p.hapticActuators[0]; if (a && a.playEffect) { const q = a.playEffect('dual-rumble', { startDelay: 0, duration: ms, strongMagnitude: cl(s), weakMagnitude: cl(w) }); if (q && q.catch) q.catch(() => { }); } else if (a && a.pulse) a.pulse(cl(Math.max(s, w)), ms); else if (h && h.pulse) h.pulse(cl(Math.max(s, w)), ms); } catch (e) { /* no motors */ } }
  // a phone has one strength, so a soft event is a short one
  function buzz(k, ms) { if (vib && last === 'touch') try { vib(Math.round(Math.max(8, Math.min(220, ms * (.3 + .6 * cl(k)))))); } catch (e) { /* not allowed */ } }
  function hit(s, w, ms, r) {
    s = cl(s * POWER); w = cl((w == null ? s * .6 : w) * POWER); ms = Math.max(15, Math.min(1000, ms || 100)); r = r || 1 + 6 * Math.max(s, w);
    const t = now(); if (t < until && r <= rank || off()) return;   // a small event never cuts a big one short
    const L = live(); if (!L.length && last !== 'touch') return;
    until = t + ms * .7; rank = r; L.length ? drive(L, s, w, ms) : buzz(Math.max(s, w * .7), ms);
  }
  const R = g.Rumble = {
    version: '1.0', count: 0, hit, get last() { return last; }, feel,
    sfx(n) { const f = feel(n); if (!f) return; const F = FEEL[f]; if (!F) return; R.count++; if (f !== 'good') return hit(F[0], F[1], F[2], F[3]); hit(.2, .5, 60, 4); setTimeout(() => hit(.55, .6, 130, 4.5), 130); },
    shake(k) { k = cl(k); if (k < .06) return; R.count++; hit(.25 + k * .75, .15 + k * .6, 70 + k * 230); },
    phone(k, ms) { if (last !== 'touch' || off()) return; const t = now(), r = 1 + 6 * cl(k); if (t < until && r <= rank) return; until = t + Math.min(220, ms || 100) * .7; rank = r; R.count++; buzz(cl(k * POWER), ms || 100); },
    wrap(o) { for (const k of Object.keys(o)) { const f = o[k]; if (typeof f === 'function') o[k] = function () { R.sfx(k); return f.apply(this, arguments); }; } return o; }
  };

  /* ---------- games that only know phones: the controller gets the same pulses ---------- */
  if (D.bridge) { const sum = p => [].concat(p).reduce((a, v, i) => a + (i % 2 ? 0 : +v || 0), 0); try { navigator.vibrate = p => { const ms = sum(p); if (ms > 0 && !off()) { const L = live(); if (L.length) { drive(L, cl(.1 + ms / 160) * POWER, cl(.25 + ms / 200) * POWER, Math.max(30, Math.min(400, ms * 1.6))); return true; } } return vib ? vib(p) : true; }; } catch (e) { /* locked */ } }

  /* ---------- games that cannot be hooked: feel the heavy thumps in their sound ---------- */
  if (D.listen && g.AudioNode) { const c0 = AudioNode.prototype.connect, taps = new Map(), tapOf = c => { let t = taps.get(c); if (!t) { const a = c.createAnalyser(); a.fftSize = 512; a.smoothingTimeConstant = 0; t = { a, d: new Uint8Array(a.frequencyBinCount), low: 0, all: 0 }; taps.set(c, t); } return t; };
    AudioNode.prototype.connect = function (to) { if (g.AudioDestinationNode && to instanceof AudioDestinationNode && this.context instanceof AudioContext) try { c0.call(this, tapOf(this.context).a); } catch (e) { /* leave the sound alone */ } return c0.apply(this, arguments); };
    setInterval(() => { if (off() || !last && !pads().length) return; for (const [c, t] of taps) { if (c.state !== 'running') continue; t.a.getByteFrequencyData(t.d); const lo = (t.d[1] + t.d[2]) / 510; let a = 0; for (let i = 1; i < 80; i++) a += t.d[i]; a /= 79 * 255; const jl = lo - t.low, ja = a - t.all; if (jl > .22 && ja > .1) { R.count++; hit(.3 + jl, .2 + ja * 1.4, 60 + jl * 220); } t.low += (lo - t.low) * .12; t.all += (a - t.all) * .12; } }, 35); }
})(window);
