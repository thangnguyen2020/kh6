/* Hình minh hoạ chi tiết – Trái Đất và bầu trời (Bài 52–55) */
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
  const stars = (w, h, n, seed) => Array.from({ length: n }, (_, k) => { const x = (k * 97 + (seed || 0) * 31) % w, y = (k * 53 + (seed || 0) * 17) % h; return `<circle cx="${x}" cy="${y}" r="${k % 5 ? 1.3 : 2.2}" fill="#fff" opacity="${k % 3 ? .7 : 1}"/>`; }).join('');

  /* ---- Biểu tượng bầu trời dùng chung ---- */
  const S = {};
  S.sun = r => { r = r || 30; return `<g><circle r="${r * 1.5}" fill="#ffd84a" opacity=".25"/>${Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return `<path d="M${(Math.cos(a) * (r + 5)).toFixed(1)} ${(Math.sin(a) * (r + 5)).toFixed(1)} L${(Math.cos(a) * (r + 16)).toFixed(1)} ${(Math.sin(a) * (r + 16)).toFixed(1)}" stroke="#f5a623" stroke-width="4" stroke-linecap="round"/>`; }).join('')}<circle r="${r}" fill="#ffd84a" stroke="#f5a623" stroke-width="3"/></g>`; };
  S.earth = (r, ang) => { r = r || 40; return `<g><circle r="${r}" fill="#3fa7f0"/><g transform="rotate(${ang || 0})"><path d="M${-r * .5} ${-r * .3} q${r * .4} ${-r * .4} ${r * .7} 0 q${r * .2} ${r * .5} ${-r * .3} ${r * .6} q${-r * .4} ${r * .1} ${-r * .4} ${-r * .6}z M${r * .2} ${r * .4} q${r * .3} ${-r * .1} ${r * .4} ${r * .2} q${-r * .1} ${r * .3} ${-r * .4} ${r * .1}z" fill="#5cb85c"/></g><circle r="${r}" fill="none" stroke="#1f6fa8" stroke-width="2"/></g>`; };
  S.moon = r => { r = r || 16; return `<g><circle r="${r}" fill="#e3e3dc" stroke="#9a9a90" stroke-width="2"/><circle cx="${-r * .3}" cy="${-r * .2}" r="${r * .2}" fill="#c9c9bf"/><circle cx="${r * .35}" cy="${r * .3}" r="${r * .15}" fill="#c9c9bf"/></g>`; };
  // Hình Mặt Trăng nhìn thấy: p = 0 không Trăng, 0.5 Trăng tròn, 1 lại không Trăng
  S.phase = (p, r) => {
    r = r || 40; p = ((p % 1) + 1) % 1; const wax = p <= .5, q = wax ? p * 2 : (1 - p) * 2; // q: 0 không trăng → 1 tròn
    const rx = Math.abs(Math.cos(q * Math.PI)) * r, sweep = q < .5 ? 0 : 1;
    const lit = q < .02 ? '' : q > .98 ? `<circle r="${r}" fill="#fff6c8"/>` : `<path d="M0 ${-r} A${r} ${r} 0 0 1 0 ${r} A${rx.toFixed(1)} ${r} 0 0 ${sweep} 0 ${-r}z" fill="#fff6c8" transform="${wax ? '' : 'scale(-1,1)'}"/>`;
    return `<g><circle r="${r}" fill="#3a3f5c"/>${lit}<circle r="${r}" fill="none" stroke="#8a8fb0" stroke-width="1.5"/></g>`;
  };
  S.PLANETS = [
    ['Thuỷ tinh', 7, '#b5a7a0', .39, 88, 'Gần Mặt Trời nhất, rất nóng ban ngày'],
    ['Kim tinh', 11, '#e8c37a', .72, 225, 'Sáng nhất trên bầu trời (sao Hôm, sao Mai)'],
    ['Trái Đất', 12, '#3fa7f0', 1, 365, 'Hành tinh có sự sống của chúng ta'],
    ['Hoả tinh', 9, '#d9643a', 1.52, 687, 'Hành tinh đỏ, một ngày gần bằng ngày Trái Đất'],
    ['Mộc tinh', 30, '#d8a878', 5.20, 4335, 'Hành tinh lớn nhất, khí khổng lồ'],
    ['Thổ tinh', 26, '#e6cf8f', 9.54, 10759, 'Có vành đai rất đẹp'],
    ['Thiên Vương tinh', 18, '#8fd6dc', 19.2, 30687, 'Khí khổng lồ màu xanh nhạt, rất lạnh'],
    ['Hải Vương tinh', 17, '#3b6fd6', 30.07, 60190, 'Xa Mặt Trời nhất, rất lạnh']];
  S.planet = (i, r) => { const [, rr, c] = S.PLANETS[i]; r = r || rr; return `<g>${i === 5 ? `<ellipse rx="${r * 1.9}" ry="${r * .45}" fill="none" stroke="#c9a95a" stroke-width="${Math.max(2, r * .18)}"/>` : ''}<circle r="${r}" fill="${c}"/>${i === 4 ? `<path d="M${-r} ${-r * .3} H${r} M${-r * .95} ${r * .25} H${r * .95}" stroke="#a8743e" stroke-width="${r * .14}" opacity=".6"/><circle cx="${r * .35}" cy="${r * .4}" r="${r * .16}" fill="#c0392b" opacity=".7"/>` : ''}${i === 2 ? `<path d="M${-r * .5} ${-r * .2} q${r * .4} ${-r * .5} ${r * .7} 0 q${-r * .2} ${r * .5} ${-r * .7} 0z" fill="#5cb85c"/>` : ''}${i === 5 ? `<path d="M${-r * 1.9} 0 A${r * 1.9} ${r * .45} 0 0 0 ${r * 1.9} 0" fill="none" stroke="#c9a95a" stroke-width="${Math.max(2, r * .18)}"/>` : ''}</g>`; };
  S.comet = () => `<g><path d="M0 0 L-120 -40 L-110 -10 L-130 10 z" fill="#bfe3ff" opacity=".7"/><path d="M0 0 L-90 -22 L-90 8 z" fill="#fff" opacity=".8"/><circle r="10" fill="#fff" stroke="#9ad1f5" stroke-width="3"/></g>`;
  S.dipper = () => { const p = [[-90, -10], [-55, -20], [-25, -12], [0, 0], [10, 34], [56, 40], [64, 4]]; return `<g><path d="M${p.map(q => q.join(' ')).join(' L')} L${p[3].join(' ')}" stroke="#9ad1f5" stroke-width="2" fill="none" stroke-dasharray="4 4"/>${p.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff8c8"/>`).join('')}</g>`; };
  S.galaxy = (rot, r) => { r = r || 140; const arms = [0, 90, 180, 270].map(a => { let d = ''; for (let t = 0; t <= 1.001; t += .05) { const ang = (a + t * 300) * Math.PI / 180, rr = 14 + t * r; d += (t ? ' L' : 'M') + (Math.cos(ang) * rr).toFixed(1) + ' ' + (Math.sin(ang) * rr * .9).toFixed(1); } return `<path d="${d}" stroke="#cdd8ff" stroke-width="${r * .14}" stroke-linecap="round" fill="none" opacity=".35"/><path d="${d}" stroke="#ffffff" stroke-width="${r * .04}" stroke-linecap="round" fill="none" opacity=".7"/>`; }).join('');
    const dots = Array.from({ length: 70 }, (_, k) => { const t = (k * 37 % 100) / 100, a = (k % 4) * 90 + t * 300 + (k * 13 % 20) - 10, rr = 14 + t * r; const ang = a * Math.PI / 180; return `<circle cx="${(Math.cos(ang) * rr).toFixed(1)}" cy="${(Math.sin(ang) * rr * .9).toFixed(1)}" r="${k % 6 ? 1.4 : 2.4}" fill="#fff"/>`; }).join('');
    return `<g transform="rotate(${rot || 0})"><circle r="${r * .3}" fill="#fff3c8" opacity=".35"/>${arms}${dots}<circle r="${r * .12}" fill="#fff6d8"/></g>`; };
  S.kid = K;
  window.ART_SKY = S;

  /* ===== Bài 52 ===== */
  ART.sunPath = function () {
    const pts = [[90, 230], [180, 120], [360, 60], [540, 120], [630, 230]];
    return svg('0 0 720 300', `<defs><linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ad1f5"/><stop offset="1" stop-color="#fff3d8"/></linearGradient></defs><rect width="720" height="300" rx="18" fill="url(#skyg)"/><rect y="240" width="720" height="60" fill="#a8d98a"/>
      <path d="M90 240 Q360 -60 630 240" stroke="#f5a623" stroke-width="3" stroke-dasharray="8 7" fill="none"/>${pts.map(([x, y], i) => at(x, y, i === 2 ? .8 : .55, S.sun(26))).join('')}${arrow(250, 90, 300, 70, '#c2477e', 4)}${arrow(420, 70, 470, 90, '#c2477e', 4)}
      ${at(360, 250, .7, K('#5cb85c'))}${lab(90, 280, 'Đông: Mặt Trời mọc', 14)}${lab(630, 280, 'Tây: Mặt Trời lặn', 14)}${lab(360, 110, 'Buổi trưa', 13)}`, 'skySun');
  };
  ART.apparentMotion = function () {
    const chair = `<rect x="-36" y="-10" width="72" height="14" rx="6" fill="#c2477e"/><rect x="-30" y="-60" width="60" height="50" rx="10" fill="#e870a8"/><path d="M0 4 V40 M-30 44 H30" stroke="#6c727a" stroke-width="6"/>`;
    return svg('0 0 720 300', `${bg(720, 300, '#f6f9ff')}<ellipse cx="360" cy="160" rx="250" ry="100" fill="none" stroke="#c9d4ff" stroke-width="3" stroke-dasharray="8 6"/>
      ${at(360, 200, 1, chair)}${at(360, 150, .7, K('#f5a623'))}<path d="M330 250 A40 14 0 1 0 390 250" stroke="#2f9e44" stroke-width="4" fill="none"/><path d="M390 250 l-6 -10 l12 2z" fill="#2f9e44"/>
      <text x="110" y="170" font-size="40">🌳</text><text x="560" y="170" font-size="40">🏠</text><text x="330" y="70" font-size="38">🚪</text><text x="330" y="290" font-size="0">.</text>
      ${arrow(150, 100, 210, 70, '#c2477e', 4)}${arrow(570, 230, 510, 258, '#c2477e', 4)}
      ${lab(360, 30, 'Em tự quay: thấy đồ vật quay ngược lại', 15)}${lab(130, 260, 'Chuyển động "nhìn thấy"', 13, '#c2477e')}${lab(590, 60, 'Em quay mới là chuyển động thực', 13, '#2f9e44')}`, 'skyChair');
  };
  ART.earthRotation = function () {
    return svg('0 0 720 300', `${bg(720, 300, '#11163a')}${stars(720, 300, 40)}${at(110, 150, 1.2, S.sun(34))}${[0, 1, 2, 3, 4].map(k => arrow(180, 90 + k * 30, 300, 90 + k * 30, '#ffd84a', 2)).join('')}
      <g transform="translate(430,150)">${S.earth(100, 10)}<path d="M0 -100 A100 100 0 0 1 0 100 z" fill="#0b1030" opacity=".6"/><path d="M-14 -130 L14 130" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/><path d="M-90 -120 q90 -40 180 0" stroke="#ffd84a" stroke-width="4" fill="none"/><path d="M90 -120 l-12 -10 l2 16z" fill="#ffd84a"/></g>
      ${lab(370, 280, 'Nửa sáng: ban ngày', 14)}${lab(540, 40, 'Quay từ Tây sang Đông', 14)}${lab(610, 280, 'Nửa tối: ban đêm', 14)}${T(640, 160, '24 giờ', 20, '#ffd84a')}${T(640, 184, '1 vòng', 15, '#fff')}`, 'skyRot');
  };
  ART.celestialBodies = function () {
    const it = [['Sao: tự phát sáng (Mặt Trời)', S.sun(30), '#fff8e0'], ['Hành tinh: quay quanh sao', `${at(-40, 0, .5, S.sun(26))}<ellipse rx="56" ry="20" fill="none" stroke="#9aa0b8" stroke-dasharray="4 4"/>${at(46, 12, 1, S.earth(14))}`, '#eef4ff'],
      ['Vệ tinh: quay quanh hành tinh', `${at(0, 0, 1, S.earth(28))}<ellipse rx="56" ry="22" fill="none" stroke="#9aa0b8" stroke-dasharray="4 4"/>${at(50, -12, 1, S.moon(10))}`, '#eef4ff'],
      ['Sao chổi: hình như cái chổi', at(40, 10, .7, S.comet()), '#151a3f'], ['Chòm sao Gấu Lớn', at(0, -6, .8, S.dipper()), '#151a3f']];
    return svg('0 0 720 420', `${bg(720, 420, '#fffaf0')}${grid(it.slice(0, 3), 3, 240, 210)}<g transform="translate(120,210)">${grid(it.slice(3), 2, 240, 210)}</g>`, 'skyBodies');
  };
  ART.sundial = function () {
    return svg('0 0 720 300', `${bg(720, 300, '#fffaf0')}<rect y="230" width="720" height="70" fill="#a8d98a"/>${at(620, 70, .8, S.sun(26))}
      <g transform="translate(320,200)"><ellipse rx="160" ry="44" fill="#fff" stroke="#a8743e" stroke-width="4"/>${Array.from({ length: 13 }, (_, k) => { const a = Math.PI + k * Math.PI / 12; return `<path d="M${(Math.cos(a) * 130).toFixed(1)} ${(Math.sin(a) * 34).toFixed(1)} L${(Math.cos(a) * 150).toFixed(1)} ${(Math.sin(a) * 40).toFixed(1)}" stroke="#4a4f86" stroke-width="2"/>`; }).join('')}
      <path d="M0 0 L-150 22" stroke="#555" stroke-width="10" opacity=".35" stroke-linecap="round"/><path d="M0 0 L40 -90" stroke="#6c727a" stroke-width="5"/><circle r="5" fill="#1f2459"/></g>
      ${lab(150, 40, 'Bóng kim chỉ giờ', 15)}${lab(420, 80, 'Kim nghiêng theo vĩ độ (Hà Nội 21°)', 14)}${lab(320, 280, 'Mặt đồng hồ chia 24 vạch, mỗi giờ 15°', 14)}`, 'skyDial');
  };

  /* ===== Bài 53 ===== */
  ART.moonLight = function () {
    return svg('0 0 720 260', `${bg(720, 260, '#11163a')}${stars(720, 260, 30, 2)}${at(90, 130, 1.1, S.sun(36))}${arrow(160, 130, 380, 130, '#ffd84a', 3)}${arrow(160, 100, 380, 112, '#ffd84a', 2)}${arrow(160, 160, 380, 148, '#ffd84a', 2)}
      <g transform="translate(420,130)"><circle r="34" fill="#3a3f5c"/><path d="M0 -34 A34 34 0 0 0 0 34 z" fill="#fff6c8"/></g>${arrow(440, 150, 580, 190, '#fff6c8', 2)}${at(630, 200, 1, S.earth(40))}
      ${T(90, 210, 'Mặt Trời', 15, '#fff')}${T(420, 200, 'Mặt Trăng', 15, '#fff')}${T(630, 255, 'Trái Đất', 15, '#fff')}${lab(420, 36, 'Mặt Trăng phản chiếu ánh sáng mặt trời', 14)}`, 'moonLight');
  };
  ART.moonPhases = function () {
    const ps = [[0, 'Không Trăng'], [.125, 'Lưỡi liềm'], [.25, 'Bán nguyệt'], [.375, 'Trăng khuyết'], [.5, 'Trăng tròn'], [.625, 'Trăng khuyết'], [.75, 'Bán nguyệt'], [.875, 'Lưỡi liềm']];
    return svg('0 0 720 220', `${bg(720, 220, '#11163a')}${stars(720, 220, 24, 5)}${ps.map(([p, n], i) => `${at(52 + i * 88, 90, 1, S.phase(p, 32))}${T(52 + i * 88, 150, n, 12, '#fff')}${T(52 + i * 88, 170, 'ngày ' + Math.round(p * 29.5 + 1), 11, '#9ad1f5')}`).join('')}${T(360, 205, 'Từ không Trăng đến Trăng tròn khoảng 2 tuần, rồi 2 tuần nữa lại không Trăng', 13, '#ffd84a')}`, 'moonPh');
  };
  ART.moonOrbit = function () {
    const pos = Array.from({ length: 8 }, (_, k) => { const a = Math.PI - k * Math.PI / 4, x = 420 + Math.cos(a) * 150, y = 150 + Math.sin(a) * 110; return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><circle r="16" fill="#3a3f5c"/><path d="M0 -16 A16 16 0 0 0 0 16 z" fill="#fff6c8"/></g>`; }).join('');
    return svg('0 0 720 300', `${bg(720, 300, '#11163a')}${stars(720, 300, 30, 7)}${[0, 1, 2, 3, 4].map(k => arrow(20, 60 + k * 45, 120, 60 + k * 45, '#ffd84a', 2)).join('')}${T(70, 285, 'Ánh sáng mặt trời', 13, '#ffd84a')}
      <ellipse cx="420" cy="150" rx="150" ry="110" fill="none" stroke="#6f78b0" stroke-dasharray="6 6"/>${at(420, 150, 1, S.earth(30))}${pos}
      ${T(230, 140, 'Trăng non', 13, '#fff')}${T(610, 140, 'Trăng tròn', 13, '#fff')}${T(420, 30, 'Bán nguyệt', 13, '#fff')}${T(420, 288, 'Bán nguyệt', 13, '#fff')}${lab(590, 24, 'Trăng quay quanh Trái Đất ~1 tháng', 12)}`, 'moonOrb');
  };
  ART.moonBox = function () {
    const oct = Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4 + Math.PI / 8; return `${(Math.cos(a) * 120).toFixed(1)},${(Math.sin(a) * 120).toFixed(1)}`; }).join(' ');
    const holes = Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4, x = Math.cos(a) * 111, y = Math.sin(a) * 111; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${k === 4 ? '#ffd84a' : '#1f2459'}"/>${T((Math.cos(a) * 140).toFixed(1), (Math.sin(a) * 140 + 5).toFixed(1), String(k + 1), 14, '#4a4f86')}`; }).join('');
    return svg('0 0 720 320', `${bg(720, 320, '#f6f9ff')}<g transform="translate(260,160)"><polygon points="${oct}" fill="#2d2d3a" stroke="#8a5a2b" stroke-width="10"/>${holes}${at(0, 0, 1, S.moon(20))}<path d="M-180 0 H-120" stroke="#ffd84a" stroke-width="12" opacity=".7"/></g>${at(80, 160, .8, `<rect x="-40" y="-14" width="60" height="28" rx="6" fill="#3b5f8f"/><path d="M20 -14 L40 -22 V22 L20 14z" fill="#5b8fb0"/>`)}
      ${lab(560, 70, 'Hộp bìa tám cạnh, tối bên trong', 14)}${lab(560, 120, 'Quả bóng nhỏ treo giữa: Mặt Trăng', 14)}${lab(560, 170, 'Đèn pin chiếu vào 1 lỗ: Mặt Trời', 14)}${lab(560, 220, 'Nhìn qua các lỗ còn lại', 14)}${lab(560, 270, 'thấy các pha của Mặt Trăng', 14)}`, 'moonBox');
  };

  /* ===== Bài 54 ===== */
  ART.solarSystem = function () {
    const X = [140, 180, 225, 270, 370, 470, 570, 650], R = [7, 11, 12, 9, 30, 24, 17, 16];
    const body = S.PLANETS.map((p, i) => `${at(X[i], 140, 1, S.planet(i, R[i]))}${T(X[i], i % 2 ? 200 : 96, p[0], 12, '#fff')}`).join('');
    return svg('0 0 720 240', `${bg(720, 240, '#0e1330')}${stars(720, 240, 40, 3)}<circle cx="-60" cy="140" r="150" fill="#ffd84a"/><circle cx="-60" cy="140" r="170" fill="#ffd84a" opacity=".25"/>${T(40, 230, 'Mặt Trời', 14, '#1f2459')}${Array.from({ length: 24 }, (_, k) => `<circle cx="${312 + (k * 7) % 24}" cy="${40 + k * 8}" r="1.6" fill="#b0a090"/>`).join('')}${T(320, 30, 'vành đai tiểu hành tinh', 11, '#c9b9a0')}${body}`, 'ssys');
  };
  ART.planetTable = function () {
    const rows = S.PLANETS.map((p, i) => { const y = 64 + i * 30; return `${at(50, y - 6, 1, S.planet(i, Math.min(12, Math.max(6, p[1] * .4))))}${T(80, y, p[0], 14, '#1f2459', 'start')}${T(330, y, String(p[3]).replace('.', ','), 14)}${T(480, y, p[4].toLocaleString('vi-VN').replace(/,/g, '.') + ' ngày', 14)}${T(630, y, i < 4 ? 'Vòng trong' : 'Vòng ngoài', 13, i < 4 ? '#c0392b' : '#1f6fa8')}`; }).join('');
    return svg('0 0 720 320', `${bg(720, 320, '#fff')}<rect x="20" y="20" width="680" height="30" rx="8" fill="#eef0fb"/>${T(110, 41, 'Hành tinh', 14, '#4a4f86')}${T(330, 41, 'Cách Mặt Trời (AU)', 14, '#4a4f86')}${T(480, 41, 'Quay quanh Mặt Trời', 14, '#4a4f86')}${T(630, 41, 'Nhóm', 14, '#4a4f86')}${rows}<path d="M20 167 H700" stroke="#dfe2f5" stroke-width="2"/>${T(360, 312, '1 AU (đơn vị thiên văn) ≈ 150 triệu km = khoảng cách Trái Đất – Mặt Trời', 12, '#7a7f9a')}`, 'ptable');
  };
  ART.innerOuter = function () {
    const row = (from, x0, gap, sc) => S.PLANETS.slice(from, from + 4).map((p, k) => `${at(x0 + k * gap, 120, sc, S.planet(from + k))}${T(x0 + k * gap, k % 2 ? 206 : 190, p[0], 12)}`).join('');
    return svg('0 0 720 260', `${bg(720, 260, '#fffaf0')}${panel(14, 14, 300, 232, '#fff1ec')}${panel(330, 14, 376, 232, '#eef4ff')}${T(164, 44, 'Vòng trong: đất đá, kim loại', 15, '#c0392b')}${row(0, 60, 70, 1.2)}${T(164, 228, 'Gần Mặt Trời, nóng', 14)}
      ${T(518, 44, 'Vòng ngoài: khí khổng lồ', 15, '#1f6fa8')}${row(4, 380, 92, 1)}${T(518, 228, 'Xa Mặt Trời, lạnh', 14)}`, 'inout');
  };
  ART.sunWarning = function () {
    return svg('0 0 720 280', `${bg(720, 280, '#fff8f0')}${panel(14, 14, 300, 252, '#ffecec')}${at(90, 90, .8, S.sun(30))}${at(240, 170, .7, K('#5cb85c'))}<circle cx="90" cy="90" r="52" fill="none" stroke="#c0392b" stroke-width="8"/><path d="M53 53 L127 127" stroke="#c0392b" stroke-width="8"/>${T(164, 250, 'KHÔNG nhìn thẳng Mặt Trời!', 15, '#c0392b')}
      ${panel(330, 14, 376, 252, '#f6f9ff')}${at(400, 70, .6, S.sun(30))}<path d="M430 90 L520 150" stroke="#ffd84a" stroke-width="3"/><rect x="520" y="110" width="160" height="100" fill="#e8c07a" stroke="#a8743e" stroke-width="3"/><circle cx="524" cy="150" r="3" fill="#1f2459"/><rect x="676" y="118" width="8" height="84" fill="#fff8d8" stroke="#c9a000"/><circle cx="672" cy="160" r="16" fill="#ffd84a"/><circle cx="668" cy="156" r="2.5" fill="#333"/><circle cx="676" cy="166" r="2" fill="#333"/>
      ${lab(518, 244, 'Hộp lỗ kim: ảnh Mặt Trời in lên giấy nến', 13)}`, 'sunWarn');
  };

  /* ===== Bài 55 ===== */
  ART.milkyWay = function () {
    return svg('0 0 720 300', `<defs><linearGradient id="mwg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#cdd8ff" stop-opacity="0"/><stop offset=".5" stop-color="#e8edff" stop-opacity=".55"/><stop offset="1" stop-color="#cdd8ff" stop-opacity="0"/></linearGradient></defs>${bg(720, 300, '#0b0f2a')}${stars(720, 300, 80, 9)}
      <path d="M-20 300 Q300 120 740 0 L740 90 Q340 210 -20 330z" fill="url(#mwg)"/>${Array.from({ length: 60 }, (_, k) => { const t = k / 60, x = t * 720, y = 300 - t * 260 + ((k * 29) % 40) - 20; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${k % 4 ? 1 : 1.8}" fill="#fff"/>`; }).join('')}
      <path d="M0 270 l60 -30 l50 20 l70 -40 l60 30 l80 -20 l90 30 l60 -10 l80 20 l70 -30 l100 30 V300 H0z" fill="#05071a"/>${lab(470, 70, 'Dải Ngân Hà: như dòng sông bạc', 14)}`, 'mway');
  };
  ART.galaxyMap = function () {
    const ang = 200 * Math.PI / 180, rr = 14 + .62 * 140, sx = Math.cos(ang) * rr, sy = Math.sin(ang) * rr * .9;
    return svg('0 0 720 320', `${bg(720, 320, '#0b0f2a')}${stars(720, 320, 50, 4)}<g transform="translate(300,160)">${S.galaxy(0, 140)}<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="7" fill="#ffd84a" stroke="#fff" stroke-width="2"/></g>
      <path d="M${(300 + sx).toFixed(1)} ${(160 + sy).toFixed(1)} L560 250" stroke="#ffd84a" stroke-width="2"/>${lab(590, 262, 'Hệ Mặt Trời ở đây!', 14)}${lab(590, 60, 'Hình xoắn ốc, 4 vòng xoắn', 14)}${lab(590, 110, 'Đường kính ~100 000 năm ánh sáng', 13)}${lab(590, 160, 'Cách tâm ~26 000 năm ánh sáng', 13)}`, 'gmap');
  };
  ART.galaxyCoin = function () {
    return svg('0 0 720 260', `${bg(720, 260, '#fffaf0')}${panel(14, 14, 220, 232, '#fff8e0')}<circle cx="124" cy="120" r="44" fill="#e8c37a" stroke="#a8743e" stroke-width="5"/>${T(124, 128, '🪙', 30)}${T(124, 220, 'Hệ Mặt Trời = đồng xu', 15)}
      ${T(260, 130, '⟶', 40, '#c2477e')}${panel(290, 14, 416, 232, '#eef4ff')}<path d="M330 160 q40 -90 140 -70 q60 -60 140 -10 q60 20 40 80 q-20 70 -120 60 q-60 20 -110 -10 q-80 0 -90 -50z" fill="#9ad18a" stroke="#4a8a3a" stroke-width="3"/>${T(498, 220, 'Ngân Hà = cả một lục địa!', 15)}`, 'gcoin');
  };
  ART.galaxyPinwheel = function () {
    return svg('0 0 720 280', `${bg(720, 280, '#f6f9ff')}<g transform="translate(240,130)"><circle r="100" fill="#0e1340"/><g class="spin-sec">${S.galaxy(0, 90)}</g></g><path d="M240 230 V280" stroke="#8a5a2b" stroke-width="6"/>
      <g class="vdrift0"><path d="M420 100 h70 M410 130 h90 M420 160 h70" stroke="#9ad1f5" stroke-width="5" stroke-linecap="round"/></g>${lab(560, 60, 'Vẽ Ngân Hà xoắn trên bìa xanh thẫm', 13)}${lab(560, 210, 'Thổi gió: Ngân Hà quay!', 14)}`, 'gpin');
  };
  ART.observatory = function () {
    const dome = `<rect x="-60" y="0" width="120" height="80" fill="#e9eef5" stroke="#9aa0a6" stroke-width="3"/><path d="M-66 0 A66 66 0 0 1 66 0z" fill="#cfd6e0" stroke="#9aa0a6" stroke-width="3"/><rect x="-10" y="-62" width="20" height="62" fill="#2d2d3a"/><path d="M0 -40 L40 -90" stroke="#555" stroke-width="10"/>`;
    const it = [['Đài thiên văn Hoà Lạc (Hà Nội)', at(0, 0, .8, dome), '#0e1340'], ['Đài thiên văn Nha Trang', at(0, 0, .8, dome), '#0e1340']];
    return svg('0 0 720 260', `${bg(720, 260, '#fffaf0')}${grid(it, 2, 360, 260)}`, 'obs');
  };
})();
