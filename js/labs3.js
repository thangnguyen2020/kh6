/* Phòng thí nghiệm ảo – Đa dạng thế giới sống (Bài 28–39) */
(function () {
  'use strict';
  const A = window.App, { $$, h, shuffle, beep } = A;
  const SIM = window.SIM, MICRO = window.ART_MICRO, Z = window.ART_ZOO, V = window.ART_VIRUS, P = window.ART_PLANT, B = window.ART_BIO;
  const T = (x, y, s, size, col, anchor, w) => `<text x="${x}" y="${y}" font-family="ui-rounded,system-ui,sans-serif" font-weight="${w || 800}" font-size="${size || 18}" fill="${col || '#1f2459'}" text-anchor="${anchor || 'middle'}">${s}</text>`;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const at = (x, y, s, b) => `<g transform="translate(${x},${y}) scale(${s || 1})">${b}</g>`;
  const bg = (w, hh, c) => `<rect width="${w}" height="${hh}" rx="18" fill="${c || '#f6f7fb'}"/>`;
  const beaker = (x, y, w, hh, inner) => `<g transform="translate(${x},${y})">${inner || ''}<path d="M0 0 V${hh} H${w} V0" fill="none" stroke="#5b8fb0" stroke-width="4"/><path d="M8 12 V${hh - 10}" stroke="#fff" stroke-width="4" opacity=".6"/></g>`;
  const water = (w, hh, lvl, col, op) => `<rect x="2" y="${hh * (1 - lvl)}" width="${w - 4}" height="${hh * lvl - 2}" fill="${col || '#9ccaf9'}" opacity="${op == null ? .55 : op}" style="transition:all .8s"/>`;
  const dots = (n, x0, y0, w, hh, r, col, cls, seed) => Array.from({ length: n }, (_, k) => { const s = (k + 1) * (seed || 7); return `<circle class="${cls || ''}" style="animation-delay:${(k % 7) * .15}s" cx="${x0 + (s * 37) % w}" cy="${y0 + (s * 53) % hh}" r="${r + (k % 3) * .8}" fill="${col}"/>`; }).join('');
  const pill = (x, y, s, fs, col) => { fs = fs || 15; const w = s.length * fs * .56 + 22; return `<rect x="${x - w / 2}" y="${y - fs - 3}" width="${w}" height="${fs + 12}" rx="${(fs + 12) / 2}" fill="#fff" stroke="${col || '#4a4f86'}" stroke-width="2"/>${T(x, y + 3, s, fs, col || '#1f2459')}`; };
  const scope = (cx, cy, r, id, body, tint) => `<circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="${tint || '#fbfdf2'}" stroke="#1f2459" stroke-width="12"/><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${cx},${cy})">${body}</g></g>`;
  const hit = (r) => `<circle r="${r}" fill="#fff" opacity="0"/>`;

  /* Làm tiêu bản: cốc mẫu, lam kính, giọt, sợi bông, lamen, giấy thấm */
  const slidePrep = (f, col, cupLabel, bits) => `${beaker(60, 130, 130, 160, water(130, 160, .55, f.cup ? col : '#cfe9f7', f.cup ? .9 : .5) + (f.cup && bits ? dots(14, 12, 80, 106, 66, 2.2, bits, 'jig', 3) : ''))}${T(125, 318, cupLabel, 15)}
    <rect x="250" y="250" width="300" height="26" rx="3" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2"/>${T(400, 306, 'Lam kính', 14, '#5b8fb0')}
    ${f.drop ? `<g class="drop-in"><ellipse cx="400" cy="249" rx="34" ry="7" fill="${col}" opacity=".95"/></g>` : `<g class="jump"><rect x="392" y="120" width="16" height="70" rx="8" fill="#8a7f6a"/><path d="M394 190 h12 l-6 16z" fill="${col}"/></g>`}
    ${f.cotton ? '<g class="drop-in"><path d="M372 247 q14 -8 28 0 t28 0 M380 250 q10 -6 22 2" stroke="#fff" stroke-width="3" fill="none"/></g>' : ''}
    ${f.cover ? '<g class="drop-in"><rect x="355" y="236" width="90" height="8" rx="2" fill="#f4fbff" stroke="#5b8fb0" stroke-width="1.5" opacity=".95"/></g>' : ''}
    ${f.blot ? `<g class="drop-in"><rect x="448" y="214" width="52" height="34" rx="3" fill="#fff" stroke="#cfd3d8" stroke-width="2"/><path d="M452 244 q20 -6 44 0" stroke="${col}" stroke-width="5" opacity=".7"/></g>` : ''}`;

  /* Các bước làm theo đúng thứ tự (nút xáo trộn để con tự nghĩ) */
  function seq(L, steps, onStep) {
    let i = 0, err = 0; const r = L.row();
    shuffle(steps.map((s, k) => k)).forEach(k => {
      const b = h(`<button class="btn small light">${steps[k][0]}</button>`);
      b.onclick = () => {
        if (k !== i) { beep('bad'); err++; L.say(err >= 2 ? 'Bước ' + (i + 1) + ' là: **' + steps[i][0].replace(/^\S+\s/, '') + '**.' : 'Chưa đúng thứ tự. Nghĩ xem **bước ' + (i + 1) + '** cần làm gì nhé!'); return; }
        beep('ok'); i++; err = 0; b.classList.remove('light'); b.classList.add('green'); b.disabled = true;
        if (steps[k][1]) L.say(steps[k][1]); onStep(i);
      };
      r.appendChild(b);
    });
    return r;
  }
  /* Nút chọn vật kính: phải soi 10x trước rồi mới 40x */
  function objRow(L, set) {
    let seen = false; const r = L.row();
    [['🔭 Vật kính 10x', 1], ['🔬 Vật kính 40x', 2]].forEach(([t, v]) => {
      const b = h(`<button class="btn small">${t}</button>`);
      b.onclick = () => { beep('tap'); if (v === 2 && !seen) { L.say('Theo đúng cách dùng kính hiển vi, hãy soi ở **vật kính 10x** trước nhé!'); return; } if (v === 1) seen = true; set(v); };
      r.appendChild(b);
    });
  }
  const tapIn = (L, sel, fn) => L.stage.addEventListener('click', e => { const t = e.target.closest(sel); if (t) fn(t); });

  /* ===== Bài 28: Làm sữa chua và quan sát vi khuẩn ===== */
  SIM.yogurt = function (L) {
    let prep = 0, obj = 0;
    const y = { temp: 100, mixed: false, dead: false, hr: 0, end: '' };
    const chain = n => Array.from({ length: n }, (_, j) => `<rect x="${j * 19}" y="-4" width="17" height="8" rx="4" fill="#7a5fc9"/>`).join('');
    function microDraw() {
      if (prep < 4) { L.svg('0 0 600 340', `${bg(600, 340)}${slidePrep({ cup: prep >= 1, drop: prep >= 2, cover: prep >= 3, blot: prep >= 4 }, '#fff3d6', 'Sữa chua pha nước cất')}${T(300, 40, 'Làm tiêu bản sữa chua: ' + prep + '/4 bước', 18)}`); return; }
      const n = obj === 2 ? 14 : 70, s = obj === 2 ? 1 : .3;
      const bact = Array.from({ length: n }, (_, i) => { const x = ((i * 97 + 13) % 360) - 180, yy = ((i * 61 + 29) % 340) - 170; return `<g transform="translate(${x},${yy}) rotate(${(i * 47) % 180}) scale(${s})"><g class="jig" style="animation-delay:${(i % 5) * .2}s">${chain(2 + i % 3)}</g></g>`; }).join('');
      L.svg('0 0 600 420', `${bg(600, 420)}${scope(300, 220, 180, 'yg', obj ? `<rect x="-200" y="-200" width="400" height="400" fill="#fbf8ef"/>${bact}` : '<rect x="-200" y="-200" width="400" height="400" fill="#e9eaf0"/>')}${T(300, 28, obj ? 'Vật kính ' + (obj === 2 ? '40x' : '10x') : 'Chọn vật kính để soi', 18)}`);
    }
    function microTab() {
      L.ctrl.innerHTML = ''; microDraw();
      const objs = () => objRow(L, v => { obj = v; microDraw(); if (v === 1) L.say('Ở vật kính 10x, vi khuẩn chỉ là **những vạch tím rất nhỏ**. Giờ chuyển sang **40x** để nhìn rõ hơn.'); else L.ok('see', 'Thấy rồi! Vi khuẩn lactic có **hình que**, nhiều con **xếp nối nhau thành chuỗi**.'); });
      if (prep < 4) seq(L, [['🥄 Pha 1 thìa sữa chua với 10 mL nước cất', 'Pha loãng sữa chua để vi khuẩn **tách rời**, dễ quan sát.'], ['💧 Nhỏ 1 giọt lên lam kính', 'Dùng ống nhỏ giọt hút một ít, nhỏ **một giọt** lên giữa lam kính.'], ['🔲 Đậy lamen lên mẫu', 'Đậy lamen nghiêng từ từ để **không có bọt khí**.'], ['🧻 Thấm nước thừa bằng giấy thấm', '']], i => { prep = i; microDraw(); if (i === 4) { L.say('Tiêu bản đã xong! Đặt lên kính hiển vi và chọn **vật kính**.'); objs(); } });
      else objs();
    }
    function yogDraw() {
      const t = y.temp, jx = [300, 390, 480];
      const n = y.dead ? 4 : 2 + y.hr * 2, thick = !y.dead && y.hr >= 10;
      const jar = (x, k) => `<g transform="translate(${x},300)">${y.mixed ? `<rect x="-30" y="-82" width="60" height="80" rx="6" fill="${thick ? '#fffef8' : '#fff3d6'}" stroke="${thick ? '#e6dcc0' : 'none'}" stroke-width="3"/>${thick ? '<path d="M-22 -70 q10 -8 20 0 t20 0" stroke="#efe6cc" stroke-width="3" fill="none"/>' : ''}${Array.from({ length: Math.min(n, 26) }, (_, i) => { const bx = ((i * 37 + k * 11) % 48) - 24, by = -10 - ((i * 23 + k * 7) % 66); return `<g transform="translate(${bx},${by}) rotate(${(i * 53) % 180}) scale(.35)"><g class="${y.dead ? '' : 'jig'}">${y.dead ? '<rect x="0" y="-4" width="17" height="8" rx="4" fill="#9aa0a6"/>' : chain(2)}</g></g>`; }).join('')}` : ''}
        <path d="M-34 -96 V0 H34 V-96" fill="none" stroke="#5b8fb0" stroke-width="4"/><rect x="-36" y="-106" width="72" height="12" rx="3" fill="#c2477e"/>
        ${y.end === 'hot' ? '<g class="bubup"><circle cx="-10" cy="-30" r="4" fill="#fff"/><circle cx="12" cy="-50" r="3" fill="#fff"/></g>' : ''}</g>`;
      const box = y.hr > 0 && !y.end ? `<rect x="240" y="170" width="300" height="150" rx="12" fill="#f2f4fa" opacity=".55" stroke="#9aa0a6" stroke-width="4"/>${T(390, 162, '📦 Thùng xốp ủ ấm: ' + y.hr + ' giờ', 16)}` : '';
      const end = y.end === 'cold' ? `<rect x="236" y="150" width="308" height="176" rx="14" fill="#cfe9f7" opacity=".45" stroke="#7fa7c9" stroke-width="4"/>${T(390, 140, '❄️ Trong tủ lạnh: ngon, để được lâu', 16, '#1f6fa8')}` : y.end === 'hot' ? `${T(390, 140, '☀️ 2 ngày ngoài trời: chua gắt, hỏng', 16, '#c0392b')}` : '';
      L.svg('0 0 600 380', `${bg(600, 380, '#fff8ec')}
        <g transform="translate(110,240)"><path d="M-70 -50 h140 v70 q0 16 -16 16 h-108 q-16 0 -16 -16z" fill="#c7ccd2" stroke="#4a4f55" stroke-width="3"/><rect x="-66" y="-44" width="132" height="22" fill="#9ccaf9" opacity=".75"/>${t > 60 ? '<g class="rise"><path d="M-30 -60 q-10 -16 0 -32 M0 -60 q-10 -16 0 -32 M30 -60 q-10 -16 0 -32" stroke="#b9c0c8" stroke-width="4" fill="none"/></g>' : ''}</g>
        <rect x="192" y="90" width="16" height="170" rx="8" fill="#fff" stroke="#5b8fb0" stroke-width="2"/><rect x="196" y="${258 - t * 1.6}" width="8" height="${t * 1.6}" rx="4" fill="#e74c3c" style="transition:all .4s"/>
        ${T(110, 300, 'Nước đun sôi', 15)}${T(200, 80, t + ' °C', 20, t >= 70 ? '#c0392b' : t >= 40 ? '#2f9e44' : '#1f6fa8')}
        ${box}${jx.map(jar).join('')}${end}
        ${T(300, 36, y.dead ? 'Vi khuẩn chết vì nước quá nóng!' : !y.mixed ? 'Để nguội nước tới khoảng 50 °C' : y.hr < 10 ? 'Vi khuẩn lactic đang sinh sản...' : 'Sữa đã đông đặc thành sữa chua!', 18, y.dead ? '#c0392b' : '#1f2459')}`);
    }
    function yogTab() {
      L.ctrl.innerHTML = ''; yogDraw();
      L.slider('🌡️ Để nguội nước đun sôi (kéo sang trái)', 30, 100, 5, y.temp, v => { if (y.mixed) { L.say('Đã pha sữa rồi. Muốn làm lại thì bấm **Làm lại** nhé.'); return; } y.temp = v; yogDraw(); });
      L.btn('🥛 Pha sữa đặc, rồi thêm sữa chua làm giống', () => {
        if (y.mixed) { L.say('Đã pha rồi. Giờ hãy **ủ ấm** nhé!'); return; }
        if (y.temp >= 70) { y.dead = true; y.mixed = true; yogDraw(); L.say('Ôi! Nước **quá nóng** (' + y.temp + ' °C) làm **chết vi khuẩn lactic** trong sữa chua giống. Sữa sẽ không thành sữa chua. Bấm **Làm lại** nhé!'); return; }
        if (y.temp < 40) { L.say('Nước **hơi nguội**, vi khuẩn sẽ phát triển rất chậm. Khoảng **50 °C** là ấm vừa đủ.'); return; }
        y.mixed = true; yogDraw(); L.ok('mix', 'Tuyệt! Nước **ấm khoảng 50 °C**: sữa đặc tan hết, vi khuẩn lactic trong sữa chua giống **vẫn sống khoẻ**.');
      });
      L.slider('⏳ Ủ ấm trong thùng xốp (số giờ)', 0, 12, 1, y.hr, v => {
        if (!y.mixed) { L.say('Pha sữa trước đã nhé!'); return; }
        y.hr = v; y.end = ''; yogDraw();
        if (y.dead) { if (v >= 6) L.say('Ủ mãi mà sữa vẫn **lỏng**: vi khuẩn đã chết vì nước quá nóng. Bấm **Làm lại** nhé.'); return; }
        if (v >= 10) L.ok('warm', 'Sau ' + v + ' giờ, vi khuẩn lactic **sinh sản rất nhanh**, biến đường thành axit: sữa **đông đặc, có vị chua**.');
        else if (v > 0) L.say('Vi khuẩn đang **sinh sản**, sữa dần sánh lại... (' + v + ' giờ)');
      });
      const r = L.row();
      [['❄️ Cất vào tủ lạnh', 'cold'], ['☀️ Để ngoài 2 ngày', 'hot']].forEach(([t, k]) => {
        const b = h(`<button class="btn small light">${t}</button>`);
        b.onclick = () => {
          beep('tap'); if (y.hr < 10 || y.dead) { L.say('Ủ ấm đủ **10 – 12 giờ** cho thành sữa chua trước đã.'); return; }
          y.end = k; yogDraw();
          if (k === 'hot') L.say('Để ngoài, vi khuẩn **tiếp tục sinh sản**: sữa chua **chua gắt, sủi bọt**, nhanh hỏng. Thử cách còn lại xem!');
          else L.ok('cold', 'Trong tủ lạnh, **nhiệt độ thấp** làm vi khuẩn hoạt động chậm lại, sữa chua **ngon và để được lâu**.');
        };
        r.appendChild(b);
      });
      L.btn('🔄 Làm lại', () => { Object.assign(y, { temp: 100, mixed: false, dead: false, hr: 0, end: '' }); yogTab(); }, 'light');
    }
    L.tabs(['🔬 Soi vi khuẩn sữa chua', '🥛 Làm sữa chua'], i => { i ? yogTab() : microTab(); });
    $$('.vtabs .btn', L.ui)[0].click();
    L.say('Hai việc: **soi vi khuẩn** trong sữa chua và **tự làm sữa chua**. Bắt đầu với tiêu bản nhé!');
  };

  /* ===== Bài 29: Virus nhân lên và vaccine ===== */
  const virus = (x, y, s, col, cls) => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls || ''}"><circle r="16" fill="${col}" stroke="#8a2a4a" stroke-width="2.5"/>${Array.from({ length: 10 }, (_, k) => { const a = k / 10 * 6.283; return `<path d="M${(Math.cos(a) * 16).toFixed(1)} ${(Math.sin(a) * 16).toFixed(1)} L${(Math.cos(a) * 23).toFixed(1)} ${(Math.sin(a) * 23).toFixed(1)}" stroke="#8a2a4a" stroke-width="2.5"/><circle cx="${(Math.cos(a) * 25).toFixed(1)}" cy="${(Math.sin(a) * 25).toFixed(1)}" r="3.5" fill="${col === '#c7ccd2' ? '#9aa0a6' : '#e74c7c'}"/>`; }).join('')}<path d="M-7 0 q4 -7 7 0 t7 0" stroke="#fff" stroke-width="2.5" fill="none"/></g></g>`;
  const antibody = (x, y, a, cls) => `<g transform="translate(${x},${y}) rotate(${a})"><g class="${cls || ''}"><path d="M0 14 V0 L-9 -12 M0 0 L9 -12" stroke="#2f7fd6" stroke-width="5" stroke-linecap="round" fill="none"/></g></g>`;
  SIM.vaccine = function (L) {
    let n = 0; const st = { vax: 0, inv: 0, fight: 0, sick: false, busy: false };
    function multDraw() {
      const cell = n >= 4 ? '<circle cx="300" cy="230" r="130" fill="#fff0f3" stroke="#d0587e" stroke-width="5" stroke-dasharray="26 18" opacity=".6"/>' : '<circle cx="300" cy="230" r="130" fill="#fff0f3" stroke="#d0587e" stroke-width="5"/><circle cx="335" cy="255" r="34" fill="#f5c6d6" stroke="#b5476f" stroke-width="2"/>';
      const phage = n === 0 ? `<g transform="translate(300,40)"><g class="vdrift0">${at(0, 0, .45, V.virusT4)}</g></g>` : n < 4 ? at(300, 72, .45, V.virusT4) : '';
      const dna = n >= 2 && n < 4 ? '<g class="drop-in"><path d="M300 108 q-20 30 0 50 t0 50" stroke="#c2477e" stroke-width="4" fill="none"/></g>' : '';
      const kids = n >= 3 ? Array.from({ length: 12 }, (_, k) => { const a = k / 12 * 6.283, rr = n >= 4 ? 150 + (k % 3) * 20 : 60 + (k % 3) * 18; return at((300 + Math.cos(a) * rr).toFixed(0), (230 + Math.sin(a) * rr * .8).toFixed(0), .22, `<g class="${n >= 4 ? 'drop-in' : 'jig'}">${V.virusT4}</g>`); }).join('') : '';
      L.svg('0 0 600 425', `${bg(600, 425, '#fff7fa')}${cell}${dna}${phage}${kids}${T(300, 414, ['Virus đang trôi gần tế bào', 'Virus bám vào tế bào', 'Vật chất di truyền vào trong tế bào', 'Tế bào tạo ra nhiều virus mới', 'Tế bào bị phá vỡ, virus tràn ra'][n], 17)}`);
    }
    function multTab() {
      L.ctrl.innerHTML = ''; multDraw();
      if (n >= 4) return;
      seq(L, [['📌 Virus bám vào bề mặt tế bào', 'Virus **bám** lên màng tế bào chủ.'], ['💉 Bơm vật chất di truyền vào trong', 'Virus bơm **vật chất di truyền** vào trong tế bào, vỏ ở lại bên ngoài.'], ['🔁 Nhân lên trong tế bào', 'Tế bào bị "điều khiển" để **tạo ra rất nhiều virus mới**!'], ['💥 Phá vỡ tế bào, chui ra ngoài', '']], i => { n = i; multDraw(); if (i === 4) L.ok('mult', 'Virus mới **phá vỡ tế bào**, chui ra rồi xâm nhập tế bào khác. Virus chỉ **nhân lên được trong tế bào sống**.'); });
    }
    const spots = [[90, 150], [200, 130], [320, 160], [140, 240], [260, 230], [370, 250], [110, 320], [230, 320], [350, 330], [180, 190], [300, 290], [390, 190], [80, 270], [210, 280], [330, 200], [150, 330]];
    function bodyDraw() {
      let s = `${bg(600, 400, '#fff7f5')}<rect x="30" y="70" width="400" height="300" rx="40" fill="#ffe3e3" stroke="#e8a0a0" stroke-width="3"/>${T(230, 100, 'Trong máu của cơ thể', 16, '#b5476f')}${dots(14, 50, 120, 360, 230, 9, '#f6a5a5', '', 5)}`;
      if (st.vax === 1) s += [0, 4, 8, 11, 13].map(i => virus(spots[i][0], spots[i][1], .8, '#c7ccd2', 'drop-in')).join('');
      if (st.vax === 2 && !st.inv) s += [1, 3, 5, 7, 9, 12, 14, 2].map((i, k) => antibody(spots[i][0], spots[i][1], k * 40, 'jig')).join('');
      if (st.inv) {
        const c = st.vax === 2 ? 5 : [0, 4, 9, 16][st.inv];
        for (let i = 0; i < c; i++) {
          const [x, y] = spots[(i * 5) % 16];
          if (st.vax === 2) s += st.fight ? `<g class="${st.fight === 2 ? 'fade' : ''}">${virus(x, y, .8, '#f7a8bd')}${[0, 1, 2].map(k => antibody(x + Math.cos(k * 2.1) * 28, y + Math.sin(k * 2.1) * 28, k * 120 + 180, '')).join('')}</g>` : virus(x, y, .8, '#f7a8bd', 'drop-in') + antibody(x + 60, y - 10, 30, 'jig');
          else s += virus(x, y, .8, '#f7a8bd', 'jig');
        }
      }
      const sick = st.sick || (st.inv >= 2 && st.vax !== 2);
      s += `<g transform="translate(515,180)"><circle r="62" fill="${sick ? '#ffd0c0' : '#f6d2b0'}" stroke="#8a5a3a" stroke-width="3"/><path d="M-36 -40 q36 -40 72 0" fill="#3b2a1a"/>${sick ? '<path d="M-26 -8 l12 6 M26 -8 l-12 6" stroke="#1f2459" stroke-width="4"/><path d="M-18 34 q18 -14 36 0" stroke="#8a3a3a" stroke-width="4" fill="none"/><circle cx="-34" cy="14" r="9" fill="#ff8a8a" opacity=".7"/><circle cx="34" cy="14" r="9" fill="#ff8a8a" opacity=".7"/>' : '<circle cx="-20" cy="-4" r="6" fill="#1f2459"/><circle cx="20" cy="-4" r="6" fill="#1f2459"/><path d="M-20 22 q20 18 40 0" stroke="#8a3a3a" stroke-width="4" fill="none"/>'}</g>
        ${T(515, 280, sick ? '🤒 Sốt 39 °C, mệt' : '😊 Khoẻ mạnh', 17, sick ? '#c0392b' : '#2f9e44')}${st.vax ? T(515, 312, '💉 Đã tiêm vaccine', 15, '#1f6fa8') : ''}`;
      L.svg('0 0 600 400', s + T(300, 40, st.vax === 1 ? 'Vaccine: virus đã làm yếu, không gây bệnh' : st.vax === 2 && !st.inv ? 'Đã có kháng thể (chữ Y xanh) sẵn sàng' : st.inv ? 'Virus gây bệnh xâm nhập!' : 'Cơ thể khoẻ mạnh', 18));
    }
    function vaxTab() {
      L.ctrl.innerHTML = ''; bodyDraw();
      L.btn('💉 Tiêm vaccine', async () => {
        if (st.busy) return; if (st.vax || st.inv) { L.say(st.inv ? 'Bấm **Làm lại** trước rồi tiêm nhé.' : 'Đã tiêm rồi!'); return; }
        st.busy = true; st.vax = 1; bodyDraw(); L.say('Vaccine chứa **virus đã bị làm yếu** (hoặc đã chết), không gây bệnh.');
        await sleep(2200); st.vax = 2; bodyDraw(); L.say('Cơ thể "làm quen" và tạo ra **kháng thể** (hình chữ Y màu xanh), sẵn sàng chống lại virus đó.'); st.busy = false;
      });
      L.btn('🦠 Virus gây bệnh xâm nhập', async () => {
        if (st.busy) return; if (st.inv) { L.say('Bấm **Làm lại** để thử lần nữa nhé.'); return; }
        st.busy = true;
        if (st.vax === 2) {
          st.inv = 1; st.fight = 0; bodyDraw(); L.say('Virus gây bệnh xâm nhập...'); await sleep(1400);
          st.fight = 1; bodyDraw(); L.say('**Kháng thể** lao tới bám chặt lấy virus!'); await sleep(1700);
          st.fight = 2; bodyDraw(); st.busy = false; L.ok('protect', 'Virus bị **tiêu diệt nhanh**, cơ thể **không bị bệnh**. Đó là nhờ **vaccine**!');
        } else {
          for (let k = 1; k <= 3; k++) { st.inv = k; bodyDraw(); L.say(['Virus xâm nhập vào cơ thể...', 'Virus **nhân lên** trong tế bào...', 'Virus nhân lên **rất nhiều**!'][k - 1]); await sleep(1500); }
          st.sick = true; bodyDraw(); st.busy = false; L.ok('sick', 'Chưa có kháng thể nên virus **nhân lên rất nhanh**: cơ thể bị **sốt, mệt**. Bấm **Làm lại** rồi thử **tiêm vaccine trước** xem!');
        }
      });
      L.btn('🔄 Làm lại', () => { if (st.busy) return; Object.assign(st, { vax: 0, inv: 0, fight: 0, sick: false }); bodyDraw(); L.say('Cơ thể khoẻ mạnh trở lại. Thử cách khác nhé!'); }, 'light');
    }
    L.tabs(['🦠 Virus nhân lên', '💉 Vaccine bảo vệ cơ thể'], i => { i ? vaxTab() : multTab(); });
    $$('.vtabs .btn', L.ui)[0].click();
    L.say('Xem virus **nhân lên** trong tế bào thế nào, rồi thử xem **vaccine** bảo vệ cơ thể ra sao.');
  };

  /* ===== Bài 30: Tảo trong ao và bệnh sốt rét ===== */
  SIM.algaeBloom = function (L) {
    let lv = 0; const mal = { ph: 0, net: false, busy: false };
    function pondDraw() {
      const v = lv, dead = v >= 8, wc = v <= 3 ? '#8cc8e8' : v <= 7 ? '#8fbf7a' : '#c86a5a';
      const algae = Array.from({ length: 6 + v * 12 }, (_, k) => `<circle class="jig" style="animation-delay:${(k % 6) * .1}s" cx="${50 + (k * 137 + (k * k) % 53) % 500}" cy="${120 + (k * 89 + (k * k * 7) % 61) % 215}" r="${3 + k % 3}" fill="${dead ? '#a8281a' : '#3d8b2f'}" opacity=".8"/>`).join('');
      const fp = [[150, 210], [350, 270], [460, 190], [250, 310]];
      const fish = fp.map(([x, y], k) => dead ? `<g transform="translate(${x},126) rotate(180) scale(.55)">${Z.fish('#b9b2a8')}</g>` : `<g transform="translate(${x},${v >= 4 ? 135 : y}) scale(.55)"><g class="swim" style="animation-delay:${k * .7}s">${Z.fish(['#f5a623', '#ff7f50', '#f5c518', '#e8743b'][k])}</g></g>${v >= 4 && v < 8 ? `<g class="bubup"><circle cx="${x + 22}" cy="118" r="4" fill="#fff"/></g>` : ''}`).join('');
      L.svg('0 0 600 380', `${bg(600, 380, '#eaf6e0')}<path d="M30 110 Q300 96 570 110 L560 340 Q300 370 40 340z" fill="${wc}" style="transition:fill .8s"/>${algae}${fish}
        <rect x="0" y="60" width="90" height="22" rx="4" fill="#8e949c"/>${v ? `<g class="rain">${dots(4 + v, 86, 84, 18, 30, 3, '#8a5a2b', '', 3)}</g>` : ''}${T(48, 52, 'Nước thải', 14)}
        ${T(330, 50, v === 0 ? 'Ao sạch: tảo ít' : v <= 3 ? 'Tảo vừa phải: thức ăn cho cá' : v <= 7 ? 'Tảo quá nhiều: nước đục, cá ngoi lên thở' : 'Tảo nở hoa: nước đổi màu, cá chết!', 18, dead ? '#c0392b' : '#1f2459')}`);
    }
    function pondTab() {
      L.ctrl.innerHTML = ''; pondDraw();
      const sl = L.slider('🧪 Phân bón, nước thải chảy xuống ao', 0, 10, 1, lv, v => {
        lv = v; pondDraw();
        if (v >= 1 && v <= 3) L.ok('food', 'Tảo phát triển vừa phải. Tảo là **thức ăn của cá** và **tạo ra oxygen** cho ao.');
        else if (v >= 4 && v <= 7) L.say('Tảo sinh sản **quá nhanh**: nước đục, cá phải **ngoi lên mặt nước** để thở.');
        else if (v >= 8) L.ok('bloom', 'Tảo **nở hoa** dày đặc, nước đỏ ngầu, **thiếu oxygen**: cá **chết hàng loạt**. Đó là hiện tượng **tảo nở hoa** (ở biển gọi là **thuỷ triều đỏ**)!');
      });
      L.btn('🧹 Ngừng xả thải, làm sạch ao', () => {
        if (!L.has('bloom')) { L.say('Thử kéo thanh lên **thật nhiều** xem chuyện gì xảy ra trước đã.'); return; }
        lv = 1; sl.value = 1; pondDraw(); L.ok('clean', 'Ngừng xả thải, làm sạch ao: tảo trở lại **vừa phải**, nước trong, cá **sống khoẻ**.');
      });
    }
    const mosq = '<ellipse cx="0" cy="0" rx="16" ry="5" fill="#3b3f46"/><circle cx="18" cy="-2" r="5" fill="#3b3f46"/><path d="M22 0 l14 6" stroke="#3b3f46" stroke-width="2"/><ellipse cx="-2" cy="-11" rx="12" ry="5" fill="#cfe3f5" opacity=".85"/><path d="M-8 4 l-6 14 M0 4 l0 15 M8 4 l6 14" stroke="#3b3f46" stroke-width="1.5"/>';
    function malDraw() {
      const p = mal.ph;
      const m = mal.net ? `<g transform="translate(300,150)"><g class="jump">${mosq}</g></g>` : p ? at(205, 238, 1, mosq) : `<g transform="translate(380,110)"><g class="vdrift0">${mosq}</g></g>`;
      const cells = [[-34, -20], [20, -34], [-10, 18], [36, 10], [-40, 30], [8, 46]].map(([x, y], k) => p >= 3 && k % 2 ? `<path d="M${x - 14} ${y} l8 -8 l6 6 l8 -8 M${x - 6} ${y + 10} l10 -4" stroke="#c0392b" stroke-width="3"/><circle cx="${x + 6}" cy="${y + 12}" r="4" fill="#7a5fc9"/>` : `<circle cx="${x}" cy="${y}" r="15" fill="#e74c3c" stroke="#a8281a" stroke-width="2"/>${p >= 2 ? `<circle cx="${x + 3}" cy="${y - 2}" r="4.5" fill="#7a5fc9" class="jig"/>` : '<circle r="5" fill="#c0392b" cx="' + x + '" cy="' + y + '"/>'}`).join('');
      L.svg('0 0 600 380', `${bg(600, 380, '#f3f0ff')}<rect x="60" y="250" width="330" height="60" rx="10" fill="#c99a6a"/><rect x="60" y="232" width="330" height="26" rx="8" fill="#9ccaf9"/><circle cx="110" cy="228" r="26" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2"/><path d="M86 220 q24 -30 48 0" fill="#3b2a1a"/>
        ${p >= 3 ? '<path d="M100 226 l6 3 M120 226 l-6 3" stroke="#1f2459" stroke-width="3"/>' + T(110, 190, '🤒', 26) : '<path d="M98 228 q6 -4 10 0 M114 228 q6 -4 10 0" stroke="#1f2459" stroke-width="2.5" fill="none"/>'}
        ${mal.net ? '<path d="M50 120 L400 120 L400 312 L50 312z" fill="#fff" opacity=".35" stroke="#9aa0b8" stroke-width="3"/><path d="M50 120 L225 70 L400 120" fill="none" stroke="#9aa0b8" stroke-width="3"/>' + Array.from({ length: 12 }, (_, k) => `<path d="M${64 + k * 28} 120 V312" stroke="#cfd3e6" stroke-width="1.5"/>`).join('') : ''}
        ${m}${p ? `<circle cx="490" cy="250" r="94" fill="#fff5f5" stroke="#1f2459" stroke-width="8"/><g transform="translate(490,250)">${cells}</g>${T(490, 140, 'Phóng to: trong máu', 15)}` : ''}
        ${T(300, 34, mal.net ? 'Mắc màn: muỗi không đốt được!' : ['Muỗi Anopheles bay vào phòng...', 'Muỗi đốt, truyền trùng sốt rét vào máu', 'Trùng sốt rét chui vào hồng cầu, sinh sản', 'Hồng cầu bị phá vỡ: sốt, rét run'][p], 18, mal.net ? '#2f9e44' : '#1f2459')}`);
    }
    function malTab() {
      L.ctrl.innerHTML = ''; malDraw();
      L.btn('😴 Ngủ không mắc màn', async () => {
        if (mal.busy) return; mal.busy = true; mal.net = false;
        for (let k = 1; k <= 3; k++) { mal.ph = k; malDraw(); L.say(['Muỗi **đốt** và truyền **trùng sốt rét** vào máu. Chúng đến **gan** và nhân lên rất nhanh.', 'Trùng sốt rét chui vào **hồng cầu** và sinh sản rất nhanh.', 'Hồng cầu **bị phá vỡ**: người bệnh sốt cao, rét run, thiếu máu.'][k - 1]); await sleep(1600); }
        mal.busy = false; L.ok('bite', 'Bệnh **sốt rét** do **trùng sốt rét** gây ra, lây qua **muỗi Anopheles** đốt.');
      });
      L.btn('🛏️ Ngủ trong màn', () => {
        if (mal.busy) return; mal.net = true; mal.ph = 0; malDraw();
        L.ok('net', 'Mắc màn khi ngủ, diệt muỗi, phát quang bụi rậm, khơi thông cống rãnh là cách **phòng bệnh sốt rét**.');
      });
    }
    L.tabs(['🌊 Ao nuôi cá', '🦟 Bệnh sốt rét'], i => { i ? malTab() : pondTab(); });
    $$('.vtabs .btn', L.ui)[0].click();
    L.say('Nguyên sinh vật có **lợi** và có **hại**. Thử thay đổi lượng nước thải chảy xuống ao xem!');
  };

  /* ===== Bài 31: Quan sát trùng roi, trùng giày ===== */
  SIM.protistLab = function (L) {
    let prep = 0, obj = 0, quiz = null, seen = new Set(), watch = '';
    const O = { euglena: ['Trùng roi xanh', 'có **roi** dài ở đầu và nhiều **lục lạp** màu xanh'], paramecium: ['Trùng giày', 'hình **chiếc giày**, có **lông bơi** phủ quanh cơ thể'] };
    const fibers = '<path d="M-180 -60 q120 -40 360 30 M-170 90 q140 -30 340 -10 M-60 -180 q30 140 -10 360" stroke="#fff" stroke-width="5" fill="none" opacity=".9"/>';
    function draw() {
      if (prep < 5) { L.svg('0 0 600 340', `${bg(600, 340)}${slidePrep({ cup: prep >= 1, drop: prep >= 2, cotton: prep >= 3, cover: prep >= 4, blot: prep >= 5 }, '#b8d89a', 'Nước nuôi cấy (rơm, cỏ khô)', '#5d7a3a')}${T(300, 40, 'Làm tiêu bản: ' + prep + '/5 bước', 18)}`); return; }
      let body = '<rect x="-200" y="-200" width="400" height="400" fill="#f4fbe9"/>' + fibers;
      if (watch) body += `<g class="swim"><g transform="scale(2.2)">${MICRO[watch]()}</g></g>${watch === 'euglena' ? '' : ''}`;
      else if (obj === 1) body += Array.from({ length: 26 }, (_, i) => { const k = i % 2 ? 'euglena' : 'paramecium'; return `<g transform="translate(${((i * 97) % 340) - 170},${((i * 61) % 320) - 160}) scale(.22)"><g class="vdrift${i % 3}">${MICRO[k]()}</g></g>`; }).join('');
      else if (obj === 2) body += [['euglena', -90, -80], ['paramecium', 80, -60], ['euglena', 60, 90], ['paramecium', -100, 80]].map(([k, x, y], i) => `<g transform="translate(${x},${y})"><g class="vdrift${i % 3}"><g data-o="${k}" style="cursor:pointer">${hit(55)}${MICRO[k]()}</g></g></g>`).join('');
      else body = '<rect x="-200" y="-200" width="400" height="400" fill="#e9eaf0"/>';
      L.svg('0 0 600 430', `${bg(600, 430)}${scope(300, 225, 180, 'pr', body)}${T(300, 28, watch ? (watch === 'euglena' ? 'Trùng roi: roi xoáy vào nước, vừa tiến vừa xoay' : 'Trùng giày: lông bơi rung nhịp nhàng, đẩy cơ thể đi') : obj ? 'Vật kính ' + (obj === 2 ? '40x' : '10x') : 'Chọn vật kính để soi', 17)}`);
    }
    function moveRow() {
      const r = L.row();
      [['▶️ Xem trùng roi bơi', 'euglena', 'Trùng roi **xoáy roi** vào nước để di chuyển, vừa tiến vừa xoay mình.'], ['▶️ Xem trùng giày bơi', 'paramecium', 'Trùng giày di chuyển nhờ hàng nghìn **lông bơi** rung động nhịp nhàng.']].forEach(([t, k, msg]) => {
        const b = h(`<button class="btn small">${t}</button>`);
        b.onclick = () => { beep('tap'); if (!L.has('find')) { L.say('Tìm đủ hai loài trùng ở **vật kính 40x** trước nhé!'); return; } watch = k; draw(); seen.add(k); L.say(msg); if (seen.size === 2) setTimeout(() => L.ok('move', 'Trùng roi bơi bằng **roi**, trùng giày bơi bằng **lông bơi**.'), 1500); };
        r.appendChild(b);
      });
    }
    draw();
    seq(L, [['🫙 Chuyển mẫu nước nuôi vào cốc', 'Lấy nước ao có rơm, cỏ khô đã nuôi cấy vài ngày.'], ['💧 Hút mẫu, nhỏ 1–2 giọt lên lam kính', ''], ['🧶 Thêm vài sợi bông vào giọt nước', 'Sợi bông tạo thành những **"chuồng" nhỏ**, giữ trùng bơi chậm lại để dễ quan sát.'], ['🔲 Đậy lamen', ''], ['🧻 Thấm nước thừa bằng giấy thấm', '']], i => {
      prep = i; draw();
      if (i === 5) {
        L.ok('prep', 'Tiêu bản xong! Đặt lên kính hiển vi, soi vật kính **10x** trước.');
        objRow(L, v => { obj = v; watch = ''; draw(); if (v === 1) L.say('Ở 10x thấy rất nhiều chấm nhỏ **bơi rất nhanh**. Chuyển sang **40x** để nhìn rõ.'); else if (!quiz && !L.has('find')) { quiz = shuffle(Object.keys(O)); L.say('Ở 40x nhìn rõ rồi! Chạm vào **' + O[quiz[0]][0] + '**.'); } });
        moveRow();
      }
    });
    tapIn(L, '[data-o]', t => {
      const k = t.dataset.o, o = O[k];
      if (!quiz) { L.say('Đây là **' + o[0] + '**: ' + o[1] + '.'); return; }
      if (k === quiz[0]) { beep('ok'); quiz.shift(); L.say('Đúng! **' + o[0] + '** ' + o[1] + '.'); if (!quiz.length) { quiz = null; setTimeout(() => L.ok('find', 'Em đã phân biệt được **trùng roi** và **trùng giày**! Giờ bấm **Xem ... bơi** để xem chúng di chuyển.'), 1400); } else setTimeout(() => L.say('Giờ chạm vào **' + O[quiz[0]][0] + '**.'), 1600); }
      else { beep('bad'); L.say('Đó là **' + o[0] + '**. Tìm **' + O[quiz[0]][0] + '** nhé!'); }
    });
    L.say('Làm tiêu bản nước nuôi cấy theo **đúng thứ tự**, rồi soi tìm **trùng roi** và **trùng giày**.');
  };

  /* ===== Bài 32: Nấm mốc trên bánh mì ===== */
  SIM.breadMold = function (L) {
    let day = 0;
    const PL = [['❄️ Tủ lạnh', 0.3, '#e9f3ff'], ['🏠 Trong phòng, khô', 1.4, '#fff8ec'], ['💧 Trong phòng, ẩm', 3.2, '#eef8f0']];
    const mold = (x, y, r, k) => `<g transform="translate(${x},${y})"><circle r="${r}" fill="${['#6a8f5a', '#9aa0a6', '#3b4a3b', '#e8f0e0'][k % 4]}" opacity=".9"/>${Array.from({ length: 6 }, (_, j) => `<circle cx="${(Math.cos(j) * r * .7).toFixed(1)}" cy="${(Math.sin(j) * r * .7).toFixed(1)}" r="${(r * .35).toFixed(1)}" fill="#f2f4ef" opacity=".7"/>`).join('')}<circle r="${(r * .3).toFixed(1)}" fill="#2b3a2b"/></g>`;
    function draw() {
      const s = PL.map(([name, rate, c], i) => {
        const x = 110 + i * 210, n = Math.floor(day * rate);
        const spots = Array.from({ length: n }, (_, k) => mold(x - 50 + (k * 41) % 100, 160 + (k * 29) % 90, Math.min(16, 5 + (k % 4) * 2 + day * .9 * (i ? 1 : .4)), k)).join('');
        return `<g data-b="${i}" style="cursor:pointer"><rect x="${x - 100}" y="60" width="200" height="270" rx="16" fill="${c}"/><ellipse cx="${x}" cy="290" rx="90" ry="20" fill="#fff" stroke="#cfd3d8" stroke-width="3"/>
          <path d="M${x - 72} 290 V150 q0 -36 36 -36 q14 -14 36 -14 q22 0 36 14 q36 0 36 36 V290z" fill="#f0c27a" stroke="#b07a35" stroke-width="5"/><path d="M${x - 62} 282 V155 q0 -28 30 -28 q12 -12 32 -12 q20 0 32 12 q30 0 30 28 V282z" fill="#fde7b8"/>${spots}
          ${i === 2 && day ? `<g class="bubup"><circle cx="${x + 60}" cy="120" r="3" fill="#7fb6e6"/></g>` : ''}${T(x, 90, name, 16)}${T(x, 322, n ? n + ' đốm mốc' : 'chưa có mốc', 14, n > 10 ? '#c0392b' : '#4a4f86')}</g>`;
      }).join('');
      L.svg('0 0 640 360', `${bg(640, 360, '#f6f7fb')}${s}${T(320, 34, 'Ngày thứ ' + day, 20)}`);
    }
    draw();
    L.slider('📅 Số ngày để bánh mì', 0, 7, 1, 0, v => {
      day = v; draw();
      if (v >= 5) { if (L.ok('grow', 'Ở chỗ **ấm và ẩm**, nấm mốc mọc **nhanh nhất**. Trong tủ lạnh, mốc mọc **rất chậm**.')) setTimeout(() => L.say('Chạm vào lát bánh **bị mốc nhiều nhất**.'), 2200); }
      else if (v) L.say('Bào tử nấm mốc bay trong không khí, rơi xuống bánh và **mọc thành sợi**... Ngày ' + v + '.');
    });
    tapIn(L, '[data-b]', t => {
      if (!L.has('grow')) { L.say('Kéo thanh **số ngày** lên ít nhất 5 ngày trước đã.'); return; }
      if (t.dataset.b === '2') L.ok('most', 'Đúng! Bánh ở chỗ **ấm, ẩm** mốc nhiều nhất. Nấm mốc ưa **nơi ấm và ẩm ướt**.');
      else { beep('bad'); L.say('Lát này mốc **ít hơn**. Đếm số đốm mốc xem lát nào nhiều nhất nhé!'); }
    });
    const r = L.row();
    [['🗑️ Bỏ cả lát bánh đi', 1], ['🔪 Cắt chỗ mốc, ăn phần còn lại', 0]].forEach(([t, good]) => {
      const b = h(`<button class="btn small light">${t}</button>`);
      b.onclick = () => {
        if (!L.has('most')) { beep('tap'); L.say('Tìm lát bánh mốc nhiều nhất trước đã.'); return; }
        if (good) L.ok('safe', 'Đúng! **Sợi nấm mốc** đã lan sâu khắp bánh dù mắt không thấy, có thể sinh **chất độc**. Phải bỏ đi cả.');
        else { beep('bad'); L.say('Không nên! Sợi nấm mốc đã **lan sâu** vào bánh dù mắt không thấy, có thể có **chất độc** gây hại.'); }
      };
      r.appendChild(b);
    });
    L.say('Ba lát bánh mì để ở ba nơi khác nhau. Kéo thanh **số ngày** để xem nấm mốc mọc ra sao!');
  };

  /* ===== Bài 33: Quan sát các loại nấm ===== */
  SIM.mushroom = function (L) {
    let cut = false, quiz = null, found = new Set(), prep = 0, obj = 0;
    const PARTS = { mu: ['Mũ nấm', 'ở trên cùng, có thể có **vảy**', 470, 70], phien: ['Phiến nấm', 'nằm ở mặt dưới mũ, nơi tạo ra **bào tử**', 490, 175], co: ['Cổ nấm (vòng)', 'vòng màng bao quanh cuống', 470, 238], cuong: ['Cuống nấm', 'nâng mũ nấm lên cao', 140, 285], bao: ['Bao gốc', 'bao lấy chân cuống nấm', 470, 340], soi: ['Sợi nấm', 'mọc trong đất, **hút chất dinh dưỡng**', 140, 398] };
    function shroomDraw() {
      const inner = cut ? '#fbf3e2' : null;
      const g = (k, body) => `<g data-p="${k}" style="cursor:pointer">${body}</g>`;
      const labels = [...found].map(k => { const [n, , x, y] = PARTS[k]; return `<g class="drop-in">${pill(x, y, n, 15, '#c2477e')}</g>`; }).join('');
      L.svg('0 0 600 420', `${bg(600, 420, '#fffaf0')}<rect x="20" y="360" width="560" height="50" rx="12" fill="#c9a36a" opacity=".5"/>
        ${g('soi', '<rect x="200" y="358" width="200" height="50" fill="#fff" opacity="0"/>' + Array.from({ length: 9 }, (_, k) => `<path d="M300 362 q${-60 + k * 15} 14 ${-90 + k * 22} ${30 + (k % 3) * 8}" stroke="#f3ead6" stroke-width="3" fill="none"/>`).join(''))}
        ${g('cuong', `<rect x="276" y="190" width="48" height="150" rx="10" fill="#f3ead6" stroke="#a8743e" stroke-width="3"/>${inner ? '<rect x="286" y="196" width="28" height="138" rx="8" fill="#fffaf0"/>' : ''}`)}
        ${g('bao', '<path d="M256 336 q44 -36 88 0 v18 q-44 18 -88 0z" fill="#e8dcc0" stroke="#a8743e" stroke-width="3"/>')}
        ${g('co', '<ellipse cx="300" cy="236" rx="46" ry="11" fill="#f8f1e0" stroke="#a8743e" stroke-width="3"/>')}
        ${g('phien', `<path d="M160 182 L440 182 L404 204 L196 204z" fill="#f3e2c4" stroke="#a8743e" stroke-width="2"/>${Array.from({ length: 22 }, (_, k) => `<path d="M${168 + k * 12.5} 184 L${200 + k * 9.5} 202" stroke="#c9a36a" stroke-width="2"/>`).join('')}`)}
        ${g('mu', `<path d="M148 184 Q300 10 452 184z" fill="#b8743a" stroke="#7a4a1e" stroke-width="4"/>${inner ? '<path d="M176 180 Q300 40 424 180z" fill="' + inner + '"/>' : [[230, 120], [290, 90], [350, 110], [260, 150], [330, 150], [390, 150]].map(([x, y]) => `<path d="M${x - 9} ${y + 6} l9 -14 l9 14z" fill="#e8c9a0"/>`).join('')}`)}
        ${cut ? '<path d="M300 20 V410" stroke="#c0392b" stroke-width="2" stroke-dasharray="8 6"/>' : ''}${labels}${T(300, 30, cut ? 'Nấm đã bổ dọc' : 'Cây nấm còn nguyên', 17)}`);
    }
    function shroomTab() {
      L.ctrl.innerHTML = ''; shroomDraw();
      L.btn('🔪 Bổ dọc cây nấm', () => {
        if (cut) return; cut = true; shroomDraw();
        L.ok('cut', 'Bổ dọc ra, thấy rõ thịt nấm. Bên dưới **mũ nấm** có nhiều **phiến nấm** mỏng xếp toả tròn.');
        quiz = shuffle(Object.keys(PARTS)).slice(0, 4); setTimeout(() => L.say('Trò chơi: chạm vào **' + PARTS[quiz[0]][0] + '**.'), 2000);
      });
    }
    function moldDraw() {
      if (prep < 4) { L.svg('0 0 600 340', `${bg(600, 340)}${slidePrep({ cup: prep >= 1, drop: prep >= 2, cover: prep >= 4, blot: prep >= 4 }, '#dfe7d6', 'Bánh mì bị mốc', '#3b4a3b')}${prep >= 3 ? '<g class="drop-in"><path d="M380 236 l-30 -60" stroke="#6c727a" stroke-width="3"/></g>' : ''}${T(300, 40, 'Làm tiêu bản nấm mốc: ' + prep + '/4 bước', 18)}`); return; }
      const s = obj === 2 ? 1 : .4;
      const hy = Array.from({ length: 10 }, (_, k) => `<path d="M${-200 + k * 40} 200 q${20 - k * 3} -120 ${(k % 3) * 20 - 10} -${150 + (k % 4) * 30}" stroke="#d9dccf" stroke-width="5" fill="none"/><circle cx="${-200 + k * 40 + (k % 3) * 20 - 10}" cy="${50 - (k % 4) * 30}" r="18" fill="#3b4a3b"/>${dots(8, -200 + k * 40 + (k % 3) * 20 - 24, 36 - (k % 4) * 30, 28, 26, 2, '#8e9a8e', '', k + 3)}`).join('');
      L.svg('0 0 600 430', `${bg(600, 430)}${scope(300, 225, 180, 'md', obj ? `<rect x="-200" y="-200" width="400" height="400" fill="#f7f9f2"/><g transform="scale(${s})">${obj === 1 ? `<g transform="translate(-250,0)">${hy}</g><g transform="translate(250,0)">${hy}</g>` : ''}${hy}</g>` : '<rect x="-200" y="-200" width="400" height="400" fill="#e9eaf0"/>')}${T(300, 28, obj ? 'Vật kính ' + (obj === 2 ? '40x' : '10x') : 'Chọn vật kính để soi', 18)}`);
    }
    function moldTab() {
      L.ctrl.innerHTML = ''; moldDraw();
      const objs = () => objRow(L, v => { obj = v; moldDraw(); if (v === 1) L.say('Ở 10x thấy **mạng sợi** đan vào nhau. Chuyển sang **40x** nhé.'); else L.ok('mold', 'Nấm mốc gồm nhiều **sợi nấm** mảnh, đầu sợi có **túi bào tử** hình cầu màu đen chứa rất nhiều **bào tử**.'); });
      if (prep < 4) seq(L, [['🥢 Dùng panh gắp một đám mốc nhỏ lên lam kính', 'Nhớ **đeo khẩu trang, găng tay** khi làm với nấm mốc nhé!'], ['💧 Nhỏ 1–2 giọt nước cất', ''], ['📍 Dùng kim tách nhẹ đám mốc', 'Tách đám mốc thành các mảnh nhỏ để dễ nhìn.'], ['🔲 Đậy lamen, thấm nước thừa', '']], i => { prep = i; moldDraw(); if (i === 4) { L.say('Tiêu bản xong! Chọn **vật kính** để soi.'); objs(); } });
      else objs();
    }
    tapIn(L, '[data-p]', t => {
      const k = t.dataset.p, [n, d] = PARTS[k];
      if (!quiz) { L.say('Đây là **' + n + '**: ' + d + '.' + (cut ? '' : ' Bấm **Bổ dọc** để bắt đầu trò chơi.')); return; }
      if (k === quiz[0]) { beep('ok'); found.add(k); quiz.shift(); shroomDraw(); L.say('Đúng! **' + n + '**: ' + d + '.'); if (!quiz.length) { quiz = null; setTimeout(() => L.ok('parts', 'Em đã tìm đúng các bộ phận của **nấm đảm**!'), 1300); } else setTimeout(() => L.say('Giờ chạm vào **' + PARTS[quiz[0]][0] + '**.'), 1700); }
      else { beep('bad'); L.say('Đó là **' + n + '**. Tìm **' + PARTS[quiz[0]][0] + '** nhé!'); }
    });
    L.tabs(['🍄 Cấu tạo nấm đảm', '🔬 Soi nấm mốc'], i => { i ? moldTab() : shroomTab(); });
    $$('.vtabs .btn', L.ui)[0].click();
    L.say('Quan sát một cây **nấm** thật kĩ, rồi soi **nấm mốc** dưới kính hiển vi.');
  };

  /* ===== Bài 34: Rừng chống xói mòn ===== */
  SIM.rainForest = function (L) {
    let rain = 0; const planted = new Set();
    const SP = [[400, 236], [440, 190], [480, 166], [520, 196], [560, 244]];
    const tree = (x, y, s, cls) => `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls || ''}"><rect x="-4" y="-6" width="8" height="26" fill="#7a4a1e"/><circle cx="0" cy="-18" r="18" fill="#3d8b2f"/><circle cx="-10" cy="-8" r="11" fill="#4caf50"/><circle cx="10" cy="-8" r="11" fill="#2e7d32"/></g></g>`;
    function draw() {
      const full = planted.size === 5, r = rain;
      const leftTrees = [[60, 268], [100, 228], [140, 196], [180, 186], [220, 204], [260, 240], [290, 276], [120, 260], [200, 250]].map(([x, y]) => tree(x, y, 1)).join('');
      const rightTrees = SP.map(([x, y], i) => planted.has(i) ? tree(x, y, 1, 'drop-in') : `<g data-s="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y - 10}" r="16" fill="#fff" stroke="#2f9e44" stroke-width="3" stroke-dasharray="4 3"/>${T(x, y - 3, '+', 22, '#2f9e44')}</g>`).join('');
      const drops = r ? `<g class="rain">${Array.from({ length: r * 9 }, (_, k) => `<path d="M${(k * 53) % 620 + 10} ${50 + (k * 37) % 120} l-4 12" stroke="#5b8fb0" stroke-width="2"/>`).join('')}</g>` : '';
      const soak = r >= 4 ? `${[90, 170, 250].map(x => `<path d="M${x} 300 v30 m-6 -8 l6 8 l6 -8" stroke="#1f6fa8" stroke-width="3" fill="none"/>`).join('')}<rect x="20" y="346" width="290" height="6" rx="3" fill="#5ba3e0"/>` : '';
      const mud = r >= 4 && !full ? `${[[360, 300, 420, 200], [470, 300, 480, 170], [580, 300, 530, 210]].map(([x1, y1, x2, y2]) => `<path d="M${x2} ${y2} Q${(x1 + x2) / 2 + 10} ${(y1 + y2) / 2} ${x1} ${y1}" stroke="#8a5a2b" stroke-width="${4 + r}" fill="none" stroke-linecap="round" opacity=".85"/>`).join('')}<rect x="330" y="${352 - r * 4}" width="300" height="${r * 4 + 6}" fill="#a87a4a" opacity=".85" style="transition:all .6s"/>` : '';
      const house = `<g transform="translate(600,310)"><rect x="-18" y="-10" width="36" height="30" fill="#f5e6c8" stroke="#7a4a1e" stroke-width="2"/><path d="M-24 -10 L0 -30 L24 -10z" fill="#c0392b"/></g>`;
      L.svg('0 0 640 380', `${bg(640, 380, '#eaf4ff')}<rect x="10" y="300" width="620" height="70" rx="10" fill="#8d6e4a"/>
        <path d="M20 300 Q170 70 320 300z" fill="#7a5a2b"/>${leftTrees}${soak}
        <path d="M330 300 Q470 70 620 300z" fill="${full ? '#7a5a2b' : '#c9a36a'}"/>${rightTrees}${house}${mud}${drops}
        ${pill(170, 44, 'Đồi có rừng', 16, '#2e7d32')}${pill(470, 44, full ? 'Đồi đã trồng rừng' : 'Đồi trọc', 16, full ? '#2e7d32' : '#c0392b')}
        ${r >= 4 ? T(170, 330, 'Nước thấm xuống đất', 14, '#fff') + T(480, 330, full ? 'Đất được giữ lại' : r >= 7 ? 'Lũ bùn tràn vào nhà!' : 'Nước cuốn trôi đất', 14, '#fff') : ''}`);
    }
    draw();
    L.slider('🌧️ Lượng mưa', 0, 10, 1, 0, v => {
      rain = v; draw();
      if (v >= 7) {
        if (planted.size === 5) L.ok('plant', 'Có rừng rồi! Rễ cây **giữ đất**, tán lá **cản mưa**, nước **thấm xuống** nên không còn xói mòn, lũ bùn.');
        else if (L.ok('rain', 'Đồi trọc: nước mưa **chảy tràn**, cuốn trôi đất gây **xói mòn, lũ lụt**. Đồi có rừng: nước **thấm xuống đất**, đất được giữ lại.')) setTimeout(() => L.say('Hãy **trồng cây** lên đồi trọc: chạm vào 5 dấu ➕.'), 2400);
      }
    });
    tapIn(L, '[data-s]', t => {
      planted.add(+t.dataset.s); beep('ok'); draw();
      if (planted.size === 5) { if (rain >= 7) L.ok('plant', 'Có rừng rồi! Rễ cây **giữ đất**, tán lá **cản mưa**, nước **thấm xuống** nên không còn xói mòn, lũ bùn.'); else L.say('Đã trồng đủ 5 cây! Giờ kéo thanh **mưa** thật to xem đồi còn bị xói mòn không.'); }
      else L.say('Trồng thêm ' + (5 - planted.size) + ' cây nữa nhé!');
    });
    L.say('Hai quả đồi: một đồi **có rừng**, một đồi **trọc**. Kéo thanh **mưa** thật to xem chuyện gì xảy ra!');
  };

  /* ===== Bài 35: Quan sát và phân biệt các nhóm thực vật ===== */
  SIM.plantInspect = function (L) {
    const g = (k, body) => `<g data-p="${k}" style="cursor:pointer">${body}</g>`;
    const SPEC = [
      { k: 'moss', act: null, done: 'Rêu: **chưa có mạch dẫn**, chỉ có **rễ giả**, sinh sản bằng **bào tử** → nhóm **Rêu**.',
        parts: { re: ['Rễ giả', 'những sợi rất mảnh, chỉ để **bám** vào đất', 150, 360], than: ['Thân', 'thân nhỏ, **chưa có mạch dẫn**', 450, 250], la: ['Lá', 'lá nhỏ, mỏng', 150, 200], tui: ['Túi bào tử', 'chứa **bào tử** để sinh sản', 450, 80] },
        draw: () => `${[[200, .6], [400, .6]].map(([x, s]) => at(x, 300, s, '<path d="M0 0 V-130" stroke="#3d8b2f" stroke-width="5"/>' + Array.from({ length: 7 }, (_, j) => `<ellipse cx="${j % 2 ? 10 : -10}" cy="${-14 - j * 17}" rx="12" ry="5" fill="#5cb85c" transform="rotate(${j % 2 ? -30 : 30} ${j % 2 ? 10 : -10} ${-14 - j * 17})"/>`).join(''))).join('')}
          ${g('re', '<rect x="250" y="300" width="100" height="56" fill="#fff" opacity="0"/>' + Array.from({ length: 7 }, (_, j) => `<path d="M300 300 q${-24 + j * 8} 20 ${-36 + j * 12} ${44 + (j % 2) * 8}" stroke="#a8743e" stroke-width="2" fill="none"/>`).join(''))}
          ${g('than', '<rect x="288" y="160" width="24" height="142" fill="#fff" opacity="0"/><path d="M300 300 V160" stroke="#2e7d32" stroke-width="8"/>')}
          ${g('la', Array.from({ length: 8 }, (_, j) => { const y = 282 - j * 16, x = j % 2 ? 322 : 278; return `<ellipse cx="${x}" cy="${y}" rx="24" ry="8" fill="#5cb85c" stroke="#2e7d32" stroke-width="1.5" transform="rotate(${j % 2 ? -28 : 28} ${x} ${y})"/>`; }).join(''))}
          ${g('tui', '<path d="M300 162 V82" stroke="#a8743e" stroke-width="4"/><ellipse cx="300" cy="70" rx="13" ry="22" fill="#c98a3a" stroke="#7a4a1e" stroke-width="2.5"/><circle cx="300" cy="70" r="26" fill="#fff" opacity="0"/>')}` },
      { k: 'fern', act: ['🔄 Lật mặt dưới lá', 'Mặt dưới lá già có nhiều **đốm nâu**: đó là các **ổ túi bào tử**.'], done: 'Dương xỉ: **có mạch dẫn**, có rễ thật, sinh sản bằng **bào tử** ở mặt dưới lá → nhóm **Dương xỉ**.',
        parts: { than: ['Thân rễ', 'thân nằm ngang dưới đất', 480, 350], re: ['Rễ', 'rễ thật, có mạch dẫn', 140, 380], lanon: ['Lá non cuộn tròn', 'đầu lá non **cuộn tròn** như vòi voi', 500, 170], bt: ['Ổ bào tử', 'chứa **bào tử** để sinh sản', 150, 70], la: ['Lá già', 'lá xẻ thành nhiều thuỳ nhỏ', 150, 160] },
        draw: s => `${g('re', '<rect x="200" y="314" width="220" height="50" fill="#fff" opacity="0"/>' + Array.from({ length: 8 }, (_, j) => `<path d="M${220 + j * 24} 316 q-6 20 ${-4 + (j % 3) * 4} 40" stroke="#a8743e" stroke-width="2.5" fill="none"/>`).join(''))}
          ${g('than', '<path d="M190 312 Q310 296 440 316" stroke="#7a4a1e" stroke-width="16" stroke-linecap="round" fill="none"/>')}
          ${g('la', `<path d="M290 306 Q280 180 210 60" stroke="#2e7d32" stroke-width="6" fill="none"/>${Array.from({ length: 11 }, (_, j) => { const t = j / 11, x = 290 - 80 * t * t - 10 * t, y = 300 - 230 * t; return `<path d="M${x} ${y} l${-40 + j * 2} -10 M${x} ${y} l${40 - j * 2} -14" stroke="#4caf50" stroke-width="9" stroke-linecap="round"/>${s ? `<circle cx="${x - 22 + j}" cy="${y - 6}" r="3.5" fill="#8a4a1a"/><circle cx="${x + 22 - j}" cy="${y - 8}" r="3.5" fill="#8a4a1a"/>` : ''}`; }).join('')}`)}
          ${s ? g('bt', Array.from({ length: 11 }, (_, j) => { const t = j / 11, x = 290 - 80 * t * t - 10 * t, y = 300 - 230 * t; return `<circle cx="${x - 22 + j}" cy="${y - 6}" r="9" fill="#fff" opacity="0"/><circle cx="${x + 22 - j}" cy="${y - 8}" r="9" fill="#fff" opacity="0"/>`; }).join('')) : ''}
          ${g('lanon', '<path d="M380 308 Q386 220 412 196" stroke="#5cb85c" stroke-width="7" fill="none"/><path d="M412 196 q24 -24 4 -40 q-20 -12 -26 8 q-4 14 10 14 q8 0 6 -8" stroke="#5cb85c" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="410" cy="176" r="32" fill="#fff" opacity="0"/>')}` },
      { k: 'pine', act: ['🔍 Tách một vảy nón cái', 'Trên mỗi vảy nón có **2 hạt** nằm **lộ ra ngoài**, không được bao kín.'], done: 'Thông: có **nón**, chưa có hoa, quả; hạt **nằm lộ trên vảy nón** → nhóm **Hạt trần**.',
        parts: { la: ['Lá kim', 'lá nhỏ, dài như **cây kim**', 130, 70], nondu: ['Nón đực', 'nhỏ, màu vàng, **mọc thành cụm**', 140, 330], noncai: ['Nón cái', 'to hơn, mọc riêng lẻ, có nhiều **vảy**', 330, 370], hat: ['Hạt', 'nằm **lộ trên vảy**, không có quả bọc', 500, 80] },
        draw: s => `<path d="M40 340 Q300 200 580 120" stroke="#7a4a1e" stroke-width="16" stroke-linecap="round" fill="none"/>
          ${g('la', [[120, 290], [230, 236], [360, 186], [480, 150]].map(([x, y]) => Array.from({ length: 9 }, (_, j) => `<path d="M${x} ${y} l${Math.cos(-2.6 + j * .4) * 60} ${Math.sin(-2.6 + j * .4) * 60}" stroke="#2e7d32" stroke-width="3"/>`).join('') + `<circle cx="${x}" cy="${y - 30}" r="34" fill="#fff" opacity="0"/>`).join(''))}
          ${g('nondu', [[150, 300], [166, 296], [158, 312], [174, 310], [142, 316]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="10" fill="#f5c518" stroke="#a88a00" stroke-width="1.5"/>`).join('') + '<circle cx="158" cy="306" r="26" fill="#fff" opacity="0"/>')}
          ${g('noncai', `<path d="M330 250 v20" stroke="#7a4a1e" stroke-width="5"/><ellipse cx="330" cy="310" rx="32" ry="46" fill="#a8743e" stroke="#5a3a0a" stroke-width="3"/>${Array.from({ length: 5 }, (_, j) => `<path d="M302 ${282 + j * 14} q28 10 56 0" stroke="#5a3a0a" stroke-width="2" fill="none"/>`).join('')}`)}
          ${s ? `<g class="drop-in"><path d="M362 300 Q420 200 470 150" stroke="#9aa0b8" stroke-width="2" stroke-dasharray="6 4" fill="none"/><path d="M430 170 q50 -60 100 0 q-50 40 -100 0z" fill="#c98a3a" stroke="#5a3a0a" stroke-width="3"/>${g('hat', '<ellipse cx="466" cy="150" rx="12" ry="8" fill="#6b4a2a"/><ellipse cx="496" cy="150" rx="12" ry="8" fill="#6b4a2a"/><path d="M466 150 q-10 -30 -30 -36 M496 150 q10 -30 30 -36" stroke="#e8c07a" stroke-width="6" fill="none"/><circle cx="481" cy="146" r="30" fill="#fff" opacity="0"/>')}</g>` : ''}` },
      { k: 'pumpkin', act: ['🔪 Bổ đôi quả bí ngô', 'Bên trong quả có rất nhiều **hạt**, hạt được **quả bao kín**.'], done: 'Bí ngô: có **hoa, quả**; hạt **nằm trong quả** → nhóm **Hạt kín**.',
        parts: { la: ['Lá', 'lá to, có mạch dẫn rõ', 120, 70], hoa: ['Hoa', 'hoa màu vàng, cơ quan **sinh sản**', 470, 60], qua: ['Quả', 'do hoa tạo thành, **bao bọc hạt**', 140, 300], hat: ['Hạt', 'nằm **bên trong quả**', 490, 380] },
        draw: s => `<path d="M30 230 Q200 180 300 220 T580 200" stroke="#3d8b2f" stroke-width="7" fill="none"/>
          ${g('la', '<path d="M140 210 q-60 -40 -40 -110 q50 -30 90 10 q40 50 -50 100z" fill="#5cb85c" stroke="#2e7d32" stroke-width="3"/><path d="M140 210 l-10 -90 M140 210 l-40 -60 M140 210 l30 -70" stroke="#2e7d32" stroke-width="2"/>')}
          ${g('hoa', '<path d="M470 200 v-50" stroke="#3d8b2f" stroke-width="5"/>' + [0, 72, 144, 216, 288].map(a => `<ellipse cx="470" cy="120" rx="14" ry="30" fill="#f5c518" stroke="#c98a00" stroke-width="2" transform="rotate(${a} 470 140)"/>`).join('') + '<circle cx="470" cy="140" r="12" fill="#e8743b"/>')}
          ${s ? `<g class="drop-in">${g('qua', '<path d="M220 300 q0 -60 80 -60 q80 0 80 60 q0 50 -80 50 q-80 0 -80 -50z" fill="#f08a24" stroke="#b5560a" stroke-width="4"/><path d="M236 300 q0 -46 64 -46 q64 0 64 46 q0 38 -64 38 q-64 0 -64 -38z" fill="#ffd28a"/>')}${g('hat', Array.from({ length: 12 }, (_, j) => `<ellipse cx="${262 + (j % 6) * 15}" cy="${284 + Math.floor(j / 6) * 26}" rx="6" ry="9" fill="#fff8e0" stroke="#c9a36a" stroke-width="1.5"/>`).join('') + '<rect x="250" y="268" width="100" height="60" fill="#fff" opacity="0"/>')}</g>` : g('qua', '<path d="M220 300 q0 -60 80 -60 q80 0 80 60 q0 50 -80 50 q-80 0 -80 -50z" fill="#f08a24" stroke="#b5560a" stroke-width="4"/>' + [250, 280, 320, 350].map(x => `<path d="M${x} 248 q-8 50 0 96" stroke="#c96a10" stroke-width="3" fill="none"/>`).join('') + '<path d="M300 240 v-20" stroke="#3d8b2f" stroke-width="6"/>')}` }
    ];
    let cur = 0; const st = SPEC.map(() => ({ acted: false, found: new Set() }));
    function draw() {
      const S = SPEC[cur], s = st[cur];
      const labels = [...s.found].map(k => { const [n, , x, y] = S.parts[k]; return `<g class="drop-in">${pill(x, y, n, 15, '#2e7d32')}</g>`; }).join('');
      L.svg('0 0 600 400', `${bg(600, 400, '#f7fbf3')}${S.draw(s.acted)}${labels}${T(300, 392, 'Đã tìm ' + s.found.size + '/' + Object.keys(S.parts).length + ' bộ phận', 14, '#4a4f86')}`);
    }
    function tab(i) {
      cur = i; L.ctrl.innerHTML = ''; draw(); const S = SPEC[i];
      if (S.act) L.btn(S.act[0], () => { if (st[i].acted) return; st[i].acted = true; draw(); L.say(S.act[1]); });
      L.say('Chạm vào **từng bộ phận** của cây để tìm hiểu.' + (S.act ? ' Đừng quên bấm **' + S.act[0].replace(/^\S+\s/, '') + '**.' : ''));
    }
    tapIn(L, '[data-p]', t => {
      const S = SPEC[cur], s = st[cur], k = t.dataset.p, [n, d] = S.parts[k];
      beep('tap'); s.found.add(k); draw(); L.say('**' + n + '**: ' + d + '.');
      if (s.found.size === Object.keys(S.parts).length) setTimeout(() => L.ok(S.k, S.done), 1400);
    });
    L.tabs(['🌿 Rêu', '🌱 Dương xỉ', '🌲 Thông', '🎃 Bí ngô'], tab);
    $$('.vtabs .btn', L.ui)[0].click();
  };

  /* ===== Bài 36: Máy chiếu X-quang tìm xương sống ===== */
  SIM.spineScan = function (L) {
    const AN = shuffle([
      ['fish', 'Cá', 1, () => Z.fish('#f5a623'), 'M-32 0 L24 0'], ['bird', 'Chim', 1, () => Z.bird('#7aa9d6'), 'M-24 4 Q0 0 24 -12'],
      ['mouse', 'Chuột', 1, () => Z.mouse(), 'M-26 8 Q0 2 28 -2'], ['snake', 'Rắn', 1, () => Z.snake(), 'M-50 20 q20 -30 40 0 t40 0 q14 -20 26 -14'],
      ['worm', 'Giun đất', 0, () => Z.worm()], ['snail', 'Ốc sên', 0, () => Z.snail()], ['shrimp', 'Tôm', 0, () => Z.shrimp()], ['bfly', 'Bướm', 0, () => Z.butterfly('#f48a9a')]]);
    let i = 0, xray = false; const bins = [[], []];
    function draw() {
      const a = AN[i];
      const shown = a ? (xray ? `<g opacity=".35">${a[3]()}</g>${a[2] ? `<path d="${a[4]}" stroke="#fff" stroke-width="6" stroke-dasharray="5 3" fill="none"/>` : ''}` : a[3]()) : '';
      const binRow = (arr, x0) => arr.map((b, k) => at(x0 + 40 + (k % 4) * 60, 336, .32, b[3]())).join('');
      L.svg('0 0 600 380', `${bg(600, 380)}<rect x="60" y="30" width="480" height="240" rx="18" fill="${xray ? '#13234a' : '#eef6ff'}" stroke="#4a4f86" stroke-width="5" style="transition:fill .4s"/>
        ${a ? at(300, 150, 2.1, shown) : T(300, 160, 'Xong rồi! 🎉', 30)}${xray && a ? T(300, 258, a[2] ? 'Thấy cột sống!' : 'Không có cột sống', 16, '#ffd84a') : ''}${T(300, 22, a ? 'Con vật: ' + a[1] : '', 16)}
        <rect x="20" y="290" width="270" height="82" rx="14" fill="#e6f6e6"/><rect x="310" y="290" width="270" height="82" rx="14" fill="#fff0e6"/>${T(155, 308, '🦴 Có xương sống', 14, '#2e7d32')}${T(445, 308, '🪱 Không xương sống', 14, '#b5560a')}${binRow(bins[0], 20)}${binRow(bins[1], 310)}`);
    }
    draw();
    L.btn('📡 Chiếu X-quang', () => { if (!AN[i]) return; xray = !xray; draw(); if (xray) L.ok('xray', AN[i][2] ? 'Thấy một **cột xương sống** chạy dọc cơ thể!' : 'Không thấy cột xương sống nào cả.'); });
    const r = L.row();
    [['🦴 Có xương sống', 1], ['🪱 Không xương sống', 0]].forEach(([t, v]) => {
      const b = h(`<button class="btn small">${t}</button>`);
      b.onclick = () => {
        const a = AN[i]; if (!a) return;
        if (a[2] !== v) { beep('bad'); L.say('Chưa đúng. Bấm **Chiếu X-quang** xem ' + a[1].toLowerCase() + ' có cột sống không nhé!'); return; }
        beep('ok'); bins[v ? 0 : 1].push(a); i++; xray = false; draw();
        if (i === AN.length) L.ok('sort', 'Cá, chim, chuột, rắn là **động vật có xương sống**. Giun, ốc, tôm, bướm là **động vật không xương sống**.');
        else L.say('Đúng! **' + a[1] + '**: ' + (v ? 'có' : 'không có') + ' xương sống. Tiếp theo: **' + AN[i][1] + '**.');
      };
      r.appendChild(b);
    });
    L.say('Dùng **máy chiếu X-quang** để xem bên trong con vật, rồi xếp vào nhóm **có xương sống** hoặc **không xương sống**.');
  };

  /* ===== Bài 37: Quan sát động vật ngoài thiên nhiên ===== */
  SIM.hideSeek = function (L) {
    let tool = '', cur = 0;
    const stick = '<path d="M-40 0 L40 0" stroke="#8a6a3a" stroke-width="5" stroke-linecap="round"/><path d="M-20 0 l-8 14 M-20 0 l-8 -14 M0 0 l4 16 M0 0 l4 -16 M20 0 l10 12 M20 0 l10 -12 M40 0 l12 -4" stroke="#8a6a3a" stroke-width="2"/>';
    const cat = Array.from({ length: 7 }, (_, k) => `<circle cx="${-30 + k * 10}" cy="${Math.sin(k) * 3}" r="7" fill="#7cc46a" stroke="#5a9a4a" stroke-width="1"/>`).join('') + '<circle cx="34" cy="0" r="7" fill="#6aae58"/><circle cx="37" cy="-2" r="1.5" fill="#222"/>';
    const SC = [
      { k: 'garden', name: 'vườn cây', A: {
        hop: ['Châu chấu', 'lup', 430, 250, .4, () => Z.hopper('#6fbf5f'), 'Chân khớp, sống trên cạn, di chuyển bằng **chân nhảy** và **cánh**. Màu xanh giống lá giúp **lẩn trốn**.'],
        stick: ['Bọ que', 'lup', 200, 140, .6, () => stick, 'Chân khớp. Thân **giống cành cây khô**, kẻ thù rất khó phát hiện.'],
        cat: ['Sâu xanh', 'lup', 540, 300, .7, () => cat, 'Ấu trùng của bướm, bò bằng chân. Màu **xanh giống lá**. Sâu ăn lá, **có hại cho cây**.'],
        bfly: ['Bướm', 'any', 330, 320, .45, () => Z.butterfly('#f5a623'), 'Chân khớp, bay bằng **cánh**. Bướm giúp **thụ phấn** cho hoa.'],
        bird: ['Chim chào mào', 'nhom', 90, 58, .22, () => Z.bird('#8a5a3a'), 'Động vật có xương sống, có **lông vũ**, bay bằng **cánh**. Ở xa phải dùng **ống nhòm**.'] },
        bgd: () => `<rect width="640" height="400" rx="18" fill="#dff1ff"/><rect y="200" width="640" height="200" fill="#a8d98a"/><rect x="100" y="40" width="40" height="300" fill="#8a6a3a"/><path d="M130 160 L270 124" stroke="#8a6a3a" stroke-width="7"/><circle cx="120" cy="60" r="60" fill="#3d8b2f"/>
          ${[[300, 260, 90], [460, 250, 100], [560, 310, 70]].map(([x, y, r]) => `<ellipse cx="${x + 40}" cy="${y}" rx="${r}" ry="${r * .6}" fill="#6fbf5f"/>`).join('')}<ellipse cx="540" cy="300" rx="40" ry="14" fill="#6aae58"/>${[[300, 350], [360, 340], [330, 360]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#f48aa0"/>`).join('')}` },
      { k: 'lake', name: 'ven hồ', A: {
        fish: ['Cá', 'any', 300, 330, .5, () => `<g opacity=".7">${Z.fish('#e8a050')}</g>`, 'Có xương sống, sống **dưới nước**, bơi bằng **vây**, thở bằng **mang**.'],
        frog: ['Ếch', 'any', 455, 250, .4, () => Z.frog(), 'Lưỡng cư, sống **vừa ở nước vừa ở cạn**, di chuyển bằng cách **nhảy** và **bơi**.'],
        snail: ['Ốc', 'lup', 570, 210, .35, () => Z.snail(), 'Thân mềm, có **vỏ cứng** bảo vệ, bò rất chậm bằng **chân bụng**.'],
        heron: ['Cò', 'nhom', 120, 120, .22, () => Z.bird('#f4f4f4'), 'Chim ở **xa** bên kia hồ, phải dùng **ống nhòm** mới nhìn rõ. Cò ăn cá, tôm.'],
        shrimp: ['Tôm', 'any', 170, 350, .45, () => `<g opacity=".75">${Z.shrimp()}</g>`, 'Chân khớp, sống **dưới nước**, bơi bằng **chân bơi**, có vỏ cứng.'] },
        bgd: () => `<rect width="640" height="400" rx="18" fill="#e3f2ff"/><rect y="150" width="640" height="40" fill="#a8d98a"/><path d="M0 190 H640 V382 Q640 400 622 400 H18 Q0 400 0 382z" fill="#6fb3e0"/>
          <ellipse cx="455" cy="262" rx="56" ry="16" fill="#4caf50"/>${[540, 556, 572, 590].map(x => `<path d="M${x} 300 Q${x + 4} 220 ${x - 4} 160" stroke="#5a8a2e" stroke-width="5" fill="none"/>`).join('')}` }
    ];
    function draw() {
      const S = SC[cur], f = found[cur];
      const an = Object.entries(S.A).map(([k, [n, , x, y, s, d]]) => `<g transform="translate(${x},${y})"><g data-a="${k}" style="cursor:pointer">${hit(36)}<g transform="scale(${s})">${d()}</g>${f.has(k) ? `<circle r="36" fill="none" stroke="#ff6b6b" stroke-width="4"/>` : ''}</g></g>`).join('');
      const labels = [...f].map(k => { const [n, , x, y] = S.A[k]; return pill(Math.min(580, Math.max(60, x)), y < 80 ? y + 60 : y - 40, n, 14, '#c2477e'); }).join('');
      L.svg('0 0 640 400', `${S.bgd()}${an}${labels}${pill(320, 30, 'Đã tìm: ' + f.size + '/5 · Dụng cụ: ' + (tool ? { eye: 'Mắt thường', lup: 'Kính lúp', nhom: 'Ống nhòm' }[tool] : 'chưa chọn'), 15)}`);
    }
    const found = SC.map(() => new Set());
    tapIn(L, '[data-a]', t => {
      const S = SC[cur], k = t.dataset.a, [n, need, , , , , fact] = S.A[k];
      if (!tool) { beep('bad'); L.say('Chọn **dụng cụ quan sát** trước đã nhé!'); return; }
      if (need === 'lup' && tool !== 'lup') { beep('bad'); L.say('Có gì đó **nhỏ quá**, nhìn không rõ. Dùng **kính lúp** nhé!'); return; }
      if (need === 'nhom' && tool !== 'nhom') { beep('bad'); L.say('Ở **xa quá**! Dùng **ống nhòm** mới nhìn rõ.'); return; }
      if (found[cur].has(k)) { L.say('**' + n + '**: ' + fact); return; }
      beep('ok'); found[cur].add(k); draw(); L.say('Tìm thấy **' + n + '**! ' + fact);
      if (found[cur].size === 5) setTimeout(() => L.ok(S.k, 'Em đã tìm đủ 5 con vật ở **' + S.name + '**!'), 1800);
    });
    L.tabs(['🌳 Vườn cây', '🏞️ Ven hồ'], i => {
      cur = i; L.ctrl.innerHTML = ''; draw();
      const r = L.row();
      [['👀 Mắt thường', 'eye'], ['🔍 Kính lúp', 'lup'], ['🔭 Ống nhòm', 'nhom']].forEach(([t, k]) => {
        const b = h(`<button class="btn small ${tool === k ? '' : 'light'}" data-tool="${k}">${t}</button>`);
        b.onclick = () => { beep('tap'); tool = k; $$('[data-tool]', L.ctrl).forEach(x => x.classList.toggle('light', x.dataset.tool !== k)); draw(); L.say({ eye: 'Mắt thường: nhìn con vật **to, ở gần**.', lup: 'Kính lúp: nhìn con vật **nhỏ**, ở gần.', nhom: 'Ống nhòm: nhìn con vật **ở xa**.' }[k]); };
        r.appendChild(b);
      });
      L.say('Có **5 con vật** đang ẩn nấp ở ' + SC[i].name + '. Chọn **dụng cụ** phù hợp rồi chạm để tìm!');
    });
    $$('.vtabs .btn', L.ui)[0].click();
  };

  /* ===== Bài 38: Cân bằng chuỗi thức ăn ===== */
  SIM.ecoBalance = function (L) {
    const BAL = { snake: 2, frog: 4, hop: 7, grass: 10 };
    let pop = { ...BAL }, year = 0, busy = false;
    const grass = '<path d="M-20 20 q4 -30 8 -40 M-6 20 q0 -30 4 -46 M8 20 q2 -30 12 -40 M-14 20 q-10 -20 -16 -26" stroke="#3d8b2f" stroke-width="5" fill="none" stroke-linecap="round"/>';
    const ROWS = [['snake', 'Rắn', .34, () => Z.snake()], ['frog', 'Ếch', .42, () => Z.frog()], ['hop', 'Châu chấu', .36, () => Z.hopper()], ['grass', 'Cỏ', .7, () => grass]];
    function draw() {
      const rows = ROWS.map(([k, n, s, d], r) => { const y = 70 + r * 86; return `<rect x="20" y="${y - 36}" width="600" height="74" rx="14" fill="${['#fff3e6', '#eaf7e6', '#f2fbe6', '#e9f6dd'][r]}"/>${T(80, y + 6, n, 16)}${T(590, y + 6, pop[k], 20, pop[k] === 0 ? '#c0392b' : '#1f2459')}${Array.from({ length: pop[k] }, (_, j) => `<g class="drop-in">${at(150 + j * 42, y, s, d())}</g>`).join('')}${r < 3 ? `<path d="M40 ${y + 70} v-46" stroke="#9aa0b8" stroke-width="3"/><path d="M40 ${y + 22} l-6 10 h12z" fill="#9aa0b8"/>` : ''}`; }).join('');
      L.svg('0 0 640 380', `${bg(640, 380, '#f7fbf3')}${rows}${T(320, 22, year ? 'Năm thứ ' + year : 'Chuỗi thức ăn đang cân bằng', 16)}`);
    }
    async function play(steps, k, msg) {
      if (busy) return; busy = true; year = 0;
      for (const [p, say] of steps) { year++; pop = { ...pop, ...p }; draw(); L.say(say); await sleep(2000); }
      busy = false; L.ok(k, msg);
    }
    draw();
    L.btn('🐍 Con người bắt hết rắn', () => { pop = { ...BAL }; play([[{ snake: 0 }, 'Con người **bắt hết rắn** đem bán...'], [{ frog: 9, hop: 4 }, 'Không còn rắn ăn, **ếch tăng vọt**, ăn nhiều châu chấu.'], [{ frog: 10, hop: 1 }, 'Ếch quá nhiều, **châu chấu gần hết**...'], [{ frog: 3 }, 'Hết thức ăn, ếch lại **chết đói**.']], 'snake', 'Mất một loài, cả chuỗi thức ăn bị **mất cân bằng**!'); });
    L.btn('☠️ Phun thuốc diệt hết châu chấu', () => { pop = { ...BAL }; play([[{ hop: 0 }, 'Phun thuốc: **châu chấu chết hết**.'], [{ frog: 2 }, 'Ếch **thiếu thức ăn**, lại bị nhiễm thuốc nên giảm mạnh.'], [{ frog: 1, snake: 1 }, 'Rắn thiếu ếch để ăn cũng **giảm theo**.']], 'spray', 'Diệt một loài làm **nhiều loài khác** bị ảnh hưởng theo.'); });
    L.btn('🌿 Bảo vệ đa dạng sinh học', () => {
      if (!L.has('snake') && !L.has('spray')) { L.say('Thử một trong hai việc làm của con người trước, xem chuyện gì xảy ra đã.'); return; }
      play([[{ snake: 1, frog: 3, hop: 5 }, 'Ngừng săn bắt, ngừng phun thuốc bừa bãi, các loài **dần trở lại**...'], [BAL, 'Các loài **kiềm chế lẫn nhau**, số lượng **cân bằng** trở lại.']], 'balance', 'Khi **đa dạng sinh học** được bảo vệ, các loài kiềm chế lẫn nhau nên số lượng luôn **ổn định**.');
    }, 'green');
    L.say('Đây là chuỗi thức ăn: **cỏ → châu chấu → ếch → rắn**. Thử xem việc làm của con người ảnh hưởng thế nào!');
  };

  /* ===== Bài 39: Dụng cụ đi thực địa ===== */
  SIM.fieldTools = function (L) {
    const TL = { nhom: '🔭 Ống nhòm', lup: '🔍 Kính lúp', vot: '🥅 Vợt bắt bướm', lo: '🫙 Lọ đựng mẫu', cam: '📷 Máy ảnh', so: '📒 Sổ ghi chép' };
    const ant = Array.from({ length: 5 }, (_, k) => `<g transform="translate(${-30 + k * 16},${(k % 2) * 8})"><circle r="3" fill="#2b2d33"/><circle cx="5" r="2.4" fill="#2b2d33"/><circle cx="-5" r="3.4" fill="#2b2d33"/></g>`).join('');
    const TG = shuffle([
      ['bird', 'Chim chào mào trên ngọn cây cao, rất xa', 'nhom', () => `<rect x="-6" y="-10" width="12" height="120" fill="#8a6a3a"/><circle cx="0" cy="-30" r="50" fill="#3d8b2f"/>${at(10, -76, .25, Z.bird('#8a5a3a'))}`],
      ['ant', 'Đàn kiến bé xíu bò trên lá', 'lup', () => `<path d="M-70 20 q70 -70 140 0 q-70 50 -140 0z" fill="#5cb85c" stroke="#2e7d32" stroke-width="3"/>${at(0, 10, 1, ant)}`],
      ['bfly', 'Con bướm đang bay', 'vot', () => `<g class="float">${at(0, 0, .9, Z.butterfly('#f5a623'))}</g>`],
      ['leaf', 'Chiếc lá lạ cần mang về lớp', 'lo', () => '<path d="M0 50 q-60 -40 -20 -100 q60 20 20 100z" fill="#c9a33a" stroke="#8a6a1a" stroke-width="3"/><path d="M0 50 L-14 -40" stroke="#8a6a1a" stroke-width="2"/>'],
      ['flower', 'Bông hoa đẹp (không được hái)', 'cam', () => '<path d="M0 60 V0" stroke="#3d8b2f" stroke-width="5"/>' + [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-26" rx="12" ry="24" fill="#f48aa0" transform="rotate(${a} 0 0)"/>`).join('') + '<circle r="12" fill="#f5c518"/>'],
      ['snail', 'Ghi tên, nơi sống của con ốc sên', 'so', () => at(0, 0, 1, Z.snail())]]);
    let i = 0, flash = '';
    const done = [];
    function draw() {
      const tg = TG[i];
      const fx = flash === 'nhom' ? '<circle cx="-30" cy="0" r="62" fill="none" stroke="#1f2459" stroke-width="10"/><circle cx="30" cy="0" r="62" fill="none" stroke="#1f2459" stroke-width="10"/>' : flash === 'lup' ? '<circle r="80" fill="#fff" opacity=".25" stroke="#3b3f46" stroke-width="10"/><path d="M56 56 l40 40" stroke="#8a5a2b" stroke-width="14"/>' : flash === 'cam' ? '<rect x="-120" y="-110" width="240" height="220" fill="#fff" class="fade"/>' : flash === 'vot' ? '<ellipse cx="0" cy="-10" rx="70" ry="52" fill="#fff" opacity=".5" stroke="#6c727a" stroke-width="4"/><path d="M50 30 l60 60" stroke="#8a5a2b" stroke-width="6"/>' : flash === 'lo' ? '<rect x="-46" y="-70" width="92" height="140" rx="12" fill="#e9f6ff" opacity=".5" stroke="#5b8fb0" stroke-width="4"/><rect x="-50" y="-82" width="100" height="16" rx="4" fill="#c2477e"/>' : flash === 'so' ? '<rect x="40" y="-60" width="80" height="100" rx="6" fill="#fff" stroke="#9aa0a6" stroke-width="3"/><path d="M52 -40 h56 M52 -24 h56 M52 -8 h40" stroke="#4a4f86" stroke-width="3"/>' : '';
      const book = done.map((d, k) => `${T(400, 104 + k * 34, (k + 1) + '. ' + d[0], 14, '#1f2459', 'start')}${T(610, 104 + k * 34, TL[d[1]].replace(/^\S+\s/, ''), 14, '#2f9e44', 'end')}`).join('');
      L.svg('0 0 640 340', `${bg(640, 340, '#f1f9ec')}<rect x="20" y="40" width="340" height="280" rx="16" fill="#fff"/>${tg ? `<g transform="translate(190,180)">${tg[3]()}${fx}</g>${T(190, 70, tg[1], 14)}` : T(190, 180, 'Hoàn thành! 🎉', 26)}
        <rect x="380" y="40" width="240" height="280" rx="16" fill="#fffdf2" stroke="#e8dcc0" stroke-width="3"/>${T(500, 72, '📒 Nhật kí thực địa', 16)}${book}`);
    }
    draw();
    const r = L.row();
    Object.entries(TL).forEach(([k, t]) => {
      const b = h(`<button class="btn small light">${t}</button>`);
      b.onclick = async () => {
        const tg = TG[i]; if (!tg || flash) return;
        if (k !== tg[2]) { beep('bad'); L.say({ nhom: 'Ống nhòm dùng để nhìn vật **ở xa**.', lup: 'Kính lúp dùng để nhìn vật **nhỏ, ở gần**.', vot: 'Vợt dùng để **bắt côn trùng** đang bay.', lo: 'Lọ dùng để **đựng mẫu vật** mang về.', cam: 'Máy ảnh để **chụp lại** những gì không được mang về.', so: 'Sổ để **ghi chép** tên, nơi sống của sinh vật.' }[k] + ' Chọn dụng cụ khác nhé!'); return; }
        beep('ok'); flash = k; draw();
        L.say({ nhom: 'Ống nhòm giúp nhìn rõ chim **ở xa** mà không làm chim sợ.', lup: 'Kính lúp phóng to: thấy rõ **râu, chân** của kiến!', vot: 'Bắt bướm bằng vợt để quan sát, xong **thả bướm đi** nhé!', lo: 'Cho mẫu lá vào lọ, dán **nhãn** ghi tên, nơi lấy mẫu.', cam: 'Chụp ảnh thay vì hái hoa: **bảo vệ thiên nhiên**!', so: 'Ghi lại: **Ốc sên**, sống ở **nơi ẩm ướt**, bò bằng chân bụng.' }[k]);
        await sleep(1800); done.push([tg[0] === 'bird' ? 'Chim chào mào' : tg[0] === 'ant' ? 'Kiến' : tg[0] === 'bfly' ? 'Bướm' : tg[0] === 'leaf' ? 'Mẫu lá' : tg[0] === 'flower' ? 'Hoa' : 'Ốc sên', k]); i++; flash = ''; draw();
        if (i === TG.length) L.ok('tools', 'Em đã dùng đúng **6 dụng cụ** đi thực địa. Nhật kí đã đầy đủ!');
        else L.say('Tiếp theo: **' + TG[i][1] + '**. Dùng dụng cụ nào?');
      };
      r.appendChild(b);
    });
    L.say('Đi tham quan thiên nhiên! Với mỗi tình huống, chọn **dụng cụ** phù hợp: **' + TG[0][1] + '**.');
  };
})();
