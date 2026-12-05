/* Hình minh hoạ chi tiết – Lực trong đời sống (Bài 41–45) */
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
  const Z = window.ART_ZOO;
  const K = (c) => B.kid(c || '#3fa7f0');
  const fArrow = (x1, y1, x2, y2, c, w) => { const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - Math.cos(a) * 16, hy = y2 - Math.sin(a) * 16; return `<circle cx="${x1}" cy="${y1}" r="5" fill="${c || '#e74c3c'}"/><path d="M${x1} ${y1} L${hx.toFixed(1)} ${hy.toFixed(1)}" stroke="${c || '#e74c3c'}" stroke-width="${w || 5}"/><path d="M${x2} ${y2} L${(hx + Math.sin(a) * 10).toFixed(1)} ${(hy - Math.cos(a) * 10).toFixed(1)} L${(hx - Math.sin(a) * 10).toFixed(1)} ${(hy + Math.cos(a) * 10).toFixed(1)}z" fill="${c || '#e74c3c'}"/>`; };
  const spring = (x, y1, y2, w, n, col) => { n = n || 12; const step = (y2 - y1) / n; let d = `M${x} ${y1}`; for (let i = 0; i < n; i++) d += ` L${x + (i % 2 ? -w : w)} ${(y1 + step * (i + .5)).toFixed(1)}`; d += ` L${x} ${y2}`; return `<path d="${d}" fill="none" stroke="${col || '#6c727a'}" stroke-width="3"/>`; };
  const meter = (x, y, val, max, lab0) => { const L = 160, pos = Math.min(1, val / max) * (L - 30); return `<g transform="translate(${x},${y})"><rect x="-18" y="0" width="36" height="${L + 20}" rx="8" fill="#e9eef5" stroke="#5b8fb0" stroke-width="3"/><circle cx="0" cy="-8" r="8" fill="none" stroke="#6c727a" stroke-width="3"/>${Array.from({ length: max + 1 }, (_, k) => `<path d="M-14 ${14 + k * (L - 30) / max} h10" stroke="#1f2459" stroke-width="2"/>${T(10, 18 + k * (L - 30) / max, k, 11, '#1f2459')}`).join('')}${spring(0, 8, 14 + pos, 6, 10)}<rect x="-12" y="${12 + pos}" width="24" height="6" fill="#e74c3c"/><path d="M0 ${18 + pos} V${L + 30}" stroke="#6c727a" stroke-width="3"/><path d="M0 ${L + 30} q-8 0 -8 8 q0 8 8 8" fill="none" stroke="#6c727a" stroke-width="3"/>${lab0 ? T(0, -22, lab0, 13) : ''}</g>`; };
  window.ART_FORCE = { fArrow, spring, meter };

  /* ===== Bài 41: Biểu diễn lực ===== */
  ART.forcesEveryday = function () {
    const car = `<rect x="-50" y="-30" width="80" height="34" rx="8" fill="#e8743b"/><circle cx="-30" cy="6" r="10" fill="#333"/><circle cx="16" cy="6" r="10" fill="#333"/>`;
    const it = [['a) Đẩy ô tô chết máy: lực lớn', `${at(-10, 0, 1, car)}${at(54, 10, .55, K('#5cb85c'))}${fArrow(40, -14, 6, -14)}`], ['b) Đẩy cánh cổng sắt', `<rect x="-40" y="-50" width="60" height="80" fill="none" stroke="#6c727a" stroke-width="4"/>${[-30, -18, -6, 6].map(x => `<path d="M${x} -50 v80" stroke="#6c727a" stroke-width="3"/>`).join('')}${at(48, 10, .55, K())}${fArrow(36, -12, 14, -12)}`],
      ['c) Ấn nút công tắc: lực nhỏ', `<rect x="-30" y="-40" width="60" height="70" rx="8" fill="#fff" stroke="#9aa0a6" stroke-width="3"/><rect x="-12" y="-20" width="24" height="30" rx="4" fill="#dfe2f5"/>${fArrow(0, -70, 0, -24, '#2f7fd6', 4)}`], ['d) Mẹ kéo vali', `<rect x="-50" y="-30" width="44" height="56" rx="8" fill="#9b59b6"/><path d="M-28 -30 L20 -60" stroke="#6c727a" stroke-width="4"/>${at(40, 6, .55, K('#e74c7c'))}${fArrow(16, -58, 44, -74)}`]];
    return svg('0 0 720 250', `${bg(720, 250, '#fff8f0')}${grid(it, 4, 180, 250)}`, 'fevery');
  };
  ART.tugOfWar = function () {
    const team = (x, c, d) => [0, 1, 2].map(k => at(x + d * k * 50, 170, .75, K(c))).join('');
    return svg('0 0 720 260', `${bg(720, 260, '#f1fbe9')}<rect y="210" width="720" height="50" fill="#a8d98a"/><path d="M60 140 H660" stroke="#a8743e" stroke-width="7"/><rect x="354" y="128" width="12" height="26" fill="#e74c3c"/><path d="M360 220 V100" stroke="#fff" stroke-width="4" stroke-dasharray="8 6"/>
      ${team(240, '#f5c518', -1)}${team(480, '#3fa7f0', 1)}${fArrow(330, 72, 200, 72, '#c9a000', 6)}${fArrow(390, 72, 520, 72, '#1f6fa8', 6)}${lab(180, 40, 'Đội vàng kéo sang trái', 15)}${lab(540, 40, 'Đội xanh kéo sang phải', 15)}${T(360, 245, 'Cùng phương ngang, ngược chiều', 16, '#1f2459')}`, 'tug');
  };
  ART.forceMeter = function () {
    return svg('0 0 680 300', `${bg(680, 300, '#f6f9ff')}${meter(150, 50, 2, 5)}${at(150, 270, 1, '<rect x="-24" y="-16" width="48" height="30" rx="6" fill="#3fa7f0"/>')}${tag(170, 60, 420, 50, 'Móc treo', 14)}${tag(170, 110, 420, 100, 'Lò xo', 14)}${tag(166, 140, 420, 150, 'Kim chỉ thị', 14)}${tag(140, 160, 420, 200, 'Bảng chia độ (N)', 14)}${tag(150, 236, 420, 250, 'Móc treo vật', 14)}
      ${T(560, 40, 'Cách dùng lực kế', 15, '#c2477e')}${['1. Ước lượng độ lớn lực', '2. Chọn lực kế phù hợp', '3. Chỉnh kim về số 0', '4. Móc vật, kéo theo', '    phương của lực', '5. Đọc và ghi kết quả'].map((s, k) => T(500, 70 + k * 24, s, 13, '#1f2459', 'start', 700)).join('')}`, 'fmeter');
  };
  ART.arrowDemo = function () {
    const ruler = Array.from({ length: 4 }, (_, k) => `<path d="M${120 + k * 60} 200 v10" stroke="#1f2459" stroke-width="2"/>${T(120 + k * 60, 228, k * 10 + ' N', 12)}`).join('');
    return svg('0 0 680 260', `${bg(680, 260, '#fffaf0')}<rect x="60" y="80" width="110" height="70" rx="12" fill="#f48aa0"/><circle cx="80" cy="160" r="14" fill="#333"/><circle cx="150" cy="160" r="14" fill="#333"/>${fArrow(170, 110, 350, 110, '#e74c3c', 6)}
      <path d="M120 205 H300" stroke="#1f2459" stroke-width="2"/>${ruler}${T(210, 248, 'Tỉ xích: 1 cm ứng với 10 N', 13)}${tag(172, 112, 520, 60, 'Gốc: điểm đặt trên xe', 14)}${tag(260, 108, 520, 120, 'Phương ngang, chiều trái → phải', 14)}${tag(340, 112, 520, 180, 'Dài 3 cm ↔ 30 N', 14, '#c2477e')}`, 'arrowdemo');
  };

  /* ===== Bài 42: Biến dạng của lò xo ===== */
  ART.springObjects = function () {
    const it = [['a) Kẹp quần áo', `<path d="M-50 0 L40 -16 M-50 6 L40 22" stroke="#d98a4a" stroke-width="12" stroke-linecap="round"/><circle cx="-10" cy="4" r="12" fill="none" stroke="#6c727a" stroke-width="4"/>`], ['b) Giảm xóc xe máy', `<rect x="-8" y="-60" width="16" height="30" fill="#6c727a"/>${spring(0, -30, 40, 16, 10, '#c0392b')}<rect x="-8" y="40" width="16" height="24" fill="#6c727a"/>`], ['c) Bạt nhún', `<ellipse cx="0" cy="10" rx="70" ry="14" fill="#2f7fd6"/>${[-60, -30, 0, 30, 60].map(x => spring(x, 24, 60, 4, 6)).join('')}${at(0, -10, .45, K('#f5c518'))}`]];
    return svg('0 0 720 250', `${bg(720, 250, '#f6f9ff')}${grid(it, 3, 240, 250)}`, 'springobj');
  };
  ART.springSetup = function () {
    const one = (x, n) => { const L = 90 + n * 30; return `<path d="M${x - 40} 40 H${x + 40}" stroke="#6c727a" stroke-width="6"/>${spring(x, 40, 40 + L, 12, 12)}${Array.from({ length: n }, (_, k) => `<rect x="${x - 16}" y="${44 + L + k * 22}" width="32" height="20" rx="4" fill="#9aa0a6" stroke="#4a4f55"/>`).join('')}${T(x, 300, n ? n + ' quả nặng' : 'Chưa treo', 14)}`; };
    return svg('0 0 680 320', `${bg(680, 320, '#fffaf0')}<rect x="30" y="30" width="8" height="270" fill="#8a5a2b"/><rect x="30" y="30" width="620" height="10" fill="#8a5a2b"/>${[0, 1, 2, 3].map((n, k) => one(130 + k * 140, n)).join('')}
      <path d="M70 130 H600" stroke="#c2477e" stroke-width="2" stroke-dasharray="6 5"/>${T(80, 124, 'l₀', 16, '#c2477e', 'start')}${T(560, 26, 'Δl = l − l₀', 16, '#c2477e')}`, 'springsetup');
  };
  ART.elasticForce = function () {
    return svg('0 0 680 220', `${bg(680, 220, '#f6f9ff')}<rect x="60" y="80" width="20" height="60" fill="#6c727a"/><path d="M80 110 ${Array.from({ length: 16 }, (_, i) => `L${80 + (i + .5) * 20} ${i % 2 ? 96 : 124}`).join(' ')} L420 110" fill="none" stroke="#6c727a" stroke-width="3"/>
      <circle cx="440" cy="110" r="22" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2"/>${fArrow(460, 80, 580, 80, '#e74c3c')}${fArrow(420, 150, 300, 150, '#2f7fd6')}${lab(560, 50, 'Lực kéo của tay', 14, '#c0392b')}${lab(330, 190, 'Lực đàn hồi của lò xo', 14, '#1f6fa8')}`, 'elastic');
  };

  /* ===== Bài 43: Trọng lượng, lực hấp dẫn ===== */
  ART.appleNewton = function () {
    return svg('0 0 680 300', `${bg(680, 300, '#eef8ff')}<rect y="240" width="680" height="60" fill="#a8d98a"/><rect x="150" y="80" width="30" height="170" fill="#8a5a2b"/><circle cx="165" cy="70" r="90" fill="#3d8b2f"/>${[[120, 50], [200, 90], [150, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#e74c3c"/>`).join('')}
      ${at(300, 220, 1, K('#7a5fc9'))}<g class="float"><circle cx="290" cy="120" r="11" fill="#e74c3c"/></g>${fArrow(290, 135, 290, 190, '#c2477e')}${lab(500, 90, 'Lực hút của Trái Đất:', 15)}${lab(500, 125, 'phương thẳng đứng,', 15)}${lab(500, 160, 'chiều từ trên xuống', 15)}`, 'apple');
  };
  ART.gravityTable = function () {
    const P = [['Trái Đất', '#3fa7f0', '9,8 N', 50], ['Mặt Trăng', '#c7ccd2', '1,7 N', 34], ['Hoả tinh', '#e8743b', '3,6 N', 40]];
    return svg('0 0 720 260', `${bg(720, 260, '#1f2459')}${P.map(([n, c, w, r], k) => { const x = 120 + k * 240; return `<circle cx="${x}" cy="110" r="${r}" fill="${c}"/>${k === 0 ? `<path d="M${x - 30} 90 q20 -10 30 10 q10 20 -10 30" fill="#5cb85c"/>` : ''}${T(x, 190, n, 16, '#fff')}${T(x, 222, '1 kg nặng ' + w, 16, '#ffd84a')}`; }).join('')}${T(360, 36, 'Cùng một vật 1 kg, ở mỗi nơi "nặng" khác nhau', 16, '#fff')}`, 'gravtab');
  };
  ART.astronaut = function () {
    const suit = `<rect x="-26" y="-40" width="52" height="66" rx="18" fill="#f2f4fa" stroke="#9aa0a6" stroke-width="3"/><circle cx="0" cy="-60" r="24" fill="#f2f4fa" stroke="#9aa0a6" stroke-width="3"/><rect x="-16" y="-70" width="32" height="18" rx="8" fill="#3b5f8f"/><rect x="-24" y="26" width="18" height="30" rx="6" fill="#f2f4fa" stroke="#9aa0a6" stroke-width="3"/><rect x="6" y="26" width="18" height="30" rx="6" fill="#f2f4fa" stroke="#9aa0a6" stroke-width="3"/>`;
    return svg('0 0 680 280', `${bg(680, 280, '#11163a')}${Array.from({ length: 30 }, (_, k) => `<circle cx="${(k * 97) % 680}" cy="${(k * 53) % 160}" r="1.6" fill="#fff"/>`).join('')}<path d="M0 230 Q340 200 680 230 V280 H0z" fill="#c7ccd2"/>${[[120, 250], [420, 240], [560, 255]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="7" fill="#9aa0a6"/>`).join('')}
      <g class="float">${at(300, 150, 1, suit)}</g><circle cx="560" cy="70" r="36" fill="#3fa7f0"/><path d="M540 60 q14 -10 24 4 q8 16 -8 24" fill="#5cb85c"/>${T(560, 128, 'Trái Đất', 13, '#fff')}${lab(470, 190, 'Trên Mặt Trăng, nhẹ hơn khoảng 6 lần', 14)}`, 'astro');
  };

  /* ===== Bài 44: Lực ma sát ===== */
  ART.frictionRough = function () {
    const rough = (y, c, s) => `<path d="M60 ${y} ${Array.from({ length: 30 }, (_, k) => `L${60 + k * 19} ${y + s * (k % 2 ? 10 : (k % 3) * 5)}`).join(' ')} L630 ${y}" fill="${c}" stroke="#5a3a0a" stroke-width="2"/>`;
    return svg('0 0 680 280', `${bg(680, 280, '#fffaf0')}<rect x="60" y="40" width="570" height="96" fill="#d9a066"/>${rough(136, '#d9a066', 1)}<rect x="60" y="150" width="570" height="96" fill="#b98a5a"/>${rough(150, '#b98a5a', -1)}
      ${lab(340, 90, 'Miếng gỗ (phóng to)', 15)}${lab(340, 210, 'Mặt bàn (phóng to)', 15)}${lab(340, 268, 'Hai bề mặt gồ ghề "móc" vào nhau → lực ma sát', 14, '#c2477e')}`, 'rough');
  };
  ART.frictionTypes = function () {
    const box = (x, c) => `<rect x="${x}" y="110" width="110" height="70" rx="6" fill="${c}" stroke="#8a5a2b" stroke-width="3"/>`;
    return svg('0 0 720 260', `${bg(720, 260, '#f6f9ff')}<rect x="20" y="180" width="320" height="16" fill="#8a5a2b"/><rect x="380" y="180" width="320" height="16" fill="#8a5a2b"/>${box(110, '#e8c07a')}${at(80, 170, .65, K('#5cb85c'))}${fArrow(96, 140, 110, 140)}${fArrow(150, 182, 112, 182, '#2f7fd6', 4)}${lab(180, 50, 'a) Ma sát nghỉ: đẩy mà vật đứng yên', 14)}
      <g>${box(520, '#e8c07a')}<path d="M500 130 h-30 M500 150 h-40 M500 170 h-24" stroke="#9aa0b8" stroke-width="3"/></g>${fArrow(630, 145, 690, 145)}${fArrow(600, 182, 556, 182, '#2f7fd6', 4)}${lab(540, 50, 'b) Ma sát trượt: vật trượt trên mặt sàn', 14)}${lab(360, 232, 'Mũi tên xanh: lực ma sát ở mặt tiếp xúc', 14, '#1f6fa8')}`, 'ftypes');
  };
  ART.frictionCases = function () {
    const bike = '<circle cx="-30" cy="10" r="22" fill="none" stroke="#333" stroke-width="5"/><circle cx="34" cy="10" r="22" fill="none" stroke="#333" stroke-width="5"/><path d="M-30 10 L0 -20 L34 10 M0 -20 L24 -24" stroke="#e74c3c" stroke-width="4" fill="none"/>';
    const car = '<rect x="-56" y="-26" width="112" height="36" rx="10" fill="#3fa7f0"/><circle cx="-30" cy="14" r="14" fill="#333"/><circle cx="30" cy="14" r="14" fill="#333"/><ellipse cx="0" cy="30" rx="70" ry="10" fill="#8a5a2b" opacity=".7"/>';
    const it = [['Phanh xe: ma sát cản trở', bike], ['Đi bộ: ma sát giúp tiến lên', `${at(0, 10, .7, K())}${fArrow(-10, 56, 30, 56, '#2f7fd6', 4)}`], ['Xe sa lầy: bánh quay tại chỗ', car], ['Lốp có rãnh: tăng ma sát', '<circle r="48" fill="#333"/><circle r="22" fill="#9aa0a6"/>' + Array.from({ length: 12 }, (_, k) => `<rect x="-4" y="-50" width="8" height="12" fill="#6c727a" transform="rotate(${k * 30})"/>`).join('')]];
    return svg('0 0 720 240', `${bg(720, 240, '#fffaf0')}${grid(it, 4, 180, 240)}`, 'fcases');
  };
  ART.roadSafety = function () {
    return svg('0 0 680 260', `${bg(680, 260, '#eef3f8')}<rect y="150" width="680" height="80" fill="#4a4f55"/><path d="M0 190 H680" stroke="#fff" stroke-width="4" stroke-dasharray="30 20"/><rect x="420" y="150" width="200" height="80" fill="#6fb3e0" opacity=".45"/>
      ${at(120, 170, 1, '<rect x="-56" y="-30" width="112" height="36" rx="10" fill="#e74c3c"/><circle cx="-30" cy="10" r="14" fill="#333"/><circle cx="30" cy="10" r="14" fill="#333"/>')}<path d="M180 210 H420" stroke="#c2477e" stroke-width="3" stroke-dasharray="8 6"/>${T(300, 140, 'Đường ướt: ma sát giảm, phanh xa hơn', 15, '#c2477e')}
      <rect x="560" y="40" width="80" height="80" rx="10" fill="#fff" stroke="#e8a000" stroke-width="6" transform="rotate(45 600 80)"/>${T(600, 88, 'TRƠN', 14, '#c0392b')}${lab(330, 60, 'Giữ khoảng cách, giảm tốc khi trời mưa', 15)}`, 'road');
  };

  /* ===== Bài 45: Lực cản của nước ===== */
  ART.subVsPlane = function () {
    const plane = '<path d="M-60 0 q60 -16 110 -4 q14 4 0 8 q-50 12 -110 -4z" fill="#f2f4fa" stroke="#6c727a" stroke-width="2"/><path d="M-10 -4 l-20 -30 h14 l24 30z M-10 6 l-20 30 h14 l24 -30z" fill="#c7ccd2"/>';
    const sub = '<ellipse cx="0" cy="0" rx="70" ry="20" fill="#f5c518" stroke="#a88a00" stroke-width="2"/><rect x="-10" y="-34" width="26" height="18" rx="4" fill="#f5c518" stroke="#a88a00" stroke-width="2"/><circle cx="-30" cy="0" r="6" fill="#6fb3e0"/><circle cx="0" cy="0" r="6" fill="#6fb3e0"/><circle cx="30" cy="0" r="6" fill="#6fb3e0"/>';
    return svg('0 0 680 260', `${bg(680, 260, '#dff1ff')}<rect y="130" width="680" height="130" fill="#3f88c5"/>${at(200, 70, 1.1, plane)}${at(440, 200, 1, sub)}${lab(200, 120, 'Máy bay: rất nhanh', 15)}${lab(480, 250, 'Tàu ngầm: chậm hơn nhiều', 15)}`, 'subplane');
  };
  ART.dragSetup = function () {
    return svg('0 0 680 280', `${bg(680, 280, '#f6f9ff')}<rect x="60" y="80" width="420" height="150" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="4"/><rect x="62" y="130" width="416" height="98" fill="#6fb3e0" opacity=".6"/><rect x="70" y="214" width="400" height="8" fill="#6c727a"/>
      <rect x="200" y="170" width="80" height="34" rx="6" fill="#e8743b"/><circle cx="215" cy="208" r="8" fill="#333"/><circle cx="265" cy="208" r="8" fill="#333"/><rect x="236" y="110" width="8" height="64" fill="#9aa0a6"/><rect x="226" y="120" width="28" height="50" fill="#c2477e" opacity=".8"/>
      <path d="M280 185 H500" stroke="#333" stroke-width="2"/><circle cx="510" cy="185" r="12" fill="#9aa0a6"/><path d="M522 185 H600" stroke="#333" stroke-width="2"/><rect x="600" y="172" width="60" height="26" rx="6" fill="#e9eef5" stroke="#5b8fb0" stroke-width="2"/>${T(630, 190, 'lực kế', 12)}
      ${tag(240, 140, 160, 40, 'Tấm cản', 13)}${tag(240, 190, 330, 40, 'Xe lăn', 13)}${tag(400, 160, 470, 60, 'Nước', 13)}${tag(510, 185, 560, 250, 'Ròng rọc', 13)}`, 'dragsetup');
  };
  ART.streamline = function () {
    const it = [['Cá: thân thon, ít bị cản', at(0, 0, 1, Z.fish('#f5a623'))], ['Mũ xe đạp khí động học', `${at(0, 20, .7, K('#e74c3c'))}<path d="M-24 -32 q24 -22 48 0 l18 8 q-34 6 -66 -8z" fill="#2f7fd6"/>`], ['Lợn: sống trên cạn, không cần thon', at(0, 0, .9, Z.pig())]];
    return svg('0 0 720 240', `${bg(720, 240, '#eaf6ff')}${grid(it, 3, 240, 240)}`, 'stream');
  };
})();
