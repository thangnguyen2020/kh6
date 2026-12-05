/* Hình minh hoạ chi tiết – Hỗn hợp, tách chất (Bài 16, 17) và Tế bào (Bài 18–21, 24) */
(function () {
  'use strict';
  const ART = window.ART, T = ART.T, B = window.ART_BIO;
  const svg = (vb, body, cls) => `<svg class="art ${cls || ''}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
  const bg = (w, h, c) => `<rect width="${w}" height="${h}" rx="18" fill="${c || '#fffaf0'}"/>`;
  const at = (x, y, s, body) => `<g transform="translate(${x},${y}) scale(${s || 1})">${body}</g>`;
  const panel = (x, y, w, hh, c) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="14" fill="${c || '#fff'}"/>`;
  const lab = (x, y, s, fs, col) => { fs = fs || 16; const w = s.length * fs * .56 + 24; return `<rect x="${x - w / 2}" y="${y - fs - 3}" width="${w}" height="${fs + 12}" rx="${(fs + 12) / 2}" fill="#fff" opacity=".95" stroke="#dfe2f5"/>${T(x, y, s, fs, col)}`; };
  /* Đường chỉ dẫn + nhãn: từ điểm (x1,y1) tới nhãn ở (x2,y2) */
  const tag = (x1, y1, x2, y2, s, fs, col) => `<path d="M${x1} ${y1} L${x2} ${y2 - 6}" stroke="#4a4f86" stroke-width="1.8"/><circle cx="${x1}" cy="${y1}" r="3.5" fill="#4a4f86"/>${lab(x2, y2 + 8, s, fs || 14, col)}`;
  const grid = (items, cols, cw, ch) => items.map(([name, body, c], i) => { const x = (i % cols) * cw, y = Math.floor(i / cols) * ch, fs = Math.max(12, Math.min(16, Math.floor((cw - 24) / (name.length * .56)))); return `<g transform="translate(${x},${y})">${panel(6, 6, cw - 12, ch - 12, c || '#fff')}<g transform="translate(${cw / 2},${ch / 2 - 10})">${body}</g>${lab(cw / 2, ch - 18, name, fs)}</g>`; }).join('');

  /* ---- Dụng cụ thuỷ tinh ---- */
  const cup = (w, hh, fill, lvl, extra) => `<path d="M${-w / 2} ${-hh} L${-w / 2 + 6} 0 H${w / 2 - 6} L${w / 2} ${-hh}" fill="none" stroke="#5b8fb0" stroke-width="3.5"/>
    <path d="M${-w / 2 + 3 + (1 - lvl) * 0} ${-hh * lvl} L${-w / 2 + 7} -2 H${w / 2 - 7} L${w / 2 - 3} ${-hh * lvl}z" fill="${fill}" opacity=".8"/>${extra || ''}<path d="M${-w / 2 + 9} ${-hh + 10} V-10" stroke="#fff" stroke-width="4" opacity=".55"/>`;
  const tube = (fill, lvl, extra) => `<path d="M-14 -110 V-14 a14 14 0 0 0 28 0 V-110" fill="#fff" fill-opacity=".4" stroke="#5b8fb0" stroke-width="3"/><path d="M-11 ${-96 * lvl} V-14 a11 11 0 0 0 22 0 V${-96 * lvl}z" fill="${fill}" opacity=".85"/>${extra || ''}<path d="M-6 -100 V-20" stroke="#fff" stroke-width="3" opacity=".6"/>`;
  const lampS = (on) => `<path d="M-26 0 q0 -30 26 -34 q26 4 26 34z" fill="#cfe9f7" stroke="#5b8fb0" stroke-width="3"/><rect x="-6" y="-46" width="12" height="12" rx="3" fill="#8a7f6a"/>${on ? '<path d="M0 -84 q-12 16 -8 28 q4 8 8 8 q4 0 8 -8 q4 -12 -8 -28z" fill="#ffb238"/><path d="M0 -70 q-5 8 -3 14 q1 3 3 3 q2 0 3 -3 q2 -6 -3 -14z" fill="#fff3a0"/>' : ''}`;
  const spoon = `<ellipse cx="0" cy="0" rx="12" ry="7" fill="#c7ccd2" stroke="#6c727a" stroke-width="2"/><path d="M10 -3 l40 -18" stroke="#6c727a" stroke-width="5" stroke-linecap="round"/>`;

  /* ---- Tế bào ---- */
  const animalCell = (o) => { o = o || {}; return `<path d="M-70 -10 q-6 -50 44 -58 q40 -10 70 16 q34 26 20 64 q-12 40 -60 44 q-50 4 -68 -26 q-10 -18 -6 -40z" fill="#ffe3ea" stroke="#d0587e" stroke-width="5"/>
    ${[[-40, -30], [30, -30], [-30, 34], [40, 22], [10, 46], [-52, 8]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#f7a8bd" transform="rotate(${x} ${x} ${y})"/>`).join('')}
    ${[[-20, -46], [52, -4], [-58, -22], [22, 34], [-6, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#b5476f"/>`).join('')}
    <circle cx="4" cy="2" r="${o.nr || 24}" fill="#b49be6" stroke="#6b4fb8" stroke-width="4"/><circle cx="10" cy="-4" r="7" fill="#7a5fc9"/>`; };
  const plantCell = (o) => { o = o || {}; return `<rect x="-86" y="-62" width="172" height="124" rx="10" fill="#c9e7a6" stroke="#5d9b2f" stroke-width="10"/><rect x="-76" y="-52" width="152" height="104" rx="6" fill="#eaf7d8" stroke="#8cc152" stroke-width="2.5"/>
    <rect x="-40" y="-36" width="90" height="70" rx="26" fill="#d4ecff" stroke="#6aa8d8" stroke-width="2.5"/>
    ${[[-62, -38], [-64, 0], [-60, 36], [62, -38], [64, 30], [-20, 44], [20, -46]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="6.5" fill="#3fae49" stroke="#2a7d33" stroke-width="1.5"/><path d="M${x - 6} ${y} h12" stroke="#a7e08a" stroke-width="1.5"/>`).join('')}
    <circle cx="-54" cy="-16" r="${o.nr || 15}" fill="#b49be6" stroke="#6b4fb8" stroke-width="3"/><circle cx="-50" cy="-19" r="5" fill="#7a5fc9"/>`; };
  const bactCell = () => `<rect x="-80" y="-34" width="160" height="68" rx="34" fill="#eaf6c9" stroke="#8a9a2c" stroke-width="7"/><rect x="-74" y="-28" width="148" height="56" rx="28" fill="#f6fbe4" stroke="#b5c94a" stroke-width="2"/>
    <path d="M-30 -4 q10 -16 20 0 t20 0 t20 0 q-6 14 -20 8 t-20 2 t-20 -10" fill="none" stroke="#c2477e" stroke-width="3"/>${[[-56, -12], [-48, 12], [50, -12], [56, 10], [36, 16], [-10, 18], [10, -18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#6c7a1a"/>`).join('')}
    <path d="M80 0 q20 -10 30 6 q10 16 28 4" fill="none" stroke="#8a9a2c" stroke-width="3"/>`;
  window.ART_CELL = { animalCell, plantCell, bactCell };

  /* ---- Sinh vật đơn bào trong nước ao ---- */
  const micro = {
    paramecium: () => `<path d="M-46 4 q-6 -24 26 -28 q30 -4 52 8 q18 14 6 26 q-18 14 -46 6 q-34 -2 -38 -12z" fill="#e6f1d0" stroke="#6a8f2a" stroke-width="3"/>${Array.from({ length: 22 }, (_, k) => { const a = k / 22 * Math.PI * 2; return `<path d="M${Math.cos(a) * 46} ${Math.sin(a) * 20 + 2} l${Math.cos(a) * 7} ${Math.sin(a) * 7}" stroke="#6a8f2a" stroke-width="1.4"/>`; }).join('')}<ellipse cx="-4" cy="0" rx="10" ry="7" fill="#9a7ad0"/><circle cx="24" cy="2" r="5" fill="#bfe3fb" stroke="#5b8fb0"/><circle cx="-26" cy="-2" r="5" fill="#bfe3fb" stroke="#5b8fb0"/><path d="M6 12 q6 -6 14 -2" stroke="#6a8f2a" stroke-width="2" fill="none"/>`,
    euglena: () => `<path d="M-40 0 q20 -20 60 -8 q14 6 18 8 q-4 2 -18 8 q-40 12 -60 -8z" fill="#bfe8a6" stroke="#3d8b2f" stroke-width="3"/>${[[-22, -4], [-10, 4], [4, -4], [-28, 3], [12, 4]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#3fae49"/>`).join('')}<circle cx="28" cy="-2" r="3.5" fill="#e23b3b"/><circle cx="-6" cy="0" r="6" fill="#9a7ad0"/><path d="M38 0 q14 -16 26 -4 q10 12 24 -6" fill="none" stroke="#3d8b2f" stroke-width="2.5"/>`,
    amoeba: () => B.amoeba(),
    vorticella: () => `<path d="M0 60 q-10 -20 6 -40 q-14 30 -6 40" stroke="#8a9a2c" stroke-width="3" fill="none"/><path d="M-26 -30 q0 34 22 50 h8 q22 -16 22 -50 q-26 -10 -52 0z" fill="#eaf3d0" stroke="#6a8f2a" stroke-width="3"/><ellipse cx="0" cy="-30" rx="26" ry="6" fill="#d4e8a6" stroke="#6a8f2a" stroke-width="2"/>${Array.from({ length: 9 }, (_, k) => `<path d="M${-24 + k * 6} -34 l${-2 + k * .5} -8" stroke="#6a8f2a" stroke-width="1.4"/>`).join('')}<path d="M-6 -6 q6 10 0 18" stroke="#9a7ad0" stroke-width="5" fill="none"/>`,
    rotifer: () => `<path d="M-14 -24 q-8 30 4 60 l4 14 l4 -14 q12 -30 4 -60z" fill="#f4e6c8" stroke="#a8743e" stroke-width="3"/><circle cx="-14" cy="-30" r="12" fill="#f4e6c8" stroke="#a8743e" stroke-width="3"/><circle cx="14" cy="-30" r="12" fill="#f4e6c8" stroke="#a8743e" stroke-width="3"/><g class="spin-slow" style="transform-origin:-14px -30px;animation-duration:1.5s">${Array.from({ length: 8 }, (_, k) => `<path d="M-14 -30 l${Math.cos(k * .785) * 16} ${Math.sin(k * .785) * 16}" stroke="#a8743e" stroke-width="1.3"/>`).join('')}</g><g class="spin-slow" style="transform-origin:14px -30px;animation-duration:1.5s">${Array.from({ length: 8 }, (_, k) => `<path d="M14 -30 l${Math.cos(k * .785) * 16} ${Math.sin(k * .785) * 16}" stroke="#a8743e" stroke-width="1.3"/>`).join('')}</g><ellipse cx="0" cy="6" rx="7" ry="10" fill="#e8b050"/>`,
    spirillum: () => `<path d="M-50 0 q8 -16 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#c2477e" stroke-width="6" stroke-linecap="round"/>`
  };
  window.ART_MICRO = micro;

  /* ===== Bài 16: Hỗn hợp các chất ===== */
  ART.pureMix = function () {
    const vial = `<rect x="-14" y="-70" width="28" height="70" rx="6" fill="#eef8ff" stroke="#5b8fb0" stroke-width="3"/><rect x="-8" y="-84" width="16" height="14" fill="#5b8fb0"/><rect x="-14" y="-44" width="28" height="22" fill="#fff" stroke="#9ccaf9"/>${T(0, -29, 'Nước cất', 7)}`;
    return svg('0 0 680 300', `${bg(680, 300, '#f6f9ff')}
      ${panel(14, 14, 200, 272, '#e9f6ff')}${at(114, 200, 1.6, vial)}${lab(114, 250, 'Nước cất tiêm', 16)}${lab(114, 40, '✨ Chất tinh khiết', 15, '#1f6fa8')}
      ${panel(232, 14, 434, 272, '#fff4e6')}${lab(449, 40, '🥤 Hỗn hợp: từ hai chất trở lên', 15, '#c2477e')}
      ${at(340, 210, 1.1, cup(90, 120, '#ffb238', .8, '<circle cx="-14" cy="-40" r="4" fill="#fff3a0"/><circle cx="10" cy="-70" r="3" fill="#fff3a0"/><circle cx="-24" cy="-10" r="3" fill="#ffe08a"/><circle cx="26" cy="-50" r="5" fill="#f5c518"/>'))}<g transform="translate(372,82) rotate(20)"><circle r="16" fill="#ffb238" stroke="#e08a00" stroke-width="2"/><path d="M0 -16 v32 M-16 0 h32 M-11 -11 l22 22 M11 -11 l-22 22" stroke="#ffe08a" stroke-width="1.6"/></g>${lab(340, 250, 'Nước cam', 16)}
      ${at(560, 210, 1.1, cup(90, 120, '#f4f8ff', .8, '<rect x="-20" y="-16" width="6" height="6" fill="#fff" stroke="#ccc"/><rect x="6" y="-12" width="6" height="6" fill="#fff" stroke="#ccc"/>'))}${lab(560, 250, 'Nước đường', 16)}`, 'puremix');
  };
  ART.sugarSolution = function () {
    const sugarPile = Array.from({ length: 14 }, (_, k) => `<rect x="${-20 + (k * 7) % 40}" y="${-6 - Math.floor(k / 6) * 6}" width="6" height="6" fill="#fff" stroke="#bbb"/>`).join('');
    return svg('0 0 700 300', `${bg(700, 300, '#fffaf0')}
      ${at(100, 220, 1.2, cup(100, 120, '#bfe3fb', .7))}${lab(100, 270, 'Nước (dung môi)', 15)}
      ${T(205, 160, '+', 44, '#c2477e')}${at(270, 190, 1.3, `<ellipse cx="0" cy="0" rx="36" ry="12" fill="#fff" stroke="#9aa0a6" stroke-width="2"/>${sugarPile}`)}${lab(270, 270, 'Đường (chất tan)', 15)}
      <path d="M340 160 h60" stroke="#4a4f86" stroke-width="4"/><path d="M400 150 l16 10 l-16 10z" fill="#4a4f86"/>${at(372, 120, 1, `<g class="spin-slow" style="animation-duration:2.5s"><path d="M-14 0 a14 14 0 1 1 14 14" fill="none" stroke="#c2477e" stroke-width="3"/></g>`)}${T(372, 196, 'khuấy đều', 14, '#c2477e')}
      ${at(560, 220, 1.4, cup(100, 120, '#d6ecff', .78, Array.from({ length: 22 }, (_, k) => `<circle cx="${-36 + (k * 17) % 72}" cy="${-8 - (k * 29) % 80}" r="1.6" fill="#7aa9d6" opacity=".7"/>`).join('')))}${lab(560, 270, 'Nước đường (dung dịch)', 15, '#1f6fa8')}
      ${T(560, 40, 'Đồng nhất, trong suốt', 16, '#2e7d32')}`, 'sugarsol');
  };
  ART.suspEmul = function () {
    const mud = Array.from({ length: 34 }, (_, k) => `<circle cx="${-34 + (k * 13) % 68}" cy="${-10 - (k * 23) % 80}" r="${2 + k % 3}" fill="#9a6a3a" opacity=".8"/>`).join('');
    const oil = Array.from({ length: 16 }, (_, k) => `<circle cx="${-30 + (k * 17) % 60}" cy="${-14 - (k * 31) % 76}" r="${4 + k % 4}" fill="#f5c518" stroke="#c49a00" opacity=".9"/>`).join('');
    return svg('0 0 700 310', `${bg(700, 310, '#f7f8fc')}
      ${panel(12, 12, 220, 286, '#eef8ff')}${at(122, 220, 1.3, cup(90, 120, '#d6ecff', .8, '<g opacity=".7">' + Array.from({ length: 14 }, (_, k) => `<circle cx="${-30 + (k * 13) % 60}" cy="${-12 - (k * 23) % 70}" r="1.5" fill="#7aa9d6"/>`).join('') + '</g>'))}${lab(122, 46, 'Dung dịch', 17, '#1f6fa8')}${T(122, 262, 'nước muối, nước đường', 14)}${T(122, 282, 'trong suốt, đồng nhất', 13, '#4a4f86', 'middle', 600)}
      ${panel(240, 12, 220, 286, '#fff3e6')}${at(350, 220, 1.3, cup(90, 120, '#d9b98a', .8, mud))}${lab(350, 46, 'Huyền phù', 17, '#a0601e')}${T(350, 262, 'hạt rắn lơ lửng trong lỏng', 14)}${T(350, 282, 'nước phù sa, nước bột màu', 13, '#4a4f86', 'middle', 600)}
      ${panel(468, 12, 220, 286, '#fffbe6')}${at(578, 220, 1.3, cup(90, 120, '#e9f6ff', .8, oil))}${lab(578, 46, 'Nhũ tương', 17, '#b08400')}${T(578, 262, 'giọt lỏng trong lỏng khác', 14)}${T(578, 282, 'sữa, dầu ăn lắc với nước', 13, '#4a4f86', 'middle', 600)}`, 'suspemul');
  };
  ART.dissolveTubes = function () {
    const lime = Array.from({ length: 20 }, (_, k) => `<circle cx="${-8 + (k * 5) % 16}" cy="${-18 - Math.floor(k / 4) * 4}" r="2.4" fill="#e9e3d6" stroke="#b8ad95" stroke-width=".8"/>`).join('');
    return svg('0 0 680 300', `${bg(680, 300, '#f6f9ff')}<rect x="80" y="108" width="520" height="14" rx="6" fill="#c99a6a"/>
      ${at(140, 220, 1.3, tube('#d6ecff', .7))}${lab(140, 266, 'a) Đường: tan', 15, '#2e7d32')}
      ${at(340, 220, 1.3, tube('#d6ecff', .7))}${lab(340, 266, 'b) Muối ăn: tan', 15, '#2e7d32')}
      ${at(540, 220, 1.3, tube('#eef3f6', .7, lime))}${lab(540, 266, 'c) Bột đá vôi: không tan', 15, '#c0392b')}
      ${T(340, 40, 'Cùng 5 mL nước, 1 thìa chất rắn, lắc 1 – 2 phút', 16)}`, 'dtubes');
  };
  ART.hotCold = function () {
    const steam = `<g class="rise"><path d="M-20 -140 q-8 -14 0 -28 q8 -14 0 -28 M10 -136 q-8 -14 0 -28 q8 -14 0 -28" stroke="#c7ccd2" stroke-width="4" fill="none"/></g>`;
    const left = n => Array.from({ length: n }, (_, k) => `<rect x="${-30 + (k * 9) % 60}" y="${-8 - Math.floor(k / 7) * 6}" width="6" height="6" fill="#fff" stroke="#bbb"/>`).join('');
    return svg('0 0 640 300', `${bg(640, 300, '#fffaf0')}
      ${panel(14, 14, 300, 272, '#fff0ec')}${at(164, 230, 1.3, cup(110, 130, '#ffd1c4', .8, steam))}${lab(164, 50, '🔥 Nước nóng', 17, '#c0392b')}${T(164, 270, 'Đường tan nhanh và nhiều hơn', 15, '#2e7d32')}
      ${panel(326, 14, 300, 272, '#eef8ff')}${at(476, 230, 1.3, cup(110, 130, '#d6ecff', .8, left(16) + '<rect x="-30" y="-110" width="16" height="16" rx="3" fill="#e9f6ff" stroke="#9ccaf9"/><rect x="10" y="-100" width="16" height="16" rx="3" fill="#e9f6ff" stroke="#9ccaf9"/>'))}${lab(476, 50, '🧊 Nước lạnh', 17, '#1f6fa8')}${T(476, 270, 'Đường tan chậm, còn đọng dưới đáy', 15, '#c0392b')}`, 'hotcold');
  };
  ART.gasDissolve = function () {
    const bubbles = Array.from({ length: 12 }, (_, k) => `<circle class="bubup" style="animation-delay:${k * .25}s" cx="${-16 + (k * 7) % 32}" cy="${-10 - (k * 17) % 90}" r="${2 + k % 3}" fill="#fff" stroke="#9ccaf9"/>`).join('');
    return svg('0 0 640 290', `${bg(640, 290, '#eef8ff')}
      ${panel(14, 14, 300, 262, '#fff')}<g transform="translate(164,230)"><path d="M-26 0 V-120 q0 -20 14 -30 V-176 h24 V-150 q14 10 14 30 V0z" fill="#7a4a1e" opacity=".85" stroke="#4a2a0a" stroke-width="3"/><rect x="-14" y="-190" width="28" height="14" rx="3" fill="#e23b3b"/>${bubbles}<rect x="-26" y="-90" width="52" height="34" fill="#e23b3b"/>${T(0, -68, 'NƯỚC NGỌT', 9, '#fff')}</g>
      ${T(164, 250, 'Khí carbon dioxide hoà tan,', 14)}${T(164, 268, 'mở nắp thì sủi bọt', 14)}
      ${panel(326, 14, 300, 252, '#d6ecff')}<path d="M326 120 q75 -14 150 0 t150 0 V266 H326z" fill="#7cc4f5" opacity=".6"/>
      <g transform="translate(470,180)"><path d="M-40 0 q20 -26 50 -10 l20 -14 v28 l-20 -14 q-30 16 -50 10z" fill="#f5a623" stroke="#c46a00" stroke-width="2"/><circle cx="-26" cy="-4" r="3" fill="#1f2459"/></g>
      ${[0, 1, 2, 3].map(k => `<circle class="bubup" style="animation-delay:${k * .5}s" cx="${420 + k * 10}" cy="170" r="4" fill="#fff" stroke="#9ccaf9"/>`).join('')}${T(476, 250, 'Cá thở nhờ oxygen', 14)}${T(476, 268, 'hoà tan trong nước', 14)}`, 'gasdis');
  };

  /* ===== Bài 17: Tách chất khỏi hỗn hợp ===== */
  ART.natureSep = function () {
    return svg('0 0 680 280', `${bg(680, 280, '#f6f9ff')}
      ${panel(12, 12, 320, 256, '#fff')}<path d="M24 80 q140 -20 296 10 V200 H24z" fill="#c9a26a" opacity=".55"/><path d="M24 200 q150 -10 296 0 V256 H24z" fill="#8a5a2b"/>${Array.from({ length: 26 }, (_, k) => `<circle cx="${40 + (k * 41) % 270}" cy="${100 + (k * 37) % 90}" r="2.6" fill="#7a4a1e" class="drop-in" style="animation-delay:${k * .1}s"/>`).join('')}${lab(172, 46, 'Phù sa lắng xuống đáy sông', 15)}
      ${panel(348, 12, 320, 256, '#fffbe6')}<circle cx="620" cy="56" r="26" fill="#ffd54a"/>${[0, 1, 2, 3].map(k => `<rect x="${370 + k * 72}" y="140" width="64" height="70" fill="#d6ecff" stroke="#9aa0a6" stroke-width="2"/>`).join('')}${[0, 1].map(k => `<path d="M${400 + k * 144} 200 l20 -30 l20 30z" fill="#fff" stroke="#ccc"/>`).join('')}<g class="rise"><path d="M420 120 q-8 -14 0 -28 M490 120 q-8 -14 0 -28 M560 120 q-8 -14 0 -28" stroke="#9ccaf9" stroke-width="3" fill="none"/></g>${lab(508, 250, 'Phơi nước biển thu muối ăn', 15)}`, 'natsep');
  };
  const funnel = `<path d="M-50 -60 L0 0 L50 -60z" fill="#e9f6ff" fill-opacity=".5" stroke="#5b8fb0" stroke-width="3"/><path d="M-6 0 V50 h12 V0" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="3"/><path d="M-42 -54 L0 -8 L42 -54z" fill="#fff" stroke="#cfd3d8" stroke-width="2"/>`;
  ART.filterKit = function () {
    return svg('0 0 700 320', `${bg(700, 320, '#fffaf0')}
      ${panel(12, 12, 210, 296, '#fff')}<g transform="translate(117,150)"><circle r="56" fill="#fff" stroke="#cfd3d8" stroke-width="2"/><path d="M0 -56 V56 M-56 0 H56" stroke="#e3e6f3" stroke-width="2" stroke-dasharray="5 4"/><path d="M0 0 L56 0 A56 56 0 0 0 0 -56z" fill="#f2f4fa"/></g>${lab(117, 250, 'Gấp giấy lọc làm tư', 15)}${T(117, 280, 'mở ra thành hình nón', 13, '#4a4f86')}
      ${panel(234, 12, 454, 296, '#f6f9ff')}<rect x="300" y="290" width="200" height="10" fill="#8a5a2b"/><path d="M330 290 V60 M330 90 h70" stroke="#6c727a" stroke-width="7"/>
      ${at(410, 150, 1.2, funnel)}<path d="M400 90 q-14 -40 20 -60 l20 10 q-24 20 -24 50" fill="#c9a26a" opacity=".7"/>${at(410, 286, 1, cup(80, 90, '#d6ecff', .5))}<g class="rain"><path d="M410 216 v14" stroke="#7cc4f5" stroke-width="3"/></g>
      ${tag(372, 104, 580, 70, 'Phễu có giấy lọc', 14)}${tag(424, 40, 580, 130, 'Rót nước gạn từ từ', 14)}${tag(440, 260, 580, 230, 'Cốc hứng nước lọc', 14)}`, 'filterkit');
  };
  ART.evapSalt = function () {
    return svg('0 0 640 300', `${bg(640, 300, '#fffaf0')}
      <g transform="translate(200,0)"><path d="M-80 130 q80 70 160 0z" fill="#fff" stroke="#9aa0a6" stroke-width="4"/><path d="M-64 140 q64 40 128 0z" fill="#d6ecff"/>${Array.from({ length: 10 }, (_, k) => `<rect x="${-36 + k * 8}" y="${150 + (k % 3) * 3}" width="6" height="6" fill="#fff" stroke="#bbb"/>`).join('')}
        <g class="rise"><path d="M-30 110 q-10 -16 0 -32 q10 -16 0 -32 M0 106 q-10 -16 0 -32 q10 -16 0 -32 M30 110 q-10 -16 0 -32 q10 -16 0 -32" stroke="#9ccaf9" stroke-width="4" fill="none"/></g>
        <path d="M-60 160 L-40 210 M60 160 L40 210" stroke="#6c727a" stroke-width="5"/>${at(0, 290, 1, lampS(true))}</g>
      ${tag(160, 70, 470, 70, 'Hơi nước bay đi', 15)}${tag(220, 150, 470, 140, 'Còn lại muối ăn', 15)}${tag(200, 266, 470, 230, 'Đèn cồn đun nóng', 15)}`, 'evapsalt');
  };
  ART.oilFunnel = function () {
    return svg('0 0 640 320', `${bg(640, 320, '#f6f9ff')}<path d="M180 300 V40 M180 80 h70" stroke="#6c727a" stroke-width="7"/><rect x="120" y="300" width="140" height="10" fill="#8a5a2b"/>
      <g transform="translate(260,60)"><path d="M-14 0 h28 v12 q46 30 46 70 q0 30 -46 60 v30 h-28 v-30 q-46 -30 -46 -60 q0 -40 46 -70z" fill="#fff" fill-opacity=".4" stroke="#5b8fb0" stroke-width="3"/>
        <path d="M-56 70 q0 -26 42 -54 h28 q42 28 42 54z" fill="#f5c518" opacity=".85"/><path d="M-56 70 h112 q0 30 -42 60 h-28 q-42 -30 -42 -60z" fill="#7cc4f5" opacity=".8"/>
        <rect x="-4" y="170" width="8" height="40" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2"/><rect x="-20" y="182" width="40" height="10" rx="4" fill="#c2477e"/></g>
      ${at(260, 300, 1, cup(70, 60, '#7cc4f5', .6))}
      ${tag(250, 110, 470, 80, 'Dầu ăn nhẹ hơn, ở trên', 15)}${tag(260, 170, 470, 150, 'Nước nặng hơn, ở dưới', 15)}${tag(278, 247, 470, 220, 'Khoá: mở từ từ', 15)}${tag(262, 280, 470, 280, 'Cốc hứng nước', 15)}`, 'oilfunnel');
  };
  ART.waterPurifier = function () {
    const col = (x, c, n) => `<g transform="translate(${x},150)"><rect x="-28" y="-80" width="56" height="160" rx="14" fill="#fff" stroke="#5b8fb0" stroke-width="3"/><rect x="-20" y="-70" width="40" height="140" rx="10" fill="${c}"/>${Array.from({ length: n }, (_, k) => `<path d="M-20 ${-60 + k * 140 / n} h40" stroke="#fff" stroke-width="2" opacity=".7"/>`).join('')}</g>`;
    return svg('0 0 700 300', `${bg(700, 300, '#eef8ff')}
      ${at(80, 200, 1.1, cup(90, 110, '#c9a26a', .8, Array.from({ length: 14 }, (_, k) => `<circle cx="${-30 + (k * 13) % 60}" cy="${-10 - (k * 19) % 70}" r="2.5" fill="#7a4a1e"/>`).join('')))}${lab(80, 270, 'Nước có tạp chất', 14)}
      <path d="M130 150 h60" stroke="#5b8fb0" stroke-width="6"/>${col(240, '#e9e3d6', 6)}<path d="M268 150 h44" stroke="#5b8fb0" stroke-width="6"/>${col(350, '#cfd3d8', 10)}<path d="M378 150 h44" stroke="#5b8fb0" stroke-width="6"/>${col(460, '#e9f6ff', 16)}<path d="M488 150 h60" stroke="#5b8fb0" stroke-width="6"/>
      ${lab(350, 270, 'Các cột lọc giữ lại tạp chất', 14)}
      ${at(610, 200, 1.1, cup(90, 110, '#bfe3fb', .8))}${lab(610, 270, 'Nước sạch', 14, '#1f6fa8')}${T(350, 40, 'Máy lọc nước gia đình', 17)}`, 'purifier');
  };

  /* ===== Bài 18: Tế bào – đơn vị cơ bản của sự sống ===== */
  ART.brickCell = function () {
    const bricks = Array.from({ length: 30 }, (_, k) => { const r = Math.floor(k / 6), c = k % 6; return `<rect x="${40 + c * 34 + (r % 2) * 17}" y="${110 + r * 22}" width="32" height="20" fill="#d9704a" stroke="#a04a2a" stroke-width="1.5"/>`; }).join('');
    return svg('0 0 640 280', `${bg(640, 280, '#fff8ec')}${panel(12, 12, 300, 256, '#fff')}<path d="M40 110 L162 40 L284 110z" fill="#c0603a"/>${bricks}${lab(162, 256, 'Ngôi nhà xây từ nhiều viên gạch', 15)}
      ${panel(328, 12, 300, 256, '#fff6f8')}${Array.from({ length: 12 }, (_, k) => `<g transform="translate(${380 + (k % 4) * 66 + (Math.floor(k / 4) % 2) * 20},${70 + Math.floor(k / 4) * 60}) scale(.3)">${animalCell()}</g>`).join('')}${lab(478, 256, 'Cơ thể sinh vật xây từ tế bào', 15)}`, 'brickcell');
  };
  ART.cellShapes = function () {
    const skin = Array.from({ length: 6 }, (_, k) => `<path d="M${-60 + (k % 3) * 42} ${-30 + Math.floor(k / 3) * 34} h40 v32 h-40z" fill="#ffe3ea" stroke="#d0587e" stroke-width="2.5"/><circle cx="${-40 + (k % 3) * 42}" cy="${-14 + Math.floor(k / 3) * 34}" r="6" fill="#b49be6"/>`).join('');
    const neuron = `<path d="M-60 -20 l30 10 M-56 20 l28 -6 M-40 -40 l14 24" stroke="#6b4fb8" stroke-width="4" fill="none"/><circle cx="-22" cy="0" r="18" fill="#e0d4ff" stroke="#6b4fb8" stroke-width="3"/><circle cx="-22" cy="0" r="6" fill="#6b4fb8"/><path d="M-4 0 h60 l10 -10 M56 0 l12 10" stroke="#6b4fb8" stroke-width="4" fill="none"/>`;
    const leaf = Array.from({ length: 6 }, (_, k) => `<g transform="translate(${-44 + (k % 3) * 44},${-20 + Math.floor(k / 3) * 40}) scale(.24)">${plantCell()}</g>`).join('');
    return svg('0 0 720 260', `${bg(720, 260, '#f6f9ff')}${grid([['a) Tế bào da người', skin, '#fff6f8'], ['b) Tế bào thần kinh', neuron, '#f6f2ff'], ['c) Tế bào vi khuẩn', at(0, 0, .5, bactCell()), '#fbfde9'], ['d) Tế bào lá cây', leaf, '#f1fbe9']], 4, 180, 250)}`, 'cellshapes');
  };
  ART.cellSizes = function () {
    const items = [['Trứng cá', '<circle r="22" fill="#f5a623" stroke="#c46a00" stroke-width="3" opacity=".9"/><circle cx="-6" cy="-6" r="6" fill="#fff3a0"/>', '👀 mắt thường'], ['Tép bưởi', '<path d="M-10 -30 q30 0 20 60 q-30 -10 -20 -60z" fill="#f48aa6" stroke="#c2477e" stroke-width="3"/>', '👀 mắt thường'],
      ['Tế bào người', at(0, 0, .3, animalCell()), '🔬 kính hiển vi'], ['Vi khuẩn', at(0, 0, .22, bactCell()), '🔬 kính hiển vi']];
    return svg('0 0 720 260', `${bg(720, 260, '#fffaf0')}<path d="M40 54 H680" stroke="#4a4f86" stroke-width="4"/><path d="M40 40 l-16 14 l16 14 M680 40 l16 14 l-16 14" fill="none" stroke="#4a4f86" stroke-width="4"/>${T(140, 34, 'To, thấy được bằng mắt', 15, '#2e7d32')}${T(580, 34, 'Rất nhỏ, cần kính hiển vi', 15, '#c0392b')}
      ${items.map(([n, b, how], i) => `<g transform="translate(${i * 175 + 100},0)">${panel(-80, 70, 160, 180, '#fff')}<g transform="translate(0,145)">${b}</g>${lab(0, 210, n, 15)}${T(0, 238, how, 13, '#4a4f86')}</g>`).join('')}`, 'cellsizes');
  };
  ART.hookeCork = function () {
    const scope = `<path d="M-20 60 h40 v10 h-40z" fill="#8a5a2b"/><path d="M0 60 V20" stroke="#8a5a2b" stroke-width="8"/><rect x="-10" y="-60" width="20" height="80" rx="4" fill="#c99a3e" stroke="#7a5a1e" stroke-width="2" transform="rotate(-20)"/><circle cx="16" cy="-62" r="10" fill="#c99a3e" stroke="#7a5a1e" stroke-width="2"/>`;
    const cork = Array.from({ length: 20 }, (_, k) => `<rect x="${-80 + (k % 5) * 32 + (Math.floor(k / 5) % 2) * 6}" y="${-56 + Math.floor(k / 5) * 28}" width="28" height="24" rx="3" fill="#f3e2c4" stroke="#8a5a2b" stroke-width="2.5"/>`).join('');
    return svg('0 0 640 260', `${bg(640, 260, '#fff8ec')}${panel(12, 12, 200, 236, '#fff')}${at(112, 130, 1.3, scope)}${lab(112, 236, 'Kính hiển vi năm 1665', 14)}
      ${panel(224, 12, 404, 236, '#fffdf5')}<circle cx="340" cy="120" r="90" fill="#fff" stroke="#1f2459" stroke-width="8"/><clipPath id="hk"><circle cx="340" cy="120" r="86"/></clipPath><g clip-path="url(#hk)"><g transform="translate(340,124)">${cork}</g></g>
      ${T(530, 96, 'Rô-bớc Húc thấy', 15)}${T(530, 118, 'những "hộp nhỏ"', 15)}${T(530, 140, 'và gọi là "tế bào"', 15, '#c2477e')}${lab(340, 236, 'Tế bào vỏ cây (bần)', 14)}`, 'hooke');
  };
  ART.lifeOfCell = function () {
    const it = [['Lớn lên', '📈'], ['Hấp thụ dinh dưỡng', '🍎'], ['Hô hấp', '💨'], ['Cảm ứng', '✋'], ['Bài tiết', '🚮'], ['Sinh sản', '➗']];
    return svg('0 0 640 300', `${bg(640, 300, '#f6f9ff')}<g transform="translate(320,150) scale(.85)">${animalCell()}</g>
      ${it.map(([n, e], i) => { const a = -Math.PI / 2 + i * Math.PI / 3, x = 320 + Math.cos(a) * 220, y = 150 + Math.sin(a) * 110; return `<path d="M${320 + Math.cos(a) * 80} ${150 + Math.sin(a) * 60} L${x} ${y}" stroke="#dfe2f5" stroke-width="3"/>${lab(x, y + 6, e + ' ' + n, 15)}`; }).join('')}`, 'lifecell');
  };

  /* ===== Bài 19: Cấu tạo tế bào ===== */
  ART.cellParts = function () {
    return svg('0 0 640 300', `${bg(640, 300, '#fff8fb')}<g transform="translate(220,150) scale(1.5)">${animalCell()}</g>
      ${tag(326, 120, 500, 70, 'Màng tế bào', 16, '#c2477e')}${tag(270, 200, 500, 160, 'Tế bào chất', 16, '#b5476f')}${tag(232, 150, 500, 240, 'Nhân', 16, '#6b4fb8')}`, 'cellparts');
  };
  ART.proEuk = function () {
    return svg('0 0 720 300', `${bg(720, 300, '#f6f9ff')}
      ${panel(12, 12, 340, 276, '#fbfde9')}<g transform="translate(170,140)">${bactCell()}</g>${tag(150, 138, 110, 214, 'Vùng nhân', 14, '#c2477e')}${tag(214, 120, 260, 214, 'Màng tế bào', 14)}${lab(182, 50, 'a) Tế bào nhân sơ', 17)}${T(182, 270, 'chưa có màng nhân (vi khuẩn)', 14)}
      ${panel(368, 12, 340, 276, '#fff6f8')}<g transform="translate(538,150) scale(.95)">${animalCell()}</g>${tag(540, 152, 450, 226, 'Nhân có màng', 14, '#6b4fb8')}${tag(600, 140, 640, 226, 'Tế bào chất', 14)}${lab(538, 50, 'b) Tế bào nhân thực', 17)}${T(538, 270, 'có nhân hoàn chỉnh', 14)}`, 'proeuk');
  };
  ART.animalPlant = function () {
    return svg('0 0 720 320', `${bg(720, 320, '#f7fbf3')}
      ${panel(12, 12, 330, 296, '#fff6f8')}<g transform="translate(160,170) scale(1.05)">${animalCell()}</g>${lab(176, 46, 'a) Tế bào động vật', 17, '#c2477e')}${tag(164, 172, 120, 286, 'Nhân', 14)}${tag(232, 130, 280, 286, 'Màng tế bào', 14)}
      ${panel(354, 12, 354, 296, '#f1fbe9')}<g transform="translate(530,166) scale(1.1)">${plantCell()}</g>${lab(530, 46, 'b) Tế bào thực vật', 17, '#2e7d32')}
      ${tag(440, 100, 410, 286, 'Thành tế bào', 13)}${tag(600, 124, 530, 286, 'Lục lạp', 13, '#2e7d32')}${tag(560, 170, 640, 286, 'Không bào', 13, '#1f6fa8')}`, 'animalplant');
  };
  ART.greenEarth = function () {
    return svg('0 0 640 260', `${bg(640, 260, '#0f1440')}${Array.from({ length: 30 }, (_, k) => `<circle cx="${(k * 97) % 640}" cy="${(k * 53) % 260}" r="1.4" fill="#fff" opacity=".7"/>`).join('')}
      <circle cx="160" cy="130" r="100" fill="#2c6fd6"/><path d="M90 70 q40 -10 60 20 q10 30 -20 50 q-30 10 -40 40 q-30 -10 -30 -50 q0 -40 30 -60z M170 150 q40 -20 60 10 q0 40 -40 50 q-30 -10 -20 -60z" fill="#3fae49"/>
      <path d="M270 130 h80" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/><path d="M350 120 l16 10 l-16 10z" fill="#fff"/>
      <g transform="translate(490,130) scale(.95)">${plantCell()}</g>${T(490, 236, 'Lục lạp chứa diệp lục tạo màu xanh', 15, '#fff')}`, 'greenearth');
  };

  /* ===== Bài 20: Sự lớn lên và sinh sản của tế bào ===== */
  const mini = (s) => `<g transform="scale(${s})">${animalCell()}</g>`;
  ART.cellGrow = function () {
    return svg('0 0 720 240', `${bg(720, 240, '#fff8fb')}${at(110, 120, 1, mini(.42))}${lab(110, 210, 'Tế bào con mới', 14)}
      <path d="M190 120 h80" stroke="#4a4f86" stroke-width="4"/><path d="M270 110 l16 10 l-16 10z" fill="#4a4f86"/>${T(232, 104, 'trao đổi chất', 13, '#c2477e')}
      ${at(380, 120, 1, mini(.7))}${lab(380, 210, 'Tế bào đang lớn lên', 14)}<path d="M470 120 h60" stroke="#4a4f86" stroke-width="4"/><path d="M530 110 l16 10 l-16 10z" fill="#4a4f86"/>${at(620, 118, 1, mini(.9))}${lab(620, 210, 'Tế bào trưởng thành', 14)}`, 'cellgrow');
  };
  ART.cellDivide = function () {
    const arrow = (x, txt) => `<path d="M${x} 120 h50" stroke="#4a4f86" stroke-width="4"/><path d="M${x + 50} 110 l14 10 l-14 10z" fill="#4a4f86"/>${T(x + 30, 100, txt, 12, '#c2477e')}`;
    return svg('0 0 720 240', `${bg(720, 240, '#f6f9ff')}${at(60, 120, 1, mini(.45))}${lab(60, 210, '1 tế bào', 14)}${arrow(100, 'phân chia')}
      ${at(210, 90, 1, mini(.32))}${at(210, 150, 1, mini(.32))}${lab(210, 210, '2 tế bào', 14)}${arrow(260, 'lớn lên')}
      ${at(370, 84, 1, mini(.45))}${at(370, 158, 1, mini(.45))}${arrow(420, 'phân chia')}
      ${[[540, 74], [600, 74], [540, 160], [600, 160]].map(([x, y]) => at(x, y, 1, mini(.3))).join('')}${lab(570, 210, '4 tế bào', 14)}${T(670, 124, '...', 30)}`, 'celldiv');
  };
  ART.cellReplace = function () {
    return svg('0 0 680 260', `${bg(680, 260, '#fffaf0')}
      ${panel(12, 12, 320, 236, '#fff')}${T(172, 44, '🪥 Đánh răng, súc miệng', 16)}${Array.from({ length: 8 }, (_, k) => `<g transform="translate(${60 + k * 32},${120 + (k % 2) * 30}) scale(.18)">${animalCell()}</g>`).join('')}${T(172, 226, 'Hàng nghìn tế bào chết được thay thế', 14)}
      ${panel(348, 12, 320, 236, '#fff6f8')}${T(508, 44, '🫃 Lớp lót dạ dày', 16)}<g transform="translate(508,130) scale(.7) translate(-508,-150)"><path d="M420 90 q-30 60 20 110 q60 40 120 -10 q40 -50 0 -100 q-30 -20 -40 10 q-10 30 -40 10 q-30 -30 -60 -20z" fill="#f7a8bd" stroke="#c2477e" stroke-width="4"/></g>${T(508, 226, 'Vài ngày lại được thay mới một lần', 14)}`, 'cellrep');
  };

  /* ===== Bài 21: Thực hành quan sát tế bào ===== */
  ART.labTools21 = function () {
    const it = [['Lam kính', '<rect x="-46" y="-12" width="92" height="24" rx="2" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2.5"/>'], ['Lamen', '<rect x="-16" y="-16" width="32" height="32" fill="#f4fbff" stroke="#5b8fb0" stroke-width="2"/>'],
      ['Ống nhỏ giọt', '<path d="M-4 -40 h8 v50 l-4 14 l-4 -14z" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2"/><rect x="-8" y="-60" width="16" height="22" rx="7" fill="#e23b3b"/>'], ['Kim mũi mác', '<path d="M-40 20 l60 -40 l14 -4 l-6 12z" fill="#c7ccd2" stroke="#4a4f55" stroke-width="2"/><rect x="-54" y="18" width="24" height="10" rx="4" fill="#8a5a2b" transform="rotate(-34 -42 23)"/>'],
      ['Dao mổ', '<path d="M-44 10 h50 l30 -16 q-10 18 -30 22 h-50z" fill="#c7ccd2" stroke="#4a4f55" stroke-width="2"/>'], ['Đĩa petri', '<ellipse rx="44" ry="16" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2.5"/><ellipse rx="36" ry="11" fill="none" stroke="#9ccaf9" stroke-width="2"/>'],
      ['Giấy thấm', '<rect x="-36" y="-26" width="72" height="52" fill="#fff" stroke="#cfd3d8" stroke-width="2"/><path d="M-26 -12 h52 M-26 0 h52 M-26 12 h40" stroke="#eef0f3" stroke-width="2"/>'], ['Kính lúp', '<circle cx="-6" cy="-8" r="22" fill="#e9f6ff" stroke="#2b2d33" stroke-width="5"/><path d="M10 8 l26 26" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/>']];
    return svg('0 0 720 300', `${bg(720, 300, '#f6f9ff')}${grid(it, 4, 180, 150)}`, 'tools21');
  };
  ART.onionSteps = function () {
    return svg('0 0 720 270', `${bg(720, 270, '#fffaf0')}
      ${panel(10, 10, 228, 250, '#fff')}<g transform="translate(124,120)"><path d="M-50 30 q-10 -70 50 -90 q60 20 50 90 q-50 24 -100 0z" fill="#e9c6e6" stroke="#9b59b6" stroke-width="3"/><path d="M-30 26 q-6 -50 30 -70 q36 20 30 70" fill="none" stroke="#9b59b6" stroke-width="2"/><rect x="-10" y="-10" width="20" height="20" fill="#fff" stroke="#c2477e" stroke-width="2" stroke-dasharray="3 2"/></g>${lab(124, 210, 'B1: Lột lớp biểu bì', 15)}${T(124, 240, 'mặt trong vảy hành', 13)}
      ${panel(246, 10, 228, 250, '#fff')}<g transform="translate(360,120)"><rect x="-80" y="0" width="160" height="22" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2"/><ellipse cx="0" cy="0" rx="18" ry="5" fill="#bfe3fb"/><rect x="-14" y="-6" width="28" height="4" fill="#f3d9f0"/><rect x="-24" y="-40" width="48" height="4" fill="#f4fbff" stroke="#5b8fb0" transform="rotate(-30 -24 -40)"/></g>${lab(360, 210, 'B2: Đậy lamen nghiêng', 15)}${T(360, 240, 'trên giọt nước cất', 13)}
      ${panel(482, 10, 228, 250, '#fff')}<g transform="translate(596,120) scale(.7)"><rect x="-40" y="60" width="90" height="16" rx="5" fill="#4a4f55"/><path d="M20 60 q16 -60 -6 -120 h20 q22 60 6 120z" fill="#6c727a"/><rect x="-46" y="10" width="90" height="10" fill="#2b2d33"/><rect x="-24" y="-90" width="22" height="70" rx="4" fill="#8e949c"/></g>${lab(596, 210, 'B3: Soi 10x rồi 40x', 15)}${T(596, 240, 'theo các bước Bài 4', 13)}`, 'onionsteps');
  };
  const onionGrid = (w) => Array.from({ length: 12 }, (_, k) => { const c = k % 4, r = Math.floor(k / 4); return `<path d="M${-w * 2 + c * w + (r % 2) * w * .3} ${-60 + r * 42} h${w - 4} l4 38 h${-w}z" fill="#f6eef8" stroke="#9b59b6" stroke-width="3"/><ellipse cx="${-w * 2 + c * w + (r % 2) * w * .3 + w * .3}" cy="${-42 + r * 42}" rx="7" ry="5" fill="#8a5fb8"/>`; }).join('');
  ART.onionCells = function () {
    return svg('0 0 640 300', `${bg(640, 300, '#fffdf5')}<circle cx="220" cy="150" r="130" fill="#fff" stroke="#1f2459" stroke-width="10"/><clipPath id="oc"><circle cx="220" cy="150" r="124"/></clipPath><g clip-path="url(#oc)"><g transform="translate(220,164)">${onionGrid(70)}</g></g>
      ${tag(276, 106, 500, 80, 'Thành tế bào', 15, '#9b59b6')}${tag(166, 122, 500, 160, 'Nhân tế bào', 15, '#6b4fb8')}${tag(240, 146, 500, 240, 'Tế bào chất', 15)}`, 'onioncells');
  };
  ART.fishEggs = function () {
    return svg('0 0 640 260', `${bg(640, 260, '#eef8ff')}<ellipse cx="200" cy="150" rx="150" ry="60" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="3"/>
      ${Array.from({ length: 14 }, (_, k) => `<circle cx="${110 + (k * 47) % 180}" cy="${130 + (k * 19) % 44}" r="11" fill="#f5a623" stroke="#c46a00" stroke-width="2" opacity=".9"/><circle cx="${106 + (k * 47) % 180}" cy="${126 + (k * 19) % 44}" r="3" fill="#fff3a0"/>`).join('')}
      <circle cx="480" cy="130" r="90" fill="#fff" stroke="#2b2d33" stroke-width="9"/><path d="M544 194 l50 50" stroke="#8a5a2b" stroke-width="16" stroke-linecap="round"/><circle cx="480" cy="130" r="54" fill="#f5a623" stroke="#c46a00" stroke-width="4" opacity=".95"/><circle cx="466" cy="116" r="16" fill="#fff3a0"/><circle cx="494" cy="140" r="12" fill="#c46a00" opacity=".6"/>
      ${T(200, 236, 'Trứng cá trong đĩa petri', 15)}${T(470, 248, 'Soi bằng kính lúp: tế bào to', 15)}`, 'fisheggs');
  };

  /* ===== Bài 24: Thực hành cơ thể đơn bào, đa bào ===== */
  ART.pondOrganisms = function () {
    const it = [['Trùng giày', micro.paramecium()], ['Xoắn khuẩn', micro.spirillum()], ['Trùng loa kèn', at(0, -6, .9, micro.vorticella())], ['Trùng biến hình', at(0, 0, .9, micro.amoeba())], ['Trùng roi xanh', at(-14, 0, .9, micro.euglena())], ['Trùng bánh xe', at(0, 4, .9, micro.rotifer())]];
    return svg('0 0 720 340', `${bg(720, 340, '#eef8ff')}${grid(it.map(([n, b]) => [n, b, '#f6fbff']), 3, 240, 170)}`, 'pond');
  };
  const body = `<circle cx="0" cy="-112" r="26" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2"/><path d="M-36 -80 q36 -12 72 0 l6 90 q-42 14 -84 0z" fill="#fff1e6" stroke="#8a5a3a" stroke-width="2"/><path d="M-36 -78 l-18 76 M36 -78 l18 76 M-22 10 l-4 90 M22 10 l4 90" stroke="#f6d2b0" stroke-width="14" stroke-linecap="round"/>`;
  ART.humanSystems = function () {
    const dig = `${body}<path d="M0 -100 v30" stroke="#e08a6a" stroke-width="5"/><path d="M0 -70 q24 -2 20 20 q-4 14 -22 10" fill="#f7a8bd" stroke="#c2477e" stroke-width="2"/><path d="M-20 -26 q-10 20 10 26 q20 8 26 -10 q6 -14 -14 -10 q-14 0 -10 10" fill="none" stroke="#e08a6a" stroke-width="5"/><path d="M-24 -66 q14 -8 22 6 q-10 10 -22 -6z" fill="#a0522d"/>`;
    const circ = `${body}<path d="M-6 -66 q-14 -14 -4 -22 q8 -4 10 6 q2 -10 10 -6 q10 8 -4 22 l-6 6z" fill="#e23b3b"/><path d="M0 -60 V0 M0 -40 L-50 -6 M0 -40 L50 -6 M0 0 L-20 90 M0 0 L20 90 M0 -70 V-100" stroke="#e23b3b" stroke-width="2.5" fill="none"/><path d="M4 -60 V0 M4 -36 L-44 0 M4 -36 L54 0" stroke="#3b7be3" stroke-width="2" fill="none"/>`;
    const nerv = `${body}<path d="M-16 -126 q16 -14 32 0 q4 12 -8 18 h-16 q-12 -6 -8 -18z" fill="#f7c6d8" stroke="#c2477e" stroke-width="2"/><path d="M0 -106 V10" stroke="#f5a623" stroke-width="4"/>${[-80, -60, -40, -20, 0].map(y => `<path d="M0 ${y} L-30 ${y + 14} M0 ${y} L30 ${y + 14}" stroke="#f5a623" stroke-width="2"/>`).join('')}<path d="M0 10 L-24 96 M0 10 L24 96" stroke="#f5a623" stroke-width="2"/>`;
    const it = [['Hệ tiêu hoá', dig, '#fff6f0'], ['Hệ tuần hoàn', circ, '#fff0f0'], ['Hệ thần kinh', nerv, '#fffbe6']];
    return svg('0 0 720 330', `${bg(720, 330, '#f6f9ff')}${it.map(([n, b, c], i) => `<g transform="translate(${i * 240},0)">${panel(8, 8, 224, 314, c)}<g transform="translate(120,180) scale(1)">${b}</g>${lab(120, 306, n, 16)}</g>`).join('')}`, 'humansys');
  };
})();
