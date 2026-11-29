/* Hình minh hoạ chi tiết – Chương III: vật liệu, nguyên liệu, nhiên liệu, lương thực – thực phẩm */
(function () {
  'use strict';
  const ART = window.ART, T = ART.T, label = ART.label; let uid = 0;
  const svg = (vb, body, cls) => `<svg class="art ${cls || ''}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
  const G = (id, stops, x2, y2) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2 == null ? 1 : x2}" y2="${y2 == null ? 0 : y2}">${stops.map((c, k) => `<stop offset="${k / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const bg = (w, h, c) => `<rect width="${w}" height="${h}" rx="18" fill="${c || '#fffaf0'}"/>`;
  const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx / 9}" fill="rgba(0,0,0,.15)"/>`;

  /* ===== Bài 12: các thời đại ===== */
  ART.ages = function () {
    const u = 'ag' + (++uid);
    const panel = (x, title, sub, body, c) => `<g transform="translate(${x},0)"><rect x="8" y="10" width="244" height="330" rx="18" fill="${c}"/>${T(130, 46, title, 22)}${T(130, 72, sub, 15, '#4a4f86', 'middle', 600)}${body}</g>`;
    const stone = `<path d="M70 250 L130 120 L190 250 Q130 236 70 250Z" fill="url(#${u}s)" stroke="#5b5f66" stroke-width="3"/><path d="M100 220 L130 150 L160 220" fill="none" stroke="#d7dbe0" stroke-width="3" opacity=".7"/><rect x="122" y="250" width="16" height="70" rx="4" fill="#8a5a2b"/><path d="M110 250 h40 l-6 16 h-28z" fill="#6b4a2b"/>`;
    const bronze = `<ellipse cx="130" cy="150" rx="90" ry="22" fill="url(#${u}b)" stroke="#6e4f18" stroke-width="3"/><path d="M40 150 Q36 220 60 250 L200 250 Q224 220 220 150" fill="url(#${u}b2)" stroke="#6e4f18" stroke-width="3"/>
      <ellipse cx="130" cy="150" rx="70" ry="16" fill="none" stroke="#7a5a20" stroke-width="2"/><ellipse cx="130" cy="150" rx="46" ry="10" fill="none" stroke="#7a5a20" stroke-width="2"/><circle cx="130" cy="150" r="8" fill="#f3d58b"/>
      ${Array.from({ length: 12 }, (_, k) => { const a = k * 30 * Math.PI / 180; return `<line x1="${130 + Math.cos(a) * 10}" y1="${150 + Math.sin(a) * 2.6}" x2="${130 + Math.cos(a) * 26}" y2="${150 + Math.sin(a) * 6}" stroke="#7a5a20" stroke-width="2"/>`; }).join('')}
      <path d="M60 250 L56 300 H204 L200 250" fill="url(#${u}b2)" stroke="#6e4f18" stroke-width="3"/>${T(130, 322, 'Trống đồng', 15, '#6e4f18')}`;
    const iron = `<path d="M60 290 L190 140 L204 152 L80 304Z" fill="url(#${u}i)" stroke="#3b3f45" stroke-width="3"/><path d="M190 140 L230 110 L214 156Z" fill="#8a9098" stroke="#3b3f45" stroke-width="2"/>
      <rect x="40" y="290" width="60" height="16" rx="5" fill="#6b4a2b" transform="rotate(-48 70 298)"/><path d="M70 200 q60 -40 120 -10" fill="none" stroke="#c7ccd2" stroke-width="3" opacity=".6"/>${T(130, 330, 'Lưỡi cày, dao sắt', 15, '#3b3f45')}`;
    const b = `<defs>${G(u + 's', ['#a7acb3', '#e3e6e8', '#7d838a'])}${G(u + 'b', ['#f3d58b', '#c99a3e', '#8a6420'])}${G(u + 'b2', ['#8a6420', '#c99a3e', '#6e4f18'])}${G(u + 'i', ['#5b6168', '#c0c6cc', '#4a4f55'])}</defs>
      ${bg(780, 350, '#fff')}${panel(0, '1. Đồ đá', 'Mũi tên, rìu bằng đá', stone, '#eef0f3')}${panel(260, '2. Đồ đồng', 'Công cụ, trống bằng đồng', bronze, '#fbf1dc')}${panel(520, '3. Đồ sắt', 'Công cụ bằng sắt, thép', iron, '#e8edf3')}
      <path d="M252 180 l14 0" stroke="#c2477e" stroke-width="5"/><path d="M512 180 l14 0" stroke="#c2477e" stroke-width="5"/>`;
    return svg('0 0 780 350', b, 'ages');
  };

  /* ===== Đồ vật làm từ vật liệu ===== */
  ART.pot = function () { const u = 'pt' + (++uid); return svg('0 0 300 220', `<defs>${G(u, ['#7d838a', '#eef0f3', '#9aa0a6', '#5b6168'])}</defs>${bg(300, 220, '#f6f7fb')}${shadow(150, 200, 110)}
    <path d="M60 90 h180 v80 q0 26 -26 26 h-128 q-26 0 -26 -26z" fill="url(#${u})" stroke="#4a4f55" stroke-width="3"/><ellipse cx="150" cy="90" rx="92" ry="16" fill="#c7ccd2" stroke="#4a4f55" stroke-width="3"/>
    <rect x="20" y="100" width="42" height="16" rx="8" fill="#2b2d33"/><rect x="238" y="100" width="42" height="16" rx="8" fill="#2b2d33"/><ellipse cx="150" cy="70" rx="80" ry="12" fill="#b8bec5" stroke="#4a4f55" stroke-width="3"/><rect x="134" y="48" width="32" height="16" rx="8" fill="#2b2d33"/>
    <path d="M80 110 v60" stroke="#fff" stroke-width="6" opacity=".6" stroke-linecap="round"/>`, 'pot'); };
  ART.wire = function () { return svg('0 0 340 200', `${bg(340, 200, '#f6f7fb')}
    <path d="M20 120 C90 40 170 180 260 100" fill="none" stroke="#e23b3b" stroke-width="30" stroke-linecap="round"/><path d="M20 120 C90 40 170 180 260 100" fill="none" stroke="#ff7b7b" stroke-width="8" stroke-linecap="round" opacity=".5"/>
    <path d="M258 100 L320 70" stroke="#d98a3a" stroke-width="16" stroke-linecap="round"/>${[0, 1, 2, 3, 4].map(k => `<path d="M${262 + k * 11} ${96 - k * 5} l6 14" stroke="#ffcf8a" stroke-width="2"/>`).join('')}
    ${label(110, 180, 'Vỏ nhựa: cách điện', 190)}${label(230, 40, 'Lõi đồng: dẫn điện', 190)}`, 'wire'); };
  ART.kettle = function () { const u = 'kt' + (++uid); return svg('0 0 340 300', `<defs>${G(u, ['#8e949c', '#f2f4f6', '#a7adb4', '#6c727a'])}</defs>${bg(340, 300, '#f6f7fb')}${shadow(150, 270, 110)}
    <rect x="50" y="240" width="200" height="26" rx="10" fill="#2b2d33"/><path d="M70 240 L84 90 Q150 70 216 90 L230 240Z" fill="url(#${u})" stroke="#4a4f55" stroke-width="3"/>
    <path d="M84 90 Q150 50 216 90" fill="#c7ccd2" stroke="#4a4f55" stroke-width="3"/><rect x="136" y="58" width="28" height="12" rx="6" fill="#2b2d33"/>
    <path d="M216 100 q60 10 50 70 q-6 40 -40 50" fill="none" stroke="#2b2d33" stroke-width="20" stroke-linecap="round"/><path d="M80 110 L44 90 L40 104 L76 128Z" fill="url(#${u})" stroke="#4a4f55" stroke-width="2"/>
    <rect x="96" y="120" width="10" height="100" rx="5" fill="#fff" opacity=".5"/><circle cx="246" cy="250" r="6" fill="#e23b3b"/>
    <path d="M250 262 q40 10 70 -20" fill="none" stroke="#2b2d33" stroke-width="7"/>
    ${label(150, 168, 'Thân: kim loại', 150)}${label(270, 50, 'Tay cầm: nhựa', 150)}`, 'kettle'); };
  ART.glassware = function () { const u = 'gl' + (++uid); return svg('0 0 340 260', `<defs>${G(u, ['#d7f0ff', '#ffffff', '#b9e2fb'])}</defs>${bg(340, 260, '#f6f7fb')}${shadow(170, 238, 140)}
    <path d="M60 230 q-30 -60 -10 -110 q12 -26 10 -60 h40 q-2 34 10 60 q20 50 -10 110z" fill="url(#${u})" stroke="#7fb6d8" stroke-width="3" opacity=".9"/><path d="M60 150 q-6 40 6 70" stroke="#fff" stroke-width="5" fill="none"/>
    <path d="M58 60 q-10 -30 10 -40 M100 60 q12 -30 -6 -44" stroke="#4caf50" stroke-width="4" fill="none"/><circle cx="66" cy="20" r="12" fill="#ff7aa8"/><circle cx="94" cy="16" r="12" fill="#ffd54a"/>
    <path d="M160 90 h50 v-30 h-10 v-20 h-30 v20 h-10z M160 90 q-14 20 -14 50 v80 h78 v-80 q0 -30 -14 -50z" fill="url(#${u})" stroke="#7fb6d8" stroke-width="3"/><rect x="158" y="150" width="54" height="70" fill="#7cc4f5" opacity=".4"/>
    <rect x="236" y="60" width="90" height="170" rx="6" fill="url(#${u})" stroke="#9a6a3a" stroke-width="6"/><line x1="281" y1="60" x2="281" y2="230" stroke="#9a6a3a" stroke-width="5"/><line x1="236" y1="145" x2="326" y2="145" stroke="#9a6a3a" stroke-width="5"/>
    <path d="M246 76 l20 -10 M300 76 l20 -10" stroke="#fff" stroke-width="5"/>${label(170, 254, 'Bình hoa, chai lọ, cửa kính', 250)}`, 'glass'); };
  ART.plastic = function () { return svg('0 0 340 260', `${bg(340, 260, '#f6f7fb')}${shadow(110, 236, 80)}
    <path d="M50 40 h120 q10 0 10 10 v70 h-140 v-70 q0 -10 10 -10z" fill="#3fa7f0" stroke="#1f6fa8" stroke-width="3"/><rect x="60" y="56" width="100" height="10" rx="5" fill="#8fd0ff"/><rect x="60" y="78" width="100" height="10" rx="5" fill="#8fd0ff"/>
    <path d="M28 120 h164 l-8 22 h-148z" fill="#2f8fd6" stroke="#1f6fa8" stroke-width="3"/><path d="M44 142 l-14 90 M176 142 l14 90 M70 142 l-6 80 M150 142 l6 80" stroke="#1f6fa8" stroke-width="10" stroke-linecap="round"/>
    <rect x="216" y="90" width="110" height="30" rx="6" fill="#e9ecef" stroke="#8e949c" stroke-width="3"/><rect x="216" y="150" width="110" height="30" rx="6" fill="#f08c00" stroke="#b86b00" stroke-width="3"/><ellipse cx="326" cy="105" rx="6" ry="15" fill="#c7ccd2"/><ellipse cx="326" cy="165" rx="6" ry="15" fill="#ffb74d"/>
    ${label(110, 254, 'Ghế nhựa', 110)}${label(270, 214, 'Ống nhựa', 110)}`, 'plastic'); };
  ART.ceramic = function () { const u = 'cr' + (++uid); return svg('0 0 340 260', `<defs>${G(u, ['#ffffff', '#f3efe6', '#d9d2c2'])}${G(u + 'j', ['#7a3e1d', '#b5622e', '#6a3418'])}</defs>${bg(340, 260, '#f6f7fb')}${shadow(170, 236, 150)}
    <path d="M40 120 q60 40 120 0 q-6 60 -60 60 q-54 0 -60 -60z" fill="url(#${u})" stroke="#8a7f6a" stroke-width="3"/><ellipse cx="100" cy="120" rx="60" ry="12" fill="#fff" stroke="#8a7f6a" stroke-width="3"/>
    <path d="M60 140 q40 14 80 0" stroke="#3b7be3" stroke-width="4" fill="none"/><path d="M70 152 q30 10 60 0" stroke="#3b7be3" stroke-width="3" fill="none"/><ellipse cx="100" cy="186" rx="34" ry="6" fill="#d9d2c2"/>
    <ellipse cx="100" cy="212" rx="80" ry="14" fill="url(#${u})" stroke="#8a7f6a" stroke-width="3"/>
    <path d="M216 70 h80 q0 14 -10 20 q40 40 30 100 q-8 40 -60 40 q-52 0 -60 -40 q-10 -60 30 -100 q-10 -6 -10 -20z" fill="url(#${u}j)" stroke="#4a2410" stroke-width="3"/><path d="M226 150 q30 12 60 0" stroke="#e8c07a" stroke-width="4" fill="none"/><path d="M230 120 v80" stroke="#fff" stroke-width="5" opacity=".35"/>
    ${label(100, 250, 'Bát đĩa sứ', 120)}${label(256, 254, 'Chum, vại gốm', 140)}`, 'ceramic'); };
  ART.tire = function () { return svg('0 0 300 260', `${bg(300, 260, '#f6f7fb')}${shadow(150, 240, 100)}
    <circle cx="150" cy="130" r="104" fill="#2b2d33"/>${Array.from({ length: 24 }, (_, k) => { const a = k * 15 * Math.PI / 180; return `<rect x="146" y="22" width="8" height="18" fill="#1a1b1f" transform="rotate(${k * 15} 150 130)"/>`; }).join('')}
    <circle cx="150" cy="130" r="68" fill="#3a3d44"/><circle cx="150" cy="130" r="54" fill="#c7ccd2" stroke="#6f757c" stroke-width="4"/>${[0, 72, 144, 216, 288].map(a => `<rect x="146" y="80" width="8" height="46" rx="3" fill="#8e949c" transform="rotate(${a} 150 130)"/>`).join('')}<circle cx="150" cy="130" r="12" fill="#6f757c"/>
    <path d="M70 80 a92 92 0 0 1 60 -40" stroke="#5a5e66" stroke-width="6" fill="none"/>${label(150, 252, 'Lốp xe cao su', 150)}`, 'tire'); };
  ART.wood = function () { const u = 'wd' + (++uid); return svg('0 0 340 260', `<defs>${G(u, ['#c58a4a', '#e2ab6a', '#a86f34'], 0, 1)}</defs>${bg(340, 260, '#f6f7fb')}${shadow(170, 238, 140)}
    <rect x="40" y="80" width="260" height="30" rx="6" fill="url(#${u})" stroke="#7a4e22" stroke-width="3"/>${[0, 1, 2].map(k => `<path d="M${60 + k * 80} 88 q20 6 40 0" stroke="#9a6a3a" stroke-width="2" fill="none"/>`).join('')}
    <rect x="56" y="110" width="20" height="120" fill="url(#${u})" stroke="#7a4e22" stroke-width="3"/><rect x="264" y="110" width="20" height="120" fill="url(#${u})" stroke="#7a4e22" stroke-width="3"/><rect x="76" y="120" width="188" height="16" fill="#b67a3e" stroke="#7a4e22" stroke-width="2"/>
    <ellipse cx="300" cy="60" rx="24" ry="24" fill="#e2ab6a" stroke="#7a4e22" stroke-width="3"/>${[8, 15, 20].map(r => `<circle cx="300" cy="60" r="${r}" fill="none" stroke="#9a6a3a" stroke-width="2"/>`).join('')}<rect x="190" y="36" width="110" height="48" fill="url(#${u})" stroke="#7a4e22" stroke-width="3"/><ellipse cx="300" cy="60" rx="24" ry="24" fill="#e2ab6a" stroke="#7a4e22" stroke-width="3"/>${[8, 15, 20].map(r => `<circle cx="300" cy="60" r="${r}" fill="none" stroke="#9a6a3a" stroke-width="2"/>`).join('')}
    ${label(170, 254, 'Bàn gỗ, khúc gỗ', 160)}`, 'wood'); };
  ART.recycle = function () {
    const arr = (a) => `<path d="M0 -110 A110 110 0 0 1 95 -55" fill="none" stroke="#2f9e44" stroke-width="16" transform="rotate(${a})"/><path d="M84 -76 L112 -46 L72 -40Z" fill="#2f9e44" transform="rotate(${a})"/>`;
    return svg('0 0 420 320', `${bg(420, 320, '#f2fbf1')}<g transform="translate(210,170)" class="spin-slow">${arr(0)}${arr(120)}${arr(240)}</g>
      ${label(210, 50, 'Giảm thiểu', 140)}${label(340, 250, 'Tái sử dụng', 150)}${label(80, 250, 'Tái chế', 120)}${T(210, 182, '3R', 40, '#2f9e44')}`, 'recycle');
  };

  /* ===== Bài 13: nguyên liệu ===== */
  ART.karst = function () {
    const u = 'ks' + (++uid);
    return svg('0 0 560 320', `<defs>${G(u, ['#8fd3ff', '#e6f6ff'], 0, 1)}${G(u + 'r', ['#7f8c80', '#b9c4b5', '#6b766c'])}${G(u + 'w', ['#3aa6c9', '#1e7ea1'], 0, 1)}</defs><rect width="560" height="320" rx="18" fill="url(#${u})"/>
      <path d="M40 240 q10 -150 50 -170 q30 10 40 170z M140 240 q20 -110 60 -120 q30 30 30 120z M260 240 q4 -180 50 -190 q50 20 40 190z M380 240 q10 -120 60 -130 q30 40 30 130z M470 240 q14 -80 40 -90 q20 30 20 90z" fill="url(#${u}r)" stroke="#55614f" stroke-width="3"/>
      ${[[80, 100], [190, 150], [300, 80], [430, 140]].map(([x, y]) => `<path d="M${x - 14} ${y} q14 -20 28 0" fill="#4c9a3c"/>`).join('')}
      <rect y="236" width="560" height="84" fill="url(#${u}w)"/>${[0, 1, 2, 3].map(k => `<path d="M${40 + k * 130} ${270 + (k % 2) * 16} q20 -8 40 0" stroke="#bfe8f5" stroke-width="3" fill="none"/>`).join('')}
      <path d="M380 276 h70 l-12 18 h-46z" fill="#9a5a2a"/><path d="M415 276 v-40 l26 34z" fill="#fff4e0" stroke="#9a5a2a" stroke-width="2"/>${label(150, 300, 'Núi đá vôi', 130)}`, 'karst');
  };
  ART.ores = function () {
    const rock = (x, y, c1, c2, name, dots) => `<g transform="translate(${x},${y})"><path d="M0 40 l20 -34 l40 -6 l34 20 l6 40 l-30 30 l-50 -4z" fill="${c1}" stroke="#3b3f45" stroke-width="3"/><path d="M20 6 l14 30 l46 -16" fill="none" stroke="${c2}" stroke-width="3"/>${dots ? Array.from({ length: 6 }, (_, k) => `<circle cx="${20 + (k * 13) % 60}" cy="${30 + (k * 17) % 40}" r="4" fill="${dots}"/>`).join('') : ''}${label(50, 118, name, 140)}</g>`;
    return svg('0 0 600 300', `${bg(600, 300, '#f7f5ef')}${rock(20, 40, '#8b3a2b', '#c25b45', 'Quặng sắt', '#5a1e14')}${rock(170, 40, '#c97a4a', '#e8a070', 'Quặng bô-xít', '#f3c9a0')}${rock(320, 40, '#6b6f7a', '#9aa0aa', 'Quặng đồng', '#2fb08a')}${rock(470, 40, '#e9e4d8', '#ffffff', 'Đá vôi', '#cfc8b6')}
      ${T(300, 270, 'Quặng: đất đá chứa khoáng chất có ích, dùng để lấy kim loại', 17, '#4a4f86', 'middle', 700)}`, 'ores');
  };
  ART.cementFlow = function () {
    const box = (x, emo, t1, c) => `<g transform="translate(${x},70)"><rect width="130" height="130" rx="20" fill="${c}" stroke="#1f2459" stroke-width="2"/>${T(65, 80, emo, 54)}${T(65, 160, t1, 17)}</g>`;
    const ar = x => `<path d="M${x} 135 h28" stroke="#c2477e" stroke-width="5"/><path d="M${x + 28} 135 l-10 -8 v16z" fill="#c2477e"/>`;
    return svg('0 0 640 230', `${bg(640, 230, '#fff')}${box(10, '🪨', 'Đá vôi', '#eceae3')}${ar(146)}${box(180, '🔥', 'Lò nung', '#ffe3cc')}${ar(316)}${box(350, '🧱', 'Xi măng', '#e3e6ea')}${ar(486)}${box(500, '🏗️', 'Bê tông, nhà', '#e7f0ff')}
      ${T(320, 40, 'Nguyên liệu → chế biến → vật liệu → công trình', 20)}`, 'flow');
  };
  ART.vinegarRock = function () {
    return svg('0 0 400 280', `${bg(400, 280, '#f6fbff')}<path d="M110 80 v160 q0 20 20 20 h140 q20 0 20 -20 v-160" fill="#e6f4ff" stroke="#7fb6d8" stroke-width="4"/><rect x="114" y="150" width="172" height="106" rx="10" fill="#fff6d6" opacity=".9"/>
      <path d="M150 230 l20 -30 l40 -8 l30 22 l-10 26z" fill="#e9e4d8" stroke="#8a8270" stroke-width="3"/>${Array.from({ length: 10 }, (_, k) => `<circle class="bub" style="animation-delay:${(k % 5) * .2}s" cx="${160 + (k * 13) % 80}" cy="${200 - (k % 4) * 12}" r="${3 + k % 3}" fill="#fff" stroke="#9fd0ef"/>`).join('')}
      <path d="M300 40 l-60 60" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><path d="M236 104 q-6 20 6 26" stroke="#d4e6f1" stroke-width="5" fill="none"/>
      ${label(200, 30, 'Nhỏ giấm lên đá vôi: sủi bọt khí', 300)}`, 'vinegar');
  };

  /* ===== Bài 14: nhiên liệu ===== */
  ART.fuels3 = function () {
    const u = 'fu' + (++uid);
    const coal = `<g transform="translate(30,60)">${[[0, 70], [40, 50], [80, 74], [30, 100], [70, 104]].map(([x, y], k) => `<path d="M${x} ${y} l18 -24 l32 4 l12 26 l-20 22 l-30 -2z" fill="${['#2b2d33', '#3a3d44', '#1d1e22'][k % 3]}" stroke="#000" stroke-width="2"/><path d="M${x + 18} ${y - 22} l8 18" stroke="#6f757c" stroke-width="2"/>`).join('')}${label(70, 190, 'Than đá: thể rắn', 170)}</g>`;
    const can = `<g transform="translate(240,40)"><path d="M10 40 h90 q10 0 10 10 v130 q0 10 -10 10 h-90 q-10 0 -10 -10 v-130 q0 -10 10 -10z" fill="#e23b3b" stroke="#8a1c1c" stroke-width="3"/><rect x="20" y="14" width="40" height="26" rx="6" fill="#d0312d" stroke="#8a1c1c" stroke-width="3"/><path d="M70 22 l20 -14 l10 10 l-20 14z" fill="#ffd54a" stroke="#8a1c1c" stroke-width="2"/>
      <rect x="22" y="80" width="66" height="60" rx="6" fill="#fff"/>${T(55, 118, 'XĂNG', 18, '#e23b3b')}<path d="M90 100 q16 30 0 60" stroke="#ffd54a" stroke-width="6" fill="none"/>${label(55, 210, 'Xăng dầu: thể lỏng', 180)}</g>`;
    const gas = `<g transform="translate(430,30)"><path d="M20 60 q0 -30 50 -30 q50 0 50 30 v120 q0 20 -20 20 h-60 q-20 0 -20 -20z" fill="url(#${u})" stroke="#1f4fa0" stroke-width="3"/><rect x="50" y="6" width="40" height="26" rx="6" fill="#c7ccd2" stroke="#6f757c" stroke-width="3"/><rect x="60" y="0" width="20" height="10" rx="3" fill="#e23b3b"/>
      <rect x="40" y="100" width="60" height="40" rx="6" fill="#fff"/>${T(70, 127, 'GAS', 18, '#1f4fa0')}${label(70, 220, 'Khí gas: thể khí', 160)}</g>`;
    return svg('0 0 600 270', `<defs>${G(u, ['#2f6fd6', '#6ea8ff', '#1f4fa0'])}</defs>${bg(600, 270, '#fffaf0')}${coal}${can}${gas}`, 'fuels3');
  };
  ART.fossil = function () {
    const layers = [['#9fd38a', 'Mặt đất ngày nay'], ['#c8a46a', 'Đất đá'], ['#a77c48', 'Đất đá'], ['#6b5236', 'Xác sinh vật bị vùi lấp'], ['#2b2d33', 'Than đá, dầu mỏ, khí tự nhiên']];
    let b = bg(560, 330, '#e6f6ff');
    layers.forEach((l, k) => { const y = 60 + k * 52; b += `<path d="M0 ${y} q140 -12 280 0 t280 0 V${y + 52} H0Z" fill="${l[0]}"/>` + T(290, y + 32, l[1], 17, k > 2 ? '#fff' : '#1f2459', 'start'); });
    b += `<path d="M60 220 q20 -10 40 0 q-10 8 -20 6 q-10 -2 -20 -6z" fill="#e9dcc8"/><path d="M140 226 l30 -6 l6 8 l-30 4z" fill="#e9dcc8"/><path d="M210 214 q10 -14 22 0" stroke="#e9dcc8" stroke-width="4" fill="none"/>
      <rect x="230" y="20" width="12" height="210" fill="#6f757c"/><path d="M220 20 h32 l-6 -14 h-20z" fill="#e23b3b"/>${T(130, 40, '⏳ hàng triệu năm', 20)}`;
    return svg('0 0 560 330', b, 'fossil');
  };
  ART.gasStove = function (o) {
    const leak = (o || {}).leak;
    return svg('0 0 460 300', `${bg(460, 300, '#fff')}<rect x="30" y="150" width="260" height="40" rx="8" fill="#2b2d33"/><rect x="30" y="190" width="260" height="90" fill="#e9ecef" stroke="#8e949c" stroke-width="3"/>
      ${[100, 220].map(x => `<ellipse cx="${x}" cy="150" rx="44" ry="10" fill="#4a4d55"/>${leak ? '' : [0, 1, 2, 3, 4, 5].map(k => `<path d="M${x - 30 + k * 12} 146 q-6 -16 0 -26 q6 10 0 26" fill="#3b7be3" opacity=".9"/>`).join('')}`).join('')}
      <circle cx="100" cy="172" r="10" fill="#c7ccd2"/><circle cx="220" cy="172" r="10" fill="#c7ccd2"/>
      <path d="M290 230 q50 0 60 20" stroke="#e86f6f" stroke-width="8" fill="none"/><path d="M340 120 q0 -20 40 -20 q40 0 40 20 v140 q0 16 -16 16 h-48 q-16 0 -16 -16z" fill="#2f6fd6" stroke="#1f4fa0" stroke-width="3"/>
      <rect x="364" y="80" width="32" height="22" rx="5" fill="#c7ccd2"/><rect x="350" y="72" width="60" height="10" rx="5" fill="${leak ? '#e23b3b' : '#6aaa64'}"/>
      ${leak ? `${[0, 1, 2].map(k => `<path class="steam" style="animation-delay:${k * .4}s" d="M${390 + k * 14} 70 q-10 -16 0 -32 q10 -16 0 -32" stroke="#a6d36a" stroke-width="5" fill="none"/>`).join('')}${label(230, 60, 'Ngửi thấy mùi gas: khoá van, mở cửa!', 360)}` : label(230, 60, 'Nấu xong nhớ khoá van gas', 260)}`, 'stove');
  };

  /* ===== Bài 15: lương thực – thực phẩm ===== */
  ART.grains = function () {
    const rice = `<g transform="translate(20,40)"><path d="M0 70 q70 70 140 0z" fill="#e8eef5" stroke="#8a97a6" stroke-width="3"/><path d="M6 70 q64 -40 128 0" fill="#fff" stroke="#d9dee5" stroke-width="2"/>${Array.from({ length: 14 }, (_, k) => `<ellipse cx="${20 + (k * 17) % 100}" cy="${52 + (k % 3) * 6}" rx="6" ry="3" fill="#fbfbf3" stroke="#e2e2d0"/>`).join('')}<path d="M100 20 l40 -20 M108 26 l40 -20" stroke="#8a5a2b" stroke-width="4"/>${label(70, 150, 'Gạo', 70)}</g>`;
    const corn = `<g transform="translate(190,20)"><path d="M40 160 q-30 -80 10 -140 q40 60 10 140z" fill="#7cb342"/><ellipse cx="50" cy="90" rx="22" ry="60" fill="#ffd54a" stroke="#c99a00" stroke-width="2"/>${Array.from({ length: 24 }, (_, k) => `<circle cx="${40 + (k % 3) * 10}" cy="${40 + Math.floor(k / 3) * 13}" r="4.5" fill="#ffc107" stroke="#e0a800"/>`).join('')}<path d="M60 160 q30 -60 -6 -130" fill="#8bc34a" opacity=".9"/>${label(50, 170, 'Ngô', 70)}</g>`;
    const potato = `<g transform="translate(300,60)"><ellipse cx="50" cy="50" rx="50" ry="36" fill="#c58a4a" stroke="#8a5a2b" stroke-width="3"/>${[[30, 40], [60, 30], [70, 60], [40, 64]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#8a5a2b"/>`).join('')}<path d="M90 70 q40 10 60 -10 q10 -20 0 -30 q-20 -10 -50 10" fill="#9b4a8a" stroke="#6b2a5a" stroke-width="3"/>${label(70, 130, 'Khoai', 80)}</g>`;
    const cassava = `<g transform="translate(470,50)"><path d="M10 20 q40 -10 60 40 q20 60 -10 80 q-30 -30 -50 -120z" fill="#8a5a2b" stroke="#5a3a1a" stroke-width="3"/><path d="M14 26 q40 10 50 60" stroke="#f3e3c3" stroke-width="3" fill="none"/>${label(40, 140, 'Sắn', 70)}</g>`;
    return svg('0 0 580 220', `${bg(580, 220, '#fffaf0')}${rice}${corn}${potato}${cassava}`, 'grains');
  };
  ART.foodPlate = function () {
    const sec = (a0, a1, c) => { const R = 120, r = (a) => [210 + Math.cos(a) * R, 170 + Math.sin(a) * R]; const [x0, y0] = r(a0), [x1, y1] = r(a1); return `<path d="M210 170 L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${c}" stroke="#fff" stroke-width="4"/>`; };
    const P = Math.PI;
    return svg('0 0 720 340', `${bg(720, 340, '#fffaf0')}<circle cx="210" cy="170" r="136" fill="#fff" stroke="#d9dee5" stroke-width="6"/>
      ${sec(-P / 2, P / 6, '#ffe08a')}${sec(P / 6, 2 * P / 3, '#f7a8a8')}${sec(2 * P / 3, 7 * P / 6, '#a8e0a0')}${sec(7 * P / 6, 3 * P / 2, '#ffd0a0')}
      ${T(270, 120, '🍚🍞', 32)}${T(250, 240, '🍖🐟🥚', 30)}${T(130, 220, '🥦🥕🍊', 30)}${T(160, 100, '🥜🧈', 30)}
      ${[['#ffe08a', 'Carbohydrate (chất bột, đường)'], ['#f7a8a8', 'Protein (chất đạm)'], ['#a8e0a0', 'Vitamin, chất khoáng'], ['#ffd0a0', 'Lipid (chất béo)']].map((r, k) => `<rect x="380" y="${70 + k * 50}" width="30" height="30" rx="8" fill="${r[0]}"/>${T(420, 92 + k * 50, r[1], 17, '#1f2459', 'start', 700)}`).join('')}`, 'plate');
  };
  ART.preserve = function () {
    return svg('0 0 640 280', `${bg(640, 280, '#f6fbff')}
      <g transform="translate(20,30)"><rect width="140" height="200" rx="14" fill="#e9f3fb" stroke="#7fa7c4" stroke-width="4"/><line x1="0" y1="70" x2="140" y2="70" stroke="#7fa7c4" stroke-width="4"/><rect x="118" y="20" width="8" height="34" rx="4" fill="#7fa7c4"/><rect x="118" y="90" width="8" height="50" rx="4" fill="#7fa7c4"/>${T(70, 50, '❄️', 30)}${T(70, 140, '🥬🥚', 30)}${label(70, 230, 'Làm lạnh', 110)}</g>
      <g transform="translate(180,30)"><rect y="60" width="140" height="10" fill="#8a5a2b"/>${[0, 1, 2, 3].map(k => `<ellipse cx="${20 + k * 34}" cy="${90}" rx="14" ry="22" fill="#d94f3a" stroke="#8a2a1a"/>`).join('')}<circle cx="110" cy="20" r="18" fill="#ffd54a"/>${label(70, 230, 'Phơi, sấy khô', 140)}</g>
      <g transform="translate(340,40)"><path d="M20 30 h100 v150 q0 14 -14 14 h-72 q-14 0 -14 -14z" fill="#e6f4ff" stroke="#7fb6d8" stroke-width="4"/><rect x="14" y="10" width="112" height="22" rx="6" fill="#e23b3b"/>${[0, 1, 2, 3, 4].map(k => `<ellipse cx="${46 + (k % 3) * 24}" cy="${110 + Math.floor(k / 3) * 34}" rx="12" ry="20" fill="#7cb342"/>`).join('')}<rect x="24" y="60" width="92" height="120" fill="#fff6c8" opacity=".5"/>${label(70, 220, 'Ngâm muối, giấm', 160)}</g>
      <g transform="translate(500,40)"><rect x="10" y="40" width="110" height="140" rx="10" fill="#ffd0a0" stroke="#c9884a" stroke-width="4"/><rect x="30" y="60" width="70" height="44" rx="6" fill="#fff"/>${T(65, 88, 'HSD', 16, '#e23b3b')}${T(65, 150, '🥫', 36)}${label(65, 220, 'Xem hạn sử dụng', 160)}</g>`, 'preserve');
  };
})();
