/* Phòng thí nghiệm ảo – Lực trong đời sống (Bài 41–45) */
(function () {
  'use strict';
  const A = window.App, { $$, h, beep } = A;
  const SIM = window.SIM, F = window.ART_FORCE, B = window.ART_BIO, Z = window.ART_ZOO;
  const T = (x, y, s, size, col, anchor, w) => `<text x="${x}" y="${y}" font-family="ui-rounded,system-ui,sans-serif" font-weight="${w || 800}" font-size="${size || 18}" fill="${col || '#1f2459'}" text-anchor="${anchor || 'middle'}">${s}</text>`;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const at = (x, y, s, b) => `<g transform="translate(${x},${y}) scale(${s || 1})">${b}</g>`;
  const bg = (w, hh, c) => `<rect width="${w}" height="${hh}" rx="18" fill="${c || '#f6f7fb'}"/>`;
  const num = v => String(Math.round(v * 10) / 10).replace('.', ',');
  const arrow = (x1, y1, x2, y2, c, w) => Math.hypot(x2 - x1, y2 - y1) < 4 ? `<circle cx="${x1}" cy="${y1}" r="5" fill="${c || '#e74c3c'}"/>` : F.fArrow(x1, y1, x2, y2, c, w);
  const K = c => B.kid(c);
  const row = (L, items, cls) => { const r = L.row(); const bs = items.map(([t, fn]) => { const b = h(`<button class="btn small ${cls || 'light'}">${t}</button>`); b.onclick = () => { beep('tap'); fn(b); }; r.appendChild(b); return b; }); return bs; };
  const pick = (bs, b) => bs.forEach(x => x.classList.toggle('light', x !== b));

  /* ===== Bài 41: Kéo co, lực kế, vẽ mũi tên lực ===== */
  SIM.forceLab = function (L) {
    const tug = { y: 300, b: 300, off: 0, busy: false };
    function tugDraw() {
      const o = tug.off, team = (x, c, d) => [0, 1, 2].map(k => at(x + d * k * 48 + o, 210, .7, K(c))).join('');
      L.svg('0 0 640 300', `${bg(640, 300, '#f1fbe9')}<rect y="250" width="640" height="50" fill="#a8d98a"/><path d="M320 250 V110" stroke="#fff" stroke-width="4" stroke-dasharray="8 6"/>
        <path d="M${40 + o} 180 H${600 + o}" stroke="#a8743e" stroke-width="7"/><rect x="${314 + o}" y="168" width="12" height="26" fill="#e74c3c"/>${team(230, '#f5c518', -1)}${team(410, '#3fa7f0', 1)}
        ${arrow(300 + o, 110, 300 + o - tug.y / 4, 110, '#c9a000', 6)}${arrow(340 + o, 110, 340 + o + tug.b / 4, 110, '#1f6fa8', 6)}${T(150, 60, 'Đội vàng: ' + tug.y + ' N', 16, '#a88a00')}${T(490, 60, 'Đội xanh: ' + tug.b + ' N', 16, '#1f6fa8')}${T(320, 290, 'Mũi tên dài hơn = lực lớn hơn', 14)}`);
    }
    function tugTab() {
      L.ctrl.innerHTML = ''; tug.off = 0; tugDraw();
      L.slider('💛 Đội vàng kéo sang trái (N)', 100, 600, 50, tug.y, v => { tug.y = v; tug.off = 0; tugDraw(); });
      L.slider('💙 Đội xanh kéo sang phải (N)', 100, 600, 50, tug.b, v => { tug.b = v; tug.off = 0; tugDraw(); });
      L.btn('▶️ Bắt đầu kéo!', async () => {
        if (tug.busy) return; tug.busy = true; tug.off = 0; const d = tug.b - tug.y;
        for (let i = 0; i < 12; i++) { tug.off = d ? Math.sign(d) * Math.min(120, (i + 1) * Math.abs(d) / 25) : (i % 2 ? 3 : -3); tugDraw(); await sleep(120); }
        if (!d) { tug.off = 0; tugDraw(); L.ok('tie', 'Hai đội kéo **cùng phương, ngược chiều**, **mạnh bằng nhau**: dải băng đỏ **đứng yên**!'); }
        else L.ok('win', 'Đội ' + (d > 0 ? 'xanh' : 'vàng') + ' kéo **mạnh hơn** nên dây bị kéo lệch về phía đội ' + (d > 0 ? 'xanh' : 'vàng') + '. Độ mạnh yếu của lực gọi là **độ lớn** của lực.');
        tug.busy = false;
      });
    }
    /* Lực kế */
    const OB = [['✏️ Hộp bút', 1.5], ['📕 Quyển sách', 3], ['🍚 Túi gạo 2 kg', 20]];
    const ms = { max: 5, zero: false, obj: -1, broken: false, done: new Set() };
    function meterDraw() {
      const max = ms.max, Lp = 240, val = (ms.obj >= 0 ? OB[ms.obj][1] : 0) + (ms.zero ? 0 : max * .08), pos = Math.min(1.15, val / max) * Lp;
      const ticks = Array.from({ length: 11 }, (_, k) => { const y = 80 + k * Lp / 10, major = k % 2 === 0; return `<path d="M${major ? 262 : 270} ${y} H284" stroke="#1f2459" stroke-width="2"/>${major ? T(250, y + 5, num(k * max / 10), 13, '#1f2459', 'end') : ''}`; }).join('');
      const obj = ms.obj >= 0 ? `<g transform="translate(320,${110 + pos + 30})">${['<rect x="-40" y="0" width="80" height="26" rx="6" fill="#3fa7f0"/>', '<rect x="-30" y="0" width="60" height="44" rx="4" fill="#e74c3c"/>', '<path d="M-36 0 h72 l10 70 h-92z" fill="#f2e6c8" stroke="#a8743e" stroke-width="2"/>'][ms.obj]}</g>` : '';
      L.svg('0 0 640 440', `${bg(640, 440, '#f6f9ff')}<rect x="236" y="40" width="168" height="${Lp + 90}" rx="14" fill="#e9eef5" stroke="#5b8fb0" stroke-width="4"/><circle cx="320" cy="30" r="12" fill="none" stroke="#6c727a" stroke-width="4"/>${ticks}
        ${F.spring(320, 50, 76 + pos, 12, 14, ms.broken ? '#c0392b' : '#6c727a')}<rect x="284" y="${76 + pos}" width="72" height="8" rx="3" fill="#e74c3c"/><path d="M320 ${84 + pos} V${110 + pos + 30}" stroke="#6c727a" stroke-width="3"/>${obj}
        ${T(320, 420, 'Lực kế: giới hạn đo ' + max + ' N' + (ms.zero ? '' : ' (kim chưa ở số 0!)'), 16, ms.zero ? '#1f2459' : '#c0392b')}${ms.broken ? T(500, 200, '⚠️ Quá giới hạn đo!', 18, '#c0392b') : ''}`);
    }
    function meterTab() {
      L.ctrl.innerHTML = ''; meterDraw();
      const mb = row(L, [['🔹 Lực kế 5 N', b => { ms.max = 5; ms.zero = false; ms.obj = -1; ms.broken = false; pick(mb, b); meterDraw(); L.say('Lực kế nhỏ, đo được tối đa **5 N**. Nhớ chỉnh kim về **số 0** nhé!'); }], ['🔷 Lực kế 50 N', b => { ms.max = 50; ms.zero = false; ms.obj = -1; ms.broken = false; pick(mb, b); meterDraw(); L.say('Lực kế lớn, đo được tối đa **50 N**. Nhớ chỉnh kim về **số 0** nhé!'); }]]);
      mb[0].classList.remove('light');
      L.btn('0️⃣ Chỉnh kim về số 0', () => { if (ms.obj >= 0) { L.say('Tháo vật ra trước rồi mới chỉnh kim.'); return; } ms.zero = true; meterDraw(); L.ok('zero', 'Kim đã chỉ **vạch số 0**. Giờ móc vật vào để đo.'); });
      row(L, OB.map(([t, v], i) => [t, () => {
        if (!ms.zero) { L.say('Phải **chỉnh kim về số 0** trước khi đo!'); return; }
        ms.obj = i; ms.broken = v > ms.max; meterDraw();
        if (ms.broken) { L.say('Ôi! ' + t.slice(3) + ' nặng quá **giới hạn đo** của lực kế ' + ms.max + ' N. Lò xo bị kéo dãn quá mức sẽ **hỏng**. Hãy chọn **lực kế lớn hơn**!'); return; }
        L.say('Kim chỉ **' + num(v) + ' N**. Lực kế đo được ' + t.slice(3).toLowerCase() + ' nặng **' + num(v) + ' N**.');
        ms.done.add(i); if (i === 2) L.ok('big', 'Đúng! Vật nặng **20 N** phải đo bằng lực kế có **giới hạn đo lớn hơn**: lực kế 50 N.');
        if (ms.done.has(0) && ms.done.has(1)) L.ok('read', 'Em đã đọc được số chỉ của lực kế. Đơn vị lực là **niutơn (N)**.');
      }]));
      L.btn('🔄 Tháo vật', () => { ms.obj = -1; ms.broken = false; meterDraw(); }, 'light');
    }
    /* Vẽ mũi tên */
    const CH = [
      { t: 'Mẹ đẩy xe nôi với lực **30 N**, phương **nằm ngang**, chiều **từ trái sang phải**. Tỉ xích 1 cm ứng với 10 N.', len: 3, dir: 'r', obj: '<rect x="-60" y="-34" width="70" height="48" rx="12" fill="#f48aa0"/><circle cx="-46" cy="22" r="10" fill="#333"/><circle cx="-4" cy="22" r="10" fill="#333"/>', ox: 10, oy: -10 },
      { t: 'Lực sĩ nâng quả tạ với lực **50 N**, phương **thẳng đứng**, chiều **từ dưới lên**. Tỉ xích 1 cm ứng với 10 N.', len: 5, dir: 'u', obj: '<rect x="-70" y="-6" width="140" height="12" rx="6" fill="#6c727a"/><rect x="-80" y="-24" width="16" height="48" rx="4" fill="#3b3f46"/><rect x="64" y="-24" width="16" height="48" rx="4" fill="#3b3f46"/>', ox: 0, oy: -6 },
      { t: 'Nam châm hút kẹp giấy với lực **0,5 N** sang **trái**. Tỉ xích 1 cm ứng với 0,1 N.', len: 5, dir: 'l', obj: '<path d="M-20 -20 h30 a20 20 0 0 1 0 40 h-30" fill="none" stroke="#9aa0a6" stroke-width="5"/>', ox: -20, oy: 0 }];
    const dw = { ci: 0, len: 0, dir: 'r' };
    function drawDraw() {
      const c = CH[dw.ci], cx = 320, cy = 250, px = 40, ex = cx + c.ox + (dw.dir === 'r' ? 1 : dw.dir === 'l' ? -1 : 0) * dw.len * px, ey = cy + c.oy + (dw.dir === 'd' ? 1 : dw.dir === 'u' ? -1 : 0) * dw.len * px;
      const grid = Array.from({ length: 15 }, (_, k) => `<path d="M${40 + k * 40} 40 V420" stroke="#e3e7f3"/>`).join('') + Array.from({ length: 10 }, (_, k) => `<path d="M40 ${60 + k * 40} H600" stroke="#e3e7f3"/>`).join('');
      L.svg('0 0 640 440', `${bg(640, 440, '#fff')}${grid}${at(cx, cy, 1, c.obj)}${arrow(cx + c.ox, cy + c.oy, ex, ey, '#e74c3c', 6)}<path d="M60 410 H100" stroke="#1f2459" stroke-width="3"/>${T(80, 432, '1 cm', 12)}${T(320, 30, 'Bài ' + (dw.ci + 1) + '/3 · Mũi tên dài ' + num(dw.len) + ' cm', 16)}`);
    }
    function drawTab() {
      L.ctrl.innerHTML = ''; drawDraw(); L.say(CH[dw.ci].t + ' Hãy vẽ mũi tên!');
      const db = row(L, [['⬅️', 'l'], ['➡️', 'r'], ['⬆️', 'u'], ['⬇️', 'd']].map(([t, d]) => [t + ' Chiều', b => { dw.dir = d; pick(db, b); drawDraw(); }]));
      const sl = L.slider('📏 Độ dài mũi tên (cm)', 0, 6, .5, dw.len, v => { dw.len = v; drawDraw(); });
      L.btn('✅ Kiểm tra mũi tên', () => {
        const c = CH[dw.ci];
        if (dw.dir !== c.dir) { beep('bad'); L.say('Chưa đúng **chiều** của lực. Đọc lại đề nhé!'); return; }
        if (Math.abs(dw.len - c.len) > .01) { beep('bad'); L.say('Chiều đúng rồi, nhưng **độ dài** chưa đúng. Lấy độ lớn lực chia cho tỉ xích để tính số cm.'); return; }
        dw.ci++;
        if (dw.ci === CH.length) { dw.ci = CH.length - 1; L.ok('draw', 'Tuyệt! Mũi tên có **gốc** ở vật chịu lực, **phương, chiều** của lực, **độ dài** theo tỉ xích.'); return; }
        beep('ok'); dw.len = 0; sl.value = 0; drawDraw(); L.say('Đúng rồi! Bài tiếp theo: ' + CH[dw.ci].t);
      }, 'green');
    }
    L.tabs(['🪢 Kéo co', '⚖️ Lực kế', '➡️ Vẽ mũi tên lực'], i => [tugTab, meterTab, drawTab][i]());
    $$('.vtabs .btn', L.ui)[0].click();
    L.say('Ba thử thách về **lực**: kéo co, đo lực bằng **lực kế**, và **vẽ mũi tên** biểu diễn lực.');
  };

  /* ===== Bài 42: Biến dạng của lò xo ===== */
  SIM.springLab = function (L) {
    let n = 0, tired = false; const rec = new Map(); const L0 = 10, PX = 12;
    function draw() {
      const len = L0 + n * 2 + (tired ? 3 : 0), top = 60, bot = top + len * PX;
      const ruler = Array.from({ length: 29 }, (_, k) => `<path d="M150 ${top + k * PX} H${k % 5 ? 162 : 172}" stroke="#1f2459" stroke-width="${k % 5 ? 1.5 : 2.5}"/>${k % 5 ? '' : T(142, top + k * PX + 5, k, 13, '#1f2459', 'end')}`).join('');
      const ws = Array.from({ length: n }, (_, k) => `<rect x="232" y="${bot + 8 + k * 24}" width="56" height="22" rx="5" fill="#9aa0a6" stroke="#4a4f55" stroke-width="2"/>${T(260, bot + 24 + k * 24, '50 g', 11, '#fff')}`).join('');
      const rows = [...rec.entries()].sort((a, b) => a[0] - b[0]).map(([m, l], k) => `${T(430, 110 + k * 30, m * 50 + ' g', 15)}${T(510, 110 + k * 30, l + ' cm', 15)}${T(590, 110 + k * 30, (l - L0) + ' cm', 15, '#c2477e')}`).join('');
      L.svg('0 0 640 460', `${bg(640, 460, '#fffaf0')}<rect x="190" y="40" width="140" height="12" fill="#8a5a2b"/><rect x="60" y="40" width="10" height="410" fill="#8a5a2b"/><rect x="40" y="440" width="300" height="10" fill="#8a5a2b"/>
        <rect x="120" y="${top - 6}" width="60" height="${28 * PX + 12}" fill="#fff8d6" stroke="#c9a000" stroke-width="2"/>${ruler}
        <path d="M260 52 V${top}" stroke="#6c727a" stroke-width="3"/>${F.spring(260, top, bot, 16, 14, tired ? '#c0392b' : '#6c727a')}<path d="M172 ${bot} H232" stroke="#c2477e" stroke-width="2" stroke-dasharray="5 4"/>${ws}
        <rect x="380" y="60" width="250" height="${60 + rec.size * 30}" rx="12" fill="#fff" stroke="#dfe2f5" stroke-width="2"/>${T(430, 86, 'm', 15, '#4a4f86')}${T(510, 86, 'l', 15, '#4a4f86')}${T(590, 86, 'Δl = l − l₀', 13, '#4a4f86')}${rows}
        ${T(505, 430, 'Chiều dài lò xo: ' + len + ' cm', 17)}${tired ? T(505, 400, '⚠️ Lò xo bị mỏi!', 17, '#c0392b') : ''}`);
    }
    draw();
    row(L, [['➕ Treo thêm 1 quả nặng 50 g', () => {
      if (n >= 6) { tired = true; draw(); L.say('Treo quá nặng, lò xo bị **dãn quá mức**: nó **không trở lại** hình dạng ban đầu nữa (lò xo bị **mỏi**). Bấm **Thay lò xo mới** nhé.'); return; }
      n++; draw(); L.say('Đã treo **' + n * 50 + ' g**. Lò xo dài **' + (L0 + n * 2) + ' cm**. Bấm **Ghi kết quả** nhé!');
    }], ['➖ Bớt 1 quả nặng', () => { if (n) n--; draw(); }]]);
    L.btn('📝 Ghi kết quả vào bảng', () => {
      if (tired) { L.say('Lò xo đã bị mỏi, số đo không còn đúng. Thay lò xo mới đã.'); return; }
      rec.set(n, L0 + n * 2); draw();
      if (n === 0) L.ok('l0', 'Chiều dài ban đầu **l₀ = 10 cm** khi chưa treo vật.');
      if ([1, 2, 3].every(k => rec.has(k))) { if (L.ok('table', 'Bảng đã có đủ 3 lần đo. Nhìn cột **Δl**: 50 g dãn 2 cm, 100 g dãn 4 cm, 150 g dãn 6 cm...')) setTimeout(() => L.say('Em rút ra **kết luận** gì? Chọn ở nút bên dưới.'), 2500); }
      else if (n) L.say('Đã ghi: ' + n * 50 + ' g → dài ' + (L0 + n * 2) + ' cm, dãn **' + n * 2 + ' cm**.');
    }, 'green');
    L.btn('🖐️ Tháo hết quả nặng', () => { n = 0; draw(); L.say(tired ? 'Lò xo **không co lại** như cũ vì đã bị mỏi.' : 'Lò xo **tự co lại**, trở về hình dạng ban đầu. Đó là **biến dạng đàn hồi**.'); }, 'light');
    L.btn('🆕 Thay lò xo mới', () => { tired = false; n = 0; draw(); }, 'light');
    row(L, [['Khối lượng gấp đôi thì độ dãn gấp đôi', () => {
      if (!L.has('table')) { L.say('Ghi đủ kết quả với 1, 2, 3 quả nặng trước đã.'); return; }
      L.ok('rule', 'Chính xác! Độ dãn của lò xo treo thẳng đứng **tỉ lệ với khối lượng** vật treo.');
    }], ['Độ dãn không thay đổi', () => { beep('bad'); L.say('Nhìn lại cột **Δl** trong bảng nhé: nó có thay đổi không?'); }]]);
    L.say('Đo chiều dài lò xo khi **chưa treo** gì, rồi treo lần lượt **1, 2, 3 quả nặng** và ghi kết quả.');
  };

  /* ===== Bài 43: Trọng lượng, lực hấp dẫn ===== */
  SIM.gravityLab = function (L) {
    const st = { m: 0, rec: new Map(), pl: 0, seen: new Set(), jump: 0, drops: 0 };
    const PL = [['🌍 Trái Đất', 9.8, '#3fa7f0', '#a8d98a'], ['🌕 Mặt Trăng', 1.7, '#c7ccd2', '#c7ccd2'], ['🔴 Hoả tinh', 3.6, '#e8743b', '#d9884a']];
    function massDraw() {
      const P = st.m * 9.8 / 1000, Lp = 240, pos = Math.min(1, P / 5) * Lp;
      const ticks = Array.from({ length: 11 }, (_, k) => `<path d="M${k % 2 ? 150 : 142} ${70 + k * Lp / 10} H164" stroke="#1f2459" stroke-width="2"/>${k % 2 ? '' : T(132, 75 + k * Lp / 10, k / 2, 13, '#1f2459', 'end')}`).join('');
      const rows = [...st.rec.entries()].map(([m, p], k) => `${T(430, 120 + k * 32, m + ' g', 16)}${T(560, 120 + k * 32, num(p) + ' N', 16, '#c2477e')}`).join('');
      L.svg('0 0 640 420', `${bg(640, 420, '#f6f9ff')}<rect x="116" y="30" width="128" height="${Lp + 80}" rx="14" fill="#e9eef5" stroke="#5b8fb0" stroke-width="4"/>${ticks}${F.spring(200, 40, 66 + pos, 10, 14)}<rect x="170" y="${66 + pos}" width="60" height="8" fill="#e74c3c"/><path d="M200 ${74 + pos} V${100 + pos + 20}" stroke="#6c727a" stroke-width="3"/>
        ${st.m ? `<g transform="translate(200,${120 + pos})"><rect x="-${10 + st.m / 25}" y="0" width="${20 + st.m / 12.5}" height="${20 + st.m / 20}" rx="6" fill="#c9a000" stroke="#8a6a00" stroke-width="2"/>${T(0, 18 + st.m / 40, st.m + ' g', 12, '#fff')}</g>` : ''}
        <rect x="360" y="70" width="260" height="${50 + st.rec.size * 32}" rx="12" fill="#fff" stroke="#dfe2f5" stroke-width="2"/>${T(430, 96, 'Khối lượng', 14, '#4a4f86')}${T(560, 96, 'Trọng lượng', 14, '#4a4f86')}${rows}${T(490, 340, st.m ? 'Lực kế chỉ khoảng ' + num(P) + ' N' : 'Chọn quả cân để treo', 16)}`);
    }
    function massTab() {
      L.ctrl.innerHTML = ''; massDraw();
      row(L, [100, 200, 500].map(m => ['⚖️ Quả cân ' + m + ' g', () => {
        st.m = m; const P = Math.round(m * 9.8 / 100) / 10; st.rec.set(m, P); massDraw(); L.say('Quả cân **' + m + ' g** có trọng lượng khoảng **' + num(P) + ' N**.');
        if (st.rec.size === 3) setTimeout(() => L.ok('ten', 'Số đo trọng lượng (N) **gần bằng 10 lần** số đo khối lượng (kg): 0,1 kg ↔ 1 N; 0,5 kg ↔ 5 N.'), 1600);
      }]));
    }
    function planetDraw() {
      const [n, g, c, ground] = PL[st.pl], hgt = Math.min(200, st.jump * 9.8 / g * 22);
      const suit = '<rect x="-24" y="-40" width="48" height="62" rx="16" fill="#f2f4fa" stroke="#9aa0a6" stroke-width="3"/><circle cx="0" cy="-58" r="22" fill="#f2f4fa" stroke="#9aa0a6" stroke-width="3"/><rect x="-14" y="-66" width="28" height="16" rx="8" fill="#3b5f8f"/><rect x="-22" y="22" width="16" height="26" rx="6" fill="#f2f4fa" stroke="#9aa0a6" stroke-width="3"/><rect x="6" y="22" width="16" height="26" rx="6" fill="#f2f4fa" stroke="#9aa0a6" stroke-width="3"/>';
      L.svg('0 0 640 420', `${bg(640, 420, st.pl ? '#11163a' : '#cfe9ff')}${st.pl ? Array.from({ length: 24 }, (_, k) => `<circle cx="${(k * 97) % 640}" cy="${(k * 53) % 200}" r="1.5" fill="#fff"/>`).join('') : ''}<rect y="330" width="640" height="90" fill="${ground}"/>
        <g style="transition:transform .5s ease-out;transform:translate(0px,${-hgt}px)">${at(200, 282, 1.1, suit)}</g><circle cx="520" cy="90" r="50" fill="${c}"/>${T(520, 166, n.slice(3), 16, st.pl ? '#fff' : '#1f2459')}
        <rect x="380" y="220" width="220" height="80" rx="12" fill="#fff" opacity=".92"/>${T(490, 250, 'Vật 1 kg nặng: ' + num(g) + ' N', 16)}${T(490, 282, 'Nhà du hành nặng: ' + Math.round(110 * g) + ' N', 14, '#c2477e')}`);
    }
    function planetTab() {
      L.ctrl.innerHTML = ''; st.jump = 0; planetDraw();
      const pb = row(L, PL.map(([n], i) => [n, b => { st.pl = i; st.jump = 0; pick(pb, b); planetDraw(); L.say('Đến **' + n.slice(3) + '**: lực hấp dẫn ở đây làm vật 1 kg nặng **' + num(PL[i][1]) + ' N**. Thử **nhảy** xem!'); }]));
      pb[st.pl].classList.remove('light');
      L.btn('🦘 Nhảy lên!', async () => {
        st.jump = 1; planetDraw(); await sleep(700); st.jump = 0; planetDraw(); st.seen.add(st.pl);
        L.say(st.pl === 1 ? 'Nhảy **cao vút**! Lực hấp dẫn của Mặt Trăng **yếu hơn** Trái Đất khoảng 6 lần, nên bộ đồ 50 kg vẫn thấy nhẹ.' : st.pl === 2 ? 'Nhảy khá cao: lực hấp dẫn của Hoả tinh yếu hơn Trái Đất.' : 'Trên Trái Đất, lực hút mạnh nên nhảy thấp nhất.');
        if (st.seen.size === 3) setTimeout(() => L.ok('planets', 'Lực hấp dẫn **phụ thuộc khối lượng** của các vật: thiên thể khác nhau hút cùng một vật với lực **khác nhau**. Nhưng **khối lượng** nhà du hành **không đổi**!'), 1600);
      });
    }
    function dropDraw() {
      const pts = [[320, 90, 0], [500, 210, 90], [320, 330, 180], [140, 210, 270]];
      const kids = pts.map(([x, y, a], i) => `<g transform="translate(${x},${y}) rotate(${a})"><g transform="translate(0,-36) scale(.4)">${K(['#e74c3c', '#5cb85c', '#9b59b6', '#f5a623'][i])}</g><g style="transition:transform 1s ease-in;transform:translateY(${st.drops ? 0 : -70}px)"><circle cx="24" cy="${st.drops ? -8 : 0}" r="8" fill="#e74c3c"/></g>${st.drops ? '<path d="M24 -50 V-22" stroke="#c2477e" stroke-width="3" stroke-dasharray="4 3"/>' : ''}</g>`).join('');
      L.svg('0 0 640 420', `${bg(640, 420, '#11163a')}<circle cx="320" cy="210" r="120" fill="#3fa7f0"/><path d="M270 160 q40 -20 70 10 q20 40 -20 60 q-40 10 -50 -30z M360 250 q30 -10 40 20 q-10 20 -40 10z" fill="#5cb85c"/>${kids}${st.drops ? '<circle cx="320" cy="210" r="6" fill="#ffd84a"/>' : ''}${T(320, 400, st.drops ? 'Quả táo nào cũng rơi về phía Trái Đất!' : 'Bốn bạn ở bốn nơi trên Trái Đất', 16, '#fff')}`);
    }
    function dropTab() {
      L.ctrl.innerHTML = ''; st.drops = 0; dropDraw();
      L.btn('🍎 Cả bốn bạn cùng thả quả táo', () => { st.drops = 1; dropDraw(); L.ok('down', 'Ở đâu, quả táo cũng rơi **về phía Trái Đất**. Lực hút của Trái Đất có phương **thẳng đứng**, chiều **từ trên xuống dưới**.'); });
      L.btn('🔄 Làm lại', () => { st.drops = 0; dropDraw(); }, 'light');
    }
    L.tabs(['⚖️ Quả cân và lực kế', '🚀 Lên các thiên thể', '🍎 Quả táo rơi'], i => [massTab, planetTab, dropTab][i]());
    $$('.vtabs .btn', L.ui)[0].click();
    L.say('Đo **trọng lượng** các quả cân, du hành lên **Mặt Trăng, Hoả tinh**, rồi xem **quả táo rơi** về đâu!');
  };

  /* ===== Bài 44: Lực ma sát ===== */
  SIM.frictionLab = function (L) {
    const SF = [['🪟 Mặt kính', 4, 2.5, '#d6eefc'], ['🪵 Mặt gỗ', 8, 5, '#d9a066'], ['🟫 Giấy nhám', 14, 10, '#a8865a']];
    const bx = { s: 1, F: 0, x: 0, moving: false, slid: new Set(), timer: null };
    function boxDraw() {
      const [n, fs, fk, c] = SF[bx.s], slide = bx.F > fs, fr = slide ? fk : bx.F, x = 150 + bx.x;
      const rough = Array.from({ length: 50 }, (_, k) => `<path d="M${20 + k * 12} 300 l6 ${bx.s === 2 ? 6 : bx.s ? 3 : 1}" stroke="#5a3a0a" stroke-width="1.5"/>`).join('');
      L.svg('0 0 640 380', `${bg(640, 380, '#f6f9ff')}<rect x="20" y="300" width="600" height="40" fill="${c}"/>${rough}
        <rect x="${x}" y="200" width="130" height="100" rx="8" fill="#e8c07a" stroke="#8a5a2b" stroke-width="4"/>${T(x + 65, 258, '📦', 34)}${at(x - 40, 300, .9, K('#5cb85c'))}
        ${bx.F ? arrow(x, 182, x + bx.F * 9, 182, '#e74c3c', 6) + T(x + bx.F * 4.5, 170, 'Lực đẩy ' + bx.F + ' N', 13, '#c0392b') : ''}${fr ? arrow(x + 65, 314, x + 65 - fr * 9, 314, '#2f7fd6', 6) + T(x + 65 - fr * 4.5, 348, (slide ? 'Ma sát trượt ' : 'Ma sát nghỉ ') + num(fr) + ' N', 13, '#1f6fa8') : ''}
        ${slide ? '<path d="M' + (x - 70) + ' 220 h-40 M' + (x - 70) + ' 250 h-50 M' + (x - 70) + ' 280 h-30" stroke="#9aa0b8" stroke-width="3"/>' : ''}${T(320, 40, n.slice(3) + ': ' + (bx.F === 0 ? 'chưa đẩy' : slide ? 'thùng TRƯỢT đi' : 'thùng vẫn ĐỨNG YÊN'), 18, slide ? '#c0392b' : '#1f2459')}`);
    }
    function tick() {
      const slide = bx.F > SF[bx.s][1];
      if (slide) { bx.x += 10; if (bx.x > 330) bx.x = -100; boxDraw(); }
    }
    function boxTab() {
      L.ctrl.innerHTML = ''; bx.F = 0; bx.x = 0; boxDraw(); clearInterval(bx.timer); bx.timer = setInterval(() => { if (!document.body.contains(L.stage)) { clearInterval(bx.timer); return; } tick(); }, 90);
      const sb = row(L, SF.map(([n], i) => [n, b => { bx.s = i; bx.F = 0; bx.x = 0; sl.value = 0; pick(sb, b); boxDraw(); L.say('Đặt thùng hàng lên **' + n.slice(3).toLowerCase() + '**. Tăng dần lực đẩy nhé!'); }]));
      sb[bx.s].classList.remove('light');
      const sl = L.slider('💪 Lực đẩy (N)', 0, 20, 1, 0, v => {
        bx.F = v; const [n, fs, fk] = SF[bx.s]; boxDraw();
        if (v > 0 && v <= fs) L.ok('rest', 'Đẩy mà thùng **vẫn đứng yên**: **lực ma sát nghỉ** đã giữ nó lại, ngược chiều lực đẩy.') || L.say('Thùng vẫn đứng yên: **ma sát nghỉ** = ' + v + ' N.');
        else if (v > fs) {
          bx.slid.add(bx.s);
          if (!L.ok('slide', 'Thùng **trượt** đi! Lúc này có **lực ma sát trượt** ở mặt tiếp xúc, cản trở chuyển động.')) L.say('Trên ' + n.slice(3).toLowerCase() + ', cần đẩy hơn **' + fs + ' N** thùng mới trượt.');
          if (bx.slid.size === 3) L.ok('surface', 'Mặt **càng nhám** (gồ ghề) thì lực ma sát **càng lớn**: kính 4 N, gỗ 8 N, giấy nhám 14 N mới đẩy được!');
        }
      });
    }
    const rd = { wet: false, tire: 0, d: null, busy: false, tried: new Set() };
    function roadDraw(x) {
      const car = `<g transform="translate(${x},250)"><rect x="-56" y="-34" width="112" height="38" rx="10" fill="#e74c3c"/><rect x="-30" y="-56" width="60" height="26" rx="8" fill="#f8a5a5"/><circle cx="-30" cy="8" r="15" fill="#333"/><circle cx="30" cy="8" r="15" fill="#333"/>${rd.tire ? '' : '<path d="M-38 2 h16 M22 2 h16" stroke="#9aa0a6" stroke-width="3"/>'}</g>`;
      L.svg('0 0 640 340', `${bg(640, 340, rd.wet ? '#dfe6ee' : '#eef8ff')}${rd.wet ? `<g class="rain">${Array.from({ length: 40 }, (_, k) => `<path d="M${(k * 53) % 640} ${(k * 37) % 180} l-4 12" stroke="#5b8fb0" stroke-width="2"/>`).join('')}</g>` : ''}<rect y="265" width="640" height="60" fill="${rd.wet ? '#3b4048' : '#4a4f55'}"/>${rd.wet ? '<rect y="265" width="640" height="60" fill="#6fb3e0" opacity=".3"/>' : ''}<path d="M0 300 H640" stroke="#fff" stroke-width="4" stroke-dasharray="30 20"/>
        <path d="M150 230 V330" stroke="#ffd84a" stroke-width="4"/>${T(150, 222, 'Bắt đầu phanh', 13)}${car}${rd.d != null ? T(320, 60, 'Quãng đường phanh: ' + rd.d + ' m', 20, rd.d > 20 ? '#c0392b' : '#2f9e44') : ''}${T(320, 100, (rd.wet ? 'Đường ướt' : 'Đường khô') + ' · ' + (rd.tire ? 'Lốp mòn' : 'Lốp mới có rãnh'), 16)}`);
    }
    function roadTab() {
      L.ctrl.innerHTML = ''; rd.d = null; roadDraw(80);
      const wb = row(L, [['☀️ Đường khô', b => { rd.wet = false; rd.d = null; pick(wb, b); roadDraw(80); }], ['🌧️ Đường ướt', b => { rd.wet = true; rd.d = null; pick(wb, b); roadDraw(80); }]]); wb[rd.wet ? 1 : 0].classList.remove('light');
      const tb = row(L, [['🛞 Lốp mới có rãnh', b => { rd.tire = 0; rd.d = null; pick(tb, b); roadDraw(80); }], ['⚪ Lốp mòn trơn', b => { rd.tire = 1; rd.d = null; pick(tb, b); roadDraw(80); }]]); tb[rd.tire].classList.remove('light');
      L.btn('🛑 Phanh gấp!', async () => {
        if (rd.busy) return; rd.busy = true; const d = [[12, 16], [22, 34]][rd.wet ? 1 : 0][rd.tire]; rd.d = null;
        const end = 150 + d * 12; for (let i = 0; i <= 12; i++) { const t = i / 12; roadDraw(Math.round(80 + (end - 80) * (1 - (1 - t) * (1 - t)))); await sleep(70); }
        rd.d = d; roadDraw(end); rd.busy = false; rd.tried.add((rd.wet ? 'w' : 'd') + rd.tire);
        L.say('Xe dừng sau **' + d + ' m**.' + (rd.wet ? ' Đường ướt làm **ma sát giảm** nên xe trượt xa hơn.' : ''));
        if (rd.tried.has('d0') && rd.tried.has('w0')) L.ok('wet', 'Trời mưa, đường trơn: **ma sát giảm**, xe phanh **xa hơn** gần gấp đôi. Phải **giảm tốc độ, giữ khoảng cách**!');
        if (rd.tried.has('w0') && rd.tried.has('w1')) L.ok('tire', 'Lốp có **rãnh** giúp **tăng ma sát**, xe dừng nhanh hơn. Lốp mòn rất nguy hiểm!');
      }, 'green');
    }
    L.tabs(['📦 Đẩy thùng hàng', '🚗 Phanh xe trên đường'], i => { clearInterval(bx.timer); i ? roadTab() : boxTab(); });
    $$('.vtabs .btn', L.ui)[0].click();
    L.say('Thử **đẩy thùng hàng** trên các mặt khác nhau, rồi lái xe **phanh gấp** khi trời nắng và trời mưa!');
  };

  /* ===== Bài 45: Lực cản của nước ===== */
  SIM.waterDrag = function (L) {
    const st = { water: false, big: false, x: 0, read: null, busy: false };
    function draw() {
      const ph = st.big ? 70 : 40, x = 120 + st.x;
      L.svg('0 0 640 360', `${bg(640, 360, '#f6f9ff')}<rect x="60" y="80" width="430" height="190" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="4"/>${st.water ? '<rect x="62" y="120" width="426" height="148" fill="#6fb3e0" opacity=".6"/>' : ''}<rect x="70" y="252" width="410" height="10" fill="#6c727a"/>
        <g transform="translate(${x},0)"><rect x="0" y="210" width="90" height="34" rx="6" fill="#e8743b"/><circle cx="16" cy="248" r="8" fill="#333"/><circle cx="74" cy="248" r="8" fill="#333"/><rect x="${45 - ph / 2}" y="${210 - ph * 1.2}" width="${ph}" height="${ph * 1.2}" fill="#c2477e" opacity=".85"/>${st.water && st.x ? `<path d="M${50 + ph / 2} ${215 - ph} q12 10 0 20 M${54 + ph / 2} ${200 - ph / 2} q12 10 0 20" stroke="#fff" stroke-width="3" fill="none"/>` : ''}</g>
        <path d="M${x + 90} 226 H520" stroke="#333" stroke-width="2"/><circle cx="530" cy="226" r="12" fill="#9aa0a6"/><path d="M542 226 H560" stroke="#333" stroke-width="2"/>
        <g transform="translate(560,200)"><rect x="0" y="0" width="70" height="52" rx="8" fill="#e9eef5" stroke="#5b8fb0" stroke-width="3"/>${T(35, 34, st.read == null ? '– N' : num(st.read) + ' N', 18, '#c0392b')}</g>${T(595, 280, 'Lực kế', 13)}
        ${T(275, 50, (st.water ? 'Hộp có nước' : 'Hộp không có nước') + ' · Tấm cản ' + (st.big ? 'lớn' : 'nhỏ'), 17)}`);
    }
    function dragTab() {
      L.ctrl.innerHTML = ''; st.x = 0; st.read = null; draw();
      const wb = row(L, [['🫙 Hộp không có nước', b => { st.water = false; st.x = 0; st.read = null; pick(wb, b); draw(); }], ['💧 Rót nước vào hộp', b => { st.water = true; st.x = 0; st.read = null; pick(wb, b); draw(); }]]); wb[st.water ? 1 : 0].classList.remove('light');
      const pb = row(L, [['▫️ Tấm cản nhỏ', b => { st.big = false; st.x = 0; st.read = null; pick(pb, b); draw(); }], ['⬜ Tấm cản lớn', b => { st.big = true; st.x = 0; st.read = null; pick(pb, b); draw(); }]]); pb[st.big ? 1 : 0].classList.remove('light');
      L.btn('🖐️ Kéo từ từ lực kế', async () => {
        if (st.busy) return; st.busy = true; const r = st.water ? (st.big ? 2.4 : 1.2) : .3;
        for (let i = 1; i <= 14; i++) { st.x = i * 16; st.read = r * (i < 4 ? i / 4 : 1); draw(); await sleep(90); }
        st.busy = false; st.read = r; draw();
        if (!st.water) L.ok('dry', 'Không có nước: kéo xe chỉ cần lực rất nhỏ, khoảng **' + num(r) + ' N**.');
        else if (!st.big) L.ok('water', 'Có nước: số chỉ lực kế **tăng** lên **' + num(r) + ' N**. Nước đã tác dụng **lực cản** lên tấm cản!');
        else L.ok('big', 'Tấm cản **lớn hơn**: lực cản **mạnh hơn** (' + num(r) + ' N). Diện tích mặt cản **càng lớn**, lực cản **càng mạnh**.');
      }, 'green');
    }
    const sh = { t: 0, busy: false };
    const SH = [['🐟 Hình con cá (thon)', 1.6, '#f5a623'], ['🧊 Hình hộp', 2.6, '#3fa7f0'], ['🍽️ Tấm phẳng', 4, '#9b59b6']];
    function raceDraw() {
      const ys = SH.map(([, v]) => Math.min(1, sh.t / v));
      const obj = (i, y) => { const x = 140 + i * 180, yy = 80 + y * 230; return `<g transform="translate(${x},${yy})">${i === 0 ? `<g transform="rotate(90) scale(.75)">${Z.fish('#f5a623')}</g>` : i === 1 ? '<rect x="-28" y="-28" width="56" height="56" rx="5" fill="#3fa7f0"/>' : '<rect x="-42" y="-5" width="84" height="10" rx="3" fill="#9b59b6"/>'}</g>`; };
      L.svg('0 0 640 380', `${bg(640, 380, '#f6f9ff')}${SH.map((s, i) => `<rect x="${90 + i * 180}" y="50" width="100" height="290" fill="#6fb3e0" opacity=".5" stroke="#5b8fb0" stroke-width="3"/>${obj(i, ys[i])}${T(140 + i * 180, 366, s[0].slice(3), 13)}${ys[i] >= 1 && sh.t ? T(140 + i * 180, 40, '⏱ ' + num(s[1]) + ' s', 14, '#c2477e') : ''}`).join('')}`);
    }
    function raceTab() {
      L.ctrl.innerHTML = ''; sh.t = 0; raceDraw();
      L.btn('🏁 Thả cả ba vật cùng lúc', async () => {
        if (sh.busy) return; sh.busy = true; sh.t = 0;
        while (sh.t < 4) { sh.t += .2; raceDraw(); await sleep(80); }
        sh.busy = false; L.ok('shape', 'Vật **hình thon** như con cá chìm **nhanh nhất** vì ít bị nước cản. Vì thế động vật dưới nước thường có thân **thon dài**.');
      }, 'green');
    }
    L.tabs(['🚗 Xe lăn trong nước', '🏁 Hình dạng và lực cản'], i => (i ? raceTab : dragTab)());
    $$('.vtabs .btn', L.ui)[0].click();
    L.say('Kéo xe lăn có gắn **tấm cản** trong hộp **không có nước** và **có nước**, đọc số chỉ **lực kế**!');
  };
})();
