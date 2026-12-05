/* Hình minh hoạ chi tiết – Chương I (mở đầu, đo lường) và Chương II (chất quanh ta) */
(function () {
  'use strict';
  const ART = window.ART, T = ART.T, label = ART.label, B = window.ART_BIO; let uid = 0;
  const svg = (vb, body, cls) => `<svg class="art ${cls || ''}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
  const G = (id, stops, x2, y2) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2 == null ? 1 : x2}" y2="${y2 == null ? 0 : y2}">${stops.map((c, k) => `<stop offset="${k / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const bg = (w, h, c) => `<rect width="${w}" height="${h}" rx="18" fill="${c || '#fffaf0'}"/>`;
  const at = (x, y, s, body) => `<g transform="translate(${x},${y}) scale(${s || 1})">${body}</g>`;
  const panel = (x, y, w, hh, c) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="14" fill="${c || '#fff'}"/>`;
  const lab = (x, y, s, w, fs) => `<rect x="${x - w / 2}" y="${y - 21}" width="${w}" height="30" rx="15" fill="#fff" opacity=".94" stroke="#dfe2f5"/>${T(x, y, s, fs || 17)}`;
  const grid = (items, cols, cw, ch, fill) => items.map(([name, body, c], i) => { const x = (i % cols) * cw, y = Math.floor(i / cols) * ch, fs = Math.max(12, Math.min(17, Math.floor((cw - 20) / (name.length * .55)))); return `<g transform="translate(${x},${y})">${panel(6, 6, cw - 12, ch - 12, c || fill || '#fff')}<g transform="translate(${cw / 2},${ch / 2 - 8})">${body}</g>${lab(cw / 2, ch - 20, name, Math.min(cw - 16, name.length * fs * .56 + 26), fs)}</g>`; }).join('');

  /* ---- Đồ vật nhỏ dùng chung ---- */
  const bulb = (on) => `<path d="M-22 -10 a24 24 0 1 1 44 0 q-6 12 -10 24 h-24 q-4 -12 -10 -24z" fill="${on ? '#fff59d' : '#eef0f3'}" stroke="#a88a00" stroke-width="3"/>${on ? '<circle r="40" cy="-14" fill="#fff59d" opacity=".35"/>' : ''}<rect x="-12" y="14" width="24" height="16" rx="3" fill="#8e949c"/><path d="M-6 -6 l6 10 l6 -10" stroke="#c49a00" stroke-width="2" fill="none"/>`;
  const phone = `<rect x="-22" y="-40" width="44" height="80" rx="8" fill="#2b2d33"/><rect x="-18" y="-32" width="36" height="60" rx="3" fill="#7cc4f5"/><circle cx="0" cy="34" r="3" fill="#8e949c"/><path d="M-10 -14 h20 M-10 -4 h14 M-10 6 h18" stroke="#fff" stroke-width="3"/>`;
  const fridge = `<rect x="-26" y="-44" width="52" height="88" rx="6" fill="#e9f3ff" stroke="#7fa7c9" stroke-width="3"/><path d="M-26 -10 h52" stroke="#7fa7c9" stroke-width="3"/><rect x="16" y="-36" width="4" height="18" rx="2" fill="#7fa7c9"/><rect x="16" y="-2" width="4" height="26" rx="2" fill="#7fa7c9"/>`;
  const laptop = `<rect x="-34" y="-30" width="68" height="44" rx="4" fill="#2b2d33"/><rect x="-30" y="-26" width="60" height="36" fill="#9be7a8"/><path d="M-42 14 h84 l-6 10 h-72z" fill="#8e949c"/>`;
  const car = (c) => `<path d="M-46 10 h92 q6 0 6 -6 v-10 q0 -6 -6 -6 l-16 -2 l-14 -16 h-38 q-6 0 -10 6 l-10 14 q-10 2 -10 10 v4 q0 6 6 6z" fill="${c || '#3fa7f0'}" stroke="#1f2459" stroke-width="2.5"/><path d="M-22 -24 h28 l12 14 h-46z" fill="#bfe6ff"/><circle cx="-26" cy="12" r="10" fill="#2b2d33"/><circle cx="26" cy="12" r="10" fill="#2b2d33"/>`;
  const fan = `<rect x="-4" y="0" width="8" height="40" fill="#8e949c"/><ellipse cx="0" cy="42" rx="22" ry="6" fill="#6c727a"/><circle cx="0" cy="-10" r="30" fill="none" stroke="#9aa0a6" stroke-width="2"/><g>${[0, 120, 240].map(a => `<ellipse cx="0" cy="-26" rx="8" ry="16" fill="#3fa7f0" transform="rotate(${a} 0 -10)"/>`).join('')}</g><circle cx="0" cy="-10" r="5" fill="#2b2d33"/>`;
  const kid = c => B.kid(c);

  /* ===== Bài 1 ===== */
  ART.inventions = function () {
    return svg('0 0 680 300', `${bg(680, 300, '#fff8ec')}<rect x="0" y="230" width="680" height="70" fill="#e8d5b5"/>
      ${at(80, 120, 1.2, bulb(true))}${at(200, 150, 1.1, phone)}${at(320, 170, 1, fridge)}${at(440, 190, 1.1, laptop)}${at(580, 190, 1.1, fan)}
      ${[['Bóng đèn điện', 80], ['Điện thoại', 200], ['Tủ lạnh', 320], ['Máy tính', 440], ['Quạt điện', 580]].map(([n, x]) => label(x, 270, n, 112)).join('')}`, 'inventions');
  };
  ART.natureChange = function () {
    return svg('0 0 680 280', `${bg(680, 280, '#eef6ff')}
      ${panel(10, 10, 210, 260, '#1f2459')}<circle cx="115" cy="130" r="30" fill="#ffd54a"/><ellipse cx="115" cy="130" rx="85" ry="50" fill="none" stroke="#fff" stroke-dasharray="5 6" opacity=".6"/><g class="spin-slow" style="transform-origin:115px 130px;animation-duration:8s"><circle cx="200" cy="130" r="12" fill="#3b7be3"/><path d="M194 126 q6 -4 10 2" stroke="#5cb85c" stroke-width="4"/></g>${T(115, 240, 'Trái Đất quay quanh', 15, '#fff')}${T(115, 258, 'Mặt Trời', 15, '#fff')}
      ${panel(235, 10, 210, 260, '#f4fbf2')}<rect x="235" y="190" width="210" height="80" fill="#c99a6a"/>
      ${[0, 1, 2].map(k => `<g transform="translate(${275 + k * 65},190)"><ellipse cx="0" cy="6" rx="8" ry="5" fill="#e8c07a"/>${k > 0 ? `<path d="M0 4 q-2 -${20 * k} 4 -${36 * k}" stroke="#5cb85c" stroke-width="4" fill="none"/>` : ''}${k > 1 ? '<path d="M3 -40 q-24 -16 -28 -40 M4 -60 q20 -14 22 -34" stroke="#79c67f" stroke-width="5" fill="none"/><path d="M6 -70 q8 -14 0 -26" stroke="#d4a017" stroke-width="5"/>' : ''}</g>`).join('')}
      ${T(340, 240, 'Hạt thóc nảy mầm', 15)}${T(340, 258, 'thành cây lúa', 15)}
      ${panel(460, 10, 210, 260, '#fff6f8')}${at(510, 190, .55, kid('#5bb6f5'))}${at(600, 170, .8, kid('#f5a623'))}<path d="M535 120 l30 -10" stroke="#c2477e" stroke-width="3"/>${T(565, 240, 'Con người sinh ra,', 15)}${T(565, 258, 'lớn lên', 15)}`, 'nature');
  };
  ART.fields = function (o) {
    const its = [['Sinh học', `<path d="M-10 30 q-10 -40 10 -60 M0 0 q-30 -10 -34 -30 q24 0 34 30z M2 -16 q26 -10 30 -34 q-24 0 -30 34z" fill="#5cb85c" stroke="#2e7d32" stroke-width="2"/>`, '#eaf7e6'],
      ['Hoá học', `<path d="M-12 -40 h24 M-8 -40 v30 l-26 46 q-4 10 8 10 h52 q12 0 8 -10 l-26 -46 v-30" fill="#fff" stroke="#5b8fb0" stroke-width="3"/><path d="M-26 22 l12 -22 h28 l12 22 q2 6 -6 6 h-40 q-8 0 -6 -6z" fill="#b388f5"/><circle cx="-4" cy="10" r="4" fill="#fff"/><circle cx="8" cy="18" r="3" fill="#fff"/>`, '#f3eefe'],
      ['Vật lí học', `<path d="M-40 10 h80" stroke="#8e949c" stroke-width="4"/><circle cx="-20" cy="-4" r="12" fill="#e23b3b"/><path d="M-6 -4 h30" stroke="#e23b3b" stroke-width="5"/><path d="M24 -12 l12 8 l-12 8z" fill="#e23b3b"/><path d="M-30 30 l10 -16 l10 16 l10 -16 l10 16 l10 -16 l10 16" stroke="#3b7be3" stroke-width="3" fill="none"/>`, '#fff3e0'],
      ['Khoa học Trái Đất', `<circle r="34" fill="#3b7be3"/><path d="M-20 -24 q14 6 10 20 q-10 6 -20 0 q-6 -12 10 -20z M10 -6 q16 -4 20 10 q-4 18 -18 12 q-10 -10 -2 -22z" fill="#5cb85c"/><circle r="40" fill="none" stroke="#9ccaf9" stroke-width="4" opacity=".7"/>`, '#e9f3ff'],
      ['Thiên văn học', `<circle r="22" fill="#ffd54a"/><circle cx="34" cy="-22" r="7" fill="#c7ccd2"/><ellipse rx="44" ry="14" fill="none" stroke="#c99a3e" stroke-width="3" transform="rotate(-20)"/>${[[-34, -30], [30, 30], [-30, 28]].map(([x, y]) => `<path d="M${x} ${y - 5} l1.5 3.5 l3.5 1.5 l-3.5 1.5 l-1.5 3.5 l-1.5 -3.5 l-3.5 -1.5 l3.5 -1.5z" fill="#fff59d"/>`).join('')}`, '#1f2459']];
    return svg('0 0 760 200', `${bg(760, 200, '#fff')}${grid(its, 5, 152, 200)}`, 'fields');
  };
  ART.techBeforeAfter = function () {
    const lampOil = `<path d="M-14 20 h28 l6 16 h-40z" fill="#c99a3e"/><path d="M-12 -24 q-8 20 0 44 h24 q8 -24 0 -44z" fill="#f3f7fa" stroke="#9aa0a6" stroke-width="2" opacity=".8"/><path d="M0 -6 q-6 8 0 14 q6 -6 0 -14z" fill="#ffb238"/>`;
    const cart = `<circle cx="-24" cy="20" r="16" fill="none" stroke="#7a5a2b" stroke-width="4"/><circle cx="24" cy="20" r="16" fill="none" stroke="#7a5a2b" stroke-width="4"/><rect x="-40" y="-10" width="80" height="20" fill="#c99a6a" stroke="#7a5a2b" stroke-width="2"/><path d="M40 0 l34 -14" stroke="#7a5a2b" stroke-width="4"/>`;
    const letter = `<rect x="-30" y="-20" width="60" height="40" rx="4" fill="#fff" stroke="#9a7a4a" stroke-width="3"/><path d="M-30 -20 l30 22 l30 -22" fill="none" stroke="#9a7a4a" stroke-width="3"/>`;
    const row = (y, a, b, na, nb) => `${panel(20, y, 300, 110, '#f3efe6')}${at(170, y + 50, 1, a)}${T(170, y + 100, na, 15, '#7a5a2b')}<path d="M330 ${y + 55} h30" stroke="#c2477e" stroke-width="5"/><path d="M360 ${y + 47} l12 8 l-12 8z" fill="#c2477e"/>${panel(380, y, 300, 110, '#e9f3ff')}${at(530, y + 50, 1, b)}${T(530, y + 100, nb, 15, '#1f6fa8')}`;
    return svg('0 0 700 400', `${bg(700, 400, '#fff')}${T(170, 26, 'Khi khoa học chưa phát triển', 16, '#7a5a2b')}${T(530, 26, 'Nhờ khoa học, công nghệ', 16, '#1f6fa8')}
      ${row(36, lampOil, bulb(true), 'Đèn dầu', 'Bóng đèn điện')}${row(156, cart, car('#e23b3b'), 'Xe kéo', 'Ô tô')}${row(276, letter, phone, 'Thư tay', 'Điện thoại')}`, 'techba');
  };
  ART.goodBad = function () {
    const factory = `<rect x="-50" y="-10" width="100" height="50" fill="#9aa0a6" stroke="#4a4f55" stroke-width="2"/><rect x="20" y="-50" width="16" height="40" fill="#6c727a"/><g class="rise">${[0, 1, 2].map(k => `<circle cx="${28 + k * 8}" cy="${-60 - k * 16}" r="${10 + k * 4}" fill="#5b5f66" opacity=".55"/>`).join('')}</g><path d="M-50 -10 l20 -16 v16 l20 -16 v16" fill="#8e949c" stroke="#4a4f55" stroke-width="2"/>`;
    const farm = `<rect x="-60" y="10" width="120" height="30" fill="#8bd17c"/><path d="M-50 10 v-20 M-30 10 v-26 M-10 10 v-22 M10 10 v-26 M30 10 v-22 M50 10 v-24" stroke="#3d8b2f" stroke-width="4"/><path d="M-20 -50 h40 v20 h-40z" fill="#3fa7f0"/><path d="M-30 -30 l20 20 M30 -30 l-20 20" stroke="#9ccaf9" stroke-width="2" stroke-dasharray="3 3"/>`;
    return svg('0 0 640 240', `${bg(640, 240, '#fff')}${panel(10, 10, 305, 220, '#eaf7e6')}${at(160, 110, 1.2, farm)}${T(160, 210, '👍 Lợi ích: máy móc giúp sản xuất', 15, '#2e7d32')}
      ${panel(325, 10, 305, 220, '#fff1f1')}${at(480, 140, 1.2, factory)}${T(478, 210, '👎 Dùng sai: khói, khí thải ô nhiễm', 15, '#c0392b')}`, 'goodbad');
  };

  /* ===== Bài 2 ===== */
  ART.hazardSigns = function (o) {
    const tri = (inner) => `<path d="M0 -44 L46 34 H-46z" fill="#ffd54a" stroke="#1f2459" stroke-width="6" stroke-linejoin="round"/>${inner}`;
    const its = [
      ['Chất dễ cháy', tri(`<path d="M0 -14 q-16 18 -10 34 q4 8 10 8 q6 0 10 -8 q6 -16 -10 -34z" fill="#1f2459"/>`)],
      ['Chất độc', tri(`<circle cx="0" cy="0" r="12" fill="#1f2459"/><rect x="-7" y="8" width="14" height="10" fill="#1f2459"/><circle cx="-5" cy="-1" r="3" fill="#ffd54a"/><circle cx="5" cy="-1" r="3" fill="#ffd54a"/><path d="M-20 20 l40 8 M20 20 l-40 8" stroke="#1f2459" stroke-width="5"/>`)],
      ['Nguồn điện nguy hiểm', tri(`<path d="M4 -22 L-10 4 h10 L-6 26 L12 -4 h-10z" fill="#1f2459"/>`)],
      ['Vật sắc nhọn', tri(`<path d="M-18 22 L14 -16 l6 4 l-28 36z" fill="#1f2459"/><path d="M14 -16 l8 -6 l-2 10z" fill="#1f2459"/>`)],
      ['Thuỷ tinh dễ vỡ', tri(`<path d="M-12 -18 h24 l-4 34 h-16z" fill="none" stroke="#1f2459" stroke-width="4"/><path d="M-8 -6 l6 6 l-4 6 l8 6" stroke="#1f2459" stroke-width="3" fill="none"/>`)],
      ['Nhiệt độ cao', tri(`<path d="M-14 -16 q-6 8 0 16 q6 8 0 16 M0 -16 q-6 8 0 16 q6 8 0 16 M14 -16 q-6 8 0 16 q6 8 0 16" stroke="#1f2459" stroke-width="4" fill="none"/><path d="M-20 24 h40" stroke="#1f2459" stroke-width="5"/>`)]];
    const list = o && o.only ? its.filter((x, i) => o.only.includes(i)) : its;
    const cols = Math.min(3, list.length);
    return svg(`0 0 ${cols * 200} ${Math.ceil(list.length / cols) * 160}`, grid(list, cols, 200, 160, '#fff'), 'hazard');
  };
  ART.labGear = function () {
    return svg('0 0 600 320', `${bg(600, 320, '#f4f6fb')}
      <g transform="translate(170,250) scale(1.6)">${kid('#ffffff')}<rect x="-14" y="-66" width="28" height="10" rx="5" fill="#9ccaf9" stroke="#1f6fa8" stroke-width="2"/><rect x="-10" y="-46" width="20" height="10" rx="4" fill="#cfe3f7"/><path d="M-40 4 l-6 8 M40 4 l6 8" stroke="#5cb85c" stroke-width="10" stroke-linecap="round"/><path d="M-12 -92 q12 -10 24 0 v8 h-24z" fill="#3b2a1a"/></g>
      ${label(400, 70, 'Kính bảo vệ mắt', 180)}${label(420, 130, 'Khẩu trang', 140)}${label(410, 190, 'Áo choàng thí nghiệm', 220)}${label(400, 250, 'Găng tay', 120)}${label(400, 300, 'Tóc buộc gọn', 150)}
      <path d="M310 64 h-118 M350 124 h-152 M300 184 h-80 M340 244 h-96 M325 294 l-140 -150" stroke="#c2477e" stroke-width="2"/>`, 'labgear');
  };

  /* ===== Bài 3 ===== */
  ART.magnifierTypes = function () {
    const hand = `<circle cx="0" cy="-10" r="34" fill="#e9f6ff" stroke="#2b2d33" stroke-width="7"/><path d="M-12 -24 q8 -8 20 -4" stroke="#fff" stroke-width="4" fill="none"/><path d="M24 14 l30 30" stroke="#8a5a2b" stroke-width="12" stroke-linecap="round"/>`;
    const desk = `<ellipse cx="0" cy="44" rx="40" ry="8" fill="#4a4f55"/><path d="M0 44 q-30 -40 0 -66" stroke="#6c727a" stroke-width="6" fill="none"/><circle cx="20" cy="-30" r="30" fill="#e9f6ff" stroke="#2b2d33" stroke-width="7"/><path d="M-6 -40 a32 32 0 0 1 52 0" stroke="#fff59d" stroke-width="5" fill="none"/>`;
    const head = `<path d="M-40 10 q0 -50 40 -50 q40 0 40 50" fill="none" stroke="#2b2d33" stroke-width="8"/><rect x="-30" y="0" width="26" height="20" rx="6" fill="#e9f6ff" stroke="#2b2d33" stroke-width="4"/><rect x="4" y="0" width="26" height="20" rx="6" fill="#e9f6ff" stroke="#2b2d33" stroke-width="4"/><circle cx="-17" cy="28" r="8" fill="#cfe3f7" stroke="#2b2d33" stroke-width="3"/>`;
    return svg('0 0 660 230', `${bg(660, 230, '#fff')}${grid([['Kính lúp cầm tay', hand, '#eef6ff'], ['Kính lúp để bàn có đèn', desk, '#fff8ec'], ['Kính lúp đeo mắt', head, '#f3eefe']], 3, 220, 230)}`, 'magtypes');
  };
  ART.leafVein = function () {
    return svg('0 0 600 300', `${bg(600, 300, '#f4fbf2')}<path d="M60 250 q30 -200 230 -210 q-30 200 -230 210z" fill="#6cc070" stroke="#2e7d32" stroke-width="3"/><path d="M60 250 q110 -100 230 -210" stroke="#2e7d32" stroke-width="3" fill="none"/>
      <circle cx="440" cy="150" r="110" fill="#8bd48f" stroke="#2b2d33" stroke-width="10"/><clipPath id="lvc"><circle cx="440" cy="150" r="104"/></clipPath>
      <g clip-path="url(#lvc)"><path d="M320 270 L560 30" stroke="#2e7d32" stroke-width="10"/>${Array.from({ length: 6 }, (_, k) => `<path d="M${350 + k * 40} ${240 - k * 40} q-60 -10 -90 -60 M${350 + k * 40} ${240 - k * 40} q20 50 80 70" stroke="#2e7d32" stroke-width="4" fill="none"/>${Array.from({ length: 4 }, (_, j) => `<path d="M${330 + k * 40 - j * 12} ${226 - k * 40 - j * 10} l-14 -20 M${360 + k * 40 + j * 12} ${256 - k * 40 + j * 4} l10 18" stroke="#3d8b2f" stroke-width="2"/>`).join('')}`).join('')}</g>
      <path d="M210 120 L332 140" stroke="#c2477e" stroke-width="3" stroke-dasharray="6 5"/>${label(440, 290, 'Qua kính lúp: thấy rõ gân lá', 270)}`, 'leafvein');
  };

  /* ===== Bài 4 ===== */
  ART.microscopeParts = function () {
    return svg('0 0 620 420', `${bg(620, 420, '#f6f7fb')}
      <rect x="130" y="370" width="220" height="30" rx="10" fill="#4a4f55"/><path d="M270 370 q30 -100 -10 -220 h40 q40 120 10 220z" fill="#6c727a"/>
      <circle cx="210" cy="345" r="16" fill="#fff59d" stroke="#4a4f55" stroke-width="3"/><rect x="140" y="250" width="160" height="14" rx="4" fill="#2b2d33"/><rect x="170" y="243" width="90" height="7" fill="#d7f0ff" stroke="#7fb6d8"/>
      <rect x="195" y="70" width="34" height="90" rx="6" fill="#8e949c" stroke="#4a4f55" stroke-width="2"/><rect x="190" y="30" width="44" height="44" rx="8" fill="#5b6168" stroke="#2b2d33" stroke-width="2"/>
      <path d="M182 160 h60 l-8 18 h-44z" fill="#4a4f55"/><rect x="202" y="176" width="20" height="38" rx="4" fill="#c7ccd2" stroke="#4a4f55" stroke-width="2"/>
      <path d="M260 150 h40 v90 h-40" fill="none" stroke="#6c727a" stroke-width="18"/><circle cx="310" cy="210" r="22" fill="#3b3f45"/><circle cx="312" cy="270" r="13" fill="#5b6168"/>
      ${[['Thị kính', 52, 236], ['Ống kính', 110, 230], ['Đĩa quay', 168, 238], ['Vật kính', 200, 222], ['Bàn kính', 256, 300], ['Đèn chiếu sáng', 345, 226], ['Chân kính', 390, 350]].map(([n, y, x]) => `${label(80, y, n, 140)}<path d="M150 ${y - 6} L${x - 30} ${y - 6}" stroke="#c2477e" stroke-width="2"/>`).join('')}
      ${label(470, 214, 'Ốc to', 90)}${label(470, 274, 'Ốc nhỏ', 90)}<path d="M425 208 h-90 M425 268 h-100" stroke="#c2477e" stroke-width="2"/>
      ${T(470, 60, 'Phóng to', 18)}${T(470, 86, '40 đến 3000 lần', 18, '#c2477e')}`, 'msparts');
  };
  ART.cellsView = function () {
    const cells = Array.from({ length: 30 }, (_, k) => { const c = k % 6, r = Math.floor(k / 6); return `<path d="M${-150 + c * 52 + (r % 2) * 18} ${-120 + r * 50} l50 -4 l4 44 l-52 6z" fill="#e8f5d0" stroke="#7ab04a" stroke-width="3"/><ellipse cx="${-125 + c * 52 + (r % 2) * 18}" cy="${-98 + r * 50}" rx="7" ry="5" fill="#9a7ad0"/>`; }).join('');
    return svg('0 0 400 320', `${bg(400, 320, '#f6f7fb')}<clipPath id="cvc"><circle cx="200" cy="160" r="140"/></clipPath><circle cx="200" cy="160" r="146" fill="#fffdf2" stroke="#1f2459" stroke-width="10"/><g clip-path="url(#cvc)"><g transform="translate(200,160)">${cells}</g></g>`, 'cellsview');
  };

  /* ===== Bài 5 ===== */
  ART.illusion = function () {
    const arrow = (y, out) => `<line x1="140" y1="${y}" x2="460" y2="${y}" stroke="#1f2459" stroke-width="6"/>${out ? `<path d="M170 ${y - 30} L140 ${y} L170 ${y + 30} M430 ${y - 30} L460 ${y} L430 ${y + 30}" stroke="#1f2459" stroke-width="6" fill="none"/>` : `<path d="M110 ${y - 30} L140 ${y} L110 ${y + 30} M490 ${y - 30} L460 ${y} L490 ${y + 30}" stroke="#1f2459" stroke-width="6" fill="none"/>`}`;
    return svg('0 0 600 260', `${bg(600, 260, '#fff')}${arrow(80, true)}${arrow(190, false)}${T(140, 54, 'A', 22, '#c2477e')}${T(460, 54, 'B', 22, '#c2477e')}${T(140, 164, 'C', 22, '#c2477e')}${T(460, 164, 'D', 22, '#c2477e')}${T(300, 246, 'AB hay CD dài hơn? Thật ra hai đoạn dài bằng nhau!', 15, '#4a4f86')}`, 'illusion');
  };
  ART.rulerTypes = function () {
    const straight = `<rect x="-70" y="-14" width="140" height="28" rx="3" fill="#ffe9a8" stroke="#c49a00" stroke-width="2"/>${Array.from({ length: 15 }, (_, k) => `<line x1="${-64 + k * 9}" y1="-14" x2="${-64 + k * 9}" y2="${k % 5 ? -6 : 0}" stroke="#1f2459"/>`).join('')}`;
    const tape = `<path d="M-60 0 q30 -30 60 0 t60 0" fill="none" stroke="#f5c518" stroke-width="14"/><path d="M-60 0 q30 -30 60 0 t60 0" fill="none" stroke="#1f2459" stroke-width="14" stroke-dasharray="1 6" opacity=".6"/>`;
    const roll = `<rect x="-40" y="-36" width="64" height="64" rx="14" fill="#e23b3b" stroke="#8a1c1c" stroke-width="3"/><circle cx="-8" cy="-4" r="14" fill="#fff"/><rect x="24" y="12" width="60" height="12" fill="#f5c518" stroke="#a88a00"/><rect x="80" y="8" width="6" height="20" fill="#8e949c"/>`;
    const caliper = `<rect x="-70" y="-6" width="140" height="14" fill="#c7ccd2" stroke="#4a4f55" stroke-width="2"/><path d="M-70 -6 v-34 h12 v34 M-30 -6 v-30 h12 v30" fill="#8e949c" stroke="#4a4f55" stroke-width="2"/><rect x="-36" y="-8" width="40" height="18" fill="#9aa0a6" stroke="#4a4f55"/>`;
    return svg('0 0 680 200', `${bg(680, 200, '#fff')}${grid([['Thước thẳng', straight], ['Thước dây', tape], ['Thước cuộn', roll], ['Thước kẹp', caliper]], 4, 170, 200)}`, 'rulers');
  };
  ART.rulerRead = function (o) {
    const k = (o && o.k) || 0; // 0: đúng; 1: không đặt vạch 0; 2: nhìn lệch
    const PX = 30, X0 = 60;
    const ticks = Array.from({ length: 151 }, (_, i) => `<line x1="${X0 + i * PX / 10}" y1="150" x2="${X0 + i * PX / 10}" y2="${150 + (i % 10 === 0 ? 22 : i % 5 === 0 ? 15 : 9)}" stroke="#1f2459" stroke-width="${i % 10 ? 1 : 2}"/>${i % 10 === 0 ? T(X0 + i * PX / 10, 190, i / 10, 12) : ''}`).join('');
    const sx = k === 1 ? X0 + 2 * PX : X0, len = 8.5 * PX;
    const eyeX = k === 2 ? sx + len + 70 : sx + len;
    return svg('0 0 600 240', `${bg(600, 240, '#f6f7fb')}<rect x="40" y="146" width="520" height="50" rx="5" fill="#ffe9a8" stroke="#c49a00" stroke-width="2"/>${ticks}
      <g transform="translate(${sx},104)"><rect x="0" y="0" width="${len - 26}" height="24" fill="#f5c518" stroke="#a88a00" stroke-width="2"/><rect x="0" y="0" width="16" height="24" fill="#f48aa6"/><path d="M${len - 26} 0 L${len} 12 L${len - 26} 24z" fill="#f4d9b0" stroke="#a88a00" stroke-width="2"/></g>
      <text x="${eyeX}" y="50" font-size="30" text-anchor="middle">👁️</text><line x1="${eyeX}" y1="58" x2="${sx + len}" y2="150" stroke="#c2477e" stroke-width="2.5" stroke-dasharray="6 5"/>
      ${T(300, 228, ['Đúng: vạch 0 ngang đầu vật, mắt nhìn vuông góc', 'Sai: đầu bút không đặt ở vạch số 0', 'Sai: mắt nhìn lệch, đọc sai kết quả'][k], 15, k ? '#c0392b' : '#2e7d32')}`, 'rulerread');
  };
  ART.lengthUnits = function () {
    const u = [['1 km', '1 000 m', '#7b61c9'], ['1 m', 'đơn vị cơ bản', '#c2477e'], ['1 dm', '0,1 m', '#3b7be3'], ['1 cm', '0,01 m', '#24a0c8'], ['1 mm', '0,001 m', '#2fae7a']];
    return svg('0 0 640 160', `${bg(640, 160, '#fff')}${u.map(([a, b, c], i) => `<g transform="translate(${20 + i * 122},20)"><rect width="110" height="120" rx="14" fill="${c}"/>${T(55, 56, a, 26, '#fff')}${T(55, 92, b, 14, '#fff', 'middle', 700)}</g>`).join('')}`, 'lunits');
  };

  /* ===== Bài 6 ===== */
  ART.scaleTypes = function () {
    const rob = `<rect x="-40" y="30" width="80" height="10" rx="3" fill="#4a4f55"/><rect x="-4" y="-10" width="8" height="40" fill="#6c727a"/><rect x="-50" y="-14" width="100" height="6" rx="3" fill="#8e949c"/><path d="M-60 -20 h28 l-4 6 h-20z M32 -20 h28 l-4 6 h-20z" fill="#c7ccd2" stroke="#4a4f55"/>`;
    const steel = `<path d="M-60 -10 h120" stroke="#8a5a2b" stroke-width="6"/><path d="M-40 -10 v20 M-50 10 h20 l-4 6 h-12z" stroke="#4a4f55" stroke-width="3" fill="#c7ccd2"/><rect x="26" y="-10" width="14" height="22" fill="#4a4f55"/><path d="M-10 -10 v-24" stroke="#4a4f55" stroke-width="3"/>`;
    const dial = `<path d="M-30 40 L-22 -10 H22 L30 40z" fill="#e23b3b"/><circle cx="0" cy="6" r="20" fill="#fff" stroke="#4a4f55" stroke-width="3"/><path d="M0 6 L8 -8" stroke="#e23b3b" stroke-width="2"/><rect x="-28" y="-20" width="56" height="10" rx="4" fill="#c7ccd2"/>`;
    const med = `<rect x="-26" y="10" width="52" height="30" rx="6" fill="#e9ecef" stroke="#8e949c" stroke-width="2"/><rect x="-6" y="-46" width="12" height="56" fill="#c7ccd2"/><circle cx="0" cy="-46" r="14" fill="#fff" stroke="#4a4f55" stroke-width="3"/>`;
    const elec = `<rect x="-40" y="0" width="80" height="34" rx="6" fill="#2b2d33"/><rect x="-30" y="-14" width="60" height="14" rx="4" fill="#c7ccd2"/><rect x="-24" y="8" width="48" height="16" rx="3" fill="#9be7a8"/>${T(0, 21, '0,00', 12, '#1f2459')}`;
    return svg('0 0 700 180', `${bg(700, 180, '#fff')}${grid([['Cân Rô-béc-van', rob], ['Cân đòn', steel], ['Cân đồng hồ', dial], ['Cân y tế', med], ['Cân điện tử', elec]], 5, 140, 180)}`, 'scales');
  };
  ART.massUnits = function () {
    const u = [['1 tấn', '1 000 kg', '#7b61c9'], ['1 tạ', '100 kg', '#3b7be3'], ['1 kg', 'đơn vị cơ bản', '#c2477e'], ['1 lạng', '100 g', '#24a0c8'], ['1 g', '0,001 kg', '#2fae7a']];
    return svg('0 0 640 160', `${bg(640, 160, '#fff')}${u.map(([a, b, c], i) => `<g transform="translate(${20 + i * 122},20)"><rect width="110" height="120" rx="14" fill="${c}"/>${T(55, 56, a, 24, '#fff')}${T(55, 92, b, 14, '#fff', 'middle', 700)}</g>`).join('')}`, 'munits');
  };

  /* ===== Bài 9 ===== */
  ART.objectsWorld = function () {
    const mountain = `<path d="M-60 40 L-20 -36 L0 -10 L20 -44 L60 40z" fill="#c7ccd2" stroke="#6c727a" stroke-width="3"/><path d="M-20 -36 l8 14 l-14 4z" fill="#fff"/>`;
    const bread = `<path d="M-50 20 q0 -40 50 -40 q50 0 50 40z" fill="#e8b050" stroke="#a8641e" stroke-width="3"/><path d="M-30 0 l10 -10 M-6 -6 l10 -10 M18 0 l10 -10" stroke="#a8641e" stroke-width="3"/>`;
    const bridge = `<path d="M-64 20 h128" stroke="#8a5a2b" stroke-width="8"/>${[-48, -16, 16, 48].map(x => `<path d="M${x - 16} 20 q16 -40 32 0" fill="none" stroke="#6c727a" stroke-width="5"/>`).join('')}<path d="M-64 40 h128" stroke="#3fa7f0" stroke-width="10" opacity=".6"/>`;
    const soda = `<path d="M-14 -40 h28 v10 q12 6 12 24 v48 q0 8 -8 8 h-36 q-8 0 -8 -8 v-48 q0 -18 12 -24z" fill="#c0392b" stroke="#7a1a1a" stroke-width="3"/><rect x="-20" y="0" width="40" height="18" fill="#fff"/>${[0, 1, 2].map(k => `<circle class="bubup" cx="${-6 + k * 6}" cy="30" r="2" fill="#fff"/>`).join('')}`;
    const tree = `<g transform="scale(.7)">${B.tree()}</g>`;
    return svg('0 0 700 400', `${bg(700, 400, '#fff')}${T(175, 30, 'Vật thể tự nhiên', 18, '#2e7d32')}${T(525, 30, 'Vật thể nhân tạo', 18, '#1f6fa8')}
      <g transform="translate(0,40)">${grid([['Núi đá vôi', mountain, '#eaf7e6'], ['Cây xanh', tree, '#eaf7e6']], 2, 175, 170)}</g>
      <g transform="translate(350,40)">${grid([['Bánh mì', bread, '#e9f3ff'], ['Cây cầu', bridge, '#e9f3ff'], ['Nước ngọt có ga', soda, '#e9f3ff'], ['Ô tô', car('#f5a623'), '#e9f3ff']], 2, 175, 170)}</g>
      ${T(175, 250, 'Có sẵn trong tự nhiên', 14, '#2e7d32', 'middle', 700)}${T(175, 272, 'Vật nào cũng do chất tạo nên', 14, '#4a4f86', 'middle', 700)}`, 'objects');
  };
  ART.physChem = function () {
    const ice = `<rect x="-30" y="-10" width="60" height="50" fill="#e9f6ff" stroke="#9ccaf9" stroke-width="3" rx="6"/><path d="M-36 40 q36 14 72 0" fill="#9ccaf9" opacity=".6"/><rect x="16" y="-60" width="8" height="70" rx="4" fill="#fff" stroke="#5b8fb0"/><rect x="18" y="-6" width="4" height="14" fill="#e23b3b"/>${T(48, -40, '0 °C', 14, '#c0392b')}`;
    const coal = `${[[-20, 20], [10, 24], [-4, 6], [22, 6]].map(([x, y]) => `<path d="M${x - 14} ${y} l10 -12 l16 2 l4 14 l-14 8z" fill="#2b2d33"/>`).join('')}<path d="M-20 0 q-10 -30 10 -46 q4 20 14 10 q10 -10 2 -30 q24 20 10 60z" fill="#ff8a3a" opacity=".85"/><g class="rise"><circle cx="0" cy="-60" r="10" fill="#c7ccd2" opacity=".5"/></g>${T(40, -54, 'khí CO₂', 13, '#4a4f86')}`;
    return svg('0 0 640 260', `${bg(640, 260, '#fff')}${panel(10, 10, 305, 240, '#e9f3ff')}${at(160, 130, 1.2, ice)}${T(160, 236, 'Tính chất vật lí: nước đá nóng chảy', 14, '#1f6fa8')}
      ${panel(325, 10, 305, 240, '#fff1e6')}${at(475, 150, 1.2, coal)}${T(477, 236, 'Tính chất hoá học: than cháy tạo chất mới', 14, '#a8641e')}`, 'physchem');
  };

  /* ===== Bài 10 ===== */
  ART.particles = function () {
    const box = (x, nm, sub, body, c) => `<g transform="translate(${x},0)">${panel(8, 10, 204, 240, c)}<rect x="32" y="40" width="156" height="140" rx="8" fill="#fff" stroke="#5b8fb0" stroke-width="3"/>${body}${T(110, 210, nm, 20)}${T(110, 234, sub, 13, '#4a4f86', 'middle', 700)}</g>`;
    const solid = Array.from({ length: 30 }, (_, k) => `<circle class="jig" style="animation-delay:${k * .05}s" cx="${48 + (k % 6) * 25}" cy="${64 + Math.floor(k / 6) * 25}" r="10" fill="#7b61c9"/>`).join('');
    const liquid = Array.from({ length: 22 }, (_, k) => `<circle class="float" style="animation-delay:${k * .1}s" cx="${46 + (k * 29) % 130}" cy="${110 + ((k * 17) % 60)}" r="10" fill="#3b7be3"/>`).join('');
    const gas = Array.from({ length: 9 }, (_, k) => `<circle class="float" style="animation-delay:${k * .3}s;animation-duration:${1.6 + k % 3 * .5}s" cx="${50 + (k * 47) % 130}" cy="${56 + (k * 31) % 110}" r="10" fill="#2fae7a"/>`).join('');
    return svg('0 0 660 260', `${bg(660, 260, '#fff')}${box(0, 'Thể rắn', 'hạt xếp trật tự, dao động tại chỗ', solid, '#f3eefe')}${box(220, 'Thể lỏng', 'hạt trượt lên nhau', liquid, '#e9f3ff')}${box(440, 'Thể khí', 'hạt chuyển động tự do', gas, '#eaf7e6')}`, 'particles');
  };
  ART.waterfall = function (o) {
    const w = o && o.winter;
    return svg('0 0 400 300', `${bg(400, 300, w ? '#eef4fb' : '#eaf7e6')}<path d="M0 60 L140 60 L160 300 H0z" fill="${w ? '#d7dde6' : '#8a7f6a'}"/><path d="M400 60 L260 60 L240 300 H400z" fill="${w ? '#d7dde6' : '#8a7f6a'}"/>
      ${w ? `<path d="M150 60 h100 l-6 240 h-88z" fill="#e9f6ff" stroke="#b9dcf5" stroke-width="3"/>${[160, 185, 210, 232].map(x => `<path d="M${x} 60 l4 ${120 + (x % 30)} l4 -${120 + (x % 30)}" fill="#fff"/>`).join('')}${Array.from({ length: 14 }, (_, k) => `<circle cx="${(k * 53) % 400}" cy="${(k * 37) % 120}" r="3" fill="#fff"/>`).join('')}`
        : `<path d="M150 60 h100 l-6 240 h-88z" fill="#7cc4f5"/>${[165, 190, 215, 235].map((x, k) => `<path class="rain" style="animation-delay:${k * .15}s" d="M${x} 80 v60" stroke="#fff" stroke-width="4" opacity=".8"/>`).join('')}<ellipse cx="200" cy="290" rx="120" ry="16" fill="#9ccaf9"/>`}
      ${label(200, 40, w ? 'Mùa đông: nước đông đặc thành băng' : 'Mùa hè: băng nóng chảy, nước chảy', 330)}`, 'waterfall');
  };
  ART.evapBoil = function () {
    return svg('0 0 620 280', `${bg(620, 280, '#fff')}${panel(10, 10, 295, 260, '#e9f3ff')}${panel(315, 10, 295, 260, '#fff1e6')}
      <rect x="90" y="140" width="140" height="80" fill="#7cc4f5" opacity=".6"/><path d="M90 90 V220 H230 V90" fill="none" stroke="#5b8fb0" stroke-width="4"/><g class="rise">${[0, 1, 2].map(k => `<path d="M${120 + k * 40} 130 q-8 -14 0 -28" stroke="#9ccaf9" stroke-width="3" fill="none"/>`).join('')}</g>${T(160, 252, 'Sự bay hơi: chỉ trên mặt nước', 14)}
      <rect x="395" y="120" width="140" height="90" fill="#7cc4f5" opacity=".6"/><path d="M395 80 V210 H535 V80" fill="none" stroke="#5b8fb0" stroke-width="4"/>${Array.from({ length: 8 }, (_, k) => `<circle class="float" style="animation-delay:${k * .2}s" cx="${410 + (k * 17) % 110}" cy="${140 + (k * 23) % 60}" r="${4 + k % 3}" fill="#fff"/>`).join('')}<g class="rise">${[0, 1, 2].map(k => `<path d="M${425 + k * 40} 110 q-8 -14 0 -28" stroke="#9ccaf9" stroke-width="4" fill="none"/>`).join('')}</g>
      <path d="M440 236 q-8 -16 0 -24 q8 8 0 24z M490 236 q-8 -16 0 -24 q8 8 0 24z" fill="#ff8a3a"/><rect x="385" y="212" width="160" height="6" fill="#6c727a"/>${T(465, 256, 'Sự sôi: cả trong lòng chất lỏng', 14)}`, 'evapboil');
  };
  ART.stateCycle = function () {
    const node = (x, y, n, c) => `<circle cx="${x}" cy="${y}" r="56" fill="${c}"/>${T(x, y + 7, n, 20, '#fff')}`;
    const arr = (x1, y1, x2, y2, t, up) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#1f2459" stroke-width="4"/><path d="M${x2} ${y2} l-12 -7 v14z" fill="#1f2459" transform="rotate(${Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI} ${x2} ${y2})"/>${T((x1 + x2) / 2, (y1 + y2) / 2 + (up ? -10 : 22), t, 15, up ? '#c0392b' : '#3b7be3')}`;
    return svg('0 0 660 200', `${bg(660, 200, '#fff')}${node(90, 100, 'Rắn', '#7b61c9')}${node(330, 100, 'Lỏng', '#3b7be3')}${node(570, 100, 'Khí', '#2fae7a')}
      ${arr(150, 84, 272, 84, 'Nóng chảy', true)}${arr(272, 116, 150, 116, 'Đông đặc')}${arr(390, 84, 512, 84, 'Hoá hơi', true)}${arr(512, 116, 390, 116, 'Ngưng tụ')}`, 'statecycle');
  };
  ART.waterCycle = function () {
    return svg('0 0 640 320', `${bg(640, 320, '#e9f6ff')}<circle cx="70" cy="60" r="34" fill="#ffd54a"/><rect x="0" y="230" width="360" height="90" fill="#3b7be3" opacity=".7"/><path d="M360 320 V220 L460 120 L560 170 L640 140 V320z" fill="#8a7f6a"/><path d="M460 120 l20 20 l-30 6z" fill="#fff"/>
      <g class="rise">${[100, 160, 220].map(x => `<path d="M${x} 220 q-10 -20 0 -40 q10 -20 0 -40" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="6 6"/>`).join('')}</g>
      <g class="float"><ellipse cx="300" cy="70" rx="80" ry="30" fill="#fff"/><ellipse cx="350" cy="56" rx="50" ry="26" fill="#fff"/><ellipse cx="260" cy="58" rx="40" ry="22" fill="#fff"/></g>
      <g>${[440, 470, 500, 530].map((x, k) => `<path class="rain" style="animation-delay:${k * .2}s" d="M${x} 90 l-6 18" stroke="#3b7be3" stroke-width="4"/>`).join('')}</g><ellipse cx="490" cy="70" rx="70" ry="28" fill="#c7ccd2"/>
      <path d="M560 200 q-60 60 -200 60" stroke="#3b7be3" stroke-width="6" fill="none"/>
      ${label(150, 140, 'Bay hơi', 100)}${label(300, 118, 'Ngưng tụ thành mây', 190)}${label(560, 106, 'Mưa', 70)}${label(460, 290, 'Chảy về biển', 140)}`, 'watercycle');
  };
  ART.syringeArt = function () {
    return svg('0 0 560 260', `${bg(560, 260, '#fff')}${[['Gỗ: không nén được', 0], ['Nước: rất khó nén', 4], ['Không khí: dễ nén', 70]].map(([n, p], i) => `<g transform="translate(${50 + i * 180},20)">${i === 0 ? `<rect x="10" y="60" width="80" height="60" rx="4" fill="#c99a6a" stroke="#7a5a2b" stroke-width="3"/>` : `<rect x="30" y="20" width="40" height="160" rx="5" fill="#fff" stroke="#5b8fb0" stroke-width="3"/>${i === 1 ? `<rect x="33" y="${36 + p}" width="34" height="${141 - p}" fill="#7cc4f5" opacity=".7"/>` : Array.from({ length: 8 }, (_, k) => `<circle cx="${40 + (k * 9) % 22}" cy="${40 + p + (k * 13) % (130 - p)}" r="3" fill="#bbb"/>`).join('')}<rect x="24" y="${26 + p}" width="52" height="10" rx="3" fill="#4a4f55"/><rect x="46" y="${-10 + p}" width="8" height="36" fill="#8e949c"/><rect x="45" y="180" width="10" height="12" fill="#e23b3b"/>`}${T(50, 220, n, 14)}</g>`).join('')}`, 'syrart');
  };

  /* ===== Bài 11 ===== */
  ART.oxygenWhere = function () {
    const fish = `<path d="M-30 0 q20 -24 46 0 q-26 24 -46 0z" fill="#f5a623" stroke="#a65a00" stroke-width="2"/><path d="M16 0 l16 -12 v24z" fill="#f5a623"/><circle cx="-18" cy="-3" r="3" fill="#1f2459"/>`;
    return svg('0 0 660 230', `${bg(660, 230, '#fff')}
      ${panel(10, 10, 205, 210, '#e9f6ff')}${at(80, 140, .55, kid('#3fa7f0'))}<g class="float">${[0, 1, 2].map(k => `<circle cx="${140 + k * 20}" cy="${70 + k * 14}" r="9" fill="#fff" stroke="#9ccaf9" stroke-width="2"/>${T(140 + k * 20, 74 + k * 14, 'O', 10, '#3b7be3')}`).join('')}</g>${T(112, 206, 'Trong không khí', 15)}
      ${panel(228, 10, 205, 210, '#cfe9f7')}<rect x="238" y="50" width="185" height="140" rx="8" fill="#7cc4f5" opacity=".6"/>${at(320, 120, 1.1, fish)}<g class="rise">${[0, 1].map(k => `<circle cx="${280 + k * 16}" cy="${110 - k * 20}" r="5" fill="#fff"/>`).join('')}</g>${T(330, 206, 'Trong nước', 15)}
      ${panel(446, 10, 205, 210, '#d8b48a')}${Array.from({ length: 12 }, (_, k) => `<circle cx="${466 + (k * 37) % 170}" cy="${50 + (k * 29) % 120}" r="${5 + k % 4}" fill="#f6ead8"/>`).join('')}<path d="M500 120 q20 -30 50 -10 q30 20 50 -6" stroke="#e07a9a" stroke-width="10" fill="none" stroke-linecap="round"/>${T(548, 206, 'Trong đất xốp', 15, '#fff')}`, 'o2where');
  };
  ART.oxygenRole = function () {
    const bed = `<rect x="-80" y="10" width="160" height="16" rx="6" fill="#c7ccd2"/><rect x="-80" y="-6" width="160" height="18" rx="8" fill="#fff" stroke="#9aa0a6" stroke-width="2"/><circle cx="-60" cy="-12" r="14" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2"/><path d="M-50 -8 q30 0 40 -30" stroke="#7cc4f5" stroke-width="4" fill="none"/><rect x="40" y="-80" width="30" height="76" rx="12" fill="#2fae7a" stroke="#1a6a4a" stroke-width="3"/>${T(55, -40, 'O₂', 14, '#fff')}`;
    const fire = `<path d="M-40 30 h80" stroke="#6c727a" stroke-width="8"/><path d="M-30 30 q-20 -40 0 -70 q6 24 18 12 q12 -12 2 -40 q40 30 20 98z" fill="#ff8a3a"/><path d="M-14 30 q-8 -20 6 -36 q4 14 12 6 q8 18 -4 30z" fill="#ffd54a"/>`;
    return svg('0 0 620 240', `${bg(620, 240, '#fff')}${panel(10, 10, 295, 220, '#e9f3ff')}${at(160, 130, 1, bed)}${T(160, 216, 'Oxygen cần cho sự hô hấp', 15)}${panel(315, 10, 295, 220, '#fff1e6')}${at(462, 120, 1.2, fire)}${T(462, 216, 'Oxygen cần cho sự cháy', 15)}`, 'o2role');
  };
  ART.airPie = function () {
    const arc = (a0, a1, c) => { const r = 110, cx = 170, cy = 140, p = a => [cx + r * Math.cos(a), cy + r * Math.sin(a)], [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1}z" fill="${c}" stroke="#fff" stroke-width="3"/>`; };
    const s = -Math.PI / 2, f = x => s + x * Math.PI * 2;
    return svg('0 0 600 280', `${bg(600, 280, '#fff')}${arc(f(0), f(.78), '#3b7be3')}${arc(f(.78), f(.99), '#2fae7a')}${arc(f(.99), f(1), '#f5a623')}
      ${[['78%', 'Nitrogen', '#3b7be3'], ['21%', 'Oxygen', '#2fae7a'], ['1%', 'Khí khác', '#f5a623']].map(([a, b, c], i) => `<rect x="330" y="${60 + i * 60}" width="26" height="26" rx="6" fill="${c}"/>${T(370, 82 + i * 60, a, 22, c, 'start')}${T(430, 82 + i * 60, b, 17, '#1f2459', 'start')}`).join('')}${T(430, 216, '(carbon dioxide, hơi nước...)', 13, '#4a4f86', 'start', 700)}`, 'airpie');
  };
  ART.airPollution = function () {
    const volcano = `<path d="M-60 40 L-14 -30 h28 L60 40z" fill="#8a5a3a"/><path d="M-14 -30 q14 10 28 0 l-6 24 q-8 6 -16 0z" fill="#e23b3b"/><g class="rise"><circle cx="0" cy="-50" r="16" fill="#6c727a" opacity=".7"/><circle cx="14" cy="-70" r="20" fill="#6c727a" opacity=".55"/></g>`;
    const forest = `${[-36, 0, 36].map(x => `<path d="M${x} 40 v-20" stroke="#5a3a1a" stroke-width="5"/><path d="M${x - 18} 20 l18 -46 l18 46z" fill="#3d8b2f"/>`).join('')}<path d="M-30 30 q-10 -30 6 -46 q4 16 12 8 q10 -14 0 -30 q34 28 14 68z" fill="#ff8a3a" opacity=".9"/><g class="rise"><circle cx="10" cy="-50" r="16" fill="#6c727a" opacity=".55"/></g>`;
    const exhaust = `<g transform="scale(.9)">${car('#3fa7f0')}</g><g class="rise">${[0, 1, 2].map(k => `<circle cx="${-56 - k * 12}" cy="${6 - k * 8}" r="${6 + k * 3}" fill="#5b5f66" opacity=".55"/>`).join('')}</g>`;
    const factory = `<rect x="-50" y="-10" width="100" height="50" fill="#9aa0a6" stroke="#4a4f55" stroke-width="2"/><rect x="20" y="-50" width="16" height="40" fill="#6c727a"/><rect x="-10" y="-40" width="14" height="30" fill="#6c727a"/><g class="rise">${[0, 1, 2].map(k => `<circle cx="${28 + k * 8}" cy="${-60 - k * 16}" r="${10 + k * 4}" fill="#3b3f45" opacity=".55"/>`).join('')}</g>`;
    return svg('0 0 700 200', `${bg(700, 200, '#fff')}${grid([['Núi lửa phun', volcano, '#fff1e6'], ['Cháy rừng', forest, '#fff1e6'], ['Khí thải ô tô', exhaust, '#f1f2f5'], ['Khí thải nhà máy', factory, '#f1f2f5']], 4, 175, 200)}`, 'pollution');
  };
  ART.protectAir = function () {
    const tree = `<g transform="scale(.6)">${B.tree()}</g>`;
    const bus = `<rect x="-60" y="-26" width="120" height="50" rx="10" fill="#f5c518" stroke="#a88a00" stroke-width="3"/>${[-44, -16, 12, 40].map(x => `<rect x="${x - 10}" y="-18" width="22" height="18" rx="3" fill="#bfe6ff"/>`).join('')}<circle cx="-36" cy="26" r="10" fill="#2b2d33"/><circle cx="36" cy="26" r="10" fill="#2b2d33"/>`;
    const solar = `<circle cx="-30" cy="-30" r="16" fill="#ffd54a"/><rect x="-20" y="0" width="70" height="36" fill="#1f6fa8" stroke="#0f3f68" stroke-width="2" transform="skewX(-20)"/><path d="M40 -40 v70 M40 -40 l-20 -10 M40 -40 l20 -10 M40 -40 l0 22" stroke="#9aa0a6" stroke-width="4"/>`;
    const bin = `<path d="M-26 -30 h52 l-6 66 h-40z" fill="#5cb85c" stroke="#2e7d32" stroke-width="3"/><rect x="-32" y="-40" width="64" height="12" rx="4" fill="#2e7d32"/>${T(0, 10, '♻', 26, '#fff')}`;
    return svg('0 0 700 200', `${bg(700, 200, '#eaf7e6')}${grid([['Trồng cây xanh', tree], ['Đi xe công cộng', bus], ['Dùng năng lượng sạch', solar], ['Xử lí rác thải', bin]], 4, 175, 200)}`, 'protectair');
  };
})();
