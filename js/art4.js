/* Hình minh hoạ chi tiết – Chương VI, VII (sinh học) */
(function () {
  'use strict';
  const ART = window.ART, T = ART.T, label = ART.label; let uid = 0;
  const svg = (vb, body, cls) => `<svg class="art ${cls || ''}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
  const G = (id, stops, x2, y2) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2 == null ? 1 : x2}" y2="${y2 == null ? 0 : y2}">${stops.map((c, k) => `<stop offset="${k / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const R = (id, a, b) => `<radialGradient id="${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  const bg = (w, h, c) => `<rect width="${w}" height="${h}" rx="18" fill="${c || '#fffaf0'}"/>`;
  const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx / 9}" fill="rgba(0,0,0,.15)"/>`;
  const at = (x, y, s, body) => `<g transform="translate(${x},${y}) scale(${s || 1})">${body}</g>`;

  /* ---- Các nhân vật sinh vật dùng chung (vẽ quanh gốc 0,0, cỡ khoảng 100) ---- */
  const frog = () => `<ellipse cx="0" cy="20" rx="46" ry="30" fill="#5cb85c" stroke="#2e7d32" stroke-width="3"/>
    <ellipse cx="0" cy="30" rx="30" ry="18" fill="#c5e8a5"/>
    <circle cx="-22" cy="-10" r="14" fill="#5cb85c" stroke="#2e7d32" stroke-width="3"/><circle cx="22" cy="-10" r="14" fill="#5cb85c" stroke="#2e7d32" stroke-width="3"/>
    <circle cx="-22" cy="-12" r="8" fill="#fff"/><circle cx="22" cy="-12" r="8" fill="#fff"/><circle cx="-20" cy="-11" r="4" fill="#1f2459"/><circle cx="24" cy="-11" r="4" fill="#1f2459"/>
    <path d="M-16 10 q16 10 32 0" stroke="#1f5e20" stroke-width="3" fill="none"/>
    <path d="M-40 40 q-26 6 -30 20 h22 M40 40 q26 6 30 20 h-22" fill="#5cb85c" stroke="#2e7d32" stroke-width="3"/>`;
  const amoeba = (c) => `<path d="M-40 -6 q-10 -30 18 -34 q14 -22 36 -4 q30 -6 28 22 q22 16 0 34 q-4 30 -34 20 q-20 20 -38 -2 q-30 -4 -10 -36z" fill="${c || '#cfe9f7'}" stroke="#3b7fb0" stroke-width="3" opacity=".95"/>
    <circle cx="4" cy="2" r="12" fill="#7aa9d6" stroke="#2c5f8f" stroke-width="2"/><circle cx="-18" cy="-10" r="5" fill="#a6d3f0"/><circle cx="22" cy="14" r="6" fill="#a6d3f0"/><circle cx="-14" cy="18" r="3" fill="#5a8fc0"/>`;
  const rabbit = () => `<ellipse cx="0" cy="22" rx="40" ry="30" fill="#f1ece4" stroke="#8a7f6a" stroke-width="3"/><circle cx="34" cy="-6" r="22" fill="#f1ece4" stroke="#8a7f6a" stroke-width="3"/>
    <ellipse cx="26" cy="-46" rx="7" ry="24" fill="#f1ece4" stroke="#8a7f6a" stroke-width="3"/><ellipse cx="42" cy="-46" rx="7" ry="24" fill="#f1ece4" stroke="#8a7f6a" stroke-width="3"/>
    <ellipse cx="26" cy="-46" rx="3" ry="16" fill="#f6b7c8"/><ellipse cx="42" cy="-46" rx="3" ry="16" fill="#f6b7c8"/><circle cx="40" cy="-10" r="4" fill="#1f2459"/><circle cx="54" cy="-2" r="3" fill="#e07a9a"/>
    <circle cx="-40" cy="16" r="9" fill="#fff" stroke="#8a7f6a" stroke-width="2"/><ellipse cx="18" cy="50" rx="14" ry="6" fill="#e3ddd2"/><ellipse cx="-18" cy="50" rx="14" ry="6" fill="#e3ddd2"/>`;
  const butterfly = () => `<path d="M0 0 C-30 -50 -70 -30 -50 0 C-70 20 -40 50 0 10z" fill="#ffb238" stroke="#a65a00" stroke-width="3"/><path d="M0 0 C30 -50 70 -30 50 0 C70 20 40 50 0 10z" fill="#ffb238" stroke="#a65a00" stroke-width="3"/>
    <circle cx="-32" cy="-16" r="8" fill="#fff6d6"/><circle cx="32" cy="-16" r="8" fill="#fff6d6"/><circle cx="-26" cy="22" r="5" fill="#a65a00"/><circle cx="26" cy="22" r="5" fill="#a65a00"/>
    <rect x="-4" y="-22" width="8" height="46" rx="4" fill="#3b2a1a"/><path d="M-2 -22 q-10 -16 -16 -18 M2 -22 q10 -16 16 -18" stroke="#3b2a1a" stroke-width="2" fill="none"/>`;
  const kumquat = () => `<rect x="-6" y="10" width="12" height="60" fill="#8a5a2b"/><path d="M-30 74 h60 l-8 30 h-44z" fill="#c0603a" stroke="#7a3a20" stroke-width="3"/>
    <circle cx="0" cy="-10" r="44" fill="#3f9b4b"/><circle cx="-24" cy="4" r="26" fill="#4fae5a"/><circle cx="26" cy="0" r="26" fill="#4fae5a"/>
    ${[[-20, -24], [14, -30], [28, 10], [-30, 14], [0, 8], [-6, -40], [34, -16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#ff9f1a" stroke="#c46a00" stroke-width="1.5"/>`).join('')}`;
  const mushroom = () => `<path d="M-14 0 q-4 40 -8 56 h44 q-4 -16 -8 -56z" fill="#f4ead6" stroke="#9a8a6a" stroke-width="3"/><path d="M-52 4 q4 -56 52 -58 q48 2 52 58 q-52 10 -104 0z" fill="#b5622e" stroke="#6a3418" stroke-width="3"/>
    <circle cx="-22" cy="-24" r="7" fill="#e7c49a"/><circle cx="14" cy="-34" r="6" fill="#e7c49a"/><circle cx="30" cy="-12" r="5" fill="#e7c49a"/>`;
  const rod = (c) => `<rect x="-26" y="-9" width="52" height="18" rx="9" fill="${c || '#8bd17c'}" stroke="#3d8b2f" stroke-width="2.5"/><path d="M26 0 q14 -8 22 4 q8 12 18 2" stroke="#3d8b2f" stroke-width="2" fill="none"/>`;
  const coccus = (c) => `<circle r="9" fill="${c || '#f7a8c4'}" stroke="#b5476f" stroke-width="2.5"/>`;
  const spiral = (c) => `<path d="M-34 0 q8.5 -16 17 0 t17 0 t17 0 t17 0" stroke="${c || '#9b7be0'}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-34 0 q8.5 -16 17 0 t17 0 t17 0 t17 0" stroke="#5b3fb0" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5"/>`;
  const yeast = () => `<ellipse cx="0" cy="0" rx="18" ry="14" fill="#f3e3b5" stroke="#a88a3a" stroke-width="2.5"/><ellipse cx="20" cy="-10" rx="9" ry="7" fill="#f3e3b5" stroke="#a88a3a" stroke-width="2.5"/><circle cx="-3" cy="2" r="5" fill="#d2b56a"/>`;
  const lion = () => `<circle cx="0" cy="-30" r="40" fill="#b8661f"/>${Array.from({ length: 14 }, (_, k) => { const a = k / 14 * Math.PI * 2; return `<circle cx="${Math.cos(a) * 36}" cy="${-30 + Math.sin(a) * 36}" r="12" fill="#a5561a"/>`; }).join('')}
    <ellipse cx="40" cy="30" rx="56" ry="28" fill="#e0a84f" stroke="#9a6a2a" stroke-width="3"/><circle cx="0" cy="-30" r="26" fill="#efc072" stroke="#9a6a2a" stroke-width="3"/>
    <circle cx="-9" cy="-36" r="3.5" fill="#1f2459"/><circle cx="9" cy="-36" r="3.5" fill="#1f2459"/><path d="M-6 -24 h12 l-6 7z" fill="#5a3418"/><path d="M-8 -14 q8 6 16 0" stroke="#5a3418" stroke-width="2.5" fill="none"/>
    <rect x="0" y="44" width="14" height="30" rx="6" fill="#e0a84f" stroke="#9a6a2a" stroke-width="3"/><rect x="66" y="44" width="14" height="30" rx="6" fill="#e0a84f" stroke="#9a6a2a" stroke-width="3"/>
    <path d="M94 24 q30 -10 24 -40" stroke="#9a6a2a" stroke-width="5" fill="none"/><circle cx="118" cy="-18" r="7" fill="#a5561a"/>`;
  const bee = () => `<ellipse cx="-30" cy="-26" rx="26" ry="14" fill="#e3f4ff" stroke="#7fa7c9" stroke-width="2" opacity=".9" transform="rotate(-25 -30 -26)"/><ellipse cx="2" cy="-30" rx="24" ry="13" fill="#e3f4ff" stroke="#7fa7c9" stroke-width="2" opacity=".9" transform="rotate(20 2 -30)"/>
    <ellipse cx="0" cy="0" rx="40" ry="22" fill="#f5c518" stroke="#3b2a1a" stroke-width="3"/><path d="M-14 -20 v40 M4 -21 v42 M20 -18 v36" stroke="#3b2a1a" stroke-width="8"/>
    <circle cx="-44" cy="-4" r="16" fill="#3b2a1a"/><circle cx="-50" cy="-8" r="4" fill="#fff"/><path d="M-50 -18 q-6 -16 -16 -18 M-44 -20 q0 -16 -8 -22" stroke="#3b2a1a" stroke-width="2.5" fill="none"/><path d="M40 0 l12 0" stroke="#3b2a1a" stroke-width="3"/>`;
  const tree = (c) => `<rect x="-8" y="0" width="16" height="70" fill="#8a5a2b"/><circle cx="0" cy="-20" r="46" fill="${c || '#4fae5a'}"/><circle cx="-30" cy="0" r="28" fill="${c || '#4fae5a'}"/><circle cx="30" cy="-2" r="28" fill="${c || '#4fae5a'}"/><circle cx="-10" cy="-38" r="16" fill="#79c67f" opacity=".7"/>`;
  const flower = () => `<path d="M0 60 V0" stroke="#3d8b2f" stroke-width="5"/><path d="M0 34 q-24 -14 -30 4 q20 6 30 -4z M0 44 q24 -14 30 4 q-20 6 -30 -4z" fill="#5cb85c"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-16" rx="10" ry="16" fill="#ff7aa8" stroke="#c2477e" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="9" fill="#ffd54a" stroke="#d4a017" stroke-width="2"/>`;
  const kid = (shirt) => `<circle cx="0" cy="-60" r="22" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2.5"/><path d="M-22 -66 q0 -24 22 -24 q22 0 22 24 q-10 -10 -22 -10 q-12 0 -22 10z" fill="#3b2a1a"/>
    <circle cx="-7" cy="-60" r="2.5" fill="#1f2459"/><circle cx="7" cy="-60" r="2.5" fill="#1f2459"/><path d="M-6 -50 q6 5 12 0" stroke="#8a3a2a" stroke-width="2" fill="none"/>
    <path d="M-24 -36 h48 l6 50 h-60z" fill="${shirt || '#3fa7f0'}" stroke="#1f2459" stroke-width="2.5"/><path d="M-24 -32 l-16 36 M24 -32 l16 36" stroke="#f6d2b0" stroke-width="9" stroke-linecap="round"/>
    <path d="M-14 14 v44 M14 14 v44" stroke="#2c3e74" stroke-width="12" stroke-linecap="round"/>`;

  /* ===== Bài 22 ===== */
  ART.frogAmoeba = function () {
    return svg('0 0 640 320', `${bg(640, 320, '#eef8ec')}
      <rect x="20" y="20" width="290" height="280" rx="16" fill="#fff"/>${T(165, 56, 'Mắt thường thấy được', 20)}
      ${at(165, 170, 1.4, frog())}${label(165, 286, 'Con ếch: rất nhiều tế bào', 250)}
      <rect x="330" y="20" width="290" height="280" rx="16" fill="#fff"/>${T(475, 56, 'Phải dùng kính hiển vi', 20)}
      <circle cx="475" cy="168" r="96" fill="#e9f6ff" stroke="#1f2459" stroke-width="10"/><circle cx="475" cy="168" r="86" fill="none" stroke="#9ccaf9" stroke-width="2"/>
      <g class="float">${at(475, 168, 1.3, amoeba())}</g>${label(475, 286, 'Trùng biến hình: 1 tế bào', 250)}`, 'frogamoeba');
  };

  ART.lifeProcesses = function () {
    const cell = (i, x, y, title, body, c) => `<g transform="translate(${x},${y})"><rect width="200" height="160" rx="16" fill="${c}"/><circle cx="24" cy="24" r="16" fill="#1f2459"/>${T(24, 30, i, 17, '#fff')}${T(116, 30, title, title.length > 14 ? 15 : 17)}<g transform="translate(100,96)">${body}</g></g>`;
    const sense = `<path d="M-60 40 h120" stroke="#8a5a2b" stroke-width="6"/><path d="M-20 40 q-4 -40 20 -60" stroke="#3d8b2f" stroke-width="5" fill="none"/><path d="M0 -20 q20 -6 30 -24 q-26 0 -30 24z" fill="#5cb85c"/><circle cx="58" cy="-44" r="16" fill="#ffd54a"/><path d="M40 -40 l-14 6" stroke="#f5a623" stroke-width="3"/>`;
    const grow = `<path d="M-70 44 h140" stroke="#8a5a2b" stroke-width="6"/><path d="M-50 44 v-14" stroke="#3d8b2f" stroke-width="4"/><path d="M-50 30 q-8 -6 -12 0 M-50 30 q8 -6 12 0" stroke="#5cb85c" stroke-width="4" fill="none"/>
      <path d="M-6 44 v-34" stroke="#3d8b2f" stroke-width="4"/><path d="M-6 16 q-16 -10 -20 0 q12 6 20 0z M-6 22 q16 -10 20 0 q-12 6 -20 0z" fill="#5cb85c"/><path d="M50 44 v-70" stroke="#3d8b2f" stroke-width="5"/><circle cx="50" cy="-34" r="22" fill="#4fae5a"/><path d="M-36 0 l16 0 M22 -10 l14 0" stroke="#c2477e" stroke-width="3" marker-end=""/>`;
    const birth = `<ellipse cx="-24" cy="10" rx="34" ry="26" fill="#f4e7d0" stroke="#9a7a4a" stroke-width="3"/><circle cx="-50" cy="-14" r="14" fill="#f4e7d0" stroke="#9a7a4a" stroke-width="3"/><path d="M-62 -14 l-8 3 l8 3z" fill="#f5a623"/><path d="M-52 -30 q4 -8 8 0" fill="#e23b3b"/><circle cx="-52" cy="-16" r="2.5" fill="#1f2459"/>
      ${[[30, 26], [56, 30], [44, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#ffd54a" stroke="#c49a00" stroke-width="2"/><circle cx="${x - 5}" cy="${y - 3}" r="2" fill="#1f2459"/><path d="M${x - 12} ${y} l-5 2 l5 2z" fill="#f5a623"/>`).join('')}`;
    const eat = `<g transform="translate(-24,6) scale(.75)">${rabbit()}</g><path d="M40 10 l30 -10 l-26 22z" fill="#f08c00" stroke="#b86b00" stroke-width="2"/><path d="M66 0 l10 -12 M68 2 l14 -6" stroke="#3d8b2f" stroke-width="3"/>`;
    const breath = `<path d="M-8 -40 v26 M8 -40 v26" stroke="#c7ccd2" stroke-width="8"/><path d="M-8 -14 q-8 0 -14 8 M8 -14 q8 0 14 8" stroke="#c7ccd2" stroke-width="6" fill="none"/>
      <path d="M-14 -10 q-40 0 -44 40 q0 24 24 22 q20 -4 20 -30z" fill="#f48aa6" stroke="#b5476f" stroke-width="3" class="beat"/><path d="M14 -10 q40 0 44 40 q0 24 -24 22 q-20 -4 -20 -30z" fill="#f48aa6" stroke="#b5476f" stroke-width="3" class="beat"/>
      ${T(-64, -30, 'O₂ vào', 13, '#2c7a3a')}${T(64, -30, 'CO₂ ra', 13, '#8a3a2a')}`;
    const excrete = `<path d="M-30 -40 q-30 10 -24 50 q6 30 30 20 q16 -10 6 -36 q-6 -20 -12 -34z" fill="#b5513a" stroke="#6a2a1a" stroke-width="3"/><path d="M30 -40 q30 10 24 50 q-6 30 -30 20 q-16 -10 -6 -36 q6 -20 12 -34z" fill="#b5513a" stroke="#6a2a1a" stroke-width="3"/>
      <path d="M-20 20 q14 10 20 30 M20 20 q-14 10 -20 30" stroke="#f0c14b" stroke-width="5" fill="none"/><ellipse cx="0" cy="56" rx="16" ry="8" fill="#f0c14b" stroke="#c49a00" stroke-width="2"/>`;
    const b = `${bg(680, 380, '#fff')}
      ${cell(1, 20, 20, 'Cảm ứng, vận động', sense, '#fff6d6')}${cell(2, 240, 20, 'Sinh trưởng', grow, '#e6f6e6')}${cell(3, 460, 20, 'Sinh sản', birth, '#fde8ef')}
      ${cell(4, 20, 200, 'Dinh dưỡng', eat, '#fff0dc')}${cell(5, 240, 200, 'Hô hấp', breath, '#e9f3ff')}${cell(6, 460, 200, 'Bài tiết', excrete, '#f1ecfb')}`;
    return svg('0 0 680 380', b, 'lifeproc');
  };

  ART.livingVsCar = function () {
    const u = 'lc' + (++uid);
    return svg('0 0 640 320', `<defs>${G(u, ['#e23b3b', '#ff7b7b'], 0, 1)}</defs>${bg(640, 320, '#f6f7fb')}
      <path d="M0 270 H640" stroke="#b9bdc8" stroke-width="4"/>
      ${at(150, 200, 1.1, kid('#5cb85c'))}${T(150, 46, '🧒 Vật sống', 20, '#2e7d32')}
      <g font-size="15">${T(150, 296, 'Lớn lên, sinh sản, cảm ứng', 15, '#2e7d32')}</g>
      <g transform="translate(330,150)"><path d="M10 80 h250 q14 0 14 -14 v-30 q0 -12 -12 -14 l-50 -6 l-40 -40 h-110 q-14 0 -22 14 l-24 40 q-10 4 -10 16 v20 q0 14 14 14z" fill="url(#${u})" stroke="#8a1c1c" stroke-width="3"/>
        <path d="M78 -16 h70 l30 32 h-118z" fill="#bfe6ff" stroke="#8a1c1c" stroke-width="2"/><circle cx="70" cy="82" r="26" fill="#2b2d33"/><circle cx="70" cy="82" r="11" fill="#aab"/><circle cx="210" cy="82" r="26" fill="#2b2d33"/><circle cx="210" cy="82" r="11" fill="#aab"/>
        <g class="rise"><circle cx="-14" cy="60" r="10" fill="#9aa0a6" opacity=".6"/><circle cx="-30" cy="46" r="14" fill="#9aa0a6" opacity=".45"/></g></g>
      ${T(470, 46, '🚗 Vật không sống', 20, '#8a1c1c')}${T(470, 296, 'Không lớn lên, không sinh sản', 15, '#8a1c1c')}
      ${label(470, 110, 'Cũng lấy oxygen, thải khí', 260)}`, 'livingcar');
  };

  ART.unicell = function () {
    return svg('0 0 640 300', `${bg(640, 300, '#eef6ff')}
      ${[[110, 'Vi khuẩn', `${at(-20, -20, 1, rod())}${at(24, 18, 1, rod('#a7dc9a'))}${at(-26, 30, .8, rod())}`], [320, 'Nấm men', `${at(-20, -10, 1.2, yeast())}${at(26, 26, 1, yeast())}`], [530, 'Trùng biến hình', at(0, 0, .9, amoeba())]]
        .map(([x, n, body]) => `<circle cx="${x}" cy="140" r="90" fill="#fff" stroke="#1f2459" stroke-width="8"/><circle cx="${x}" cy="140" r="82" fill="none" stroke="#cfe3f7" stroke-width="2"/><g transform="translate(${x},140)"><g class="float">${body}</g></g>${label(x, 270, n, 170)}`).join('')}
      ${T(320, 30, 'Cơ thể chỉ là 1 tế bào (nhìn qua kính hiển vi)', 17, '#4a4f86', 'middle', 700)}`, 'unicell');
  };

  ART.multicell = function () {
    return svg('0 0 680 300', `${bg(680, 300, '#f4fbf2')}<path d="M0 250 H680" stroke="#a9d6a3" stroke-width="6"/>
      ${at(90, 150, 1, kumquat())}${label(90, 286, 'Cây quất', 110)}
      ${at(250, 200, .95, rabbit())}${label(250, 286, 'Con thỏ', 110)}
      <g class="float">${at(400, 110, .9, butterfly())}</g>${label(400, 286, 'Con bướm', 120)}
      ${at(540, 190, .9, mushroom())}${label(540, 286, 'Nấm', 80)}
      ${at(630, 180, .9, flower())}
      ${T(340, 34, 'Cơ thể gồm rất nhiều tế bào', 18, '#2e7d32')}`, 'multicell');
  };

  /* ===== Bài 23 ===== */
  const muscleCell = `<path d="M-44 0 q22 -12 44 -12 q22 0 44 12 q-22 12 -44 12 q-22 0 -44 -12z" fill="#f48aa6" stroke="#b5476f" stroke-width="2.5"/><ellipse cx="0" cy="0" rx="8" ry="5" fill="#8a2a4a"/>`;
  const tissue = `${[0, 1, 2, 3, 4].map(r => [0, 1, 2].map(c => `<path transform="translate(${(c - 1) * 44 + (r % 2) * 20},${(r - 2) * 16})" d="M-22 0 q11 -7 22 -7 q11 0 22 7 q-11 7 -22 7 q-11 0 -22 -7z" fill="#f48aa6" stroke="#b5476f" stroke-width="1.5"/>`).join('')).join('')}`;
  const stomach = `<path d="M-10 -50 q-6 30 -30 40 q-30 20 -10 50 q24 30 64 4 q30 -24 14 -60 q-10 -20 -24 -20 q-6 -10 -4 -24z" fill="#f08aa0" stroke="#a83a5a" stroke-width="3"/><path d="M-20 10 q20 16 46 -6" stroke="#c75a7a" stroke-width="3" fill="none"/>`;
  const body = (hl) => `<circle cx="0" cy="-92" r="22" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2.5"/><path d="M-30 -66 q30 -10 60 0 l8 90 h-76z" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2.5"/>
    <path d="M-30 -60 l-20 70 M30 -60 l20 70" stroke="#f6d2b0" stroke-width="14" stroke-linecap="round"/><path d="M-30 -60 l-20 70 M30 -60 l20 70" stroke="#8a5a3a" stroke-width="1.5" fill="none" opacity=".4"/>
    <path d="M-18 24 v70 M18 24 v70" stroke="#f6d2b0" stroke-width="18" stroke-linecap="round"/>${hl || ''}`;
  const digest = `<path d="M0 -78 v30" stroke="#f0a35a" stroke-width="6"/><g transform="translate(4,-24) scale(.42)">${stomach}</g><path d="M-16 4 q-10 10 0 18 q14 8 26 0 q10 -10 -6 -16 q-18 -4 -24 8 q-4 14 14 16" stroke="#e8a06a" stroke-width="6" fill="none"/>`;
  ART.levels = function () {
    const box = (x, n, name, inner, c) => `<g transform="translate(${x},0)"><rect x="0" y="40" width="120" height="200" rx="16" fill="${c}"/><circle cx="60" cy="40" r="17" fill="#1f2459"/>${T(60, 47, n, 18, '#fff')}<g transform="translate(60,140)">${inner}</g>${T(60, 228, name, 18)}</g>`;
    const arrow = x => `<path d="M${x} 140 l18 0" stroke="#c2477e" stroke-width="5"/><path d="M${x + 18} 132 l10 8 l-10 8z" fill="#c2477e"/>`;
    return svg('0 0 740 260', `${bg(740, 260, '#fff')}
      ${box(10, 1, 'Tế bào', at(0, 0, 1, muscleCell), '#fde8ef')}${arrow(132)}
      ${box(160, 2, 'Mô', at(0, 0, .9, tissue), '#fde8ef')}${arrow(282)}
      ${box(310, 3, 'Cơ quan', at(0, 0, .8, stomach), '#fff0dc')}${arrow(432)}
      ${box(460, 4, 'Hệ cơ quan', at(0, 6, 1, digest), '#e9f3ff')}${arrow(582)}
      ${box(610, 5, 'Cơ thể', at(0, 14, .72, body()), '#e6f6e6')}
      ${T(370, 26, 'Ví dụ: tế bào cơ → mô cơ → dạ dày → hệ tiêu hoá → cơ thể người', 15, '#4a4f86', 'middle', 700)}`, 'levels');
  };

  ART.tissues = function (o) {
    const plant = o && o.plant;
    const panel = (x, name, inner, c) => `<g transform="translate(${x},0)"><rect x="0" y="20" width="196" height="220" rx="16" fill="${c}"/><g transform="translate(98,120)">${inner}</g>${label(98, 226, name, 170)}</g>`;
    if (plant) {
      const epi = `${[0, 1, 2, 3].map(k => `<rect x="${-80 + k * 40}" y="-50" width="40" height="26" fill="#d8f0c8" stroke="#3d8b2f" stroke-width="2"/>`).join('')}${[0, 1, 2, 3].map(k => `<circle cx="${-60 + k * 40}" cy="${-4 + (k % 2) * 30}" r="18" fill="#a7dc9a" stroke="#3d8b2f" stroke-width="2"/>`).join('')}`;
      const vas = `${[-30, -10, 10, 30].map(x => `<rect x="${x - 7}" y="-70" width="14" height="140" rx="4" fill="#f3e3b5" stroke="#9a7a3a" stroke-width="2"/>${[-50, -20, 10, 40].map(y => `<line x1="${x - 7}" y1="${y}" x2="${x + 7}" y2="${y}" stroke="#9a7a3a" stroke-width="2"/>`).join('')}`).join('')}<path d="M-60 60 v-120" stroke="#3fa7f0" stroke-width="4" class="rise"/><path d="M-66 -50 l6 -10 l6 10" fill="#3fa7f0"/>`;
      const soft = `${[[-50, -40], [0, -44], [50, -40], [-26, 0], [26, 0], [-50, 40], [0, 44], [50, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="24" fill="#c7ebb2" stroke="#3d8b2f" stroke-width="2"/>${[0, 1, 2].map(k => `<circle cx="${x - 8 + k * 8}" cy="${y + (k % 2) * 6 - 2}" r="3.5" fill="#3d8b2f"/>`).join('')}`).join('')}`;
      return svg('0 0 620 250', `${bg(620, 250, '#f4fbf2')}${panel(10, 'Mô biểu bì', epi, '#fff')}${panel(212, 'Mô dẫn', vas, '#fff')}${panel(414, 'Mô mềm (diệp lục)', soft, '#fff')}`, 'tissues');
    }
    const muscle = `${[0, 1, 2, 3, 4, 5].map(k => `<rect x="-80" y="${-60 + k * 20}" width="160" height="16" rx="8" fill="#e8708e" stroke="#a83a5a" stroke-width="1.5"/>${[-50, 0, 50].map(x => `<ellipse cx="${x + (k % 2) * 20}" cy="${-52 + k * 20}" rx="5" ry="3" fill="#8a2a4a"/>`).join('')}`).join('')}`;
    const conn = `<rect x="-80" y="-70" width="160" height="140" rx="12" fill="#fde8d0"/>${[[-50, -40], [20, -50], [50, 10], [-30, 30], [10, 50], [-60, 0]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="8" fill="#f0a35a" stroke="#a8641e" stroke-width="2"/>`).join('')}<path d="M-80 -10 q40 -30 80 0 t80 0 M-80 30 q40 20 80 -10 t80 10" stroke="#c79a6a" stroke-width="3" fill="none"/>`;
    const epi = `${[0, 1, 2, 3].map(k => `<rect x="${-80 + k * 40}" y="-70" width="40" height="40" fill="#ffe0c2" stroke="#b07a4a" stroke-width="2"/><circle cx="${-60 + k * 40}" cy="-50" r="6" fill="#b07a4a"/>`).join('')}<rect x="-80" y="-30" width="160" height="100" fill="#fde8d0" opacity=".6"/>${T(0, 30, 'Lót, phủ bề mặt', 14, '#8a5a3a', 'middle', 700)}`;
    return svg('0 0 620 250', `${bg(620, 250, '#fff6f8')}${panel(10, 'Mô cơ', muscle, '#fff')}${panel(212, 'Mô liên kết', conn, '#fff')}${panel(414, 'Mô biểu bì', epi, '#fff')}`, 'tissues');
  };

  ART.organs = function (o) {
    const plant = o && o.plant;
    if (plant) {
      return svg('0 0 520 340', `${bg(520, 340, '#f4fbf2')}<rect x="0" y="230" width="520" height="110" rx="0" fill="#c99a6a"/><rect x="0" y="230" width="520" height="8" fill="#a8743e"/>
        <path d="M260 236 V80" stroke="#3d8b2f" stroke-width="10"/><path d="M260 180 q-60 -40 -100 -10 q40 30 100 10z M260 140 q60 -40 100 -10 q-40 30 -100 10z" fill="#5cb85c" stroke="#2e7d32" stroke-width="2"/>
        <path d="M200 175 l50 0 M310 135 l-40 0" stroke="#2e7d32" stroke-width="1.5"/>
        <g transform="translate(260,64)">${flower()}</g>
        <path d="M260 236 q-10 40 -50 70 M260 236 q4 50 0 90 M260 236 q20 40 60 66 M230 280 l-24 6 M286 286 l20 -6" stroke="#f4ead6" stroke-width="6" fill="none" stroke-linecap="round"/>
        ${label(400, 64, 'Hoa', 70)}${label(420, 140, 'Lá', 60)}${label(130, 120, 'Thân', 70)}${label(400, 300, 'Rễ', 60)}
        <path d="M364 60 h-80 M392 136 h-30 M166 116 h86 M372 296 l-60 -10" stroke="#c2477e" stroke-width="2.5"/>`, 'organs');
    }
    const heart = `<path d="M0 30 C-50 0 -40 -40 -14 -40 C-4 -40 0 -30 0 -24 C0 -30 4 -40 14 -40 C40 -40 50 0 0 30z" fill="#e23b3b" stroke="#8a1c1c" stroke-width="3"/>`;
    const lung = `<path d="M-6 -50 v24 M6 -50 v24" stroke="#c7ccd2" stroke-width="7"/><path d="M-10 -26 q-40 0 -44 40 q0 24 24 22 q20 -4 20 -30z" fill="#f48aa6" stroke="#b5476f" stroke-width="3"/><path d="M10 -26 q40 0 44 40 q0 24 -24 22 q-20 -4 -20 -30z" fill="#f48aa6" stroke="#b5476f" stroke-width="3"/>`;
    const brain = `<path d="M-46 10 q-10 -40 20 -50 q16 -20 36 -6 q26 -10 36 14 q20 20 0 44 q-10 16 -40 10 q-20 10 -36 0 q-20 0 -16 -12z" fill="#f6b7c8" stroke="#b5476f" stroke-width="3"/><path d="M-30 -10 q10 10 0 20 M-4 -30 q-6 20 10 30 M20 -16 q10 10 0 24" stroke="#b5476f" stroke-width="2.5" fill="none"/>`;
    const p = (x, n, inner) => `<g transform="translate(${x},0)"><rect x="0" y="20" width="140" height="190" rx="16" fill="#fff6f8"/><g transform="translate(70,110)"><g class="${n === 'Tim' ? 'beat' : ''}">${inner}</g></g>${label(70, 196, n, 100)}</g>`;
    return svg('0 0 600 220', `${bg(600, 220, '#fff')}${p(5, 'Não', brain)}${p(153, 'Tim', heart)}${p(301, 'Phổi', lung)}${p(449, 'Dạ dày', at(0, 4, .8, stomach))}`, 'organs');
  };

  ART.respSystem = function () {
    return svg('0 0 520 360', `${bg(520, 360, '#eef6ff')}
      <g transform="translate(200,190)">${body('')}</g>
            <path d="M200 112 q8 0 8 -6" stroke="#8a5a3a" stroke-width="3" fill="none"/>
      <path d="M200 118 v54" stroke="#9aa0a6" stroke-width="9"/><path d="M200 118 v54" stroke="#e3e6e8" stroke-width="4" stroke-dasharray="3 4"/>
      <path d="M200 172 q-10 6 -20 16 M200 172 q10 6 20 16" stroke="#9aa0a6" stroke-width="6" fill="none"/>
      <g class="beat" style="transform-origin:200px 210px"><path d="M186 182 q-36 0 -40 34 q0 24 22 22 q18 -4 18 -30z" fill="#f48aa6" stroke="#b5476f" stroke-width="3"/><path d="M214 182 q36 0 40 34 q0 24 -22 22 q-18 -4 -18 -30z" fill="#f48aa6" stroke="#b5476f" stroke-width="3"/></g>
      <circle cx="200" cy="100" r="5" fill="#c79a7a"/>
      <path d="M150 70 q20 10 40 30" stroke="#3fa7f0" stroke-width="3" stroke-dasharray="6 5" fill="none" class="flow"/>
      ${label(400, 100, 'Mũi', 80)}${label(410, 150, 'Khí quản', 120)}${label(410, 216, 'Phổi', 80)}
      <path d="M360 96 h-152 M350 146 h-142 M370 212 h-112" stroke="#c2477e" stroke-width="2.5"/>
      ${T(260, 340, 'Hệ hô hấp: các cơ quan cùng giúp trao đổi khí', 16, '#1f2459')}`, 'resp');
  };

  ART.plantSystems = function () {
    return svg('0 0 460 380', `${bg(460, 380, '#f4fbf2')}<rect x="20" y="20" width="420" height="200" rx="14" fill="#e6f6e6"/><rect x="20" y="220" width="420" height="140" rx="14" fill="#d8b48a"/>
      <path d="M230 224 V70" stroke="#3d8b2f" stroke-width="10"/><path d="M230 170 q-60 -40 -100 -10 q40 30 100 10z M230 130 q60 -40 100 -10 q-40 30 -100 10z M230 100 q-40 -40 -70 -20 q30 30 70 20z" fill="#5cb85c" stroke="#2e7d32" stroke-width="2"/>
      <g transform="translate(230,58)">${flower()}</g><circle cx="300" cy="88" r="10" fill="#e23b3b"/><path d="M300 78 q-4 -10 -12 -8" stroke="#3d8b2f" stroke-width="3" fill="none"/>
      <path d="M230 224 q-10 40 -60 70 M230 224 q4 60 0 110 M230 224 q20 40 70 66 M200 270 l-30 4 M234 300 l24 6 M266 268 l14 -16" stroke="#f4ead6" stroke-width="7" fill="none" stroke-linecap="round"/>
      ${label(100, 52, 'Hệ chồi', 110)}${T(100, 82, 'thân, lá, hoa, quả', 14, '#2e7d32', 'middle', 700)}
      ${label(100, 260, 'Hệ rễ', 100)}${T(100, 290, 'ở dưới mặt đất', 14, '#6a3418', 'middle', 700)}`, 'plantsys');
  };

  ART.team = function () {
    return svg('0 0 600 280', `${bg(600, 280, '#e6f6e6')}<rect x="20" y="20" width="560" height="240" rx="14" fill="#7cc47f"/><path d="M300 20 v240" stroke="#fff" stroke-width="3"/><circle cx="300" cy="140" r="44" fill="none" stroke="#fff" stroke-width="3"/>
      <rect x="20" y="90" width="40" height="100" fill="none" stroke="#fff" stroke-width="3"/><rect x="540" y="90" width="40" height="100" fill="none" stroke="#fff" stroke-width="3"/>
      ${[[120, 130, '#3fa7f0'], [200, 90, '#3fa7f0'], [220, 200, '#3fa7f0'], [380, 120, '#e23b3b'], [450, 200, '#e23b3b']].map(([x, y, c]) => at(x, y, .55, kid(c))).join('')}
      <circle cx="260" cy="170" r="12" fill="#fff" stroke="#1f2459" stroke-width="2"/><path d="M254 164 l12 12 M266 164 l-12 12" stroke="#1f2459" stroke-width="2"/>
      <path d="M140 120 q40 -30 60 -20 M210 110 q20 50 10 80" stroke="#fff" stroke-width="3" stroke-dasharray="6 5" fill="none"/>
      ${label(300, 250, 'Các tế bào phối hợp như một đội bóng', 340)}`, 'team');
  };

  /* ===== Bài 25 ===== */
  ART.library = function () {
    const shelf = (y, cols, name) => `${cols.map((c, k) => `<rect x="${70 + k * 30}" y="${y - 70 + (k % 3) * 4}" width="26" height="${70 - (k % 3) * 4}" rx="3" fill="${c}" stroke="#1f2459" stroke-width="1.5"/>`).join('')}<rect x="60" y="${y}" width="300" height="10" fill="#8a5a2b"/>${label(440, y - 26, name, 150)}`;
    return svg('0 0 560 330', `${bg(560, 330, '#fff8ec')}
      ${shelf(100, ['#e23b3b', '#e85a4f', '#d9433a', '#f06a5a', '#c0392b', '#e23b3b', '#f08a7a', '#d9433a', '#c0392b'], 'Truyện tranh')}
      ${shelf(200, ['#3fa7f0', '#2f8fd6', '#5bb6f5', '#1f6fa8', '#3fa7f0', '#2f8fd6', '#5bb6f5', '#1f6fa8', '#3fa7f0'], 'Khoa học')}
      ${shelf(300, ['#5cb85c', '#4fae5a', '#79c67f', '#2e7d32', '#5cb85c', '#4fae5a', '#79c67f', '#2e7d32', '#5cb85c'], 'Từ điển')}`, 'library');
  };

  ART.taxLadder = function () {
    const lv = ['Giới', 'Ngành', 'Lớp', 'Bộ', 'Họ', 'Chi (giống)', 'Loài'];
    const cs = ['#7b61c9', '#3b7be3', '#24a0c8', '#2fae7a', '#8bbd2c', '#f0a32c', '#e2557b'];
    return svg('0 0 520 380', `${bg(520, 380, '#fff')}
      ${lv.map((n, k) => { const w = 460 - k * 56, y = 20 + k * 48; return `<rect x="${260 - w / 2}" y="${y}" width="${w}" height="40" rx="12" fill="${cs[k]}"/>${T(260, y + 28, (k + 1) + '. ' + n, 19, '#fff')}`; }).join('')}
      <path d="M494 30 V340" stroke="#c2477e" stroke-width="4"/><path d="M486 330 l8 14 l8 -14z" fill="#c2477e"/>${T(474, 372, 'nhỏ dần', 14, '#c2477e', 'middle', 700)}
      <path d="M26 30 V340" stroke="#1f2459" stroke-width="3" stroke-dasharray="5 5"/>${T(46, 372, 'lớn nhất → nhỏ nhất', 14, '#1f2459', 'start', 700)}`, 'taxladder');
  };

  ART.lionTax = function () {
    const rows = [['Giới', 'Động vật'], ['Ngành', 'Dây sống'], ['Lớp', 'Động vật có vú'], ['Bộ', 'Ăn thịt'], ['Họ', 'Mèo'], ['Chi', 'Báo'], ['Loài', 'Sư tử']];
    return svg('0 0 640 360', `${bg(640, 360, '#fff8ec')}<g transform="translate(150,190) scale(1.1)">${lion()}</g>${shadow(170, 290, 110)}
      ${rows.map(([a, b], k) => `<rect x="330" y="${20 + k * 46}" width="290" height="38" rx="10" fill="${k === 6 ? '#ffe0ea' : '#fff'}" stroke="#e8dcc4" stroke-width="2"/>${T(345, 46 + k * 46, a, 16, '#c2477e', 'start')}${T(420, 46 + k * 46, b, 18, '#1f2459', 'start')}`).join('')}`, 'liontax');
  };

  ART.beeName = function () {
    return svg('0 0 600 280', `${bg(600, 280, '#fffbe8')}<g class="float">${at(140, 140, 1.5, bee())}</g>
      ${label(430, 70, 'Tên địa phương', 200)}${T(430, 112, 'Ong mật châu Á', 24, '#1f2459')}
      ${label(430, 170, 'Tên khoa học', 180)}<text x="430" y="214" font-family="Georgia,serif" font-style="italic" font-size="30" font-weight="700" fill="#c2477e" text-anchor="middle">Apis cerana</text>
      ${T(380, 250, 'tên giống', 14, '#4a4f86', 'middle', 700)}${T(480, 250, 'tên loài', 14, '#4a4f86', 'middle', 700)}`, 'beename');
  };

  ART.kingdoms = function (o) {
    const ks = [['Khởi sinh', '#e9f3ff', at(0, 0, 1, rod() + at(-10, 30, .8, rod('#a7dc9a')))],
      ['Nguyên sinh', '#eef6ff', at(0, 0, .75, amoeba())],
      ['Nấm', '#fbf1e6', at(0, 10, .75, mushroom())],
      ['Thực vật', '#eaf7e6', at(0, -10, .7, tree())],
      ['Động vật', '#fff3e0', at(-14, 12, .55, lion())]];
    const one = o && o.only;
    const list = one != null ? [ks[one]] : ks;
    const W = list.length * 140 + 20;
    return svg(`0 0 ${W} 230`, `${bg(W, 230, '#fff')}${list.map(([n, c, inner], k) => `<g transform="translate(${10 + k * 140},0)"><rect x="4" y="14" width="132" height="200" rx="16" fill="${c}"/><g transform="translate(70,104)">${inner}</g>${label(70, 200, n, 122)}</g>`).join('')}`, 'kingdoms');
  };

  /* ===== Bài 26 ===== */
  ART.dichoTree = function () {
    const q = (x, y, s, w) => `<rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="32" rx="16" fill="#1f2459"/>${T(x, y + 2, s, 14, '#fff')}`;
    const ln = (x1, y1, x2, y2, t, c) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#1f2459" stroke-width="2.5"/>${T((x1 + x2) / 2, (y1 + y2) / 2 + 4, t, 13, c, 'middle', 800).replace('<text ', '<text style="paint-order:stroke;stroke:#f4fbf2;stroke-width:6px;stroke-linejoin:round" ')}`;
    const leaf = (x, y, n, inner) => `<g transform="translate(${x},${y})"><rect x="-44" y="-34" width="88" height="80" rx="12" fill="#fff" stroke="#e3e6f3"/><g transform="translate(0,-4)">${inner}</g>${T(0, 38, n, 12)}</g>`;
    const ro = `<path d="M-28 0 q18 -20 44 0 q-26 20 -44 0z" fill="#7a8f5a" stroke="#4a5a2a" stroke-width="2"/><path d="M16 0 l14 -10 v20z" fill="#7a8f5a" stroke="#4a5a2a" stroke-width="2"/><path d="M-10 -8 q4 8 0 16 M0 -10 q4 10 0 20" stroke="#4a5a2a" stroke-width="1.5" fill="none"/><circle cx="-18" cy="-3" r="2.5" fill="#1f2459"/>`;
    const luon = `<path d="M-36 6 q12 -18 24 0 t24 0 t20 -6" stroke="#8a6a2a" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="-36" cy="4" r="2" fill="#1f2459"/>`;
    const chuon = `<rect x="-30" y="-3" width="60" height="6" rx="3" fill="#3b7be3"/><circle cx="-32" cy="0" r="6" fill="#2c5fb0"/><ellipse cx="-12" cy="-14" rx="18" ry="6" fill="#d7ecff" stroke="#7fa7c9" transform="rotate(-15 -12 -14)"/><ellipse cx="-12" cy="14" rx="18" ry="6" fill="#d7ecff" stroke="#7fa7c9" transform="rotate(15 -12 14)"/><ellipse cx="6" cy="-14" rx="16" ry="5" fill="#d7ecff" stroke="#7fa7c9" transform="rotate(15 6 -14)"/><ellipse cx="6" cy="14" rx="16" ry="5" fill="#d7ecff" stroke="#7fa7c9" transform="rotate(-15 6 14)"/>`;
    const nhang = `<ellipse cx="4" cy="4" rx="14" ry="10" fill="#2f9e7a" stroke="#1a5a44" stroke-width="2"/><circle cx="-12" cy="2" r="8" fill="#3a3a3a"/><circle cx="-15" cy="-1" r="3" fill="#b23"/><ellipse cx="6" cy="-10" rx="14" ry="6" fill="#e6f3ff" stroke="#7fa7c9" transform="rotate(-20 6 -10)"/><path d="M-4 14 l-4 8 M4 14 v8 M12 12 l4 8" stroke="#3a3a3a" stroke-width="2"/>`;
    const nhen = `${[-1, 1].map(s => [0, 1, 2, 3].map(k => `<path d="M0 0 q${s * 18} ${-14 + k * 9} ${s * 28} ${-4 + k * 8}" stroke="#3a3a3a" stroke-width="2.5" fill="none"/>`).join('')).join('')}<ellipse cx="0" cy="6" rx="10" ry="12" fill="#5a4a3a"/><circle cx="0" cy="-8" r="7" fill="#3a3a3a"/>`;
    const cua = `<ellipse cx="0" cy="4" rx="22" ry="14" fill="#7a6a3a" stroke="#4a3a1a" stroke-width="2"/>${[-1, 1].map(s => [0, 1, 2, 3].map(k => `<path d="M${s * 16} ${6 + k * 3} l${s * 14} ${4 + k * 3}" stroke="#4a3a1a" stroke-width="2.5"/>`).join('') + `<path d="M${s * 14} -6 q${s * 10} -14 ${s * 22} -10" stroke="#4a3a1a" stroke-width="3" fill="none"/><circle cx="${s * 36}" cy="-16" r="6" fill="#7a6a3a" stroke="#4a3a1a" stroke-width="2"/>`).join('')}`;
    return svg('0 0 760 440', `${bg(760, 440, '#f4fbf2')}
      ${q(380, 36, 'Có chân hay không có chân?', 260)}
      ${ln(330, 52, 180, 104, 'Không chân', '#c2477e')}${ln(430, 52, 560, 104, 'Có chân', '#2e7d32')}
      ${q(180, 124, 'Có vảy hay không?', 180)}${q(560, 124, 'Có cánh hay không?', 190)}
      ${ln(150, 140, 100, 300, 'Có vảy', '#2e7d32')}${ln(210, 140, 260, 300, 'Không vảy', '#c2477e')}
      ${ln(520, 140, 450, 196, 'Có cánh', '#2e7d32')}${ln(600, 140, 670, 196, 'Không cánh', '#c2477e')}
      ${q(450, 216, 'Có mấy cánh?', 140)}${q(670, 216, 'Có mấy chân?', 140)}
      ${ln(430, 232, 400, 300, '4 cánh', '#1f2459')}${ln(470, 232, 500, 300, '2 cánh', '#1f2459')}${ln(650, 232, 620, 300, '8 chân', '#1f2459')}${ln(690, 232, 720, 300, '10 chân', '#1f2459')}
      ${leaf(100, 340, 'Cá rô', ro)}${leaf(250, 340, 'Lươn', luon)}${leaf(395, 340, 'Chuồn chuồn', chuon)}${leaf(500, 340, 'Nhặng xanh', nhang)}${leaf(615, 340, 'Nhện nhà', nhen)}${leaf(712, 340, 'Cua đồng', cua)}
      ${T(380, 422, 'Hình 26.2: mỗi lần tách được 2 nhóm có đặc điểm đối lập', 15, '#1f2459')}`, 'dichotree');
  };

  ART.garden = function () {
    return svg('0 0 640 300', `${bg(640, 300, '#e9f6ff')}<rect x="0" y="200" width="640" height="100" fill="#8fcf7a"/><circle cx="560" cy="60" r="34" fill="#ffd54a"/>
      ${at(90, 140, .9, tree())}${at(520, 150, .8, tree('#3f9b4b'))}
      ${at(240, 230, .8, flower())}${at(300, 240, .6, flower())}${at(200, 250, .5, mushroom())}
      <g class="float">${at(380, 90, .6, butterfly())}</g>${at(400, 240, .7, rabbit())}${at(150, 270, .5, frog())}
      <g class="float">${at(300, 120, .6, bee())}</g>
      ${label(320, 40, 'Làm sao phân biệt từng loài?', 300)}`, 'garden');
  };

  /* ===== Bài 27 ===== */
  ART.bacteriaShapes = function () {
    const p = (x, n, inner, c) => `<g transform="translate(${x},0)"><circle cx="100" cy="120" r="88" fill="#fff" stroke="#1f2459" stroke-width="8"/><circle cx="100" cy="120" r="80" fill="${c}"/><g transform="translate(100,120)"><g class="float">${inner}</g></g>${label(100, 248, n, 140)}</g>`;
    return svg('0 0 640 270', `${bg(640, 270, '#eef6ff')}
      ${p(10, 'Hình que', `${at(-20, -30, 1, rod())}${at(20, 0, 1, rod())}${at(-14, 34, 1, rod())}`, '#f0faea')}
      ${p(220, 'Hình xoắn', `${at(0, -30, 1, spiral())}${at(0, 20, 1, spiral())}`, '#f3eefe')}
      ${p(430, 'Hình cầu', `${[[-30, -20], [-12, -20], [6, -20], [24, -20], [-20, 10], [-2, 10], [16, 10], [-10, 38], [8, 38], [34, 30]].map(([x, y]) => at(x, y, 1, coccus())).join('')}`, '#fff0f5')}`, 'bshapes');
  };

  ART.bacteriumCell = function () {
    return svg('0 0 640 320', `${bg(640, 320, '#f6fbff')}
      <g transform="translate(300,160)">
        ${Array.from({ length: 18 }, (_, k) => { const a = k / 18 * Math.PI * 2; return `<line x1="${Math.cos(a) * 160}" y1="${Math.sin(a) * 66}" x2="${Math.cos(a) * 176}" y2="${Math.sin(a) * 78}" stroke="#7a9a5a" stroke-width="2.5"/>`; }).join('')}
        <rect x="-160" y="-66" width="320" height="132" rx="66" fill="#cfe9b5" stroke="#4a7a2a" stroke-width="6"/>
        <rect x="-150" y="-56" width="300" height="112" rx="56" fill="#e9f7d8" stroke="#7ab04a" stroke-width="3"/>
        <path d="M-60 -10 q20 -30 50 -4 q30 20 50 -4 q20 -20 30 6 q-10 30 -40 16 q-30 -14 -50 10 q-30 16 -40 -24z" fill="none" stroke="#c2477e" stroke-width="4"/>
        ${[[-110, -20], [-96, 24], [70, -30], [110, 14], [40, 34], [-30, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#9ac46a"/>`).join('')}
        <path d="M160 0 q40 -30 70 0 t70 0" stroke="#4a7a2a" stroke-width="5" fill="none" class="swing" style="transform-origin:160px 0"/>
      </g>
      ${label(100, 40, 'Thành tế bào', 150)}${label(330, 300, 'Màng tế bào', 150)}${label(310, 40, 'Vùng nhân', 130)}${label(120, 290, 'Tế bào chất', 150)}${label(560, 120, 'Roi', 70)}${label(540, 260, 'Lông', 70)}
      <path d="M110 56 l40 50 M330 284 l0 -54 M310 56 l0 70 M140 274 l50 -60 M560 136 l-20 24 M530 244 l-40 -40" stroke="#c2477e" stroke-width="2.5"/>`, 'bcell');
  };

  ART.goodBacteria = function () {
    const yog = `<path d="M-34 -30 h68 l-8 70 h-52z" fill="#fff" stroke="#9aa0a6" stroke-width="3"/><ellipse cx="0" cy="-30" rx="34" ry="8" fill="#fdfcf7" stroke="#9aa0a6" stroke-width="3"/><rect x="-30" y="0" width="60" height="18" fill="#7cc4f5"/>${T(0, 14, 'Sữa chua', 11, '#fff')}`;
    const pickle = `<path d="M-36 -40 h72 v80 q0 12 -12 12 h-48 q-12 0 -12 -12z" fill="#e9f6ff" stroke="#7fb6d8" stroke-width="3" opacity=".9"/><rect x="-40" y="-52" width="80" height="14" rx="5" fill="#c0603a"/>${[[-14, -10], [12, 0], [-8, 20], [14, 26]].map(([x, y]) => `<path d="M${x - 14} ${y} q14 -12 28 0 q-14 12 -28 0z" fill="#8bbd2c" stroke="#5a8a1a" stroke-width="2"/>`).join('')}`;
    const sauce = `<path d="M-14 -50 h28 v16 q20 10 20 40 v44 q0 10 -10 10 h-48 q-10 0 -10 -10 v-44 q0 -30 20 -40z" fill="#b5622e" stroke="#6a3418" stroke-width="3"/><rect x="-16" y="-62" width="32" height="14" rx="4" fill="#e23b3b"/><rect x="-24" y="6" width="48" height="26" rx="6" fill="#fff8ec"/>${T(0, 24, 'Nước mắm', 11, '#6a3418')}`;
    const soil = `<rect x="-50" y="10" width="100" height="40" rx="8" fill="#8a5a2b"/><path d="M-20 10 q-10 -40 -30 -50 M10 10 q0 -50 20 -60" stroke="#e8c07a" stroke-width="5" fill="none"/><path d="M-40 -30 q20 -20 30 4 M18 -40 q20 -10 26 10" fill="#79c67f" stroke="#3d8b2f" stroke-width="2"/>${[[-30, 26], [0, 34], [28, 24]].map(([x, y]) => at(x, y, .45, rod('#c9e8b8'))).join('')}`;
    const p = (x, y, n, inner) => `<g transform="translate(${x},${y})"><rect width="150" height="160" rx="14" fill="#fff"/><g transform="translate(75,74)">${inner}</g>${label(75, 148, n, 140)}</g>`;
    return svg('0 0 660 200', `${bg(660, 200, '#eaf7e6')}${p(10, 20, 'Làm sữa chua', yog)}${p(172, 20, 'Muối dưa', pickle)}${p(334, 20, 'Làm nước mắm', sauce)}${p(496, 20, 'Phân huỷ, làm đất tốt', soil)}`, 'goodb');
  };

  ART.badBacteria = function (o) {
    if (o && o.prevent) {
      const hands = `<path d="M-40 10 q0 -40 20 -40 q10 0 10 20 v-30 q0 -10 10 -10 q10 0 10 10 v24 q0 -8 10 -8 q10 0 10 10 v40 q0 26 -30 26 q-40 0 -50 -42z" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2.5"/>${[[-20, -40], [10, -50], [30, -30], [-30, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="#9ccaf9" stroke-width="2" class="rise"/>`).join('')}<path d="M-60 60 q60 -10 120 0" stroke="#3fa7f0" stroke-width="6" fill="none"/>`;
      const cook = `<path d="M-50 0 h100 v30 q0 20 -20 20 h-60 q-20 0 -20 -20z" fill="#6c727a" stroke="#2b2d33" stroke-width="3"/><path d="M-56 0 h112" stroke="#2b2d33" stroke-width="5"/><g class="rise"><path d="M-20 -10 q-10 -16 0 -30 M0 -10 q-10 -16 0 -30 M20 -10 q-10 -16 0 -30" stroke="#bbb" stroke-width="3" fill="none"/></g><path d="M-40 60 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0" fill="#ff8a3a"/>`;
      const fridge = `<rect x="-38" y="-56" width="76" height="116" rx="10" fill="#e9f3ff" stroke="#7fa7c9" stroke-width="3"/><path d="M-38 -10 h76" stroke="#7fa7c9" stroke-width="3"/><rect x="24" y="-44" width="6" height="22" rx="3" fill="#7fa7c9"/><rect x="24" y="2" width="6" height="30" rx="3" fill="#7fa7c9"/>${T(0, -26, '❄', 20, '#3fa7f0')}`;
      const p = (x, n, inner) => `<g transform="translate(${x},20)"><rect width="200" height="170" rx="14" fill="#fff"/><g transform="translate(100,74)">${inner}</g>${label(100, 158, n, 186)}</g>`;
      return svg('0 0 640 210', `${bg(640, 210, '#eef6ff')}${p(10, 'Rửa tay bằng xà phòng', hands)}${p(220, 'Ăn chín, uống sôi', cook)}${p(430, 'Bảo quản thức ăn lạnh', fridge)}`, 'prevent');
    }
    const food = `<ellipse cx="0" cy="20" rx="70" ry="16" fill="#fff" stroke="#9aa0a6" stroke-width="3"/><path d="M-50 16 q10 -40 50 -40 q40 0 50 40z" fill="#c9b27a" stroke="#7a6a3a" stroke-width="3"/>${[[-30, 0], [-6, -14], [20, -4], [36, 8], [-12, 8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#7aa36a" opacity=".85"/>`).join('')}
      <g class="rise">${[-30, 0, 30].map(x => `<path d="M${x} -40 q-8 -12 0 -24 q8 -12 0 -24" stroke="#9aa06a" stroke-width="3" fill="none"/>`).join('')}</g>`;
    const sick = `${at(0, 30, .7, kid('#9aa0a6'))}<path d="M-14 -18 q-4 -10 6 -8" stroke="#3fa7f0" stroke-width="3" fill="none"/><rect x="18" y="-36" width="34" height="10" rx="5" fill="#fff" stroke="#e23b3b" stroke-width="2" transform="rotate(-30 30 -30)"/><rect x="40" y="-36" width="10" height="8" fill="#e23b3b" transform="rotate(-30 30 -30)"/>`;
    const p = (x, n, sub, inner) => `<g transform="translate(${x},20)"><rect width="300" height="200" rx="14" fill="#fff"/><g transform="translate(150,96)">${inner}</g>${label(150, 168, n, 230)}${T(150, 194, sub, 13, '#8a1c1c', 'middle', 700)}</g>`;
    return svg('0 0 640 240', `${bg(640, 240, '#fff1f1')}${p(10, 'Thức ăn ôi thiu', 'vi khuẩn làm hỏng thức ăn', food)}${p(330, 'Gây bệnh cho người', 'lao, tả, uốn ván, viêm phổi...', sick)}`, 'badb');
  };

  ART.shrink = function () {
    return svg('0 0 600 260', `${bg(600, 260, '#1f2459')}${Array.from({ length: 30 }, (_, k) => `<circle cx="${(k * 97) % 600}" cy="${(k * 53) % 260}" r="${1 + k % 3}" fill="#fff" opacity=".6"/>`).join('')}
      <circle cx="400" cy="130" r="100" fill="#3a2f6e" stroke="#9ccaf9" stroke-width="4"/><g transform="translate(400,130)"><g class="float">${at(-40, -30, 1, rod())}${at(30, 10, 1, rod('#a7dc9a'))}${at(-10, 50, 1, spiral())}${at(50, -40, 1, coccus())}${at(60, -20, 1, coccus())}</g></g>
      <g transform="translate(160,140)"><g class="float"><ellipse rx="70" ry="24" fill="#ff7aa8" stroke="#fff" stroke-width="3"/><ellipse cx="10" cy="-12" rx="26" ry="16" fill="#bfe6ff"/><path d="M-70 0 l-30 -10 v20z" fill="#ffd54a"/></g></g>
      ${T(160, 210, 'Tàu thu nhỏ', 18, '#fff')}${T(400, 254, 'Vi khuẩn chỉ thấy qua kính hiển vi', 15, '#cfe3ff', 'middle', 700)}`, 'shrink');
  };

  /* ===== Bài 40: Lực là gì ===== */
  const ball = (r) => `<circle r="${r || 16}" fill="#fff" stroke="#1f2459" stroke-width="2.5"/><path d="M0 -${(r || 16) * .45} l${(r || 16) * .42} ${(r || 16) * .3} l-${(r || 16) * .16} ${(r || 16) * .5} h-${(r || 16) * .52} l-${(r || 16) * .16} -${(r || 16) * .5}z" fill="#1f2459"/>`;
  const arrowF = (x1, y1, x2, y2, c) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 14; return `<line x1="${x1}" y1="${y1}" x2="${x2 - Math.cos(a) * 8}" y2="${y2 - Math.sin(a) * 8}" stroke="${c || '#e23b3b'}" stroke-width="6" stroke-linecap="round"/><path d="M${x2} ${y2} L${x2 - Math.cos(a - .45) * h} ${y2 - Math.sin(a - .45) * h} L${x2 - Math.cos(a + .45) * h} ${y2 - Math.sin(a + .45) * h}z" fill="${c || '#e23b3b'}"/>`; };
  const pramDraw = `<path d="M0 -40 q0 -50 60 -50 v50z" fill="#3fa7f0" stroke="#1f6fa8" stroke-width="3"/><rect x="-10" y="-40" width="110" height="40" rx="12" fill="#5bb6f5" stroke="#1f6fa8" stroke-width="3"/>
    <path d="M100 -36 l40 -44 h14" stroke="#2b2d33" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="10" cy="20" r="16" fill="#2b2d33"/><circle cx="10" cy="20" r="6" fill="#aab"/><circle cx="90" cy="20" r="16" fill="#2b2d33"/><circle cx="90" cy="20" r="6" fill="#aab"/>
    <circle cx="40" cy="-52" r="12" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2"/><path d="M30 -58 q10 -10 20 0" fill="#f5c518"/>`;
  const mom = `<circle cx="0" cy="-130" r="20" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2.5"/><path d="M-22 -136 q4 -30 26 -26 q22 6 16 40 q-4 -26 -22 -24 q-14 2 -20 10z" fill="#3b2a1a"/><path d="M-22 -134 q-10 40 -2 50" stroke="#3b2a1a" stroke-width="8" fill="none"/>
    <path d="M-22 -108 h40 l16 110 h-72z" fill="#e2557b" stroke="#8a1c3c" stroke-width="2.5"/><path d="M14 -100 l40 26" stroke="#f6d2b0" stroke-width="10" stroke-linecap="round"/>
    <path d="M-10 2 v50 M10 2 v50" stroke="#f6d2b0" stroke-width="10" stroke-linecap="round"/>`;
  ART.pram = function (o) {
    const pull = o && o.pull;
    return svg('0 0 600 300', `${bg(600, 300, '#f6f7fb')}<path d="M0 262 H600" stroke="#b9bdc8" stroke-width="4"/>
      <g transform="translate(${pull ? 200 : 170},210)">${mom}</g><g transform="translate(${pull ? 300 : 260},226)">${pramDraw.replace('M100 -36 l40 -44 h14', 'M100 -36 l-40 -44 h-14').replace('M100 -36', 'M0 -36')}</g>
      ${pull ? arrowF(330, 100, 240, 100, '#3b7be3') : arrowF(220, 100, 320, 100)}
      ${label(420, 40, pull ? 'Mẹ kéo nhẹ: xe chậm dần, dừng lại' : 'Mẹ đẩy: xe chạy, nhanh dần lên', 320)}
      ${label(470, 290 - 40, pull ? 'Lực kéo' : 'Lực đẩy', 110)}`, 'pram');
  };

  ART.soccer = function (o) {
    const k = (o && o.k) || 0;
    const field = `<rect x="10" y="10" width="300" height="200" rx="14" fill="#7cc47f"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${10 + i * 60}" y="10" width="30" height="200" fill="#86cc89"/>`).join('')}`;
    const goal = `<rect x="250" y="50" width="50" height="110" fill="none" stroke="#fff" stroke-width="5"/>${[0, 1, 2, 3].map(i => `<line x1="${258 + i * 12}" y1="50" x2="${258 + i * 12}" y2="160" stroke="#fff" stroke-width="1.5" opacity=".7"/>`).join('')}`;
    const P = (x, y, c, s) => at(x, y, s || .6, kid(c));
    const sc = [
      ['a) Cầu thủ đá bóng đang đứng yên', 'bắt đầu chuyển động', `${P(90, 150, '#3fa7f0')}<g transform="translate(140,180)">${ball()}</g>${arrowF(160, 180, 230, 180)}`],
      ['b) Bóng lăn, lực cản của cỏ', 'chuyển động chậm dần', `<g transform="translate(200,180)">${ball()}</g>${arrowF(180, 180, 120, 180, '#3b7be3')}<path d="M220 186 h60" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>${[100, 130, 160].map(x => `<path d="M${x} 196 l4 -12 l4 12" stroke="#2e7d32" stroke-width="3" fill="none"/>`).join('')}`],
      ['c) Hậu vệ phá bóng sang trái', 'đổi hướng chuyển động', `${P(160, 150, '#e23b3b')}<g transform="translate(180,100)">${ball()}</g><path d="M290 100 h-90" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>${arrowF(180, 100, 120, 40)}`],
      ['d) Thủ môn bắt dính bóng', 'dừng lại', `${goal}${P(260, 150, '#f5a623')}<g transform="translate(250,82)">${ball()}</g><path d="M100 120 q80 -50 140 -36" stroke="#fff" stroke-width="3" stroke-dasharray="6 6" fill="none"/>`],
      ['e) Cầu thủ chạy theo đá nối', 'chuyển động nhanh dần', `${P(120, 150, '#3fa7f0')}<g transform="translate(170,180)">${ball()}</g><path d="M80 186 h70" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>${arrowF(190, 180, 290, 180)}`]];
    const [t, r, b] = sc[k];
    return svg('0 0 320 290', `${bg(320, 290, '#fff')}${field}${b}${T(160, 240, t, 15)}<rect x="16" y="254" width="288" height="28" rx="14" fill="#ffe0ea"/>${T(160, 274, 'Lực làm bóng ' + r, 14, '#c2477e')}`, 'soccer');
  };

  ART.deform = function () {
    const coil = (x, y, len, n) => { let d = `M${x} ${y}`; for (let i = 1; i <= n; i++) d += ` L${x + len * (i - .5) / n} ${y + (i % 2 ? -18 : 18)} L${x + len * i / n} ${y}`; return d; };
    return svg('0 0 640 300', `${bg(640, 300, '#f6f7fb')}
      <rect x="20" y="20" width="290" height="260" rx="14" fill="#fff"/>${T(165, 52, 'Nén lò xo', 20)}
      <rect x="40" y="90" width="12" height="80" fill="#6c727a"/><path d="${coil(52, 130, 200, 10)}" stroke="#7a7f9e" stroke-width="5" fill="none"/><path d="${coil(52, 220, 110, 10)}" stroke="#7a7f9e" stroke-width="5" fill="none"/><rect x="40" y="180" width="12" height="80" fill="#6c727a"/>
      <rect x="162" y="200" width="30" height="40" rx="10" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2"/>${arrowF(250, 220, 200, 220)}${T(110, 274, 'Lò xo ngắn lại', 15, '#c2477e')}
      <rect x="330" y="20" width="290" height="260" rx="14" fill="#fff"/>${T(475, 52, 'Kéo dãn dây cao su', 20)}
      <path d="M380 130 q95 -10 190 0" stroke="#e8a03a" stroke-width="8" fill="none"/><circle cx="380" cy="130" r="8" fill="#6c727a"/><circle cx="570" cy="130" r="8" fill="#6c727a"/>
      <path d="M360 220 q115 -4 230 0" stroke="#e8a03a" stroke-width="5" fill="none"/><circle cx="360" cy="220" r="8" fill="#6c727a"/><rect x="586" y="200" width="30" height="40" rx="10" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2"/>${arrowF(560, 260, 616, 260)}${T(470, 274, 'Dây dài ra', 15, '#c2477e')}
      ${T(165, 100, 'Lúc đầu', 13, '#4a4f86', 'middle', 700)}${T(475, 100, 'Lúc đầu', 13, '#4a4f86', 'middle', 700)}`, 'deform');
  };

  const cartSvg = (x, y, c, mag) => `<g transform="translate(${x},${y})"><rect x="-50" y="-30" width="100" height="34" rx="8" fill="${c}" stroke="#1f2459" stroke-width="2.5"/><circle cx="-30" cy="10" r="10" fill="#2b2d33"/><circle cx="30" cy="10" r="10" fill="#2b2d33"/>
    ${mag ? `<g transform="translate(${mag === 'l' ? -40 : 40},-44)"><path d="M-14 0 v-16 a14 14 0 0 1 28 0 v16 h-9 v-16 a5 5 0 0 0 -10 0 v16z" fill="#e23b3b" stroke="#8a1c1c" stroke-width="2"/><rect x="-14" y="-4" width="9" height="8" fill="#ccc"/><rect x="5" y="-4" width="9" height="8" fill="#ccc"/></g>` : ''}</g>`;
  ART.contactForce = function (o) {
    if (o && o.magnet) {
      return svg('0 0 600 240', `${bg(600, 240, '#f6f7fb')}<path d="M20 200 H580" stroke="#b9bdc8" stroke-width="4"/>
        ${cartSvg(160, 180, '#5bb6f5', 'r')}${cartSvg(400, 180, '#ffd54a', 'l')}${T(160, 225, 'Xe B', 16)}${T(400, 225, 'Xe A', 16)}
        <g class="flow">${[0, 1, 2].map(i => `<path d="M${226 + i * 40} 136 q12 -14 24 0" stroke="#c2477e" stroke-width="3" fill="none"/>`).join('')}</g>
        ${arrowF(450, 120, 540, 120)}${label(300, 40, 'Chưa chạm nhau, xe A đã bị đẩy đi', 360)}
        ${label(300, 90, 'Lực không tiếp xúc', 200)}`, 'cforce');
    }
    return svg('0 0 600 240', `${bg(600, 240, '#f6f7fb')}<path d="M20 200 H580" stroke="#b9bdc8" stroke-width="4"/>
      <rect x="30" y="80" width="20" height="120" fill="#6c727a"/><path d="M50 150 q60 -40 60 0 q0 40 -60 0" fill="none" stroke="#7a7f9e" stroke-width="6"/>
      ${cartSvg(180, 180, '#ffd54a')}${T(180, 225, 'Xe A sát lò xo', 15)}${arrowF(240, 130, 320, 130)}
      ${cartSvg(470, 180, '#ffd54a')}${T(470, 225, 'Xe A ở xa: không chạy', 15)}
      ${label(300, 40, 'Lò xo chạm vào xe mới đẩy được xe', 360)}${label(300, 90, 'Lực tiếp xúc', 150)}`, 'cforce');
  };

  ART.forceOpen = function () {
    return svg('0 0 640 260', `${bg(640, 260, '#eef6ff')}
      <rect x="20" y="20" width="190" height="220" rx="14" fill="#fff"/>${at(80, 170, .7, kid('#3fa7f0'))}<path d="M120 80 q40 50 0 110" stroke="#8a5a2b" stroke-width="6" fill="none"/><path d="M120 80 L104 135 L120 190" stroke="#1f2459" stroke-width="2" fill="none"/><path d="M104 135 h70" stroke="#5b6168" stroke-width="3"/><path d="M174 135 l-10 -6 v12z" fill="#5b6168"/>${label(115, 228, 'Kéo dây cung', 150)}
      <rect x="225" y="20" width="190" height="220" rx="14" fill="#fff"/>${at(280, 170, .7, kid('#e23b3b'))}<g transform="translate(350,190)">${ball(18)}</g>${arrowF(320, 190, 395, 190)}${label(320, 228, 'Đá bóng', 120)}
      <rect x="430" y="20" width="190" height="220" rx="14" fill="#fff"/><g transform="translate(490,110)"><path d="M-24 0 v-30 a24 24 0 0 1 48 0 v30 h-15 v-30 a9 9 0 0 0 -18 0 v30z" fill="#e23b3b" stroke="#8a1c1c" stroke-width="2.5" transform="rotate(90) scale(1.5)"/></g>
      ${[0, 1, 2].map(i => `<rect x="${548 + i * 6}" y="${92 + i * 8}" width="44" height="7" rx="2" fill="#7d838a" transform="rotate(${-10 + i * 10} 577 100)"/>`).join('')}<path d="M520 100 q12 -10 24 0" stroke="#c2477e" stroke-width="2" fill="none"/>${label(525, 228, 'Nam châm hút đinh', 170)}`, 'fopen');
  };

  window.ART_BIO = { frog, amoeba, rabbit, kid, tree };
})();
