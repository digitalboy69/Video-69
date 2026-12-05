/* V69 characters: animated Indian boy and girl, one SVG each. Load AFTER stage.js.
   var boy = V69.boy({skin:'#d9a06c', top:['#ffa94d','#e8590c']}); st.place(boy, {x:600});
   boy.pose('stand|hello|wave|point|cheer')  boy.mood('neutral|happy|sad|angry|surprised')  boy.look(-1..1, -1..1)
   await boy.say('text', {cps:13})  await boy.enter('left'|'right')  await boy.exit('left'|'right')  await boy.hop() */
window.V69 = window.V69 || {};
(function (V) {
  var uid = 0, all = [], last = 0;
  var LOOK = {
    boy: { skin: '#d9a06c', shade: '#b97b4d', hair: '#1a1416', top: ['#ffa94d', '#e8590c'], trim: '#ffd86b', pants: '#f5efe3', shoe: '#6b3a1e', lip: '#a8433f', brow: 13 },
    girl: { skin: '#dba572', shade: '#bc8053', hair: '#1a1416', top: ['#f0539b', '#a3185f'], trim: '#ffd86b', pants: '#f5e6c8', shoe: '#7a2a52', lip: '#c2185b', brow: 8, dupatta: '#16b8a6' }
  };
  /* arm angles in degrees (L = screen-left arm, R = screen-right arm) */
  var POSES = { stand: { L: 5, R: -5 }, hello: { L: -53, R: 53 }, wave: { L: 5, R: -130 }, point: { L: 5, R: -100 }, cheer: { L: 125, R: -125 } };
  var MOODS = {
    neutral: { s: 0.25, bw: 0, bt: 0, wide: 1 }, happy: { s: 0.9, bw: -4, bt: -3, wide: 1 },
    sad: { s: -0.8, bw: 2, bt: -14, wide: 0.95 }, angry: { s: -0.35, bw: 6, bt: 12, wide: 0.9 },
    surprised: { s: 0.1, bw: -18, bt: -4, wide: 1.14, open: 0.55 }
  };
  function eye(x, g, c) {
    var side = x < 200 ? -1 : 1;
    return '<g class="eye" style="transform-origin:' + x + 'px 214px"><ellipse cx="' + x + '" cy="214" rx="25" ry="28" fill="#fff"/>' +
      '<g class="iris"><circle cx="' + x + '" cy="216" r="17" fill="#4a2a18"/><circle cx="' + x + '" cy="216" r="9" fill="#0b0607"/>' +
      '<circle cx="' + (x - 6) + '" cy="208" r="6" fill="#fff"/><circle cx="' + (x + 6) + '" cy="224" r="3" fill="#fff" opacity=".85"/></g>' +
      '<path d="M' + (x - 28) + ' 206 Q' + x + ' 176 ' + (x + 28) + ' 206" fill="none" stroke="' + c.hair + '" stroke-width="' + (g ? 8 : 7) + '" stroke-linecap="round"/>' +
      (g ? '<path d="M' + (x + 28 * side) + ' 206 l' + (9 * side) + ' -8" stroke="' + c.hair + '" stroke-width="5" stroke-linecap="round"/>' : '') + '</g>';
  }
  function brow(x, c) {
    return '<g class="brow" style="transform-origin:' + x + 'px 168px"><path d="M' + (x - 27) + ' 170 Q' + x + ' 150 ' + (x + 27) + ' 168" fill="none" stroke="' + c.hair + '" stroke-width="' + c.brow + '" stroke-linecap="round"/></g>';
  }
  function arm(side, c, g) {
    var x = side < 0 ? 125 : 275, ex = side < 0 ? 100 : 300;
    return '<g class="arm" style="transform-origin:' + x + 'px 366px"><line x1="' + x + '" y1="366" x2="' + ex + '" y2="478" stroke="' + c.top[0] + '" stroke-width="38" stroke-linecap="round"/>' +
      '<circle cx="' + ex + '" cy="488" r="19" fill="' + c.skin + '"/>' +
      (g ? '<path d="M' + (ex - 16) + ' 464 Q' + ex + ' 474 ' + (ex + 16) + ' 464" stroke="' + c.trim + '" stroke-width="5" fill="none" stroke-linecap="round"/>' : '<path d="M' + (ex - 17) + ' 466 L' + (ex + 17) + ' 466" stroke="' + c.trim + '" stroke-width="5" stroke-linecap="round"/>') + '</g>';
  }
  function svg(kind, c, id) {
    var g = kind === 'girl', S = 'url(#' + id + 's)', Hh = 'url(#' + id + 'h)', T = 'url(#' + id + 't)', o = '', i, x;
    o += '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 640" style="overflow:visible"><defs>' +
      '<linearGradient id="' + id + 't" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.top[0] + '"/><stop offset="1" stop-color="' + c.top[1] + '"/></linearGradient>' +
      '<radialGradient id="' + id + 's" cx=".42" cy=".38" r=".8"><stop offset="0" stop-color="' + c.skin + '"/><stop offset="1" stop-color="' + c.shade + '"/></radialGradient>' +
      '<linearGradient id="' + id + 'h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b3b42"/><stop offset=".45" stop-color="' + c.hair + '"/></linearGradient></defs>';
    o += '<ellipse cx="200" cy="622" rx="120" ry="15" fill="#000" opacity=".28"/><g class="bob">';
    if (g) o += '<path d="M92 200 C66 70 134 58 200 58 C266 58 334 70 308 200 L342 450 C300 505 100 505 58 450 Z" fill="' + Hh + '"/>';
    o += '<rect x="148" y="548" width="42" height="68" rx="18" fill="' + c.pants + '"/><rect x="210" y="548" width="42" height="68" rx="18" fill="' + c.pants + '"/>' +
      '<ellipse cx="166" cy="614" rx="31" ry="13" fill="' + c.shoe + '"/><ellipse cx="234" cy="614" rx="31" ry="13" fill="' + c.shoe + '"/>' +
      '<rect x="180" y="288" width="40" height="76" rx="18" fill="' + c.shade + '"/>';
    if (g) {
      o += '<path d="M126 352 Q200 330 274 352 L320 572 Q200 600 80 572 Z" fill="' + T + '"/>' +
        '<path d="M118 352 Q210 430 304 548 L336 524 Q244 404 160 338 Z" fill="' + c.dupatta + '" stroke="' + c.trim + '" stroke-width="4"/>' +
        '<path d="M164 344 Q200 398 236 344" fill="none" stroke="' + c.trim + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M80 572 Q200 600 320 572" fill="none" stroke="' + c.trim + '" stroke-width="8" stroke-linecap="round"/>';
    } else {
      o += '<path d="M122 352 Q200 330 278 352 L296 566 Q200 590 104 566 Z" fill="' + T + '"/>' +
        '<path d="M166 340 L200 396 L234 340 M200 396 L200 570" fill="none" stroke="' + c.trim + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="200" cy="432" r="5" fill="' + c.trim + '"/><circle cx="200" cy="474" r="5" fill="' + c.trim + '"/><circle cx="200" cy="516" r="5" fill="' + c.trim + '"/>' +
        '<path d="M104 566 Q200 590 296 566" fill="none" stroke="' + c.trim + '" stroke-width="8" stroke-linecap="round"/>';
    }
    o += '<g class="head" style="transform-origin:200px 312px">' +
      '<ellipse cx="103" cy="224" rx="16" ry="24" fill="' + S + '"/><ellipse cx="297" cy="224" rx="16" ry="24" fill="' + S + '"/>';
    if (g) for (i = 0; i < 2; i++) { x = i ? 300 : 100; o += '<circle cx="' + x + '" cy="262" r="5" fill="' + c.trim + '"/><path d="M' + (x - 6) + ' 266 Q' + x + ' 292 ' + (x + 6) + ' 266Z" fill="' + c.trim + '"/>'; }
    o += '<ellipse cx="200" cy="206" rx="98" ry="104" fill="' + S + '"/>' +
      '<ellipse class="cheek" cx="124" cy="254" rx="21" ry="12" fill="#ff5a6e" opacity=".3"/><ellipse class="cheek" cx="276" cy="254" rx="21" ry="12" fill="#ff5a6e" opacity=".3"/>';
    if (g) o += '<path d="M96 206 C82 92 138 64 200 64 C262 64 318 92 304 206 C294 162 262 126 200 120 C138 126 106 162 96 206 Z" fill="' + Hh + '"/>';
    else o += '<path d="M98 196 C88 96 150 70 205 72 C270 70 318 104 302 196 C292 160 276 140 246 132 C224 150 170 150 150 128 C124 146 104 166 98 196 Z" fill="' + Hh + '"/>' +
      '<path d="M150 94 C160 38 235 36 262 90 C225 70 185 70 150 94Z" fill="' + Hh + '"/>';
    o += '<path d="M140 92 Q200 70 262 94" stroke="#fff" stroke-opacity=".18" stroke-width="10" fill="none" stroke-linecap="round"/>' +
      brow(158, c) + brow(242, c) + eye(158, g, c) + eye(242, g, c) +
      '<path d="M195 240 Q200 252 208 242" fill="none" stroke="' + c.shade + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path class="mouth" fill="#7b1e2e" stroke="' + c.lip + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';
    if (g) o += '<circle cx="200" cy="146" r="6" fill="#e11d48"/><circle cx="256" cy="112" r="10" fill="#fb8500"/><circle cx="272" cy="124" r="10" fill="#fb8500"/><circle cx="246" cy="128" r="10" fill="#fb8500"/><circle cx="262" cy="118" r="8" fill="#ffd166"/>';
    o += '</g>' + arm(-1, c, g) + arm(1, c, g) + '</g></svg>';
    return o;
  }
  function mouthD(open, s) {
    var w = 25 + open * 6, y = 280 - s * 7, t = y + s * 18, b = t + open * 70;
    return 'M' + (200 - w) + ' ' + y + ' Q200 ' + t + ' ' + (200 + w) + ' ' + y + ' Q200 ' + b + ' ' + (200 - w) + ' ' + y + 'Z';
  }
  /* mouth openness per character (vowels wide; other scripts, e.g. Hindi, are hashed so the mouth still moves) */
  function vis(ch) {
    var v = { a: 0.95, e: 0.6, i: 0.4, o: 0.8, u: 0.55 };
    ch = ch.toLowerCase();
    if (v[ch] != null) return v[ch];
    if (/\s|[.,!?]/.test(ch)) return 0.04;
    return 0.22 + ((ch.charCodeAt(0) * 7) % 5) / 14;
  }
  function make(kind, opts) {
    var c = Object.assign({}, LOOK[kind], opts || {}), id = 'v69_' + (++uid);
    var tmp = document.createElement('div'); tmp.innerHTML = svg(kind, c, id);
    var el = tmp.firstChild, q = function (s) { return el.querySelector(s); }, qa = function (s) { return el.querySelectorAll(s); };
    var P = { bob: q('.bob'), head: q('.head'), mouth: q('.mouth'), arms: qa('.arm'), eyes: qa('.eye'), irises: qa('.iris'), brows: qa('.brow'), cheeks: qa('.cheek') };
    var cur = { L: 5, R: -5, tilt: 0, lx: 0, ly: 0, s: 0.25, bw: 0, bt: 0, wide: 1, open: 0 }, tgt = Object.assign({}, cur);
    var speak = null, baseOpen = 0, pose = 'stand', blinkAt = 1500 + V.rand() * 2500, blinkT = -1;
    var ch = { el: el, kind: kind, cur: cur, tgt: tgt };
    P.mouth.setAttribute('d', mouthD(0, 0.25));
    ch.pose = function (n) { var p = POSES[n]; if (p) { pose = n; tgt.L = p.L; tgt.R = p.R; } return ch; };
    ch.mood = function (n) { var m = MOODS[n]; if (m) { tgt.s = m.s; tgt.bw = m.bw; tgt.bt = m.bt; tgt.wide = m.wide; baseOpen = m.open || 0; } return ch; };
    ch.look = function (x, y) { tgt.lx = x || 0; tgt.ly = y || 0; return ch; };
    ch.say = function (text, op) {
      return new Promise(function (res) {
        if (speak) speak.res();
        speak = { text: String(text), t0: performance.now(), cps: (op && op.cps) || 13, res: res };
      });
    };
    ch.enter = function (side, ms) {
      var d = side === 'right' ? 1 : -1;
      return el.animate([{ translate: (d * 700) + 'px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: ms || 900, easing: 'cubic-bezier(.2,.9,.3,1.15)', fill: 'both' }).finished;
    };
    ch.exit = function (side, ms) {
      var d = side === 'right' ? 1 : -1;
      return el.animate([{ translate: '0 0', opacity: 1 }, { translate: (d * 700) + 'px 0', opacity: 0 }], { duration: ms || 700, easing: 'ease-in', fill: 'both' }).finished;
    };
    ch.hop = function () { return el.animate([{ translate: '0 0' }, { translate: '0 -70px' }, { translate: '0 0' }], { duration: 520, easing: 'ease-out' }).finished; };
    ch.tick = function (dt, t, now) {
      var k, j, rate = { open: 26, tilt: 6, wide: 12, L: 7, R: 7 }, v = baseOpen, bl = 1, nod = 0;
      if (speak) {
        var i = Math.floor((now - speak.t0) / 1000 * speak.cps);
        if (i >= speak.text.length) { var r = speak.res; speak = null; r(); }
        else { v = Math.max(baseOpen, vis(speak.text.charAt(i))); nod = Math.sin(t * 7) * 1.6; }
      }
      tgt.open = v;
      for (k in cur) cur[k] += (tgt[k] - cur[k]) * (1 - Math.exp(-dt * (rate[k] || 9)));
      blinkAt -= dt * 1000;
      if (blinkAt <= 0 && blinkT < 0) blinkT = 0;
      if (blinkT >= 0) {
        blinkT += dt; bl = 1 - Math.sin(Math.min(blinkT / 0.16, 1) * Math.PI) * 0.92;
        if (blinkT >= 0.16) { blinkT = -1; blinkAt = 1800 + V.rand() * 3200; }
      }
      var br = Math.sin(t * 2.1) * 3, sw = Math.sin(t * 1.1) * 1.4, wv = pose === 'wave' ? Math.sin(t * 9) * 12 : 0;
      P.bob.style.transform = 'translateY(' + br + 'px)';
      P.head.style.transform = 'translate(' + (cur.lx * 5) + 'px,' + (br * 0.4) + 'px) rotate(' + (cur.tilt + sw + nod + cur.lx * 2) + 'deg)';
      P.arms[0].style.transform = 'rotate(' + cur.L + 'deg)';
      P.arms[1].style.transform = 'rotate(' + (cur.R + wv) + 'deg)';
      for (j = 0; j < 2; j++) {
        P.eyes[j].style.transform = 'scaleY(' + (bl * cur.wide) + ')';
        P.irises[j].style.transform = 'translate(' + (cur.lx * 7) + 'px,' + (cur.ly * 6) + 'px)';
        P.brows[j].style.transform = 'translateY(' + cur.bw + 'px) rotate(' + (j ? -cur.bt : cur.bt) + 'deg)';
        P.cheeks[j].style.opacity = 0.22 + 0.2 * Math.max(cur.s, 0);
      }
      P.mouth.setAttribute('d', mouthD(cur.open, cur.s));
    };
    all.push(ch);
    return ch;
  }
  V.boy = function (o) { return make('boy', o); };
  V.girl = function (o) { return make('girl', o); };
  function loop(now) {
    var dt = Math.min((now - last) / 1000, 0.05), i;
    last = now;
    for (i = 0; i < all.length; i++) all[i].tick(dt, now / 1000, now);
    requestAnimationFrame(loop);
  }
  last = performance.now();
  requestAnimationFrame(loop);
})(window.V69);
