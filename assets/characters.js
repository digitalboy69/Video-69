/* V69 characters v2: detailed animated Indian boy and girl, one SVG each. Load AFTER stage.js.
   var boy = V69.boy({skin:'#d9a06c', top:['#ffa94d','#e8590c']}); st.place(boy, {x:600});
   boy.pose('stand|hello|wave|point|cheer')  boy.mood('neutral|happy|sad|angry|surprised')  boy.look(-1..1, -1..1)
   await boy.say('text', {cps:13})  await boy.enter('left'|'right')  await boy.exit('left'|'right')  await boy.hop()
   await boy.walkTo(x)  await boy.runTo(x)  await boy.jump(height)  boy.x() = current centre x on the stage */
window.V69 = window.V69 || {};
(function (V) {
  var uid = 0, all = [], last = 0;
  var LOOK = {
    boy: { skin: '#d9a06c', shade: '#b97b4d', hair: '#1a1416', top: ['#ffa94d', '#e8590c'], trim: '#ffd86b', pants: '#f5efe3', shoe: '#6b3a1e', lip: '#a8433f', brow: 13 },
    girl: { skin: '#dba572', shade: '#bc8053', hair: '#1a1416', top: ['#f0539b', '#a3185f'], trim: '#ffd86b', pants: '#f5e6c8', shoe: '#7a2a52', lip: '#c2185b', brow: 8, dupatta: '#16b8a6' }
  };
  var POSES = { stand: { L: 5, R: -5 }, hello: { L: -53, R: 53 }, wave: { L: 5, R: -130 }, point: { L: 5, R: -100 }, cheer: { L: 125, R: -125 } };
  var MOODS = {
    neutral: { s: 0.25, bw: 0, bt: 0, wide: 1 }, happy: { s: 0.9, bw: -4, bt: -3, wide: 1 },
    sad: { s: -0.8, bw: 2, bt: -14, wide: 0.95 }, angry: { s: -0.35, bw: 6, bt: 12, wide: 0.9 },
    surprised: { s: 0.1, bw: -18, bt: -4, wide: 1.14, open: 0.55 }
  };
  function lerp(a, b, t) { return a + (b - a) * t; }
  function eye(x, g, c, id) {
    var side = x < 200 ? -1 : 1;
    return '<g class="eye" style="transform-origin:' + x + 'px 214px">' +
      '<ellipse cx="' + x + '" cy="214" rx="25" ry="28" fill="url(#' + id + 'e)"/>' +
      '<g class="iris"><circle cx="' + x + '" cy="216" r="17" fill="url(#' + id + 'i)"/><circle cx="' + x + '" cy="216" r="8.5" fill="#0b0607"/>' +
      '<circle cx="' + (x - 6) + '" cy="208" r="6" fill="#fff"/><circle cx="' + (x + 6) + '" cy="224" r="3" fill="#fff" opacity=".8"/></g>' +
      '<path d="M' + (x - 25) + ' 205 Q' + x + ' 183 ' + (x + 25) + ' 205 Q' + x + ' 197 ' + (x - 25) + ' 205Z" fill="#000" opacity=".16"/>' +
      '<path d="M' + (x - 26) + ' 186 Q' + x + ' 170 ' + (x + 26) + ' 186" fill="none" stroke="' + c.shade + '" stroke-width="3" opacity=".55" stroke-linecap="round"/>' +
      '<path d="M' + (x - 28) + ' 206 Q' + x + ' 176 ' + (x + 28) + ' 206" fill="none" stroke="' + c.hair + '" stroke-width="' + (g ? 8 : 7) + '" stroke-linecap="round"/>' +
      '<path d="M' + (x - 19) + ' 239 Q' + x + ' 247 ' + (x + 19) + ' 239" fill="none" stroke="' + c.shade + '" stroke-width="2.5" opacity=".45" stroke-linecap="round"/>' +
      (g ? '<path d="M' + (x + 28 * side) + ' 206 l' + (9 * side) + ' -8 M' + (x + 24 * side) + ' 197 l' + (8 * side) + ' -9" stroke="' + c.hair + '" stroke-width="4.5" stroke-linecap="round"/>' : '') + '</g>';
  }
  function brow(x, c) {
    return '<g class="brow" style="transform-origin:' + x + 'px 168px"><path d="M' + (x - 27) + ' 170 Q' + x + ' 150 ' + (x + 27) + ' 168" fill="none" stroke="' + c.hair + '" stroke-width="' + c.brow + '" stroke-linecap="round"/></g>';
  }
  function arm(side, c, g) {
    var x = side < 0 ? 125 : 275, ex = side < 0 ? 100 : 300;
    return '<g class="arm" style="transform-origin:' + x + 'px 366px"><line x1="' + x + '" y1="366" x2="' + ex + '" y2="478" stroke="' + c.top[0] + '" stroke-width="38" stroke-linecap="round"/>' +
      '<circle cx="' + ex + '" cy="488" r="19" fill="' + c.skin + '" stroke="' + c.shade + '" stroke-opacity=".35" stroke-width="2"/>' +
      '<ellipse cx="' + (ex + (side < 0 ? 14 : -14)) + '" cy="482" rx="6" ry="10" fill="' + c.skin + '" stroke="' + c.shade + '" stroke-opacity=".3" stroke-width="1.5"/>' +
      (g ? '<path d="M' + (ex - 16) + ' 464 Q' + ex + ' 474 ' + (ex + 16) + ' 464" stroke="' + c.trim + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M' + (ex - 15) + ' 470 Q' + ex + ' 480 ' + (ex + 15) + ' 470" stroke="#ffb703" stroke-width="3" fill="none" stroke-linecap="round"/>'
        : '<path d="M' + (ex - 17) + ' 466 L' + (ex + 17) + ' 466" stroke="' + c.trim + '" stroke-width="5" stroke-linecap="round"/>') + '</g>';
  }
  function leg(x, c, g) {
    return '<g class="leg" style="transform-origin:' + x + 'px 556px"><rect x="' + (x - 21) + '" y="548" width="42" height="68" rx="18" fill="' + c.pants + '"/>' +
      '<path d="M' + (x - 8) + ' 570 Q' + (x - 4) + ' 590 ' + (x - 9) + ' 606" stroke="#000" stroke-opacity=".08" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      (g ? '<path d="M' + (x - 19) + ' 598 Q' + x + ' 607 ' + (x + 19) + ' 598" stroke="' + c.trim + '" stroke-width="4" fill="none" stroke-linecap="round"/>' : '') +
      '<ellipse cx="' + (x - 3) + '" cy="620" rx="33" ry="7" fill="#2a1a10" opacity=".5"/><ellipse cx="' + (x - 3) + '" cy="613" rx="31" ry="13" fill="' + c.shoe + '"/>' +
      '<ellipse cx="' + (x - 11) + '" cy="608" rx="11" ry="4" fill="#fff" opacity=".2"/></g>';
  }
  function svg(kind, c, id) {
    var g = kind === 'girl', S = 'url(#' + id + 's)', Hh = 'url(#' + id + 'h)', T = 'url(#' + id + 't)', o = '', i, x;
    o += '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 640" style="overflow:visible"><defs>' +
      '<linearGradient id="' + id + 't" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.top[0] + '"/><stop offset="1" stop-color="' + c.top[1] + '"/></linearGradient>' +
      '<radialGradient id="' + id + 's" cx=".42" cy=".38" r=".8"><stop offset="0" stop-color="' + c.skin + '"/><stop offset="1" stop-color="' + c.shade + '"/></radialGradient>' +
      '<linearGradient id="' + id + 'h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b3b42"/><stop offset=".45" stop-color="' + c.hair + '"/></linearGradient>' +
      '<radialGradient id="' + id + 'e"><stop offset=".7" stop-color="#fff"/><stop offset="1" stop-color="#e3d6d3"/></radialGradient>' +
      '<radialGradient id="' + id + 'i"><stop offset="0" stop-color="#a8743f"/><stop offset=".6" stop-color="#5a3419"/><stop offset="1" stop-color="#25130a"/></radialGradient>' +
      '<clipPath id="' + id + 'm"><path class="mclip"/></clipPath></defs>';
    o += '<ellipse class="shadow" style="transform-origin:200px 622px" cx="200" cy="622" rx="120" ry="15" fill="#000" opacity=".28"/><g class="bob" style="transform-origin:200px 620px">';
    if (g) o += '<path d="M92 200 C66 70 134 58 200 58 C266 58 334 70 308 200 L304 250 C262 272 138 272 96 250 Z" fill="' + Hh + '"/><path d="M96 230 C90 280 96 320 120 336 L142 320 C122 300 112 270 112 240Z" fill="' + Hh + '"/>';
    o += leg(169, c, g) + leg(231, c, g) + '<rect x="180" y="288" width="40" height="76" rx="18" fill="' + c.shade + '"/><ellipse cx="200" cy="314" rx="46" ry="14" fill="#000" opacity=".18"/>';
    if (g) {
      o += '<path d="M126 352 Q200 330 274 352 L320 572 Q200 600 80 572 Z" fill="' + T + '"/>' +
        '<path d="M118 352 Q210 430 304 548 L336 524 Q244 404 160 338 Z" fill="' + c.dupatta + '" stroke="' + c.trim + '" stroke-width="4"/>' +
        '<path d="M150 360 Q226 430 290 530 M170 352 Q240 420 312 520" stroke="#000" stroke-opacity=".12" stroke-width="3" fill="none"/>' +
        '<path d="M164 344 Q200 398 236 344" fill="none" stroke="' + c.trim + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M172 352 Q200 392 228 352" stroke="#ffb703" stroke-width="3" fill="none" stroke-dasharray="2 5" stroke-linecap="round"/><circle cx="200" cy="388" r="5" fill="#e11d48"/>' +
        '<path d="M130 470 Q200 488 270 470 M120 510 Q200 530 280 510" stroke="' + c.trim + '" stroke-opacity=".7" stroke-width="3" fill="none" stroke-dasharray="1 9" stroke-linecap="round"/>' +
        '<path d="M80 572 Q200 600 320 572" fill="none" stroke="' + c.trim + '" stroke-width="8" stroke-linecap="round"/>';
    } else {
      o += '<path d="M122 352 Q200 330 278 352 L296 566 Q200 590 104 566 Z" fill="' + T + '"/>' +
        '<path d="M166 340 L200 396 L234 340 M200 396 L200 570" fill="none" stroke="' + c.trim + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M156 346 L200 406 L244 346" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round" fill="none"/>' +
        '<circle cx="200" cy="432" r="5" fill="' + c.trim + '"/><circle cx="200" cy="474" r="5" fill="' + c.trim + '"/><circle cx="200" cy="516" r="5" fill="' + c.trim + '"/>' +
        '<path d="M104 566 Q200 590 296 566" fill="none" stroke="' + c.trim + '" stroke-width="8" stroke-linecap="round"/>';
    }
    o += '<path d="M150 362 Q166 450 156 556" stroke="#fff" stroke-opacity=".13" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M256 366 Q262 460 270 560" stroke="#000" stroke-opacity=".1" stroke-width="18" fill="none" stroke-linecap="round"/>';
    o += '<g class="head" style="transform-origin:200px 312px">' +
      '<ellipse cx="103" cy="224" rx="16" ry="24" fill="' + S + '"/><ellipse cx="297" cy="224" rx="16" ry="24" fill="' + S + '"/>' +
      '<ellipse cx="106" cy="226" rx="7" ry="13" fill="' + c.shade + '" opacity=".5"/><ellipse cx="294" cy="226" rx="7" ry="13" fill="' + c.shade + '" opacity=".5"/>';
    if (g) for (i = 0; i < 2; i++) { x = i ? 300 : 100; o += '<circle cx="' + x + '" cy="262" r="5" fill="' + c.trim + '"/><path d="M' + (x - 6) + ' 266 Q' + x + ' 292 ' + (x + 6) + ' 266Z" fill="' + c.trim + '"/>'; }
    o += '<ellipse cx="200" cy="206" rx="98" ry="104" fill="' + S + '"/><ellipse cx="200" cy="160" rx="92" ry="26" fill="#000" opacity=".08"/>' +
      '<ellipse class="cheek" cx="124" cy="254" rx="21" ry="12" fill="#ff5a6e" opacity=".3"/><ellipse class="cheek" cx="276" cy="254" rx="21" ry="12" fill="#ff5a6e" opacity=".3"/>';
    if (g) o += '<path d="M96 206 C82 92 138 64 200 64 C262 64 318 92 304 206 C294 162 262 126 200 120 C138 126 106 162 96 206 Z" fill="' + Hh + '"/>';
    else o += '<path d="M98 196 C88 96 150 70 205 72 C270 70 318 104 302 196 C292 160 276 140 246 132 C224 150 170 150 150 128 C124 146 104 166 98 196 Z" fill="' + Hh + '"/><path d="M150 94 C160 38 235 36 262 90 C225 70 185 70 150 94Z" fill="' + Hh + '"/>';
    o += '<path d="M140 92 Q200 70 262 94" stroke="#fff" stroke-opacity=".18" stroke-width="10" fill="none" stroke-linecap="round"/>' +
      '<path d="M128 122 Q150 100 176 96 M204 88 Q228 86 252 98 M170 130 Q200 120 234 128" stroke="#fff" stroke-opacity=".12" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      brow(158, c) + brow(242, c) + eye(158, g, c, id) + eye(242, g, c, id) +
      '<ellipse cx="199" cy="234" rx="4" ry="10" fill="#fff" opacity=".13"/><path d="M195 240 Q200 252 208 242" fill="none" stroke="' + c.shade + '" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="192" cy="246" rx="3" ry="2" fill="#000" opacity=".3"/><ellipse cx="208" cy="246" rx="3" ry="2" fill="#000" opacity=".3"/>' +
      '<path class="mouth" fill="#6e1626"/><g clip-path="url(#' + id + 'm)"><path class="teeth" fill="#fff"/><ellipse class="tongue" cx="200" cy="290" rx="15" ry="9" fill="#e0707f"/></g>' +
      '<path class="lip" fill="none" stroke="' + c.lip + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';
    if (g) o += '<circle cx="200" cy="146" r="6" fill="#e11d48"/><circle cx="256" cy="112" r="10" fill="#fb8500"/><circle cx="272" cy="124" r="10" fill="#fb8500"/><circle cx="246" cy="128" r="10" fill="#fb8500"/><circle cx="262" cy="118" r="8" fill="#ffd166"/>';
    o += '</g>' + arm(-1, c, g) + arm(1, c, g);
    if (g) {
      for (i = 0; i < 7; i++) o += '<ellipse cx="' + (120 + (i % 2 ? 5 : -5)) + '" cy="' + (334 + i * 26) + '" rx="15" ry="13" fill="' + Hh + '" stroke="#000" stroke-opacity=".25" stroke-width="2" transform="rotate(' + (i % 2 ? 25 : -25) + ' ' + (120 + (i % 2 ? 5 : -5)) + ' ' + (334 + i * 26) + ')"/>';
      o += '<circle cx="120" cy="520" r="8" fill="' + c.trim + '"/><path d="M110 526 Q120 566 130 526Z" fill="' + Hh + '"/>';
    }
    return o + '</g></svg>';
  }
  /* mouth shapes: [outline, teeth, tongue y] */
  function mouth(open, s) {
    var w = 25 + open * 6, y = 280 - s * 7, t = y + s * 18, b = t + open * 70, hh = Math.min(open * 17, 12), n = w - 5, ty = y + 1;
    return ['M' + (200 - w) + ' ' + y + ' Q200 ' + t + ' ' + (200 + w) + ' ' + y + ' Q200 ' + b + ' ' + (200 - w) + ' ' + y + 'Z',
      'M' + (200 - n) + ' ' + ty + ' Q200 ' + (t + 1) + ' ' + (200 + n) + ' ' + ty + ' L' + (200 + n) + ' ' + (ty + hh) + ' Q200 ' + (t + 1 + hh) + ' ' + (200 - n) + ' ' + (ty + hh) + 'Z', (y + b) / 2 - 3];
  }
  function vis(ch) {
    var v = { a: 0.95, e: 0.6, i: 0.4, o: 0.8, u: 0.55 };
    if (!ch) return 0.04;
    ch = ch.toLowerCase();
    if (v[ch] != null) return v[ch];
    if (/\s|[.,!?]/.test(ch)) return 0.04;
    return 0.22 + ((ch.charCodeAt(0) * 7) % 5) / 14;
  }
  function make(kind, opts) {
    var c = Object.assign({}, LOOK[kind], opts || {}), id = 'v69_' + (++uid);
    var tmp = document.createElement('div'); tmp.innerHTML = svg(kind, c, id);
    var el = tmp.firstChild, q = function (s) { return el.querySelector(s); }, qa = function (s) { return el.querySelectorAll(s); };
    var P = { bob: q('.bob'), head: q('.head'), shadow: q('.shadow'), mouth: q('.mouth'), lip: q('.lip'), mclip: q('.mclip'), teeth: q('.teeth'), tongue: q('.tongue'),
      arms: qa('.arm'), legs: qa('.leg'), eyes: qa('.eye'), irises: qa('.iris'), brows: qa('.brow'), cheeks: qa('.cheek') };
    var cur = { L: 5, R: -5, tilt: 0, lx: 0, ly: 0, s: 0.25, bw: 0, bt: 0, wide: 1, open: 0 }, tgt = Object.assign({}, cur);
    var speak = null, baseOpen = 0, pose = 'stand', blinkAt = 1500 + V.rand() * 2500, blinkT = -1;
    var mv = null, jmp = null, ph = 0, gg = 0, rf = 0, ld = 1, prevS = 0, foot = 0, ja = 0, em = 0, sacT = 1, sx0 = 0, sy0 = 0;
    var ch = { el: el, kind: kind, cur: cur, tgt: tgt };
    var m0 = mouth(0, 0.25);
    P.mouth.setAttribute('d', m0[0]); P.lip.setAttribute('d', m0[0]); P.mclip.setAttribute('d', m0[0]);
    ch.x = function () { return parseFloat(el.style.left) + parseFloat(el.style.width) / 2; };
    ch.pose = function (n) { var p = POSES[n]; if (p) { pose = n; tgt.L = p.L; tgt.R = p.R; } return ch; };
    ch.mood = function (n) { var m = MOODS[n]; if (m) { tgt.s = m.s; tgt.bw = m.bw; tgt.bt = m.bt; tgt.wide = m.wide; baseOpen = m.open || 0; } return ch; };
    ch.look = function (x, y) { tgt.lx = x || 0; tgt.ly = y || 0; return ch; };
    ch.say = function (text, op) {
      return new Promise(function (res) {
        if (speak) speak.res();
        speak = { text: String(text), t0: performance.now(), cps: (op && op.cps) || 13, res: res };
      });
    };
    ch.walkTo = function (tx, op) {
      op = op || {};
      return new Promise(function (res) {
        if (mv) mv.res();
        var x = ch.x();
        mv = { run: !!op.run, dir: tx >= x ? 1 : -1, tx: tx, hw: parseFloat(el.style.width) / 2, res: res, speed: op.speed || (op.run ? 720 : 300) };
      });
    };
    ch.runTo = function (tx, op) { return ch.walkTo(tx, Object.assign({ run: true }, op || {})); };
    ch.jump = function (h) { return new Promise(function (res) { if (jmp) jmp.res(); jmp = { t0: performance.now(), h: h || 170, res: res, landed: false }; }); };
    ch.enter = function (side, ms) {
      var d = side === 'right' ? 1 : -1;
      return el.animate([{ translate: (d * 700) + 'px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: ms || 900, easing: 'cubic-bezier(.2,.9,.3,1.15)', fill: 'both' }).finished;
    };
    ch.exit = function (side, ms) {
      var d = side === 'right' ? 1 : -1;
      return el.animate([{ translate: '0 0', opacity: 1 }, { translate: (d * 700) + 'px 0', opacity: 0 }], { duration: ms || 700, easing: 'ease-in', fill: 'both' }).finished;
    };
    ch.hop = function () { return el.animate([{ translate: '0 0' }, { translate: '0 -70px' }, { translate: '0 0' }], { duration: 520, easing: 'ease-out' }).finished; };
    function dust(dx, big) {
      var p = el.parentNode; if (!p) return;
      var d = document.createElement('div'), sz = (26 + V.rand() * 16) * (big ? 1.6 : 1);
      d.style.cssText = 'position:absolute;border-radius:50%;pointer-events:none;width:' + sz + 'px;height:' + sz + 'px;left:' + (ch.x() + dx - sz / 2) + 'px;bottom:' + (parseFloat(el.style.bottom) + 4) + 'px;background:radial-gradient(circle,rgba(255,255,255,.55),rgba(255,255,255,0) 70%)';
      p.appendChild(d);
      d.animate([{ transform: 'translate(0,0) scale(.4)', opacity: 0.9 }, { transform: 'translate(' + (V.rand() * 40 - 20) + 'px,-26px) scale(1.8)', opacity: 0 }], { duration: 520, easing: 'ease-out' }).onfinish = function () { d.remove(); };
    }
    ch.tick = function (dt, t, now) {
      var k, j, rate = { open: 26, tilt: 6, wide: 12, L: 7, R: 7 }, v = baseOpen, bl = 1, nod = 0, emT = 0;
      var mir = el.style.scale.charAt(0) === '-' ? -1 : 1, kk = parseFloat(el.style.height) / 640 || 1;
      if (speak) {
        var i = Math.max(0, Math.floor((now - speak.t0) / 1000 * speak.cps));
        if (i >= speak.text.length) { var r = speak.res; speak = null; r(); }
        else { v = Math.max(baseOpen, vis(speak.text.charAt(i))); nod = Math.sin(t * 7) * 1.6; if (v > 0.85) emT = -3; }
      }
      tgt.open = v >= 0 ? v : 0; em += (emT - em) * (1 - Math.exp(-dt * 12));
      if (mv) {
        var left = parseFloat(el.style.left), step = mv.speed * dt;
        ld = mv.dir;
        if (Math.abs(mv.tx - (left + mv.hw)) <= step) { el.style.left = (mv.tx - mv.hw) + 'px'; var r1 = mv.res; mv = null; tgt.lx = 0; r1(); }
        else { el.style.left = (left + mv.dir * step) + 'px'; tgt.lx = mv.dir * mir * 0.7; rf += ((mv.run ? 1 : 0) - rf) * (1 - Math.exp(-dt * 6)); }
      }
      gg += ((mv ? 1 : 0) - gg) * (1 - Math.exp(-dt * 9));
      if (!mv) rf += (0 - rf) * (1 - Math.exp(-dt * 6));
      for (k in cur) cur[k] += (tgt[k] - cur[k]) * (1 - Math.exp(-dt * (rate[k] || 9)));
      if (gg > 0.02) ph += dt * lerp(8, 14, rf);
      var s = Math.sin(ph), g = gg;
      if (rf > 0.5 && g > 0.6 && (s > 0) !== (prevS > 0)) { dust((foot++ % 2 ? 1 : -1) * 34 * kk * mir, false); }
      prevS = s;
      var jy = 0, sy = 1, air = 0;
      if (jmp) {
        var e = (now - jmp.t0) / 1000, u;
        if (e < 0.2) { u = Math.sin(e / 0.2 * Math.PI / 2); sy = 1 - 0.14 * u; }
        else if (e < 0.62) { u = (e - 0.2) / 0.42; jy = -jmp.h * 4 * u * (1 - u); air = 1; sy = 1.04 - 0.18 * (1 - u) * (1 - u); }
        else if (e < 0.86) {
          u = (e - 0.62) / 0.24; sy = 1 - 0.16 * Math.sin(u * Math.PI);
          if (!jmp.landed) { jmp.landed = true; dust(-30 * kk, true); dust(30 * kk, true); }
        } else { var r2 = jmp.res; jmp = null; r2(); }
      }
      ja += (air - ja) * (1 - Math.exp(-dt * 14));
      var A = (22 + 16 * rf) * g, lf = (9 + 14 * rf) * g, ar = (26 + 30 * rf) * g;
      var br = Math.sin(t * 2.1) * 3 * (1 - g), sw = Math.sin(t * 1.1) * 1.4, wv = pose === 'wave' ? Math.sin(t * 9) * 12 : 0;
      var bobY = -Math.abs(s) * (5 + 8 * rf) * g, lean = ld * mir * (3 + 8 * rf) * g;
      P.legs[0].style.transform = 'translateY(' + (-Math.max(0, Math.cos(ph)) * lf - 10 * ja) + 'px) rotate(' + (s * A + 16 * ja) + 'deg)';
      P.legs[1].style.transform = 'translateY(' + (-Math.max(0, -Math.cos(ph)) * lf - 14 * ja) + 'px) rotate(' + (-s * A - 16 * ja) + 'deg)';
      P.bob.style.transform = 'translate(' + (s * 3 * g) + 'px,' + (br + bobY + jy) + 'px) rotate(' + lean + 'deg) scale(' + (1 / sy) + ',' + sy + ')';
      P.head.style.transform = 'translate(' + (cur.lx * 5) + 'px,' + (br * 0.4) + 'px) rotate(' + (cur.tilt + sw + nod + cur.lx * 2 - lean * 0.4) + 'deg)';
      P.arms[0].style.transform = 'rotate(' + (cur.L - s * ar + 80 * ja) + 'deg)';
      P.arms[1].style.transform = 'rotate(' + (cur.R + s * ar + wv - 80 * ja) + 'deg)';
      var sh = 1 - Math.min(0.45, -jy / 380);
      P.shadow.style.transform = 'scale(' + sh + ')'; P.shadow.style.opacity = sh;
      sacT -= dt; if (sacT <= 0) { sx0 = (V.rand() - 0.5) * 0.3; sy0 = (V.rand() - 0.5) * 0.2; sacT = 1.2 + V.rand() * 2.2; }
      blinkAt -= dt * 1000;
      if (blinkAt <= 0 && blinkT < 0) blinkT = 0;
      if (blinkT >= 0) {
        blinkT += dt; bl = 1 - Math.sin(Math.min(blinkT / 0.16, 1) * Math.PI) * 0.92;
        if (blinkT >= 0.16) { blinkT = -1; blinkAt = 1800 + V.rand() * 3200; }
      }
      for (j = 0; j < 2; j++) {
        P.eyes[j].style.transform = 'scaleY(' + (bl * cur.wide) + ')';
        P.irises[j].style.transform = 'translate(' + ((cur.lx + sx0) * 7) + 'px,' + ((cur.ly + sy0) * 6) + 'px)';
        P.brows[j].style.transform = 'translateY(' + (cur.bw + em) + 'px) rotate(' + (j ? -cur.bt : cur.bt) + 'deg)';
        P.cheeks[j].style.opacity = 0.22 + 0.2 * Math.max(cur.s, 0);
      }
      var m = mouth(cur.open, cur.s);
      P.mouth.setAttribute('d', m[0]); P.lip.setAttribute('d', m[0]); P.mclip.setAttribute('d', m[0]); P.teeth.setAttribute('d', m[1]); P.tongue.setAttribute('cy', m[2]);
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
