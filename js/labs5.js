/* Phòng thí nghiệm ảo – Năng lượng (Bài 46–51) */
(function () {
  'use strict';
  const A = window.App, { $$, h, beep } = A;
  const openFirst = L => $$('.vtabs .btn', L.ui)[0].click();
  const SIM = window.SIM, B = window.ART_BIO, I = window.ART_ENERGY;
  const T = (x, y, s, size, col, anchor, w) => `<text x="${x}" y="${y}" font-family="ui-rounded,system-ui,sans-serif" font-weight="${w || 800}" font-size="${size || 18}" fill="${col || '#1f2459'}" text-anchor="${anchor || 'middle'}">${s}</text>`;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const at = (x, y, s, b) => `<g transform="translate(${x},${y}) scale(${s || 1})">${b}</g>`;
  const bg = (w, hh, c) => `<rect width="${w}" height="${hh}" rx="18" fill="${c || '#f6f7fb'}"/>`;
  const num = v => String(Math.round(v * 10) / 10).replace('.', ',');
  const money = v => Math.round(v).toLocaleString('vi-VN').replace(/,/g, '.') + ' đ';
  const K = c => B.kid(c);
  const row = (L, items, cls) => { const r = L.row(); return items.map(([t, fn]) => { const b = h(`<button class="btn small ${cls || 'light'}">${t}</button>`); b.onclick = () => { beep('tap'); fn(b); }; r.appendChild(b); return b; }); };
  const pick = (bs, b) => bs.forEach(x => x.classList.toggle('light', x !== b));
  const tapIn = (L, sel, fn) => L.stage.addEventListener('click', e => { const t = e.target.closest(sel); if (t) fn(t); });
  const bar = (x, y, w, hh, v, c, label) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="6" fill="#eef0f7"/><rect x="${x}" y="${y + hh * (1 - Math.max(0, Math.min(1, v)))}" width="${w}" height="${hh * Math.max(0, Math.min(1, v))}" rx="6" fill="${c}"/>${T(x + w / 2, y + hh + 18, label, 12)}`;
  const spinG = (dur, body) => dur ? `<g class="spin" style="animation-duration:${dur}s">${body}</g>` : `<g>${body}</g>`;
  const alive = L => document.body.contains(L.stage);

  /* ===== Bài 46: Năng lượng và sự truyền năng lượng ===== */
  SIM.energyLab = function (L) {
    const st = { F: 3, t: 1, x: 0, busy: false, log: [], wind: 0, winds: new Set(), temp: 25, fire: false, timer: null };
    function carDraw() {
      const rows = st.log.slice(-4).map((r, i) => `${T(500, 104 + i * 26, r[0], 14)}${T(560, 104 + i * 26, r[1] + ' s', 14)}${T(620, 104 + i * 26, r[2] + ' cm', 14, '#c2477e')}`).join('');
      L.svg('0 0 680 320', `${bg(680, 320, '#f6f9ff')}<rect y="240" width="680" height="80" fill="#e8d6b8"/><path d="M0 240 H680" stroke="#a8743e" stroke-width="3"/>${Array.from({ length: 7 }, (_, k) => `<path d="M${120 + k * 70} 240 v12" stroke="#a8743e" stroke-width="2"/>${T(120 + k * 70, 270, k * 50 + ' cm', 11, '#6b4a2a')}`).join('')}
        ${at(60, 182, .9, K('#5cb85c'))}<path d="M80 128 L112 206" stroke="#e74c3c" stroke-width="6" stroke-linecap="round"/>${st.busy ? `<g class="vdrift0">${[0, 1, 2].map(k => `<path d="M${118 + k * 6} ${200 + k * 10} h${20 + st.F * 8}" stroke="#9ad1f5" stroke-width="${2 + st.F}" stroke-linecap="round"/>`).join('')}</g>` : ''}
        ${at(170 + st.x, 216, .8, I.car('#3fa7f0'))}<rect x="460" y="70" width="200" height="${44 + Math.min(4, st.log.length) * 26}" rx="12" fill="#fff" stroke="#dfe2f5" stroke-width="2"/>${T(500, 90, 'Sức thổi', 12, '#4a4f86')}${T(560, 90, 'Thời gian', 12, '#4a4f86')}${T(620, 90, 'Xe đi', 12, '#4a4f86')}${rows}
        ${T(220, 40, 'Sức thổi: ' + '💨'.repeat(st.F) + '   Thời gian: ' + st.t + ' s', 16)}`);
    }
    function carTab() {
      L.ctrl.innerHTML = ''; st.x = 0; carDraw();
      L.slider('💨 Sức thổi (1 = rất nhẹ, 5 = rất mạnh)', 1, 5, 1, st.F, v => { st.F = v; st.x = 0; carDraw(); });
      L.slider('⏱️ Thời gian thổi (giây)', 1, 3, 1, st.t, v => { st.t = v; st.x = 0; carDraw(); });
      L.btn('🌬️ Thổi qua ống hút!', async () => {
        if (st.busy) return; st.busy = true; st.x = 0; const d = Math.min(440, st.F * st.t * 28 + 8);
        for (let i = 1; i <= 16; i++) { st.x = d * (1 - Math.pow(1 - i / 16, 2)); carDraw(); await sleep(70); }
        st.busy = false; const cm = Math.round(d / 70 * 50); st.log.push(['💨'.repeat(st.F), st.t, cm]); carDraw();
        L.ok('blow', 'Hơi thổi tạo ra **lực đẩy** và **truyền năng lượng** cho xe, xe chạy đi được **' + cm + ' cm**.') || L.say('Xe đi được **' + cm + ' cm**.');
        if (cm >= 280) L.ok('far', 'Thổi **càng mạnh** và **càng lâu**, năng lượng truyền cho xe **càng lớn**, xe chạy **nhanh hơn, xa hơn**! Năng lượng đặc trưng cho **khả năng tác dụng lực**.');
        else if (L.has('blow') && !L.has('far')) setTimeout(() => L.say('Muốn xe chạy **xa hơn** nữa (trên 280 cm), em thử thổi **mạnh hơn**, **lâu hơn** xem!'), 1400);
      }, 'green');
      L.say('Kéo thanh trượt chọn **sức thổi** và **thời gian thổi**, rồi bấm **Thổi**!');
    }
    function windDraw() {
      const w = st.wind, roof = w === 3, pw = [0, 1.6, .5, .3][w], tb = [0, 0, 1.2, .6][w];
      const gust = w ? `<g class="vdrift${w > 1 ? 1 : 0}">${Array.from({ length: w * 3 }, (_, k) => `<path d="M${20 + (k * 37) % 120} ${70 + (k * 29) % 160} h${30 + w * 16}" stroke="#9ad1f5" stroke-width="${2 + w}" stroke-linecap="round"/>`).join('')}</g>` : '';
      L.svg('0 0 680 320', `${bg(680, 320, w === 3 ? '#d9dde6' : '#eaf6ff')}<rect y="270" width="680" height="50" fill="#a8d98a"/>${gust}
        <g transform="translate(180,170)">${spinG(pw, [0, 90, 180, 270].map((a, k) => `<path d="M0 0 L0 -40 L24 -24z" fill="${['#e74c3c', '#ffd84a', '#3fa7f0', '#5cb85c'][k]}" transform="rotate(${a})"/>`).join(''))}<path d="M0 0 V100" stroke="#8a5a2b" stroke-width="5"/><circle r="5" fill="#1f2459"/></g>
        <g transform="translate(360,110)"><path d="M-6 0 L-10 160 H10 L6 0z" fill="#e9eef5" stroke="#9aa0a6" stroke-width="2"/>${spinG(tb, [0, 120, 240].map(a => `<path d="M0 0 q6 -40 0 -78 q-8 38 0 78z" fill="#fff" stroke="#9aa0a6" stroke-width="2" transform="rotate(${a})"/>`).join(''))}<circle r="8" fill="#cfd6e0" stroke="#9aa0a6" stroke-width="2"/></g>
        ${at(440, 240, .7, I.bulb(w === 2 || w === 3))}<path d="M366 268 Q400 290 440 252" stroke="#2d2d3a" stroke-width="3" fill="none"/>
        <g transform="translate(560,270)"><rect x="-50" y="-60" width="100" height="60" fill="#f5e6c8" stroke="#a8743e" stroke-width="2"/><rect x="-36" y="-46" width="22" height="20" fill="#4a5a7a"/><rect x="14" y="-46" width="22" height="20" fill="#4a5a7a"/><g style="transition:transform .8s;transform:${roof ? 'translate(30px,-50px) rotate(35deg)' : 'none'}"><path d="M-60 -60 L0 -104 L60 -60z" fill="#c0392b"/></g></g>
        ${T(340, 40, ['Không có gió', 'Gió nhẹ', 'Gió mạnh', 'Lốc xoáy!'][w], 22, w === 3 ? '#c0392b' : '#1f2459')}`);
    }
    function windTab() {
      L.ctrl.innerHTML = ''; windDraw();
      const say = ['Không có gió: chong chóng, tua-bin **đứng yên**.', 'Gió nhẹ làm **chong chóng quay**, nhưng chưa đủ làm tua-bin quay.', 'Gió mạnh làm **tua-bin gió quay**, tạo ra điện làm **bóng đèn sáng**!', 'Lốc xoáy có năng lượng **rất lớn**: **thổi bay mái nhà**!'];
      const wb = row(L, [['🚫 Tắt gió', 0], ['🍃 Gió nhẹ', 1], ['🌬️ Gió mạnh', 2], ['🌪️ Lốc xoáy', 3]].map(([t, w]) => [t, b => {
        st.wind = w; pick(wb, b); windDraw(); L.say(say[w]); if (w) st.winds.add(w);
        if (st.winds.size === 3) setTimeout(() => L.ok('wind', 'Gió **càng mạnh** thì năng lượng **càng lớn**, tác dụng lực **càng mạnh**. Tắt gió thì chong chóng, tua-bin **dừng lại**.'), 1200);
      }]));
      wb[st.wind].classList.remove('light');
    }
    function heatDraw() {
      const f = Math.max(0, Math.min(1, (st.temp - 20) / 80));
      L.svg('0 0 680 320', `${bg(680, 320, '#fff8f0')}<rect y="270" width="680" height="50" fill="#d9c3a0"/>${at(260, 230, 1.4, I.stove(st.fire))}${at(260, 222, 1.3, I.kettle(st.temp >= 100))}
        ${st.fire ? `<g class="rise">${[200, 320].map(x => `<path d="M${x} 214 q-8 -14 0 -28 q8 -14 0 -28" stroke="#ff9f6b" stroke-width="4" fill="none"/>`).join('')}</g>` : ''}
        <g transform="translate(500,60)"><rect x="-14" y="0" width="28" height="190" rx="14" fill="#fff" stroke="#9aa0a6" stroke-width="3"/><rect x="-7" y="${10 + 160 * (1 - f)}" width="14" height="${160 * f + 10}" fill="#e74c3c"/><circle cx="0" cy="196" r="20" fill="#e74c3c"/>${[0, 50, 100].map(v => `${T(-24, 175 - (v - 20) / 80 * 160 + 5, v + '°', 12, '#4a4f86', 'end')}`).join('')}</g>
        ${T(580, 150, Math.round(st.temp) + ' °C', 30, f > .9 ? '#c0392b' : '#1f2459')}${st.temp >= 100 ? T(580, 190, 'Nước sôi!', 18, '#c0392b') : ''}`);
    }
    function heatTab() {
      L.ctrl.innerHTML = ''; heatDraw(); clearInterval(st.timer);
      st.timer = setInterval(() => {
        if (!alive(L)) { clearInterval(st.timer); return; }
        const old = st.temp; st.temp = st.fire ? Math.min(100, st.temp + 2.5) : Math.max(25, st.temp - .6); if (st.temp !== old) heatDraw();
        if (st.temp >= 100 && old < 100) L.ok('heat', 'Năng lượng từ **bếp** đã **truyền nhiệt** cho ấm nước, làm nước **nóng lên** rồi **sôi**!');
      }, 120);
      row(L, [['🔥 Bật bếp', () => { st.fire = true; heatDraw(); L.say('Bếp đang **truyền nhiệt** cho ấm nước. Xem nhiệt kế nhé!'); }], ['⭕ Tắt bếp', () => { st.fire = false; heatDraw(); L.say('Tắt bếp: không còn năng lượng truyền vào, nước **nguội dần**.'); }]]);
    }
    L.tabs(['🚗 Thổi xe đồ chơi', '🌬️ Gió và chong chóng', '🔥 Truyền nhiệt'], i => { clearInterval(st.timer); [carTab, windTab, heatTab][i](); });
    openFirst(L);
  };

  /* ===== Bài 47: Một số dạng năng lượng ===== */
  SIM.energyDetective = function (L) {
    const FORMS = [['⚽ Động năng', 'd'], ['🏔️ Thế năng', 't'], ['🧪 Hoá năng', 'h'], ['⚡ Điện năng', 'e'], ['💡 Quang năng', 'q'], ['🔥 Nhiệt năng', 'n'], ['🔊 Năng lượng âm', 'a']];
    const OBJ = [
      { k: 'ball', f: 'd', x: 110, y: 260, name: 'Quả bóng đang lăn', why: 'Vật **chuyển động** có **động năng**.', b: () => `<g class="jig">${I.ball()}</g><path d="M-60 0 h30 M-56 -10 h20" stroke="#9aa0b8" stroke-width="4" stroke-linecap="round"/>` },
      { k: 'vase', f: 't', x: 300, y: 80, name: 'Lọ hoa trên giá cao', why: 'Vật ở **trên cao** so với mặt đất có **thế năng hấp dẫn**.', b: () => at(0, 0, .7, I.vase()) },
      { k: 'match', f: 'h', x: 520, y: 250, name: 'Bao diêm', why: 'Que diêm lưu trữ **hoá năng**, giải phóng khi có **phản ứng hoá học** (cháy).', b: () => at(0, 0, .8, I.matches()) },
      { k: 'bat', f: 'e', x: 120, y: 120, name: 'Pin', why: 'Pin cung cấp **điện năng** cho đèn pin, điện thoại.', b: () => I.battery() },
      { k: 'lamp', f: 'q', x: 440, y: 70, name: 'Bóng đèn đang sáng', why: 'Bóng đèn sáng phát ra **năng lượng ánh sáng** (quang năng).', b: () => at(0, 10, 1, I.bulb(true)) },
      { k: 'fire', f: 'n', x: 320, y: 270, name: 'Ngọn lửa bếp', why: 'Ngọn lửa là **nguồn nhiệt**, toả ra **nhiệt năng**.', b: () => I.stove(true) },
      { k: 'spk', f: 'a', x: 580, y: 120, name: 'Chiếc loa đang hát', why: 'Loa rung động phát ra **năng lượng âm**.', b: () => at(0, 0, .7, I.speaker(true)) }
    ];
    const st = { sel: null, done: new Set(), vol: 0 };
    function sceneDraw() {
      const objs = OBJ.map(o => `<g data-o="${o.k}" data-f="${o.f}" style="cursor:pointer" transform="translate(${o.x},${o.y})"><circle r="56" fill="${st.sel === o.k ? '#fff3a8' : st.done.has(o.k) ? '#e3f6e3' : '#ffffff'}" opacity="${st.sel === o.k || st.done.has(o.k) ? .95 : .01}" stroke="${st.sel === o.k ? '#f5a623' : 'none'}" stroke-width="4"/>${o.b()}${st.done.has(o.k) ? '<circle cx="40" cy="-40" r="14" fill="#2f9e44"/><path d="M33 -40 l5 6 l9 -11" stroke="#fff" stroke-width="3" fill="none"/>' : ''}</g>`).join('');
      L.svg('0 0 680 340', `${bg(680, 340, '#fdf6ec')}<rect y="300" width="680" height="40" fill="#d9c3a0"/><rect x="240" y="120" width="130" height="10" fill="#a8743e"/>${objs}${T(340, 330, 'Đã tìm: ' + st.done.size + '/7', 16, '#4a4f86')}`);
    }
    function sceneTab() {
      L.ctrl.innerHTML = ''; st.sel = null; sceneDraw();
      L.say('Em là **thám tử năng lượng**! Chạm vào một đồ vật, rồi chọn **dạng năng lượng** của nó.');
      const fr = L.row(); FORMS.forEach(([t, f]) => { const b = h(`<button class="btn small light">${t}</button>`); b.onclick = () => {
        beep('tap'); const o = OBJ.find(x => x.k === st.sel); if (!o) { L.say('Chạm vào **một đồ vật** trong hình trước đã!'); return; }
        if (o.f !== f) { beep('bad'); L.say('Chưa đúng. Gợi ý: ' + o.name.toLowerCase() + '... nó **đang làm gì**?'); return; }
        st.done.add(o.k); st.sel = null; beep('ok'); sceneDraw(); L.say('Đúng! ' + o.why);
        if (st.done.size === OBJ.length) setTimeout(() => L.ok('detect', 'Em đã tìm đủ **7 dạng năng lượng**: động năng, thế năng hấp dẫn, hoá năng, điện năng, quang năng, nhiệt năng, năng lượng âm!'), 1200);
      }; fr.appendChild(b); });
    }
    tapIn(L, '[data-o]', g => { if (!g.closest('svg')) return; const k = g.dataset.o; if (st.done.has(k)) { L.say('Đồ vật này em đã tìm ra rồi!'); return; } st.sel = k; sceneDraw(); L.say('**' + OBJ.find(o => o.k === k).name + '**: dạng năng lượng gì nhỉ?'); });
    function spkDraw() {
      const v = st.vol, amp = v * 1.2;
      const wave = y => `<path d="M440 ${y} ${Array.from({ length: 8 }, (_, k) => `q10 ${k % 2 ? amp : -amp} 20 0`).join(' ')}" stroke="#3fa7f0" stroke-width="3" fill="none"/>`;
      L.svg('0 0 680 320', `${bg(680, 320, '#f6f0ff')}<rect y="270" width="680" height="50" fill="#d9c3a0"/>${at(200, 190, 1.6, I.speaker(v > 0))}
        ${v ? `<g class="jig">${Array.from({ length: Math.ceil(v / 2) }, (_, k) => `<path d="M${290 + k * 24} ${150 - k * 6} q${16 + k * 4} ${40 + k * 6} 0 ${80 + k * 12}" stroke="#c2477e" stroke-width="3" fill="none" opacity="${1 - k * .15}"/>`).join('')}</g>` : ''}
        <path d="M430 150 h180 l-14 120 h-152z" fill="#cfe9ff" stroke="#5b8fb0" stroke-width="4"/><g class="${v > 2 ? 'jig' : ''}">${wave(168)}${v > 4 ? wave(190) : ''}</g>
        ${T(340, 40, 'Âm lượng: ' + (v ? '🔊'.repeat(Math.ceil(v / 3)) : 'tắt'), 18)}${T(520, 300, v > 6 ? 'Mặt nước rung mạnh!' : v ? 'Mặt nước rung nhẹ' : 'Mặt nước phẳng lặng', 15, '#1f6fa8')}`);
    }
    function spkTab() {
      L.ctrl.innerHTML = ''; spkDraw();
      L.slider('🔊 Âm lượng của loa', 0, 10, 1, st.vol, v => { st.vol = v; spkDraw(); if (v >= 7) L.ok('sound', 'Âm thanh to làm **mặt nước rung mạnh**: loa phát ra **năng lượng âm**, ta nhận biết qua **sự rung động**.'); });
      L.say('Đặt cốc nước gần loa. Tăng **âm lượng** xem mặt nước thế nào!');
    }
    L.tabs(['🔍 Thám tử năng lượng', '🔊 Loa và cốc nước'], i => (i ? spkTab : sceneTab)());
    openFirst(L);
  };

  /* ===== Bài 48: Sự chuyển hoá năng lượng ===== */
  SIM.energyConvert = function (L) {
    const st = { busy: false, sw: { amp: 0, t: 0, timer: null, low: false }, dev: new Set() };
    function ballDraw(y, pe, ke, loss, note) {
      L.svg('0 0 680 340', `${bg(680, 340, '#f6f9ff')}<rect y="300" width="680" height="40" fill="#d9c3a0"/><path d="M60 60 H260" stroke="#c2477e" stroke-dasharray="6 5" stroke-width="2"/>${T(80, 52, '1 m', 13, '#c2477e')}
        ${at(160, 282 - y * 222, 1.2, I.ball())}${bar(380, 60, 50, 200, pe, '#3fa7f0', 'Thế năng')}${bar(460, 60, 50, 200, ke, '#f5a623', 'Động năng')}${bar(540, 60, 50, 200, loss, '#e74c3c', 'Nhiệt + âm')}
        ${T(480, 40, note || 'Năng lượng của quả bóng', 15, '#4a4f86')}`);
    }
    function ballTab() {
      L.ctrl.innerHTML = ''; ballDraw(1, 1, 0, 0, 'Bóng đang được giữ ở độ cao 1 m');
      L.btn('🏀 Thả quả bóng!', async () => {
        if (st.busy) return; st.busy = true; let E = 1, hgt = 1;
        for (let b = 0; b < 4 && alive(L); b++) {
          for (let i = 0; i <= 10; i++) { const y = hgt * (1 - (i / 10) ** 2); ballDraw(y, y, E - y, 1 - E, 'Rơi xuống: thế năng → động năng'); await sleep(45); }
          beep('tap'); E *= .7; ballDraw(0, 0, E, 1 - E, '💥 Chạm đất: một phần thành nhiệt và âm'); await sleep(250); hgt = E;
          for (let i = 10; i >= 0; i--) { const y = hgt * (1 - (i / 10) ** 2); ballDraw(y, y, E - y, 1 - E, 'Nảy lên: động năng → thế năng'); await sleep(45); }
        }
        st.busy = false;
        L.ok('bounce', 'Bóng nảy **thấp dần** vì mỗi lần chạm đất, một phần năng lượng **chuyển hoá thành nhiệt năng và năng lượng âm**. Năng lượng **không mất đi**!');
      }, 'green');
      L.say('Thả quả bóng từ độ cao 1 m. Xem các cột năng lượng thay đổi thế nào!');
    }
    function pendDraw(a2, a1, note) {
      const P = (cx, a, c) => { const r = a * Math.PI / 180, x = cx + Math.sin(r) * 200, y = 40 + Math.cos(r) * 200; return `<path d="M${cx} 40 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#6c727a" stroke-width="2"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="20" fill="${c}" stroke="#1f2459" stroke-width="3"/>`; };
      const yA = 40 + Math.cos(40 * Math.PI / 180) * 200;
      L.svg('0 0 680 320', `${bg(680, 320, '#f6f9ff')}<rect x="180" y="26" width="320" height="16" rx="4" fill="#8a5a2b"/><path d="M80 ${yA} H600" stroke="#c2477e" stroke-width="2" stroke-dasharray="8 6"/>${T(130, yA - 8, 'A', 20, '#c2477e')}${T(560, yA - 8, 'B', 20, '#c2477e')}
        ${P(320, -a1, '#3fa7f0')}${P(360, a2, '#e74c3c')}${T(340, 300, note || '', 15)}`);
    }
    function pendTab() {
      L.ctrl.innerHTML = ''; pendDraw(0, 0, 'Hai quả cầu giống hệt nhau, dây dài bằng nhau');
      L.btn('🔴 Kéo quả cầu (2) đến B rồi thả', async () => {
        if (st.busy) return; st.busy = true;
        for (let i = 0; i <= 8; i++) { pendDraw(40 * i / 8, 0, 'Kéo quả cầu (2) lên B'); await sleep(50); }
        await sleep(300); let top = 40;
        for (let k = 0; k < 3 && alive(L); k++) {
          for (let i = 0; i <= 10; i++) { pendDraw(top * Math.cos(i / 10 * Math.PI / 2), 0, 'Thế năng → động năng'); await sleep(40); }
          beep('tap'); top *= .93;
          for (let i = 0; i <= 10; i++) { pendDraw(0, top * Math.sin(i / 10 * Math.PI / 2), k ? '' : 'Quả cầu (1) lên gần tới A'); await sleep(40); }
          await sleep(200);
          for (let i = 10; i >= 0; i--) { pendDraw(0, top * Math.sin(i / 10 * Math.PI / 2), ''); await sleep(40); }
          beep('tap'); top *= .93;
          for (let i = 0; i <= 10; i++) { pendDraw(top * Math.sin(i / 10 * Math.PI / 2), 0, ''); await sleep(40); }
          await sleep(200);
        }
        pendDraw(0, 0, 'Hai quả cầu dần dừng lại'); st.busy = false;
        L.ok('pendulum', 'Quả cầu (1) lên **gần tới A**, cùng độ cao với B: năng lượng được **truyền** từ quả cầu này sang quả cầu kia. Nó **không lên đúng tới A** vì một phần năng lượng thành **nhiệt** (ma sát, lực cản không khí).');
      }, 'green');
    }
    function swDraw() {
      const s = st.sw, a = s.amp * Math.sin(s.t), r = a * Math.PI / 180, x = 340 + Math.sin(r) * 190, y = 40 + Math.cos(r) * 190;
      L.svg('0 0 680 320', `${bg(680, 320, '#effaf0')}<rect y="280" width="680" height="40" fill="#a8d98a"/><path d="M160 30 H520 M180 30 L140 280 M500 30 L540 280" stroke="#a8743e" stroke-width="8"/>
        <path d="M330 30 L${(x - 20).toFixed(1)} ${y.toFixed(1)} M350 30 L${(x + 20).toFixed(1)} ${y.toFixed(1)}" stroke="#6c727a" stroke-width="3"/><rect x="${(x - 34).toFixed(1)}" y="${(y - 4).toFixed(1)}" width="68" height="10" rx="4" fill="#8a5a2b"/>${at(x, y - 30, .5, K('#f5a623'))}
        ${at(600, 222, .85, K('#c2477e'))}${bar(30, 60, 36, 180, s.amp / 40, '#5cb85c', 'Độ cao')}${T(340, 310, s.amp < 1 ? 'Xích đu dừng lại' : s.amp < 18 ? 'Xích đu lên thấp dần...' : 'Xích đu lên cao', 15)}`);
    }
    function swingTab() {
      L.ctrl.innerHTML = ''; const s = st.sw; clearInterval(s.timer); swDraw();
      s.timer = setInterval(() => {
        if (!alive(L)) { clearInterval(s.timer); return; }
        s.t += .25; s.amp = Math.max(0, s.amp * .985); if (s.amp < 18 && s.amp > 0) s.low = true; swDraw();
      }, 60);
      L.btn('🤲 Mẹ đẩy xích đu', () => {
        const wasLow = s.low && s.amp < 18; s.amp = 40; s.low = false; swDraw();
        if (wasLow) L.ok('swing', 'Mỗi lần đung đưa, một phần năng lượng thành **nhiệt** do **ma sát** và **lực cản không khí**, nên xích đu lên **thấp dần**. Mẹ phải **đẩy** để **bù** phần năng lượng đó!');
        else L.say('Xích đu bay lên cao! Chờ xem xích đu có **giữ được độ cao** không nhé.');
      }, 'green');
      L.say('Bấm **Mẹ đẩy** cho bé chơi xích đu, rồi quan sát xích đu.');
    }
    const DEV = [['🔦 Đèn pin', 'Điện năng', [['Quang năng', '#ffd84a'], ['Nhiệt năng', '#ff9f6b']], o => at(0, 0, 1.2, I.torch(o))], ['🌀 Quạt điện', 'Điện năng', [['Động năng', '#3fa7f0'], ['Năng lượng âm', '#9b59b6'], ['Nhiệt năng', '#ff9f6b']], o => at(0, -20, 1.1, I.fan(o))],
      ['💨 Máy sấy tóc', 'Điện năng', [['Nhiệt năng', '#ff9f6b'], ['Động năng', '#3fa7f0'], ['Năng lượng âm', '#9b59b6']], o => `<path d="M-50 -24 h70 q24 0 24 24 q0 24 -24 24 h-70z" fill="#c2477e"/><rect x="-18" y="22" width="22" height="46" rx="6" fill="#a8376a"/>${o ? '<g class="vdrift0"><path d="M54 -10 q12 -8 24 0 M54 10 q12 -8 24 0" stroke="#ff9f6b" stroke-width="4" fill="none"/></g>' : ''}`],
      ['🍳 Que diêm', 'Hoá năng', [['Nhiệt năng', '#ff9f6b'], ['Quang năng', '#ffd84a']], o => at(0, 20, 1.2, I.matches())]];
    function devDraw(i, on) {
      const d = DEV[i];
      L.svg('0 0 680 300', `${bg(680, 300, '#fffaf0')}<rect x="20" y="110" width="150" height="70" rx="14" fill="${d[1] === 'Hoá năng' ? '#e74c3c' : '#ffd84a'}"/>${T(95, 152, d[1], 18, d[1] === 'Hoá năng' ? '#fff' : '#1f2459')}<path d="M170 145 H230" stroke="#4a4f86" stroke-width="6"/><path d="M230 132 L248 145 L230 158z" fill="#4a4f86"/>
        ${at(330, 150, 1, d[3](on))}${on ? d[2].map(([n, c], k) => { const y = 70 + k * 80; return `<path d="M420 150 Q470 ${y} 500 ${y}" stroke="${c}" stroke-width="8" fill="none"/><rect x="500" y="${y - 26}" width="160" height="52" rx="14" fill="${c}"/>${T(580, y + 6, n, 16)}`; }).join('') : ''}`);
    }
    function devTab() {
      L.ctrl.innerHTML = ''; devDraw(0, false);
      const db = row(L, DEV.map((d, i) => [d[0], b => {
        pick(db, b); devDraw(i, true); st.dev.add(i);
        L.say(d[0].replace(/^\S+\s+/, "") + ': **' + d[1].toLowerCase() + '** chuyển hoá thành **' + d[2].map(x => x[0].toLowerCase()).join(', ') + '**.');
        if (st.dev.size >= 3) setTimeout(() => L.ok('devices', 'Năng lượng có thể **chuyển từ dạng này sang dạng khác**: một thiết bị có thể biến điện năng thành **nhiều dạng** năng lượng.'), 1200);
      }]));
      L.say('Chọn một **thiết bị** để xem năng lượng **chuyển hoá** thành những dạng nào!');
    }
    L.tabs(['🏀 Quả bóng nảy', '🔴 Con lắc', '🎠 Xích đu', '🔌 Thiết bị'], i => { clearInterval(st.sw.timer); [ballTab, pendTab, swingTab, devTab][i](); });
    openFirst(L);
  };

  /* ===== Bài 49: Năng lượng hao phí ===== */
  SIM.energyWaste = function (L) {
    const WAYS = [['🪵 Nồi treo trên bếp củi', 15, 12], ['⚫ Ấm trên bếp than', 35, 8], ['🔌 Ấm điện', 80, 4]];
    const BULB = [['🟠 Đèn sợi đốt', 10, 'Rất nóng! 🥵'], ['🌀 Đèn compact', 40, 'Âm ấm'], ['✨ Đèn LED', 80, 'Hơi ấm']];
    const st = { w: 0, busy: false, tried: new Set(), b: -1, bulbs: new Set(), speed: 0, oil: false, oiled: false, heatSeen: false, timer: null, ph: 0 };
    function boilDraw(p, useful, temp) {
      const [n, eff] = WAYS[st.w], w = st.w;
      const src = w === 0 ? `${at(220, 250, 1.3, `<path d="M-40 10 l80 -14 M-40 -4 l80 14" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/>`)}${p ? at(200, 246, 1, I.flame()) + at(240, 246, 1, I.flame()) : ''}` : w === 1 ? `<rect x="170" y="210" width="100" height="60" rx="10" fill="#b0705a"/><circle cx="220" cy="222" r="26" fill="${p ? '#ff7a1a' : '#5a3a2a'}"/>` : `<rect x="160" y="226" width="120" height="14" rx="5" fill="#2d2d3a"/><path d="M280 232 q40 0 40 40" stroke="#2d2d3a" stroke-width="5" fill="none"/>`;
      const pot = w === 0 ? `<path d="M180 150 h80 l-6 50 h-68z" fill="#6c727a"/><path d="M184 150 q36 -90 72 0" stroke="#1f2459" stroke-width="3" fill="none"/>` : at(220, w === 1 ? 206 : 224, 1.1, I.kettle(temp >= 100));
      const lost = p ? Array.from({ length: Math.round((100 - eff) / 12) }, (_, k) => { const a = -2.6 + k * .45 + p * .2; return `<circle cx="${(220 + Math.cos(a) * (70 + (p * 120 + k * 17) % 90)).toFixed(0)}" cy="${(220 + Math.sin(a) * (40 + (p * 120 + k * 17) % 60)).toFixed(0)}" r="7" fill="#ff9f6b" opacity=".75"/>`; }).join('') : '';
      L.svg('0 0 680 320', `${bg(680, 320, '#fff8f0')}<rect y="270" width="680" height="50" fill="#d9c3a0"/>${src}${pot}${lost}
        ${bar(420, 50, 60, 180, useful * eff / 100, '#3fa7f0', 'Hữu ích')}${bar(510, 50, 60, 180, useful * (100 - eff) / 100, '#ff9f6b', 'Hao phí')}${T(500, 28, n.replace(/^\S+\s+/, ""), 15, '#4a4f86')}
        ${T(220, 40, 'Nước: ' + Math.round(temp) + ' °C', 20, temp >= 100 ? '#c0392b' : '#1f2459')}${useful >= 1 ? T(495, 300, 'Hữu ích ' + eff + '%, hao phí ' + (100 - eff) + '%', 14, '#c2477e') : ''}`);
    }
    function boilTab() {
      L.ctrl.innerHTML = ''; boilDraw(0, 0, 25);
      const wb = row(L, WAYS.map(([n], i) => [n, b => { if (st.busy) return; st.w = i; pick(wb, b); boilDraw(0, 0, 25); }])); wb[st.w].classList.remove('light');
      L.btn('🔥 Đun nước!', async () => {
        if (st.busy) return; st.busy = true; const [n, eff, sp] = WAYS[st.w], N = sp * 4;
        for (let i = 1; i <= N && alive(L); i++) { boilDraw(i / N, i / N, 25 + 75 * i / N); await sleep(110); }
        st.busy = false; st.tried.add(st.w);
        L.say(n.replace(/^\S+\s+/, "") + ': chỉ **' + eff + '%** năng lượng làm nóng nước, **' + (100 - eff) + '%** bị **hao phí** dưới dạng **nhiệt** ra không khí xung quanh.');
        if (st.tried.size === 3) setTimeout(() => L.ok('boil', '**Ấm điện** ít hao phí nhất: nhiệt truyền **thẳng vào nước**. Nồi treo trên bếp củi hao phí nhiều nhất vì nhiệt **toả ra xung quanh**.'), 1500);
      }, 'green');
      L.say('Chọn **cách đun**, rồi bấm **Đun nước**. Xem năng lượng **hữu ích** và **hao phí**!');
    }
    function bulbDraw() {
      const b = st.b, eff = b >= 0 ? BULB[b][1] : 0, warm = b >= 0 ? (100 - eff) / 100 : 0;
      L.svg('0 0 680 320', `${bg(680, 320, '#f6f9ff')}${b >= 0 ? `<circle cx="120" cy="140" r="${40 + eff * .6}" fill="#fff3a8" opacity=".8"/><circle cx="120" cy="140" r="${50 + warm * 50}" fill="#ff9f6b" opacity="${warm * .35}"/>` : ''}${at(120, 160, 2, I.bulb(b >= 0))}
        ${b >= 0 ? `<path d="M210 120 H320" stroke="#ffd84a" stroke-width="44"/><path d="M320 120 L340 ${120 - eff * .3} H560" stroke="#ffd84a" stroke-width="${Math.max(6, eff * .9)}" fill="none"/><path d="M320 140 Q330 230 400 230 H560" stroke="#ff9f6b" stroke-width="${Math.max(6, (100 - eff) * .9)}" fill="none"/>
        ${T(265, 126, '100 J', 16)}${T(610, 126 - eff * .3, eff + ' J', 18)}${T(610, 110 - eff * .3 + 40, 'ánh sáng', 12)}${T(610, 236, (100 - eff) + ' J', 18, '#8a2a00')}${T(610, 256, 'nhiệt', 12, '#8a2a00')}${T(340, 30, BULB[b][0].replace(/^\S+\s+/, ""), 20, '#4a4f86')}${T(120, 290, 'Chạm tay gần đèn: ' + BULB[b][2], 15, '#c0392b')}` : T(400, 160, 'Chọn một loại bóng đèn để bật', 18)}`);
    }
    function bulbTab() {
      L.ctrl.innerHTML = ''; st.b = -1; bulbDraw();
      const bb = row(L, BULB.map(([n], i) => [n, b => {
        st.b = i; pick(bb, b); bulbDraw(); st.bulbs.add(i); L.say(n.replace(/^\S+\s+/, "") + ': 100 J điện năng → **' + BULB[i][1] + ' J ánh sáng** (hữu ích), **' + (100 - BULB[i][1]) + ' J nhiệt** (hao phí).');
        if (st.bulbs.size === 3) setTimeout(() => L.ok('bulbs', '**Đèn LED** hao phí ít nhất (chỉ 20 J nhiệt), sáng mà **ít nóng**, rất **tiết kiệm điện**. Năng lượng hao phí thường ở dạng **nhiệt**.'), 1300);
      }]));
      L.say('Bật lần lượt **3 loại đèn**. Độ rộng mũi tên cho biết **bao nhiêu** năng lượng đi về mỗi phía.');
    }
    function bikeDraw() {
      const s = st.speed, heat = s / 10 * (st.oil ? .35 : 1), rot = st.ph;
      const wheel = cx => `<g transform="translate(${cx},230)"><circle r="56" fill="none" stroke="#333" stroke-width="8"/><g transform="rotate(${rot})">${[0, 45, 90, 135].map(a => `<path d="M0 0 L0 -52" stroke="#9aa0a6" stroke-width="2" transform="rotate(${a})"/><path d="M0 0 L0 52" stroke="#9aa0a6" stroke-width="2" transform="rotate(${a})"/>`).join('')}</g></g>`;
      const glow = (x, y, r) => heat > .05 ? `<circle cx="${x}" cy="${y}" r="${r * (.5 + heat)}" fill="#ff7a1a" opacity="${Math.min(.8, heat * .9)}"/>` : '';
      L.svg('0 0 680 320', `${bg(680, 320, '#f6f9ff')}<rect y="286" width="680" height="34" fill="#9aa0a6"/>${glow(200, 284, 30)}${glow(460, 284, 30)}${glow(330, 236, 26)}${wheel(200)}${wheel(460)}
        <path d="M200 230 L300 150 L430 150 L460 230 M300 150 L330 236 L430 150 M330 236 L200 230" stroke="#e74c3c" stroke-width="7" fill="none"/><circle cx="330" cy="236" r="16" fill="none" stroke="#555" stroke-width="5"/><path d="M330 220 L200 222 M330 252 L200 238" stroke="${st.oil ? '#555' : '#8a5a2b'}" stroke-width="3"/>
        ${at(320, 132, .7, K('#3fa7f0'))}${T(340, 36, s ? 'Tốc độ đạp: ' + '🚴'.repeat(Math.ceil(s / 4)) : 'Xe đứng yên', 17)}${heat > .4 ? T(330, 70, '♨️ Xích, trục, lốp nóng lên!', 16, '#c0392b') : ''}${st.oil ? T(560, 70, '🛢️ Xích đã tra dầu', 14, '#2f9e44') : ''}`);
    }
    function bikeTab() {
      L.ctrl.innerHTML = ''; clearInterval(st.timer); bikeDraw();
      st.timer = setInterval(() => { if (!alive(L)) { clearInterval(st.timer); return; } if (st.speed) { st.ph = (st.ph + st.speed * 4) % 360; bikeDraw(); } }, 80);
      L.slider('🚴 Tốc độ đạp xe', 0, 10, 1, st.speed, v => {
        st.speed = v; bikeDraw();
        if (v >= 7 && !st.oil) { st.heatSeen = true; L.say('Đạp nhanh, **xích, trục bánh, lốp** cọ xát nên **nóng lên**: năng lượng bị **hao phí** dưới dạng nhiệt!'); }
      });
      L.btn('🛢️ Tra dầu vào xích, trục bánh xe', () => {
        st.oil = true; bikeDraw();
        if (st.heatSeen) L.ok('oil', 'Tra dầu làm **giảm ma sát**, giảm **năng lượng hao phí**. Năng lượng hữu ích là **động năng** của người và xe; hao phí là **nhiệt** ở xích, trục, lốp.');
        else L.say('Đã tra dầu. Thử **đạp thật nhanh** xem xe còn nóng nhiều không!');
      }, 'green');
      L.say('Kéo thanh **tốc độ** để đạp xe thật nhanh, quan sát chỗ nào **nóng lên**.');
    }
    L.tabs(['🍲 Ba cách đun nước', '💡 Sơ đồ bóng đèn', '🚲 Xe đạp'], i => { clearInterval(st.timer); [boilTab, bulbTab, bikeTab][i](); });
    openFirst(L);
  };

  /* ===== Bài 50: Năng lượng tái tạo ===== */
  SIM.greenTown = function (L) {
    const SRC = { sun: ['☀️ Pin mặt trời', '#ffd84a'], wind: ['🌬️ Tua-bin gió', '#cfe9ff'], hydro: ['💧 Thuỷ điện', '#6fb3e0'], coal: ['🏭 Nhiệt điện than', '#b0705a'] };
    const st = { list: [], night: false, coalLeft: 100, nightTried: false, flow: 0, lift: 0, timer: null };
    const power = () => st.list.reduce((s, k) => s + (k === 'sun' ? (st.night ? 0 : 1) : k === 'coal' ? 2 : 1), 0);
    function townDraw() {
      const P = power(), lit = Math.min(4, P), coal = st.list.includes('coal');
      const plants = st.list.map((k, i) => { const x = 60 + i * 80; return `<g transform="translate(${x},250)">${k === 'sun' ? at(0, -10, .6, I.solar()) : k === 'wind' ? at(0, -110, .5, I.turbine(true)) : k === 'hydro' ? at(10, -20, .45, I.dam()) : at(0, 0, .6, I.factory(true))}</g>`; }).join('');
      L.svg('0 0 680 330', `${bg(680, 330, st.night ? '#1d2550' : coal ? '#dde0e6' : '#dff1ff')}${st.night ? `<circle cx="600" cy="50" r="22" fill="#f5f0d0"/>${Array.from({ length: 14 }, (_, k) => `<circle cx="${(k * 89) % 680}" cy="${(k * 41) % 120}" r="1.6" fill="#fff"/>`).join('')}` : at(600, 56, .8, I.sun(22))}
        <rect y="270" width="680" height="60" fill="${st.night ? '#3e5a3a' : '#a8d98a'}"/>${plants}${[0, 1, 2, 3].map(k => at(420 + k * 66, 262, .8, I.house(k < lit))).join('')}
        <rect x="20" y="20" width="230" height="56" rx="12" fill="#fff" opacity=".92"/>${T(135, 44, 'Điện tạo ra: ' + P + ' / 4 nhà', 16, P >= 4 ? '#2f9e44' : '#c0392b')}${coal ? T(135, 66, 'Than còn lại: ' + st.coalLeft + '%', 13, '#6b3a2a') : T(135, 66, st.night ? '🌙 Ban đêm' : '☀️ Ban ngày', 13, '#4a4f86')}`);
    }
    function check() {
      const P = power(), coal = st.list.includes('coal');
      if (P >= 4 && !coal && !st.night) L.ok('green', 'Tuyệt! Thị trấn sáng đèn chỉ nhờ **năng lượng tái tạo**: không khói bụi, không bao giờ cạn!');
      if (coal) { L.say('Nhà máy nhiệt điện than tạo nhiều điện nhưng **thải khói** gây ô nhiễm, và **than sẽ cạn kiệt** (năng lượng không tái tạo).'); }
    }
    function townTab() {
      L.ctrl.innerHTML = ''; clearInterval(st.timer); townDraw();
      st.timer = setInterval(() => { if (!alive(L)) { clearInterval(st.timer); return; } const n = st.list.filter(k => k === 'coal').length; if (n && st.coalLeft > 0) { st.coalLeft = Math.max(0, st.coalLeft - 2 * n); if (!st.coalLeft) { st.list = st.list.filter(k => k !== 'coal'); L.say('⛔ **Hết than!** Nhà máy nhiệt điện phải dừng. Năng lượng **không tái tạo** sẽ cạn kiệt.'); } townDraw(); } }, 600);
      row(L, Object.entries(SRC).map(([k, [n]]) => [n, () => {
        if (st.list.length >= 6) { L.say('Hết chỗ xây rồi! Bấm **Gỡ hết** để xây lại.'); return; }
        if (k === 'coal' && !st.coalLeft) { L.say('Than đã cạn kiệt, không xây thêm được.'); return; }
        st.list.push(k); townDraw(); if (k !== 'coal') L.say(n.replace(/^\S+\s+/, "") + ' tạo điện từ nguồn **tái tạo**.'); check();
      }]));
      row(L, [['🔄 Gỡ hết', () => { st.list = []; townDraw(); }], ['☀️ Ban ngày', () => { st.night = false; townDraw(); check(); }], ['🌙 Ban đêm', () => {
        st.night = true; townDraw();
        if (st.list.includes('sun')) L.ok('night', 'Ban đêm **pin mặt trời không tạo ra điện**! Đó là một **nhược điểm**. Cần kết hợp gió, thuỷ điện hoặc **pin lưu trữ**.');
        else L.say('Thử xây **pin mặt trời** rồi chuyển sang **ban đêm** xem sao!');
      }]]);
      L.say('Thị trấn cần điện cho **4 ngôi nhà**. Hãy xây nhà máy điện, ưu tiên **năng lượng tái tạo**!');
    }
    function wheelDraw() {
      const f = st.flow, dur = f ? (3.2 / f).toFixed(2) : 0, y = 260 - st.lift * 180;
      L.svg('0 0 680 320', `${bg(680, 320, '#f6f9ff')}${at(250, 50, 1.4, `<path d="M-60 -20 h60 q16 0 16 16 v8" stroke="#9aa0a6" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="-30" y="-34" width="18" height="10" rx="3" fill="#e74c3c"/>`)}
        ${f ? `<path d="M268 64 V${118 + f * 2}" stroke="#3fa7f0" stroke-width="${3 + f}" stroke-linecap="round" opacity=".85"/><path d="M268 64 V${118 + f * 2}" stroke="#fff" stroke-width="2" stroke-dasharray="6 10" class="vdrift0"/>` : ''}<g transform="translate(300,180)">${spinG(f ? dur : 0, Array.from({ length: 8 }, (_, k) => `<rect x="-7" y="-80" width="14" height="46" rx="3" fill="#c9cfd8" stroke="#6c727a" stroke-width="2" transform="rotate(${k * 45})"/>`).join('') + '<circle r="34" fill="#e9eef5" stroke="#6c727a" stroke-width="3"/>')}<circle r="10" fill="#1f2459"/></g>
        <path d="M300 180 H540" stroke="#8a5a2b" stroke-width="8"/><rect x="540" y="150" width="18" height="160" fill="#8a5a2b"/><path d="M500 180 V${y}" stroke="#555" stroke-width="2"/><circle cx="500" cy="${y + 10}" r="12" fill="#e74c3c"/>${T(600, y + 14, st.lift >= .99 ? 'Lên tới nơi!' : '', 14, '#2f9e44', 'start')}
        <rect y="290" width="680" height="30" fill="#6fb3e0" opacity=".5"/>${T(150, 290, f ? 'Nước chảy: ' + '💧'.repeat(Math.ceil(f / 3)) : 'Vòi đang đóng', 15)}`);
    }
    function wheelTab() {
      L.ctrl.innerHTML = ''; clearInterval(st.timer); wheelDraw();
      st.timer = setInterval(() => {
        if (!alive(L)) { clearInterval(st.timer); return; }
        if (st.flow >= 4 && st.lift < 1) { st.lift = Math.min(1, st.lift + st.flow / 160); wheelDraw(); if (st.lift >= 1) L.ok('lift', 'Sức nước chảy (**năng lượng nước**, tái tạo) làm chong chóng quay (**động năng**), rồi nâng vật lên cao (**thế năng**)!'); }
      }, 100);
      L.slider('🚰 Mở vòi nước', 0, 10, 1, st.flow, v => { st.flow = v; wheelDraw(); if (v && v < 4) L.say('Nước chảy yếu, chong chóng quay **chậm**, chưa đủ sức kéo vật lên.'); });
      L.btn('🔄 Hạ vật xuống', () => { st.lift = 0; wheelDraw(); }, 'light');
      L.say('Mở vòi nước cho chảy **thật mạnh** để chong chóng kéo vật lên cao!');
    }
    L.tabs(['🏙️ Thắp sáng thị trấn', '💧 Chong chóng nước'], i => { clearInterval(st.timer); (i ? wheelTab : townTab)(); });
    openFirst(L);
  };

  /* ===== Bài 51: Tiết kiệm năng lượng ===== */
  SIM.saveHouse = function (L) {
    const W = [
      { k: 'light', x: 160, y: 84, cost: 40000, ok: 'Tắt đèn khi trời sáng và khi ra khỏi phòng.', b: on => at(0, 30, 1, I.bulb(on)) },
      { k: 'tv', x: 140, y: 240, cost: 60000, ok: 'Tắt ti vi khi không xem, không bật cả ngày.', b: on => I.tv(on) },
      { k: 'tap', x: 596, y: 168, cost: 20000, ok: 'Khoá vòi nước trong khi đánh răng.', b: on => at(0, 0, 1, I.tap(on)) },
      { k: 'fridge', x: 450, y: 220, cost: 50000, ok: 'Đóng tủ lạnh ngay sau khi lấy đồ.', b: on => at(0, 0, .8, I.fridge(on)) },
      { k: 'plug', x: 300, y: 250, cost: 15000, ok: 'Rút phích cắm sạc khi không dùng.', b: on => `<rect x="-30" y="-30" width="40" height="50" rx="6" fill="#fff" stroke="#9aa0a6" stroke-width="3"/><circle cx="-16" cy="-6" r="4" fill="#333"/><circle cx="-4" cy="-6" r="4" fill="#333"/>${on ? '<rect x="-20" y="-16" width="20" height="22" rx="3" fill="#2d2d3a"/><path d="M-10 6 q0 30 40 30" stroke="#2d2d3a" stroke-width="5" fill="none"/><rect x="26" y="26" width="16" height="26" rx="3" fill="#555"/>' : '<path d="M30 0 q20 0 20 30" stroke="#2d2d3a" stroke-width="5" fill="none"/><rect x="20" y="-10" width="16" height="20" rx="3" fill="#2d2d3a"/>'}` },
      { k: 'ac', x: 330, y: 84, cost: 90000, ok: 'Đóng cửa khi bật điều hoà, để khoảng 26 °C.', b: on => `<rect x="-60" y="-20" width="120" height="40" rx="8" fill="#fff" stroke="#9aa0a6" stroke-width="3"/>${T(0, 6, on ? '16 °C' : '26 °C', 16, on ? '#1f6fa8' : '#2f9e44')}${on ? '<g class="vdrift0"><path d="M-40 30 q10 10 0 20 M0 30 q10 10 0 20 M40 30 q10 10 0 20" stroke="#8fd0ff" stroke-width="3" fill="none"/></g>' : ''}` }
    ];
    const st = { fixed: new Set(), hrs: 0, picked: false };
    const bill = () => 350000 + W.filter(w => !st.fixed.has(w.k)).reduce((s, w) => s + w.cost, 0);
    function houseDraw() {
      const items = W.map(w => { const on = !st.fixed.has(w.k); return `<g data-w="${w.k}" style="cursor:pointer" transform="translate(${w.x},${w.y})"><circle r="62" fill="${on ? '#ffe3e3' : '#e3f6e3'}" opacity=".6"/>${w.b(on)}${on ? '<circle cx="46" cy="-44" r="13" fill="#e74c3c"/><text x="46" y="-38" font-size="16" text-anchor="middle" fill="#fff" font-weight="900">!</text>' : '<circle cx="46" cy="-44" r="13" fill="#2f9e44"/><path d="M39 -44 l5 6 l9 -11" stroke="#fff" stroke-width="3" fill="none"/>'}</g>`; }).join('');
      L.svg('0 0 680 340', `${bg(680, 340, '#fdf6ec')}<rect y="300" width="680" height="40" fill="#d9c3a0"/><rect x="20" y="130" width="70" height="110" fill="#8a5a2b"/>${!st.fixed.has('ac') ? '' : ''}<rect x="470" y="10" width="190" height="54" rx="12" fill="#fff" stroke="#dfe2f5" stroke-width="2"/>${T(565, 32, 'Tiền điện, nước mỗi tháng', 12, '#4a4f86')}${T(565, 56, money(bill()), 20, st.fixed.size === W.length ? '#2f9e44' : '#c0392b')}${items}`);
    }
    tapIn(L, '[data-w]', g => {
      if (!g.closest('svg')) return; const w = W.find(x => x.k === g.dataset.w); if (st.fixed.has(w.k)) { L.say('Chỗ này đã tiết kiệm rồi!'); return; }
      st.fixed.add(w.k); beep('ok'); houseDraw(); L.say('👍 ' + w.ok + ' Tiết kiệm được khoảng **' + money(w.cost) + '** mỗi tháng.');
      if (st.fixed.size === W.length) setTimeout(() => L.ok('fix', 'Em đã sửa hết **6 chỗ lãng phí**! Tiết kiệm năng lượng giúp **tiết kiệm tiền**, **bảo tồn** nguồn năng lượng không tái tạo và **giảm ô nhiễm**.'), 1200);
    });
    function houseTab() { L.ctrl.innerHTML = ''; houseDraw(); L.say('Ngôi nhà đang **lãng phí năng lượng** ở 6 chỗ có dấu **!**. Chạm vào từng chỗ để sửa!'); }
    const LB = [['Đèn dây tóc 75 W', .075, 1000, 5000, '#ff9f6b'], ['Đèn compact 20 W', .02, 5000, 40000, '#3fa7f0']];
    const cost = (b, hh) => { const n = Math.max(1, Math.ceil(hh / b[2])); return { n, buy: n * b[3], elec: b[1] * hh * 1500 }; };
    function bulbDraw() {
      const hh = st.hrs, cs = LB.map(b => cost(b, hh)), mx = 520000;
      L.svg('0 0 680 330', `${bg(680, 330, '#f6f9ff')}${T(340, 34, 'Thắp sáng ' + hh.toLocaleString('vi-VN').replace(/,/g, '.') + ' giờ (' + Math.round(hh / 12) + ' ngày × 12 giờ)', 17, '#4a4f86')}
        ${cs.map((c, i) => { const y = 80 + i * 110, wb = c.buy / mx * 440, we = c.elec / mx * 440; return `${at(60, y + 40, .9, I.bulb(true))}${T(60, y + 82, LB[i][0], 12)}<rect x="130" y="${y}" width="${wb.toFixed(1)}" height="44" fill="#c9a000"/><rect x="${(130 + wb).toFixed(1)}" y="${y}" width="${we.toFixed(1)}" height="44" fill="${LB[i][4]}"/>${T(140 + wb + we, y + 28, money(c.buy + c.elec), 16, '#1f2459', 'start')}${T(130, y + 66, 'Mua ' + c.n + ' bóng: ' + money(c.buy) + ' · Tiền điện: ' + money(c.elec), 12, '#4a4f86', 'start')}`; }).join('')}
        <rect x="130" y="300" width="14" height="14" fill="#c9a000"/>${T(150, 312, 'Tiền mua bóng', 12, '#1f2459', 'start')}<rect x="270" y="300" width="14" height="14" fill="#ff9f6b"/>${T(290, 312, 'Tiền điện (1 500 đ/kWh)', 12, '#1f2459', 'start')}`);
    }
    function bulbTab() {
      L.ctrl.innerHTML = ''; bulbDraw();
      L.slider('📅 Số ngày thắp sáng (mỗi ngày 12 giờ)', 0, 365, 5, st.hrs / 12, v => { st.hrs = v * 12; bulbDraw(); if (v === 365) L.ok('year', 'Sau **1 năm**: đèn dây tóc tốn khoảng **517.750 đ**, đèn compact chỉ khoảng **171.400 đ**!') && setTimeout(() => L.say('Vậy nên dùng loại đèn nào? Chọn ở nút bên dưới.'), 2200); });
      row(L, [['💡 Nên dùng đèn compact (hoặc LED)', () => {
        if (!L.has('year')) { L.say('Kéo thanh trượt đến **365 ngày** (1 năm) để so sánh đã nhé!'); return; }
        L.ok('pick', 'Đúng! Bóng compact **đắt hơn lúc mua** nhưng **bền hơn** và **tốn ít điện hơn** rất nhiều, nên **rẻ hơn** về lâu dài. Đèn LED còn tiết kiệm hơn nữa!');
      }], ['🔥 Nên dùng đèn dây tóc vì giá rẻ', () => { beep('bad'); L.say('Bóng dây tóc rẻ lúc mua, nhưng hãy nhìn **tổng chi phí** sau 1 năm nhé!'); }]]);
      L.say('So sánh **tiền mua bóng** và **tiền điện** của 2 loại bóng (Bảng 51.2). Kéo thanh trượt để tăng số ngày.');
    }
    L.tabs(['🏠 Ngôi nhà lãng phí', '💡 So sánh bóng đèn'], i => (i ? bulbTab : houseTab)());
    openFirst(L);
  };
})();
