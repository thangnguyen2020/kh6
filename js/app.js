/* Học KHTN 6 cùng Bông – lõi ứng dụng: lưu trữ, giọng đọc, âm thanh, các màn hình chính */
(function () {
  'use strict';
  const KEY = 'bongKHTN6_v1';
  const COLORS = ['#eaa5c4', '#f4b6a8', '#f8d27e', '#acd6a7', '#9ccaf9', '#c6b6f7'];

  /* ---------- Tiện ích ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  function h(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function today(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function addDays(s, n) { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return today(d); }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }
  /* Định dạng nội dung: {name}, [[số]] và **từ khoá** */
  function fmt(t) {
    const p = App.profile();
    return esc(t).replace(/\{name\}/g, p ? esc(p.name) : 'bạn')
      .replace(/\[\[(.+?)\]\]/g, '<span class="num">$1</span>')
      .replace(/\*\*(.+?)\*\*/g, '<span class="key">$1</span>');
  }
  function plain(t) {
    const p = App.profile();
    return String(t).replace(/\{name\}/g, p ? p.name : 'bạn').replace(/\[\[|\]\]|\*\*/g, '')
      .replace(/→/g, ', rồi ').replace(/(\d)\s*–\s*(\d)/g, '$1 đến $2').replace(/°C/g, ' độ C')
      .replace(/(\d)\/(\d)/g, (m, a, b) => a + ' phần ' + b).replace(/(\d)\.(\d)/g, '$1 chấm $2')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '');
  }

  /* ---------- Lưu trữ (theo từng máy) ---------- */
  let DB;
  function load() {
    try { DB = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { DB = null; }
    if (!DB) DB = { profiles: [], current: null, settings: { voice: true, autoRead: true, rate: 1, sound: true }, parentPin: null };
    DB.settings = Object.assign({ voice: true, autoRead: true, rate: 1, sound: true }, DB.settings);
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { toast('Bộ nhớ máy đầy, chưa lưu được!'); } }
  function newProfile(name, color) {
    return { id: 'p' + Date.now(), name, color, created: today(), stars: 0, lessons: {}, mistakes: {}, cards: {}, badges: {},
      streak: { count: 0, last: null, best: 0 }, days: {}, drawings: [], log: [], reviewCount: 0 };
  }
  function lessonState(p, id) {
    p.lessons[id] = p.lessons[id] || { stages: {}, timeSec: 0, quiz: [], started: today(), visits: 0 };
    return p.lessons[id];
  }

  /* ---------- Giọng đọc tiếng Việt của máy ---------- */
  const Voice = {
    v: null, ready: false,
    pick() {
      if (!('speechSynthesis' in window)) return;
      const all = speechSynthesis.getVoices();
      const vi = all.filter(v => /^vi/i.test(v.lang));
      this.v = vi.find(v => /linh|an|hoài|nam|premium|enhanced/i.test(v.name)) || vi[0] || null;
      this.ready = true;
    },
    has() { return !!this.v; },
    speak(text, onend) {
      if (!DB.settings.voice || !('speechSynthesis' in window)) { onend && onend(); return; }
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(plain(text));
        u.lang = 'vi-VN'; if (this.v) u.voice = this.v; u.rate = DB.settings.rate || 1; u.pitch = 1.1;
        const b = $$('.bong-talk'); b.forEach(x => x.classList.add('talking'));
        u.onend = u.onerror = () => { b.forEach(x => x.classList.remove('talking')); onend && onend(); };
        speechSynthesis.speak(u);
      } catch (e) { onend && onend(); }
    },
    stop() { try { speechSynthesis.cancel(); } catch (e) { } $$('.bong-talk').forEach(x => x.classList.remove('talking')); }
  };
  if ('speechSynthesis' in window) { Voice.pick(); speechSynthesis.onvoiceschanged = () => Voice.pick(); }

  /* ---------- Âm thanh vui (tự tạo, không cần mạng) ---------- */
  let AC;
  function beep(kind) {
    if (!DB.settings.sound) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const seq = { ok: [660, 880], bad: [300, 220], star: [523, 659, 784, 1047], tap: [520], flip: [440, 560] }[kind] || [500];
      seq.forEach((f, i) => {
        const o = AC.createOscillator(), g = AC.createGain(); const t = AC.currentTime + i * 0.1;
        o.type = kind === 'bad' ? 'triangle' : 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 0.2);
      });
    } catch (e) { }
  }

  function toast(msg) { const t = h(`<div class="toast">${msg}</div>`); document.body.appendChild(t); setTimeout(() => t.remove(), 2400); }
  function confetti(n) {
    const set = ['⭐', '✨', '🌟', '💖', '🎉'];
    for (let i = 0; i < (n || 26); i++) {
      const c = h(`<div class="confetti">${set[i % set.length]}</div>`);
      c.style.left = Math.random() * 100 + 'vw'; c.style.animationDuration = (1.6 + Math.random() * 1.6) + 's'; c.style.animationDelay = Math.random() * .5 + 's';
      document.body.appendChild(c); setTimeout(() => c.remove(), 4000);
    }
  }
  function modal(html, buttons) {
    const o = h(`<div class="overlay"><div class="modal">${html}<div class="row" style="justify-content:center;margin-top:18px"></div></div></div>`);
    const row = $('.row', o);
    (buttons || [{ t: 'Tiếp tục', c: 'pink' }]).forEach(b => {
      const x = h(`<button class="btn ${b.c || ''}">${b.t}</button>`);
      x.onclick = () => { o.remove(); b.fn && b.fn(); }; row.appendChild(x);
    });
    document.body.appendChild(o); return o;
  }
  function bongImg(cls) { return `<img src="img/bong.png" alt="Bông" class="bong bong-talk ${cls || ''}">`; }

  /* Nút loa bật/tắt giọng đọc của Bông (dùng chung cho mọi chặng, lưu theo máy) */
  function voiceBtn(extra) {
    const on = () => DB.settings.voice !== false;
    const paint = b => { b.textContent = on() ? '🔊' : '🔇'; b.classList.toggle('off', !on()); b.title = on() ? 'Đang bật giọng Bông. Chạm để tắt' : 'Đang tắt giọng Bông. Chạm để bật'; b.setAttribute('aria-pressed', on() ? 'true' : 'false'); };
    const b = h(`<button class="iconbtn voice-tg ${extra || ''}" aria-label="Bật hoặc tắt giọng đọc của Bông"></button>`);
    paint(b);
    b.onclick = () => {
      DB.settings.voice = !on(); save(); $$('.voice-tg').forEach(paint);
      if (!on()) { Voice.stop(); toast('🔇 Đã tắt giọng Bông'); }
      else {
        toast('🔊 Bông sẽ đọc to nhé!');
        const scr = b.closest('.screen') || document; const bub = $('#body .bubble .txt', scr) || $('#body .bubble', scr) || $('.bubble .txt', scr) || $('.bubble', scr);
        if (bub) Voice.speak(bub.textContent);
      }
    };
    return b;
  }

  /* ---------- Huy hiệu ---------- */
  const BADGES = [
    { id: 'first', icon: '🚀', name: 'Phi hành gia nhí', desc: 'Hoàn thành chặng học đầu tiên' },
    { id: 'streak3', icon: '🔥', name: 'Chuỗi [[3]] ngày', desc: 'Học [[3]] ngày liên tiếp' },
    { id: 'streak7', icon: '🌈', name: 'Chuỗi [[7]] ngày', desc: 'Học [[7]] ngày liên tiếp' },
    { id: 'artist', icon: '🎨', name: 'Hoạ sĩ Bông', desc: 'Lưu bức tranh đầu tiên' },
    { id: 'numbers', icon: '🔢', name: 'Siêu trí nhớ số', desc: 'Đúng hết các câu đố số' },
    { id: 'green', icon: '♻️', name: 'Chiến binh xanh', desc: 'Phân loại rác đúng hết, không sai lần nào' },
    { id: 'electric', icon: '💡', name: 'Thợ điện nhí', desc: 'Đoán đúng hết thí nghiệm dẫn điện' },
    { id: 'memory', icon: '🧠', name: 'Trí nhớ siêu đỉnh', desc: 'Ôn tập [[30]] lượt thẻ ghi nhớ' },
    { id: 'stars20', icon: '⭐', name: 'Ngôi sao sáng', desc: 'Thu thập [[20]] ngôi sao' }
  ];
  function allBadges() {
    const extra = Object.values(window.LESSONS).map(l => l.badge).filter(Boolean);
    return BADGES.concat(extra);
  }

  /* ---------- API chung cho các hoạt động ---------- */
  const App = {
    $, $$, h, esc, fmt, plain, shuffle, today, beep, toast, confetti, modal, bongImg, Voice, voiceBtn,
    get db() { return DB; },
    profile() { return DB && DB.profiles.find(p => p.id === DB.current) || null; },
    save,
    markDay() {
      const p = App.profile(); if (!p) return; const t = today();
      p.days[t] = (p.days[t] || 0) + 1;
      if (p.streak.last !== t) {
        p.streak.count = p.streak.last === addDays(t, -1) ? p.streak.count + 1 : 1;
        p.streak.last = t; p.streak.best = Math.max(p.streak.best || 0, p.streak.count);
        if (p.streak.count >= 3) App.award('streak3'); if (p.streak.count >= 7) App.award('streak7');
      }
      save();
    },
    addStars(n) { const p = App.profile(); p.stars += n; if (p.stars >= 20) App.award('stars20'); save(); App.refreshTop(); },
    award(id) {
      const p = App.profile(); if (!p || p.badges[id]) return false;
      const b = allBadges().find(x => x.id === id); if (!b) return false;
      p.badges[id] = today(); save();
      setTimeout(() => { beep('star'); confetti(30); modal(`<div style="font-size:90px">${b.icon}</div><h2>Huy hiệu mới!</h2><h3>${fmt(b.name)}</h3><p>${fmt(b.desc)}</p>`); }, 600);
      return true;
    },
    mistake(id, text, wrong, lesson) {
      const p = App.profile(); if (!p) return;
      const m = p.mistakes[id] = p.mistakes[id] || { text: plain(text), count: 0, wrong: [], lesson };
      m.count++; m.last = today(); if (wrong && m.wrong.indexOf(plain(wrong)) < 0) m.wrong.push(plain(wrong));
      save();
    },
    right(id) { const p = App.profile(); if (p && p.mistakes[id]) { p.mistakes[id].fixed = (p.mistakes[id].fixed || 0) + 1; save(); } },
    log(msg) { const p = App.profile(); p.log.unshift({ d: new Date().toISOString(), m: msg }); p.log = p.log.slice(0, 200); save(); },
    lessonState: id => lessonState(App.profile(), id),
    refreshTop() { const s = $('#topStars'); if (s) s.textContent = App.profile().stars; const k = $('#topStreak'); if (k) k.textContent = App.profile().streak.count; },
    go(screen, arg) { Voice.stop(); render(screen, arg); window.scrollTo(0, 0); }
  };
  window.App = App;

  /* ---------- Thẻ ghi nhớ: hộp Leitner (ôn ngắt quãng) ---------- */
  const GAPS = [0, 1, 3, 7, 14, 30];
  App.cards = {
    ensure(lessonId, cards) {
      const p = App.profile();
      cards.forEach(c => { if (!p.cards[c.id]) p.cards[c.id] = { lesson: lessonId, box: 0, due: today(), seen: 0, miss: 0 }; });
      save();
    },
    grade(id, ok) {
      const p = App.profile(); const c = p.cards[id]; c.seen++; p.reviewCount = (p.reviewCount || 0) + 1;
      if (ok) { c.box = Math.min(c.box + 1, GAPS.length - 1); } else { c.box = 0; c.miss++; }
      c.due = addDays(today(), ok ? GAPS[c.box] : 1); c.last = today();
      if (p.reviewCount >= 30) App.award('memory');
      save();
    },
    due() {
      const p = App.profile(); const t = today(); const out = [];
      Object.keys(p.cards).forEach(id => {
        const c = p.cards[id]; const L = window.LESSONS[c.lesson]; if (!L) return;
        if (c.due <= t && c.seen > 0) {
          const st = L.stages.find(s => s.key === 'review'); const card = st && st.steps[0].cards.find(x => x.id === id);
          if (card) out.push(Object.assign({ lesson: c.lesson }, card));
        }
      });
      return out;
    }
  };

  /* ---------- Thanh trên ---------- */
  function topbar(title, back) {
    const p = App.profile();
    const bar = h(`<div class="topbar">
      ${back ? '<button class="iconbtn" id="backBtn" aria-label="Quay lại">⬅️</button>' : ''}
      <img src="img/bong.png" class="bong tiny" alt="">
      <div class="name">${title}</div><div class="spacer"></div>
      <span class="pill">⭐ <span id="topStars">${p ? p.stars : 0}</span></span>
      <span class="pill">🔥 <span id="topStreak">${p ? p.streak.count : 0}</span></span>
      <button class="iconbtn" id="setBtn" aria-label="Cài đặt">⚙️</button></div>`);
    if (back) $('#backBtn', bar).onclick = () => App.go(back);
    $('#setBtn', bar).onclick = () => App.go('settings');
    return bar;
  }

  /* ---------- Các màn hình ---------- */
  const screens = {};
  App.screens = screens; App.topbar = topbar;

  screens.welcome = function (root) {
    const s = h(`<div class="screen center">
      ${bongImg('big bob')}
      <h1>Chào bạn nhỏ! Tớ là Bông.</h1>
      <p class="muted" style="max-width:640px">Tớ là một mầm cây tròn xoe đến từ vũ trụ, rất thích đi du hành. Mỗi bài học là một chuyến bay. Làm xong mỗi chặng, bạn nhận được sao ⭐.</p>
      <h3 style="margin-top:10px">Ai đang học hôm nay?</h3>
      <div class="profiles" id="plist"></div>
      <div class="row" style="margin-top:22px;justify-content:center">
        <button class="btn pink" id="addBtn">➕ Thêm bạn mới</button>
        <button class="btn light small" id="parentBtn">👪 Dành cho bố mẹ</button>
      </div></div>`);
    const list = $('#plist', s);
    DB.profiles.forEach(p => {
      const b = h(`<button class="profile"><div class="ring" style="border-color:${p.color}">${bongImg('')}</div><div style="font-weight:900;font-size:24px">${esc(p.name)}</div><div class="muted" style="font-size:16px">⭐ ${p.stars} · 🔥 ${p.streak.count} ngày</div></button>`);
      b.onclick = () => { DB.current = p.id; save(); beep('tap'); Voice.speak('Chào ' + p.name + '! Mình cùng bay nhé!'); App.go('map'); };
      list.appendChild(b);
    });
    if (!DB.profiles.length) list.style.display = 'none';
    $('#addBtn', s).onclick = () => App.go('newProfile');
    $('#parentBtn', s).onclick = () => App.go('parentGate');
    root.appendChild(s);
    if (!DB.profiles.length) setTimeout(() => App.go('newProfile'), 0);
  };

  screens.newProfile = function (root) {
    let color = COLORS[DB.profiles.length % COLORS.length];
    const s = h(`<div class="screen center">
      ${bongImg('big bob')}
      <h1>Bạn tên là gì?</h1>
      <p class="muted">Nhập tên để Bông gọi bạn nhé. Mỗi bạn có tiến độ riêng trên máy này.</p>
      <input class="text" id="nm" maxlength="20" placeholder="Tên của bạn" autocomplete="off">
      <h3 style="margin-top:18px">Chọn màu vòng tròn của bạn</h3>
      <div class="colors" id="cl"></div>
      <div class="row" style="margin-top:24px;justify-content:center">
        ${DB.profiles.length ? '<button class="btn light" id="cancel">Quay lại</button>' : ''}
        <button class="btn green" id="ok">🚀 Bắt đầu bay!</button></div></div>`);
    const cl = $('#cl', s);
    COLORS.forEach(c => { const b = h(`<button class="color ${c === color ? 'on' : ''}" style="background:${c}" aria-label="màu"></button>`); b.onclick = () => { color = c; $$('.color', cl).forEach(x => x.classList.remove('on')); b.classList.add('on'); }; cl.appendChild(b); });
    $('#ok', s).onclick = () => {
      const n = $('#nm', s).value.trim();
      if (!n) { $('#nm', s).focus(); Voice.speak('Bạn nhập tên vào ô nhé!'); return; }
      const p = newProfile(n, color); DB.profiles.push(p); DB.current = p.id; save();
      beep('star'); Voice.speak('Chào ' + n + '! Tớ là Bông. Mình cùng bay nhé!'); App.go('map');
    };
    const c = $('#cancel', s); if (c) c.onclick = () => App.go('welcome');
    root.appendChild(s);
    setTimeout(() => $('#nm', s).focus(), 300);
  };

  screens.map = function (root) {
    const p = App.profile(); if (!p) return App.go('welcome');
    root.appendChild(topbar('Bản đồ hành trình'));
    const due = App.cards.due();
    const s = h(`<div class="screen">
      <div class="say">${bongImg('small bob')}<div class="bubble">Chào <b>${esc(p.name)}</b>! Chọn một hành tinh để bay tới nhé. Mỗi bài khoảng <span class="num">20</span> phút, có <span class="num">5</span> chặng chính, thêm chặng thưởng khi còn thời gian.<button class="speak" id="spk">🔊</button></div></div>
      <div class="row" style="margin-bottom:14px">
        ${due.length ? `<button class="btn pink" id="revBtn">🧠 Ôn thẻ hôm nay (${due.length})</button>` : ''}
        <button class="btn light small" id="badgeBtn">🏅 Huy hiệu (${Object.keys(p.badges).length})</button>
        <button class="btn light small" id="galBtn">🖼️ Tranh của tớ</button>
        <button class="btn small" id="examBtn">📝 Ôn tập học kì I</button>
        <div class="spacer"></div>
        <button class="btn light small" id="swBtn">👥 Đổi bạn</button></div>
      <div class="mapwrap" id="map"></div></div>`);
    root.appendChild(s);
    $('#spk', s).onclick = () => Voice.speak($('.bubble', s).textContent);
    if ($('#revBtn', s)) $('#revBtn', s).onclick = () => App.go('review');
    $('#badgeBtn', s).onclick = () => App.go('badges');
    $('#galBtn', s).onclick = () => App.go('gallery');
    $('#examBtn', s).onclick = () => App.go('examHome');
    $('#swBtn', s).onclick = () => App.go('welcome');
    drawMap($('#map', s), p);
  };

  function drawMap(box, p) {
    const stops = []; window.CATALOG.forEach(ch => ch.lessons.forEach(l => stops.push(Object.assign({ chapter: ch.chapter }, l))));
    const W = box.clientWidth || 900; const cols = W < 640 ? 2 : W < 900 ? 3 : 4;
    const rows = Math.ceil(stops.length / cols); const rowH = 200; const H = rows * rowH + 40;
    box.style.height = H + 'px';
    for (let i = 0; i < 60; i++) { const st = h('<i class="star-bg"></i>'); st.style.left = Math.random() * 100 + '%'; st.style.top = Math.random() * 100 + '%'; st.style.animationDelay = Math.random() * 3 + 's'; box.appendChild(st); }
    const pts = stops.map((l, i) => {
      const r = Math.floor(i / cols); let c = i % cols; if (r % 2) c = cols - 1 - c;
      return { x: (c + .5) / cols * W, y: 110 + r * rowH, l };
    });
    let d = ''; pts.forEach((q, i) => { if (!i) d = `M${q.x},${q.y}`; else { const pr = pts[i - 1]; d += pr.y === q.y ? ` L${q.x},${q.y}` : ` C${pr.x + (pr.x > W / 2 ? 120 : -120)},${pr.y} ${q.x + (q.x > W / 2 ? 120 : -120)},${q.y} ${q.x},${q.y}`; } });
    box.insertAdjacentHTML('beforeend', `<svg class="path" viewBox="0 0 ${W} ${H}"><path d="${d}" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/></svg>`);
    let lastChap = null, cur = null;
    pts.forEach(q => {
      const l = q.l, st = p.lessons[l.id], L = window.LESSONS[l.id], mains = L ? L.stages.filter(s => !s.bonus) : [];
      const done = st && L ? mains.filter(s => st.stages[s.key]).length : 0, total = L ? mains.length : 5; const ready = l.ready && L;
      if (l.chapter !== lastChap) { lastChap = l.chapter; const c = h(`<div class="chap">${l.chapter}</div>`); c.style.left = q.x + 'px'; c.style.top = (q.y - 68) + 'px'; box.appendChild(c); }
      const el = h(`<button class="stop"><div class="planet ${!ready ? 'locked' : done >= total ? 'done' : ''}">${l.icon}${!ready ? '<span class="lock">🔒</span>' : ''}</div>
        <div class="lbl">Bài ${l.num}. ${l.title}</div><div class="stars">${ready ? '★'.repeat(done) + '☆'.repeat(total - done) : 'Sắp mở'}</div></button>`);
      el.style.left = q.x + 'px'; el.style.top = q.y + 'px';
      el.onclick = () => { if (ready) { beep('tap'); App.go('lessonIntro', l.id); } else { beep('bad'); Voice.speak('Hành tinh này Bông đang xây, sắp mở rồi!'); App.toast('🔒 Bài ' + l.num + ' sắp mở'); } };
      box.appendChild(el);
      if (ready && !cur && done < total) cur = q;
    });
    cur = cur || pts.find(q => q.l.ready);
    if (cur) { const b = h(`<div class="bong-on-map bob"><div class="bubble"><img src="img/bong.png" alt="Bông"></div></div>`); b.style.left = (cur.x + 58) + 'px'; b.style.top = (cur.y - 40) + 'px'; box.appendChild(b); }
  }

  screens.lessonIntro = function (root, id) {
    const L = window.LESSONS[id]; const st = App.lessonState(id);
    if (L.v2) return lessonHome(root, L, st, id);
    root.appendChild(topbar('Bài ' + L.num, 'map'));
    const total = L.stages.reduce((a, s) => a + s.minutes, 0);
    const s = h(`<div class="screen">
      <div class="say">${bongImg('small bob')}<div class="bubble">Chuyến bay <b>Bài ${L.num}: ${esc(L.title)}</b> có <span class="num">${L.stages.length}</span> chặng, khoảng <span class="num">${total}</span> phút. Sẵn sàng chưa?<button class="speak" id="spk">🔊</button></div></div>
      <div class="card"><h3>🎯 Mục tiêu bài học</h3><ul>${L.goals.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>
      <div class="tiles" id="stg"></div>
      <div class="center"><button class="btn green" id="go">🚀 Bay thôi!</button></div>
      <p class="muted" style="font-size:14px;margin-top:20px">Nguồn: ${esc(L.source)}</p></div>`);
    L.stages.forEach((sg, i) => {
      const d = st.stages[sg.key];
      const t = h(`<button class="tile"><div style="font-size:42px">${sg.icon}</div><b>Chặng ${i + 1}</b><div>${sg.name}</div><div class="sub">⏱️ ${sg.minutes} phút ${d ? '· ⭐ xong' : ''}</div></button>`);
      t.onclick = () => App.go('lesson', { id, stage: i });
      $('#stg', s).appendChild(t);
    });
    const next = L.stages.findIndex(sg => !st.stages[sg.key]);
    $('#go', s).textContent = next < 0 ? '🔁 Học lại từ đầu' : next > 0 ? '🚀 Bay tiếp chặng ' + (next + 1) : '🚀 Bay thôi!';
    $('#go', s).onclick = () => App.go('lesson', { id, stage: next < 0 ? 0 : next });
    $('#spk', s).onclick = () => Voice.speak($('.bubble', s).textContent);
    root.appendChild(s);
    if (DB.settings.autoRead) setTimeout(() => Voice.speak($('.bubble', s).textContent), 300);
  };

  /* Trang bài kiểu mới: thẻ chặng chính + chặng thưởng, mỗi chặng 3 sao */
  function lessonHome(root, L, st, id) {
    const main = L.stages.filter(s => !s.bonus), bonus = L.stages.filter(s => s.bonus);
    const got = L.stages.reduce((a, s) => a + (st.stages[s.key] ? (st.stages[s.key].stars || 1) : 0), 0);
    const mins = Math.round((st.timeSec || 0) / 60), mainMin = main.reduce((a, s) => a + s.minutes, 0);
    const bar = h(`<div class="topbar lhead"><button class="iconbtn" id="backBtn" aria-label="Quay lại">⬅️</button>
      <div class="name">Bài ${L.num} · ${esc(L.title)}</div><div class="spacer"></div>
      <span class="pill">⏱ ${mins} phút</span><span class="pill">★ ${got}/${L.stages.length * 3}</span>
      <button class="iconbtn" id="setBtn" aria-label="Cài đặt">⚙️</button></div>`);
    $('#backBtn', bar).onclick = () => App.go('map'); $('#setBtn', bar).onclick = () => App.go('settings');
    bar.insertBefore(voiceBtn(), $('#setBtn', bar));
    root.appendChild(bar);
    const nextMain = main.find(s => !st.stages[s.key]);
    const sayTxt = nextMain ? (got ? 'Mình học tiếp nhé! Chặng tiếp theo là ' + nextMain.name + '.' : 'Chào {name}! Bài này có ' + main.length + ' chặng chính, khoảng ' + mainMin + ' phút. Học xong chặng chính rồi chơi chặng thưởng nhé!')
      : 'Xong hết chặng chính rồi! Chơi chặng thưởng, hoặc làm lại chặng nào chưa đủ 3 sao nhé.';
    const s = h(`<div class="screen lhome">
      <div class="say">${bongImg('small bob')}<div class="bubble">${fmt(sayTxt)}<button class="speak" id="spk">🔊</button></div></div>
      <div class="sgrid" id="mainG"></div>
      ${bonus.length ? `<div class="bonus-h"><h2>🎁 Chặng thưởng</h2><span class="muted">Chơi khi còn thời gian, hoặc để ôn vào hôm sau</span></div><div class="sgrid" id="bonusG"></div>` : ''}
      <details class="card goals"><summary>🎯 Mục tiêu bài học (theo SGK)</summary><ul>${L.goals.map(g => `<li>${esc(g)}</li>`).join('')}</ul></details>
      <p class="muted" style="font-size:14px;margin-top:16px">Nguồn: ${esc(L.source)}</p></div>`);
    L.stages.forEach((sg, i) => {
      const d = st.stages[sg.key], n = d ? (d.stars || 1) : 0;
      const c = h(`<button class="scard ${sg.bonus ? 'bonus' : ''} ${d ? 'done' : ''} ${sg === nextMain ? 'next' : ''}">
        <div class="semo">${sg.icon}</div><div class="smeta">Chặng ${i + 1} · khoảng ${sg.minutes} phút</div>
        <div class="sname">${esc(sg.name)}</div><div class="ssub">${esc(sg.sub || '')}</div>
        <div class="sstars">${[1, 2, 3].map(k => `<span class="${k <= n ? 'on' : ''}">★</span>`).join('')}</div>${sg === nextMain ? '<div class="snext">Học tiếp ➜</div>' : ''}</button>`);
      c.onclick = () => { beep('tap'); App.go('lesson', { id, stage: i }); };
      $(sg.bonus ? '#bonusG' : '#mainG', s).appendChild(c);
    });
    $('#spk', s).onclick = () => Voice.speak($('.bubble', s).textContent);
    root.appendChild(s);
    if (DB.settings.autoRead) setTimeout(() => Voice.speak($('.bubble', s).textContent), 300);
  }

  screens.lesson = function (root, arg) { window.Player.open(root, arg.id, arg.stage || 0, topbar); };

  screens.review = function (root) {
    root.appendChild(topbar('Ôn thẻ hôm nay', 'map'));
    const s = h('<div class="screen"></div>'); root.appendChild(s);
    const due = shuffle(App.cards.due()).slice(0, 15);
    if (!due.length) { s.appendChild(h(`<div class="center">${bongImg('big bob')}<h2>Hôm nay ôn xong rồi!</h2><button class="btn" onclick="App.go('map')">Về bản đồ</button></div>`)); return; }
    window.Activities.flashcards(s, { title: 'Ôn tập ngắt quãng', intro: 'Những thẻ này đến hạn ôn hôm nay. Ôn đều đặn sẽ nhớ rất lâu!', cards: due }, {
      lessonId: null, done: () => { App.markDay(); App.addStars(1); beep('star'); confetti(); modal(`${bongImg('big')}<h2>Ôn xong rồi!</h2><div class="stars"><span>⭐</span></div><p>Bạn được thêm <span class="num">1</span> sao.</p>`, [{ t: 'Về bản đồ', c: 'pink', fn: () => App.go('map') }]); }
    });
  };

  screens.badges = function (root) {
    const p = App.profile();
    root.appendChild(topbar('Huy hiệu', 'map'));
    const s = h(`<div class="screen"><div class="badges"></div></div>`);
    allBadges().forEach(b => $('.badges', s).appendChild(h(`<div class="badge ${p.badges[b.id] ? '' : 'off'}"><div class="ic">${b.icon}</div><div class="nm">${fmt(b.name)}</div><div class="ds">${fmt(b.desc)}</div>${p.badges[b.id] ? `<div class="ds">✅ ${p.badges[b.id]}</div>` : ''}</div>`)));
    root.appendChild(s);
  };

  screens.gallery = function (root) {
    const p = App.profile();
    root.appendChild(topbar('Tranh của tớ', 'map'));
    const s = h(`<div class="screen">${p.drawings.length ? '<div class="gallery"></div>' : '<div class="center">' + bongImg('big') + '<h3>Chưa có tranh nào. Vào chặng Vẽ cùng Bông nhé!</h3></div>'}</div>`);
    p.drawings.slice().reverse().forEach(d => $('.gallery', s).appendChild(h(`<div><img src="${d.img}" alt=""><div class="muted" style="font-size:14px">${esc(d.name)} · ${d.date}</div></div>`)));
    root.appendChild(s);
  };

  screens.settings = function (root) {
    root.appendChild(topbar('Cài đặt', App.profile() ? 'map' : 'welcome'));
    const st = DB.settings;
    const s = h(`<div class="screen"><div class="card">
      <h3>🔊 Giọng đọc</h3>
      <label class="row"><input type="checkbox" id="v" ${st.voice ? 'checked' : ''} style="width:28px;height:28px"> Bông đọc to</label>
      <label class="row" style="margin-top:8px"><input type="checkbox" id="a" ${st.autoRead ? 'checked' : ''} style="width:28px;height:28px"> Tự đọc khi mở bài</label>
      <div class="row" style="margin-top:8px">Tốc độ đọc: <input type="range" id="r" min="0.6" max="1.3" step="0.1" value="${st.rate}" style="width:220px"> <span id="rv">${st.rate}</span></div>
      <p class="muted" id="vinfo"></p>
      <button class="btn light small" id="test">Nghe thử</button>
      <h3 style="margin-top:20px">🎵 Âm thanh</h3>
      <label class="row"><input type="checkbox" id="snd" ${st.sound ? 'checked' : ''} style="width:28px;height:28px"> Tiếng hiệu ứng vui</label>
      </div>
      <div class="row" style="margin-top:16px"><button class="btn light" id="sw">👥 Đổi bạn</button><button class="btn light" id="par">👪 Trang bố mẹ</button></div></div>`);
    const info = () => { Voice.pick(); $('#vinfo', s).innerHTML = Voice.has() ? 'Đang dùng giọng: <b>' + esc(Voice.v.name) + '</b>' : '⚠️ Máy chưa có giọng tiếng Việt. Trên iPad: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt → tải giọng “Linh”.'; };
    info(); setTimeout(info, 800);
    $('#v', s).onchange = e => { st.voice = e.target.checked; save(); };
    $('#a', s).onchange = e => { st.autoRead = e.target.checked; save(); };
    $('#snd', s).onchange = e => { st.sound = e.target.checked; save(); };
    $('#r', s).oninput = e => { st.rate = +e.target.value; $('#rv', s).textContent = st.rate; save(); };
    $('#test', s).onclick = () => Voice.speak('Chào bạn! Tớ là Bông. Nước nóng khoảng 90 °C.');
    $('#sw', s).onclick = () => App.go('welcome');
    $('#par', s).onclick = () => App.go('parentGate');
    root.appendChild(s);
  };

  /* ---------- Trang bố mẹ ---------- */
  screens.parentGate = function (root) {
    const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
    const s = h(`<div class="screen center"><h1>👪 Dành cho bố mẹ</h1><p>Để vào, bố mẹ hãy trả lời: <b style="font-size:30px">${a} × ${b} + ${a + b} = ?</b></p>
      <input class="text" id="ans" inputmode="numeric" style="max-width:220px"><div class="row" style="margin-top:16px"><button class="btn light" id="bk">Quay lại</button><button class="btn" id="ok">Vào</button></div></div>`);
    $('#ok', s).onclick = () => { if (+$('#ans', s).value === a * b + a + b) App.go('parent'); else { beep('bad'); $('#ans', s).value = ''; } };
    $('#bk', s).onclick = () => App.go(App.profile() ? 'map' : 'welcome');
    root.appendChild(s);
  };

  screens.parent = function (root, pid) {
    const s = h(`<div class="screen parent"><div class="row"><h1>👪 Theo dõi tiến độ</h1><div class="spacer"></div><button class="btn light small" id="bk">Thoát</button></div><div id="pp"></div></div>`);
    root.appendChild(s);
    $('#bk', s).onclick = () => App.go(App.profile() ? 'map' : 'welcome');
    if (!DB.profiles.length) { $('#pp', s).innerHTML = '<p>Chưa có bạn nào học trên máy này.</p>'; return; }
    const p = DB.profiles.find(x => x.id === pid) || App.profile() || DB.profiles[0];
    const pp = $('#pp', s);
    const tabs = h('<div class="row" style="margin-bottom:12px"></div>');
    DB.profiles.forEach(x => { const b = h(`<button class="btn small ${x.id === p.id ? '' : 'light'}">${esc(x.name)}</button>`); b.onclick = () => App.go('parent', x.id); tabs.appendChild(b); });
    pp.appendChild(tabs);
    const totalSec = Object.values(p.lessons).reduce((a, l) => a + (l.timeSec || 0), 0);
    const days = Object.keys(p.days).length;
    const cardsArr = Object.values(p.cards); const mastered = cardsArr.filter(c => c.box >= 3).length;
    pp.appendChild(h(`<div class="tiles">
      <div class="tile"><div class="big">⭐ ${p.stars}</div><div class="sub">Tổng số sao</div></div>
      <div class="tile"><div class="big">🔥 ${p.streak.count}</div><div class="sub">Chuỗi ngày hiện tại (dài nhất ${p.streak.best || 0})</div></div>
      <div class="tile"><div class="big">${days}</div><div class="sub">Số ngày đã học</div></div>
      <div class="tile"><div class="big">${Math.round(totalSec / 60)}′</div><div class="sub">Tổng thời gian học (phút)</div></div>
      <div class="tile"><div class="big">${mastered}/${cardsArr.length}</div><div class="sub">Thẻ ghi nhớ đã thuộc (hộp ≥ 3)</div></div>
      <div class="tile"><div class="big">🏅 ${Object.keys(p.badges).length}</div><div class="sub">Huy hiệu</div></div></div>`));

    // Bài học
    const sec1 = h(`<div class="card sec"><h3>📚 Tiến độ từng bài</h3><table><thead><tr><th>Bài</th><th>Chặng đã xong</th><th>Điểm đố vui (lần gần nhất / cao nhất)</th><th>Thời gian</th><th>Lần cuối</th></tr></thead><tbody></tbody></table></div>`);
    window.CATALOG.forEach(ch => ch.lessons.forEach(l => {
      const L = window.LESSONS[l.id], st = p.lessons[l.id];
      if (!L) { $('tbody', sec1).appendChild(h(`<tr><td>Bài ${l.num}. ${esc(l.title)}</td><td colspan="4" class="muted">Chưa mở</td></tr>`)); return; }
      const dots = L.stages.map(sg => `<i class="${st && st.stages[sg.key] ? 'on' : ''}" title="${sg.name}"></i>`).join('');
      const q = st && st.quiz.length ? st.quiz : null;
      const last = q ? q[q.length - 1] : null, best = q ? q.reduce((a, x) => Math.max(a, x.pct), 0) : null;
      $('tbody', sec1).appendChild(h(`<tr><td><b>Bài ${l.num}. ${esc(l.title)}</b></td><td><div class="dots">${dots}</div><span class="muted" style="font-size:14px">${st ? Object.keys(st.stages).length : 0}/${L.stages.length}</span></td>
        <td>${q ? `<div class="bar"><div style="width:${last.pct}%"></div></div>${last.pct}% / ${best}% · ${q.length} lần` : '—'}</td><td>${st ? Math.round(st.timeSec / 60) + ' phút' : '—'}</td><td>${st && st.lastAt ? st.lastAt : '—'}</td></tr>`));
    }));
    pp.appendChild(sec1);

    // Ôn tập học kì
    const ex = (p.exams || []).slice().reverse();
    const secE = h(`<div class="card sec"><h3>📝 Bài kiểm tra ôn tập học kì I</h3>${ex.length ? `<table><thead><tr><th>Ngày</th><th>Đề</th><th>Điểm</th><th>Thời gian</th><th>Mất điểm nhiều nhất ở</th></tr></thead><tbody>${ex.slice(0, 12).map(x => { const tp = Object.entries(x.lost || {}).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([t]) => window.EXAM_HK1 ? window.EXAM_HK1.TOPICS[t].name : t).join(', '); return `<tr><td>${x.d}</td><td>${x.kind === 'dc' ? 'Theo đề cương' : 'Ngoài đề cương'}</td><td><b>${String(x.score).replace('.', ',')}</b> / 10</td><td>${Math.ceil(x.sec / 60)} phút</td><td style="font-size:15px">${esc(tp || '—')}</td></tr>`; }).join('')}</tbody></table>` : '<p class="muted">Con chưa làm bài kiểm tra nào.</p>'}</div>`);
    pp.appendChild(secE);

    // Chỗ hay sai
    const ms = Object.entries(p.mistakes).sort((a, b) => b[1].count - a[1].count).slice(0, 15);
    const sec2 = h(`<div class="card sec"><h3>⚠️ Chỗ con hay sai</h3>${ms.length ? '<table><thead><tr><th>Câu hỏi / nội dung</th><th>Số lần sai</th><th>Con đã chọn</th><th>Đã làm đúng lại</th></tr></thead><tbody></tbody></table>' : '<p class="muted">Chưa có lỗi nào được ghi nhận.</p>'}</div>`);
    ms.forEach(([id, m]) => $('tbody', sec2) && $('tbody', sec2).appendChild(h(`<tr><td>${esc(m.text)}</td><td><b>${m.count}</b></td><td style="font-size:15px">${esc(m.wrong.slice(0, 3).join('; '))}</td><td>${m.fixed || 0} lần</td></tr>`)));
    pp.appendChild(sec2);

    // Thẻ khó
    const hard = Object.entries(p.cards).filter(([, c]) => c.miss > 0).sort((a, b) => b[1].miss - a[1].miss).slice(0, 10);
    if (hard.length) {
      const sec = h(`<div class="card sec"><h3>🧠 Thẻ ghi nhớ con hay quên</h3><table><tbody></tbody></table></div>`);
      hard.forEach(([id, c]) => { const L = window.LESSONS[c.lesson]; const card = L && L.stages.flatMap(x => x.steps).filter(x => x.cards).flatMap(x => x.cards).find(x => x.id === id); if (card) $('tbody', sec).appendChild(h(`<tr><td>${esc(plain(card.f))}</td><td>${esc(plain(card.b))}</td><td>quên ${c.miss} lần</td><td>ôn lại: ${c.due}</td></tr>`)); });
      pp.appendChild(sec);
    }

    // Lịch học 14 ngày
    const cal = h(`<div class="card sec"><h3>📅 <span>14</span> ngày gần đây</h3><div class="row" style="gap:6px"></div></div>`);
    for (let i = 13; i >= 0; i--) { const d = addDays(today(), -i); const n = p.days[d] || 0; $('.row', cal).appendChild(h(`<div style="text-align:center;font-size:13px"><div style="width:34px;height:34px;border-radius:8px;background:${n ? (n > 5 ? '#6aaa64' : '#acd6a7') : '#eceefa'}"></div>${d.slice(8)}/${d.slice(5, 7)}</div>`)); }
    pp.appendChild(cal);

    if (p.drawings.length) { const g = h(`<div class="card sec"><h3>🎨 Tranh con vẽ</h3><div class="gallery"></div></div>`); p.drawings.slice(-8).reverse().forEach(d => $('.gallery', g).appendChild(h(`<div><img src="${d.img}"><div style="font-size:13px">${esc(d.name)} · ${d.date}</div></div>`))); pp.appendChild(g); }

    // Sao lưu
    const bk = h(`<div class="card sec"><h3>💾 Sao lưu & chuyển máy</h3><p class="muted">Tiến độ lưu riêng trên từng máy. Có thể tải tệp sao lưu để giữ lại hoặc chuyển sang máy khác.</p>
      <div class="row"><button class="btn small" id="exp">Tải tệp sao lưu</button><label class="btn small light">Nhập tệp sao lưu<input type="file" id="imp" accept=".json,application/json" hidden></label>
      <button class="btn small light" id="del" style="color:#c0392b">Xoá hồ sơ ${esc(p.name)}</button></div></div>`);
    $('#exp', bk).onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(DB, null, 1)], { type: 'application/json' })); a.download = 'tien-do-khtn6-' + today() + '.json'; a.click(); };
    $('#imp', bk).onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const d = JSON.parse(t); if (!d.profiles) throw 0; d.profiles.forEach(np => { const i = DB.profiles.findIndex(x => x.id === np.id); if (i >= 0) DB.profiles[i] = np; else DB.profiles.push(np); }); save(); toast('Đã nhập xong!'); App.go('parent'); } catch (er) { toast('Tệp không hợp lệ'); } }); };
    $('#del', bk).onclick = () => modal(`<h3>Xoá hồ sơ ${esc(p.name)}?</h3><p>Toàn bộ sao, huy hiệu, tiến độ của bạn này trên máy sẽ mất.</p>`, [{ t: 'Huỷ', c: 'light' }, { t: 'Xoá', fn: () => { DB.profiles = DB.profiles.filter(x => x.id !== p.id); if (DB.current === p.id) DB.current = null; save(); App.go('parent'); } }]);
    pp.appendChild(bk);
  };

  /* ---------- Bộ điều hướng ---------- */
  function render(name, arg) {
    const root = $('#app'); if (window.Player) window.Player.leave();
    root.innerHTML = '';
    (screens[name] || screens.welcome)(root, arg);
  }

  /* ---------- Khởi động ---------- */
  load();
  window.addEventListener('DOMContentLoaded', () => {
    App.go(App.profile() ? 'map' : 'welcome');
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
  });
  window.addEventListener('resize', (() => { let t; return () => { clearTimeout(t); t = setTimeout(() => { if ($('#map')) App.go('map'); }, 300); }; })());
})();
