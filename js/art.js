/* Học KHTN 6 cùng Bông – thư viện hình minh hoạ chi tiết (SVG vẽ tay bằng mã, có chuyển động nhẹ)
   Dùng: ART.draw('sundial', { hour: 9 })  →  chuỗi <svg> */
(function () {
  'use strict';
  let uid = 0;
  const R = Math.PI / 180;
  const f1 = n => Math.round(n * 10) / 10;
  const ART = {};

  /* ---------- đồ dùng chung ---------- */
  function hands(cx, cy, r, h, m, s, col) {
    const a = (deg, len, w, c, tail) => {
      const x = cx + Math.sin(deg * R) * len, y = cy - Math.cos(deg * R) * len;
      const tx = cx - Math.sin(deg * R) * (tail || 0), ty = cy + Math.cos(deg * R) * (tail || 0);
      return `<line x1="${f1(tx)}" y1="${f1(ty)}" x2="${f1(x)}" y2="${f1(y)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    };
    let out = a((h % 12) * 30 + m * .5, r * .5, r * .09, col || '#222') + a(m * 6, r * .75, r * .06, col || '#222');
    if (s != null) out += a(s * 6, r * .82, r * .025, '#d0312d', r * .18);
    return out + `<circle cx="${cx}" cy="${cy}" r="${r * .07}" fill="${col || '#222'}"/><circle cx="${cx}" cy="${cy}" r="${r * .03}" fill="#d0312d"/>`;
  }
  function dialTicks(cx, cy, r, opts) {
    let t = '';
    for (let i = 0; i < 60; i++) {
      const big = i % 5 === 0, a = i * 6 * R, r1 = r * (big ? .86 : .92);
      t += `<line x1="${f1(cx + Math.sin(a) * r1)}" y1="${f1(cy - Math.cos(a) * r1)}" x2="${f1(cx + Math.sin(a) * r)}" y2="${f1(cy - Math.cos(a) * r)}" stroke="${opts.col || '#333'}" stroke-width="${big ? r * .035 : r * .012}"/>`;
    }
    (opts.nums || []).forEach((n, k, arr) => {
      const a = k * (360 / arr.length) * R, rr = r * (opts.numR || .7);
      t += `<text x="${f1(cx + Math.sin(a) * rr)}" y="${f1(cy - Math.cos(a) * rr + r * .065)}" font-size="${f1(r * (opts.fs || .19))}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" fill="${opts.col || '#333'}">${n}</text>`;
    });
    return t;
  }
  const DIG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  function seg7(str, x, y, w, hgt, on, off) {
    let out = '', cx = x; const t = w * .18;
    for (const ch of str) {
      if (ch === ':' || ch === '.' || ch === ',') {
        if (ch === ':') out += `<rect class="blink" x="${cx}" y="${y + hgt * .28}" width="${t}" height="${t}" fill="${on}"/><rect class="blink" x="${cx}" y="${y + hgt * .65}" width="${t}" height="${t}" fill="${on}"/>`;
        else out += `<rect x="${cx}" y="${y + hgt - t}" width="${t}" height="${t}" fill="${on}"/>`;
        cx += t * 2.2; continue;
      }
      const s = DIG[ch] || '', g = t * .15, h2 = hgt / 2;
      const S = {
        a: [cx + g, y, w - 2 * g, t], d: [cx + g, y + hgt - t, w - 2 * g, t], g: [cx + g, y + h2 - t / 2, w - 2 * g, t],
        f: [cx, y + g, t, h2 - g], b: [cx + w - t, y + g, t, h2 - g], e: [cx, y + h2 + g * .2, t, h2 - g], c: [cx + w - t, y + h2 + g * .2, t, h2 - g]
      };
      for (const k in S) { const [a, b, c, d] = S[k]; out += `<rect x="${f1(a)}" y="${f1(b)}" width="${f1(c)}" height="${f1(d)}" rx="${f1(t * .3)}" fill="${s.includes(k) ? on : off}"/>`; }
      cx += w + t * .9;
    }
    return out;
  }
  const svg = (vb, body, cls) => `<svg class="art ${cls || ''}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;

  /* ---------- 1. Đồng hồ mặt trời: mặt trời thật, tia nắng, kim (cọc đứng) và bóng đổ ---------- */
  ART.sundial = function (o) {
    o = o || {}; const u = 'sd' + (++uid);
    const hour = o.hour == null ? 9 : o.hour, cloud = !!o.cloud, night = !!o.night;
    const cx = 300, cy = 282, rx = 220, ry = 92, phi = 22 * R;
    const P = (x, v) => { const a = x * Math.cos(phi) - v * Math.sin(phi), b = x * Math.sin(phi) + v * Math.cos(phi); return [f1(cx + a * rx), f1(cy - b * ry)]; };
    const A = (hour - 12) / 6 * 90 * R;
    const sun = [f1(300 + Math.sin(A) * 240), f1(170 - Math.cos(A) * 120)];
    const d = [-Math.sin(A), -Math.cos(A)];
    const skyTop = night ? '#0d1440' : cloud ? '#8e99a8' : '#5fb3f0', skyBot = night ? '#2b3577' : cloud ? '#c7ced8' : '#d8f0ff';
    let b = `<defs>
      <linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${skyTop}"/><stop offset="1" stop-color="${skyBot}"/></linearGradient>
      <radialGradient id="${u}sun"><stop offset="0" stop-color="#fffbe0"/><stop offset=".55" stop-color="#ffd54a"/><stop offset="1" stop-color="#ffa41b"/></radialGradient>
      <radialGradient id="${u}glow"><stop offset="0" stop-color="#fff3a0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3a0" stop-opacity="0"/></radialGradient>
      <linearGradient id="${u}brz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d58b"/><stop offset=".5" stop-color="#c99a3e"/><stop offset="1" stop-color="#8a6420"/></linearGradient>
      <linearGradient id="${u}edge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e4f18"/><stop offset=".5" stop-color="#b5873a"/><stop offset="1" stop-color="#5d4214"/></linearGradient>
      <linearGradient id="${u}stone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa0a6"/><stop offset=".45" stop-color="#e3e6e8"/><stop offset="1" stop-color="#7d838a"/></linearGradient>
      <linearGradient id="${u}grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fcf6a"/><stop offset="1" stop-color="#4f9a3a"/></linearGradient>
      <filter id="${u}blur"><feGaussianBlur stdDeviation="1.4"/></filter>
      <clipPath id="${u}plate"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath></defs>
      <rect width="600" height="460" fill="url(#${u}sky)"/>`;
    if (night) {
      for (let i = 0; i < 40; i++) b += `<circle cx="${(i * 137) % 600}" cy="${(i * 71) % 230}" r="${i % 3 ? 1.2 : 2}" fill="#fff" opacity="${.4 + (i % 5) / 8}"/>`;
      b += `<circle cx="470" cy="80" r="34" fill="#f5f1c8"/><circle cx="485" cy="70" r="30" fill="#0d1440"/>`;
    } else if (!cloud) {
      b += `<circle cx="${sun[0]}" cy="${sun[1]}" r="95" fill="url(#${u}glow)"/><g class="spin-slow" style="transform-origin:${sun[0]}px ${sun[1]}px">`;
      for (let i = 0; i < 12; i++) { const a = i * 30 * R; b += `<line x1="${f1(sun[0] + Math.cos(a) * 44)}" y1="${f1(sun[1] + Math.sin(a) * 44)}" x2="${f1(sun[0] + Math.cos(a) * 62)}" y2="${f1(sun[1] + Math.sin(a) * 62)}" stroke="#ffc21a" stroke-width="6" stroke-linecap="round"/>`; }
      b += `</g><circle cx="${sun[0]}" cy="${sun[1]}" r="36" fill="url(#${u}sun)" stroke="#f59e0b" stroke-width="2"/>`;
    }
    // mây
    const cl = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s})" fill="${c}"><ellipse cx="0" cy="0" rx="46" ry="24"/><ellipse cx="36" cy="-12" rx="34" ry="28"/><ellipse cx="72" cy="2" rx="40" ry="22"/><rect x="-30" y="0" width="130" height="22" rx="11"/></g>`;
    if (cloud) b += cl(60, 70, 1.3, '#7b8593') + cl(250, 50, 1.6, '#6d7684') + cl(430, 85, 1.2, '#7b8593') + Array.from({ length: 26 }, (_, i) => `<line class="rain" style="animation-delay:${(i % 7) * .14}s" x1="${20 + i * 23}" y1="${120 + (i % 4) * 30}" x2="${12 + i * 23}" y2="${142 + (i % 4) * 30}" stroke="#4a78b8" stroke-width="3" stroke-linecap="round"/>`).join('');
    else if (!night) b += cl(70, 70, .8, '#fff') + cl(470, 50, .7, '#fff');
    // đồi, cỏ
    b += `<path d="M0 330 Q150 290 300 318 T600 300 V460 H0Z" fill="url(#${u}grass)"/>`;
    for (let i = 0; i < 9; i++) b += `<g transform="translate(${30 + i * 68},${400 + (i % 3) * 18})"><path d="M0 0 q-4 -14 0 -22 q4 8 0 22" fill="#3d8030"/><circle cx="0" cy="-24" r="5" fill="${['#ff7aa8', '#fff', '#ffd54a'][i % 3]}"/></g>`;
    // trụ đá
    b += `<rect x="252" y="370" width="96" height="62" fill="url(#${u}stone)"/>
      <line x1="270" y1="372" x2="270" y2="430" stroke="#868c92" stroke-width="2"/><line x1="300" y1="372" x2="300" y2="430" stroke="#bfc4c8" stroke-width="2"/><line x1="330" y1="372" x2="330" y2="430" stroke="#868c92" stroke-width="2"/>
      <rect x="228" y="428" width="144" height="20" rx="5" fill="url(#${u}stone)"/><ellipse cx="300" cy="451" rx="110" ry="8" fill="rgba(0,0,0,.18)"/>`;
    // mặt đồng hồ (đĩa đồng)
    b += `<ellipse cx="${cx}" cy="${cy + 16}" rx="${rx}" ry="${ry}" fill="url(#${u}edge)"/><rect x="${cx - rx}" y="${cy}" width="${rx * 2}" height="16" fill="url(#${u}edge)"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${u}brz)" stroke="#7a5716" stroke-width="2"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx * .96}" ry="${ry * .96}" fill="none" stroke="#7a5716" stroke-width="1.5"/>`;
    // vạch giờ + số
    for (let k = 6; k <= 18; k += .5) {
      const a = (k - 12) / 6 * 90 * R, dx = -Math.sin(a), dy = -Math.cos(a), big = k % 1 === 0;
      const p1 = P(dx * (big ? .82 : .88), dy * (big ? .82 : .88)), p2 = P(dx * .95, dy * .95);
      b += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="#4a330b" stroke-width="${big ? 3 : 1.5}"/>`;
      if (big) { const p = P(dx * .7, dy * .7); b += `<text x="${p[0]}" y="${f1(+p[1] + 6)}" font-size="${17 + (1 - dy) * 2}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" fill="#4a330b">${k}</text>`; }
    }
    // bóng của kim
    if (!cloud && !night) {
      const w = .07;
      const t = P(d[0] * .9, d[1] * .9), l = P(-d[1] * w, d[0] * w), r = P(d[1] * w, -d[0] * w), bk = P(0, .45);
      b += `<g clip-path="url(#${u}plate)"><path d="M${l[0]} ${l[1]} L${t[0]} ${t[1]} L${r[0]} ${r[1]} L${bk[0]} ${bk[1]}Z" fill="#24180a" opacity=".7" filter="url(#${u}blur)"/></g>`;
      // tia nắng chiếu tới kim
      const ap = P(0, .55); const apy = +ap[1] - 100;
      b += `<g class="ray">${[-14, 0, 14].map(o2 => `<line x1="${sun[0]}" y1="${sun[1]}" x2="${f1(+ap[0] + o2 * .3)}" y2="${f1(apy + o2)}" stroke="#ffe066" stroke-width="3" stroke-dasharray="8 8" opacity=".85"/>`).join('')}</g>`;
    }
    // kim (tấm tam giác đứng)
    const g0 = P(0, -.02), g1 = P(0, .62), top = [g1[0], f1(+g1[1] - 112)];
    b += `<path d="M${g0[0]} ${g0[1]} L${g1[0]} ${g1[1]} L${top[0]} ${top[1]}Z" fill="#6b4c14"/>
      <path d="M${f1(+g0[0] + 9)} ${g0[1]} L${f1(+g1[0] + 9)} ${g1[1]} L${f1(+top[0] + 9)} ${top[1]}Z" fill="url(#${u}brz)" stroke="#5b3f0e" stroke-width="1.5"/>
      <line x1="${f1(+g0[0] + 9)}" y1="${g0[1]}" x2="${f1(+top[0] + 9)}" y2="${top[1]}" stroke="#fff3c4" stroke-width="2" opacity=".8"/>
      <circle cx="${cx}" cy="${cy}" r="5" fill="#4a330b"/>`;
    if (o.labels !== false) {
      b += `<g font-family="ui-rounded,system-ui,sans-serif" font-weight="800" font-size="18" fill="#1f2459">
        <rect x="${f1(+top[0] + (hour < 12 ? 24 : -94))}" y="${f1(+top[1] - 4)}" width="70" height="30" rx="15" fill="#fff" opacity=".92"/><text x="${f1(+top[0] + (hour < 12 ? 59 : -59))}" y="${f1(+top[1] + 17)}" text-anchor="middle">kim</text>
        <rect x="470" y="392" width="110" height="30" rx="15" fill="#fff" opacity=".92"/><text x="525" y="413" text-anchor="middle">mặt số</text></g>`;
      if (!cloud && !night) b += `<g font-family="ui-rounded,system-ui,sans-serif" font-weight="800" font-size="18" fill="#1f2459"><rect x="${f1(+sun[0] + (hour > 13 ? -170 : 62))}" y="${f1(sun[1] - 15)}" width="108" height="30" rx="15" fill="#fff" opacity=".92"/><text x="${f1(+sun[0] + (hour > 13 ? -116 : 116))}" y="${f1(+sun[1] + 6)}" text-anchor="middle">Mặt Trời</text></g>`;
    }
    return svg('0 0 600 460', b, 'sundial');
  };

  /* ---------- 2. Đồng hồ cát có khung gỗ, cát chảy thật ---------- */
  ART.hourglass = function (o) {
    o = o || {}; const u = 'hg' + (++uid), dur = (o.dur || 10) + 's';
    const glass = 'M64 40 C64 118 104 140 104 160 C104 180 64 202 64 280 L156 280 C156 202 116 180 116 160 C116 140 156 118 156 40 Z';
    const anim = (attr, from, to) => o.still ? '' : `<animate attributeName="${attr}" from="${from}" to="${to}" dur="${dur}" repeatCount="indefinite"/>`;
    const b = `<defs><linearGradient id="${u}w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b3a17"/><stop offset=".4" stop-color="#c47a3c"/><stop offset=".7" stop-color="#9a5524"/><stop offset="1" stop-color="#5a2f11"/></linearGradient>
      <linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d58e"/><stop offset="1" stop-color="#d9a24a"/></linearGradient>
      <linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d7eefc" stop-opacity=".55"/><stop offset=".3" stop-color="#ffffff" stop-opacity=".25"/><stop offset="1" stop-color="#b8daf2" stop-opacity=".5"/></linearGradient>
      <clipPath id="${u}c"><path d="${glass}"/></clipPath></defs>
      <ellipse cx="110" cy="312" rx="96" ry="8" fill="rgba(0,0,0,.18)"/>
      <rect x="28" y="56" width="10" height="210" rx="5" fill="url(#${u}w)" opacity=".55"/>
      <g clip-path="url(#${u}c)">
        <rect x="60" y="${o.still ? 100 : 70}" width="100" height="160" fill="url(#${u}s)">${anim('y', 70, 160)}</rect>
        <rect x="60" y="158" width="100" height="10" fill="url(#${u}g)"/>
        <rect x="60" y="160" width="100" height="5" fill="#fff" opacity="0"/>
        <path d="M60 282 L60 262 Q110 ${o.still ? 220 : 270} 160 262 L160 282Z" fill="url(#${u}s)">${o.still ? '' : `<animate attributeName="d" values="M60 282 L60 278 Q110 274 160 278 L160 282Z;M60 282 L60 250 Q110 196 160 250 L160 282Z" dur="${dur}" repeatCount="indefinite"/>`}</path>
        <line x1="110" y1="160" x2="110" y2="282" stroke="#e2b25e" stroke-width="3" stroke-dasharray="3 4">${o.still ? '' : '<animate attributeName="stroke-dashoffset" from="0" to="-14" dur=".4s" repeatCount="indefinite"/>'}</line>
      </g>
      <path d="${glass}" fill="url(#${u}g)" stroke="#8fb6d1" stroke-width="2.5"/>
      <path d="M74 50 C74 110 94 130 98 148" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <path d="M74 272 C74 230 88 200 96 186" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>
      ${[30, 182].map(x => `<g><rect x="${x}" y="40" width="10" height="240" fill="url(#${u}w)"/><ellipse cx="${x + 5}" cy="70" rx="9" ry="6" fill="url(#${u}w)"/><ellipse cx="${x + 5}" cy="160" rx="10" ry="8" fill="url(#${u}w)"/><ellipse cx="${x + 5}" cy="250" rx="9" ry="6" fill="url(#${u}w)"/></g>`).join('')}
      <rect x="14" y="16" width="192" height="26" rx="8" fill="url(#${u}w)" stroke="#4a250c" stroke-width="2"/><rect x="22" y="10" width="176" height="10" rx="5" fill="#a8622d"/>
      <rect x="14" y="278" width="192" height="26" rx="8" fill="url(#${u}w)" stroke="#4a250c" stroke-width="2"/><rect x="22" y="300" width="176" height="10" rx="5" fill="#7c4219"/>`;
    return svg('0 0 220 320', b, 'hourglass');
  };

  /* ---------- 3. Đồng hồ điện tử để bàn (giống SGK) ---------- */
  ART.digital = function (o) {
    o = o || {}; const u = 'dg' + (++uid), t = o.time || '12:00';
    const b = `<defs><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4d55"/><stop offset=".12" stop-color="#25272c"/><stop offset="1" stop-color="#0f1013"/></linearGradient>
      <linearGradient id="${u}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9ecea"/><stop offset="1" stop-color="#c9cfcb"/></linearGradient></defs>
      <ellipse cx="170" cy="196" rx="150" ry="9" fill="rgba(0,0,0,.2)"/>
      <rect x="14" y="16" width="312" height="172" rx="26" fill="url(#${u}b)"/><rect x="18" y="20" width="304" height="10" rx="5" fill="#fff" opacity=".12"/>
      <rect x="32" y="36" width="276" height="134" rx="10" fill="url(#${u}l)" stroke="#111" stroke-width="3"/>
      ${seg7(t, 44, 58, 40, 92, '#151515', 'rgba(0,0,0,.05)')}
      <rect x="232" y="44" width="68" height="44" rx="4" fill="none"/>
      <text x="300" y="60" text-anchor="end" font-family="ui-monospace,monospace" font-weight="bold" font-size="16" fill="#222">${o.date || '6/09'}</text>
      <text x="300" y="160" text-anchor="end" font-family="ui-monospace,monospace" font-weight="bold" font-size="20" fill="#222">${o.temp || '23°C'}</text>
      <rect x="60" y="186" width="34" height="10" rx="3" fill="#111"/><rect x="246" y="186" width="34" height="10" rx="3" fill="#111"/>`;
    return svg('0 0 340 210', b, 'digital');
  };

  /* ---------- 4. Đồng hồ đeo tay dây da ---------- */
  ART.wristwatch = function (o) {
    o = o || {}; const u = 'ww' + (++uid);
    const strap = (y, hgt, holes) => `<path d="M64 ${y} h72 v${hgt} q0 ${holes ? 16 : -16} -36 ${holes ? 16 : -16} q-36 0 -36 ${holes ? -16 : 16}z" fill="url(#${u}s)"/>
      <path d="M70 ${y} v${hgt - 4}" stroke="#d6b48a" stroke-width="1.5" stroke-dasharray="5 4" fill="none"/><path d="M130 ${y} v${hgt - 4}" stroke="#d6b48a" stroke-width="1.5" stroke-dasharray="5 4" fill="none"/>
      ${holes ? [0, 1, 2, 3].map(k => `<ellipse cx="100" cy="${y + 24 + k * 18}" rx="4" ry="3" fill="#2a160b"/>`).join('') : ''}`;
    const b = `<defs><linearGradient id="${u}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2d1a0e"/><stop offset=".5" stop-color="#4a2b17"/><stop offset="1" stop-color="#24140a"/></linearGradient>
      <linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1d0"/><stop offset=".45" stop-color="#e8c27a"/><stop offset="1" stop-color="#a87a2a"/></linearGradient>
      <radialGradient id="${u}f" cx=".4" cy=".35"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eef0f2"/></radialGradient></defs>
      ${strap(0, 96, false)}${strap(224, 96, true)}
      <rect x="70" y="30" width="60" height="16" rx="4" fill="none" stroke="#cfd3d8" stroke-width="5"/><rect x="96" y="26" width="5" height="26" fill="#cfd3d8"/>
      <rect x="168" y="148" width="16" height="24" rx="4" fill="url(#${u}g)" stroke="#8a6420"/>
      <circle cx="100" cy="160" r="72" fill="url(#${u}g)" stroke="#8a6420" stroke-width="2"/><circle cx="100" cy="160" r="63" fill="url(#${u}f)" stroke="#b08a43" stroke-width="2"/>
      ${dialTicks(100, 160, 60, { col: '#2b2b2b', nums: ['12', '', '', '3', '', '', '6', '', '', '9', '', ''], numR: .68, fs: .2 })}
      ${hands(100, 160, 60, o.h == null ? 10 : o.h, o.m == null ? 10 : o.m, o.s == null ? 35 : o.s)}
      <path d="M52 120 A62 62 0 0 1 120 100" fill="none" stroke="#fff" stroke-width="6" opacity=".6" stroke-linecap="round"/>`;
    return svg('0 0 200 330', b, 'wrist');
  };

  /* ---------- 5. Đồng hồ bỏ túi có dây xích ---------- */
  ART.pocket = function (o) {
    o = o || {}; const u = 'pw' + (++uid);
    let chain = ''; for (let i = 0; i < 16; i++) { const x = 20 + i * 6.5, y = 40 + Math.sin(i / 15 * Math.PI) * 34 - i * 1.2; chain += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="5" ry="3.2" fill="none" stroke="#c9a24a" stroke-width="2.2" transform="rotate(${i * 9} ${f1(x)} ${f1(y)})"/>`; }
    const b = `<defs><linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c2"/><stop offset=".45" stop-color="#e2b54f"/><stop offset="1" stop-color="#9a6d16"/></linearGradient>
      <radialGradient id="${u}f" cx=".4" cy=".35"><stop offset="0" stop-color="#fffdf5"/><stop offset="1" stop-color="#f1e6cc"/></radialGradient></defs>
      ${chain}<circle cx="128" cy="28" r="17" fill="none" stroke="url(#${u}g)" stroke-width="6"/><rect x="118" y="42" width="20" height="22" rx="5" fill="url(#${u}g)" stroke="#8a6420"/>
      <circle cx="128" cy="160" r="96" fill="url(#${u}g)" stroke="#8a6420" stroke-width="2"/><circle cx="128" cy="160" r="84" fill="none" stroke="#a37a26" stroke-width="3"/>
      <circle cx="128" cy="160" r="78" fill="url(#${u}f)"/>
      ${dialTicks(128, 160, 76, { col: '#3b2a10', nums: ['12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'], numR: .74, fs: .15 })}
      <circle cx="128" cy="200" r="15" fill="none" stroke="#7a5a20" stroke-width="1.5"/><line x1="128" y1="200" x2="136" y2="190" stroke="#3b2a10" stroke-width="2"/>
      ${hands(128, 160, 76, o.h == null ? 1 : o.h, o.m == null ? 50 : o.m, null, '#3b2a10')}
      <path d="M62 116 A80 80 0 0 1 150 84" fill="none" stroke="#fff" stroke-width="7" opacity=".55" stroke-linecap="round"/>`;
    return svg('0 0 240 270', b, 'pocket');
  };

  /* ---------- 6. Đồng hồ quả lắc (tủ gỗ) – quả lắc đung đưa ---------- */
  ART.pendulum = function (o) {
    o = o || {}; const u = 'pd' + (++uid);
    const b = `<defs><linearGradient id="${u}w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4b1c0c"/><stop offset=".35" stop-color="#8c3a18"/><stop offset=".65" stop-color="#7a3014"/><stop offset="1" stop-color="#3e160a"/></linearGradient>
      <linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c2"/><stop offset=".5" stop-color="#d9a842"/><stop offset="1" stop-color="#8c6216"/></linearGradient>
      <linearGradient id="${u}gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient></defs>
      <ellipse cx="90" cy="452" rx="80" ry="8" fill="rgba(0,0,0,.2)"/>
      <path d="M22 54 Q90 -6 158 54 V64 H22Z" fill="url(#${u}w)"/><circle cx="90" cy="14" r="8" fill="url(#${u}g)"/><rect x="18" y="62" width="144" height="12" rx="3" fill="#5e230e"/>
      <rect x="24" y="74" width="132" height="118" rx="6" fill="url(#${u}w)"/>
      <circle cx="90" cy="133" r="50" fill="url(#${u}g)"/><circle cx="90" cy="133" r="43" fill="#fbf6e9"/>
      ${dialTicks(90, 133, 41, { col: '#2b1a0a', nums: ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'], numR: .7, fs: .15 })}
      ${hands(90, 133, 41, o.h == null ? 3 : o.h, o.m == null ? 0 : o.m, null, '#1d1208')}
      <rect x="30" y="192" width="120" height="12" rx="3" fill="#5e230e"/>
      <rect x="36" y="204" width="108" height="196" rx="6" fill="url(#${u}w)"/>
      <rect x="48" y="214" width="84" height="176" rx="40" fill="#2a0f06"/>
      <line x1="62" y1="214" x2="62" y2="300" stroke="#c9a24a" stroke-width="1.5"/><rect x="55" y="300" width="14" height="44" rx="4" fill="url(#${u}g)"/>
      <line x1="118" y1="214" x2="118" y2="276" stroke="#c9a24a" stroke-width="1.5"/><rect x="111" y="276" width="14" height="44" rx="4" fill="url(#${u}g)"/>
      <g class="swing" style="transform-origin:90px 216px"><line x1="90" y1="216" x2="90" y2="352" stroke="url(#${u}g)" stroke-width="4"/><circle cx="90" cy="356" r="17" fill="url(#${u}g)" stroke="#8c6216" stroke-width="2"/><circle cx="85" cy="351" r="5" fill="#fff" opacity=".6"/></g>
      <rect x="48" y="214" width="84" height="176" rx="40" fill="url(#${u}gl)" stroke="#c9a24a" stroke-width="3"/>
      <rect x="26" y="400" width="128" height="40" rx="5" fill="url(#${u}w)"/><rect x="20" y="436" width="140" height="10" rx="3" fill="#4b1c0c"/>`;
    return svg('0 0 180 462', b, 'pendulum');
  };

  /* ---------- 7. Đồng hồ bấm giây kim (Hình 7.1d) ---------- */
  ART.stopwatch = function (o) {
    o = o || {}; const u = 'sw' + (++uid);
    let ticks = '';
    for (let i = 0; i < 60; i++) { const a = i * 6 * R, big = i % 5 === 0, r1 = big ? 72 : 78; ticks += `<line x1="${f1(120 + Math.sin(a) * r1)}" y1="${f1(170 - Math.cos(a) * r1)}" x2="${f1(120 + Math.sin(a) * 84)}" y2="${f1(170 - Math.cos(a) * 84)}" stroke="#222" stroke-width="${big ? 2.6 : 1}"/>`; }
    for (let i = 5; i <= 60; i += 5) { const a = i * 6 * R; ticks += `<text x="${f1(120 + Math.sin(a) * 60)}" y="${f1(170 - Math.cos(a) * 60 + 5)}" text-anchor="middle" font-size="13" font-weight="bold" font-family="system-ui,sans-serif" fill="${i % 15 ? '#222' : '#c0262d'}">${i}</text>`; }
    const s = o.s == null ? 12 : o.s, run = !!o.run;
    const b = `<defs><linearGradient id="${u}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#c8ccd2"/><stop offset=".7" stop-color="#eef0f3"/><stop offset="1" stop-color="#8e949c"/></linearGradient></defs>
      <ellipse cx="120" cy="290" rx="80" ry="7" fill="rgba(0,0,0,.18)"/>
      <circle cx="120" cy="24" r="16" fill="none" stroke="url(#${u}m)" stroke-width="7"/><rect x="108" y="38" width="24" height="26" rx="4" fill="url(#${u}m)" stroke="#7d838a"/><rect x="104" y="34" width="32" height="10" rx="4" fill="url(#${u}m)" stroke="#7d838a"/>
      <g transform="rotate(-40 120 170)"><rect x="112" y="54" width="16" height="22" rx="4" fill="url(#${u}m)" stroke="#7d838a"/></g>
      <g transform="rotate(40 120 170)"><rect x="112" y="54" width="16" height="22" rx="4" fill="url(#${u}m)" stroke="#7d838a"/></g>
      <circle cx="120" cy="170" r="104" fill="url(#${u}m)" stroke="#6f757c" stroke-width="2"/><circle cx="120" cy="170" r="92" fill="#fafafa" stroke="#9aa0a6" stroke-width="3"/>
      ${ticks}
      <circle cx="120" cy="132" r="17" fill="none" stroke="#444" stroke-width="1.3"/><text x="120" y="124" font-size="7" text-anchor="middle" fill="#444">30</text><line x1="120" y1="132" x2="126" y2="122" stroke="#222" stroke-width="2"/>
      <g ${run ? 'class="spin-sec"' : ''} style="transform-origin:120px 170px;${run ? '' : `transform:rotate(${s * 6}deg)`}"><line x1="120" y1="186" x2="120" y2="92" stroke="#c0262d" stroke-width="3" stroke-linecap="round"/><circle cx="120" cy="170" r="6" fill="#c0262d"/></g>
      <path d="M44 128 A86 86 0 0 1 140 82" fill="none" stroke="#fff" stroke-width="8" opacity=".7" stroke-linecap="round"/>
      ${o.labels ? `<g font-family="ui-rounded,system-ui,sans-serif" font-weight="800" font-size="15" fill="#1f2459"><text x="150" y="14">Bắt đầu / Dừng</text><text x="0" y="62">Đặt lại</text></g>` : ''}`;
    return svg('0 0 260 300', b, 'stopwatch');
  };

  /* ---------- 8. Đồng hồ bấm giây điện tử (Hình 7.2) ---------- */
  ART.stopwatchDigital = function (o) {
    o = o || {}; const u = 'sd' + (++uid), t = o.time || '0:00.00';
    const btn = (x, lbl, col, side) => `<rect x="${x}" y="14" width="44" height="26" rx="8" fill="${col}" stroke="#111" stroke-width="2"/>${o.labels ? `<text x="${x + 22}" y="${side}" text-anchor="middle" font-family="ui-rounded,system-ui,sans-serif" font-weight="800" font-size="16" fill="#1f2459">${lbl}</text>` : ''}`;
    const b = `<defs><linearGradient id="${u}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b3e46"/><stop offset=".5" stop-color="#16181c"/><stop offset="1" stop-color="#050506"/></linearGradient>
      <linearGradient id="${u}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe4dc"/><stop offset="1" stop-color="#b9c2b5"/></linearGradient></defs>
      ${btn(44, 'Đặt lại', '#3a3d44', -4)}${btn(212, 'Bắt đầu / Dừng', '#3a3d44', -4)}
      <rect x="138" y="2" width="24" height="30" rx="8" fill="none" stroke="#222" stroke-width="6"/>
      <rect x="20" y="30" width="260" height="230" rx="80" fill="url(#${u}b)"/>
      <path d="M50 92 A120 120 0 0 1 250 92" fill="none" stroke="#e33b3b" stroke-width="6"/><path d="M70 74 A100 100 0 0 1 120 56" fill="none" stroke="#f6c343" stroke-width="6"/><path d="M180 56 A100 100 0 0 1 230 74" fill="none" stroke="#3b7be3" stroke-width="6"/>
      <rect x="52" y="106" width="196" height="84" rx="12" fill="url(#${u}l)" stroke="#000" stroke-width="3"/>
      ${seg7(t, 62, 124, 24, 50, '#141414', 'rgba(0,0,0,.05)')}
      <circle cx="150" cy="222" r="14" fill="#2a2d33" stroke="#000"/><text x="150" y="250" text-anchor="middle" font-size="11" fill="#9aa0a6" font-family="system-ui">CHẾ ĐỘ</text>
      <path d="M60 60 A90 90 0 0 1 110 44" fill="none" stroke="#fff" stroke-width="5" opacity=".25" stroke-linecap="round"/>`;
    return svg('0 -24 300 294', b, 'swd');
  };

  /* ---------- 9. Trái tim và điện tim: hai nhịp cách nhau 0,8 s ---------- */
  ART.heart = function () {
    const u = 'ht' + (++uid);
    const ecg = 'M0 150 H40 l8 -6 l8 6 h12 l6 14 l10 -80 l10 84 l6 -18 h20 q10 -16 20 0 H200 l8 -6 l8 6 h12 l6 14 l10 -80 l10 84 l6 -18 h20 q10 -16 20 0 H360 l8 -6 l8 6 h12 l6 14 l10 -80 l10 84 l6 -18 h20 q10 -16 20 0 H520';
    const b = `<defs><radialGradient id="${u}r" cx=".35" cy=".3"><stop offset="0" stop-color="#ff9a9a"/><stop offset=".6" stop-color="#e23b4a"/><stop offset="1" stop-color="#a3172a"/></radialGradient></defs>
      <rect width="520" height="260" rx="20" fill="#0f2430"/>
      ${Array.from({ length: 13 }, (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="260" stroke="#1e4a5c" stroke-width="1"/>`).join('')}${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${i * 40}" x2="520" y2="${i * 40}" stroke="#1e4a5c" stroke-width="1"/>`).join('')}
      <path d="${ecg}" fill="none" stroke="#38f28a" stroke-width="3.5" stroke-linejoin="round" class="ecg"/>
      <g font-family="ui-rounded,system-ui,sans-serif" font-weight="900"><line x1="84" y1="214" x2="244" y2="214" stroke="#ffe58a" stroke-width="3"/><path d="M84 214 l12 -7 v14z M244 214 l-12 -7 v14z" fill="#ffe58a"/>
        <rect x="124" y="226" width="80" height="28" rx="8" fill="#ffe58a"/><text x="164" y="247" text-anchor="middle" font-size="20" fill="#1f2459">0,8 s</text></g>
      <g class="beat" style="transform-origin:440px 60px"><path d="M440 96 C400 66 392 40 410 28 C424 18 436 26 440 36 C444 26 456 18 470 28 C488 40 480 66 440 96Z" fill="url(#${u}r)"/><path d="M414 36 q6 -8 14 -4" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/></g>`;
    return svg('0 0 520 260', b, 'heartart');
  };

  /* ---------- 10. Mắt chớp: khoảng 0,1 s ---------- */
  ART.eye = function () {
    const u = 'ey' + (++uid);
    const b = `<defs><radialGradient id="${u}i" cx=".5" cy=".5"><stop offset="0" stop-color="#2a1408"/><stop offset=".35" stop-color="#5b3416"/><stop offset=".8" stop-color="#8a5a2b"/><stop offset="1" stop-color="#3b2010"/></radialGradient>
      <clipPath id="${u}c"><path d="M40 130 Q200 20 360 130 Q200 240 40 130Z"/></clipPath></defs>
      <rect width="400" height="260" rx="20" fill="#f7d9c4"/>
      <path d="M30 70 Q200 -10 370 70" fill="none" stroke="#5a3a22" stroke-width="12" stroke-linecap="round"/>
      <path d="M40 130 Q200 20 360 130 Q200 240 40 130Z" fill="#fff" stroke="#b07a5a" stroke-width="3"/>
      <g clip-path="url(#${u}c)"><circle cx="200" cy="130" r="58" fill="url(#${u}i)"/><circle cx="200" cy="130" r="24" fill="#0a0503"/><circle cx="182" cy="112" r="10" fill="#fff" opacity=".9"/>
        <rect class="lid" x="30" y="10" width="340" height="125" fill="#f0c6a8"/></g>
      ${Array.from({ length: 9 }, (_, i) => { const x = 70 + i * 32, y = 130 - Math.sin((i + 1) / 10 * Math.PI) * 76; return `<line x1="${x}" y1="${f1(y)}" x2="${x - 6 + i * 1.5}" y2="${f1(y - 22)}" stroke="#2b1a10" stroke-width="3" stroke-linecap="round"/>`; }).join('')}
      <g font-family="ui-rounded,system-ui,sans-serif" font-weight="900"><rect x="150" y="214" width="100" height="32" rx="10" fill="#ffe58a"/><text x="200" y="237" text-anchor="middle" font-size="22" fill="#1f2459">0,1 s</text></g>`;
    return svg('0 0 400 260', b, 'eyeart');
  };

  /* ---------- 11. Tia chớp trên bầu trời giông: khoảng 0,32 s ---------- */
  ART.lightning = function () {
    const b = `<rect width="420" height="280" rx="20" fill="#1b2140"/><rect class="flash" width="420" height="280" rx="20" fill="#e8ecff"/>
      <g fill="#3c4266"><ellipse cx="90" cy="50" rx="90" ry="40"/><ellipse cx="200" cy="40" rx="100" ry="46"/><ellipse cx="330" cy="54" rx="100" ry="42"/></g>
      <g fill="#2b3052"><ellipse cx="150" cy="70" rx="80" ry="26"/><ellipse cx="290" cy="76" rx="90" ry="26"/></g>
      <path class="bolt" d="M232 76 L196 150 L226 150 L190 236 L262 132 L230 132 L258 76Z" fill="#fff36b" stroke="#ffd000" stroke-width="3"/>
      <path d="M0 250 L40 228 L70 240 L110 214 L150 236 L200 222 L240 240 L290 210 L330 232 L380 220 L420 236 V280 H0Z" fill="#0c0f22"/>
      <g fill="#ffd76b">${[60, 120, 300, 350].map(x => `<rect x="${x}" y="250" width="10" height="10"/>`).join('')}</g>
      <g font-family="ui-rounded,system-ui,sans-serif" font-weight="900"><rect x="290" y="140" width="110" height="34" rx="10" fill="#ffe58a"/><text x="345" y="164" text-anchor="middle" font-size="22" fill="#1f2459">0,32 s</text></g>`;
    return svg('0 0 420 280', b, 'boltart');
  };

  /* ---------- 12. Đêm xưa, điểm canh bằng trống: 1 canh = 2 h ---------- */
  ART.canh = function () {
    const u = 'cn' + (++uid);
    const b = `<defs><linearGradient id="${u}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1035"/><stop offset="1" stop-color="#3a3f7a"/></linearGradient>
      <linearGradient id="${u}d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b1d0f"/><stop offset=".5" stop-color="#b5401f"/><stop offset="1" stop-color="#5a170c"/></linearGradient></defs>
      <rect width="460" height="300" rx="20" fill="url(#${u}n)"/>
      ${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 97) % 460}" cy="${(i * 53) % 150}" r="${i % 4 ? 1.2 : 2.2}" fill="#fff" opacity=".8"/>`).join('')}
      <circle cx="380" cy="60" r="32" fill="#fff6c8"/><circle cx="370" cy="52" r="6" fill="#efe3a8"/><circle cx="392" cy="70" r="4" fill="#efe3a8"/>
      <path d="M0 230 Q230 200 460 230 V300 H0Z" fill="#1b2a1c"/>
      <path d="M40 228 L110 160 L180 228Z" fill="#c9a256"/><path d="M40 228 L110 160 L180 228" fill="none" stroke="#8a6a2a" stroke-width="4"/><rect x="58" y="226" width="104" height="46" fill="#7a4e2a"/><rect x="96" y="238" width="28" height="34" fill="#ffd76b"/>
      <rect x="250" y="190" width="8" height="80" fill="#4a2a12"/><rect x="346" y="190" width="8" height="80" fill="#4a2a12"/><rect x="246" y="186" width="112" height="8" rx="3" fill="#5a3416"/>
      <ellipse cx="302" cy="218" rx="38" ry="28" fill="url(#${u}d)"/><ellipse cx="270" cy="218" rx="7" ry="27" fill="#e9d3a6" stroke="#5a170c" stroke-width="2"/>
      <line x1="230" y1="186" x2="258" y2="212" stroke="#d9b98a" stroke-width="6" stroke-linecap="round" class="drumstick"/>
      <line x1="420" y1="160" x2="420" y2="272" stroke="#3a2a12" stroke-width="5"/><path d="M420 160 q20 0 20 16" fill="none" stroke="#3a2a12" stroke-width="4"/><ellipse cx="440" cy="190" rx="13" ry="16" fill="#ff5a3c"/><ellipse cx="440" cy="190" rx="7" ry="9" fill="#ffd76b"/>
      <g font-family="ui-rounded,system-ui,sans-serif" font-weight="900"><rect x="20" y="20" width="200" height="36" rx="10" fill="#ffe58a"/><text x="120" y="45" text-anchor="middle" font-size="21" fill="#1f2459">1 canh = 2 h</text></g>`;
    return svg('0 0 460 300', b, 'canhart');
  };

  /* ---------- 13. Lớp học nhìn từ trên: đi một vòng, đếm thầm ---------- */
  ART.classroom = function () {
    const loop = 'M60 70 H400 V300 H60 Z';
    let desks = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { const x = 110 + c * 160, y = 120 + r * 56; desks += `<rect x="${x}" y="${y}" width="120" height="30" rx="5" fill="#c58a4a" stroke="#7a4e22" stroke-width="2"/><rect x="${x + 14}" y="${y + 34}" width="26" height="12" rx="3" fill="#6a8fd0"/><rect x="${x + 80}" y="${y + 34}" width="26" height="12" rx="3" fill="#6a8fd0"/>`; }
    const b = `<rect width="460" height="360" rx="18" fill="#f3e3c3"/>${Array.from({ length: 12 }, (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="360" stroke="#e6d2ac"/>`).join('')}
      <rect x="120" y="12" width="220" height="26" rx="4" fill="#2f6b4a" stroke="#5a3a1a" stroke-width="4"/><rect x="188" y="46" width="84" height="22" rx="4" fill="#9b5e2a"/>
      ${desks}<rect x="420" y="150" width="30" height="70" fill="#9b5e2a"/><text x="435" y="140" font-size="11" text-anchor="middle" fill="#5a3a1a" font-family="system-ui">cửa</text>
      <path d="${loop}" fill="none" stroke="#e0567a" stroke-width="4" stroke-dasharray="10 10"/>
      <path d="M60 110 l-8 14 h16z" fill="#e0567a"/>
      <g><text font-size="34" text-anchor="middle" dominant-baseline="central">🚶</text><animateMotion dur="12s" repeatCount="indefinite" path="${loop}"/></g>
      <g font-family="ui-rounded,system-ui,sans-serif" font-weight="800"><rect x="150" y="314" width="160" height="34" rx="17" fill="#fff" stroke="#e0567a" stroke-width="2"/><text x="230" y="337" text-anchor="middle" font-size="17" fill="#1f2459">1 giây, 2 giây...</text></g>`;
    return svg('0 0 460 360', b, 'classart');
  };

  /* ---------- 14. Đường chạy thi có trọng tài bấm giây ---------- */
  ART.race = function () {
    let chk = ''; for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++) chk += `<rect x="${380 + j * 10}" y="${90 + i * 15}" width="10" height="15" fill="${(i + j) % 2 ? '#fff' : '#111'}"/>`;
    const b = `<rect width="480" height="300" rx="18" fill="#7ec77a"/><rect x="0" y="80" width="480" height="190" fill="#d9573b"/>
      ${[80, 127, 174, 221, 268].map(y => `<line x1="0" y1="${y}" x2="480" y2="${y}" stroke="#fff" stroke-width="3"/>`).join('')}${chk}
      ${[0, 1, 2, 3].map(k => `<g><g transform="scale(-1 1)"><text x="-40" y="${120 + k * 47}" font-size="40">🏃</text></g><animateTransform attributeName="transform" type="translate" from="${20 + k * 6} 0" to="${330 + k * 18} 0" dur="${3.4 + k * .35}s" repeatCount="indefinite"/></g>`).join('')}
      <rect x="410" y="20" width="60" height="56" rx="10" fill="#fff"/><text x="440" y="60" text-anchor="middle" font-size="34">⏱️</text>
      <g font-family="ui-rounded,system-ui,sans-serif" font-weight="800"><rect x="20" y="22" width="190" height="34" rx="17" fill="#fff"/><text x="115" y="45" text-anchor="middle" font-size="17" fill="#1f2459">Vạch đích ➜ bấm Dừng</text></g>`;
    return svg('0 0 480 300', b, 'raceart');
  };

  /* ---------- 15. Bậc thang đơn vị thời gian ---------- */
  ART.units = function () {
    const st = [['giây', 's', ''], ['phút', 'min', '= 60 s'], ['giờ', 'h', '= 60 phút'], ['ngày', '', '= 24 giờ'], ['tháng', '', '≈ 30 ngày'], ['năm', '', '= 12 tháng'], ['thế kỉ', '', '= 100 năm']];
    const col = ['#ffe58a', '#ffd0a6', '#f6b4cf', '#c6b6f7', '#9ccaf9', '#a9dfb0', '#f9c784'];
    let b = '<rect width="700" height="330" rx="18" fill="#fffaf0"/>';
    st.forEach((s, i) => {
      const w = 96, x = 10 + i * 98, hh = 70 + i * 34, y = 316 - hh;
      b += `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="10" fill="${col[i]}" stroke="#1f2459" stroke-width="2"/>
        <text x="${x + w / 2}" y="${y + 28}" text-anchor="middle" font-family="ui-rounded,system-ui,sans-serif" font-weight="900" font-size="21" fill="#1f2459">${s[0]}</text>
        ${s[1] ? `<text x="${x + w / 2}" y="${y + 52}" text-anchor="middle" font-family="ui-rounded,system-ui,sans-serif" font-weight="900" font-size="20" fill="#c2477e">(${s[1]})</text>` : ''}
        ${s[2] ? `<text x="${x + w / 2}" y="${y + (s[1] ? 76 : 54)}" text-anchor="middle" font-family="ui-rounded,system-ui,sans-serif" font-weight="700" font-size="14" fill="#1f2459">${s[2]}</text>` : ''}`;
    });
    b += `<text x="60" y="40" font-family="ui-rounded,system-ui,sans-serif" font-weight="900" font-size="20" fill="#1f2459">ngắn</text><text x="640" y="40" text-anchor="end" font-family="ui-rounded,system-ui,sans-serif" font-weight="900" font-size="20" fill="#1f2459">dài</text>
      <line x1="120" y1="34" x2="560" y2="34" stroke="#1f2459" stroke-width="3"/><path d="M560 34 l-14 -8 v16z" fill="#1f2459"/>
      <rect x="10" y="200" width="96" height="116" rx="10" fill="none" stroke="#e0567a" stroke-width="5" stroke-dasharray="8 6"/><text x="58" y="194" text-anchor="middle" font-family="ui-rounded,system-ui,sans-serif" font-weight="900" font-size="15" fill="#e0567a">cơ bản</text>`;
    return svg('0 0 700 330', b, 'unitsart');
  };

  /* ---------- 16. Một số thao tác sai với đồng hồ bấm giây ---------- */
  ART.swMistake = function (o) {
    o = o || {}; const kind = o.kind || 'reset';
    const inner = kind === 'reset' ? ART.stopwatchDigital({ time: '0:03.20' }) : ART.stopwatchDigital({ time: kind === 'late' ? '0:12.90' : '0:09.10' });
    return `<div class="mistake-art">${inner}<div class="xmark">✖</div></div>`;
  };

  ART.draw = (name, o) => ART[name] ? ART[name](o || {}) : '';
  window.ART = ART;
})();
