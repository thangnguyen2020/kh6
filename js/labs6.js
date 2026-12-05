/* Phòng thí nghiệm ảo – Trái Đất và bầu trời (Bài 52–55) */
(function () {
  'use strict';
  const A = window.App, { $$, h, beep } = A;
  const SIM = window.SIM, S = window.ART_SKY;
  const T = (x, y, s, size, col, anchor, w) => `<text x="${x}" y="${y}" font-family="ui-rounded,system-ui,sans-serif" font-weight="${w || 800}" font-size="${size || 18}" fill="${col || '#1f2459'}" text-anchor="${anchor || 'middle'}">${s}</text>`;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const at = (x, y, s, b) => `<g transform="translate(${x},${y}) scale(${s || 1})">${b}</g>`;
  const bg = (w, hh, c) => `<rect width="${w}" height="${hh}" rx="18" fill="${c || '#f6f7fb'}"/>`;
  const num = v => String(Math.round(v * 100) / 100).replace('.', ',');
  const row = (L, items, cls) => { const r = L.row(); return items.map(([t, fn]) => { const b = h(`<button class="btn small ${cls || 'light'}">${t}</button>`); b.onclick = () => { beep('tap'); fn(b); }; r.appendChild(b); return b; }); };
  const pick = (bs, b) => bs.forEach(x => x.classList.toggle('light', x !== b));
  const tapIn = (L, sel, fn) => L.stage.addEventListener('click', e => { const t = e.target.closest(sel); if (t && t.closest('svg')) fn(t); });
  const alive = L => document.body.contains(L.stage);
  const openFirst = L => $$('.vtabs .btn', L.ui)[0].click();
  const stars = (w, hh, n, seed) => Array.from({ length: n }, (_, k) => `<circle cx="${(k * 97 + (seed || 0) * 31) % w}" cy="${(k * 53 + (seed || 0) * 17) % hh}" r="${k % 5 ? 1.3 : 2.2}" fill="#fff" opacity="${k % 3 ? .7 : 1}"/>`).join('');
  const P = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;

  /* ===== Bài 52: Chuyển động nhìn thấy của Mặt Trời ===== */
  SIM.skyLab = function (L) {
    const st = { th: 0, busy: false, hr: 12, seen: new Set(), sh: new Set() };
    const OBJ = [['🌳', 0], ['🏠', 90], ['🚪', 180], ['🪟', 270]];
    function chairDraw() {
      const objs = OBJ.map(([e, a]) => { const r = a * Math.PI / 180; return `<text x="${(170 + Math.cos(r) * 120).toFixed(0)}" y="${(190 + Math.sin(r) * 120 + 14).toFixed(0)}" font-size="40" text-anchor="middle">${e}</text>`; }).join('');
      const view = OBJ.map(([e, a]) => { let d = ((a - st.th + 540) % 360) - 180; return Math.abs(d) < 70 ? `<text x="${(500 + d * 2.4).toFixed(0)}" y="210" font-size="${70 - Math.abs(d) * .3}" text-anchor="middle">${e}</text>` : ''; }).join('');
      L.svg('0 0 680 360', `${bg(680, 360, '#f6f9ff')}<circle cx="170" cy="190" r="120" fill="none" stroke="#c9d4ff" stroke-width="3" stroke-dasharray="8 6"/>${objs}
        <g transform="translate(170,190) rotate(${st.th})"><circle r="34" fill="#e870a8"/><circle r="16" fill="#f6d2b0"/><path d="M14 -10 L60 -34 L60 34 L14 10z" fill="#fff3a8" opacity=".6"/></g>${T(170, 352, 'Nhìn từ trên xuống: em ngồi ghế quay', 13, '#4a4f86')}
        <rect x="350" y="80" width="300" height="200" rx="16" fill="#eaf6ff" stroke="#5b8fb0" stroke-width="3"/>${view}${T(500, 66, '👀 Em nhìn thấy phía trước', 15, '#4a4f86')}${st.busy ? T(500, 310, 'Đồ vật như đang trôi ngược chiều em quay!', 14, '#c2477e') : ''}`);
    }
    function chairTab() {
      L.ctrl.innerHTML = ''; chairDraw();
      L.btn('↪️ Quay ghế một vòng', async () => {
        if (st.busy) return; st.busy = true;
        for (let i = 1; i <= 36; i++) { st.th = (st.th + 10) % 360; chairDraw(); await sleep(70); }
        st.busy = false; chairDraw();
        L.ok('spin', 'Em quay theo một chiều, nhưng lại thấy cây, nhà, cửa **chạy theo chiều ngược lại**. Chuyển động của đồ vật chỉ là chuyển động **"nhìn thấy"**; chuyển động **quay của em** mới là chuyển động **thực**!');
      }, 'green');
      L.say('Ngồi lên **ghế quay** rồi bấm **Quay ghế**. Nhìn ô bên phải xem đồ vật quanh em chuyển động thế nào!');
    }
    function dayDraw() {
      const hh = st.hr, a = Math.PI - (hh - 12) * Math.PI / 12, mx = 180 + Math.cos(a) * 92, my = 190 + Math.sin(a) * 92, day = hh >= 6 && hh <= 18;
      const t = (hh - 6) / 12, sx = 360 + 40 + t * 240, sy = 280 - Math.sin(t * Math.PI) * 190;
      const sky = day ? (hh < 7.5 || hh > 16.5 ? '#ffc98a' : '#9ad1f5') : '#11163a';
      L.svg('0 0 680 360', `${bg(680, 360, '#0e1330')}${stars(340, 360, 24, 1)}${[0, 1, 2, 3, 4].map(k => `<path d="M10 ${110 + k * 40} H60" stroke="#ffd84a" stroke-width="3"/><path d="M60 ${104 + k * 40} l10 6 l-10 6z" fill="#ffd84a"/>`).join('')}${T(40, 90, '☀️', 26)}
        <g transform="translate(180,190)">${S.earth(90, -(hh - 12) * 15)}<path d="M0 -90 A90 90 0 0 1 0 90 z" fill="#05081e" opacity=".55"/><path d="M-60 -112 a120 120 0 0 0 -40 40" stroke="#ffd84a" stroke-width="3" fill="none"/></g>
        <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="9" fill="#e74c3c" stroke="#fff" stroke-width="3"/>${T(180, 340, 'Chấm đỏ: Việt Nam · Trái Đất quay từ Tây sang Đông', 12, '#cfd6ff')}
        <rect x="360" y="20" width="300" height="320" rx="16" fill="${sky}"/>${day ? at(sx, sy, .7, S.sun(26)) : `${stars(300, 200, 18, 6).replace(/cx="(\d+)"/g, (m, x) => `cx="${+x + 360}"`).replace(/cy="(\d+)"/g, (m, y) => `cy="${+y + 30}"`)}${at(560, 80, 1, S.moon(16))}`}
        <rect x="360" y="280" width="300" height="60" fill="${day ? '#a8d98a' : '#2c4a2c'}"/>${T(392, 318, 'Đông', 15, '#fff')}${T(628, 318, 'Tây', 15, '#fff')}<text x="500" y="300" font-size="26" text-anchor="middle">🧒</text>
        ${T(510, 50, (hh < 10 ? '0' : '') + hh + ' giờ · ' + (hh >= 5 && hh <= 7 ? 'Mặt Trời mọc' : hh >= 17 && hh <= 19 ? 'Mặt Trời lặn' : day ? 'Ban ngày' : 'Ban đêm'), 16, day ? '#1f2459' : '#fff')}`);
    }
    function dayTab() {
      L.ctrl.innerHTML = ''; dayDraw();
      L.slider('🕐 Giờ trong ngày', 0, 24, 1, st.hr, v => {
        st.hr = v; dayDraw(); const k = v >= 5 && v <= 7 ? 'rise' : v >= 11 && v <= 13 ? 'noon' : v >= 17 && v <= 19 ? 'set' : v < 5 || v > 19 ? 'night' : null; if (k) st.seen.add(k);
        L.say({ rise: 'Việt Nam vừa quay vào **phần được chiếu sáng**: ta thấy Mặt Trời **mọc ở hướng Đông**.', noon: 'Việt Nam hướng thẳng về phía Mặt Trời: **buổi trưa**, Mặt Trời ở **cao nhất**.', set: 'Việt Nam đang quay vào **phần tối**: ta thấy Mặt Trời **lặn ở hướng Tây**.', night: 'Việt Nam ở **nửa tối** của Trái Đất: **ban đêm**.' }[k] || 'Kéo tiếp thanh trượt nhé!');
        if (st.seen.size === 4) L.ok('daynight', 'Trái Đất **tự quay quanh trục từ Tây sang Đông**, mỗi vòng **24 giờ**, nên ta thấy Mặt Trời **mọc ở Đông, lặn ở Tây** và có **ngày, đêm** nối tiếp nhau!');
      });
      L.say('Kéo **giờ trong ngày** để Trái Đất quay. Thử các giờ: **sáng sớm, trưa, chiều tối, nửa đêm**.');
    }
    function dialDraw() {
      const hh = st.hr, t = (hh - 6) / 12, sunA = Math.PI - t * Math.PI, alt = Math.sin(t * Math.PI), len = Math.min(240, 40 / Math.max(.17, alt));
      const sx = 340 + Math.cos(sunA) * 280, sy = 250 - Math.sin(sunA) * 200, shX = 340 - Math.cos(sunA) * len;
      L.svg('0 0 680 360', `${bg(680, 360, hh < 7.5 || hh > 16.5 ? '#ffe2c0' : '#dff1ff')}${at(sx, sy, .6, S.sun(26))}<rect y="250" width="680" height="110" fill="#c9e7b0"/>
        <ellipse cx="340" cy="270" rx="260" ry="50" fill="#fff" stroke="#a8743e" stroke-width="3"/>${Array.from({ length: 13 }, (_, k) => { const a = Math.PI + k * Math.PI / 12; return `${T((340 + Math.cos(k * Math.PI / 12) * 245).toFixed(0), 330, String(6 + k), 11, '#4a4f86')}`; }).join('')}
        <path d="M340 270 L${shX.toFixed(1)} 270" stroke="#555" stroke-width="12" opacity=".4" stroke-linecap="round"/><path d="M340 270 V160" stroke="#6c727a" stroke-width="7"/><circle cx="340" cy="270" r="6" fill="#1f2459"/>
        ${T(340, 40, hh + ' giờ · Bóng dài ' + Math.round(len / 4) + ' cm', 18)}`);
    }
    function dialTab() {
      L.ctrl.innerHTML = ''; if (st.hr < 6 || st.hr > 18) st.hr = 7; dialDraw();
      L.slider('🕐 Giờ (ban ngày)', 6, 18, 1, st.hr, v => {
        st.hr = v; dialDraw(); if (v <= 8) st.sh.add('am'); if (v >= 11 && v <= 13) st.sh.add('noon'); if (v >= 16) st.sh.add('pm');
        L.say(v <= 8 ? 'Buổi sáng Mặt Trời ở **phía Đông**, bóng kim **dài**, ngả về **phía Tây**.' : v >= 16 ? 'Buổi chiều Mặt Trời ở **phía Tây**, bóng kim **dài**, ngả về **phía Đông**.' : 'Gần trưa Mặt Trời lên cao, bóng kim **ngắn** lại.');
        if (st.sh.size === 3) L.ok('shadow', 'Vì Trái Đất **quay quanh trục**, bóng của vật **đổi hướng và đổi độ dài** theo giờ. Người xưa dùng điều này làm **đồng hồ mặt trời**!');
      });
    }
    L.tabs(['🪑 Ghế quay', '🌍 Ngày và đêm', '🕰️ Đồng hồ mặt trời'], i => [chairTab, dayTab, dialTab][i]());
    openFirst(L);
  };

  /* ===== Bài 53: Mặt Trăng ===== */
  SIM.moonLab = function (L) {
    const st = { d: 1, holes: new Set(), hole: -1 };
    const name = p => { const q = p <= .5 ? p * 2 : (1 - p) * 2; return q < .07 ? 'Không Trăng (Trăng non)' : q > .93 ? 'Trăng tròn' : Math.abs(q - .5) < .1 ? 'Bán nguyệt' : q < .5 ? 'Trăng lưỡi liềm' : 'Trăng khuyết (gần tròn)'; };
    function phaseDraw() {
      const p = (st.d - 1) / 29.5, a = Math.PI - p * 2 * Math.PI, mx = 220 + Math.cos(a) * 150, my = 190 + Math.sin(a) * 130;
      L.svg('0 0 680 380', `${bg(680, 380, '#0e1330')}${stars(680, 380, 40, 2)}${[0, 1, 2, 3, 4, 5].map(k => `<path d="M8 ${60 + k * 54} H44" stroke="#ffd84a" stroke-width="3"/><path d="M44 ${54 + k * 54} l10 6 l-10 6z" fill="#ffd84a"/>`).join('')}${T(32, 40, '☀️', 22)}
        <ellipse cx="220" cy="190" rx="150" ry="130" fill="none" stroke="#6f78b0" stroke-dasharray="6 6"/>${at(220, 190, 1, S.earth(34))}<g transform="translate(${mx.toFixed(1)},${my.toFixed(1)})"><circle r="18" fill="#3a3f5c"/><path d="M0 -18 A18 18 0 0 0 0 18 z" fill="#fff6c8"/></g>
        <path d="M220 190 L${mx.toFixed(1)} ${my.toFixed(1)}" stroke="#c2477e" stroke-width="2" stroke-dasharray="4 4"/>${T(220, 370, 'Nhìn từ trên xuống: Mặt Trăng quay quanh Trái Đất', 12, '#cfd6ff')}
        <rect x="420" y="40" width="240" height="300" rx="16" fill="#151a3f" stroke="#6f78b0"/>${T(540, 70, '🔭 Từ Trái Đất em thấy:', 14, '#cfd6ff')}${at(540, 180, 1, S.phase(p, 80))}${T(540, 296, name(p), 17, '#ffd84a')}${T(540, 322, 'Ngày ' + st.d + ' âm lịch', 14, '#fff')}`);
    }
    function phaseTab() {
      L.ctrl.innerHTML = ''; phaseDraw();
      L.slider('📅 Ngày âm lịch', 1, 30, 1, st.d, v => {
        st.d = v; phaseDraw(); const n = name((v - 1) / 29.5);
        if (v <= 2 || v >= 29) L.ok('new', '**Không Trăng**: nửa **tối** của Mặt Trăng quay hoàn toàn về phía Trái Đất, ta không thấy Trăng.') || L.say('Ngày ' + v + ': ' + n + '.');
        else if (v >= 15 && v <= 16) L.ok('full', '**Trăng tròn** (Rằm): nửa **sáng** của Mặt Trăng quay hoàn toàn về phía Trái Đất!') || L.say('Ngày ' + v + ': ' + n + '.');
        else if ((v >= 7 && v <= 9) || (v >= 22 && v <= 24)) L.ok('half', '**Bán nguyệt** (nửa Trăng): ta chỉ thấy **một nửa** phần được chiếu sáng của Mặt Trăng.') || L.say('Ngày ' + v + ': ' + n + '.');
        else L.say('Ngày ' + v + ': **' + n + '**. Phía Mặt Trăng hướng về Mặt Trời **luôn sáng**, ta nhìn ở **góc khác nhau** nên thấy hình khác nhau.');
      });
      L.say('Kéo **ngày âm lịch** để Mặt Trăng đi quanh Trái Đất. Tìm **không Trăng**, **bán nguyệt** và **Trăng tròn**!');
    }
    function boxDraw() {
      const holes = Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4, x = 200 + Math.cos(a) * 128, y = 190 + Math.sin(a) * 128; return k === 4 ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14" fill="#ffd84a"/>` : `<g data-h="${k}" style="cursor:pointer"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="20" fill="${st.hole === k ? '#c2477e' : st.holes.has(k) ? '#2f9e44' : '#1f2459'}" stroke="#fff" stroke-width="3"/>${T(x.toFixed(1), (y + 6).toFixed(1), String(k + 1), 16, '#fff')}</g>`; }).join('');
      const oct = Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4 + Math.PI / 8; return P(200 + Math.cos(a) * 138, 190 + Math.sin(a) * 138); }).join(' ');
      let view = '';
      if (st.hole >= 0) { const a = st.hole * Math.PI / 4; let d = a > Math.PI ? a - 2 * Math.PI : a; const q = Math.abs(d) / Math.PI, p = d < 0 ? q / 2 : 1 - q / 2; view = `${at(540, 180, 1, S.phase(p, 80))}${T(540, 296, name(p), 17, '#ffd84a')}`; }
      L.svg('0 0 680 380', `${bg(680, 380, '#f6f9ff')}<polygon points="${oct}" fill="#2d2d3a" stroke="#8a5a2b" stroke-width="12"/>${at(200, 190, 1, S.moon(24))}<path d="M10 190 H70" stroke="#ffd84a" stroke-width="14" opacity=".7"/>${at(30, 190, .7, '<rect x="-30" y="-14" width="50" height="28" rx="6" fill="#3b5f8f"/>')}${holes}
        <rect x="420" y="40" width="240" height="300" rx="16" fill="#151a3f"/>${T(540, 70, st.hole >= 0 ? '👁️ Nhìn qua lỗ số ' + (st.hole + 1) : 'Chạm vào một lỗ để nhìn', 15, '#cfd6ff')}${view}`);
    }
    const holeP = k => { const a = k * Math.PI / 4, d = a > Math.PI ? a - 2 * Math.PI : a, q = Math.abs(d) / Math.PI; return d < 0 ? q / 2 : 1 - q / 2; };
    tapIn(L, '[data-h]', g => { st.hole = +g.dataset.h; st.holes.add(st.hole); boxDraw(); L.say('Nhìn qua lỗ số ' + (st.hole + 1) + ': quả bóng trông giống **' + name(holeP(st.hole)).toLowerCase() + '**.'); if (st.holes.size >= 4) L.ok('box', 'Cùng một quả bóng được đèn chiếu sáng một nửa, nhưng nhìn từ **các lỗ khác nhau** ta thấy **hình dạng khác nhau**: đó chính là cách các **pha của Mặt Trăng** xuất hiện!'); });
    function boxTab() { L.ctrl.innerHTML = ''; boxDraw(); L.say('Đây là **hộp mô hình** trong SGK: đèn pin (Mặt Trời) chiếu vào lỗ số 5. Hãy nhìn qua **ít nhất 4 lỗ** khác nhau!'); }
    L.tabs(['🌙 Tuần trăng', '📦 Hộp mô hình'], i => (i ? boxTab : phaseTab)());
    openFirst(L);
  };

  /* ===== Bài 54: Hệ Mặt Trời ===== */
  SIM.solarLab = function (L) {
    const PL = S.PLANETS, st = { ang: PL.map((_, i) => i * 1.7), run: true, timer: null, seen: new Set(), sel: -1, next: 0, pin: 0 };
    const RX = [62, 86, 110, 134, 176, 214, 250, 284], R = [6, 9, 10, 8, 20, 17, 13, 12];
    function sysDraw() {
      const orbits = RX.map(rx => `<ellipse cx="320" cy="200" rx="${rx}" ry="${(rx * .5).toFixed(0)}" fill="none" stroke="#3a4380" stroke-width="1.5"/>`).join('');
      const belt = Array.from({ length: 50 }, (_, k) => { const a = k * .126, r = 152 + (k * 7) % 10; return `<circle cx="${(320 + Math.cos(a) * r).toFixed(1)}" cy="${(200 + Math.sin(a) * r * .5).toFixed(1)}" r="1.4" fill="#9a8a70"/>`; }).join('');
      const pl = PL.map((p, i) => { const x = 320 + Math.cos(st.ang[i]) * RX[i], y = 200 + Math.sin(st.ang[i]) * RX[i] * .5; return `<g data-p="${i}" style="cursor:pointer" transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><circle r="${R[i] + 12}" fill="#fff" opacity="${st.sel === i ? .3 : .01}"/>${S.planet(i, R[i])}${st.seen.has(i) ? '' : `<circle cx="${R[i]}" cy="${-R[i]}" r="4" fill="#ffd84a"/>`}</g>`; }).join('');
      const info = st.sel >= 0 ? `<rect x="14" y="300" width="652" height="66" rx="12" fill="#fff" opacity=".95"/>${T(30, 326, (st.sel + 1) + '. ' + PL[st.sel][0], 18, '#c2477e', 'start')}${T(30, 352, PL[st.sel][5], 14, '#1f2459', 'start')}${T(650, 326, 'Cách Mặt Trời ' + num(PL[st.sel][3]) + ' AU', 14, '#1f2459', 'end')}${T(650, 352, '1 vòng quanh Mặt Trời: ' + PL[st.sel][4].toLocaleString('vi-VN').replace(/,/g, '.') + ' ngày', 14, '#1f2459', 'end')}` : '';
      L.svg('0 0 680 380', `${bg(680, 380, '#0b0f2a')}${stars(680, 380, 50, 8)}${orbits}${belt}<circle cx="320" cy="200" r="30" fill="#ffd84a"/><circle cx="320" cy="200" r="40" fill="#ffd84a" opacity=".25"/>${pl}${T(560, 30, 'Đã khám phá: ' + st.seen.size + '/8', 15, '#ffd84a')}${info}`);
    }
    tapIn(L, '[data-p]', g => {
      const i = +g.dataset.p; st.sel = i; st.seen.add(i); sysDraw(); L.say('**' + PL[i][0] + '**: hành tinh thứ ' + (i + 1) + ' tính từ Mặt Trời. ' + PL[i][5] + '.');
      if (st.seen.size === 8) setTimeout(() => L.ok('visit', 'Hệ Mặt Trời có **8 hành tinh**: Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh (vòng trong) và Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh (vòng ngoài). Hành tinh **càng xa** Mặt Trời thì quay một vòng **càng lâu**!'), 1500);
    });
    function sysTab() {
      L.ctrl.innerHTML = ''; clearInterval(st.timer); sysDraw();
      st.timer = setInterval(() => { if (!alive(L)) { clearInterval(st.timer); return; } if (!st.run) return; PL.forEach((p, i) => { st.ang[i] += .9 / Math.sqrt(p[4]); }); sysDraw(); }, 90);
      const rb = row(L, [['⏸️ Dừng lại', b => { st.run = false; pick(rb, b); }], ['▶️ Cho chuyển động', b => { st.run = true; pick(rb, b); }]]); rb[st.run ? 1 : 0].classList.remove('light');
      L.say('Các hành tinh đang **quay quanh Mặt Trời**! Chạm vào từng hành tinh (có chấm vàng) để khám phá. Bấm **Dừng lại** cho dễ chạm.');
    }
    function lineDraw() {
      const placed = PL.slice(0, st.next).map((p, i) => { const x = 40 + p[3] * 20, xs = x.toFixed(1);
        if (i < 4) { const py = 150, ly = 172 + i * 16; return `<path d="M${xs} ${py} L${110} ${ly - 4}" stroke="#9aa0b8" stroke-width="1"/><g transform="translate(${xs},${py})">${S.planet(i, 5)}</g>${T(114, ly, p[0], 12, '#fff', 'start')}<path d="M${xs} 228 V244" stroke="#ffd84a" stroke-width="2"/>`; }
        return `<g transform="translate(${xs},${i % 2 ? 170 : 130})">${S.planet(i, Math.max(6, R[i] * .7))}</g>${T(i === 7 ? 668 : xs, i % 2 ? 210 : 100, p[0], 11, '#fff', i === 7 ? 'end' : 'middle')}<path d="M${xs} 228 V244" stroke="#ffd84a" stroke-width="2"/>`; }).join('');
      L.svg('0 0 680 300', `${bg(680, 300, '#0b0f2a')}${stars(680, 300, 30, 3)}<circle cx="20" cy="150" r="24" fill="#ffd84a"/><path d="M40 236 H660" stroke="#cfd6ff" stroke-width="2"/>${Array.from({ length: 31 }, (_, k) => `<path d="M${40 + k * 20} 232 v${k % 5 ? 6 : 12}" stroke="#cfd6ff"/>${k % 5 ? '' : T(40 + k * 20, 262, k + ' AU', 11, '#cfd6ff')}`).join('')}${placed}${T(340, 290, 'Tỉ lệ: mỗi vạch = 1 AU (≈ 150 triệu km)', 12, '#9aa0b8')}`);
    }
    function lineTab() {
      L.ctrl.innerHTML = ''; clearInterval(st.timer); lineDraw();
      const order = [5, 2, 7, 0, 4, 1, 6, 3];
      row(L, order.map(i => [PL[i][0], b => {
        if (L.has('order')) return;
        if (i !== st.next) { beep('bad'); L.say('Chưa đúng! Hành tinh tiếp theo **gần Mặt Trời hơn** ' + PL[i][0] + ' cơ. Gợi ý: hành tinh thứ ' + (st.next + 1) + '.'); return; }
        st.next++; b.disabled = true; lineDraw(); L.say('**' + PL[i][0] + '** cách Mặt Trời **' + num(PL[i][3]) + ' AU**.');
        if (st.next === 8) L.ok('order', 'Thuỷ tinh **gần** Mặt Trời nhất, Hải Vương tinh **xa** nhất. Các hành tinh vòng trong ở **sát nhau**, các hành tinh vòng ngoài cách nhau **rất xa**!');
      }]));
      L.say('Chạm tên các hành tinh theo thứ tự từ **gần** đến **xa** Mặt Trời để đặt chúng lên thước!');
    }
    function pinDraw() {
      const s = st.pin;
      L.svg('0 0 680 320', `${bg(680, 320, '#fff8f0')}${at(80, 80, .8, S.sun(30))}${s >= 3 ? '<path d="M120 100 L300 160" stroke="#ffd84a" stroke-width="3"/><path d="M300 160 L600 130 M300 160 L600 190" stroke="#ffd84a" stroke-width="1.5" opacity=".6"/>' : ''}
        <g transform="translate(${s >= 3 ? 0 : 0},0)"><rect x="300" y="100" width="300" height="120" fill="#e8c07a" stroke="#a8743e" stroke-width="4"/>${s >= 1 ? '<circle cx="302" cy="160" r="4" fill="#1f2459"/>' : ''}${s >= 2 ? '<rect x="596" y="104" width="12" height="112" fill="#fff8d8" stroke="#c9a000" stroke-width="2"/>' : ''}</g>
        ${s >= 3 ? '<circle cx="620" cy="160" r="30" fill="#ffd84a"/><circle cx="610" cy="150" r="4" fill="#333"/><circle cx="626" cy="170" r="3" fill="#333"/><circle cx="630" cy="146" r="2.5" fill="#333"/>' + T(500, 260, 'Ảnh Mặt Trời có các đốm đen (vết đen)!', 14, '#c2477e') : ''}${T(450, 300, ['Hộp các-tông', 'Đã dùi lỗ kim', 'Đã dán giấy nến', 'Ảnh Mặt Trời in trên giấy nến'][s], 15, '#4a4f86')}`);
    }
    function pinTab() {
      L.ctrl.innerHTML = ''; clearInterval(st.timer); pinDraw();
      const steps = ['📌 Dùng đinh ghim dùi một lỗ nhỏ', '📄 Cắt mặt đối diện, dán giấy nến', '☀️ Hướng lỗ kim về phía Mặt Trời'];
      row(L, [['👀 Nhìn thẳng vào Mặt Trời', () => { beep('bad'); L.say('⛔ **Không được!** Nhìn thẳng vào Mặt Trời rất nguy hiểm, có thể **làm mù mắt**. Hãy làm **hộp lỗ kim** nhé!'); }]]);
      row(L, steps.map((t, k) => [t, () => {
        if (k !== st.pin) { beep('bad'); L.say('Chưa đúng thứ tự. Bước tiếp theo là: **' + steps[st.pin].replace(/^\S+\s+/, '') + '**.'); return; }
        st.pin++; pinDraw(); if (st.pin === 3) L.ok('pinhole', 'Ảnh Mặt Trời in lên giấy nến và em thấy các **vết đen**, mà **không hại mắt**. Nhớ: **không bao giờ nhìn thẳng** vào Mặt Trời!'); else L.say('Tốt lắm! Làm bước tiếp theo nhé.');
      }]));
    }
    L.tabs(['🪐 Hệ Mặt Trời', '📏 Xếp theo khoảng cách', '📦 Hộp xem vết đen'], i => { clearInterval(st.timer); [sysTab, lineTab, pinTab][i](); });
    openFirst(L);
  };

  /* ===== Bài 55: Ngân Hà ===== */
  SIM.galaxyLab = function (L) {
    const st = { found: false, zoom: 0, lights: true, moon: false, wind: 0 };
    const SPOTS = [['sun', 200, .62], ['c', 0, 0], ['a', 40, .95], ['b', 300, .3]];
    const spot = (a, t) => { const rr = 14 + t * 140, ang = a * Math.PI / 180; return [Math.cos(ang) * rr, Math.sin(ang) * rr * .9]; };
    function galDraw() {
      const z = st.zoom; let body;
      if (z === 0) body = `<g transform="translate(300,180)">${S.galaxy(0, 140)}${SPOTS.map(([k, a, t]) => { const [x, y] = spot(a, t); return `<g data-g="${k}" style="cursor:pointer"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="18" fill="#fff" opacity=".01"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${st.found && k === 'sun' ? '#ffd84a' : '#ff8fb8'}" stroke="#fff" stroke-width="2"/></g>`; }).join('')}</g>${T(560, 40, 'Ngân Hà nhìn từ trên xuống', 14, '#cfd6ff')}${T(560, 330, 'Có hàng trăm tỉ thiên thể!', 14, '#ffd84a')}`;
      else if (z === 1) body = `${Array.from({ length: 160 }, (_, k) => `<circle cx="${(k * 89) % 680}" cy="${(k * 47) % 360}" r="${k % 7 ? 1.2 : 2.4}" fill="#fff" opacity="${.5 + (k % 3) * .2}"/>`).join('')}<circle cx="340" cy="180" r="40" fill="none" stroke="#ffd84a" stroke-width="2" stroke-dasharray="6 5"/><circle cx="340" cy="180" r="4" fill="#ffd84a"/>${T(340, 250, 'Hệ Mặt Trời: một chấm nhỏ trong vòng xoắn', 15, '#ffd84a')}`;
      else if (z === 2) body = `${[40, 60, 80, 100, 150, 190, 225, 255].map(r => `<ellipse cx="340" cy="180" rx="${r}" ry="${r * .45}" fill="none" stroke="#3a4380"/>`).join('')}<circle cx="340" cy="180" r="18" fill="#ffd84a"/>${[40, 60, 80, 100, 150, 190, 225, 255].map((r, i) => at(340 + Math.cos(i * 1.3) * r, 180 + Math.sin(i * 1.3) * r * .45, 1, S.planet(i, [4, 6, 7, 5, 13, 11, 9, 9][i]))).join('')}${T(340, 340, 'Hệ Mặt Trời: Mặt Trời và 8 hành tinh', 15, '#ffd84a')}`;
      else body = `${at(300, 180, 1, S.earth(90, 20))}${at(470, 110, 1, S.moon(24))}<ellipse cx="300" cy="180" rx="180" ry="80" fill="none" stroke="#6f78b0" stroke-dasharray="6 6"/><text x="300" y="150" font-size="26" text-anchor="middle">📍</text>${T(300, 330, 'Trái Đất, nơi em đang sống!', 16, '#ffd84a')}`;
      L.svg('0 0 680 360', `${bg(680, 360, '#0b0f2a')}${z === 0 ? stars(680, 360, 40, 4) : ''}${body}${T(90, 30, ['🔭 Ngân Hà', '🔍 Vòng xoắn', '🔍 Hệ Mặt Trời', '🔍 Trái Đất'][z], 15, '#fff')}`);
    }
    tapIn(L, '[data-g]', g => {
      if (st.zoom !== 0) return; const k = g.dataset.g;
      if (k === 'sun') { st.found = true; galDraw(); L.ok('find', 'Đúng rồi! Hệ Mặt Trời nằm ở **gần rìa** của một vòng xoắn, cách tâm Ngân Hà khoảng **26 000 năm ánh sáng**.') || L.say('Đây là hệ Mặt Trời của chúng ta!'); }
      else { beep('bad'); L.say(k === 'c' ? 'Đây là **tâm** Ngân Hà. Hệ Mặt Trời **không** ở giữa đâu!' : 'Chưa đúng. Hệ Mặt Trời ở **gần rìa** một vòng xoắn, không quá xa, không ở tâm.'); }
    });
    function galTab() {
      L.ctrl.innerHTML = ''; galDraw();
      L.slider('🔍 Phóng to', 0, 3, 1, st.zoom, v => {
        st.zoom = v; galDraw(); L.say(['Ngân Hà có hình **xoắn ốc** với **4 vòng xoắn** chính.', 'Phóng to vào vòng xoắn: vô số ngôi sao. Hệ Mặt Trời chỉ là **một chấm nhỏ**!', 'Đây là **hệ Mặt Trời**: Mặt Trời và 8 hành tinh. Nếu hệ Mặt Trời bằng **đồng xu** thì Ngân Hà to bằng **cả một lục địa**!', 'Và đây là **Trái Đất** của chúng ta.'][v]);
        if (v === 3) L.ok('zoom', 'Từ Ngân Hà khổng lồ đến Trái Đất bé nhỏ: **hệ Mặt Trời chỉ là một phần rất nhỏ** của Ngân Hà!');
      });
      L.say('Chạm vào chấm hồng nào là **vị trí hệ Mặt Trời** trong Ngân Hà? Rồi kéo **Phóng to** để bay về Trái Đất!');
    }
    function skyDraw() {
      const vis = !st.lights && !st.moon;
      L.svg('0 0 680 340', `<defs><linearGradient id="mwl" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#cdd8ff" stop-opacity="0"/><stop offset=".5" stop-color="#e8edff" stop-opacity=".6"/><stop offset="1" stop-color="#cdd8ff" stop-opacity="0"/></linearGradient></defs>${bg(680, 340, st.lights ? '#2a2f55' : st.moon ? '#1a2250' : '#070a20')}
        ${st.lights ? stars(680, 200, 10, 2) : stars(680, 240, vis ? 90 : 40, 2)}${vis ? '<path d="M-20 300 Q300 120 700 0 L700 80 Q340 200 -20 340z" fill="url(#mwl)"/>' + Array.from({ length: 70 }, (_, k) => `<circle cx="${(k / 70 * 680).toFixed(0)}" cy="${(290 - k / 70 * 260 + (k * 29) % 36 - 18).toFixed(0)}" r="${k % 4 ? 1 : 1.8}" fill="#fff"/>`).join('') : ''}${st.moon ? at(560, 70, 1.4, S.moon(20)) : ''}
        ${st.lights ? '<rect y="200" width="680" height="140" fill="#ffb84a" opacity=".18"/>' : ''}<path d="M0 340 V250 h40 v-40 h50 v60 h40 v-80 h60 v100 h50 v-50 h70 v70 h60 v-90 h50 v60 h70 v-40 h60 v50 h80 v-30 h50 V340z" fill="#05071a"/>
        ${st.lights ? Array.from({ length: 24 }, (_, k) => `<rect x="${20 + (k * 53) % 640}" y="${265 + (k * 17) % 50}" width="8" height="8" fill="#ffd84a"/>`).join('') : ''}${T(340, 30, vis ? '✨ Dải Ngân Hà hiện ra rồi!' : st.lights ? 'Đèn thành phố sáng: khó thấy sao' : 'Trăng sáng che mờ Ngân Hà', 16, vis ? '#ffd84a' : '#cfd6ff')}`);
    }
    function skyTab() {
      L.ctrl.innerHTML = ''; skyDraw();
      const lb = row(L, [['💡 Bật đèn thành phố', b => { st.lights = true; pick(lb, b); skyDraw(); }], ['🌑 Về quê, tắt đèn', b => { st.lights = false; pick(lb, b); skyDraw(); chk(); }]]); lb[st.lights ? 0 : 1].classList.remove('light');
      const mb = row(L, [['🌕 Đêm trăng tròn', b => { st.moon = true; pick(mb, b); skyDraw(); }], ['🌚 Đêm không Trăng', b => { st.moon = false; pick(mb, b); skyDraw(); chk(); }]]); mb[st.moon ? 0 : 1].classList.remove('light');
      function chk() { if (!st.lights && !st.moon) L.ok('see', 'Vào **đêm trời trong, không Trăng**, xa ánh đèn, ta thấy **dải sáng mờ** vắt ngang bầu trời. Người châu Á thấy nó giống **dòng sông bạc** nên gọi là **Ngân Hà** (Ngân là bạc, Hà là sông).'); }
      L.say('Muốn thấy **dải Ngân Hà**, cần bầu trời thế nào? Thử các nút bên dưới!');
    }
    function pinDraw() {
      const w = st.wind, dur = w ? (8 / w).toFixed(2) : 0;
      L.svg('0 0 680 340', `${bg(680, 340, '#f6f9ff')}<g transform="translate(260,160)"><circle r="120" fill="#0e1340"/>${dur ? `<g class="spin" style="animation-duration:${dur}s">${S.galaxy(0, 110)}</g>` : S.galaxy(0, 110)}<circle r="6" fill="#8a5a2b"/></g><path d="M260 280 V340" stroke="#8a5a2b" stroke-width="8"/>
        ${w ? `<g class="vdrift0">${Array.from({ length: Math.ceil(w / 2) + 1 }, (_, k) => `<path d="M${450 + (k * 23) % 60} ${110 + k * 26} h${40 + w * 6}" stroke="#9ad1f5" stroke-width="${2 + w / 3}" stroke-linecap="round"/>`).join('')}</g>` : ''}${T(560, 300, w ? 'Ngân Hà đang quay!' : 'Chưa có gió', 16, '#4a4f86')}`);
    }
    function pinTab() {
      L.ctrl.innerHTML = ''; pinDraw();
      L.slider('🌬️ Sức gió thổi vào chong chóng', 0, 10, 1, st.wind, v => { st.wind = v; pinDraw(); if (v >= 7) L.ok('pinwheel', 'Mô hình cho thấy **Ngân Hà tự quay** quanh lõi của nó. Mặt Trời cũng quay quanh tâm Ngân Hà, nhưng phải mất khoảng **230 triệu năm** mới hết một vòng!'); });
      L.say('Đây là **chong chóng Ngân Hà** làm bằng bìa xanh thẫm. Thổi gió **thật mạnh** xem nào!');
    }
    L.tabs(['🌌 Ngân Hà', '🔭 Bầu trời đêm', '🌀 Chong chóng Ngân Hà'], i => [galTab, skyTab, pinTab][i]());
    openFirst(L);
  };
})();
