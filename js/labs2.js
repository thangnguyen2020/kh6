/* Phòng thí nghiệm ảo – Hỗn hợp, tách chất (Bài 16, 17) và Tế bào (Bài 18–21, 24) */
(function () {
  'use strict';
  const A = window.App, { $, $$, h, shuffle, beep } = A;
  const SIM = window.SIM, CELL = window.ART_CELL, MICRO = window.ART_MICRO;
  const T = (x, y, s, size, col, anchor, w) => `<text x="${x}" y="${y}" font-family="ui-rounded,system-ui,sans-serif" font-weight="${w || 800}" font-size="${size || 18}" fill="${col || '#1f2459'}" text-anchor="${anchor || 'middle'}">${s}</text>`;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const lamp = (x, y, on) => `<g transform="translate(${x},${y})"><path d="M-30 0 q0 -36 30 -40 q30 4 30 40z" fill="#cfe9f7" stroke="#5b8fb0" stroke-width="3" opacity=".9"/><rect x="-7" y="-52" width="14" height="14" rx="3" fill="#8a7f6a"/>
    ${on ? `<g class="flame"><path d="M0 -94 q-14 18 -9 32 q4 9 9 9 q5 0 9 -9 q5 -14 -9 -32z" fill="#ffb238"/><path d="M0 -78 q-6 9 -4 16 q2 4 4 4 q2 0 4 -4 q2 -7 -4 -16z" fill="#fff3a0"/></g>` : ''}</g>`;
  /* Cốc thuỷ tinh: góc trái trên (x,y), rộng w, cao hh; nội dung vẽ trong toạ độ cốc */
  const beaker = (x, y, w, hh, inner) => `<g transform="translate(${x},${y})">${inner || ''}<path d="M0 0 V${hh} H${w} V0" fill="none" stroke="#5b8fb0" stroke-width="4"/><path d="M8 12 V${hh - 10}" stroke="#fff" stroke-width="4" opacity=".6"/></g>`;
  const water = (w, hh, lvl, col, op) => `<rect x="2" y="${hh * (1 - lvl)}" width="${w - 4}" height="${hh * lvl - 2}" fill="${col || '#9ccaf9'}" opacity="${op == null ? .55 : op}" style="transition:all .8s"/>`;
  const dots = (n, x0, y0, w, hh, r, col, cls, seed) => Array.from({ length: n }, (_, k) => { const s = (k + 1) * (seed || 7); return `<circle class="${cls || ''}" style="animation-delay:${(k % 7) * .15}s" cx="${x0 + (s * 37) % w}" cy="${y0 + (s * 53) % hh}" r="${r + (k % 3) * .8}" fill="${col}"/>`; }).join('');

  /* ===== Bài 16: dung dịch, huyền phù, nhũ tương ===== */
  SIM.mixtures = function (L) {
    const st = [0, 0, 0]; let mixed = false, waited = false; const names = ['Dung dịch', 'Huyền phù', 'Nhũ tương'];
    const add = ['🍬 Đường', '🌾 Bột sắn dây', '🫒 Dầu ăn'];
    function draw() {
      const W = 120, H = 170;
      const c1 = st[0] ? (mixed ? dots(18, 6, 20, 108, 140, 1.2, '#7aa9d6', '', 3) : `<g>${Array.from({ length: 10 }, (_, k) => `<rect x="${20 + k * 8}" y="${H - 12 - (k % 2) * 5}" width="7" height="7" fill="#fff" stroke="#bbb"/>`).join('')}</g>`) : '';
      const c2 = st[1] ? (!mixed ? `<rect x="10" y="${H - 16}" width="100" height="14" rx="4" fill="#efe6d2"/>` : !waited ? `<rect x="2" y="20" width="116" height="148" fill="#efe6d2" opacity=".85"/>${dots(40, 6, 26, 108, 138, 1.6, '#d9c7a6', 'jig', 5)}` : `<rect x="2" y="20" width="116" height="148" fill="#efe6d2" opacity=".25"/><rect x="4" y="${H - 22}" width="112" height="20" rx="4" fill="#e3d4b4" class="drop-in"/>`) : '';
      const c3 = st[2] ? (!mixed || waited ? `<rect x="2" y="20" width="116" height="34" fill="#f5c518" opacity=".85" style="transition:all 1s"/>` : `${dots(26, 8, 26, 104, 136, 4, '#f5c518', 'jig', 11)}`) : '';
      const cup = (x, k, inner) => `${beaker(x, 70, W, H, water(W, H, .87) + inner)}${T(x + W / 2, 270, 'Cốc ' + (k + 1) + (st[k] ? ': ' + add[k].slice(3) : ''), 15)}${waited && L.has('name') ? T(x + W / 2, 296, names[k], 16, '#c2477e') : ''}`;
      L.svg('0 0 640 320', `<rect width="640" height="320" rx="18" fill="#f6f7fb"/>${cup(50, 0, c1)}${cup(260, 1, c2)}${cup(470, 2, c3)}
        ${T(320, 40, !mixed ? 'Cho chất vào từng cốc nước' : !waited ? 'Vừa khuấy, lắc xong' : 'Sau 30 phút để yên', 18)}`);
    }
    draw();
    const r = L.row();
    add.forEach((t, k) => { const b = h(`<button class="btn small light">${t} ➜ cốc ${k + 1}</button>`); b.onclick = () => { beep('tap'); st[k] = 1; mixed = false; waited = false; b.disabled = true; draw(); L.say('Đã cho ' + t.slice(3).toLowerCase() + ' vào cốc ' + (k + 1) + '.'); }; r.appendChild(b); });
    L.btn('🌀 Khuấy, lắc đều cả ba cốc', () => {
      if (st.includes(0)) { L.say('Cho đủ chất vào cả **ba cốc** trước đã nhé!'); return; }
      mixed = true; waited = false; draw();
      L.ok('stir', 'Cốc 1 **trong suốt**: đường tan hết. Cốc 2 **đục**: hạt bột lơ lửng. Cốc 3 **đục**: giọt dầu nhỏ lơ lửng trong nước.');
    });
    L.btn('⏳ Để yên 30 phút', () => {
      if (!mixed) { L.say('Hãy **khuấy, lắc đều** trước đã.'); return; }
      waited = true; draw();
      if (L.ok('wait', 'Cốc 1 vẫn trong suốt, **không đổi**. Cốc 2: bột **lắng xuống đáy**. Cốc 3: dầu **nổi lên trên**, tách thành lớp.')) naming();
    });
    function naming() {
      const box = h('<div class="vrow" style="display:flex;flex-direction:column;gap:6px;width:100%"><b>Gọi tên hỗn hợp trong mỗi cốc:</b></div>'); L.ctrl.appendChild(box);
      const done = [false, false, false];
      [0, 1, 2].forEach(k => {
        const row = h(`<div class="row" style="gap:6px;flex-wrap:wrap;align-items:center"><span style="min-width:56px;font-weight:800">Cốc ${k + 1}:</span></div>`);
        shuffle(names.slice()).forEach(n => { const b = h(`<button class="btn small light">${n}</button>`); b.onclick = () => {
          if (done[k]) return;
          if (n === names[k]) { b.classList.remove('light'); b.classList.add('green'); beep('ok'); done[k] = true; L.say(['Nước đường là **dung dịch**: hỗn hợp **đồng nhất**, trong suốt.', 'Nước bột sắn dây là **huyền phù**: hạt **rắn** lơ lửng trong chất lỏng.', 'Dầu ăn lắc với nước là **nhũ tương**: giọt **lỏng** lơ lửng trong chất lỏng khác.'][k]); if (done.every(x => x)) { L.ok('name', 'Giỏi quá! Huyền phù và nhũ tương là hỗn hợp **không đồng nhất**.'); draw(); } }
          else { beep('bad'); b.disabled = true; L.say('Chưa đúng. Nhìn lại cốc ' + (k + 1) + ' sau khi để yên nhé.'); } }; row.appendChild(b); });
        box.appendChild(row);
      });
    }
    L.say('Cho **đường**, **bột sắn dây**, **dầu ăn** vào ba cốc nước, rồi khuấy đều và quan sát.');
  };

  /* ===== Bài 16: chất nào tan? nóng hay lạnh? chất khí ===== */
  SIM.solubility = function (L) {
    L.tabs(['🧪 Ba ống nghiệm', '🌡️ Nóng hay lạnh', '🥤 Chất khí tan'], i => { L.ctrl.innerHTML = ''; [tubes, temp, gas][i](); });
    function tubes() {
      let shaken = 0;
      const tube = (x, nm, col, dis) => `<g transform="translate(${x},60)"><g class="${shaken === 1 ? 'jig' : ''}"><path d="M0 0 V180 a24 24 0 0 0 48 0 V0" fill="#fff" fill-opacity=".5" stroke="#5b8fb0" stroke-width="3"/><path d="M3 70 V180 a21 21 0 0 0 42 0 V70z" fill="${shaken === 2 && !dis ? '#eef0ea' : '#bfe3fb'}" opacity=".85"/>
        ${shaken < 2 || !dis ? Array.from({ length: 12 }, (_, k) => `<rect x="${8 + (k * 9) % 30}" y="${shaken === 2 ? 186 + (k % 3) * 5 : 190 + (k % 3) * 4}" width="5" height="5" fill="${col}" stroke="#aaa" stroke-width=".5"/>`).join('') : ''}</g>${T(24, 250, nm, 15)}${shaken === 2 ? T(24, 274, dis ? '✅ tan' : '❌ không tan', 15, dis ? '#2e7d32' : '#c0392b') : ''}</g>`;
      const draw = () => L.svg('0 0 600 300', `<rect width="600" height="300" rx="18" fill="#f6f7fb"/><rect x="60" y="100" width="480" height="14" rx="6" fill="#c99a6a"/>${tube(100, 'Đường', '#fff', 1)}${tube(276, 'Muối ăn', '#fff', 1)}${tube(452, 'Bột đá vôi', '#e9e3d6', 0)}${T(300, 34, 'Mỗi ống: 5 mL nước và 1 thìa chất rắn', 16)}`);
      draw();
      L.btn('🤝 Lắc đều ba ống nghiệm', async b => { if (shaken) return; b.disabled = true; shaken = 1; draw(); await sleep(1600); shaken = 2; draw(); L.ok('tubes', '**Đường** và **muối ăn** tan hết, nước trong suốt. **Bột đá vôi** hầu như **không tan**, làm nước đục rồi lắng xuống.'); });
      L.say('Bấm **Lắc đều** và quan sát chất nào tan, chất nào không tan.');
    }
    function temp() {
      let n = 0; const CAP = [7, 3];
      const draw = () => {
        const cup = (x, k, nm, col) => { const left = Math.max(0, n - CAP[k]); return `${beaker(x, 80, 150, 160, water(150, 160, .8, col) + Array.from({ length: left * 4 }, (_, j) => `<rect class="drop-in" x="${14 + (j * 11) % 120}" y="${146 - Math.floor(j / 11) * 6}" width="7" height="7" fill="#fff" stroke="#bbb"/>`).join('') + (k === 0 ? `<g class="rise"><path d="M40 10 q-8 -14 0 -28 q8 -14 0 -28 M100 10 q-8 -14 0 -28 q8 -14 0 -28" stroke="#c7ccd2" stroke-width="4" fill="none"/></g>` : ''))}
          ${T(x + 75, 270, nm, 16)}${T(x + 75, 296, left ? 'Không tan thêm được (còn ' + left + ' thìa)' : 'Đã tan hết ' + n + ' thìa', 14, left ? '#c0392b' : '#2e7d32')}`; };
        L.svg('0 0 600 310', `<rect width="600" height="310" rx="18" fill="#f6f7fb"/>${cup(60, 0, '🔥 Nước nóng', '#ffd1c4')}${cup(390, 1, '🧊 Nước lạnh', '#bfe3fb')}${T(300, 40, 'Đã thêm: ' + n + ' thìa đường vào mỗi cốc', 17)}`);
      };
      draw();
      L.btn('🥄 Thêm 1 thìa đường, khuấy đều', () => {
        if (n >= 9) { L.say('Đủ rồi! So sánh hai cốc nhé.'); return; } n++; draw();
        if (n === CAP[1] + 1) L.say('Cốc **nước lạnh** bắt đầu **không tan thêm** được nữa, đường đọng dưới đáy!');
        if (n >= CAP[1] + 2) L.ok('temp', 'Trong **nước nóng**, đường tan **nhanh và nhiều hơn** trong nước lạnh. Chất rắn thường tan tốt hơn khi **tăng nhiệt độ**.');
      });
      L.say('Thêm **từng thìa đường** vào cốc nước nóng và cốc nước lạnh. Cốc nào hoà tan được nhiều hơn?');
    }
    function gas() {
      let open = false, warm = false;
      const draw = () => {
        const n = open ? (warm ? 26 : 14) : 0;
        const bottle = `<g transform="translate(300,280)"><path d="M-40 0 V-150 q0 -26 20 -40 V-216 h40 V-190 q20 14 20 40 V0z" fill="#7a4a1e" opacity=".85" stroke="#4a2a0a" stroke-width="3"/>
          ${open ? '' : '<rect x="-24" y="-234" width="48" height="20" rx="4" fill="#e23b3b"/>'}<rect x="-40" y="-120" width="80" height="44" fill="#e23b3b"/>${T(0, -92, 'NƯỚC NGỌT', 13, '#fff')}
          ${Array.from({ length: n }, (_, k) => `<circle class="bubup" style="animation-delay:${(k % 9) * .2}s" cx="${-28 + (k * 13) % 56}" cy="${-20 - (k * 31) % 150}" r="${2 + k % 4}" fill="#fff" stroke="#e9d2b8"/>`).join('')}
          ${open ? `<g class="rise">${Array.from({ length: warm ? 10 : 5 }, (_, k) => `<circle cx="${-14 + (k * 7) % 28}" cy="${-230 - (k * 13) % 40}" r="${3 + k % 3}" fill="#fff" stroke="#ccc"/>`).join('')}</g>` : ''}</g>`;
        L.svg('0 0 600 300', `<rect width="600" height="300" rx="18" fill="${warm ? '#fff1e6' : '#f6f7fb'}"/>${bottle}${T(130, 120, warm ? '☀️ Để chỗ nóng' : '', 18, '#c0392b')}${T(470, 120, open ? 'Sủi bọt!' : 'Nắp đang đóng', 18, open ? '#c2477e' : '#4a4f86')}${open ? T(470, 150, 'khí carbon dioxide', 14) + T(470, 170, 'thoát ra', 14) : ''}`);
      };
      draw();
      L.btn('🔓 Mở nắp chai', b => { open = true; b.disabled = true; draw(); L.ok('gas', 'Bọt khí sủi lên: đó là khí **carbon dioxide** đã được nén, **hoà tan** trong nước ngọt, giờ thoát ra.'); });
      L.btn('☀️ Để chai ra chỗ nóng', () => { if (!open) { L.say('Mở nắp chai trước đã!'); return; } warm = true; draw(); L.say('Nóng lên, khí thoát ra **mạnh hơn**: chất khí tan **ít hơn** khi nhiệt độ tăng, ngược với chất rắn.'); });
      L.say('Chất khí cũng tan được trong nước! Bấm **Mở nắp chai** và quan sát.');
    }
    $$('.vtabs .btn', L.ui)[0].click();
  };

  /* ===== Bài 17: lọc, cô cạn, chiết ===== */
  SIM.separate = function (L) {
    L.tabs(['🧻 Lọc', '🔥 Cô cạn', '🫗 Chiết'], i => { L.ctrl.innerHTML = ''; [filter, evap, funnel][i](); });
    function filter() {
      let soil = 0, settled = false, paper = false, poured = 0, iv = null;
      const draw = () => {
        const muddy = soil && !settled;
        const src = beaker(40, 120, 110, 150, water(110, 150, .8 - poured * .5, muddy ? '#b08a5a' : '#c9b48a', muddy ? .85 : .6) + (settled ? '<rect x="4" y="132" width="102" height="16" rx="4" fill="#8a5a2b" class="drop-in"/>' : '') + (muddy ? dots(30, 8, 40, 94, 100, 1.8, '#7a4a1e', 'jig', 3) : ''));
        const fun = `<g transform="translate(380,120)"><path d="M-70 0 L0 80 L70 0z" fill="#e9f6ff" fill-opacity=".5" stroke="#5b8fb0" stroke-width="3"/><path d="M-6 80 V130 h12 V80" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="3"/>
          ${paper ? `<path d="M-60 6 L0 74 L60 6z" fill="#fff" stroke="#cfd3d8" stroke-width="2" class="drop-in"/>${poured > .1 ? `<path d="M-30 50 q30 14 60 0 L0 74z" fill="#8a5a2b" opacity="${Math.min(.9, poured * 1.4)}"/>` : ''}` : ''}
          ${iv ? `<path d="M-40 4 L-20 30 L20 30 L40 4z" fill="${paper ? '#c9b48a' : '#b08a5a'}" opacity=".6"/>` : ''}</g>`;
        const out = beaker(345, 260, 70, 40, poured > 0 ? water(70, 40, Math.min(.85, poured), paper ? '#bfe3fb' : '#b08a5a', .8) : '');
        const stream = iv ? `<path d="M150 130 q120 -40 200 10" stroke="${settled ? '#c9b48a' : '#b08a5a'}" stroke-width="7" fill="none" opacity=".75"/><g class="rain"><path d="M380 252 v10" stroke="${paper ? '#9ccaf9' : '#b08a5a'}" stroke-width="4"/></g>` : '';
        L.svg('0 0 600 320', `<rect width="600" height="320" rx="18" fill="#f6f7fb"/><path d="M500 300 V90 M500 120 h-80" stroke="#6c727a" stroke-width="7"/>${src}${fun}${out}${stream}
          ${T(95, 300, 'Cốc nước đất', 15)}${T(510, 60, poured >= 1 ? (paper ? 'Nước lọc trong hơn!' : 'Vẫn còn đục!') : '', 18, paper ? '#2e7d32' : '#c0392b')}`);
      };
      draw();
      L.btn('🥄 Cho đất vào nước, khuấy mạnh', b => { soil = 1; settled = false; b.disabled = true; draw(); L.say('Nước **đục** đều. Giờ dừng khuấy và **để lắng**.'); });
      L.btn('⏳ Để lắng rồi gạn', () => { if (!soil) { L.say('Cho đất vào nước trước đã!'); return; } settled = true; draw(); L.say('Hạt đất **nặng hơn** lắng xuống đáy. Lớp nước phía trên là **nước gạn**, vẫn hơi đục.'); });
      L.btn('📄 Gấp giấy lọc, đặt vào phễu', b => { paper = true; b.disabled = true; draw(); L.say('Giấy lọc có **lỗ nhỏ li ti**, sẽ giữ lại hạt rắn to hơn lỗ.'); });
      L.btn('🫗 Rót nước gạn vào phễu', b => {
        if (!settled) { L.say('Hãy **để lắng** rồi mới gạn lấy lớp nước phía trên nhé.'); return; }
        if (iv) return; b.disabled = true; poured = 0;
        iv = setInterval(() => { poured = Math.min(1, poured + .1); draw(); if (poured >= 1) { clearInterval(iv); iv = null; draw(); b.disabled = false;
          if (paper) L.ok('loc', '**Nước lọc** trong hơn nước gạn. Đất bị **giấy lọc giữ lại**. Lọc tách chất rắn **không tan** ra khỏi chất lỏng.');
          else L.say('Không có giấy lọc nên nước chảy ra vẫn **đục**! Đặt **giấy lọc** vào phễu rồi thử lại.'); } }, 300);
      });
      L.say('Làm sạch nước đục: **khuấy**, **để lắng**, đặt **giấy lọc**, rồi **rót** từ từ.');
    }
    function evap() {
      let w = 1, iv = null;
      const draw = () => {
        const salt = Math.round((1 - w) * 16);
        L.svg('0 0 600 320', `<rect width="600" height="320" rx="18" fill="#f6f7fb"/>
          <path d="M200 130 q100 80 200 0z" fill="#fff" stroke="#9aa0a6" stroke-width="4"/>${w > 0 ? `<path d="M${215 + (1 - w) * 30} ${138 + (1 - w) * 12} q${85 - (1 - w) * 30} ${60 * w + 6} ${170 - (1 - w) * 60} 0z" fill="#bfe3fb" opacity=".8"/>` : ''}
          ${Array.from({ length: salt }, (_, k) => `<rect class="drop-in" x="${262 + (k * 9) % 76}" y="${160 + (k % 3) * 4}" width="7" height="7" fill="#fff" stroke="#aaa"/>`).join('')}
          ${iv ? `<g class="rise"><path d="M260 110 q-10 -16 0 -32 q10 -16 0 -32 M300 104 q-10 -16 0 -32 q10 -16 0 -32 M340 110 q-10 -16 0 -32 q10 -16 0 -32" stroke="#9ccaf9" stroke-width="5" fill="none"/></g>` : ''}
          <path d="M220 160 L240 220 M380 160 L360 220" stroke="#6c727a" stroke-width="5"/>${lamp(300, 300, !!iv)}
          ${T(300, 40, w >= 1 ? 'Bát sứ đựng nước muối' : w > 0 ? 'Nước đang bay hơi...' : 'Nước bay hơi hết, còn lại muối!', 19)}${T(120, 160, 'Nước: ' + Math.round(w * 100) + '%', 16, '#1f6fa8')}`);
      };
      draw();
      L.btn('🔥 Đun nóng bát nước muối', b => { if (iv || w <= 0) return; b.disabled = true; iv = setInterval(() => { w = Math.max(0, w - .08); draw(); if (w <= 0) { clearInterval(iv); iv = null; draw(); L.ok('cocan', '**Cô cạn**: làm dung môi (nước) **bay hơi** hết, thu được chất rắn (muối) còn lại. Người làm muối dùng **nắng, gió** để làm việc này!'); } }, 420); });
      L.say('Muối đã tan trong nước, không lọc được. Thử **đun nóng** xem sao!');
    }
    function funnel() {
      let mixed = true, open = false, wv = 1, oil = 1, outW = 0, outO = 0, iv = null, done = false;
      const draw = () => {
        const top = 50, mid = 150, bot = 240; // vùng chứa: trên (dầu) giữa (ranh giới) dưới (nước)
        const wh = (bot - mid) * wv, oh = (mid - top) * oil; const wy = bot - wh, oy = wy - oh;
        const body = mixed ? `${dots(40, 236, 70, 128, 160, 4, '#f5c518', 'jig', 7)}<rect x="232" y="62" width="136" height="178" fill="#bfe3fb" opacity=".45"/>`
          : `<rect x="232" y="${wy}" width="136" height="${wh}" fill="#7cc4f5" opacity=".8" style="transition:all .3s"/><rect x="232" y="${oy}" width="136" height="${oh}" fill="#f5c518" opacity=".85" style="transition:all .3s"/>`;
        L.svg('0 0 600 380', `<rect width="600" height="380" rx="18" fill="#f6f7fb"/><path d="M160 360 V30 M160 60 h70" stroke="#6c727a" stroke-width="7"/>
          <clipPath id="fc"><path d="M280 40 h40 v12 q50 30 50 90 q0 60 -46 100 v20 h-28 v-20 q-46 -40 -46 -100 q0 -60 50 -90z"/></clipPath>
          <g clip-path="url(#fc)">${body}</g><path d="M280 40 h40 v12 q50 30 50 90 q0 60 -46 100 v20 h-28 v-20 q-46 -40 -46 -100 q0 -60 50 -90z" fill="none" stroke="#5b8fb0" stroke-width="3"/>
          <rect x="296" y="262" width="8" height="46" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2"/><rect x="${open ? 296 : 280}" y="276" width="${open ? 8 : 40}" height="10" rx="4" fill="#c2477e" style="transition:all .3s"/>
          ${open ? `<g class="rain"><path d="M300 310 v14" stroke="${wv > 0 ? '#7cc4f5' : '#f5c518'}" stroke-width="4"/></g>` : ''}
          ${beaker(260, 320, 80, 50, `${outW > 0 ? `<rect x="2" y="${48 - outW * 40}" width="76" height="${outW * 40}" fill="#7cc4f5" opacity=".8"/>` : ''}${outO > 0 ? `<rect x="2" y="${48 - outW * 40 - outO * 40}" width="76" height="${outO * 40}" fill="#f5c518" opacity=".9"/>` : ''}`)}
          ${T(470, 110, mixed ? 'Dầu và nước lẫn vào nhau' : 'Đã tách hai lớp', 15)}${!mixed ? T(470, 140, '🟡 dầu ăn ở trên', 14, '#b08400') + T(470, 164, '🔵 nước ở dưới', 14, '#1f6fa8') : ''}${T(470, 230, 'Khoá: ' + (open ? 'đang MỞ' : 'đóng'), 16, open ? '#c2477e' : '#4a4f86')}`);
      };
      draw();
      const stop = () => { if (iv) { clearInterval(iv); iv = null; } };
      L.btn('⏳ Để yên cho tách lớp', b => { mixed = false; b.disabled = true; draw(); L.say('Dầu ăn **nhẹ hơn** nổi lên trên, nước **nặng hơn** ở dưới. Giờ **mở khoá từ từ** cho nước chảy xuống, và **đóng khoá kịp lúc** dầu chạm khoá!'); });
      const kb = L.btn('🔓 Mở khoá', () => {
        if (mixed) { L.say('Phải **để yên cho tách lớp** trước đã.'); return; }
        if (done) return;
        open = !open; kb.textContent = open ? '🔒 Đóng khoá' : '🔓 Mở khoá'; draw();
        if (open) { iv = setInterval(() => { if (wv > 0) { wv = Math.max(0, wv - .045); outW = Math.min(1, outW + .045 * .7); } else { oil = Math.max(0, oil - .05); outO += .03; } draw(); if (outO > .15) { stop(); open = false; kb.textContent = '🔓 Mở khoá'; draw(); L.say('Ối! Đóng khoá **muộn quá**, dầu đã chảy lẫn xuống cốc. Bấm **Làm lại** để thử lần nữa nhé.'); } }, 260); }
        else { stop();
          if (wv <= .06 && outO === 0) { done = true; L.ok('chiet', 'Tuyệt! Nước ở cốc, dầu ở lại phễu. **Chiết** tách hai chất lỏng **không tan** vào nhau. Mở khoá **từ từ** để kịp đóng lại.'); }
          else if (outO === 0) L.say('Vẫn còn nước trong phễu. Mở khoá tiếp, nhớ **đóng kịp lúc** dầu chạm khoá nhé.'); }
      });
      L.btn('🔁 Làm lại', () => { stop(); mixed = false; open = false; wv = 1; oil = 1; outW = 0; outO = 0; done = false; kb.textContent = '🔓 Mở khoá'; draw(); L.say('Làm lại nào. Mở khoá, theo dõi **ranh giới** giữa dầu và nước nhé.'); });
      L.say('Trong **phễu chiết** có dầu ăn và nước vừa lắc. Bấm **Để yên** trước nhé.');
    }
    $$('.vtabs .btn', L.ui)[0].click();
  };

  /* ===== Bài 18: phóng to để thấy tế bào ===== */
  SIM.cellZoom = function (L) {
    const S = [
      { k: 'leaf', n: '🍃 Lá cây', macro: '<path d="M-150 90 q20 -200 300 -200 q-20 200 -300 200z" fill="#5cb85c" stroke="#2e7d32" stroke-width="6"/><path d="M-150 90 q140 -110 300 -200" stroke="#2e7d32" stroke-width="5" fill="none"/>', micro: Array.from({ length: 16 }, (_, k) => `<g transform="translate(${-180 + (k % 4) * 120},${-130 + Math.floor(k / 4) * 90}) scale(.62)">${CELL.plantCell()}</g>`).join(''), need: 100, say: 'Lá cây gồm rất nhiều **tế bào** hình chữ nhật, có **lục lạp** màu xanh.' },
      { k: 'skin', n: '✋ Da tay', macro: '<path d="M-60 140 v-160 q0 -20 16 -20 q16 0 16 20 v-60 q0 -20 16 -20 q16 0 16 20 v60 v-70 q0 -20 16 -20 q16 0 16 20 v80 v-50 q0 -20 16 -20 q16 0 16 20 v150 q0 60 -60 60 h-20 q-60 0 -60 -60z" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="5"/>', micro: Array.from({ length: 20 }, (_, k) => `<g transform="translate(${-200 + (k % 5) * 100 + (Math.floor(k / 5) % 2) * 30},${-140 + Math.floor(k / 5) * 90}) scale(.48)">${CELL.animalCell()}</g>`).join(''), need: 100, say: 'Da người cũng được tạo nên từ **tế bào**: nhiều tế bào xếp sát nhau.' },
      { k: 'onion', n: '🧅 Vảy hành', macro: '<path d="M-120 120 q-30 -180 120 -230 q150 50 120 230 q-120 50 -240 0z" fill="#e9c6e6" stroke="#9b59b6" stroke-width="6"/><path d="M-70 110 q-16 -140 70 -190 q86 50 70 190" fill="none" stroke="#9b59b6" stroke-width="3"/>', micro: Array.from({ length: 12 }, (_, k) => { const c = k % 3, r = Math.floor(k / 3); return `<path d="M${-210 + c * 140 + (r % 2) * 40} ${-150 + r * 80} h134 l6 74 h-140z" fill="#f6eef8" stroke="#9b59b6" stroke-width="5"/><ellipse cx="${-160 + c * 140 + (r % 2) * 40}" cy="${-112 + r * 80}" rx="12" ry="9" fill="#8a5fb8"/>`; }).join(''), need: 100, say: 'Tế bào vảy hành **dài**, xếp sát nhau như những viên gạch.' },
      { k: 'egg', n: '🐟 Trứng cá', macro: Array.from({ length: 9 }, (_, k) => `<circle cx="${-90 + (k % 3) * 90}" cy="${-80 + Math.floor(k / 3) * 80}" r="34" fill="#f5a623" stroke="#c46a00" stroke-width="4"/><circle cx="${-100 + (k % 3) * 90}" cy="${-90 + Math.floor(k / 3) * 80}" r="9" fill="#fff3a0"/>`).join(''), micro: '<circle r="190" fill="#f5a623" stroke="#c46a00" stroke-width="8"/><circle cx="-60" cy="-60" r="50" fill="#fff3a0" opacity=".8"/><circle cx="50" cy="40" r="40" fill="#c46a00" opacity=".5"/>', need: 3, say: 'Mỗi quả trứng cá là **một tế bào** rất to, nhìn được bằng **mắt thường**!' }];
    let si = 0, z = 1;
    function draw() {
      const s = S[si], lz = Math.log10(z), t = Math.max(0, Math.min(1, (lz - Math.log10(s.need) + .6) / .6));
      const sc = 1 + lz * .6;
      L.svg('0 0 600 400', `<rect width="600" height="400" rx="18" fill="#f6f7fb"/><circle cx="300" cy="200" r="176" fill="#fffdf2" stroke="#1f2459" stroke-width="12"/>
        <clipPath id="zc"><circle cx="300" cy="200" r="170"/></clipPath><g clip-path="url(#zc)"><g transform="translate(300,200)">
          <g opacity="${(1 - t).toFixed(2)}" transform="scale(${(sc * (s.k === 'egg' ? 1 : 1.3)).toFixed(2)})">${s.macro}</g><g opacity="${t.toFixed(2)}" transform="scale(${(.6 + t * .4).toFixed(2)})">${s.micro}</g></g></g>
        ${T(300, 26, 'Phóng to: ' + Math.round(z) + ' lần ' + (z < 2 ? '(mắt thường)' : z < 20 ? '(kính lúp)' : '(kính hiển vi)'), 18, '#4a4f86')}`);
      if (t >= .98) L.ok(s.k, s.say);
    }
    L.tabs(S.map(s => s.n), i => { si = i; z = 1; zi.value = 0; draw(); L.say('Kéo thanh **Phóng to** để soi ' + S[i].n.slice(3).toLowerCase() + '.'); });
    const zi = L.slider('🔎 Phóng to', 0, 3, .02, 0, v => { z = Math.pow(10, v); draw(); });
    $$('.vtabs .btn', L.ui)[0].click();
  };

  /* ===== Bài 19: ghép tế bào động vật và thực vật ===== */
  SIM.cellBuilder = function (L) {
    const P = [['mem', 'Màng tế bào', 'bao bọc tế bào chất, **trao đổi chất** giữa tế bào và môi trường'], ['cyt', 'Tế bào chất', 'nơi diễn ra phần lớn **hoạt động trao đổi chất**'], ['nuc', 'Nhân', 'chứa vật chất di truyền, **điều khiển** mọi hoạt động sống'],
      ['wall', 'Thành tế bào', 'quy định **hình dạng** và **bảo vệ** tế bào'], ['chl', 'Lục lạp', 'chứa **diệp lục**, giúp **quang hợp**'], ['vac', 'Không bào lớn', 'chứa sắc tố, chất thải, **dự trữ** dinh dưỡng']];
    const has = { a: new Set(), p: new Set() }; let pick = null;
    function cell(side) {
      const S = has[side], x = side === 'a' ? 150 : 450;
      const plant = side === 'p';
      return `<g transform="translate(${x},200)" data-side="${side}" class="hot" style="cursor:pointer">
        <rect x="-140" y="-150" width="280" height="300" rx="20" fill="#fff" stroke="#dfe2f5" stroke-width="3" stroke-dasharray="8 6"/>
        ${!S.size ? T(0, 6, 'Chạm để đặt', 16, '#9aa0b8') : ''}
        ${S.has('wall') ? '<rect x="-120" y="-96" width="240" height="192" rx="14" fill="#c9e7a6" stroke="#5d9b2f" stroke-width="12" class="drop-in"/>' : ''}
        ${S.has('mem') ? (plant ? '<rect x="-106" y="-82" width="212" height="164" rx="10" fill="#fff" stroke="#8cc152" stroke-width="4" class="drop-in"/>' : '<path d="M-104 -14 q-8 -72 64 -84 q58 -14 102 24 q48 38 28 92 q-18 58 -86 62 q-72 6 -98 -38 q-14 -26 -10 -56z" fill="#fff" stroke="#d0587e" stroke-width="7" class="drop-in"/>') : ''}
        ${S.has('cyt') ? (plant ? '<rect x="-102" y="-78" width="204" height="156" rx="8" fill="#eaf7d8" class="drop-in"/>' : '<path d="M-98 -14 q-6 -66 60 -78 q54 -12 96 22 q44 36 26 86 q-16 54 -80 58 q-66 6 -92 -36 q-12 -24 -10 -52z" fill="#ffe3ea" class="drop-in"/>') : ''}
        ${S.has('vac') ? '<rect x="-46" y="-50" width="120" height="96" rx="36" fill="#d4ecff" stroke="#6aa8d8" stroke-width="3" class="drop-in"/>' : ''}
        ${S.has('chl') ? [[-86, -56], [-90, 0], [-84, 52], [86, -56], [90, 44], [-20, 62], [30, -64]].map(([x, y]) => `<ellipse class="drop-in" cx="${x}" cy="${y}" rx="15" ry="9" fill="#3fae49" stroke="#2a7d33" stroke-width="2"/>`).join('') : ''}
        ${S.has('nuc') ? `<circle class="drop-in" cx="${plant ? -70 : 4}" cy="${plant ? -22 : 2}" r="${plant ? 20 : 32}" fill="#b49be6" stroke="#6b4fb8" stroke-width="4"/>` : ''}
        ${T(0, 178, (plant ? '🌿 Tế bào thực vật' : '🐾 Tế bào động vật') + ' (' + S.size + '/' + (plant ? 6 : 3) + ')', 17)}</g>`;
    }
    const draw = () => L.svg('0 0 600 400', `<rect width="600" height="400" rx="18" fill="#f6f7fb"/>${cell('a')}${cell('p')}`);
    draw();
    L.stage.addEventListener('click', e => { const g = e.target.closest('[data-side]'); if (g) put(g.dataset.side); });
    const r = L.row(); r.innerHTML = '<b style="width:100%">Chọn một thành phần, rồi chạm vào tế bào:</b>';
    const btns = {};
    P.forEach(([k, n]) => { const b = h(`<button class="btn small light">${n}</button>`); b.onclick = () => { beep('tap'); pick = k; Object.values(btns).forEach(x => x.classList.add('light')); b.classList.remove('light'); L.say('Đã chọn **' + n + '**. Chạm vào tế bào cần đặt.'); }; btns[k] = b; r.appendChild(b); });
    function put(side) {
      if (!pick) { L.say('Chọn một **thành phần** ở bên dưới trước nhé.'); return; }
      const p = P.find(x => x[0] === pick), S = has[side];
      if (side === 'a' && ['wall', 'chl', 'vac'].includes(pick)) { beep('bad'); L.say('Tế bào động vật **không có ' + p[1].toLowerCase() + '**. ' + (pick === 'chl' ? 'Động vật không tự quang hợp được.' : pick === 'wall' ? 'Vì vậy tế bào động vật mềm, dễ đổi hình dạng.' : 'Chỉ tế bào thực vật mới có không bào lớn.')); return; }
      if (S.has(pick)) { L.say(p[1] + ' đã có rồi!'); return; }
      S.add(pick); beep('ok'); draw(); L.say('**' + p[1] + '**: ' + p[2] + '.');
      if (has.a.size === 3) L.ok('animal', 'Tế bào động vật có 3 thành phần chính: **màng tế bào, tế bào chất, nhân**.');
      if (has.p.size === 6) L.ok('plant', 'Tế bào thực vật có thêm **thành tế bào, lục lạp, không bào lớn**. Thành tế bào giúp cây **cứng cáp** dù không có xương!');
    }
    L.say('Hãy **lắp ráp** hai tế bào: chọn thành phần rồi chạm vào tế bào phù hợp.');
  };

  /* ===== Bài 20: tế bào lớn lên và phân chia ===== */
  SIM.cellDivide = function (L) {
    let cells = [{ s: .5 }], gen = 0, busy = false;
    const pos = (i, n) => { const cols = ({ 1: 1, 2: 2, 4: 2 })[n] || 4, rows = Math.ceil(n / cols); const cw = 560 / cols, ch = 300 / rows; return [20 + cw * (i % cols) + cw / 2, 50 + ch * Math.floor(i / cols) + ch / 2, Math.min(cw, ch) / 190]; };
    function draw(split) {
      const n = cells.length;
      L.svg('0 0 600 380', `<rect width="600" height="380" rx="18" fill="#f6f7fb"/>${cells.map((c, i) => { const [x, y, k] = pos(i, n); const s = c.s * k;
        return split ? `<g transform="translate(${x},${y})"><g transform="translate(${-30 * s},0) scale(${s * .7})"><g class="drop-in">${CELL.animalCell({ nr: 20 })}</g></g><g transform="translate(${30 * s},0) scale(${s * .7})"><g class="drop-in">${CELL.animalCell({ nr: 20 })}</g></g></g>`
          : `<g transform="translate(${x},${y}) scale(${s.toFixed(3)})" style="transition:transform .6s">${CELL.animalCell({ nr: 18 + c.s * 10 })}</g>`; }).join('')}
        <rect x="20" y="350" width="560" height="14" rx="7" fill="#e3e6f3"/><rect x="20" y="350" width="${Math.min(560, 560 * cells.length * cells[0].s / 16)}" height="14" rx="7" fill="#79c67f" style="transition:width .6s"/>${T(300, 342, 'Số tế bào: ' + n + ' · Kích thước: ' + (cells[0].s >= 1 ? 'trưởng thành' : cells[0].s > .7 ? 'đang lớn' : 'còn nhỏ'), 16)}`);
    }
    draw();
    L.btn('🍎 Trao đổi chất (cho tế bào lớn lên)', () => {
      if (busy) return; if (cells[0].s >= 1) { L.say('Tế bào đã **trưởng thành**, không lớn thêm được nữa. Giờ nó sẽ **phân chia**!'); return; }
      cells.forEach(c => c.s = Math.min(1, +(c.s + .25).toFixed(2))); draw();
      if (cells[0].s >= 1) L.ok('grow', 'Nhờ **trao đổi chất**, tế bào lớn dần thành **tế bào trưởng thành**. Tế bào không lớn lên mãi được!'); else L.say('Tế bào chất và nhân **to dần** lên...');
    });
    L.btn('➗ Phân chia', async () => {
      if (busy) return;
      if (cells[0].s < 1) { beep('bad'); L.say('Tế bào còn nhỏ! Phải lớn đến **một kích thước nhất định** mới phân chia được.'); return; }
      if (cells.length >= 16) { L.say('Đã có 16 tế bào rồi, giỏi quá!'); return; }
      busy = true; draw(true); await sleep(900);
      cells = Array.from({ length: cells.length * 2 }, () => ({ s: .5 })); gen++; draw(); busy = false;
      L.say('Từ ' + cells.length / 2 + ' tế bào **phân chia** thành **' + cells.length + ' tế bào con**.');
      if (gen === 1) L.ok('div', 'Một tế bào mẹ **phân chia** thành **hai tế bào con**: đó là **sự sinh sản** của tế bào.');
      if (cells.length >= 8) L.ok('eight', 'Lớn lên rồi phân chia liên tục: 1 → 2 → 4 → 8... Nhờ vậy cơ thể có **hàng tỉ tế bào** và **lớn lên**!');
    });
    L.say('Đây là **một tế bào con** mới hình thành. Cho nó **trao đổi chất** để lớn lên nhé!');
  };

  /* ===== Bài 21: làm tiêu bản tế bào biểu bì hành, quan sát trứng cá ===== */
  SIM.onionPrep = function (L) {
    L.tabs(['🧅 Tiêu bản vảy hành', '🐟 Trứng cá'], i => { L.ctrl.innerHTML = ''; [onion, egg][i](); });
    function seq(steps, drawStep, onDone) {
      let i = 0; drawStep(0);
      const r = L.row(); r.innerHTML = '<b style="width:100%">Chọn bước tiếp theo:</b>';
      shuffle(steps.map((s, k) => k)).forEach(k => { const b = h(`<button class="btn small light">${steps[k][0]}</button>`); b.onclick = () => {
        if (k === i) { b.classList.remove('light'); b.classList.add('green'); b.disabled = true; beep('ok'); i++; drawStep(i); L.say('Bước ' + i + ': ' + steps[k][1]); if (i === steps.length) setTimeout(onDone, 700); }
        else { beep('bad'); L.say('Chưa đúng thứ tự. Bước ' + (i + 1) + ' là gì nhỉ? Gợi ý: ' + steps[i][2]); } }; r.appendChild(b); });
    }
    function onion() {
      const steps = [['🔪 Dao mổ: tách vảy hành, cắt ô vuông', 'Dùng dao mổ tách một vảy hành, cắt ô vuông nhỏ 7 – 8 mm ở **mặt trong**.', 'bắt đầu bằng **dao mổ**.'],
        ['🪡 Kim mũi mác: lột lớp biểu bì', 'Dùng kim mũi mác **lột nhẹ** lớp tế bào biểu bì mỏng trên cùng.', 'lấy lớp **biểu bì** mỏng ra.'],
        ['💧 Nhỏ một giọt nước cất lên lam kính', 'Nhỏ sẵn **một giọt nước cất** lên lam kính.', 'chuẩn bị **giọt nước** trên lam kính.'],
        ['🧅 Đặt lớp biểu bì lên giọt nước', 'Đặt lớp biểu bì lên giọt nước, trải phẳng.', 'đặt **mẫu vật** lên lam kính.'],
        ['🔲 Đậy lamen, trượt từ một cạnh', 'Đậy **lamen** bằng cách trượt từ một cạnh để **không có bọt khí**.', 'đậy **lamen**.'],
        ['🧻 Dùng giấy thấm hút nước thừa', 'Dùng **giấy thấm** thấm phần nước thừa.', 'làm khô phần **nước thừa**.'],
        ['🔬 Đặt lên kính hiển vi, soi 10x rồi 40x', 'Quan sát ở vật kính **10x** rồi chuyển sang **40x**.', 'đưa lên **kính hiển vi**.']];
      let view = false, quiz = null, qi = 0;
      const draw = (i) => {
        const slide = i >= 3 ? `<rect x="180" y="250" width="240" height="26" rx="3" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2"/>${i >= 3 ? '<ellipse cx="300" cy="250" rx="34" ry="7" fill="#bfe3fb"/>' : ''}${i >= 4 ? '<rect x="282" y="242" width="36" height="6" fill="#f3d9f0" class="drop-in"/>' : ''}${i >= 5 ? '<rect x="268" y="236" width="64" height="5" fill="#f4fbff" stroke="#5b8fb0" class="drop-in"/>' : ''}${i >= 6 ? '<rect x="340" y="226" width="40" height="22" fill="#fff" stroke="#cfd3d8" class="drop-in"/>' : ''}` : '';
        const onionB = `<g transform="translate(150,150)"><path d="M-70 40 q-14 -100 70 -126 q84 26 70 126 q-70 32 -140 0z" fill="#e9c6e6" stroke="#9b59b6" stroke-width="3"/>${i >= 1 ? '<rect x="-12" y="-20" width="24" height="24" fill="#fff" stroke="#c2477e" stroke-width="2" stroke-dasharray="3 2" class="drop-in"/>' : ''}${i >= 2 ? '<path d="M14 -20 l60 -40" stroke="#8e949c" stroke-width="4"/><rect x="40" y="-60" width="28" height="18" fill="#f3d9f0" opacity=".8" class="drop-in"/>' : ''}</g>`;
        const drop = i === 3 ? '<g transform="translate(300,190)"><path d="M-4 -60 h8 v40 l-4 12 l-4 -12z" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2"/><rect x="-8" y="-80" width="16" height="22" rx="7" fill="#e23b3b"/><circle cy="10" r="6" fill="#9ccaf9" class="drop-in"/></g>' : '';
        if (view) return;
        L.svg('0 0 600 330', `<rect width="600" height="330" rx="18" fill="#f6f7fb"/>${i < 3 ? onionB : ''}${slide}${drop}${T(300, 36, i === 0 ? 'Làm tiêu bản tế bào biểu bì vảy hành' : 'Đã xong ' + i + '/7 bước', 18)}`);
      };
      const parts = [['wall', 'Thành tế bào'], ['nuc', 'Nhân tế bào'], ['cyt', 'Tế bào chất']];
      const showView = () => {
        view = true;
        const cells = Array.from({ length: 12 }, (_, k) => { const c = k % 4, r = Math.floor(k / 4), x = -230 + c * 120 + (r % 2) * 40, y = -120 + r * 82; return `<path data-p="wall" d="M${x} ${y} h114 l6 78 h-120z" fill="none" stroke="#9b59b6" stroke-width="9"/><path data-p="cyt" d="M${x + 6} ${y + 6} h102 l4 66 h-106z" fill="#f6eef8"/><ellipse data-p="nuc" cx="${x + 40}" cy="${y + 38}" rx="13" ry="10" fill="#8a5fb8"/>`; }).join('');
        L.svg('0 0 600 400', `<rect width="600" height="400" rx="18" fill="#f6f7fb"/><circle cx="300" cy="200" r="180" fill="#fffdf2" stroke="#1f2459" stroke-width="12"/><clipPath id="oc2"><circle cx="300" cy="200" r="174"/></clipPath><g clip-path="url(#oc2)"><g transform="translate(300,200)">${cells}</g></g>${T(300, 30, 'Vật kính 40x: tế bào biểu bì vảy hành', 16, '#4a4f86')}`);
        L.ok('prep', 'Tiêu bản đã xong! Nhìn qua kính hiển vi thấy các tế bào **xếp sát nhau**.');
        quiz = shuffle(parts.slice()); qi = 0; L.say('Trò chơi: chạm vào **' + quiz[0][1] + '**.');
      };
      L.stage.onclick = e => { const t = e.target.closest('[data-p]'); if (!t || !quiz) return; if (t.dataset.p === quiz[qi][0]) { beep('ok'); qi++; if (qi >= quiz.length) { quiz = null; L.ok('parts', 'Đúng hết! Tế bào hành có **thành tế bào** (vì là tế bào thực vật), **tế bào chất** và **nhân**.'); } else L.say('Đúng rồi! Giờ chạm vào **' + quiz[qi][1] + '**.'); } else { beep('bad'); L.say('Chưa đúng, đó là **' + parts.find(p => p[0] === t.dataset.p)[1] + '**. Tìm **' + quiz[qi][1] + '** nhé.'); } };
      seq(steps, draw, showView);
      L.say('Làm tiêu bản theo **đúng thứ tự** các bước nhé!');
    }
    function egg() {
      const steps = [['🥄 Dùng thìa lấy ít trứng cá cho vào đĩa petri', 'Lấy một ít trứng cá cho vào **đĩa petri**.', 'cần lấy **trứng cá** ra trước.'], ['💧 Nhỏ một ít nước vào đĩa', 'Nhỏ thêm **một ít nước** vào đĩa.', 'thêm **nước**.'], ['🪡 Dùng kim mũi mác khoắng nhẹ', 'Khoắng nhẹ để trứng cá **tách rời** nhau.', 'làm các trứng **tách rời**.'], ['🔍 Quan sát bằng kính lúp', 'Quan sát bằng **mắt thường** hoặc **kính lúp**: mỗi quả trứng là **một tế bào**!', 'cuối cùng là **quan sát**.']];
      const draw = i => L.svg('0 0 600 330', `<rect width="600" height="330" rx="18" fill="#f6f7fb"/><ellipse cx="260" cy="200" rx="200" ry="74" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="4"/>${i >= 2 ? '<ellipse cx="260" cy="200" rx="186" ry="64" fill="#bfe3fb" opacity=".6"/>' : ''}
        ${i >= 1 ? Array.from({ length: 16 }, (_, k) => { const sp = i >= 3; return `<circle class="drop-in" cx="${sp ? 110 + (k * 61) % 300 : 230 + (k * 7) % 50}" cy="${sp ? 160 + (k * 23) % 80 : 190 + (k * 5) % 24}" r="12" fill="#f5a623" stroke="#c46a00" stroke-width="2"/>`; }).join('') : ''}
        ${i >= 4 ? `<g><circle cx="470" cy="150" r="80" fill="#fff" fill-opacity=".3" stroke="#2b2d33" stroke-width="9"/><path d="M528 208 l46 46" stroke="#8a5a2b" stroke-width="15" stroke-linecap="round"/><circle cx="470" cy="150" r="48" fill="#f5a623" stroke="#c46a00" stroke-width="4"/><circle cx="458" cy="138" r="14" fill="#fff3a0"/></g>` : ''}${T(300, 36, 'Quan sát tế bào trứng cá', 18)}`);
      seq(steps, draw, () => L.ok('egg', 'Tế bào trứng cá **to**, hình cầu, nhìn rõ bằng mắt thường. Tế bào hành phải dùng **kính hiển vi**.'));
      L.say('Làm theo đúng thứ tự để quan sát tế bào trứng cá.');
    }
    $$('.vtabs .btn', L.ui)[0].click();
  };

  /* ===== Bài 24: soi giọt nước ao ===== */
  SIM.pondDrop = function (L) {
    const O = [['paramecium', 'Trùng giày', 'có **lông bơi** quanh cơ thể hình chiếc giày'], ['euglena', 'Trùng roi xanh', 'có **roi** để bơi và **lục lạp** màu xanh để quang hợp'], ['amoeba', 'Trùng biến hình', 'cơ thể **thay đổi hình dạng** liên tục'], ['rotifer', 'Trùng bánh xe', 'có vòng lông **quay như bánh xe**'], ['vorticella', 'Trùng loa kèn', 'hình chiếc **loa kèn** có cuống'], ['spirillum', 'Xoắn khuẩn', 'là **vi khuẩn** hình xoắn']];
    let step = 0, quiz = null, qi = 0;
    const steps = ['🥄 Khuấy đều nước ao', '💧 Nhỏ 1 giọt lên lam kính, đậy lamen', '🧻 Thấm nước thừa bằng giấy thấm', '🔬 Soi bằng kính hiển vi'];
    function prep() {
      L.svg('0 0 600 340', `<rect width="600" height="340" rx="18" fill="#f6f7fb"/>${beaker(60, 120, 140, 170, water(140, 170, .8, '#a8c98a', .6) + (step >= 1 ? dots(20, 10, 50, 120, 100, 2, '#5d7a3a', 'jig', 5) : ''))}${T(130, 316, 'Cốc nước ao', 15)}
        ${step >= 2 ? `<rect x="280" y="240" width="250" height="26" rx="3" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2"/><ellipse cx="405" cy="240" rx="36" ry="8" fill="#a8c98a" class="drop-in"/><rect x="380" y="230" width="50" height="5" fill="#f4fbff" stroke="#5b8fb0" class="drop-in"/>` : ''}${step >= 3 ? '<rect x="440" y="214" width="44" height="24" fill="#fff" stroke="#cfd3d8" class="drop-in"/>' : ''}
        ${T(300, 36, 'Làm tiêu bản nước ao: ' + step + '/4 bước', 18)}`);
    }
    function view() {
      const pos = [[-150, -80], [120, -100], [-60, 70], [150, 60], [10, -30], [-170, 40]];
      const body = O.map(([k], i) => `<g transform="translate(${pos[i][0]},${pos[i][1]})"><g class="vdrift${i % 3}"><g data-o="${k}" style="cursor:pointer"><circle r="52" fill="#fff" opacity="0"/>${MICRO[k]()}</g></g></g>`).join('');
      L.svg('0 0 600 420', `<rect width="600" height="420" rx="18" fill="#f6f7fb"/><circle cx="300" cy="210" r="196" fill="#f4fbe9" stroke="#1f2459" stroke-width="12"/><clipPath id="pd"><circle cx="300" cy="210" r="190"/></clipPath><g clip-path="url(#pd)"><g transform="translate(300,214)">${body}</g></g>`);
    }
    prep();
    const r = L.row();
    steps.forEach((s, k) => { const b = h(`<button class="btn small light">${s}</button>`); b.onclick = () => {
      if (k !== step) { beep('bad'); L.say('Chưa đúng thứ tự. Bước ' + (step + 1) + ' là: **' + steps[step].slice(3) + '**.'); return; }
      beep('ok'); step++; b.classList.remove('light'); b.classList.add('green'); b.disabled = true;
      if (step < 4) { prep(); L.say(['Khuấy đều để các sinh vật **phân bố đều** trong nước.', 'Đậy lamen cẩn thận để không có bọt khí.', 'Thấm nước tràn ra ngoài lamen.'][k]); }
      else { view(); L.ok('prep', 'Ồ! Trong một giọt nước ao có rất nhiều **sinh vật đơn bào** đang bơi!'); quiz = shuffle(O.slice(0, 4)); qi = 0; L.say('Trò chơi: chạm vào **' + quiz[0][1] + '**.'); }
    }; r.appendChild(b); });
    L.stage.addEventListener('click', e => { const t = e.target.closest('[data-o]'); if (!t) return; const o = O.find(x => x[0] === t.dataset.o);
      if (!quiz) { L.say('Đây là **' + o[1] + '**: ' + o[2] + '.'); return; }
      if (o[0] === quiz[qi][0]) { beep('ok'); L.say('Đúng! **' + o[1] + '** ' + o[2] + '.'); qi++; if (qi >= quiz.length) { quiz = null; setTimeout(() => L.ok('find', 'Em đã tìm đủ 4 sinh vật đơn bào! Chạm vào các sinh vật khác để xem tên nhé.'), 1200); } else setTimeout(() => L.say('Giờ tìm **' + quiz[qi][1] + '**.'), 1400); }
      else { beep('bad'); L.say('Đó là **' + o[1] + '**. Tìm **' + quiz[qi][1] + '** nhé!'); } });
    L.say('Làm tiêu bản giọt nước ao theo **đúng thứ tự** rồi soi kính hiển vi.');
  };
})();
