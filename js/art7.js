/* Hình minh hoạ chi tiết – Đa dạng thế giới sống (Bài 28–39) */
(function () {
  'use strict';
  const ART = window.ART, T = ART.T, B = window.ART_BIO, M = window.ART_MICRO, CELL = window.ART_CELL;
  const svg = (vb, body, cls) => `<svg class="art ${cls || ''}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
  const bg = (w, h, c) => `<rect width="${w}" height="${h}" rx="18" fill="${c || '#fffaf0'}"/>`;
  const at = (x, y, s, body) => `<g transform="translate(${x},${y}) scale(${s || 1})">${body}</g>`;
  const panel = (x, y, w, hh, c) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="14" fill="${c || '#fff'}"/>`;
  const lab = (x, y, s, fs, col) => { fs = fs || 15; const w = s.length * fs * .56 + 22; return `<rect x="${x - w / 2}" y="${y - fs - 3}" width="${w}" height="${fs + 12}" rx="${(fs + 12) / 2}" fill="#fff" opacity=".95" stroke="#dfe2f5"/>${T(x, y, s, fs, col)}`; };
  const tag = (x1, y1, x2, y2, s, fs, col) => `<path d="M${x1} ${y1} L${x2} ${y2 - 6}" stroke="#4a4f86" stroke-width="1.8"/><circle cx="${x1}" cy="${y1}" r="3.5" fill="#4a4f86"/>${lab(x2, y2 + 8, s, fs || 14, col)}`;
  const grid = (items, cols, cw, ch) => items.map(([name, body, c], i) => { const x = (i % cols) * cw, y = Math.floor(i / cols) * ch, fs = Math.max(11, Math.min(15, Math.floor((cw - 22) / (name.length * .56)))); return `<g transform="translate(${x},${y})">${panel(6, 6, cw - 12, ch - 12, c || '#fff')}<g transform="translate(${cw / 2},${ch / 2 - 10}) scale(${Math.max(.8, Math.min(1.5, cw / 150, (ch - 40) / 110)).toFixed(2)})">${body}</g>${lab(cw / 2, ch - 16, name, fs)}</g>`; }).join('');
  const arrow = (x1, y1, x2, y2, c) => { const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - Math.cos(a) * 12, hy = y2 - Math.sin(a) * 12; return `<path d="M${x1} ${y1} L${hx} ${hy}" stroke="${c || '#4a4f86'}" stroke-width="4"/><path d="M${x2} ${y2} L${hx + Math.sin(a) * 8} ${hy - Math.cos(a) * 8} L${hx - Math.sin(a) * 8} ${hy + Math.cos(a) * 8}z" fill="${c || '#4a4f86'}"/>`; };

  /* ---- Vườn thú nhỏ dùng chung (toạ độ quanh gốc 0,0, cỡ khoảng 100) ---- */
  const Z = {
    fish: (c) => `<path d="M-40 0 q30 -30 66 0 q-36 30 -66 0z" fill="${c || '#f5a623'}" stroke="#a8641e" stroke-width="2.5"/><path d="M26 0 l20 -16 v32z" fill="${c || '#f5a623'}" stroke="#a8641e" stroke-width="2.5"/><circle cx="-26" cy="-4" r="3.5" fill="#1f2459"/><path d="M-6 -10 q6 10 0 20" stroke="#a8641e" stroke-width="2" fill="none"/>`,
    frog: () => B.frog ? `<g transform="scale(.8)">${B.frog()}</g>` : '',
    snake: () => `<path d="M-50 20 q20 -30 40 0 t40 0 q14 -20 26 -14" fill="none" stroke="#5c8a2e" stroke-width="12" stroke-linecap="round"/><circle cx="58" cy="-10" r="9" fill="#5c8a2e"/><circle cx="61" cy="-12" r="2" fill="#fff"/><path d="M66 -8 l10 2 l-4 -4 M76 -6 l-4 4" stroke="#e23b3b" stroke-width="2"/>`,
    bird: (c) => `<ellipse cx="0" cy="0" rx="30" ry="20" fill="${c || '#7aa9d6'}" stroke="#3b5f8f" stroke-width="2.5"/><circle cx="26" cy="-14" r="13" fill="${c || '#7aa9d6'}" stroke="#3b5f8f" stroke-width="2.5"/><path d="M38 -14 l12 4 l-12 4z" fill="#f5a623"/><circle cx="30" cy="-16" r="2.5" fill="#1f2459"/><path d="M-8 -6 q-14 -26 -30 -16 q10 14 30 16z" fill="#5b8fb0"/><path d="M-30 4 l-16 -2 l4 10z" fill="#5b8fb0"/><path d="M-4 20 v12 M6 20 v12" stroke="#a8641e" stroke-width="3"/>`,
    rabbit: () => B.rabbit ? `<g transform="scale(.7)">${B.rabbit()}</g>` : '',
    mouse: () => `<ellipse cx="0" cy="6" rx="30" ry="18" fill="#9aa0a6" stroke="#5b6168" stroke-width="2.5"/><circle cx="28" cy="-2" r="13" fill="#9aa0a6" stroke="#5b6168" stroke-width="2.5"/><circle cx="26" cy="-16" r="8" fill="#f4b6c2" stroke="#5b6168" stroke-width="2"/><circle cx="34" cy="-4" r="2" fill="#1f2459"/><circle cx="41" cy="0" r="2.5" fill="#e2557b"/><path d="M-30 8 q-26 4 -34 -10" stroke="#9aa0a6" stroke-width="3" fill="none"/>`,
    worm: () => `<path d="M-46 10 q12 -18 24 0 t24 0 t24 0 t24 0" fill="none" stroke="#d98a8a" stroke-width="12" stroke-linecap="round"/>${[-34, -10, 14, 38].map(x => `<path d="M${x} 2 v14" stroke="#b56a6a" stroke-width="1.5"/>`).join('')}`,
    snail: () => `<path d="M-40 14 h70 q10 0 12 -10 l6 -14" fill="#e8c9a0" stroke="#a8743e" stroke-width="2.5"/><circle cx="-6" cy="-6" r="22" fill="#c98a3a" stroke="#7a4a1e" stroke-width="3"/><path d="M-6 -6 m0 -14 a14 14 0 1 1 -12 8 a8 8 0 1 1 8 6" fill="none" stroke="#7a4a1e" stroke-width="2.5"/><path d="M42 -10 l4 -14 M48 -8 l8 -12" stroke="#a8743e" stroke-width="2"/>`,
    jelly: () => `<path d="M-36 0 q0 -36 36 -36 q36 0 36 36 q-12 6 -24 0 q-12 6 -24 0 q-12 6 -24 0z" fill="#c9b6f0" stroke="#7a5fc9" stroke-width="2.5" opacity=".9"/>${[-24, -8, 8, 24].map((x, k) => `<path d="M${x} 4 q${k % 2 ? 8 : -8} 18 0 36" fill="none" stroke="#7a5fc9" stroke-width="2"/>`).join('')}`,
    shrimp: () => `<path d="M40 -10 q-10 -24 -40 -16 q-30 8 -36 30 q14 -8 26 -4 q20 6 36 -2z" fill="#f48a6a" stroke="#b5476f" stroke-width="2.5"/>${[0, 1, 2, 3].map(k => `<path d="M${-14 + k * 12} 12 l-4 12" stroke="#b5476f" stroke-width="2"/>`).join('')}<path d="M40 -10 q30 -20 50 -10 M38 -14 q24 -30 44 -26" fill="none" stroke="#b5476f" stroke-width="1.5"/><circle cx="32" cy="-16" r="2.5" fill="#1f2459"/>`,
    hopper: (c) => `<path d="M-40 6 q10 -18 50 -14 q20 2 24 12 q-30 10 -74 2z" fill="${c || '#79c67f'}" stroke="#2e7d32" stroke-width="2.5"/><circle cx="30" cy="0" r="9" fill="${c || '#79c67f'}" stroke="#2e7d32" stroke-width="2"/><path d="M-6 0 l-18 -24 l-20 30 M8 6 l-6 16 M18 6 l4 16" fill="none" stroke="#2e7d32" stroke-width="3"/><path d="M34 -6 q14 -20 28 -18" stroke="#2e7d32" stroke-width="1.5" fill="none"/><circle cx="33" cy="-2" r="2" fill="#1f2459"/>`,
    butterfly: (c) => `<path d="M0 0 q-40 -44 -46 -8 q0 20 46 8 q-36 10 -30 34 q14 10 30 -34z" fill="${c || '#f5a623'}" stroke="#7a4a1e" stroke-width="2"/><path d="M0 0 q40 -44 46 -8 q0 20 -46 8 q36 10 30 34 q-14 10 -30 -34z" fill="${c || '#f5a623'}" stroke="#7a4a1e" stroke-width="2"/><ellipse cx="0" cy="4" rx="4" ry="18" fill="#3b2a1a"/><path d="M0 -12 q-6 -14 -12 -16 M0 -12 q6 -14 12 -16" stroke="#3b2a1a" stroke-width="1.5" fill="none"/>`,
    bee: () => `<ellipse cx="0" cy="0" rx="22" ry="14" fill="#f5c518" stroke="#3b2a1a" stroke-width="2"/><path d="M-8 -13 v26 M4 -14 v28" stroke="#3b2a1a" stroke-width="5"/><ellipse cx="-4" cy="-18" rx="12" ry="8" fill="#e9f6ff" stroke="#9aa0a6" opacity=".9"/><circle cx="22" cy="0" r="7" fill="#3b2a1a"/>`,
    spider: () => `<circle cx="0" cy="0" r="12" fill="#3b2a1a"/><circle cx="14" cy="0" r="7" fill="#3b2a1a"/>${[-1, 1].map(s => [0, 1, 2, 3].map(k => `<path d="M${-4 + k * 4} ${s * 6} q${-10 + k * 6} ${s * 14} ${-18 + k * 12} ${s * 22}" fill="none" stroke="#3b2a1a" stroke-width="2"/>`).join('')).join('')}`,
    turtle: () => `<ellipse cx="0" cy="0" rx="36" ry="22" fill="#5c8a2e" stroke="#2e5a1a" stroke-width="3"/><path d="M-18 -16 l10 14 l-10 14 M18 -16 l-10 14 l10 14 M-8 -2 h16" stroke="#2e5a1a" stroke-width="2" fill="none"/><circle cx="44" cy="-2" r="10" fill="#9bc46a" stroke="#2e5a1a" stroke-width="2"/><path d="M-24 18 l-6 10 M24 18 l6 10 M-24 -18 l-6 -10 M24 -18 l6 -10" stroke="#9bc46a" stroke-width="7" stroke-linecap="round"/>`,
    cow: () => `<rect x="-40" y="-20" width="70" height="40" rx="16" fill="#fff" stroke="#3b2a1a" stroke-width="2.5"/><path d="M-26 -16 q10 10 0 20 M6 -6 q10 8 4 18" fill="#3b2a1a"/><rect x="26" y="-34" width="28" height="30" rx="10" fill="#fff" stroke="#3b2a1a" stroke-width="2.5"/><ellipse cx="44" cy="-8" rx="12" ry="7" fill="#f4b6c2"/><path d="M28 -34 l-6 -8 M50 -34 l6 -8" stroke="#a8743e" stroke-width="3"/><path d="M-32 20 v16 M-14 20 v16 M8 20 v16 M22 20 v16" stroke="#3b2a1a" stroke-width="5"/>`,
    pig: () => `<ellipse cx="0" cy="0" rx="38" ry="26" fill="#f4b6c2" stroke="#b5476f" stroke-width="2.5"/><circle cx="34" cy="-6" r="16" fill="#f4b6c2" stroke="#b5476f" stroke-width="2.5"/><ellipse cx="46" cy="-2" rx="7" ry="5" fill="#e2557b"/><path d="M26 -22 l4 -10 l6 10" fill="#f4b6c2" stroke="#b5476f" stroke-width="2"/><path d="M-24 24 v12 M-8 24 v12 M10 24 v12 M24 24 v12" stroke="#b5476f" stroke-width="5"/><path d="M-38 -4 q-10 -6 -6 -14" fill="none" stroke="#b5476f" stroke-width="2"/>`,
    hydra: () => `<path d="M-8 40 q-4 -40 0 -60 h16 q4 20 0 60z" fill="#c9e7a6" stroke="#5d9b2f" stroke-width="2.5"/>${[-30, -12, 6, 24].map(x => `<path d="M${x / 3} -20 q${x} -20 ${x * 1.2} -36" fill="none" stroke="#5d9b2f" stroke-width="3"/>`).join('')}`,
    tapeworm: () => `<path d="M-50 0 q10 -10 20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#f0e2c0" stroke-width="14" stroke-linecap="round"/><path d="M-50 0 q10 -10 20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#c9b27a" stroke-width="1.5" stroke-dasharray="2 8"/>`,
    roundworm: () => `<path d="M-50 10 q30 -40 60 -10 q20 20 40 -6" fill="none" stroke="#f2d0b8" stroke-width="10" stroke-linecap="round"/>`,
    squid: () => `<path d="M-14 -44 q14 -16 28 0 v40 h-28z" fill="#f48aa6" stroke="#b5476f" stroke-width="2.5"/>${[-12, -4, 4, 12].map((x, k) => `<path d="M${x} -4 q${k % 2 ? 6 : -6} 20 ${x / 2} 40" fill="none" stroke="#b5476f" stroke-width="4" stroke-linecap="round"/>`).join('')}<circle cx="-5" cy="-14" r="3" fill="#1f2459"/><circle cx="5" cy="-14" r="3" fill="#1f2459"/>`
  };
  window.ART_ZOO = Z;

  /* ===== Bài 28: làm sữa chua ===== */
  ART.yogurtSteps = function () {
    const jar = (c) => `<rect x="-22" y="-44" width="44" height="50" rx="8" fill="${c}" stroke="#5b8fb0" stroke-width="2.5"/><rect x="-24" y="-52" width="48" height="10" rx="3" fill="#c2477e"/>`;
    const it = [['1. Đun sôi, để nguội 50 °C', `<path d="M-34 -10 h68 v40 q0 10 -10 10 h-48 q-10 0 -10 -10z" fill="#c7ccd2" stroke="#4a4f55" stroke-width="2.5"/><g class="rise"><path d="M-10 -20 q-8 -12 0 -24 M10 -20 q-8 -12 0 -24" stroke="#c7ccd2" stroke-width="3" fill="none"/></g><rect x="30" y="-50" width="8" height="60" rx="4" fill="#fff" stroke="#5b8fb0"/><rect x="32" y="-20" width="4" height="28" fill="#e23b3b"/>`],
      ['2. Pha sữa đặc + sữa chua', `<path d="M-30 -30 h60 l-6 60 h-48z" fill="#fff8ec" stroke="#5b8fb0" stroke-width="2.5"/><path d="M-26 -10 h52 l-4 36 h-44z" fill="#fff3d6"/><rect x="34" y="-44" width="26" height="34" rx="4" fill="#3fa7f0"/>${T(47, -22, 'sữa', 9, '#fff')}<path d="M-10 -40 l20 30" stroke="#8a5a2b" stroke-width="4"/>`],
      ['3. Ủ ấm 10 – 12 giờ', `<rect x="-46" y="-30" width="92" height="56" rx="6" fill="#f2f4fa" stroke="#9aa0a6" stroke-width="3"/><rect x="-50" y="-40" width="100" height="12" rx="4" fill="#dfe2f5" stroke="#9aa0a6" stroke-width="2"/>${[-26, 0, 26].map(x => at(x, 18, .6, jar('#fffaf0'))).join('')}`],
      ['4. Cất vào tủ lạnh', `<rect x="-30" y="-46" width="60" height="92" rx="6" fill="#e9f3ff" stroke="#7fa7c9" stroke-width="3"/><path d="M-30 -10 h60" stroke="#7fa7c9" stroke-width="3"/>${[-12, 12].map(x => at(x, 30, .5, jar('#fffaf0'))).join('')}<text x="0" y="-22" font-size="18" text-anchor="middle">❄️</text>`]];
    return svg('0 0 720 230', `${bg(720, 230, '#fff8ec')}${grid(it, 4, 180, 230)}`, 'yogurt');
  };
  const rods = (n, seed) => Array.from({ length: n }, (_, k) => { const x = ((k * 97 + seed) % 300) - 150, y = ((k * 61 + seed * 3) % 220) - 110, a = (k * 47) % 180; return `<g transform="translate(${x},${y}) rotate(${a})">${[0, 1, 2].map(j => `<rect x="${-30 + j * 21}" y="-4" width="19" height="8" rx="4" fill="#7a5fc9"/>`).join('')}</g>`; }).join('');
  ART.lactoView = function () {
    return svg('0 0 640 280', `${bg(640, 280, '#fffdf5')}<circle cx="170" cy="140" r="120" fill="#fff" stroke="#1f2459" stroke-width="10"/><clipPath id="lv"><circle cx="170" cy="140" r="114"/></clipPath><g clip-path="url(#lv)"><g transform="translate(170,140)">${rods(22, 7)}</g></g>
      ${T(440, 90, 'Vi khuẩn lactic trong sữa chua', 17)}${T(440, 120, 'hình que, xếp thành chuỗi', 15, '#6b4fb8')}${T(440, 160, 'Soi ở vật kính 10x rồi 40x', 15)}${T(440, 190, 'Gram dương: nhuộm màu tím', 14, '#4a4f86')}`, 'lacto');
  };

  /* ===== Bài 29: Virus ===== */
  const virusHelix = `<rect x="-60" y="-12" width="120" height="24" rx="12" fill="#f7a8bd" stroke="#b5476f" stroke-width="2.5"/>${Array.from({ length: 12 }, (_, k) => `<path d="M${-54 + k * 10} -12 q5 12 0 24" stroke="#b5476f" stroke-width="2" fill="none"/>`).join('')}`;
  const virusCube = `<path d="M0 -44 L38 -22 L38 22 L0 44 L-38 22 L-38 -22z" fill="#b49be6" stroke="#6b4fb8" stroke-width="3"/><path d="M0 -44 L0 0 L38 22 M0 0 L-38 22 M-38 -22 L0 0 L38 -22" stroke="#6b4fb8" stroke-width="1.5" fill="none"/>`;
  const virusT4 = `<path d="M0 -60 L22 -48 L22 -24 L0 -12 L-22 -24 L-22 -48z" fill="#9ccaf9" stroke="#1f6fa8" stroke-width="3"/><rect x="-6" y="-12" width="12" height="40" fill="#cfe9f7" stroke="#1f6fa8" stroke-width="2"/><rect x="-14" y="28" width="28" height="6" fill="#1f6fa8"/>${[-1, 1].map(s => `<path d="M${s * 12} 34 l${s * 18} 20 l${s * 6} 16 M${s * 6} 34 l${s * 8} 26" stroke="#1f6fa8" stroke-width="2.5" fill="none"/>`).join('')}`;
  const virusEnv = (spk) => `<circle r="44" fill="#ffe3ea" stroke="#d0587e" stroke-width="5"/><circle r="30" fill="#fff6c8" stroke="#c9a400" stroke-width="3"/><path d="M-16 -4 q8 -14 16 0 t16 0" fill="none" stroke="#c2477e" stroke-width="3"/>${spk ? Array.from({ length: 14 }, (_, k) => { const a = k / 14 * Math.PI * 2; return `<path d="M${Math.cos(a) * 44} ${Math.sin(a) * 44} L${Math.cos(a) * 58} ${Math.sin(a) * 58}" stroke="#2e7d32" stroke-width="3"/><circle cx="${Math.cos(a) * 60}" cy="${Math.sin(a) * 60}" r="4" fill="#5cb85c"/>`; }).join('') : ''}`;
  window.ART_VIRUS = { virusHelix, virusCube, virusT4, virusEnv };
  ART.virusShapes = function () {
    return svg('0 0 720 250', `${bg(720, 250, '#f6f9ff')}${grid([['Dạng xoắn (virus cúm)', virusHelix, '#fff6f8'], ['Dạng khối (virus bại liệt)', virusCube, '#f6f2ff'], ['Dạng hỗn hợp (thể thực khuẩn)', at(0, 6, .9, virusT4), '#eef8ff']], 3, 240, 250)}`, 'vshapes');
  };
  ART.virusStructure = function () {
    return svg('0 0 640 300', `${bg(640, 300, '#fffaf0')}<g transform="translate(200,150) scale(1.9)">${virusEnv(true)}</g>
      ${tag(200, 150, 470, 70, 'Lõi: vật chất di truyền', 15, '#c2477e')}${tag(230, 180, 470, 140, 'Vỏ protein', 15, '#a08400')}${tag(272, 120, 470, 200, 'Vỏ ngoài', 15, '#b5476f')}${tag(300, 70, 470, 260, 'Gai glycoprotein', 15, '#2e7d32')}`, 'vstruct');
  };
  ART.virusVsBact = function () {
    return svg('0 0 680 260', `${bg(680, 260, '#f6f9ff')}${panel(12, 12, 320, 236, '#fbfde9')}<g transform="translate(172,120) scale(.9)">${CELL.bactCell()}</g>${lab(172, 210, 'Vi khuẩn: có cấu tạo tế bào', 14)}${T(172, 236, 'to hơn virus hàng trăm lần', 13)}
      ${panel(348, 12, 320, 236, '#fff6f8')}<g transform="translate(508,120) scale(.6)">${virusEnv(true)}</g>${lab(508, 210, 'Virus: chưa có cấu tạo tế bào', 14)}${T(508, 236, 'chỉ nhân lên trong tế bào sống', 13)}`, 'vvb');
  };
  ART.virusDiseases = function () {
    const flu = `<circle cx="0" cy="-10" r="26" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2"/><path d="M-10 -14 h6 M4 -14 h6" stroke="#1f2459" stroke-width="2"/><path d="M-8 2 q8 -6 16 0" stroke="#8a5a3a" stroke-width="2" fill="none"/><rect x="-6" y="-40" width="40" height="14" rx="6" fill="#e9f6ff" stroke="#5b8fb0" transform="rotate(20)"/>${T(30, -40, '🤒', 18)}`;
    const leaf = `<path d="M-40 20 q10 -60 80 -60 q-10 60 -80 60z" fill="#9bd17c" stroke="#2e7d32" stroke-width="2.5"/>${Array.from({ length: 8 }, (_, k) => `<circle cx="${-20 + (k * 13) % 50}" cy="${-20 + (k * 17) % 30}" r="6" fill="#e8e07a" opacity=".9"/>`).join('')}`;
    return svg('0 0 720 250', `${bg(720, 250, '#fffaf0')}${grid([['Người: cúm, thuỷ đậu, quai bị', flu, '#fff6f0'], ['Bò: lở mồm long móng', at(0, 6, .9, Z.cow()), '#f6f9ff'], ['Cây đậu: bệnh khảm lá', leaf, '#f1fbe9']], 3, 240, 250)}`, 'vdis');
  };
  ART.vaccineArt = function () {
    return svg('0 0 680 270', `${bg(680, 270, '#eef8ff')}
      ${panel(12, 12, 210, 246, '#fff')}<g transform="translate(117,110)"><rect x="-50" y="-10" width="80" height="20" rx="4" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2.5"/><rect x="30" y="-4" width="30" height="8" fill="#5b8fb0"/><rect x="-62" y="-14" width="12" height="28" fill="#c7ccd2"/><path d="M60 0 h24" stroke="#5b8fb0" stroke-width="2"/>${at(-10, 0, .2, virusEnv(false))}</g>${lab(117, 200, 'Vaccine: virus đã làm yếu', 13)}
      ${arrow(226, 130, 266, 130)}${panel(270, 12, 190, 246, '#fff')}<g transform="translate(365,110)">${Array.from({ length: 6 }, (_, k) => `<path transform="translate(${-40 + (k % 3) * 40},${-20 + Math.floor(k / 3) * 40})" d="M0 10 v-10 l-8 -8 M0 0 l8 -8" stroke="#3b7be3" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}</g>${lab(365, 200, 'Cơ thể "làm quen"', 13)}${T(365, 228, 'tạo kháng thể', 13)}
      ${arrow(464, 130, 504, 130)}${panel(508, 12, 160, 246, '#fff')}<g transform="translate(588,100)">${T(0, 10, '💪', 40)}${at(-30, 40, .18, virusEnv(true))}${T(-30, 46, '✖', 20, '#c0392b')}</g>${lab(588, 200, 'Gặp virus thật:', 13)}${T(588, 228, 'tiêu diệt nhanh', 13)}`, 'vaccine');
  };

  /* ===== Bài 30, 31: Nguyên sinh vật ===== */
  const algaGreen = `<circle r="26" fill="#bfe8a6" stroke="#3d8b2f" stroke-width="3"/><path d="M-14 -6 q14 -16 28 0 q-14 18 -28 0z" fill="#3fae49"/><circle cx="4" cy="8" r="5" fill="#9a7ad0"/>`;
  const diatom = `<path d="M-40 0 q40 -26 80 0 q-40 26 -80 0z" fill="#f5e6b0" stroke="#a88a00" stroke-width="3"/>${Array.from({ length: 9 }, (_, k) => `<path d="M${-28 + k * 7} -10 v20" stroke="#c9a400" stroke-width="1.5"/>`).join('')}<ellipse cx="0" cy="0" rx="12" ry="5" fill="#a0c860"/>`;
  const plasmo = `<circle r="30" fill="#e23b3b" stroke="#a01818" stroke-width="3"/><circle r="18" fill="#f07070"/><path d="M-10 -4 a8 8 0 1 0 14 4" fill="none" stroke="#6b4fb8" stroke-width="4"/><circle cx="4" cy="2" r="3.5" fill="#6b4fb8"/>`;
  window.ART_PROTIST = { algaGreen, diatom, plasmo };
  ART.protists = function () {
    const it = [['Trùng roi xanh', at(-10, 0, .9, M.euglena())], ['Trùng biến hình', at(0, 0, .8, M.amoeba())], ['Trùng giày', at(0, 0, .9, M.paramecium())], ['Trùng sốt rét (trong hồng cầu)', plasmo], ['Tảo lục đơn bào', algaGreen], ['Tảo silic', diatom]];
    return svg('0 0 720 340', `${bg(720, 340, '#eef8ff')}${grid(it.map(([n, b]) => [n, b, '#f6fbff']), 3, 240, 170)}`, 'protists');
  };
  ART.seaweedFood = function () {
    const weed = (c) => `<path d="M0 50 q-20 -30 0 -60 q20 -30 0 -50 M0 50 q20 -20 10 -50 q-10 -30 10 -40" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`;
    const jelly = `<path d="M-40 30 v-40 q40 -20 80 0 v40z" fill="#f48aa6" opacity=".85" stroke="#c2477e" stroke-width="2"/><path d="M-40 -10 q40 -20 80 0" fill="#ffc3d6" stroke="#c2477e" stroke-width="2"/>`;
    const sushi = `<circle r="34" fill="#2e4a2e"/><circle r="26" fill="#fff"/><circle r="10" fill="#f5a623"/><circle cx="8" cy="8" r="6" fill="#5cb85c"/>`;
    return svg('0 0 720 240', `${bg(720, 240, '#f6f9ff')}${grid([['Rong biển', weed('#3d8b2f'), '#e9f6ff'], ['Món ăn cuộn rong biển', sushi, '#fff'], ['Thạch làm từ tảo', jelly, '#fff6f8'], ['Tảo xoắn bổ dưỡng', `<path d="M-40 0 q10 -16 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#1f8a6a" stroke-width="8"/>`, '#effaf6']], 4, 180, 240)}`, 'seaweed');
  };
  ART.malariaCycle = function () {
    const mosq = `<ellipse cx="0" cy="0" rx="26" ry="7" fill="#4a4f55"/><circle cx="28" cy="-2" r="7" fill="#4a4f55"/><path d="M34 0 l24 6" stroke="#4a4f55" stroke-width="2"/><ellipse cx="-4" cy="-14" rx="18" ry="6" fill="#e9f6ff" stroke="#9aa0a6" transform="rotate(-20)"/>${[-14, -4, 6].map(x => `<path d="M${x} 6 l-10 22 M${x} 6 l8 22" stroke="#4a4f55" stroke-width="1.5"/>`).join('')}`;
    const person = c => `<circle cx="0" cy="-40" r="16" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2"/><path d="M-20 -20 h40 l6 50 h-52z" fill="${c}" stroke="#1f2459" stroke-width="2"/>`;
    return svg('0 0 720 300', `${bg(720, 300, '#fff8ec')}
      ${at(110, 160, 1.4, mosq)}${lab(110, 250, 'Muỗi Anophen mang mầm bệnh', 13)}
      ${arrow(190, 140, 260, 140, '#c2477e')}${T(225, 128, 'đốt', 13, '#c2477e')}
      ${at(330, 170, 1.3, person('#5bb6f5'))}${lab(330, 250, 'Vào gan rồi vào hồng cầu', 13)}
      ${arrow(400, 140, 470, 140, '#c2477e')}<g transform="translate(540,140)">${at(-30, 0, .8, plasmo)}${at(30, 0, .8, plasmo)}<path d="M50 -20 l12 -12 M54 -6 l16 -4" stroke="#a01818" stroke-width="3"/></g>${lab(540, 250, 'Phá vỡ hồng cầu: sốt, rét run', 13)}
      ${T(360, 40, 'Con đường truyền bệnh sốt rét', 18)}`, 'malaria');
  };
  ART.redTide = function () {
    return svg('0 0 640 260', `${bg(640, 260, '#eef8ff')}<rect x="12" y="80" width="616" height="168" rx="10" fill="#c0392b" opacity=".55"/>${Array.from({ length: 50 }, (_, k) => `<circle cx="${20 + (k * 53) % 600}" cy="${90 + (k * 37) % 150}" r="${2 + k % 3}" fill="#e23b3b"/>`).join('')}
      ${[0, 1, 2].map(k => `<g transform="translate(${150 + k * 160},${200 - k * 30}) rotate(180)">${Z.fish('#c7ccd2')}</g>`).join('')}<path d="M12 80 q160 -16 316 0 t300 0" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/>
      ${T(320, 40, '"Thuỷ triều đỏ": tảo nở hoa làm chết tôm, cá', 17, '#a01818')}`, 'redtide');
  };
  ART.cultureJar = function () {
    return svg('0 0 640 280', `${bg(640, 280, '#fffbe6')}<circle cx="560" cy="60" r="34" fill="#ffd54a"/>${[0, 1, 2].map(k => `<path d="M${520 - k * 20} ${90 + k * 10} l-${60 + k * 10} ${30 + k * 8}" stroke="#ffd54a" stroke-width="4"/>`).join('')}
      <g transform="translate(240,40)"><path d="M0 0 h140 v200 q0 20 -20 20 h-100 q-20 0 -20 -20z" fill="#e9f6ff" fill-opacity=".5" stroke="#5b8fb0" stroke-width="4"/><path d="M4 60 h132 v140 q0 16 -16 16 h-100 q-16 0 -16 -16z" fill="#a8c98a" opacity=".55"/>
        ${Array.from({ length: 16 }, (_, k) => `<path d="M${14 + (k * 17) % 110} ${200 - (k * 11) % 40} l${10 + k % 8} -${20 + k % 10}" stroke="#d4a017" stroke-width="3"/>`).join('')}</g>
      ${tag(300, 120, 110, 80, 'Nước ao, hồ', 14)}${tag(300, 222, 110, 200, 'Rơm, rạ, cỏ khô', 14)}${T(320, 272, 'Đặt lọ ở chỗ có ánh sáng một thời gian', 15)}`, 'culture');
  };

  /* ===== Bài 32, 33: Nấm ===== */
  const shroom = (cap, stem, dots) => `<path d="M-46 0 q0 -46 46 -46 q46 0 46 46z" fill="${cap}" stroke="#7a4a1e" stroke-width="3"/>${dots ? [[-22, -24], [10, -32], [26, -12], [-6, -12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('') : ''}<rect x="-10" y="0" width="20" height="44" rx="6" fill="${stem}" stroke="#7a4a1e" stroke-width="2.5"/>`;
  window.ART_FUNGI = { shroom };
  ART.fungiTypes = function () {
    const enoki = Array.from({ length: 7 }, (_, k) => `<path d="M${-18 + k * 6} 40 q${-6 + k * 2} -40 ${-12 + k * 4} -60" stroke="#f3ead6" stroke-width="5" fill="none"/><circle cx="${-30 + k * 10}" cy="-22" r="6" fill="#f8f1e0" stroke="#c9b27a"/>`).join('');
    const mold = `<rect x="-44" y="-10" width="88" height="40" rx="8" fill="#e8c07a" stroke="#a8743e" stroke-width="2.5"/>${Array.from({ length: 12 }, (_, k) => `<circle cx="${-34 + (k * 13) % 70}" cy="${-4 + (k * 7) % 20}" r="${4 + k % 3}" fill="#3b4a3b" opacity=".8"/>`).join('')}`;
    const yeast = Array.from({ length: 6 }, (_, k) => `<ellipse cx="${-30 + (k % 3) * 30}" cy="${-14 + Math.floor(k / 3) * 30}" rx="13" ry="10" fill="#f6efd8" stroke="#a88a00" stroke-width="2"/>${k % 2 ? `<ellipse cx="${-18 + (k % 3) * 30}" cy="${-22 + Math.floor(k / 3) * 30}" rx="6" ry="5" fill="#f6efd8" stroke="#a88a00" stroke-width="1.5"/>` : ''}`).join('');
    const lingzhi = `<path d="M-46 -6 q46 -40 92 0 q-46 16 -92 0z" fill="#9a3a1a" stroke="#5a1a0a" stroke-width="3"/><path d="M-40 -6 q40 -30 80 0" fill="none" stroke="#e8a040" stroke-width="3"/><path d="M-4 0 q-4 20 4 40 h6 q-4 -20 2 -40z" fill="#7a2a0a"/>`;
    return svg('0 0 720 240', `${bg(720, 240, '#fffaf0')}${grid([['a) Nấm kim châm', enoki], ['b) Nấm mốc', mold], ['c) Nấm men', yeast], ['d) Nấm linh chi', lingzhi]], 4, 180, 240)}`, 'fungi');
  };
  ART.fungiRoles = function () {
    const it = [['Phân huỷ xác sinh vật', `<path d="M-40 20 h80" stroke="#8a5a2b" stroke-width="6"/><path d="M-30 18 q10 -30 40 -20 q20 6 20 20z" fill="#c99a6a" stroke="#7a4a1e" stroke-width="2"/>${at(-20, 6, .3, shroom('#e8c07a', '#f8f1e0'))}${at(14, 4, .25, shroom('#e8c07a', '#f8f1e0'))}`],
      ['Làm thức ăn', at(0, 0, .7, shroom('#c98a3a', '#f3e2c4'))], ['Làm bánh mì, tương', `<path d="M-40 10 q0 -40 40 -40 q40 0 40 40z" fill="#e8b050" stroke="#a8743e" stroke-width="3"/><path d="M-20 -14 l8 10 M0 -20 l8 10 M20 -14 l8 10" stroke="#a8743e" stroke-width="3"/>`], ['Làm thuốc (linh chi)', `<path d="M-40 -6 q40 -34 80 0 q-40 14 -80 0z" fill="#9a3a1a" stroke="#5a1a0a" stroke-width="3"/><path d="M-4 0 q-4 18 4 34 h6 q-4 -18 2 -34z" fill="#7a2a0a"/>`]];
    return svg('0 0 720 230', `${bg(720, 230, '#f7fbf3')}${grid(it, 4, 180, 230)}`, 'froles');
  };
  ART.fungiHarm = function () {
    const ring = `<circle cx="0" cy="-6" r="40" fill="#f6d2b0"/><circle cx="0" cy="-6" r="22" fill="none" stroke="#d0587e" stroke-width="6" stroke-dasharray="3 3"/>`;
    const toxic = `${shroom('#e23b3b', '#fff', true)}<text x="40" y="-30" font-size="26">☠️</text>`;
    const moldy = `<path d="M-30 20 q-10 -40 10 -50 q30 -10 40 20 q10 30 -20 36 q-24 4 -30 -6z" fill="#e8c07a" stroke="#a8743e" stroke-width="2.5"/>${Array.from({ length: 8 }, (_, k) => `<circle cx="${-16 + (k * 9) % 34}" cy="${-14 + (k * 11) % 30}" r="5" fill="#3b6a3b" opacity=".8"/>`).join('')}`;
    return svg('0 0 720 240', `${bg(720, 240, '#fff6f6')}${grid([['Hắc lào: vết tròn, ngứa', ring], ['Nấm độc: sặc sỡ, mọc hoang', toxic], ['Lạc, bánh mốc có độc tố', moldy]], 3, 240, 240)}`, 'fharm');
  };
  ART.lichen = function () {
    return svg('0 0 640 240', `${bg(640, 240, '#f6f7fb')}<path d="M40 210 q60 -120 200 -150 q160 -30 240 60 q40 50 120 90z" fill="#9aa0a6" stroke="#6c727a" stroke-width="3"/>
      ${Array.from({ length: 14 }, (_, k) => `<path d="M${120 + (k * 37) % 360} ${120 + (k * 23) % 60} q10 -16 22 -6 q14 -10 18 6 q-10 14 -20 8 q-12 10 -20 -8z" fill="${['#c9d86a', '#e8a040', '#9bd17c'][k % 3]}" stroke="#6a7a1a" stroke-width="1.5"/>`).join('')}
      ${T(320, 36, 'Địa y = nấm + tảo sống cộng sinh', 18)}${T(320, 230, 'Nấm hút nước, muối khoáng · Tảo quang hợp nuôi cả hai', 14, '#4a4f86')}`, 'lichen');
  };
  ART.mushroomAnatomy = function () {
    return svg('0 0 640 340', `${bg(640, 340, '#fffaf0')}<g transform="translate(220,170)">
      <path d="M-110 -20 q0 -100 110 -100 q110 0 110 100 q-110 20 -220 0z" fill="#c98a3a" stroke="#7a4a1e" stroke-width="4"/>${[[-50, -70], [0, -90], [50, -66], [-80, -40], [80, -40]].map(([x, y]) => `<path d="M${x} ${y} l6 -6 l6 6z" fill="#e8c07a"/>`).join('')}
      ${Array.from({ length: 15 }, (_, k) => `<path d="M${-100 + k * 14} -18 L0 0" stroke="#a8743e" stroke-width="1.5"/>`).join('')}
      <rect x="-18" y="-8" width="36" height="130" rx="10" fill="#f3e2c4" stroke="#7a4a1e" stroke-width="3"/><path d="M-30 20 q30 14 60 0 l-6 10 q-24 10 -48 0z" fill="#fff8ec" stroke="#7a4a1e" stroke-width="2"/>
      <path d="M-34 120 q0 -26 34 -26 q34 0 34 26 q-34 12 -68 0z" fill="#f8f1e0" stroke="#7a4a1e" stroke-width="3"/>${Array.from({ length: 6 }, (_, k) => `<path d="M${-20 + k * 8} 128 q${-10 + k * 4} 20 ${-20 + k * 8} 30" stroke="#d9c7a6" stroke-width="2" fill="none"/>`).join('')}</g>
      ${tag(240, 80, 470, 50, 'Mũ nấm (có vảy)', 15)}${tag(260, 158, 470, 110, 'Phiến nấm', 15)}${tag(232, 196, 470, 170, 'Cổ nấm (vòng)', 15)}${tag(226, 240, 470, 220, 'Cuống nấm', 15)}${tag(240, 290, 470, 270, 'Bao gốc', 15)}${tag(210, 320, 470, 320, 'Sợi nấm', 15)}`, 'mushanat');
  };
  ART.moldSamples = function () {
    const bread = `<path d="M-50 30 v-50 q0 -24 26 -24 h48 q26 0 26 24 v50z" fill="#e8c07a" stroke="#a8743e" stroke-width="3"/><path d="M-40 26 v-40 q0 -16 18 -16 h44 q18 0 18 16 v40z" fill="#fff3d6"/>${Array.from({ length: 9 }, (_, k) => `<circle cx="${-26 + (k * 17) % 56}" cy="${-10 + (k * 13) % 30}" r="${5 + k % 3}" fill="#3b4a3b" opacity=".75"/>`).join('')}`;
    const orange = `<circle r="44" fill="#f5a623" stroke="#c46a00" stroke-width="3"/>${Array.from({ length: 8 }, (_, k) => `<circle cx="${-20 + (k * 13) % 44}" cy="${-20 + (k * 17) % 40}" r="${8 + k % 4}" fill="#9bd17c" opacity=".85"/><circle cx="${-20 + (k * 13) % 44}" cy="${-20 + (k * 17) % 40}" r="4" fill="#e9f6e0"/>`).join('')}`;
    const hyphae = `<circle r="50" fill="#fff" stroke="#1f2459" stroke-width="5"/>${Array.from({ length: 8 }, (_, k) => `<path d="M${-40 + k * 10} 36 q${k % 2 ? 10 : -10} -30 ${(k - 4) * 6} -60" stroke="#6c7a6c" stroke-width="2.5" fill="none"/><circle cx="${(k - 4) * 6}" cy="-26" r="6" fill="#3b4a3b"/>`).join('')}`;
    return svg('0 0 720 240', `${bg(720, 240, '#f7f8fc')}${grid([['Mốc trên bánh mì', bread], ['Mốc trên quả cam', orange], ['Sợi nấm mốc (kính hiển vi)', hyphae]], 3, 240, 240)}`, 'molds');
  };

  /* ===== Bài 34, 35: Thực vật ===== */
  const moss = `${Array.from({ length: 7 }, (_, k) => `<path d="M${-30 + k * 10} 30 v-30" stroke="#3d8b2f" stroke-width="3"/>${[0, 1, 2, 3].map(j => `<path d="M${-30 + k * 10} ${24 - j * 8} l-5 -4 M${-30 + k * 10} ${24 - j * 8} l5 -4" stroke="#5cb85c" stroke-width="2"/>`).join('')}`).join('')}<path d="M0 0 v-34" stroke="#a8743e" stroke-width="1.5"/><ellipse cx="0" cy="-38" rx="3" ry="6" fill="#a8743e"/><path d="M-36 32 h72" stroke="#8a5a2b" stroke-width="4"/>`;
  const fern = `${[-1, 1].map(s => [0, 1, 2, 3, 4, 5].map(k => `<path d="M0 ${30 - k * 12} q${s * (30 - k * 4)} -4 ${s * (44 - k * 6)} -14" stroke="#3d8b2f" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')).join('')}<path d="M0 40 V-46" stroke="#2e7d32" stroke-width="4"/><path d="M14 -40 q10 -10 4 -18 q-8 -2 -8 6" fill="none" stroke="#5cb85c" stroke-width="4"/>`;
  const pine = `<path d="M0 -60 L34 0 H14 L40 40 H-40 L-14 0 H-34z" fill="#2e7d32" stroke="#1f5a22" stroke-width="2"/><rect x="-6" y="40" width="12" height="20" fill="#7a4a1e"/><ellipse cx="22" cy="20" rx="7" ry="11" fill="#a0601e" stroke="#5a3a0a"/>`;
  const flowerPlant = `<path d="M0 50 V-10" stroke="#2e7d32" stroke-width="5"/><path d="M0 20 q-30 -6 -36 -24 q24 0 36 24z M0 30 q30 -6 36 -24 q-24 0 -36 24z" fill="#5cb85c"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-30" rx="9" ry="16" fill="#f48aa6" transform="rotate(${a} 0 -14)"/>`).join('')}<circle cx="0" cy="-14" r="8" fill="#f5c518"/>`;
  window.ART_PLANT = { moss, fern, pine, flowerPlant };
  ART.plantGroups = function () {
    const box = (x, y, w, s, c) => `<rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="34" rx="12" fill="${c}" stroke="#4a4f86" stroke-width="2"/>${T(x, y + 3, s, 14)}`;
    const line = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} V${(y1 + y2) / 2} H${x2} V${y2}" fill="none" stroke="#4a4f86" stroke-width="2.5"/>`;
    return svg('0 0 720 360', `${bg(720, 360, '#f7fbf3')}${box(360, 40, 160, 'Thực vật', '#fff')}
      ${line(360, 57, 140, 100)}${line(360, 57, 500, 100)}${box(140, 120, 210, 'Không có mạch', '#eaf7e6')}${box(500, 120, 190, 'Có mạch', '#e6f3ff')}
      ${line(500, 137, 360, 180)}${line(500, 137, 600, 180)}${box(360, 200, 140, 'Không hạt', '#fff')}${box(600, 200, 130, 'Có hạt', '#fff')}
      ${line(600, 217, 540, 255)}${line(600, 217, 660, 255)}
      ${at(140, 280, .9, moss)}${lab(140, 345, 'Rêu', 15, '#2e7d32')}${at(360, 290, .8, fern)}${lab(360, 345, 'Dương xỉ', 15, '#2e7d32')}
      ${at(540, 292, .7, pine)}${lab(540, 345, 'Hạt trần', 15, '#2e7d32')}${at(660, 292, .7, flowerPlant)}${lab(660, 345, 'Hạt kín', 15, '#2e7d32')}`, 'plgroups');
  };
  ART.plantCounts = function () {
    const d = [['Hạt kín', 10300, '#f48aa6'], ['Dương xỉ', 691, '#5cb85c'], ['Rêu', 481, '#9bd17c'], ['Hạt trần', 69, '#2e7d32']];
    return svg('0 0 640 280', `${bg(640, 280, '#fffaf0')}${T(320, 34, 'Số loài thực vật ở Việt Nam', 18)}${d.map(([n, v, c], i) => { const w = Math.max(6, v / 10300 * 400), y = 70 + i * 50; return `${T(110, y + 22, n, 16, '#1f2459', 'end')}<rect x="124" y="${y}" width="${w}" height="32" rx="8" fill="${c}"/>${T(134 + w, y + 22, v.toLocaleString('vi-VN') + ' loài', 15, '#1f2459', 'start')}`; }).join('')}${T(320, 268, 'Hạt kín nhiều loài nhất, thích nghi nhiều môi trường', 14, '#4a4f86')}`, 'plcount');
  };
  ART.plantSizes = function () {
    const cactus = `<path d="M-10 40 V-40 q0 -12 10 -12 q10 0 10 12 V40z M-10 0 h-16 v-20 q0 -8 -6 -8 q-6 0 -6 8 v28 h28 M10 -10 h16 v-20 q0 -8 6 -8 q6 0 6 8 v28 h-28" fill="#5cb85c" stroke="#2e7d32" stroke-width="2.5"/>`;
    const mangrove = `<path d="M0 -50 q-30 0 -36 20 q-10 30 36 30 q46 0 36 -30 q-6 -20 -36 -20z" fill="#3d8b2f"/><path d="M0 0 v20 M0 20 q-20 4 -24 20 M0 20 q20 4 24 20 M0 20 q-6 10 -4 20 M0 20 q6 10 4 20" stroke="#7a4a1e" stroke-width="4" fill="none"/><path d="M-40 34 h80" stroke="#7cc4f5" stroke-width="6" opacity=".7"/>`;
    const lotus = `<ellipse cx="0" cy="20" rx="56" ry="16" fill="#5cb85c" stroke="#2e7d32" stroke-width="2"/><path d="M0 20 L0 4" stroke="#2e7d32"/><ellipse cx="-30" cy="0" rx="8" ry="4" fill="#9bd17c"/><ellipse cx="20" cy="6" rx="5" ry="3" fill="#9bd17c"/>`;
    return svg('0 0 720 240', `${bg(720, 240, '#eef8ff')}${grid([['Xương rồng: sa mạc', cactus, '#fff6e0'], ['Cây đước: nước lợ', mangrove, '#e9f6ff'], ['Nong tằm: lá to hơn 1 m', lotus, '#eaf7e6'], ['Rêu: cao 1 – 2 cm', at(0, 0, .8, moss), '#f7fbf3']], 4, 180, 240)}`, 'plsizes');
  };
  ART.mossFern = function () {
    return svg('0 0 680 280', `${bg(680, 280, '#f7fbf3')}${panel(12, 12, 320, 256, '#fff')}${at(172, 130, 1.7, moss)}${tag(172, 66, 260, 60, 'Túi bào tử', 13)}${tag(146, 150, 60, 230, 'Rễ giả', 13)}${lab(172, 40, 'Rêu: không có mạch dẫn', 15, '#2e7d32')}
      ${panel(348, 12, 320, 256, '#fff')}${at(508, 150, 1.6, fern)}${tag(540, 90, 620, 60, 'Lá non cuộn tròn', 13)}${lab(508, 40, 'Dương xỉ: có mạch, sinh sản bằng bào tử', 13, '#2e7d32')}`, 'mossfern');
  };
  ART.pineAngio = function () {
    const cone = `<ellipse cx="0" cy="0" rx="26" ry="40" fill="#a0601e" stroke="#5a3a0a" stroke-width="3"/>${Array.from({ length: 8 }, (_, k) => `<path d="M-22 ${-28 + k * 8} q22 6 44 0" stroke="#5a3a0a" stroke-width="2" fill="none"/>`).join('')}<ellipse cx="30" cy="-10" rx="6" ry="9" fill="#e8c07a" stroke="#a8743e"/>`;
    const pumpkin = `<path d="M-56 0 q0 -50 56 -50 q56 0 56 50 q0 46 -56 46 q-56 0 -56 -46z" fill="#f5a623" stroke="#c46a00" stroke-width="3"/><path d="M-44 0 q0 -36 44 -36 q44 0 44 36 q0 34 -44 34 q-44 0 -44 -34z" fill="#ffd590"/>${Array.from({ length: 10 }, (_, k) => `<ellipse cx="${-26 + (k % 5) * 13}" cy="${-8 + Math.floor(k / 5) * 18}" rx="4" ry="7" fill="#fff8ec" stroke="#c9a46a"/>`).join('')}`;
    return svg('0 0 680 280', `${bg(680, 280, '#fffaf0')}${panel(12, 12, 320, 256, '#f1fbe9')}${at(110, 150, 1.4, pine)}${at(240, 150, 1.3, cone)}${tag(280, 136, 260, 230, 'Hạt nằm lộ trên lá noãn', 13)}${lab(172, 40, 'Hạt trần: cây thông, có nón', 15, '#2e7d32')}
      ${panel(348, 12, 320, 256, '#fff6f0')}${at(508, 150, 1.2, pumpkin)}${tag(508, 150, 508, 236, 'Hạt nằm trong quả', 13)}${lab(508, 40, 'Hạt kín: có hoa, quả chứa hạt', 15, '#c2477e')}`, 'pineangio');
  };
  ART.forestRain = function () {
    const tree = `<path d="M0 0 v-30" stroke="#7a4a1e" stroke-width="6"/><circle cx="0" cy="-44" r="22" fill="#3d8b2f"/>`;
    const rain = Array.from({ length: 16 }, (_, k) => `<path class="rain" style="animation-delay:${k * .1}s" d="M${30 + (k * 19) % 280} ${20 + (k * 7) % 30} l-4 12" stroke="#3fa7f0" stroke-width="2.5"/>`).join('');
    return svg('0 0 680 280', `${bg(680, 280, '#eef4fa')}
      <g>${rain}<path d="M12 240 L160 120 L328 240z" fill="#8a5a2b"/>${[60, 100, 140, 180, 220, 260].map(x => at(x, 240 - (x < 160 ? (x - 12) * .81 : (328 - x) * .71), .9, tree)).join('')}<path d="M210 250 h80" stroke="#7cc4f5" stroke-width="4"/>${lab(170, 272, 'a) Có rừng: nước thấm, chảy ít', 13, '#2e7d32')}</g>
      <g transform="translate(340,0)">${rain}<path d="M12 240 L160 120 L328 240z" fill="#c9a26a"/><path d="M180 150 q30 40 40 90 M140 150 q-20 50 -40 90" stroke="#7cc4f5" stroke-width="6" fill="none"/><path d="M230 236 q40 -10 90 4 v10 h-100z" fill="#a0601e" opacity=".8"/>${lab(170, 272, 'b) Đồi trọc: nước cuốn đất, xói mòn', 13, '#c0392b')}</g>`, 'forestrain');
  };
  ART.plantRoles = function () {
    const it = [['Cho oxygen, hút carbon dioxide', `${at(0, 20, 1.2, pine)}${T(-40, -30, 'O₂', 16, '#1f6fa8')}${T(40, -30, 'CO₂', 16, '#6c727a')}`], ['Thức ăn cho động vật', `${at(-18, 10, .7, flowerPlant)}${at(30, 24, .5, Z.rabbit())}`], ['Làm nhà cho động vật', `${at(0, 30, 1.2, pine)}${at(10, -10, .35, Z.bird('#f5a623'))}`], ['Lương thực, gỗ, thuốc', `<path d="M-30 40 q0 -60 6 -80 M-10 40 q0 -60 6 -80 M10 40 q0 -60 6 -80" stroke="#d4a017" stroke-width="3" fill="none"/><ellipse cx="-24" cy="-40" rx="5" ry="12" fill="#e8c07a"/><ellipse cx="-4" cy="-40" rx="5" ry="12" fill="#e8c07a"/><ellipse cx="16" cy="-40" rx="5" ry="12" fill="#e8c07a"/>`]];
    return svg('0 0 720 240', `${bg(720, 240, '#f7fbf3')}${grid(it, 4, 180, 240)}`, 'plroles');
  };
  ART.poisonPlants = function () {
    const oleander = `<path d="M0 40 V-10" stroke="#2e7d32" stroke-width="4"/>${[0, 1, 2].map(k => `<path d="M0 ${30 - k * 14} q-30 -4 -40 -14 M0 ${30 - k * 14} q30 -4 40 -14" stroke="#3d8b2f" stroke-width="5" fill="none"/>`).join('')}${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-26" rx="7" ry="13" fill="#f48aa6" transform="rotate(${a} 0 -12)"/>`).join('')}`;
    const datura = `<path d="M0 40 V0" stroke="#2e7d32" stroke-width="4"/><path d="M0 0 l-16 -50 h32z" fill="#fff" stroke="#9aa0a6" stroke-width="2"/><path d="M-16 -50 q16 -10 32 0" fill="#f3f0ff" stroke="#9aa0a6" stroke-width="2"/>`;
    const poppy = `<path d="M0 40 V-6" stroke="#2e7d32" stroke-width="4"/>${[0, 90, 180, 270].map(a => `<ellipse cx="0" cy="-26" rx="14" ry="16" fill="#e23b3b" transform="rotate(${a} 0 -14)"/>`).join('')}<circle cx="0" cy="-14" r="6" fill="#3b2a1a"/>`;
    return svg('0 0 720 240', `${bg(720, 240, '#fff6f6')}${grid([['Trúc đào: chất độc trong cây', oleander], ['Cà độc dược: nhựa gây dị ứng da', datura], ['Anh túc: chất gây nghiện', poppy]], 3, 240, 240)}`, 'poison');
  };

  /* ===== Bài 36, 37: Động vật ===== */
  ART.invertebrates = function () {
    const it = [['Ruột khoang: thuỷ tức, sứa', at(0, 0, .9, Z.jelly())], ['Giun dẹp: sán dây', at(0, 0, .8, Z.tapeworm())], ['Giun tròn: giun đũa', at(0, 0, .9, Z.roundworm())], ['Giun đốt: giun đất', at(0, 0, .9, Z.worm())], ['Thân mềm: ốc, mực', at(0, 0, .9, Z.snail())], ['Chân khớp: tôm, châu chấu', at(0, 0, .8, Z.shrimp())]];
    return svg('0 0 720 340', `${bg(720, 340, '#f7f8fc')}${grid(it, 3, 240, 170)}`, 'inverts');
  };
  ART.vertebrates = function () {
    const shark = `<path d="M-50 0 q40 -24 90 0 q-50 20 -90 0z" fill="#9aa0a6" stroke="#5b6168" stroke-width="2.5"/><path d="M0 -12 l8 -20 l10 18z M40 0 l16 -16 v32z" fill="#9aa0a6" stroke="#5b6168" stroke-width="2"/><circle cx="-34" cy="-3" r="2.5" fill="#1f2459"/>`;
    const it = [['Cá: hô hấp bằng mang', at(0, 0, .9, Z.fish())], ['Lưỡng cư: ếch, cóc', at(0, 0, .9, Z.frog())], ['Bò sát: rùa, rắn', at(0, 0, .8, Z.turtle())], ['Chim: lông vũ, cánh', at(0, 0, .9, Z.bird())], ['Thú: lông mao, nuôi con bằng sữa', at(0, 0, .8, Z.cow())], ['Cá sụn: cá nhám', at(0, 0, .8, shark)]];
    return svg('0 0 720 340', `${bg(720, 340, '#eef8ff')}${grid(it, 3, 240, 170)}`, 'verts');
  };
  ART.foodChain = function () {
    const veg = `<path d="M0 30 V-10" stroke="#2e7d32" stroke-width="4"/><path d="M0 10 q-30 -10 -30 -36 q26 6 30 36z M0 0 q30 -10 30 -36 q-26 6 -30 36z" fill="#5cb85c" stroke="#2e7d32" stroke-width="2"/>`;
    return svg('0 0 680 220', `${bg(680, 220, '#f7fbf3')}${at(100, 110, 1.3, veg)}${lab(100, 196, 'Rau', 15)}${arrow(160, 110, 250, 110)}${at(320, 110, 1.3, Z.mouse())}${lab(320, 196, 'Chuột', 15)}${arrow(400, 110, 490, 110)}${at(570, 110, 1.2, Z.snake())}${lab(570, 196, 'Rắn', 15)}${T(340, 36, 'Một chuỗi thức ăn: mũi tên chỉ "được ăn bởi"', 16)}`, 'fchain');
  };
  ART.animalUses = function () {
    const it = [['Thực phẩm: bò, lợn, gà, tôm', at(0, 0, .8, Z.pig())], ['Nguyên liệu: lông cừu, mật ong', at(0, 0, 1.2, Z.bee())], ['Thụ phấn, phát tán hạt', at(0, 0, .8, Z.butterfly('#f48aa6'))], ['Cải tạo đất: giun đất', at(0, 0, .9, Z.worm())]];
    return svg('0 0 720 230', `${bg(720, 230, '#fffaf0')}${grid(it, 4, 180, 230)}`, 'auses');
  };
  ART.animalHarm = function () {
    const mosq = `<ellipse cx="0" cy="0" rx="26" ry="7" fill="#4a4f55"/><circle cx="28" cy="-2" r="7" fill="#4a4f55"/><path d="M34 0 l24 6" stroke="#4a4f55" stroke-width="2"/><ellipse cx="-4" cy="-14" rx="18" ry="6" fill="#e9f6ff" stroke="#9aa0a6" transform="rotate(-20)"/>`;
    const goldenSnail = `<g transform="scale(1)">${Z.snail().replace(/#c98a3a/g, '#e8b030')}</g>`;
    const it = [['Muỗi truyền bệnh sốt rét', at(0, 0, 1.2, mosq)], ['Ốc bươu vàng hại lúa', goldenSnail], ['Chuột phá hoại, truyền bệnh', at(0, 0, .9, Z.mouse())], ['Sán dây kí sinh', at(0, 0, .8, Z.tapeworm())]];
    return svg('0 0 720 230', `${bg(720, 230, '#fff6f6')}${grid(it, 4, 180, 230)}`, 'aharm');
  };
  ART.camoArt = function () {
    return svg('0 0 680 260', `${bg(680, 260, '#eaf7e6')}${panel(12, 12, 320, 236, '#7cbf5a')}${Array.from({ length: 12 }, (_, k) => `<path d="M${30 + (k * 53) % 280} ${40 + (k * 37) % 180} q20 -20 40 0 q-20 20 -40 0z" fill="#5cb85c" stroke="#3d8b2f"/>`).join('')}${at(170, 140, 1, Z.hopper('#6fbf55'))}${lab(172, 236, 'Châu chấu xanh giữa lá', 14)}
      ${panel(348, 12, 320, 236, '#a8743e')}${Array.from({ length: 10 }, (_, k) => `<path d="M${370 + (k * 41) % 280} ${40 + (k * 31) % 170} l20 4" stroke="#7a4a1e" stroke-width="3"/>`).join('')}<g transform="translate(508,130)"><path d="M-70 0 h140" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><path d="M-20 0 h60" stroke="#9a6a3a" stroke-width="7" stroke-linecap="round"/><path d="M-10 0 l-6 10 M10 0 l4 10 M30 0 l6 10" stroke="#9a6a3a" stroke-width="2"/></g>${lab(508, 236, 'Bọ que giống cành cây', 14)}${T(340, 30, 'Màu sắc, hình dạng nguỵ trang giúp động vật lẩn trốn', 14, '#1f2459')}`, 'camo');
  };

  /* ===== Bài 38: Đa dạng sinh học ===== */
  ART.biodiversity = function () {
    return svg('0 0 700 280', `${bg(700, 280, '#eef8ff')}${panel(12, 12, 330, 256, '#eaf7e6')}${[40, 100, 170, 240, 300].map((x, k) => at(x, 170 - k % 2 * 20, 1 + (k % 3) * .2, `<path d="M0 60 V0" stroke="#7a4a1e" stroke-width="7"/><circle cx="0" cy="-10" r="${28 + k * 3}" fill="${['#3d8b2f', '#5cb85c', '#2e7d32'][k % 3]}"/>`)).join('')}${at(120, 220, .5, Z.rabbit())}${at(250, 70, .5, Z.bird('#f5a623'))}${at(210, 226, .5, Z.butterfly('#f48aa6'))}${lab(177, 258, 'Hệ sinh thái trên cạn', 14)}
      ${panel(358, 12, 330, 256, '#bfe3fb')}${at(450, 90, .8, Z.fish('#f5a623'))}${at(600, 140, .7, Z.fish('#3fa7f0'))}${at(560, 70, .6, Z.jelly())}${at(470, 200, .7, Z.shrimp())}<path d="M370 240 q40 -50 60 0 q20 -40 40 0 M600 250 q10 -60 20 -80 M620 250 q10 -40 30 -60" stroke="#3d8b2f" stroke-width="6" fill="none"/>${lab(523, 258, 'Hệ sinh thái dưới nước', 14)}`, 'biodiv');
  };
  ART.foodWeb = function () {
    const N = { grass: [100, 200, 'Cỏ, lúa'], hop: [290, 220, 'Châu chấu'], mouse: [290, 105, 'Chuột'], frog: [470, 220, 'Ếch'], snake: [590, 120, 'Rắn'], bird: [450, 55, 'Chim'] };
    const sh = (a, b) => { const [x1, y1] = N[a], [x2, y2] = N[b], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; return arrow(x1 + ux * 44, y1 + uy * 44, x2 - ux * 46, y2 - uy * 46, '#7a80a8'); };
    const L = [['grass', 'hop'], ['grass', 'mouse'], ['hop', 'frog'], ['hop', 'bird'], ['mouse', 'snake'], ['frog', 'snake'], ['mouse', 'bird']];
    return svg('0 0 680 280', `${bg(680, 280, '#f7fbf3')}${L.map(([a, b]) => sh(a, b)).join('')}${Object.values(N).map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="42" fill="#fff" stroke="#4a4f86" stroke-width="2.5"/>${T(x, y + 5, n, 14)}`).join('')}${T(110, 50, 'Lưới thức ăn', 18)}`, 'fweb');
  };
  ART.bioThreats = function () {
    const stump = `<path d="M-30 30 h60 l-6 -30 h-48z" fill="#a8743e" stroke="#5a3a0a" stroke-width="2.5"/><ellipse cx="0" cy="0" rx="24" ry="7" fill="#e8c07a" stroke="#5a3a0a"/>${T(36, -10, '🪓', 26)}`;
    const trap = `<path d="M-40 20 h80" stroke="#6c727a" stroke-width="4"/>${at(0, 0, .6, Z.bird('#c7ccd2'))}<path d="M-30 -30 l60 60 M30 -30 l-60 60" stroke="#c0392b" stroke-width="5"/>`;
    const smoke = `<rect x="-36" y="-10" width="30" height="50" fill="#8e949c"/><rect x="6" y="-30" width="20" height="70" fill="#8e949c"/><g class="rise"><circle cx="16" cy="-44" r="12" fill="#6c727a" opacity=".6"/><circle cx="26" cy="-64" r="16" fill="#6c727a" opacity=".4"/></g>`;
    const it = [['Chặt phá rừng', stump], ['Săn bắt động vật hoang dã', trap], ['Ô nhiễm môi trường', smoke]];
    return svg('0 0 720 240', `${bg(720, 240, '#fff6f6')}${grid(it, 3, 240, 240)}`, 'threats');
  };
  ART.bioProtect = function () {
    const sapling = `<path d="M-40 40 h80" stroke="#8a5a2b" stroke-width="6"/><path d="M0 40 V0" stroke="#2e7d32" stroke-width="4"/><path d="M0 10 q-24 -6 -26 -26 q20 2 26 26z M0 0 q24 -6 26 -26 q-20 2 -26 26z" fill="#5cb85c"/>`;
    const park = `<path d="M-50 30 L0 -36 L50 30z" fill="#3d8b2f"/><rect x="-40" y="20" width="80" height="22" rx="4" fill="#a8743e"/>${T(0, 36, 'VƯỜN QUỐC GIA', 9, '#fff')}`;
    const ban = `<circle r="40" fill="#fff" stroke="#c0392b" stroke-width="7"/>${at(0, 0, .5, Z.turtle())}<path d="M-28 -28 L28 28" stroke="#c0392b" stroke-width="7"/>`;
    const it = [['Trồng và bảo vệ rừng', sapling], ['Xây dựng vườn quốc gia, khu bảo tồn', park], ['Cấm buôn bán động vật quý hiếm', ban]];
    return svg('0 0 720 240', `${bg(720, 240, '#f1fbe9')}${grid(it, 3, 240, 240)}`, 'protect');
  };

  /* ===== Bài 39: Tìm hiểu sinh vật ngoài thiên nhiên ===== */
  ART.fieldKit = function () {
    const it = [['Ống nhòm', `<rect x="-36" y="-16" width="30" height="40" rx="10" fill="#2b2d33"/><rect x="6" y="-16" width="30" height="40" rx="10" fill="#2b2d33"/><rect x="-8" y="-6" width="16" height="12" fill="#4a4f55"/><circle cx="-21" cy="20" r="10" fill="#7cc4f5"/><circle cx="21" cy="20" r="10" fill="#7cc4f5"/>`], ['Kính lúp', `<circle cx="-6" cy="-8" r="22" fill="#e9f6ff" stroke="#2b2d33" stroke-width="5"/><path d="M10 8 l26 26" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/>`],
      ['Vợt bắt bướm', `<path d="M-40 40 L10 -10" stroke="#8a5a2b" stroke-width="5"/><ellipse cx="22" cy="-22" rx="22" ry="16" fill="none" stroke="#6c727a" stroke-width="3"/><path d="M4 -16 q18 44 38 -4" fill="#f2f4fa" stroke="#c7ccd2"/>`], ['Lọ đựng mẫu', `<rect x="-20" y="-30" width="40" height="64" rx="8" fill="#e9f6ff" fill-opacity=".6" stroke="#5b8fb0" stroke-width="3"/><rect x="-22" y="-40" width="44" height="12" rx="3" fill="#c2477e"/>`],
      ['Sổ ghi chép, bút chì', `<rect x="-30" y="-36" width="54" height="70" rx="4" fill="#fff" stroke="#9aa0a6" stroke-width="2.5"/><path d="M-22 -20 h38 M-22 -8 h38 M-22 4 h30" stroke="#cfd3d8" stroke-width="2"/><path d="M28 30 l14 -60 l6 2 l-14 60z" fill="#f5c518" stroke="#a88a00"/>`], ['Máy ảnh, điện thoại', `<rect x="-36" y="-22" width="72" height="46" rx="8" fill="#4a4f55"/><circle cx="0" cy="2" r="14" fill="#7cc4f5" stroke="#2b2d33" stroke-width="4"/><rect x="18" y="-30" width="14" height="10" rx="2" fill="#4a4f55"/>`],
      ['Nhãn dán mẫu', `<rect x="-36" y="-22" width="72" height="46" rx="4" fill="#fff" stroke="#9aa0a6" stroke-width="2"/><circle cx="-28" cy="-14" r="3" fill="#9aa0a6"/><path d="M-20 -6 h44 M-20 6 h36" stroke="#cfd3d8" stroke-width="2"/>`], ['Panh kẹp', `<path d="M-30 30 L20 -30 M-20 34 L28 -24" stroke="#8e949c" stroke-width="5" stroke-linecap="round"/>`]];
    return svg('0 0 720 300', `${bg(720, 300, '#f7fbf3')}${grid(it, 4, 180, 150)}`, 'fieldkit');
  };
})();
