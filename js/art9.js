/* Hình minh hoạ chi tiết – Năng lượng (Bài 46–51) */
(function () {
  'use strict';
  const ART = window.ART, T = ART.T, B = window.ART_BIO;
  const svg = (vb, body, cls) => `<svg class="art ${cls || ''}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
  const bg = (w, h, c) => `<rect width="${w}" height="${h}" rx="18" fill="${c || '#fffaf0'}"/>`;
  const at = (x, y, s, body) => `<g transform="translate(${x},${y}) scale(${s || 1})">${body}</g>`;
  const panel = (x, y, w, hh, c) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="14" fill="${c || '#fff'}"/>`;
  const lab = (x, y, s, fs, col) => { fs = fs || 15; const w = s.length * fs * .56 + 22; return `<rect x="${x - w / 2}" y="${y - fs - 3}" width="${w}" height="${fs + 12}" rx="${(fs + 12) / 2}" fill="#fff" opacity=".95" stroke="#dfe2f5"/>${T(x, y, s, fs, col)}`; };
  const grid = (items, cols, cw, ch) => items.map(([name, body, c], i) => { const x = (i % cols) * cw, y = Math.floor(i / cols) * ch, fs = Math.max(11, Math.min(15, Math.floor((cw - 22) / (name.length * .56)))); return `<g transform="translate(${x},${y})">${panel(6, 6, cw - 12, ch - 12, c || '#fff')}<g transform="translate(${cw / 2},${ch / 2 - 10}) scale(${Math.max(.8, Math.min(1.5, cw / 150, (ch - 40) / 110)).toFixed(2)})">${body}</g>${lab(cw / 2, ch - 16, name, fs)}</g>`; }).join('');
  const arrow = (x1, y1, x2, y2, c, w) => { const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - Math.cos(a) * 14, hy = y2 - Math.sin(a) * 14; return `<path d="M${x1} ${y1} L${hx.toFixed(1)} ${hy.toFixed(1)}" stroke="${c || '#4a4f86'}" stroke-width="${w || 4}"/><path d="M${x2} ${y2} L${(hx + Math.sin(a) * 9).toFixed(1)} ${(hy - Math.cos(a) * 9).toFixed(1)} L${(hx - Math.sin(a) * 9).toFixed(1)} ${(hy + Math.cos(a) * 9).toFixed(1)}z" fill="${c || '#4a4f86'}"/>`; };
  const K = c => B.kid(c || '#3fa7f0');

  /* ---- Biểu tượng dùng chung ---- */
  const I = {};
  I.sun = (r) => { r = r || 26; return `<g>${Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return `<path d="M${(Math.cos(a) * (r + 6)).toFixed(1)} ${(Math.sin(a) * (r + 6)).toFixed(1)} L${(Math.cos(a) * (r + 18)).toFixed(1)} ${(Math.sin(a) * (r + 18)).toFixed(1)}" stroke="#f5a623" stroke-width="5" stroke-linecap="round"/>`; }).join('')}<circle r="${r}" fill="#ffd84a" stroke="#f5a623" stroke-width="4"/></g>`; };
  I.bulb = (on) => `<g>${on ? '<circle cx="0" cy="-14" r="34" fill="#fff3a8" opacity=".7"/>' : ''}<circle cx="0" cy="-14" r="20" fill="${on ? '#ffe45c' : '#eef1f6'}" stroke="#c9a000" stroke-width="3"/><path d="M-6 -6 l3 -10 l3 6 l3 -6 l3 10" stroke="#c97a00" stroke-width="2" fill="none"/><rect x="-10" y="4" width="20" height="14" rx="3" fill="#9aa0a6"/><path d="M-10 9 h20 M-10 14 h20" stroke="#6c727a" stroke-width="2"/></g>`;
  I.battery = () => `<g><rect x="-30" y="-14" width="56" height="28" rx="6" fill="#2f9e44" stroke="#1f6f2f" stroke-width="3"/><rect x="26" y="-6" width="6" height="12" rx="2" fill="#1f6f2f"/><rect x="-30" y="-14" width="20" height="28" rx="6" fill="#1f2459"/><path d="M4 -6 v12 M-2 0 h12" stroke="#fff" stroke-width="3"/></g>`;
  I.torch = (on) => `<g>${on ? '<path d="M30 -10 L120 -50 L120 30 L30 10z" fill="#fff3a8" opacity=".8"/>' : ''}<rect x="-50" y="-10" width="60" height="20" rx="6" fill="#3b5f8f"/><path d="M10 -10 L30 -18 V18 L10 10z" fill="#5b8fb0"/><rect x="-30" y="-14" width="10" height="6" rx="2" fill="#e74c3c"/></g>`;
  I.fan = (spin) => `<g><path d="M0 0 V60" stroke="#6c727a" stroke-width="6"/><rect x="-26" y="58" width="52" height="10" rx="5" fill="#6c727a"/><circle r="40" fill="none" stroke="#9aa0a6" stroke-width="3"/><g class="${spin ? 'spin' : ''}">${[0, 120, 240].map(a => `<path d="M0 0 q22 -10 30 -30 q-24 -4 -30 30z" fill="#3fa7f0" transform="rotate(${a})"/>`).join('')}</g><circle r="7" fill="#1f2459"/></g>`;
  I.pinwheel = (spin, c) => `<g><path d="M0 0 V80" stroke="#8a5a2b" stroke-width="5"/><g class="${spin ? 'spin' : ''}">${[0, 90, 180, 270].map((a, k) => `<path d="M0 0 L0 -36 L22 -22z" fill="${['#e74c3c', '#ffd84a', '#3fa7f0', '#5cb85c'][k]}" transform="rotate(${a})"/>`).join('')}</g><circle r="5" fill="#1f2459"/></g>`;
  I.turbine = (spin) => `<g><path d="M-6 0 L-10 150 H10 L6 0z" fill="#e9eef5" stroke="#9aa0a6" stroke-width="2"/><g class="${spin ? 'spin' : ''}">${[0, 120, 240].map(a => `<path d="M0 0 q6 -40 0 -78 q-8 38 0 78z" fill="#fff" stroke="#9aa0a6" stroke-width="2" transform="rotate(${a})"/>`).join('')}</g><circle r="8" fill="#cfd6e0" stroke="#9aa0a6" stroke-width="2"/></g>`;
  I.flame = (s) => `<g transform="scale(${s || 1})"><path d="M0 0 q-24 -10 -16 -40 q6 12 12 10 q-6 -26 14 -44 q2 22 14 30 q10 18 -4 44z" fill="#ff7a1a"/><path d="M2 -4 q-12 -6 -6 -22 q6 8 10 4 q2 -10 8 -14 q6 18 -12 32z" fill="#ffd84a"/></g>`;
  I.kettle = (steam) => `<g>${steam ? '<g class="rise"><path d="M10 -70 q-10 -14 0 -28 q10 -14 0 -28" stroke="#c9d4e4" stroke-width="5" fill="none"/><path d="M-12 -66 q-10 -12 0 -24" stroke="#c9d4e4" stroke-width="4" fill="none"/></g>' : ''}<path d="M-40 0 q-4 -50 40 -54 q44 4 40 54z" fill="#9aa0a6" stroke="#5a6068" stroke-width="3"/><path d="M38 -30 l28 -18" stroke="#5a6068" stroke-width="7" stroke-linecap="round"/><path d="M-22 -50 q22 -22 44 0" stroke="#1f2459" stroke-width="5" fill="none"/><circle cx="0" cy="-56" r="5" fill="#1f2459"/></g>`;
  I.stove = (fire) => `<g><rect x="-60" y="0" width="120" height="40" rx="6" fill="#4a4f55"/><rect x="-50" y="-6" width="100" height="8" rx="3" fill="#2d2d2d"/>${fire ? [-28, 0, 28].map(x => at(x, -4, .55, I.flame())).join('') : ''}<circle cx="-34" cy="22" r="7" fill="#e74c3c"/><circle cx="34" cy="22" r="7" fill="#9aa0a6"/></g>`;
  I.speaker = (on) => `<g><rect x="-34" y="-50" width="68" height="100" rx="10" fill="#2d2d3a"/><circle cx="0" cy="-22" r="12" fill="#55556a" stroke="#88889a" stroke-width="3"/><circle cx="0" cy="18" r="22" fill="#55556a" stroke="#88889a" stroke-width="4"/><circle cx="0" cy="18" r="8" fill="#1a1a22"/>${on ? '<g class="jig"><path d="M46 -10 q14 28 0 56 M62 -24 q24 42 0 84" stroke="#c2477e" stroke-width="4" fill="none"/></g>' : ''}</g>`;
  I.matches = () => `<g><rect x="-36" y="-10" width="72" height="34" rx="4" fill="#e74c3c" stroke="#8a2a1a" stroke-width="2"/><rect x="-36" y="10" width="72" height="8" fill="#6b3a1a"/><path d="M10 -10 L34 -54" stroke="#e8c07a" stroke-width="5"/><circle cx="35" cy="-56" r="6" fill="#c0392b"/>${at(38, -62, .45, I.flame())}</g>`;
  I.vase = () => `<g><rect x="-60" y="30" width="120" height="10" fill="#a8743e"/><path d="M-60 40 v60 M60 40 v60" stroke="#a8743e" stroke-width="8"/><path d="M-16 30 q-14 -30 4 -48 h24 q18 18 4 48z" fill="#3fa7f0" stroke="#1f6fa8" stroke-width="3"/>${[-12, 0, 12].map((x, k) => `<path d="M${x / 2} -18 L${x} -50" stroke="#2e7d32" stroke-width="3"/><circle cx="${x}" cy="-54" r="8" fill="${['#e74c3c', '#ffd84a', '#c2477e'][k]}"/>`).join('')}</g>`;
  I.ball = (c) => `<g><circle r="18" fill="${c || '#f39c12'}" stroke="#8a4a00" stroke-width="3"/><path d="M-18 0 h36 M0 -18 q10 18 0 36 M0 -18 q-10 18 0 36" stroke="#8a4a00" stroke-width="2" fill="none"/></g>`;
  I.car = (c) => `<g><rect x="-56" y="-30" width="112" height="34" rx="10" fill="${c || '#e74c3c'}"/><path d="M-30 -30 l12 -22 h40 l14 22z" fill="${c || '#e74c3c'}"/><path d="M-22 -32 l9 -16 h14 v16z M7 -32 v-16 h12 l10 16z" fill="#cfe9ff"/><circle cx="-30" cy="6" r="13" fill="#333"/><circle cx="30" cy="6" r="13" fill="#333"/><circle cx="-30" cy="6" r="5" fill="#bbb"/><circle cx="30" cy="6" r="5" fill="#bbb"/></g>`;
  I.solar = () => `<g><path d="M0 0 V40" stroke="#6c727a" stroke-width="6"/><path d="M-50 -40 L50 -40 L40 0 L-60 0z" fill="#1f4f8f" stroke="#0f2f5f" stroke-width="3"/>${[-30, -10, 10, 30].map(x => `<path d="M${x} -40 L${x - 10} 0" stroke="#7fb0e6" stroke-width="1.5"/>`).join('')}<path d="M-55 -20 H45" stroke="#7fb0e6" stroke-width="1.5"/></g>`;
  I.dam = () => `<g><path d="M-70 40 L-50 -40 H-20 L-10 40z" fill="#9aa0a6" stroke="#6c727a" stroke-width="3"/><rect x="-110" y="-30" width="62" height="70" fill="#6fb3e0"/><path d="M-10 30 q30 -10 60 0 q20 6 40 0 V40 H-10z" fill="#6fb3e0"/><rect x="0" y="-6" width="34" height="26" fill="#e9eef5" stroke="#6c727a" stroke-width="2"/><path d="M12 -6 l6 -10 l-2 8 h6 l-8 12 l2 -8z" fill="#ffd84a"/></g>`;
  I.factory = (smoke) => `<g>${smoke ? '<g class="rise"><circle cx="30" cy="-90" r="14" fill="#7a7f88" opacity=".7"/><circle cx="44" cy="-110" r="18" fill="#7a7f88" opacity=".55"/><circle cx="34" cy="-136" r="22" fill="#7a7f88" opacity=".4"/></g>' : ''}<rect x="20" y="-80" width="20" height="80" fill="#8a5a4a"/><path d="M-60 0 V-40 L-30 -60 V-40 L0 -60 V-40 L20 -50 V0z" fill="#b0705a" stroke="#6b3a2a" stroke-width="2"/><rect x="-60" y="-2" width="110" height="6" fill="#6b3a2a"/><rect x="-46" y="-30" width="14" height="12" fill="#ffd84a"/><rect x="-18" y="-30" width="14" height="12" fill="#ffd84a"/></g>`;
  I.house = (lit) => `<g><path d="M-50 -30 L0 -70 L50 -30z" fill="#c0392b"/><rect x="-42" y="-30" width="84" height="60" fill="#f5e6c8" stroke="#a8743e" stroke-width="2"/><rect x="-30" y="-18" width="20" height="18" fill="${lit ? '#ffe45c' : '#4a5a7a'}"/><rect x="10" y="-18" width="20" height="18" fill="${lit ? '#ffe45c' : '#4a5a7a'}"/><rect x="-8" y="6" width="16" height="24" fill="#8a5a2b"/></g>`;
  I.tree = (c) => B.tree(c);
  I.wave = (y, c) => `<path d="M-80 ${y} q20 -10 40 0 t40 0 t40 0 t40 0" stroke="${c || '#3fa7f0'}" stroke-width="4" fill="none"/>`;
  I.tv = (on) => `<g><rect x="-50" y="-36" width="100" height="64" rx="6" fill="#2d2d3a"/><rect x="-44" y="-30" width="88" height="52" rx="3" fill="${on ? '#6fd3ff' : '#1a1a22'}"/>${on ? '<circle cx="-14" cy="-6" r="10" fill="#ffd84a"/><path d="M-44 22 l30 -24 l20 16 l20 -10 l18 18z" fill="#5cb85c"/>' : ''}<path d="M-20 28 l-10 14 M20 28 l10 14" stroke="#2d2d3a" stroke-width="5"/></g>`;
  I.fridge = (open) => `<g><rect x="-34" y="-80" width="68" height="140" rx="8" fill="#eef4fb" stroke="#9aa0a6" stroke-width="3"/><path d="M-34 -30 h68" stroke="#9aa0a6" stroke-width="3"/>${open ? '<path d="M34 -80 L70 -70 V50 L34 60z" fill="#dfe8f4" stroke="#9aa0a6" stroke-width="3"/><rect x="-28" y="-20" width="56" height="70" fill="#cfe9ff"/><g class="vdrift0"><path d="M40 0 q14 -6 24 4 M40 20 q14 -6 24 4" stroke="#8fd0ff" stroke-width="3" fill="none"/></g>' : '<path d="M24 -64 v20 M24 -20 v26" stroke="#9aa0a6" stroke-width="5" stroke-linecap="round"/>'}</g>`;
  I.tap = (on) => `<g><path d="M-40 -20 h40 q16 0 16 16 v8" stroke="#9aa0a6" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="-14" y="-34" width="18" height="10" rx="3" fill="#e74c3c"/>${on ? '<g class="rain"><path d="M16 10 v40 M12 20 v30 M20 18 v36" stroke="#3fa7f0" stroke-width="4"/></g>' : ''}</g>`;
  window.ART_ENERGY = I;

  /* ===== Bài 46: Năng lượng và sự truyền năng lượng ===== */
  ART.energyAround = function () {
    const it = [
      ['Thức ăn → em chạy nhảy', `${at(-30, -6, .6, K('#f5a623'))}<text x="30" y="-10" font-size="34">🍚</text><text x="30" y="30" font-size="30">🍎</text>${arrow(20, 0, -6, 0, '#c2477e', 3)}`, '#fff6ec'],
      ['Pin → đèn pin sáng', `${at(-30, 30, .9, I.battery())}${at(-20, -16, .7, I.torch(true))}`, '#f3f7ff'],
      ['Ánh nắng → cây lớn lên', `${at(-40, -40, .6, I.sun(20))}${at(26, 10, .55, I.tree())}${arrow(-20, -20, 0, 0, '#f5a623', 3)}`, '#effaf0']
    ];
    return svg('0 0 720 260', `${bg(720, 260, '#fffaf0')}${grid(it, 3, 240, 260)}`, 'eAround');
  };
  ART.windForce = function () {
    const it = [
      ['Gió nhẹ: chong chóng quay', `${at(0, -10, .9, I.pinwheel(true))}<g class="vdrift0"><path d="M-70 -30 h30 M-74 -14 h40" stroke="#9ad1f5" stroke-width="4" stroke-linecap="round"/></g>`, '#f3f9ff'],
      ['Gió mạnh: tua-bin gió quay', `${at(0, -40, .55, I.turbine(true))}<g class="vdrift1"><path d="M-70 -40 h40 M-76 -20 h50 M-70 0 h40" stroke="#6fb3e0" stroke-width="5" stroke-linecap="round"/></g>`, '#eef8ff'],
      ['Lốc xoáy: phá huỷ nhà cửa', `<path d="M-40 -60 h80 q-10 14 -26 18 q16 6 6 18 q-20 4 -32 14 q14 8 4 18 q-8 6 -4 20" stroke="#7a7f88" stroke-width="10" fill="none" stroke-linecap="round"/>${at(30, 40, .5, I.house())}<path d="M10 0 l8 -10 M40 0 l10 -12" stroke="#c0392b" stroke-width="4"/>`, '#f2f2f6']
    ];
    return svg('0 0 720 270', `${bg(720, 270, '#fffaf0')}${grid(it, 3, 240, 270)}`, 'eWind');
  };
  ART.blowCar = function () {
    return svg('0 0 720 280', `${bg(720, 280, '#f6f9ff')}<rect y="200" width="720" height="80" fill="#e8d6b8"/><path d="M0 200 H720" stroke="#a8743e" stroke-width="3"/>
      ${at(120, 150, 1, K('#5cb85c'))}<path d="M142 92 L230 160" stroke="#e74c3c" stroke-width="6" stroke-linecap="round"/><g class="vdrift0"><path d="M240 158 h40 M236 170 h50 M240 182 h36" stroke="#9ad1f5" stroke-width="4" stroke-linecap="round"/></g>
      ${at(380, 176, .9, I.car('#3fa7f0'))}<g opacity=".35">${at(560, 176, .9, I.car('#3fa7f0'))}</g>${arrow(440, 120, 620, 120, '#c2477e', 5)}
      ${lab(240, 40, 'Thổi mạnh hơn, lâu hơn', 16)}${lab(530, 80, 'Xe chạy nhanh hơn, xa hơn', 16)}${T(360, 250, 'Năng lượng truyền cho xe càng lớn khi lực càng mạnh, tác dụng càng lâu', 15)}`, 'eBlow');
  };
  ART.energyTransfer = function () {
    return svg('0 0 720 290', `${bg(720, 290, '#fffaf0')}${panel(14, 14, 336, 262, '#eef8ff')}${panel(370, 14, 336, 262, '#fff1ec')}
      <g class="vdrift0"><path d="M40 110 h70 M30 140 h90 M40 170 h70" stroke="#6fb3e0" stroke-width="6" stroke-linecap="round"/></g>${at(240, 130, 1.2, I.pinwheel(true))}${T(80, 90, '💨 Gió', 18)}
      ${lab(182, 262, '1. Qua tác dụng lực', 16)}
      ${at(538, 200, 1, I.stove(true))}${at(538, 192, .9, I.kettle(true))}<g class="rise">${arrow(470, 230, 470, 160, '#e74c3c', 4)}${arrow(606, 230, 606, 160, '#e74c3c', 4)}</g>
      ${lab(538, 262, '2. Qua truyền nhiệt', 16)}`, 'eTrans');
  };
  ART.jouleCard = function () {
    return svg('0 0 720 250', `${bg(720, 250, '#f6f9ff')}${panel(20, 20, 330, 210, '#fff')}${T(185, 70, 'Đơn vị năng lượng', 18, '#4a4f86')}${T(185, 120, 'jun (J)', 40, '#c2477e')}${T(185, 170, '1 kJ = 1 000 J', 20)}${T(185, 205, '1 cal (calo) ≈ 4,2 J', 18)}
      ${panel(370, 20, 330, 210, '#fff')}<path d="M400 200 H520" stroke="#a8743e" stroke-width="4"/><rect x="450" y="62" width="50" height="40" rx="6" fill="#c9a000"/>${T(475, 88, '1 N', 15, '#fff')}${arrow(430, 196, 430, 70, '#e74c3c', 4)}${T(418, 140, '1 m', 16, '#e74c3c', 'end')}
      ${T(610, 100, 'Nâng vật nặng 1 N', 15)}${T(610, 126, 'lên cao 1 m', 15)}${T(610, 152, 'cần khoảng 1 J', 16, '#c2477e')}`, 'eJoule');
  };

  /* ===== Bài 47: Một số dạng năng lượng ===== */
  ART.energyForms = function () {
    const it = [
      ['Động năng', `${at(-20, 10, 1.1, I.ball())}<path d="M-70 10 h30 M-66 -4 h20" stroke="#9aa0b8" stroke-width="4" stroke-linecap="round"/><path d="M-80 30 H70" stroke="#a8743e" stroke-width="3"/>`, '#fff6ec'],
      ['Thế năng hấp dẫn', at(0, -10, .75, I.vase()), '#f3f7ff'],
      ['Hoá năng', at(-6, 16, .9, I.matches()), '#fff1ec'],
      ['Điện năng', `${at(0, -10, 1.1, I.battery())}<path d="M-12 30 l10 -16 h10 l-10 16 h12 l-20 26 l6 -20z" fill="#ffd84a" stroke="#c9a000" stroke-width="2"/>`, '#effaf0'],
      ['Quang năng (ánh sáng)', at(0, 10, .9, I.bulb(true)), '#fffbe6'],
      ['Nhiệt năng', `${at(0, 30, 1.2, I.flame())}<g class="rise"><path d="M-30 -20 q-8 -14 0 -28 M30 -20 q-8 -14 0 -28" stroke="#ff9f6b" stroke-width="3" fill="none"/></g>`, '#fff0ea'],
      ['Năng lượng âm', at(-14, 0, .7, I.speaker(true)), '#f6f0ff']
    ];
    return svg('0 0 720 420', `${bg(720, 420, '#fffaf0')}${grid(it.slice(0, 4), 4, 180, 210)}<g transform="translate(90,210)">${grid(it.slice(4), 3, 180, 210)}</g>`, 'eForms');
  };
  ART.energySigns = function () {
    const pc = `<rect x="-50" y="-40" width="100" height="64" rx="6" fill="#2d2d3a"/><rect x="-44" y="-34" width="88" height="52" fill="#6fd3ff"/><rect x="-14" y="24" width="28" height="12" fill="#55556a"/><rect x="-34" y="36" width="68" height="6" rx="3" fill="#55556a"/>`;
    const it = [
      ['Máy tính: sáng, kêu, nóng', `${at(0, -4, .9, pc)}<text x="44" y="-40" font-size="22">💡</text><text x="-70" y="-30" font-size="22">🔊</text><text x="50" y="30" font-size="22">♨️</text>`, '#f3f7ff'],
      ['Thức ăn: em chạy nhảy, ấm người', `${at(-20, 0, .55, K('#e74c3c'))}<text x="20" y="10" font-size="34">🍱</text>`, '#fff6ec'],
      ['Loa: mặt nước trong cốc rung', `${at(-36, 0, .6, I.speaker(true))}<path d="M24 -10 h44 l-6 50 h-32z" fill="#cfe9ff" stroke="#5b8fb0" stroke-width="3"/><g class="jig"><path d="M30 2 q8 -6 16 0 t16 0" stroke="#3fa7f0" stroke-width="3" fill="none"/></g>`, '#f6f0ff']
    ];
    return svg('0 0 720 260', `${bg(720, 260, '#fffaf0')}${grid(it, 3, 240, 260)}`, 'eSigns');
  };
  ART.potentialHigh = function () {
    const clock = `<circle r="30" fill="#fff" stroke="#1f2459" stroke-width="4"/><path d="M0 0 V-18 M0 0 L12 6" stroke="#1f2459" stroke-width="4" stroke-linecap="round"/>`;
    const it = [
      ['Nước trong hồ thuỷ điện', at(20, 0, .75, I.dam()), '#eef8ff'],
      ['Cánh diều trên trời', `<path d="M0 -50 L30 -10 L0 30 L-30 -10z" fill="#e74c3c" stroke="#8a2a1a" stroke-width="3"/><path d="M0 -50 V30 M-30 -10 H30" stroke="#8a2a1a" stroke-width="2"/><path d="M0 30 q20 20 0 40 q-20 20 10 30" stroke="#6c727a" stroke-width="2" fill="none"/>`, '#f3faff'],
      ['Đồng hồ treo tường', `${at(0, -6, 1.1, clock)}<path d="M-70 40 H70" stroke="#a8743e" stroke-width="4"/>`, '#fffaf0']
    ];
    return svg('0 0 720 250', `${bg(720, 250, '#fffaf0')}${grid(it, 3, 240, 250)}`, 'ePot');
  };

  /* ===== Bài 48: Sự chuyển hoá năng lượng ===== */
  ART.ballBounce = function () {
    const G = 230, arcs = [[190, 350, 100], [350, 470, 150], [470, 550, 190], [550, 600, 212]];
    let d = 'M90 50 Q140 50 190 230'; arcs.forEach(([x0, x1, hh]) => { d += ` Q${(x0 + x1) / 2} ${2 * hh - G} ${x1} ${G}`; });
    const balls = [[90, 50], [190, G], [270, 100], [410, 150], [510, 190]];
    return svg('0 0 720 300', `${bg(720, 300, '#f6f9ff')}<rect y="248" width="720" height="52" fill="#d9c3a0"/><path d="${d}" stroke="#c2477e" stroke-width="3" stroke-dasharray="7 6" fill="none"/>
      ${balls.map(([x, y], i) => at(x, y, i > 2 ? .8 : 1, I.ball())).join('')}<text x="196" y="278" font-size="18">💥</text><text x="352" y="278" font-size="18">💥</text>
      ${lab(200, 62, 'Ở cao: thế năng lớn nhất', 14)}${lab(90, 150, 'Rơi: thế năng → động năng', 13)}${lab(430, 30, 'Nảy lên: động năng → thế năng', 13)}
      ${panel(580, 40, 126, 170, '#fff')}${T(643, 66, 'Mỗi lần chạm đất', 12, '#4a4f86')}${T(643, 100, '♨️ nhiệt năng', 14, '#e74c3c')}${T(643, 128, '🔊 năng lượng âm', 14, '#9b59b6')}${T(643, 166, 'nên bóng nảy', 13)}${T(643, 186, 'thấp dần', 13)}`, 'eBall');
  };
  ART.deviceConvert = function () {
    const dryer = `<path d="M-40 -20 h60 q20 0 20 20 q0 20 -20 20 h-60z" fill="#c2477e"/><rect x="-14" y="18" width="18" height="40" rx="6" fill="#a8376a"/>`;
    const it = [
      ['Đèn pin: điện → ánh sáng, nhiệt', at(-10, 0, .8, I.torch(true)), '#fffbe6'],
      ['Quạt: điện → động năng, âm, nhiệt', at(0, -10, .8, I.fan(true)), '#eef8ff'],
      ['Máy sấy: điện → nhiệt, động năng, âm', `${at(-6, -10, 1, dryer)}<g class="vdrift0"><path d="M48 -10 q10 -6 20 0 M48 6 q10 -6 20 0" stroke="#ff9f6b" stroke-width="4" fill="none"/></g>`, '#fff1ec']
    ];
    return svg('0 0 720 260', `${bg(720, 260, '#fffaf0')}${grid(it, 3, 240, 260)}`, 'eDev');
  };
  ART.pendulumAB = function () {
    return svg('0 0 720 300', `${bg(720, 300, '#f6f9ff')}<rect x="200" y="20" width="320" height="16" rx="4" fill="#8a5a2b"/>${panel(160, 70, 400, 180, '#fffdf2')}<path d="M180 120 H540" stroke="#c2477e" stroke-width="2" stroke-dasharray="8 6"/>
      <path d="M340 36 L340 220" stroke="#6c727a" stroke-width="2"/><circle cx="340" cy="232" r="16" fill="#3fa7f0" stroke="#1f6fa8" stroke-width="3"/>
      <path d="M380 36 L500 128" stroke="#6c727a" stroke-width="2"/><circle cx="508" cy="134" r="16" fill="#e74c3c" stroke="#8a2a1a" stroke-width="3"/><path d="M380 36 L380 220" stroke="#6c727a" stroke-width="2" stroke-dasharray="4 4"/>
      <path d="M340 36 L216 128" stroke="#3fa7f0" stroke-width="2" stroke-dasharray="4 4"/><circle cx="208" cy="134" r="16" fill="#3fa7f0" opacity=".4"/>${T(196, 110, 'A', 20, '#c2477e')}${T(530, 110, 'B', 20, '#c2477e')}${T(340, 268, '(1)', 15)}${T(512, 170, '(2)', 15)}
      ${lab(360, 292, 'Thả quả cầu (2) từ B, quả cầu (1) lên gần tới A', 14)}`, 'ePend');
  };
  ART.swingPush = function () {
    const swing = `<path d="M0 0 L-40 150 M0 0 L40 150" stroke="#6c727a" stroke-width="3"/><rect x="-50" y="146" width="100" height="10" rx="4" fill="#8a5a2b"/>${at(0, 120, .55, K('#f5a623'))}`;
    return svg('0 0 720 290', `${bg(720, 290, '#effaf0')}<rect y="250" width="720" height="40" fill="#a8d98a"/><path d="M200 30 H520 M220 30 L180 250 M500 30 L540 250" stroke="#a8743e" stroke-width="8"/>
      <g transform="translate(360,30) rotate(24)">${swing}</g><g opacity=".3"><g transform="translate(360,30) rotate(-24)">${swing}</g></g>${at(560, 192, .9, K('#c2477e'))}${arrow(520, 160, 470, 160, '#c2477e', 4)}
      ${lab(300, 280, 'Mẹ đẩy để bù phần năng lượng mất đi vì ma sát và lực cản', 14)}`, 'eSwing');
  };
  ART.spoolToy = function () {
    return svg('0 0 720 260', `${bg(720, 260, '#fffaf0')}<rect y="200" width="720" height="60" fill="#e8d6b8"/><g transform="translate(300,140)"><rect x="-60" y="-50" width="120" height="100" rx="10" fill="#f5e6c8" stroke="#a8743e" stroke-width="4"/><ellipse cx="0" cy="0" rx="24" ry="50" fill="#e8c07a" stroke="#a8743e" stroke-width="3"/>
      <path d="M-60 0 H-140" stroke="#ffd84a" stroke-width="10" stroke-linecap="round"/><path d="M-60 0 q-10 -8 -20 0 q-10 8 -20 0 q-10 -8 -20 0" stroke="#c2477e" stroke-width="4" fill="none"/><path d="M60 -30 v60" stroke="#8a5a2b" stroke-width="6"/></g>
      ${arrow(400, 120, 520, 120, '#c2477e', 5)}${lab(150, 50, 'Vặn bút chì: dây cao su xoắn lại', 14)}${lab(540, 80, 'Thả tay: ống chỉ lăn đi', 14)}${T(360, 240, 'Năng lượng của dây cao su xoắn → động năng của ống chỉ', 15)}`, 'eSpool');
  };

  /* ===== Bài 49: Năng lượng hao phí ===== */
  ART.boilWays = function () {
    const wood = `<path d="M-40 40 l80 -14 M-40 26 l80 14" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/>${at(-14, 24, .8, I.flame())}${at(16, 24, .8, I.flame())}`;
    const pot = `<path d="M-40 -40 h80 l-6 40 h-68z" fill="#6c727a"/><path d="M-36 -40 q36 -60 72 0" stroke="#1f2459" stroke-width="3" fill="none"/>`;
    const it = [
      ['a) Nồi treo trên bếp củi', `${at(0, 26, .8, wood)}${at(0, -6, .6, pot)}<g class="rise"><path d="M-50 -10 q-6 -10 0 -20 M50 -10 q6 -10 0 -20" stroke="#ff9f6b" stroke-width="3" fill="none"/></g>`, '#fff1ec'],
      ['b) Ấm đặt trên bếp than', `<rect x="-36" y="0" width="72" height="46" rx="8" fill="#b0705a"/><circle cx="0" cy="8" r="20" fill="#ff7a1a"/>${at(0, 0, .6, I.kettle())}`, '#fff6ec'],
      ['c) Ấm điện', `${at(0, 30, .9, I.kettle(true))}<rect x="-44" y="30" width="88" height="10" rx="4" fill="#2d2d3a"/><path d="M44 36 q30 0 30 30" stroke="#2d2d3a" stroke-width="4" fill="none"/>`, '#eef8ff']
    ];
    return svg('0 0 720 260', `${bg(720, 260, '#fffaf0')}${grid(it, 3, 240, 260)}`, 'eBoil');
  };
  ART.ledSankey = function () {
    return svg('0 0 720 280', `${bg(720, 280, '#f6f9ff')}<path d="M40 100 H300 L340 80 H620 V60 L680 120 L620 180 V160 H340 Z" fill="#ffe45c" stroke="#c9a000" stroke-width="2"/>
      <path d="M300 100 L300 180 Q300 250 380 250 H560 V230 L610 260 L560 290" fill="none"/><path d="M300 140 V180 Q300 240 380 240 H560" stroke="#ff9f6b" stroke-width="40" fill="none"/><path d="M560 215 L610 240 L560 265z" fill="#ff9f6b"/>
      <rect x="40" y="100" width="260" height="40" fill="#ffd84a"/>${T(160, 128, '100 J điện năng', 18)}${T(500, 128, '80 J ánh sáng (hữu ích)', 18)}${T(470, 247, '20 J nhiệt (hao phí)', 16, '#8a2a00')}
      ${at(80, 60, .7, I.bulb(true))}${T(360, 30, 'Sơ đồ năng lượng của bóng đèn LED', 18, '#4a4f86')}`, 'eSankey');
  };
  ART.lossCases = function () {
    const bike = `<circle cx="-34" cy="20" r="24" fill="none" stroke="#333" stroke-width="5"/><circle cx="34" cy="20" r="24" fill="none" stroke="#333" stroke-width="5"/><path d="M-34 20 L-6 -14 L26 -14 L34 20 M-6 -14 L0 20 L26 -14 M-10 -24 h12 M26 -14 l-4 -16 h12" stroke="#e74c3c" stroke-width="5" fill="none"/>`;
    const it = [
      ['Xe đạp: nóng ở xích, phanh, lốp', `${at(0, 0, 1, bike)}<text x="-8" y="40" font-size="20">♨️</text><text x="40" y="-30" font-size="18">♨️</text>`, '#fff6ec'],
      ['Ô tô: nóng máy, ồn, khói', `${at(10, 10, .9, I.car())}<g class="rise"><circle cx="-60" cy="0" r="10" fill="#7a7f88" opacity=".6"/><circle cx="-74" cy="-14" r="14" fill="#7a7f88" opacity=".4"/></g><text x="30" y="-40" font-size="20">🔊</text>`, '#f3f7ff'],
      ['Ti vi, máy tính: nóng lên', `${at(0, 0, .9, I.tv(true))}<text x="40" y="-40" font-size="20">♨️</text>`, '#f6f0ff']
    ];
    return svg('0 0 720 260', `${bg(720, 260, '#fffaf0')}${grid(it, 3, 240, 260)}`, 'eLoss');
  };
  ART.bulbCompare = function () {
    const bar = (x, light, c) => `<rect x="${x - 30}" y="${220 - light * 1.6}" width="26" height="${light * 1.6}" fill="#ffd84a"/><rect x="${x + 4}" y="${220 - (100 - light) * 1.6}" width="26" height="${(100 - light) * 1.6}" fill="#ff9f6b"/>`;
    return svg('0 0 720 300', `${bg(720, 300, '#f6f9ff')}<path d="M40 220 H680" stroke="#1f2459" stroke-width="2"/>
      ${[['Đèn sợi đốt', 10, 140], ['Đèn compact', 40, 360], ['Đèn LED', 80, 580]].map(([n, l, x]) => `${bar(x, l)}${at(x, 270, .6, I.bulb(true))}${T(x, 300 - 4, n, 15)}${T(x - 17, 210 - l * 1.6, l + '%', 13)}${T(x + 17, 210 - (100 - l) * 1.6, (100 - l) + '%', 13, '#8a2a00')}`).join('')}
      <rect x="40" y="20" width="16" height="16" fill="#ffd84a"/>${T(64, 34, 'Ánh sáng (hữu ích)', 14, '#1f2459', 'start')}<rect x="250" y="20" width="16" height="16" fill="#ff9f6b"/>${T(274, 34, 'Nhiệt (hao phí)', 14, '#1f2459', 'start')}${T(560, 34, '(số liệu minh hoạ)', 12, '#7a7f9a')}`, 'eBulbs');
  };

  /* ===== Bài 50: Năng lượng tái tạo ===== */
  ART.renewVsNon = function () {
    const coal = `<path d="M-40 20 l14 -24 l20 6 l16 -20 l24 10 l10 28z" fill="#2d2d2d"/><path d="M-26 -4 l10 4" stroke="#555" stroke-width="2"/>`;
    const oil = `<rect x="-24" y="-30" width="48" height="60" rx="6" fill="#3b3b3b"/><path d="M-24 -14 h48 M-24 14 h48" stroke="#777" stroke-width="3"/><path d="M0 -48 q-12 16 0 20 q12 -4 0 -20z" fill="#1a1a1a"/>`;
    return svg('0 0 720 290', `${bg(720, 290, '#fffaf0')}${panel(14, 14, 336, 262, '#effaf0')}${panel(370, 14, 336, 262, '#f4f1ee')}
      ${T(182, 46, '♻️ Năng lượng tái tạo', 18, '#2f7d32')}${at(80, 120, .6, I.sun(24))}${at(180, 150, .35, I.turbine(true))}${at(280, 120, .55, I.dam())}${at(100, 196, .4, I.tree())}${T(240, 220, '🌋 địa nhiệt', 16)}${T(182, 264, 'Liên tục được bổ sung', 15)}
      ${T(538, 46, '⛏️ Năng lượng không tái tạo', 18, '#6b3a2a')}${at(450, 140, 1.1, coal)}${at(560, 140, 1, oil)}<text x="620" y="160" font-size="40">🔥</text>${T(450, 200, 'Than đá', 15)}${T(560, 200, 'Dầu mỏ', 15)}${T(640, 200, 'Khí đốt', 15)}${T(538, 248, 'Hàng triệu năm mới hình thành,', 14)}${T(538, 268, 'sẽ cạn kiệt', 14)}`, 'eRenew');
  };
  ART.renewSources = function () {
    const volcano = `<path d="M-60 40 L-16 -24 H16 L60 40z" fill="#8a5a4a"/><path d="M-16 -24 q16 12 32 0" fill="#ff7a1a"/><g class="rise"><path d="M-4 -30 q-8 -16 4 -30 M8 -30 q8 -14 0 -28" stroke="#c9d4e4" stroke-width="4" fill="none"/></g>`;
    const bio = `<path d="M-40 30 q10 -40 0 -60 M-20 30 q6 -30 -4 -56 M0 30 q4 -40 10 -60" stroke="#c9a000" stroke-width="5" fill="none"/><rect x="10" y="0" width="40" height="34" rx="4" fill="#8a5a2b"/>${at(30, 0, .45, I.flame())}`;
    const it = [['Mặt Trời', I.sun(28), '#fffbe6'], ['Gió', at(0, -30, .45, I.turbine(true)), '#eef8ff'], ['Nước (thuỷ triều, sóng)', `${I.wave(-10)}${I.wave(10, '#1f6fa8')}${I.wave(30)}`, '#eaf6ff'], ['Sinh khối (gỗ, rơm, rác)', bio, '#f4fbe8'], ['Địa nhiệt', volcano, '#fff1ec']];
    return svg('0 0 720 420', `${bg(720, 420, '#fffaf0')}${grid(it.slice(0, 3), 3, 240, 210)}<g transform="translate(120,210)">${grid(it.slice(3), 2, 240, 210)}</g>`, 'eSrc');
  };
  ART.solarUses = function () {
    const leaf = `<path d="M-20 20 q-10 -40 30 -50 q10 40 -30 50z" fill="#5cb85c"/><path d="M-20 20 L10 -30" stroke="#2e7d32" stroke-width="2"/>`;
    const can = `<rect x="-16" y="-24" width="32" height="48" rx="6" fill="#2f9e44"/><text x="0" y="6" font-size="14" text-anchor="middle" fill="#fff">BIO</text>`;
    return svg('0 0 720 300', `${bg(720, 300, '#f6f9ff')}${panel(14, 14, 692, 130, '#fffbe6')}${panel(14, 156, 692, 130, '#effaf0')}
      ${at(80, 80, .7, I.sun(22))}${arrow(130, 80, 220, 80, '#f5a623', 4)}${at(290, 90, .9, I.solar())}${arrow(360, 80, 450, 80, '#f5a623', 4)}<path d="M500 60 l-14 26 h14 l-10 26 l28 -36 h-14 l10 -16z" fill="#ffd84a" stroke="#c9a000" stroke-width="2"/>${T(80, 134, 'Mặt Trời', 14)}${T(290, 134, 'Pin mặt trời', 14)}${T(510, 134, 'Điện năng', 14)}${at(620, 90, .5, I.house(true))}
      ${at(70, 220, .6, I.sun(22))}${arrow(110, 220, 170, 220, '#f5a623', 4)}${at(220, 230, 1, leaf)}${arrow(260, 220, 320, 220, '#5cb85c', 4)}<text x="350" y="236" font-size="34">🌽</text>${arrow(400, 220, 460, 220, '#5cb85c', 4)}<text x="480" y="236" font-size="30">🍂</text>${arrow(530, 220, 590, 220, '#5cb85c', 4)}${at(640, 222, 1.1, can)}
      ${T(220, 276, 'Cây xanh', 13)}${T(370, 276, 'Nông sản', 13)}${T(500, 276, 'Phế phẩm', 13)}${T(640, 276, 'Nhiên liệu sinh học', 13)}`, 'eSolar');
  };
  ART.waterWheel = function () {
    return svg('0 0 720 300', `${bg(720, 300, '#f6f9ff')}${at(270, 60, 1.2, I.tap(true))}<g transform="translate(300,170)"><g class="spin">${Array.from({ length: 8 }, (_, k) => `<rect x="-6" y="-70" width="12" height="40" rx="3" fill="#c9cfd8" stroke="#6c727a" stroke-width="2" transform="rotate(${k * 45})"/>`).join('')}<circle r="30" fill="#e9eef5" stroke="#6c727a" stroke-width="3"/></g><circle r="8" fill="#1f2459"/></g>
      <path d="M300 170 H520" stroke="#8a5a2b" stroke-width="8"/><rect x="510" y="140" width="16" height="140" fill="#8a5a2b"/><path d="M480 170 V200" stroke="#555" stroke-width="2"/><g class="rise"><circle cx="480" cy="210" r="10" fill="#e74c3c"/></g>
      ${lab(120, 40, 'Vòi nước chảy mạnh', 14)}${lab(150, 260, 'Chong chóng từ vỏ lon quay', 14)}${lab(590, 110, 'Kéo vật nhẹ lên cao', 14)}`, 'eWheel');
  };

  /* ===== Bài 51: Tiết kiệm năng lượng ===== */
  ART.wasteHouse = function () {
    return svg('0 0 720 330', `${bg(720, 330, '#fdf6ec')}<rect y="270" width="720" height="60" fill="#d9c3a0"/><rect x="20" y="20" width="200" height="130" fill="#cfe9ff" stroke="#a8743e" stroke-width="6"/>${at(120, 70, .8, I.sun(20))}
      ${at(380, 64, 1, I.bulb(true))}${at(330, 64, 1, I.bulb(true))}${at(430, 64, 1, I.bulb(true))}${at(150, 230, 1, I.tv(true))}${at(560, 200, .9, I.fridge(true))}${at(660, 170, .8, I.tap(true))}
      ${lab(380, 124, 'Bật đèn giữa ban ngày', 13, '#c0392b')}${lab(150, 300, 'Ti vi bật không ai xem', 13, '#c0392b')}${lab(560, 300, 'Mở tủ lạnh quá lâu', 13, '#c0392b')}${lab(640, 110, 'Vòi nước chảy', 13, '#c0392b')}${T(360, 220, 'Em hãy tìm chỗ lãng phí!', 18, '#4a4f86')}`, 'eWaste');
  };
  ART.saveTips = function () {
    const it = [
      ['Tắt đèn khi ra khỏi phòng', `${at(0, 0, 1, I.bulb(false))}<text x="26" y="0" font-size="26">👆</text>`, '#fffbe6'],
      ['Rút phích khi không dùng', `<rect x="-40" y="-30" width="40" height="50" rx="6" fill="#fff" stroke="#9aa0a6" stroke-width="3"/><circle cx="-26" cy="-6" r="4" fill="#333"/><circle cx="-14" cy="-6" r="4" fill="#333"/><path d="M20 -6 h20 q20 0 20 30" stroke="#2d2d3a" stroke-width="5" fill="none"/><rect x="6" y="-16" width="16" height="20" rx="3" fill="#2d2d3a"/>`, '#f3f7ff'],
      ['Tắt vòi khi đánh răng', `${at(-10, 0, .9, I.tap(false))}<text x="30" y="40" font-size="26">🪥</text>`, '#eaf6ff'],
      ['Đi bộ, xe đạp thay xe máy', `<text x="-40" y="16" font-size="40">🚲</text><text x="10" y="16" font-size="40">🚶</text>`, '#effaf0'],
      ['Tận dụng ánh sáng mặt trời', `${at(-20, -10, .7, I.sun(20))}<rect x="10" y="-20" width="50" height="50" fill="#cfe9ff" stroke="#a8743e" stroke-width="4"/>`, '#fffbe6'],
      ['Tái sử dụng, tái chế đồ dùng', `<text x="-24" y="16" font-size="44">♻️</text>`, '#f4fbe8']
    ];
    return svg('0 0 720 420', `${bg(720, 420, '#fffaf0')}${grid(it, 3, 240, 210)}`, 'eTips');
  };
  ART.recycleCrafts = function () {
    const bottle = `<path d="M-14 -50 h28 v14 q20 10 20 30 v60 h-68 v-60 q0 -20 20 -30z" fill="#cfe9ff" stroke="#5b8fb0" stroke-width="3"/><path d="M-20 0 q20 -10 40 0" stroke="#5cb85c" stroke-width="6"/>${at(0, -10, .4, window.ART_PLANT ? window.ART_PLANT.flowerPlant : '')}`;
    const box = `<rect x="-40" y="-30" width="80" height="60" fill="#e8c07a" stroke="#a8743e" stroke-width="3"/><rect x="-30" y="-20" width="20" height="16" fill="#fff"/><rect x="10" y="-20" width="20" height="16" fill="#fff"/><path d="M-40 -30 L0 -60 L40 -30z" fill="#c0392b"/>`;
    const it = [['Chậu cây từ chai nhựa', bottle, '#effaf0'], ['Nhà đồ chơi từ hộp giấy', box, '#fff6ec'], ['Túi giấy thay túi nylon', `<path d="M-30 -20 h60 l6 60 h-72z" fill="#d9a066" stroke="#8a5a2b" stroke-width="3"/><path d="M-14 -20 q14 -30 28 0" stroke="#8a5a2b" stroke-width="4" fill="none"/>`, '#fffaf0']];
    return svg('0 0 720 250', `${bg(720, 250, '#fffaf0')}${grid(it, 3, 240, 250)}`, 'eCraft');
  };
})();
