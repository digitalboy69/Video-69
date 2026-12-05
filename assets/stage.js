/* V69 stage: fixed 1920x1080 (or 1080x1920) canvas that scales to any window, backgrounds, captions. Load FIRST. */
window.V69 = window.V69 || {};
(function (V) {
  var seed = 69;
  V.rand = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  V.sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  V.BG = {
    sunrise: 'linear-gradient(180deg,#2b1055 0%,#d4508b 38%,#ff9a5a 68%,#ffd98a 100%)',
    night: 'linear-gradient(180deg,#050816 0%,#14224f 60%,#2d3a7a 100%)',
    festival: 'radial-gradient(circle at 50% 35%,#ff4fa0 0%,#8a1c7c 45%,#2a0a4a 100%)'
  };
  /* V69.stage({ratio:'16:9'|'9:16', bg:'sunrise'|'night'|'festival'|any css background}) -> stage element (st.W, st.H, st.place) */
  V.stage = function (o) {
    o = Object.assign({ ratio: '16:9', bg: 'sunrise', mount: document.body }, o || {});
    var tall = o.ratio === '9:16', W = tall ? 1080 : 1920, H = tall ? 1920 : 1080;
    var wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;inset:0;background:#000;overflow:hidden';
    var st = document.createElement('div');
    st.style.cssText = 'position:absolute;left:50%;top:50%;width:' + W + 'px;height:' + H + 'px;overflow:hidden;background:' + (V.BG[o.bg] || o.bg);
    st.W = W; st.H = H;
    function fit() { var k = Math.min(innerWidth / W, innerHeight / H); st.style.transform = 'translate(-50%,-50%) scale(' + k + ')'; }
    addEventListener('resize', fit); fit();
    wrap.appendChild(st); o.mount.appendChild(wrap);
    /* st.place(character, {x: centre px, y: px from bottom, h: height px, flip: true}) */
    st.place = function (c, p) {
      p = Object.assign({ x: W / 2, y: 170, h: H * 0.7, flip: false }, p || {});
      var s = c.el.style;
      s.position = 'absolute'; s.height = p.h + 'px'; s.width = (p.h * 0.625) + 'px';
      s.left = (p.x - p.h * 0.3125) + 'px'; s.bottom = p.y + 'px'; s.scale = p.flip ? '-1 1' : '1';
      st.appendChild(c.el);
      return c;
    };
    return st;
  };
  /* V69.decor(st, 'sunrise'|'night'|'festival'): sun/moon/stars/bokeh + hills, all softly floating */
  V.decor = function (st, kind) {
    var d = document.createElement('div'), W = st.W, H = st.H, i;
    d.style.cssText = 'position:absolute;inset:0;pointer-events:none';
    function dot(size, x, y, bg, op, dur) {
      var e = document.createElement('div');
      e.style.cssText = 'position:absolute;border-radius:50%;width:' + size + 'px;height:' + size + 'px;left:' + x + 'px;top:' + y + 'px;background:' + bg + ';opacity:' + op + (size > 60 ? ';filter:blur(3px)' : '');
      d.appendChild(e);
      e.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-' + (30 + V.rand() * 50) + 'px)' }], { duration: dur, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    }
    function hills(a, b) {
      d.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 1920 300" preserveAspectRatio="none" style="position:absolute;left:0;bottom:0;width:100%;height:32%"><path d="M0 110 Q320 10 640 100 T1300 80 T1920 90 V300 H0Z" fill="' + a + '" opacity=".8"/><path d="M0 200 Q420 110 900 190 T1920 160 V300 H0Z" fill="' + b + '"/></svg>');
    }
    if (kind === 'sunrise') {
      dot(520, W / 2 - 260, H * 0.38, 'radial-gradient(circle,#fff6c9 0%,#ffcf6e 35%,rgba(255,150,80,0) 70%)', 0.95, 6000);
      hills('#4a2060', '#2a1140');
      for (i = 0; i < 26; i++) dot(6 + V.rand() * 10, V.rand() * W, V.rand() * H * 0.8, '#ffe9a8', 0.6, 3000 + V.rand() * 4000);
    } else if (kind === 'night') {
      dot(220, W * 0.78, H * 0.12, 'radial-gradient(circle at 35% 35%,#fffbe8,#e9e2c0 60%,rgba(233,226,192,0) 72%)', 1, 9000);
      for (i = 0; i < 90; i++) dot(2 + V.rand() * 4, V.rand() * W, V.rand() * H * 0.7, '#fff', 0.4 + V.rand() * 0.5, 2000 + V.rand() * 3000);
      hills('#141c44', '#0a1030');
    } else if (kind === 'festival') {
      var cols = ['#ffd56b', '#ff7ab8', '#ffb347', '#ffffff'];
      for (i = 0; i < 34; i++) dot(40 + V.rand() * 110, V.rand() * W, V.rand() * H, cols[i % 4], 0.18 + V.rand() * 0.25, 4000 + V.rand() * 4000);
      hills('#6b1a6e', '#2a0a4a');
    }
    st.insertBefore(d, st.firstChild);
    return d;
  };
  /* V69.caption(st, text): big subtitle at the bottom. V69.line(st, character, text): caption + speak + short pause */
  V.caption = function (st, text) {
    var c = st._cap;
    if (!c) {
      c = st._cap = document.createElement('div');
      c.style.cssText = 'position:absolute;left:7%;right:7%;bottom:' + (st.H * 0.05) + 'px;text-align:center;color:#fff;font:700 ' + (st.W > st.H ? 56 : 64) + 'px/1.25 "Segoe UI","Noto Sans Devanagari",system-ui,sans-serif;text-shadow:0 4px 20px rgba(0,0,0,.65);z-index:50';
      st.appendChild(c);
    }
    c.textContent = text || '';
    if (text) c.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 300, fill: 'both' });
    return c;
  };
  V.line = function (st, c, text, o) { V.caption(st, text); return c.say(text, o).then(function () { return V.sleep(250); }); };
})(window.V69);
