/* Hình minh hoạ chi tiết – Bài 8 (nhiệt độ) */
(function () {
  'use strict';
  const ART = window.ART; let uid = 0;
  const f1 = n => Math.round(n * 10) / 10;
  const svg = (vb, body, cls) => `<svg class="art ${cls || ''}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
  const T = (x, y, s, size, col, anchor, w) => `<text x="${x}" y="${y}" font-family="ui-rounded,system-ui,sans-serif" font-weight="${w || 800}" font-size="${size || 18}" fill="${col || '#1f2459'}" text-anchor="${anchor || 'middle'}">${s}</text>`;
  const label = (x, y, s, w) => `<rect x="${x - (w || 110) / 2}" y="${y - 21}" width="${w || 110}" height="30" rx="15" fill="#fff" opacity=".94" stroke="#dfe2f5"/>${T(x, y, s, 17)}`;
  ART.label = label; ART.T = T;

  /* Nhiệt kế đứng dùng chung: x,y là đỉnh ống; len chiều dài thang; v giá trị */
  function thermo(x, y, len, v, min, max, step, col, opt) {
    opt = opt || {}; const u = 'th' + (++uid);
    const Y = t => y + 14 + (1 - (t - min) / (max - min)) * len;
    let ticks = '';
    for (let t = min; t <= max + 1e-9; t += step) { const big = Math.round(t / step) % (opt.every || 2) === 0; ticks += `<line x1="${x + 14}" x2="${x + (big ? 30 : 22)}" y1="${f1(Y(t))}" y2="${f1(Y(t))}" stroke="#1f2459" stroke-width="${big ? 2 : 1}"/>${big ? T(x + 34, f1(Y(t) + 5), Math.round(t * 10) / 10, opt.fs || 13, '#1f2459', 'start', 700) : ''}`; }
    const top = Y(v);
    return `<defs><linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#eef6ff"/><stop offset="1" stop-color="#cfe3f5"/></linearGradient></defs>
      <rect x="${x - 26}" y="${y - 8}" width="${opt.plate ? 96 : 0}" height="${len + 76}" rx="12" fill="${opt.plate || 'none'}"/>
      <rect x="${x - 10}" y="${y}" width="20" height="${len + 30}" rx="10" fill="url(#${u}g)" stroke="#8fb6d1" stroke-width="2"/>
      <rect class="tcol" x="${x - 4}" y="${f1(top)}" width="8" height="${f1(y + len + 36 - top)}" fill="${col}"/>
      <circle cx="${x}" cy="${y + len + 44}" r="17" fill="${col}" stroke="#8fb6d1" stroke-width="2"/><circle cx="${x - 5}" cy="${y + len + 39}" r="5" fill="#fff" opacity=".6"/>
      <line x1="${x - 5}" y1="${y + 6}" x2="${x - 5}" y2="${y + len + 20}" stroke="#fff" stroke-width="2" opacity=".8"/>${ticks}
      ${opt.unit ? T(x + 2, y - 14, opt.unit, 16) : ''}`;
  }
  ART.thermoGauge = (o) => { o = o || {}; return svg('0 0 140 380', thermo(50, 30, 260, o.v == null ? 25 : o.v, o.min == null ? 0 : o.min, o.max == null ? 50 : o.max, o.step || 5, o.col || '#e23b3b', { unit: '°C', every: o.every || 2, plate: '#fff8ec' }), 'tg'); };

  /* 1. Thí nghiệm ba bình nước và hai bàn tay */
  ART.bowls = function (o) {
    o = o || {}; const phase = o.phase || 1;
    const bowl = (cx, fill, lbl, extra) => `<g><path d="M${cx - 90} 230 Q${cx - 88} 330 ${cx} 336 Q${cx + 88} 330 ${cx + 90} 230 Z" fill="${fill}" opacity=".85"/>
      <path d="M${cx - 96} 222 Q${cx - 94} 342 ${cx} 348 Q${cx + 94} 342 ${cx + 96} 222" fill="none" stroke="#7fa7c4" stroke-width="5"/>
      <ellipse cx="${cx}" cy="222" rx="96" ry="18" fill="none" stroke="#7fa7c4" stroke-width="5"/><ellipse cx="${cx}" cy="232" rx="88" ry="12" fill="#fff" opacity=".35"/>${extra || ''}${label(cx, 382, lbl, 140)}</g>`;
    const ice = cx => [0, 1, 2].map(k => `<rect x="${cx - 50 + k * 34}" y="${234 + (k % 2) * 6}" width="26" height="22" rx="5" fill="#eaf7ff" stroke="#9fd0ef" stroke-width="2" transform="rotate(${k * 12 - 10} ${cx - 37 + k * 34} ${245})"/>`).join('');
    const steam = cx => [0, 1, 2].map(k => `<path class="steam" style="animation-delay:${k * .5}s" d="M${cx - 30 + k * 30} 200 q-12 -20 0 -40 q12 -20 0 -40" fill="none" stroke="#c9d3df" stroke-width="5" stroke-linecap="round"/>`).join('');
    const hand = (x, y, flip, col) => `<g transform="translate(${x},${y}) scale(${flip ? -1 : 1},1)"><path d="M-22 -120 h44 v70 q14 -8 22 4 l-8 30 q-10 30 -40 40 h-18 q-24 -8 -24 -40 v-104z" fill="#f6c9a8" stroke="#c98a63" stroke-width="3"/>
      ${[-16, -4, 8].map(dx => `<line x1="${dx}" y1="-60" x2="${dx}" y2="-30" stroke="#d9a27e" stroke-width="2"/>`).join('')}<rect x="-26" y="-150" width="52" height="34" rx="8" fill="${col}"/></g>`;
    let b = `<rect width="760" height="420" rx="20" fill="#f6fbff"/><rect y="340" width="760" height="80" fill="#e9dcc8"/>`;
    b += bowl(130, '#7cc4f5', 'Nước lạnh', ice(130)) + bowl(380, '#cfe8f5', 'Nước nguội') + bowl(630, '#f5a27c', 'Nước ấm', steam(630));
    if (phase === 1) b += hand(130, 290, false, '#9ccaf9') + hand(630, 290, true, '#eaa5c4') + T(130, 60, 'Tay trái', 20) + T(630, 60, 'Tay phải', 20);
    else b += hand(345, 290, false, '#9ccaf9') + hand(415, 290, true, '#eaa5c4') + `<g>${label(220, 90, 'Thấy ấm! 🙂', 150)}${label(540, 90, 'Thấy lạnh! 🥶', 160)}</g>`;
    return svg('0 0 760 420', b, 'bowls');
  };

  /* 2. Thang Xen-xi-út: nước đá đang tan 0 °C, hơi nước đang sôi 100 °C */
  ART.celsius = function () {
    const u = 'cs' + (++uid);
    let b = `<rect width="640" height="460" rx="20" fill="#fffaf0"/>`;
    b += thermo(320, 40, 320, 100, -10, 110, 10, '#e23b3b', { every: 1, fs: 14 });
    const Y = t => 40 + 14 + (1 - (t + 10) / 120) * 320;
    b += `<line x1="150" y1="${f1(Y(0))}" x2="300" y2="${f1(Y(0))}" stroke="#3b8fd9" stroke-width="3" stroke-dasharray="8 6"/><line x1="350" y1="${f1(Y(100))}" x2="470" y2="${f1(Y(100))}" stroke="#e23b3b" stroke-width="3" stroke-dasharray="8 6"/>`;
    // cốc nước đá
    b += `<g transform="translate(40,${f1(Y(0)) - 70})"><path d="M10 20 L20 130 H110 L120 20Z" fill="#dff3ff" stroke="#7fa7c4" stroke-width="4"/>${[0, 1, 2].map(k => `<rect x="${26 + k * 28}" y="${40 + (k % 2) * 20}" width="26" height="24" rx="5" fill="#fff" stroke="#9fd0ef" stroke-width="2"/>`).join('')}<path d="M20 100 H110 L108 128 H22Z" fill="#9fd0ef" opacity=".7"/></g>`;
    b += label(100, f1(Y(0)) + 92, 'Nước đá đang tan', 170) + `<rect x="160" y="${f1(Y(0)) - 22}" width="70" height="30" rx="8" fill="#ffe58a"/>` + T(195, f1(Y(0)) - 1, '0 °C', 18);
    // nồi nước sôi
    b += `<g transform="translate(480,${f1(Y(100)) - 20})"><rect x="0" y="40" width="130" height="80" rx="10" fill="#b9c2cc" stroke="#6f7a85" stroke-width="3"/><rect x="-14" y="52" width="16" height="10" rx="4" fill="#333"/><rect x="128" y="52" width="16" height="10" rx="4" fill="#333"/>
      <rect x="4" y="44" width="122" height="14" fill="#7cc4f5"/>${[0, 1, 2, 3].map(k => `<circle class="bub" style="animation-delay:${k * .3}s" cx="${20 + k * 30}" cy="54" r="6" fill="#fff" opacity=".8"/>`).join('')}
      ${[0, 1, 2].map(k => `<path class="steam" style="animation-delay:${k * .4}s" d="M${30 + k * 35} 36 q-10 -16 0 -32 q10 -16 0 -32" fill="none" stroke="#c9d3df" stroke-width="5" stroke-linecap="round"/>`).join('')}
      <path d="M10 124 h110 l-10 24 h-90z" fill="#3a3d44"/>${[0, 1, 2].map(k => `<path d="M${30 + k * 35} 160 q-8 -14 0 -24 q8 14 0 24" fill="#ff8a3d"/>`).join('')}</g>`;
    b += label(545, f1(Y(100)) + 162, 'Hơi nước đang sôi', 180) + `<rect x="400" y="${f1(Y(100)) - 22}" width="86" height="30" rx="8" fill="#ffe58a"/>` + T(443, f1(Y(100)) - 1, '100 °C', 18);
    b += `<path d="M300 ${f1(Y(100))} q-40 ${f1((Y(0) - Y(100)) / 2)} 0 ${f1(Y(0) - Y(100))}" fill="none" stroke="#c2477e" stroke-width="3"/>` + label(232, f1((Y(0) + Y(100)) / 2), '100 phần bằng nhau', 190);
    return svg('0 0 640 460', b, 'celsius');
  };

  /* 3. Bậc thang nhiệt độ kỉ lục */
  ART.tempLadder = function () {
    const rows = [['☀️', 'Bề mặt Mặt Trời', '5500 °C', '#ff7a1a'], ['🕯️', 'Ngọn nến (cao nhất)', '1027 °C', '#ffa23d'], ['🏜️', 'Sa mạc Lút (I-ran)', '71 °C', '#f6c343'], ['🧍', 'Thân nhiệt người', '37 °C', '#f5a3c0'], ['🧊', 'Nước đá đang tan', '0 °C', '#9fd0ef'], ['🐧', 'Trạm Vô-xtốc, Nam Cực', '−89 °C', '#5b8fd9']];
    let b = `<rect width="560" height="420" rx="20" fill="#fffaf0"/><rect x="40" y="30" width="22" height="360" rx="11" fill="url(#lg${++uid})"/><defs><linearGradient id="lg${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a1f"/><stop offset=".55" stop-color="#ffd166"/><stop offset="1" stop-color="#4a7fd6"/></linearGradient></defs>`;
    rows.forEach((r, i) => { const y = 40 + i * 62; b += `<rect x="80" y="${y}" width="460" height="52" rx="14" fill="#fff" stroke="${r[3]}" stroke-width="3"/>${T(110, y + 36, r[0], 30)}${T(140, y + 33, r[1], 19, '#1f2459', 'start', 700)}<rect x="404" y="${y + 9}" width="124" height="34" rx="10" fill="#ffe58a"/>${T(466, y + 33, r[2], 20)}`; });
    return svg('0 0 560 420', b, 'ladder');
  };

  /* 4. Thí nghiệm chất lỏng nở vì nhiệt (Hình 8.4) */
  ART.expand = function (o) {
    o = o || {}; const hot = o.hot !== false;
    const b = `<rect width="560" height="400" rx="20" fill="#f6fbff"/>
      <rect x="250" y="30" width="16" height="230" rx="6" fill="#fff" stroke="#8fb6d1" stroke-width="2"/>
      <rect class="${hot ? 'rise' : ''}" x="254" y="${hot ? 120 : 200}" width="8" height="${hot ? 160 : 80}" fill="#e23b3b"/>
      <circle cx="258" cy="300" r="56" fill="#ffd6d6" stroke="#8fb6d1" stroke-width="4"/><path d="M206 300 a52 52 0 0 0 104 0Z" fill="#e23b3b" opacity=".85"/><circle cx="258" cy="300" r="52" fill="#e23b3b" opacity=".75"/>
      <rect x="236" y="236" width="44" height="14" rx="4" fill="#9a6a3a"/>
      <path d="M130 250 L150 380 H366 L386 250" fill="${hot ? '#f5a27c' : '#9fd0ef'}" opacity=".55" stroke="#7fa7c4" stroke-width="5"/>
      ${hot ? [0, 1, 2].map(k => `<path class="steam" style="animation-delay:${k * .5}s" d="M${180 + k * 80} 240 q-10 -18 0 -36 q10 -18 0 -36" fill="none" stroke="#c9d3df" stroke-width="5" stroke-linecap="round"/>`).join('') : ''}
      <line x1="290" y1="${hot ? 120 : 200}" x2="360" y2="${hot ? 120 : 200}" stroke="#c2477e" stroke-width="3" stroke-dasharray="6 6"/>
      ${label(440, hot ? 126 : 206, hot ? 'Mực chất lỏng dâng lên' : 'Mực ban đầu', 210)}
      ${label(258, 30 + 360, hot ? 'Bình đặt trong chậu nước nóng' : 'Bình đặt trong chậu nước lạnh', 300)}
      ${label(110, 300, 'Chất lỏng màu', 150)}`;
    return svg('0 0 560 400', b, 'expand');
  };

  /* 5. Các loại nhiệt kế (Hình 8.5) */
  ART.thermoLab = () => svg('0 0 120 380', `<rect width="120" height="380" rx="16" fill="#f7f8ff"/>${thermo(60, 20, 280, 62, -10, 110, 10, '#e23b3b', { every: 2, fs: 11 })}`, 'tk');
  ART.thermoMed = function () {
    const b = `<rect width="420" height="160" rx="16" fill="#f7f8ff"/>
      <path d="M40 70 L360 58 Q392 80 360 102 L40 90Z" fill="#eef6ff" stroke="#8fb6d1" stroke-width="3"/><path d="M60 74 L350 66" stroke="#fff" stroke-width="4"/>
      <circle cx="40" cy="80" r="16" fill="#c9ced6" stroke="#8a929c" stroke-width="2"/><rect x="40" y="77" width="${120}" height="6" fill="#b8bfc8"/>
      <path d="M46 80 L58 80" stroke="#c9ced6" stroke-width="4"/><path d="M58 76 L64 80 L58 84Z" fill="#8a929c"/>
      ${Array.from({ length: 8 }, (_, k) => `<line x1="${90 + k * 32}" y1="88" x2="${90 + k * 32}" y2="100" stroke="#1f2459" stroke-width="2"/>${ART.T(90 + k * 32, 120, 35 + k, 14)}`).join('')}
      ${Array.from({ length: 36 }, (_, k) => `<line x1="${f1(90 + k * 6.4)}" y1="88" x2="${f1(90 + k * 6.4)}" y2="94" stroke="#1f2459" stroke-width="1"/>`).join('')}
      <path d="M186 104 l8 10 l8 -10z" fill="#e23b3b"/>${label(210, 148, 'Nhiệt kế y tế thuỷ ngân (35 °C – 42 °C)', 330)}`;
    return svg('0 0 420 160', b, 'tmed');
  };
  ART.thermoRoom = () => svg('0 0 140 380', `<rect width="140" height="380" rx="16" fill="#f7f8ff"/><rect x="20" y="10" width="100" height="360" rx="20" fill="#c58a4a" stroke="#7a4e22" stroke-width="3"/><circle cx="70" cy="28" r="7" fill="#7a4e22"/>${thermo(56, 44, 240, 26, -20, 50, 5, '#2b6fd9', { every: 2, fs: 11 })}`, 'troom');
  ART.thermoIR = function () {
    const b = `<rect width="300" height="260" rx="16" fill="#f7f8ff"/>
      <path d="M40 60 h170 q30 0 30 30 v20 q0 22 -30 22 h-60 l-14 100 q-2 12 -16 12 h-30 q-14 0 -12 -14 l16 -98 h-54 q-20 0 -20 -20 v-32 q0 -20 20 -20z" fill="#f2f4f7" stroke="#6f7a85" stroke-width="3"/>
      <rect x="240" y="78" width="26" height="40" rx="6" fill="#3a3d44"/><rect x="60" y="72" width="110" height="44" rx="8" fill="#2a3b2a"/>${ART.T(115, 103, '36,6 °C', 22, '#7dff9a')}
      <path d="M140 140 q6 18 0 34" stroke="#6f7a85" stroke-width="4" fill="none"/><rect x="132" y="136" width="18" height="34" rx="6" fill="#e23b3b"/>
      ${[0, 1, 2].map(k => `<path d="M${276 + k * 8} ${80 - k * 10} q12 ${18 + k * 10} 0 ${36 + k * 20}" stroke="#e23b3b" stroke-width="3" fill="none" opacity="${.8 - k * .2}"/>`).join('')}`;
    return svg('0 0 300 260', b, 'tir');
  };
  ART.thermoDigital = function () {
    const b = `<rect width="360" height="150" rx="16" fill="#f7f8ff"/>
      <path d="M30 60 q0 -20 20 -20 h220 l60 26 q8 8 0 16 l-60 26 h-220 q-20 0 -20 -20z" fill="#fff" stroke="#6f7a85" stroke-width="3"/>
      <rect x="320" y="66" width="30" height="12" rx="6" fill="#b8bfc8" stroke="#6f7a85"/>
      <rect x="70" y="54" width="120" height="44" rx="6" fill="#d9e4d2" stroke="#333" stroke-width="2"/>${ART.T(130, 86, '37,0 °C', 24, '#151515')}
      <circle cx="225" cy="76" r="12" fill="#3b7be3" stroke="#1f4fa0" stroke-width="2"/>${ART.label(180, 136, 'Nhiệt kế y tế điện tử', 220)}`;
    return svg('0 0 360 150', b, 'tdig');
  };
  ART.thermoStrip = function () {
    const cols = ['#3b5bdb', '#2f9e44', '#f08c00', '#e03131'];
    const b = `<rect width="360" height="150" rx="16" fill="#f7f8ff"/><rect x="40" y="40" width="280" height="56" rx="12" fill="#2b2d33"/>
      ${[35, 36, 37, 38, 39, 40].map((t, k) => `<rect x="${54 + k * 44}" y="50" width="38" height="36" rx="6" fill="${k === 2 ? '#2f9e44' : '#3a3d44'}"/>${ART.T(73 + k * 44, 74, t, 16, '#fff')}`).join('')}
      ${ART.label(180, 130, 'Nhiệt kế đổi màu dán trán', 240)}`;
    return svg('0 0 360 150', b, 'tstrip');
  };

  /* 6. Nhiệt kế dùng sai cách */
  ART.thermoWrong = function (o) {
    const k = (o || {}).kind || 'grip';
    const hand = `<g stroke="#c98a63" stroke-width="3" fill="#f6c9a8"><path d="M20 40 q-10 60 10 110 l70 10 q30 -40 20 -110z"/>${[0, 1, 2, 3].map(k => `<rect x="${92 + k * 4}" y="${48 + k * 26}" width="${64 - k * 6}" height="26" rx="13"/>`).join('')}<path d="M40 40 q30 -30 70 -6 q10 14 -6 20 q-30 -10 -50 6z"/></g>`;
    let b = `<rect width="420" height="220" rx="16" fill="#fff6f6"/>`;
    if (k === 'grip') b += `<path d="M40 110 L360 100 Q390 112 360 124 L40 118Z" fill="#eef6ff" stroke="#8fb6d1" stroke-width="3"/><circle cx="60" cy="114" r="16" fill="#c9ced6"/>` + `<g transform="translate(-10,26)">${hand}</g>` + label(210, 200, 'Nắm chặt bầu nhiệt kế', 240);
    if (k === 'wait') b += `<path d="M40 110 L360 100 Q390 112 360 124 L40 118Z" fill="#eef6ff" stroke="#8fb6d1" stroke-width="3"/><circle cx="40" cy="114" r="16" fill="#c9ced6"/>${ART.T(300, 70, '⏳ 10 phút sau...', 24)}` + label(210, 200, 'Lấy ra rồi để lâu mới đọc', 260);
    if (k === 'shake') b += `<g class="shake-x"><path d="M60 110 L360 100 Q390 112 360 124 L60 118Z" fill="#eef6ff" stroke="#8fb6d1" stroke-width="3"/><circle cx="60" cy="114" r="16" fill="#c9ced6"/></g>${ART.T(210, 60, '〰️ vẩy mạnh 〰️', 22)}` + label(210, 200, 'Vẩy mạnh nhiệt kế trước khi đo', 300);
    if (k !== 'shake') b += `<circle cx="380" cy="40" r="26" fill="#e86f6f"/>${ART.T(380, 50, '✖', 30, '#fff')}`;
    else b += `<circle cx="380" cy="40" r="26" fill="#6aaa64"/>${ART.T(380, 50, '✔', 30, '#fff')}`;
    return svg('0 0 420 220', b, 'twrong');
  };
})();
