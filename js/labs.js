/* Phòng thí nghiệm ảo sinh động: khung chung + các thí nghiệm của Chương I, II */
(function () {
  'use strict';
  const A = window.App, { $, $$, h, fmt, shuffle, beep, Voice } = A;
  const Act = window.Activities;
  const NS = 'http://www.w3.org/2000/svg';
  const T = (x, y, s, size, col, anchor, w) => `<text x="${x}" y="${y}" font-family="ui-rounded,system-ui,sans-serif" font-weight="${w || 800}" font-size="${size || 18}" fill="${col || '#1f2459'}" text-anchor="${anchor || 'middle'}">${s}</text>`;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  /* Toạ độ con trỏ trong hệ toạ độ của SVG */
  const pt = (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  /* Kéo một phần tử SVG: onMove(x,y) nhận toạ độ SVG */
  function drag(svg, el, onMove, onEnd) {
    if (el._drag) return; el._drag = true;
    el.style.cursor = 'grab'; el.style.touchAction = 'none';
    el.addEventListener('pointerdown', e => {
      e.preventDefault(); el.setPointerCapture(e.pointerId); el.style.cursor = 'grabbing';
      const mv = ev => { const p = pt(svg, ev); onMove(p.x, p.y); };
      const up = () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); el.style.cursor = 'grab'; onEnd && onEnd(); };
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
      mv(e);
    });
  }

  /* Cập nhật SVG mà giữ lại các phần tử cũ, để hiệu ứng chuyển động (transition) chạy mượt */
  function patch(a, b) {
    if (a.nodeName !== b.nodeName || a.nodeType !== b.nodeType) { a.replaceWith(b); return; }
    if (a.nodeType === 3) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
    if (a.nodeType !== 1) return;
    for (const at of [...b.attributes]) if (a.getAttribute(at.name) !== at.value) a.setAttribute(at.name, at.value);
    for (const at of [...a.attributes]) if (!b.hasAttribute(at.name)) a.removeAttribute(at.name);
    const ac = [...a.childNodes], bc = [...b.childNodes];
    for (let i = 0; i < Math.max(ac.length, bc.length); i++) {
      if (!ac[i]) a.appendChild(bc[i]); else if (!bc[i]) ac[i].remove(); else patch(ac[i], bc[i]);
    }
  }
  /* ===== Khung phòng thí nghiệm: hình bên trái, nhiệm vụ + nút bên phải, câu hỏi cuối ===== */
  function shell(box, step, ctx) {
    const H = (function () {
      const el = h(`<div><h2>${fmt(step.title || '')}</h2><div class="say">${A.bongImg('small bob')}<div class="bubble"><span class="txt">${fmt(step.intro || '')}</span><button class="speak">🔊</button></div></div></div>`);
      const say = t => { $('.txt', el).innerHTML = fmt(t); if (A.db.settings.autoRead) Voice.speak(A.plain(t)); };
      $('.speak', el).onclick = () => Voice.speak($('.txt', el).textContent);
      box.appendChild(el); if (step.intro && A.db.settings.autoRead) setTimeout(() => Voice.speak(A.plain(step.intro)), 250);
      return { say };
    })();
    const ui = h(`<div class="vlab"><div class="vstage labbox"></div><div class="vside">
      <div class="vtasks card"><b>🧪 Nhiệm vụ</b><ol></ol></div><div class="vctrl"></div><div class="vq"></div></div></div>`);
    box.appendChild(ui);
    const tasks = step.tasks || []; const got = new Set(); let score = 0, total = tasks.length, finished = false;
    const ol = $('.vtasks ol', ui);
    function drawTasks() { ol.innerHTML = tasks.map(t => `<li class="${got.has(t.k) ? 'ok' : ''}">${got.has(t.k) ? '✅' : '⬜'} ${fmt(t.t)}</li>`).join(''); }
    drawTasks();
    if (!tasks.length) $('.vtasks', ui).style.display = 'none';
    const api = {
      H, ui, stage: $('.vstage', ui), ctrl: $('.vctrl', ui), say: H.say, beep,
      has: k => got.has(k),
      ok(k, msg) {
        if (msg) H.say(msg);
        if (got.has(k) || !tasks.find(t => t.k === k)) return false;
        got.add(k); score++; beep('ok'); A.confetti(8); drawTasks();
        if (got.size === tasks.length) setTimeout(api.finish, 1600);
        return true;
      },
      finish() {
        if (finished) return; finished = true;
        const qs = (step.questions || []).slice(); const q = $('.vq', ui);
        const next = () => {
          if (!qs.length) { if (step.outro) H.say(step.outro); nextBtn(box, 'Tiếp ➡️', () => ctx.done({ score, total })); return; }
          const Q = qs.shift(); total++; let first = true;
          const c = h(`<div class="card qbox"><div class="question">❓ ${fmt(Q.q)}</div><div class="choices"></div><div class="ex"></div></div>`);
          q.appendChild(c); H.say(Q.q); c.scrollIntoView({ behavior: 'smooth', block: 'center' });
          shuffle(Q.options.map((o, k) => k)).forEach(k => {
            const b = h(`<button class="choice">${fmt(Q.options[k])}</button>`);
            b.onclick = () => {
              if (k === Q.answer) {
                b.classList.add('right'); beep('ok'); $$('.choice', c).forEach(x => x.disabled = true);
                if (first) { score++; A.right(Q.id); }
                if (Q.explain) { $('.ex', c).innerHTML = `<div class="explain">🎉 ${fmt(Q.explain)}</div>`; H.say(Q.explain); }
                setTimeout(next, Q.explain ? 1800 : 700);
              } else {
                b.classList.add('wrong'); b.disabled = true; beep('bad');
                if (first) A.mistake(Q.id, Q.q, Q.options[k], ctx.lessonId); first = false;
                $('.ex', c).innerHTML = `<div class="explain">💡 ${fmt(Q.hint || 'Chưa đúng, nhìn lại thí nghiệm và thử lại nhé!')}</div>`;
              }
            };
            $('.choices', c).appendChild(b);
          });
        };
        next();
      },
      btn(label, fn, cls) { const b = h(`<button class="btn small ${cls || ''}">${label}</button>`); b.onclick = () => { beep('tap'); fn(b); }; api.ctrl.appendChild(b); return b; },
      row() { const r = h('<div class="row vrow"></div>'); api.ctrl.appendChild(r); return r; },
      slider(label, min, max, stepv, val, fn) {
        const w = h(`<label class="vslider"><span>${label}</span><input type="range" min="${min}" max="${max}" step="${stepv}" value="${val}"></label>`);
        const i = $('input', w); i.oninput = () => fn(+i.value, i); api.ctrl.appendChild(w); return i;
      },
      svg(vb, body) {
        const old = $('svg', api.stage), tmp = document.createElement('div');
        tmp.innerHTML = `<svg viewBox="${vb}" xmlns="${NS}">${body}</svg>`;
        if (old && old.getAttribute('viewBox') === vb) { patch(old, tmp.firstChild); return old; }
        api.stage.innerHTML = ''; api.stage.appendChild(tmp.firstChild); return $('svg', api.stage);
      },
      tabs(list, fn) {
        const r = h('<div class="vtabs"></div>');
        list.forEach((t, i) => { const b = h(`<button class="btn small light">${t}</button>`); b.onclick = () => { beep('tap'); $$('.vtabs .btn', ui).forEach(x => x.classList.add('light')); b.classList.remove('light'); fn(i); }; r.appendChild(b); });
        api.ui.prepend(r); return r;
      }
    };
    return api;
  }
  function nextBtn(box, label, fn) {
    const b = h(`<div class="stepnav"><span></span><button class="btn green">${label}</button></div>`);
    $('button', b).onclick = () => { beep('tap'); fn(); }; box.appendChild(b); b.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }
  const SIM = {};
  Act.vlab = function (box, step, ctx) { const L = shell(box, step, ctx); SIM[step.sim](L, step); };
  window.SIM = SIM;

  /* ---------- Đồ dùng vẽ chung ---------- */
  const lamp = (x, y, on) => `<g transform="translate(${x},${y})"><path d="M-30 0 q0 -36 30 -40 q30 4 30 40z" fill="#cfe9f7" stroke="#5b8fb0" stroke-width="3" opacity=".9"/><rect x="-7" y="-52" width="14" height="14" rx="3" fill="#8a7f6a"/>
    ${on ? `<g class="flame"><path d="M0 -94 q-14 18 -9 32 q4 9 9 9 q5 0 9 -9 q5 -14 -9 -32z" fill="#ffb238"/><path d="M0 -78 q-6 9 -4 16 q2 4 4 4 q2 0 4 -4 q2 -7 -4 -16z" fill="#fff3a0"/></g>` : ''}</g>`;
  const glass = (x, y, w, hgt, water, col) => `<g transform="translate(${x},${y})"><rect x="0" y="${hgt * (1 - water)}" width="${w}" height="${hgt * water}" fill="${col || '#9ccaf9'}" opacity=".55"/><path d="M0 0 V${hgt} H${w} V0" fill="none" stroke="#5b8fb0" stroke-width="4"/><path d="M8 10 V${hgt - 10}" stroke="#fff" stroke-width="4" opacity=".6"/></g>`;

  /* ===== Bài 1: bốn hiện tượng tự nhiên ===== */
  SIM.phenomena = function (L) {
    const views = [magnet, sugar, chop, jar];
    L.tabs(['🧲 Nam châm', '🍬 Đun đường', '🥢 Chiếc đũa', '🌱 Cây trong bình'], i => { L.ctrl.innerHTML = ''; views[i](); });
    function magnet() {
      let flip = false, busy = false;
      const bar = (id, x, l, r) => `<g id="${id}" style="transition:transform 1s cubic-bezier(.3,1.4,.5,1)"><rect x="${x}" y="130" width="70" height="44" rx="6" fill="${l === 'N' ? '#e23b3b' : '#3b7be3'}"/><rect x="${x + 70}" y="130" width="70" height="44" rx="6" fill="${r === 'N' ? '#e23b3b' : '#3b7be3'}"/>${T(x + 35, 160, l, 26, '#fff')}${T(x + 105, 160, r, 26, '#fff')}</g>`;
      const draw = () => {
        L.svg('0 0 600 300', `<rect width="600" height="300" rx="18" fill="#f6f7fb"/><rect x="0" y="174" width="600" height="20" fill="#d9c7a6"/>
          ${bar('ma', 60, 'N', 'S')}${bar('mb', 400, flip ? 'S' : 'N', flip ? 'N' : 'S')}${T(130, 116, 'Nam châm A', 16)}${T(470, 116, 'Nam châm B', 16)}<g id="fx"></g>`);
      };
      draw();
      L.btn('🔄 Lật nam châm B', () => { if (busy) return; flip = !flip; draw(); L.say('Đã lật nam châm B. Đầu gần A bây giờ là cực **' + (flip ? 'S' : 'N') + '**.'); });
      L.btn('👉 Đẩy B lại gần A', async () => {
        if (busy) return; busy = true; const mb = $('#mb', L.stage);
        const attract = !flip;   // đầu phải của A là S, đầu trái của B là N khi chưa lật
        mb.style.transform = 'translateX(-120px)'; await sleep(1000);
        if (attract) { mb.style.transform = 'translateX(-200px)'; beep('ok'); $('#fx', L.stage).innerHTML = T(300, 80, 'Hút nhau! 🧲', 26, '#2e7d32'); L.ok('hut', 'Hai cực **khác tên** (N và S) thì **hút nhau**, dính chặt vào nhau!'); }
        else { mb.style.transform = 'translateX(40px)'; beep('bad'); $('#fx', L.stage).innerHTML = T(300, 80, 'Đẩy nhau! 💨', 26, '#c2477e'); L.ok('day', 'Hai cực **cùng tên** (S và S) thì **đẩy nhau**, nam châm B bị bật ra!'); }
        await sleep(1800); draw(); busy = false;
      });
      L.say('Bấm **Đẩy B lại gần A**. Sau đó lật nam châm B rồi thử lại nhé!');
    }
    function sugar() {
      let t = 0, iv = null;
      const draw = () => {
        const cols = ['#ffffff', '#fff1b8', '#f0c060', '#b8742a', '#6b3a12', '#2b1a0a'], c = cols[Math.min(5, Math.floor(t / 2))];
        const smoke = t > 6 ? `<g class="rise">${[0, 1, 2].map(k => `<path d="M${270 + k * 30} 140 q-14 -24 0 -48 q14 -24 0 -48" stroke="#8a8a8a" stroke-width="${6 + k}" fill="none" opacity=".55" stroke-linecap="round"/>`).join('')}</g>` : '';
        L.svg('0 0 600 320', `<rect width="600" height="320" rx="18" fill="#f6f7fb"/><rect x="180" y="250" width="240" height="16" fill="#9a7a4a"/>
          <path d="M210 150 q90 70 180 0z" fill="#fff" stroke="#9aa0a6" stroke-width="4"/><path d="M225 158 q75 50 150 0z" fill="${c}"/>
          ${t < 3 ? [0, 1, 2, 3, 4, 5, 6, 7].map(k => `<rect x="${238 + k * 16}" y="${156 + (k % 3) * 4}" width="7" height="7" fill="#fff" stroke="#ddd"/>`).join('') : ''}
          ${smoke}<path d="M240 190 L260 250 M360 190 L340 250" stroke="#6c727a" stroke-width="5"/>${lamp(300, 300, !!iv || (t > 0 && t < 12))}
          ${T(300, 40, t === 0 ? 'Đường: chất rắn, màu trắng' : t < 4 ? 'Đường nóng chảy...' : t < 7 ? 'Chuyển màu vàng, rồi nâu' : 'Đen lại, bốc khói: chất mới!', 20)}`);
      };
      draw();
      L.btn('🔥 Đun nóng bát đường', b => {
        if (iv) return; b.disabled = true; t = 0;
        iv = setInterval(() => { t++; draw(); if (t === 3) L.say('Đường **nóng chảy** thành chất lỏng...'); if (t === 7) L.say('Bốc khói, chuyển màu nâu đen: đường đã biến đổi thành **chất khác**!'); if (t >= 12) { clearInterval(iv); iv = null; draw(); b.disabled = false; L.ok('sugar', 'Khi bị đun nóng, đường biến thành **chất khác** (than và hơi nước). Đây là hiện tượng của **Hoá học**.'); } }, 600);
      });
      L.say('Bấm **Đun nóng** và quan sát màu của đường nhé!');
    }
    function chop() {
      let d = 0;
      const draw = () => {
        const top = 40 + d * 1.6, wl = 150; // mặt nước ở y=150
        const x0 = 250, ang = .55; const len = 240;
        const x1 = x0 + Math.sin(ang) * len, y1 = top + Math.cos(ang) * len;
        let body;
        if (y1 <= wl) body = `<line x1="${x0}" y1="${top}" x2="${x1}" y2="${y1}" stroke="#c98a3a" stroke-width="12" stroke-linecap="round"/>`;
        else {
          const t = (wl - top) / (y1 - top), xw = x0 + (x1 - x0) * t;
          body = `<line x1="${x0}" y1="${top}" x2="${xw}" y2="${wl}" stroke="#c98a3a" stroke-width="12" stroke-linecap="round"/><line x1="${xw}" y1="${wl}" x2="${xw + (x1 - xw) * .55}" y2="${y1 - (y1 - wl) * .2}" stroke="#c98a3a" stroke-width="12" stroke-linecap="round" opacity=".9"/>`;
        }
        L.svg('0 0 600 340', `<rect width="600" height="340" rx="18" fill="#f6f7fb"/><rect x="200" y="${150}" width="200" height="160" fill="#9ccaf9" opacity=".5"/>${body}
          <path d="M200 70 V310 H400 V70" fill="none" stroke="#5b8fb0" stroke-width="5"/><path d="M212 90 V300" stroke="#fff" stroke-width="5" opacity=".6"/>
          ${T(470, 156, 'mặt nước', 15, '#3b7be3')}<path d="M405 150 h20" stroke="#3b7be3" stroke-width="3"/>`);
      };
      draw();
      L.slider('🥢 Nhúng đũa xuống', 0, 60, 1, 0, v => { d = v; draw(); if (v > 40) L.ok('chop', 'Nhìn kìa! Chiếc đũa như bị **gãy** ở mặt nước, dù đũa vẫn thẳng. Đó là hiện tượng ánh sáng, thuộc **Vật lí**.'); });
      L.say('Kéo thanh trượt để nhúng chiếc đũa vào cốc nước.');
    }
    function jar() {
      let cov = false, days = 0;
      const draw = () => {
        const wilt = Math.min(1, days / 7), leaf = wilt > .6 ? '#c9b84a' : '#5cb85c', bend = wilt * 40;
        L.svg('0 0 600 340', `<rect width="600" height="340" rx="18" fill="#f6f7fb"/><path d="M240 300 h120 l-12 30 h-96z" fill="#c0603a"/>
          <path d="M300 300 q0 -60 ${bend / 3} -120" stroke="#3d8b2f" stroke-width="6" fill="none"/>
          <path d="M${300 + bend / 6} 240 q-50 ${-20 + bend} -70 ${10 + bend}" stroke="${leaf}" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M${300 + bend / 5} 210 q50 ${-20 + bend} 70 ${10 + bend}" stroke="${leaf}" stroke-width="16" stroke-linecap="round" fill="none"/>
          ${cov ? `<path d="M210 320 V120 q0 -70 90 -70 q90 0 90 70 V320" fill="#e9f6ff" fill-opacity=".35" stroke="#7fb6d8" stroke-width="5"/>${days > 2 ? [0, 1, 2, 3, 4, 5].map(k => `<circle cx="${225 + (k % 3) * 70}" cy="${130 + k * 25}" r="4" fill="#9ccaf9"/>`).join('') : ''}` : ''}
          ${T(300, 34, cov ? 'Đã úp bình kín: ' + days + ' ngày' : 'Cây trong chậu', 20)}`);
      };
      draw();
      L.btn('🫙 Úp bình thuỷ tinh kín', b => { cov = true; days = 0; draw(); b.disabled = true; L.say('Đã úp bình kín. Giờ tua nhanh thời gian xem cây thế nào.'); });
      L.btn('⏩ Tua nhanh 7 ngày', b => {
        if (!cov) { L.say('Hãy úp bình kín trước đã!'); return; }
        b.disabled = true; const iv = setInterval(() => { days++; draw(); if (days >= 7) { clearInterval(iv); L.ok('jar', 'Bị chụp kín lâu ngày, cây **héo vàng**, không phát triển bình thường vì thiếu không khí. Đây là hiện tượng của **Sinh học**.'); } }, 450);
      });
      L.say('Bấm **Úp bình** rồi **Tua nhanh 7 ngày**.');
    }
    $$('.vtabs .btn', L.ui.parentNode)[0].click();
  };

  /* ===== Bài 2: tìm việc không an toàn trong phòng thực hành ===== */
  SIM.labSafety = function (L, step) {
    const kid = (c, extra) => `<circle cx="0" cy="-46" r="18" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2"/><path d="M-18 -50 q0 -22 18 -22 q18 0 18 22 q-8 -9 -18 -9 q-10 0 -18 9z" fill="#3b2a1a"/>
      <path d="M-20 -26 h40 l6 46 h-52z" fill="${c}" stroke="#1f2459" stroke-width="2"/><path d="M-12 20 v30 M12 20 v30" stroke="#2c3e74" stroke-width="9" stroke-linecap="round"/>${extra || ''}`;
    const P = step.panels;
    const draws = {
      sniff: kid('#f5a623', `<path d="M14 -40 l20 6" stroke="#f6d2b0" stroke-width="8" stroke-linecap="round"/><g transform="translate(40,-30)"><path d="M-8 -16 h16 v8 q14 8 14 26 h-44 q0 -18 14 -26z" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2"/><rect x="-14" y="6" width="28" height="12" fill="#b9f0a0"/></g><g class="rise"><path d="M30 -60 q-6 -10 0 -20 M40 -62 q-6 -10 0 -20" stroke="#8bd17c" stroke-width="3" fill="none"/></g>`),
      eat: kid('#e2557b', `<circle cx="22" cy="-30" r="10" fill="#f0c060" stroke="#a8743e" stroke-width="2"/><path d="M14 -20 l12 -4" stroke="#f6d2b0" stroke-width="8"/>`),
      goggles: kid('#ffffff', `<rect x="-14" y="-52" width="28" height="10" rx="5" fill="#9ccaf9" stroke="#1f6fa8" stroke-width="2"/><path d="M-26 -10 l-10 20 M26 -10 l10 20" stroke="#5cb85c" stroke-width="8" stroke-linecap="round"/><g transform="translate(44,4)"><path d="M-10 -20 h20 l6 30 h-32z" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2"/><rect x="-14" y="0" width="28" height="10" fill="#ffd1c4"/></g>`),
      hot: kid('#3fa7f0', `<path d="M16 -14 l26 18" stroke="#f6d2b0" stroke-width="8" stroke-linecap="round"/><g transform="translate(52,24)"><path d="M-14 -24 h28 v30 q0 8 -8 8 h-12 q-8 0 -8 -8z" fill="#ffd1c4" stroke="#c0392b" stroke-width="2"/><g class="rise"><path d="M-6 -30 q-6 -8 0 -16 M6 -30 q-6 -8 0 -16" stroke="#e23b3b" stroke-width="2.5" fill="none"/></g>${lamp(0, 46, true).replace('translate(0,46)', 'translate(0,46) scale(.4)')}</g>${T(44, -54, '🔥', 18)}`),
      play: kid('#9b59b6', `<path d="M-18 -16 l-18 -24 M18 -16 l18 -24" stroke="#f6d2b0" stroke-width="8" stroke-linecap="round"/><g transform="translate(44,30) rotate(40)"><rect x="-6" y="-26" width="12" height="40" rx="4" fill="#e9f6ff" stroke="#5b8fb0" stroke-width="2"/></g>${T(-36, -60, '😝', 20)}`),
      wash: kid('#5cb85c', `<g transform="translate(40,10)"><rect x="-22" y="0" width="44" height="18" rx="6" fill="#e9ecef" stroke="#8e949c" stroke-width="2"/><path d="M0 -36 v20" stroke="#8e949c" stroke-width="5"/><g class="rain"><path d="M-2 -12 v8 M4 -10 v8" stroke="#3fa7f0" stroke-width="3"/></g></g><path d="M16 -14 l18 18" stroke="#f6d2b0" stroke-width="8" stroke-linecap="round"/>${T(30, -10, '🫧', 14)}`),
      clean: kid('#f0a32c', `<rect x="22" y="-2" width="40" height="8" rx="3" fill="#8a5a2b"/><path d="M16 -14 l14 14" stroke="#f6d2b0" stroke-width="8" stroke-linecap="round"/><rect x="40" y="-20" width="14" height="18" fill="#e9ecef" stroke="#8e949c"/>`),
      label: kid('#c2477e', `<g transform="translate(42,-6)"><rect x="-14" y="-22" width="28" height="40" rx="4" fill="#fff" stroke="#5b8fb0" stroke-width="2"/><rect x="-10" y="-10" width="20" height="14" fill="#ffe08a"/>${T(0, 2, '⚠', 12, '#c0392b')}</g><path d="M16 -14 l18 6" stroke="#f6d2b0" stroke-width="8" stroke-linecap="round"/>`)
    };
    const W = 4, cw = 150, chh = 170;
    const svg = L.svg(`0 0 ${W * cw} ${Math.ceil(P.length / W) * chh}`, P.map((p, i) => { const x = (i % W) * cw, y = Math.floor(i / W) * chh; return `<g class="hot" data-i="${i}" transform="translate(${x},${y})" style="cursor:pointer"><rect x="6" y="6" width="${cw - 12}" height="${chh - 12}" rx="14" fill="#fff" stroke="#e3e6f3" stroke-width="2"/><g transform="translate(${cw / 2 - 16},${chh / 2 + 10})">${draws[p.d]}</g>${T(cw / 2, chh - 16, String.fromCharCode(97 + i) + ')', 15, '#4a4f86')}<g class="mark"></g></g>`; }).join(''));
    const need = P.filter(p => !p.safe).length; let found = 0;
    $$('.hot', svg).forEach(g => g.addEventListener('click', () => {
      const p = P[+g.dataset.i]; const m = $('.mark', g);
      if (m.innerHTML) return;
      if (!p.safe) { m.innerHTML = `<rect x="6" y="6" width="${cw - 12}" height="${chh - 12}" rx="14" fill="#e23b3b" opacity=".18"/>${T(cw - 30, 40, '❌', 30)}`; beep('bad'); found++; L.say('**Không an toàn!** ' + p.why); if (found === need) L.ok('find', 'Giỏi quá! Em đã tìm ra hết ' + need + ' việc **không an toàn**.'); }
      else { m.innerHTML = `${T(cw - 30, 40, '✅', 30)}`; beep('ok'); L.say('**An toàn.** ' + p.why); }
    }));
  };

  /* ===== Bài 3: kính lúp ===== */
  SIM.magnifier = function (L) {
    const scene = `<rect width="640" height="400" fill="#fffaf0"/>
      <g id="leaf"><path d="M70 300 q20 -200 200 -230 q-10 200 -200 230z" fill="#6cc070" stroke="#2e7d32" stroke-width="3"/><path d="M70 300 q90 -110 200 -230" stroke="#2e7d32" stroke-width="3" fill="none"/>
        ${Array.from({ length: 9 }, (_, k) => { const t = .12 + k * .09, x = 70 + 200 * t, y = 300 - 230 * t; return `<path d="M${x} ${y} q${-30 + k} ${-6} ${-48 + k * 2} ${4}" stroke="#3d8b2f" stroke-width="1.2" fill="none"/><path d="M${x} ${y} q${10} ${-24} ${8 + k} ${-46}" stroke="#3d8b2f" stroke-width="1.2" fill="none"/>${[0, 1, 2].map(j => `<path d="M${x - 14 - j * 9} ${y - 2 + j} l-4 -7 M${x + 4 + j * 2} ${y - 14 - j * 10} l7 -3" stroke="#3d8b2f" stroke-width=".5"/>`).join('')}`; }).join('')}</g>
      <g id="txt"><rect x="330" y="80" width="260" height="90" rx="8" fill="#fff" stroke="#ddd"/>${T(460, 104, 'Trang sách', 14, '#4a4f86')}
        <text x="345" y="126" font-size="5.2" font-weight="700" fill="#1f2459" font-family="ui-rounded,system-ui">Chữ bí mật: BÔNG YÊU KHOA HỌC TỰ NHIÊN</text><text x="345" y="140" font-size="4" fill="#555" font-family="system-ui">Dùng kính lúp để đọc được những dòng chữ rất nhỏ như dòng này nhé.</text></g>
      <g id="ant" transform="translate(470,300)"><ellipse cx="0" cy="0" rx="5" ry="3.4" fill="#3a2a1a"/><ellipse cx="-7" cy="0" rx="3" ry="2.6" fill="#3a2a1a"/><ellipse cx="7" cy="0" rx="4" ry="3" fill="#3a2a1a"/><path d="M-2 0 l-3 5 M0 0 l0 5 M2 0 l3 5 M-2 0 l-3 -5 M0 0 l0 -5 M2 0 l3 -5 M-9 -1 l-4 -4" stroke="#3a2a1a" stroke-width=".7"/><circle cx="-8" cy="-.8" r=".6" fill="#fff"/></g>
      ${T(470, 340, 'con kiến nhỏ', 14, '#4a4f86')}${T(170, 340, 'chiếc lá', 14, '#4a4f86')}`;
    let lx = 200, ly = 200, d = 2;
    const svg = L.svg('0 0 640 400', `<defs><clipPath id="lensc"><circle id="lc" cx="200" cy="200" r="80"/></clipPath><filter id="bl"><feGaussianBlur id="bv" stdDeviation="3"/></filter></defs>
      <g id="base">${scene}</g><g clip-path="url(#lensc)"><circle id="lbg" cx="200" cy="200" r="80" fill="#fffaf0"/><g id="zoom" filter="url(#bl)">${scene}</g></g>
      <g id="lens"><circle id="lr" cx="200" cy="200" r="80" fill="#fff" fill-opacity="0" stroke="#2b2d33" stroke-width="10"/><circle id="lr2" cx="200" cy="200" r="74" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><line id="lh" x1="256" y1="256" x2="320" y2="320" stroke="#8a5a2b" stroke-width="18" stroke-linecap="round"/></g>`);
    const zoom = $('#zoom', svg), bv = $('#bv', svg);
    const mag = () => 1.5 + d * 0.35, blur = () => d < 6 ? (6 - d) * 0.9 : d > 7 ? (d - 7) * 1.5 : 0;
    function upd() {
      const m = mag();
      zoom.setAttribute('transform', `translate(${lx},${ly}) scale(${m}) translate(${-lx},${-ly})`);
      bv.setAttribute('stdDeviation', blur().toFixed(2));
      ['lc', 'lbg', 'lr', 'lr2'].forEach(id => { const c = $('#' + id, svg); c.setAttribute('cx', lx); c.setAttribute('cy', ly); });
      const lh = $('#lh', svg); lh.setAttribute('x1', lx + 56); lh.setAttribute('y1', ly + 56); lh.setAttribute('x2', lx + 120); lh.setAttribute('y2', ly + 120);
      const sharp = blur() < .4, on = (x, y, r) => Math.hypot(lx - x, ly - y) < r;
      if (sharp && on(460, 128, 60)) L.ok('text', 'Đọc được rồi! Dòng chữ bí mật hiện ra rất rõ.');
      if (sharp && on(170, 190, 90)) L.ok('leaf', 'Thấy rõ **gân lá** chằng chịt như mạng lưới!');
      if (sharp && on(470, 300, 40)) L.ok('ant', 'Con kiến hiện rõ: có **đầu, ngực, bụng** và sáu chân.');
      if (d > 9 && on(170, 190, 120) || d > 9 && on(460, 128, 80)) L.ok('far', 'Dịch kính xa quá: ảnh **to hơn** nhưng **mờ đi**!');
    }
    drag(svg, $('#lens', svg), (x, y) => { lx = Math.max(40, Math.min(600, x)); ly = Math.max(40, Math.min(360, y)); upd(); });
    L.slider('↕️ Khoảng cách từ kính đến vật', 0, 10, .1, d, v => { d = v; upd(); });
    L.say('**Kéo kính lúp** đặt lên vật, rồi kéo thanh trượt để **dịch kính ra xa từ từ** cho đến khi nhìn rõ nét.');
    upd();
  };

  /* ===== Bài 4: kính hiển vi quang học ===== */
  SIM.microscope = function (L) {
    let obj = 0, light = false, slide = false, coarse = 0, fine = 0, phase = 0;
    const objs = ['10x', '40x', '100x'];
    const parts = [['eye', 'Thị kính'], ['tube', 'Ống kính'], ['turret', 'Đĩa quay'], ['objv', 'Vật kính'], ['stage', 'Bàn kính'], ['big', 'Ốc to'], ['small', 'Ốc nhỏ'], ['lampp', 'Đèn chiếu sáng'], ['base', 'Chân kính']];
    const z = () => coarse + fine; // 0 = cao, 100 = chạm tiêu bản; nét nhất ở 80
    function draw() {
      const zz = z(), oy = zz * .55; // vật kính hạ xuống
      const visible = light && slide && Math.abs(zz - 80) < 9, b = Math.abs(zz - 80) * .9, sc = [1, 2.2, 4][obj];
      const cells = Array.from({ length: 24 }, (_, k) => { const c = k % 6, r = Math.floor(k / 6); return `<path d="M${-150 + c * 52 + (r % 2) * 18} ${-100 + r * 50} l50 -4 l4 44 l-52 6z" fill="#e8f5d0" stroke="#7ab04a" stroke-width="3"/><ellipse cx="${-125 + c * 52 + (r % 2) * 18}" cy="${-78 + r * 50}" rx="7" ry="5" fill="#9a7ad0"/>`; }).join('');
      L.svg('0 0 680 420', `<rect width="680" height="420" rx="18" fill="#f6f7fb"/>
        <g id="ms">
          <rect data-p="base" x="40" y="370" width="220" height="30" rx="10" fill="#4a4f55"/>
          <path data-p="base" d="M180 370 q30 -100 -10 -220 h40 q40 120 10 220z" fill="#6c727a"/>
          <g data-p="lampp"><circle cx="120" cy="345" r="16" fill="${light ? '#fff59d' : '#cfd3d8'}" stroke="#4a4f55" stroke-width="3"/>${light ? `<path d="M120 329 v-70" stroke="#fff59d" stroke-width="16" opacity=".6"/>` : ''}</g>
          <rect data-p="stage" x="50" y="250" width="160" height="14" rx="4" fill="#2b2d33"/>
          ${slide ? `<rect x="80" y="243" width="90" height="7" fill="#d7f0ff" stroke="#7fb6d8"/><rect x="112" y="244" width="20" height="5" fill="#b9e08a"/><path d="M70 244 l20 -6 M180 244 l-20 -6" stroke="#8e949c" stroke-width="4"/>` : ''}
          <g transform="translate(0,${oy})"><rect data-p="tube" x="105" y="70" width="34" height="90" rx="6" fill="#8e949c" stroke="#4a4f55" stroke-width="2"/>
            <rect data-p="eye" x="100" y="30" width="44" height="44" rx="8" fill="#5b6168" stroke="#2b2d33" stroke-width="2"/>${T(122, 58, '10x', 12, '#fff')}
            <path data-p="turret" d="M92 160 h60 l-8 18 h-44z" fill="#4a4f55"/>
            <g data-p="objv"><rect x="${112}" y="176" width="20" height="${30 + obj * 8}" rx="4" fill="#c7ccd2" stroke="#4a4f55" stroke-width="2"/><rect x="112" y="${188}" width="20" height="5" fill="${['#e23b3b', '#f5c518', '#ffffff'][obj]}"/></g></g>
          <path d="M170 150 h40 v90 h-40" fill="none" stroke="#6c727a" stroke-width="18"/>
          <circle data-p="big" cx="220" cy="210" r="22" fill="#3b3f45" stroke="#1f2329" stroke-width="3"/>${T(220, 216, 'to', 13, '#fff')}
          <circle data-p="small" cx="222" cy="270" r="13" fill="#5b6168" stroke="#1f2329" stroke-width="3"/>
        </g>
        <g id="hint"></g>
        <circle cx="500" cy="200" r="150" fill="${light ? '#fffdf2' : '#2b2d33'}" stroke="#1f2459" stroke-width="12"/>
        <clipPath id="vc"><circle cx="500" cy="200" r="144"/></clipPath>
        <g clip-path="url(#vc)">${visible ? `<g transform="translate(500,200) scale(${sc})" style="filter:blur(${b.toFixed(1)}px)">${cells}</g>` : ''}</g>
        ${T(500, 380, !light ? 'Tối om: chưa bật đèn' : !slide ? 'Chưa có tiêu bản' : visible ? (b < .6 ? 'Rõ nét! Tế bào biểu bì hành' : 'Thấy mờ mờ...') : 'Chưa thấy gì', 17)}
        ${T(330, 30, 'Vật kính: ' + objs[obj] + ' · Phóng to: ' + (10 * [10, 40, 100][obj]) + ' lần', 15, '#4a4f86')}`);
    }
    L.stage.addEventListener('click', e => { const t = e.target.closest('[data-p]'); if (t) partTap(t.dataset.p); });
    let quiz = null, qi = 0;
    function partTap(p) {
      if (!quiz) return; const want = quiz[qi];
      if (p === want[0] || (want[0] === 'tube' && p === 'eye' && false)) { beep('ok'); qi++; if (qi >= quiz.length) { L.ok('parts', 'Em đã chỉ đúng tất cả các bộ phận chính của kính hiển vi!'); quiz = null; } else L.say('Đúng! Giờ chạm vào **' + quiz[qi][1] + '**.'); }
      else { beep('bad'); const nm = parts.find(x => x[0] === p); L.say('Đó là **' + (nm ? nm[1] : '?') + '**. Hãy tìm **' + want[1] + '** nhé.'); }
    }
    draw();
    const r1 = L.row();
    objs.forEach((o, k) => { const b = h(`<button class="btn small light">🔭 ${o}</button>`); b.onclick = () => { obj = k; beep('tap'); draw(); if (k === 0) L.ok('obj', 'Bước 1: chọn **vật kính 10x** để quan sát trước, thấy rộng và dễ tìm mẫu.'); else L.say('Vật kính ' + o + ' phóng to hơn. Nên bắt đầu với **10x** trước nhé.'); }; r1.appendChild(b); });
    L.btn('💡 Bật đèn', b => { light = !light; b.textContent = light ? '💡 Tắt đèn' : '💡 Bật đèn'; draw(); if (light) L.ok('light', 'Bước 2: **điều chỉnh ánh sáng** cho thích hợp.'); });
    L.btn('🔬 Đặt tiêu bản, kẹp lại', () => { slide = true; draw(); L.ok('slide', 'Bước 3: đặt tiêu bản lên **bàn kính**, dùng **kẹp** giữ lại.'); });
    let lowered = false;
    L.slider('⚙️ Ốc to (hạ vật kính xuống ↔ nâng lên)', 0, 100, 1, 0, v => {
      if (!slide) { L.say('Đặt tiêu bản lên bàn kính trước nhé!'); }
      coarse = v; if (coarse + fine > 98) { beep('bad'); L.say('⚠️ Cẩn thận! Vật kính sắp **chạm tiêu bản**, có thể làm vỡ. Nâng lên một chút!'); }
      if (slide && coarse >= 92 && coarse <= 98 && !lowered) { lowered = true; L.ok('down', 'Bước 3: đã hạ vật kính **gần sát** tiêu bản. Giờ mắt nhìn vào thị kính, **vặn ốc to ngược lại** để nâng vật kính lên từ từ.'); }
      if (lowered && light && Math.abs(coarse - 80) < 6) L.ok('see', 'Bước 4: đã **thấy mẫu vật** rồi! Giờ vặn **ốc nhỏ** thật chậm cho rõ nét.');
      draw();
    });
    L.slider('🔧 Ốc nhỏ (chỉnh rõ nét)', -6, 6, .1, 0, v => { fine = v; draw(); if (L.has('see') && Math.abs(z() - 80) < .6) L.ok('sharp', 'Bước 5: **rõ nét**! Đây là các tế bào hình nhiều cạnh xếp sát nhau.'); });
    L.btn('👆 Trò chơi: chạm đúng bộ phận', () => { quiz = shuffle(parts.slice()).slice(0, 6); qi = 0; L.say('Chạm vào **' + quiz[0][1] + '** trên kính hiển vi.'); });
  };

  /* ===== Bài 5: đo chiều dài bằng thước ===== */
  SIM.ruler = function (L, step) {
    const objs = step.objects; let oi = 0, x = 3.2, eye = -1, picked = false;
    const PX = 36, X0 = 40; // 1 cm = 36 đơn vị
    function draw() {
      const o = objs[oi];
      const ticks = Array.from({ length: 151 }, (_, k) => `<line x1="${X0 + k * PX / 10}" y1="200" x2="${X0 + k * PX / 10}" y2="${200 + (k % 10 === 0 ? 26 : k % 5 === 0 ? 18 : 11)}" stroke="#1f2459" stroke-width="${k % 10 ? 1 : 2}"/>${k % 10 === 0 ? T(X0 + k * PX / 10, 246, k / 10, 14) : ''}`).join('');
      const ox = X0 + x * PX, ow = o.len * PX;
      const end = x + o.len;
      const eyes = [[-1, 'lệch trái'], [0, 'vuông góc'], [1, 'lệch phải']];
      const ex = X0 + end * PX;
      L.svg('0 0 620 330', `<rect width="620" height="330" rx="18" fill="#f6f7fb"/>
        <rect x="20" y="196" width="580" height="60" rx="6" fill="#ffe9a8" stroke="#c49a00" stroke-width="2"/>${ticks}${T(588, 214, 'cm', 12, '#8a6a00')}
        <g id="obj" style="cursor:grab">${window.SIM_OBJ[o.kind](ox, ow)}</g>
        ${eye >= -1 && picked ? `<g><text x="${ex + eyes[eye + 1][0] * 60}" y="70" font-size="34" text-anchor="middle">👁️</text><line x1="${ex + eyes[eye + 1][0] * 60}" y1="80" x2="${ex - eyes[eye + 1][0] * 12}" y2="214" stroke="#c2477e" stroke-width="2.5" stroke-dasharray="6 5"/></g>` : ''}
        ${T(310, 300, 'Kéo ' + o.name + ' cho một đầu thẳng vạch số 0', 15, '#4a4f86')}`);
      const svg = $('svg', L.stage);
      drag(svg, $('#obj', svg), (px) => { const o = objs[oi]; x = Math.round(((px - X0) / PX - o.len / 2) * 10) / 10; x = Math.max(-1, Math.min(14 - o.len, x)); draw(); }, () => {
        const o = objs[oi];
        if (Math.abs(x) < .06) { x = 0; draw(); if (L.ok('zero' + oi, 'Đặt thước dọc theo vật, **vạch số 0** ngang với một đầu của ' + o.name + '. Giờ chọn **cách đặt mắt** để đọc.')) showEyes(); }
        else if (!L.has('zero' + oi)) L.say('Chưa đúng: đầu ' + o.name + ' đang ở **' + String(x).replace('.', ',') + ' cm**. Kéo cho trùng **vạch số 0** nhé!');
      });
    }
    function showEyes() {
      L.ctrl.innerHTML = '';
      [[-1, '👁️ Nhìn lệch trái'], [0, '👁️ Nhìn vuông góc'], [1, '👁️ Nhìn lệch phải']].forEach(([k, t]) => L.btn(t, () => {
        eye = k; picked = true; draw();
        if (k === 0) { if (L.ok('eye' + oi, 'Đúng! Mắt nhìn theo hướng **vuông góc** với cạnh thước ở đầu kia của vật.')) askRead(); else askRead(); }
        else L.say('Nhìn **lệch** sẽ đọc sai kết quả. Hãy đặt mắt **vuông góc** với cạnh thước nhé.');
      }));
    }
    function askRead() {
      L.ctrl.innerHTML = ''; const o = objs[oi];
      const right = String(o.len).replace('.', ',') + ' cm';
      const opts = shuffle([right, String(o.len + .5).replace('.', ',') + ' cm', String(o.len - .3).replace('.', ',') + ' cm', String(Math.round(o.len)) + ' mm']);
      L.say('Đọc kết quả theo vạch chia **gần nhất** với đầu kia. ' + o.name[0].toUpperCase() + o.name.slice(1) + ' dài bao nhiêu?');
      opts.forEach(t => L.btn(t, b => {
        if (t === right) { b.classList.add('green'); L.ok('read' + oi, 'Chính xác: **' + right + '**. Ghi kết quả theo ĐCNN của thước là 0,1 cm (1 mm).'); setTimeout(() => { if (oi < objs.length - 1) { oi++; x = 4; eye = -1; picked = false; L.ctrl.innerHTML = ''; draw(); L.say('Giờ đo tiếp **' + objs[oi].name + '** nhé!'); } }, 1800); }
        else { beep('bad'); b.disabled = true; L.say('Chưa đúng. Nhìn lại đầu kia của vật trùng vạch nào nhé.'); }
      }));
    }
    draw(); L.say('Kéo **' + objs[0].name + '** sao cho một đầu thẳng **vạch số 0** của thước.');
  };
  window.SIM_OBJ = {
    pencil: (x, w) => `<g transform="translate(${x},150)"><rect x="0" y="0" width="${w - 30}" height="26" fill="#f5c518" stroke="#a88a00" stroke-width="2"/><rect x="0" y="0" width="18" height="26" fill="#f48aa6"/><rect x="18" y="0" width="8" height="26" fill="#c7ccd2"/><path d="M${w - 30} 0 L${w} 13 L${w - 30} 26z" fill="#f4d9b0" stroke="#a88a00" stroke-width="2"/><path d="M${w - 9} 8 L${w} 13 L${w - 9} 18z" fill="#2b2d33"/></g>`,
    eraser: (x, w) => `<g transform="translate(${x},146)"><rect x="0" y="0" width="${w}" height="34" rx="6" fill="#f48aa6" stroke="#b5476f" stroke-width="2"/><rect x="${w * .4}" y="0" width="${w * .6}" height="34" rx="6" fill="#3fa7f0" stroke="#1f6fa8" stroke-width="2"/></g>`,
    leaf: (x, w) => `<g transform="translate(${x},140)"><path d="M0 22 q${w * .5} -40 ${w} 0 q${-w * .5} 40 ${-w} 0z" fill="#6cc070" stroke="#2e7d32" stroke-width="2"/><path d="M0 22 h${w}" stroke="#2e7d32" stroke-width="2"/></g>`
  };

  /* ===== Bài 5: đo thể tích bằng bình chia độ ===== */
  SIM.cylinder = function (L) {
    let v = 50, stone = false, big = false;
    function draw(anim) {
      const Y = ml => 330 - ml * 2.6;
      L.svg('0 0 620 360', `<rect width="620" height="360" rx="18" fill="#f6f7fb"/>
        <g transform="translate(0,0)"><rect x="140" y="${Y(v)}" width="90" height="${330 - Y(v)}" fill="#7cc4f5" opacity=".6" style="transition:all 1s"/>
        <path d="M140 50 V330 H230 V50" fill="none" stroke="#5b8fb0" stroke-width="4"/><rect x="128" y="330" width="114" height="12" rx="4" fill="#5b8fb0"/>
        ${Array.from({ length: 11 }, (_, k) => `<line x1="140" y1="${Y(k * 10)}" x2="${k % 5 ? 160 : 170}" y2="${Y(k * 10)}" stroke="#1f2459" stroke-width="2"/>${k % 2 === 0 ? T(195, Y(k * 10) + 5, k * 10, 13) : ''}`).join('')}
        ${T(185, 30, 'Bình chia độ (mL)', 15)}
        ${stone ? `<path d="M168 320 q-8 -16 6 -24 q16 -8 26 4 q8 12 -4 22 q-14 6 -28 -2z" fill="#8a7f6a" stroke="#4a4030" stroke-width="2" class="drop-in"/>` : `<path d="M330 120 q-8 -16 6 -24 q16 -8 26 4 q8 12 -4 22 q-14 6 -28 -2z" fill="#8a7f6a" stroke="#4a4030" stroke-width="2"/>${T(346, 150, 'hòn đá nhỏ', 13)}`}</g>
        <g transform="translate(400,0)">${big ? `<path d="M10 140 V300 H120 V140" fill="#7cc4f5" fill-opacity=".5" stroke="#5b8fb0" stroke-width="4"/><path d="M120 150 h40 l10 10" stroke="#5b8fb0" stroke-width="6" fill="none"/><path d="M30 230 q-6 -30 30 -40 q40 -2 44 34 q0 30 -36 32 q-34 0 -38 -26z" fill="#a08a6a" stroke="#4a4030" stroke-width="2"/>
          <path d="M150 220 V320 H200 V220" fill="#7cc4f5" fill-opacity=".5" stroke="#5b8fb0" stroke-width="3"/>${T(175, 214, '30 mL', 14)}${T(70, 340, 'Bình tràn', 14)}${T(175, 340, 'Bình chứa', 14)}<g class="rain"><path d="M168 168 v24" stroke="#3fa7f0" stroke-width="4"/></g>` : `${T(80, 200, 'Vật to, không bỏ', 15)}${T(80, 220, 'lọt bình chia độ?', 15)}`}</g>`);
    }
    draw();
    L.btn('🪨 Thả hòn đá vào bình', b => { if (stone) return; stone = true; draw(); setTimeout(() => { v = 62; draw(); L.ok('stone', 'Mực nước dâng từ **50 mL** lên **62 mL**. Thể tích hòn đá = 62 − 50 = **12 mL** = **12 cm³**.'); }, 500); b.disabled = true; });
    L.btn('🗿 Vật to: dùng bình tràn', b => { big = true; draw(); b.disabled = true; L.ok('big', 'Thả vật vào **bình tràn** đầy nước, nước tràn sang bình chứa. Đổ nước đó vào bình chia độ: **30 mL**, đó là thể tích của vật.'); });
    L.say('Bình chia độ đang có **50 mL** nước. Bấm thả hòn đá vào và xem mực nước nhé!');
  };

  /* ===== Bài 6: cân đòn hai đĩa (Rô-béc-van) ===== */
  SIM.balance = function (L, step) {
    const objs = step.objects; let oi = 0, right = [];
    const W = [100, 50, 20, 20, 10, 5, 2, 1];
    function draw() {
      const o = objs[oi], R = right.reduce((a, k) => a + W[k], 0), diff = o.g - R;
      const ang = Math.max(-14, Math.min(14, diff / 6)); // nghiêng về bên nặng hơn
      const dy = Math.sin(ang * Math.PI / 180) * 150;
      const weights = right.map((k, i) => `<g transform="translate(${440 + (i % 4) * 26 - 39},${168 + dy - 14 - Math.floor(i / 4) * 24})"><rect x="-10" y="-6" width="20" height="20" rx="4" fill="#c99a3e" stroke="#6e4f18" stroke-width="2"/>${T(0, 9, W[k], 9, '#3b2a0a')}</g>`).join('');
      L.svg('0 0 600 340', `<rect width="600" height="340" rx="18" fill="#f6f7fb"/>
        <rect x="150" y="290" width="300" height="26" rx="8" fill="#4a4f55"/><rect x="290" y="150" width="20" height="140" fill="#6c727a"/>
        <g style="transition:transform .8s cubic-bezier(.3,1.3,.5,1);transform-origin:300px 150px;transform:rotate(${-ang}deg)"><rect x="140" y="144" width="320" height="12" rx="6" fill="#8e949c"/><path d="M296 150 l4 30 l4 -30" fill="#c2477e"/></g>
        <g style="transition:transform .8s cubic-bezier(.3,1.3,.5,1);transform:translateY(${dy}px)"><path d="M100 170 h100 l-12 16 h-76z" fill="#c7ccd2" stroke="#4a4f55" stroke-width="2"/><path d="M150 156 v14" stroke="#4a4f55" stroke-width="3"/><g transform="translate(150,170)">${o.svg}</g></g>
        <g style="transition:transform .8s cubic-bezier(.3,1.3,.5,1);transform:translateY(${-dy}px)"><path d="M400 170 h100 l-12 16 h-76z" fill="#c7ccd2" stroke="#4a4f55" stroke-width="2"/><path d="M450 156 v14" stroke="#4a4f55" stroke-width="3"/></g>
        <g style="transition:transform .8s;transform:translateY(${-dy * 2}px)">${weights}</g>
        ${T(150, 236, o.name, 15)}${T(450, 236, 'Quả cân: ' + R + ' g', 15)}
        ${T(300, 40, diff === 0 ? '⚖️ Cân thăng bằng!' : diff > 0 ? 'Bên vật nặng hơn: thêm quả cân' : 'Bên quả cân nặng hơn: bớt quả cân', 18, diff === 0 ? '#2e7d32' : '#c2477e')}`);
      return diff;
    }
    function ctrl() {
      L.ctrl.innerHTML = '';
      const r = L.row(); r.innerHTML = '<b style="width:100%">Hộp quả cân (chạm để đặt lên, chạm lần nữa để lấy ra):</b>';
      W.forEach((g, k) => { const b = h(`<button class="btn small ${right.includes(k) ? '' : 'light'} wbtn">${g} g</button>`); b.onclick = () => { beep('tap'); right = right.includes(k) ? right.filter(x => x !== k) : right.concat(k); ctrl(); const d = draw(); if (d === 0) done(); }; r.appendChild(b); });
    }
    function done() {
      const o = objs[oi];
      if (L.ok('bal' + oi, 'Cân thăng bằng! Khối lượng của ' + o.name.toLowerCase() + ' bằng tổng các quả cân: **' + o.g + ' g**.')) {
        setTimeout(() => { if (oi < objs.length - 1) { oi++; right = []; ctrl(); draw(); L.say('Giờ cân **' + objs[oi].name.toLowerCase() + '** nhé!'); } }, 2200);
      }
    }
    draw(); ctrl(); L.say('Đặt **quả cân** lên đĩa bên phải cho đến khi cân **thăng bằng**.');
  };

  /* ===== Bài 6: cân đồng hồ ===== */
  SIM.dialScale = function (L) {
    let zero = 6, placed = false, eye = null; const MAX = 5; // kg, kim lệch 6 vạch lúc đầu
    function draw() {
      const kg = placed ? 1.6 : 0, a = ((kg / MAX) * 300 + zero * 3 - 150);
      const ticks = Array.from({ length: 51 }, (_, k) => { const t = (k / 50 * 300 - 150) * Math.PI / 180; return `<line x1="${300 + Math.sin(t) * 108}" y1="${190 - Math.cos(t) * 108}" x2="${300 + Math.sin(t) * (k % 10 ? 100 : 92)}" y2="${190 - Math.cos(t) * (k % 10 ? 100 : 92)}" stroke="#1f2459" stroke-width="${k % 10 ? 1.5 : 3}"/>${k % 10 === 0 ? T(300 + Math.sin(t) * 78, 196 - Math.cos(t) * 78, k / 10, 16) : ''}`; }).join('');
      L.svg('0 0 600 360', `<rect width="600" height="360" rx="18" fill="#f6f7fb"/>
        <path d="M170 340 L200 70 H400 L430 340z" fill="#e23b3b" stroke="#8a1c1c" stroke-width="3"/><rect x="170" y="40" width="260" height="22" rx="8" fill="#c7ccd2" stroke="#4a4f55" stroke-width="2"/>
        ${placed ? `<g class="drop-in"><path d="M220 40 q-10 -40 30 -50 h100 q40 10 30 50z" fill="#fff3d6" stroke="#9a7a4a" stroke-width="3"/>${T(300, 20, 'Túi gạo', 16, '#7a5a2b')}</g>` : ''}
        <circle cx="300" cy="190" r="120" fill="#fff" stroke="#4a4f55" stroke-width="5"/>${ticks}${T(300, 250, 'kg', 14)}
        <g style="transition:transform 1.2s cubic-bezier(.3,1.5,.5,1);transform-origin:300px 190px;transform:rotate(${a}deg)"><path d="M297 190 L300 86 L303 190z" fill="#e23b3b"/></g><circle cx="300" cy="190" r="8" fill="#2b2d33"/>
        <g id="knob" style="cursor:pointer"><circle cx="300" cy="320" r="14" fill="#2b2d33"/>${T(300, 325, '⟳', 14, '#fff')}</g>${T(370, 326, 'ốc điều chỉnh', 13, '#fff')}
        ${eye !== null ? `<text x="${300 + eye * 130}" y="${eye ? 130 : 330}" font-size="30" text-anchor="middle">👁️</text>` : ''}`);
      $('#knob', L.stage).onclick = () => { if (placed) return; if (zero !== 0) { zero = 0; beep('ok'); draw(); L.ok('zero', 'Bước 2: vặn **ốc điều chỉnh** để kim chỉ đúng **vạch số 0**.'); } };
    }
    draw();
    L.btn('🛍️ Đặt túi gạo lên đĩa cân', () => { if (zero !== 0) { beep('bad'); L.say('Khoan! Kim đang **lệch khỏi vạch 0**. Chạm vào **ốc điều chỉnh** trước nhé, nếu không kết quả sẽ sai.'); return; } placed = true; draw(); L.ok('put', 'Bước 3: đặt vật lên đĩa cân. Kim quay đến một vạch.'); });
    L.btn('👁️ Nhìn xiên', () => { eye = 1; draw(); L.say('Nhìn xiên dễ đọc sai. Mắt phải nhìn **vuông góc** với mặt cân ở đầu kim.'); });
    L.btn('👁️ Nhìn vuông góc', () => { eye = 0; draw(); if (placed && L.ok('eye', 'Bước 4: mắt nhìn **vuông góc** với vạch chia ở đầu kim.')) setTimeout(read, 800); });
    function read() {
      L.say('Bước 5: đọc kết quả. Túi gạo nặng bao nhiêu?');
      shuffle(['1,6 kg', '1,4 kg', '16 kg', '2 kg']).forEach(t => L.btn(t, b => { if (t === '1,6 kg') { b.classList.add('green'); L.ok('read', 'Đúng: túi gạo nặng **1,6 kg**.'); } else { beep('bad'); b.disabled = true; } }));
    }
    L.say('Kim cân đang **lệch khỏi số 0**. Hãy làm theo đúng các bước dùng cân đồng hồ.');
  };

  /* ===== Bài 9: tính chất của đường và muối ===== */
  SIM.sugarSalt = function (L) {
    let s1 = 0, s2 = 0, heat = 0, iv = null;
    function draw() {
      const crys = (x, n, col) => Array.from({ length: n }, (_, k) => `<rect x="${x + (k * 13) % 60}" y="${282 - Math.floor(k / 5) * 6}" width="6" height="6" fill="${col}" stroke="#bbb"/>`).join('');
      const cup = (x, s, nm) => `<g>${glass(x, 180, 100, 120, .7)}${s === 1 ? crys(x + 20, 10, '#fff') : ''}${s === 2 ? `<g class="fade">${crys(x + 20, 3, '#fff')}</g>` : ''}${T(x + 50, 330, nm, 15)}</g>`;
      const sugarCol = ['#ffffff', '#fff1b8', '#e8b050', '#a0601e', '#3a1e08'][Math.min(4, Math.floor(heat / 3))];
      const bowl = (x, nm, inner) => `<g><path d="M${x - 70} 160 q70 60 140 0z" fill="#fff" stroke="#9aa0a6" stroke-width="3"/>${inner}${heat ? lamp(x, 250, iv !== null) : lamp(x, 250, false)}<path d="M${x - 50} 180 L${x - 34} 220 M${x + 50} 180 L${x + 34} 220" stroke="#6c727a" stroke-width="4"/>${T(x, 120, nm, 15)}</g>`;
      const saltIn = Array.from({ length: 12 }, (_, k) => `<rect class="${heat > 2 ? 'jump' : ''}" style="animation-delay:${k * .13}s" x="${380 + (k * 11) % 60 - 30}" y="${168 + (k % 3) * 4}" width="6" height="6" fill="#fff" stroke="#bbb"/>`).join('');
      const sugarIn = `<path d="M${520 - 55} 166 q55 40 110 0z" fill="${sugarCol}"/>${heat > 8 ? `<g class="rise"><path d="M505 140 q-10 -20 0 -40 M530 140 q-10 -20 0 -40" stroke="#8a8a8a" stroke-width="6" fill="none" opacity=".5"/></g>` : ''}`;
      L.svg('0 0 640 350', `<rect width="640" height="350" rx="18" fill="#f6f7fb"/>${cup(20, s1, 'Cốc 1: muối')}${cup(160, s2, 'Cốc 2: đường')}
        <line x1="300" y1="20" x2="300" y2="330" stroke="#e3e6f3" stroke-width="3"/>${bowl(380, 'Bát muối', saltIn)}${bowl(520, 'Bát đường', sugarIn)}
        ${heat > 2 ? T(380, 100, 'lách tách!', 14, '#c2477e') : ''}`);
    }
    draw();
    L.btn('🥄 Cho muối, đường vào nước', b => { s1 = s2 = 1; draw(); b.disabled = true; L.say('Đã cho mỗi cốc một thìa. Giờ **khuấy đều** nhé!'); });
    L.btn('🌀 Khuấy đều', () => { if (!s1) { L.say('Cho muối và đường vào cốc trước đã.'); return; } s1 = s2 = 2; draw(); setTimeout(() => { s1 = s2 = 3; draw(); L.ok('dissolve', 'Muối và đường đều **tan** trong nước, nước vẫn trong suốt. Tính tan là **tính chất vật lí**.'); }, 1500); });
    L.btn('🔥 Đun nóng hai bát', b => {
      if (iv) return; b.disabled = true; heat = 1;
      iv = setInterval(() => { heat++; draw(); if (heat === 3) L.say('Bát muối nổ **lách tách**, muối vẫn trắng. Bát đường đang **chảy lỏng**...'); if (heat === 9) L.say('Đường chuyển **nâu đen**, bốc khói!'); if (heat >= 14) { clearInterval(iv); iv = null; draw(); L.ok('heat', 'Muối vẫn là muối. Còn đường đã biến thành **chất khác** (than đen): đó là **tính chất hoá học** của đường.'); } }, 450);
    });
    L.say('Làm thí nghiệm với **muối ăn** và **đường** nhé!');
  };

  /* ===== Bài 10: nén chất rắn, lỏng, khí ===== */
  SIM.syringe = function (L) {
    const st = { wood: 0, water: 0, air: 0 };
    function draw() {
      const syr = (x, fill, push, nm) => `<g transform="translate(${x},0)"><rect x="0" y="80" width="60" height="200" rx="6" fill="#fff" stroke="#5b8fb0" stroke-width="3"/>
        ${fill === 'water' ? `<rect x="3" y="${100 + push}" width="54" height="${177 - push}" fill="#7cc4f5" opacity=".7"/>` : `<g>${Array.from({ length: 10 }, (_, k) => `<circle class="jig" cx="${12 + (k * 17) % 40}" cy="${110 + push + ((k * 37) % (160 - push))}" r="4" fill="#bbb"/>`).join('')}</g>`}
        <rect x="-6" y="${88 + push}" width="72" height="12" rx="4" fill="#4a4f55" style="transition:all .8s"/><rect x="24" y="${10 + push}" width="12" height="80" fill="#8e949c" style="transition:all .8s"/><rect x="6" y="${4 + push}" width="48" height="10" rx="4" fill="#4a4f55"/>
        <rect x="24" y="280" width="12" height="16" fill="#e23b3b"/>${T(30, 320, nm, 15)}</g>`;
      L.svg('0 0 600 340', `<rect width="600" height="340" rx="18" fill="#f6f7fb"/>
        <g transform="translate(40,0)"><rect x="${20 + st.wood * 0}" y="170" width="100" height="60" rx="4" fill="#c99a6a" stroke="#7a5a2b" stroke-width="3"/><path d="M30 186 h80 M30 200 h80 M30 214 h80" stroke="#a8743e" stroke-width="2"/>
          ${st.wood ? `<g>${T(-2, 205, '👉', 30)}${T(144, 205, '👈', 30)}</g>` : ''}${T(70, 320, 'Miếng gỗ', 15)}</g>
        ${syr(260, 'water', st.water ? 4 : 0, 'Nước màu')}${syr(440, 'air', st.air ? 90 : 0, 'Không khí')}`);
    }
    draw();
    L.btn('✊ Ấn hai đầu miếng gỗ', () => { st.wood = 1; draw(); L.ok('wood', 'Miếng gỗ (chất **rắn**) **không bị ép** lại: rất khó nén, có **hình dạng cố định**.'); });
    L.btn('💧 Ấn pít-tông xi-lanh nước', () => { st.water = 1; draw(); L.ok('water', 'Pít-tông gần như **không đi xuống**: chất **lỏng** rất khó nén.'); });
    L.btn('💨 Ấn pít-tông xi-lanh không khí', () => { st.air = 1; draw(); L.ok('air', 'Pít-tông đi xuống **nhiều**: chất **khí dễ bị nén** vì các hạt ở xa nhau.'); });
    L.say('Đầu xi-lanh đã được **bịt kín**. Thử ấn từng vật xem có bị nén không nhé!');
  };

  /* ===== Bài 10: đun nóng nước đá, theo dõi nhiệt độ ===== */
  SIM.heatCurve = function (L) {
    let t = 0, T0 = -5, temp = -5, ice = 1, iv = null, pts = [[0, -5]], melted = false, boiled = false; const rows = [];
    function stepSim() {
      t++;
      if (temp < 0) temp = Math.min(0, temp + 1.6);
      else if (ice > 0) { ice = Math.max(0, ice - .14); temp = 0; }
      else if (temp < 100) temp = Math.min(100, temp + 9);
      else temp = 100;
      pts.push([t, temp]);
      if (t % 2 === 0) rows.push([t / 2, temp, ice > 0 && temp <= 0 ? (ice > .9 ? 'Rắn' : 'Rắn và lỏng') : temp >= 100 ? 'Lỏng, đang sôi' : 'Lỏng']);
      if (!melted && ice === 0) { melted = true; L.ok('melt', 'Trong lúc nước đá **nóng chảy**, nhiệt độ **giữ nguyên ở 0 °C**!'); }
      if (!boiled && temp >= 100 && pts.filter(p => p[1] >= 100).length > 4) { boiled = true; L.ok('boil', 'Nước **sôi**: bọt khí nổi lên, vỡ tung trên mặt nước. Nhiệt độ **giữ nguyên ở 100 °C**.'); clearInterval(iv); iv = null; }
      draw();
    }
    function draw() {
      const gx = t2 => 330 + t2 * 6.2, gy = c => 280 - (c + 10) * 2.1;
      const path = pts.map((p, i) => (i ? 'L' : 'M') + gx(p[0]).toFixed(1) + ' ' + gy(p[1]).toFixed(1)).join(' ');
      const boiling = temp >= 100;
      const cubes = ice > 0 ? Array.from({ length: 5 }, (_, k) => `<rect x="${110 + (k % 3) * 26}" y="${210 + Math.floor(k / 3) * 26 + (1 - ice) * 20}" width="${22 * ice + 4}" height="${22 * ice + 4}" rx="4" fill="#e9f6ff" stroke="#9ccaf9" stroke-width="2"/>`).join('') : '';
      const bub = boiling ? `<g>${Array.from({ length: 8 }, (_, k) => `<circle class="bubup" style="animation-delay:${k * .2}s" cx="${105 + (k * 17) % 80}" cy="260" r="${3 + k % 3}" fill="#fff" opacity=".8"/>`).join('')}</g>` : '';
      const merc = 280 - (temp + 10) * 1.6;
      L.svg('0 0 680 340', `<rect width="680" height="340" rx="18" fill="#f6f7fb"/>
        <rect x="95" y="${ice > 0 && temp <= 0 && ice > .9 ? 220 : 200}" width="110" height="${ice > .9 && temp <= 0 ? 70 : 90}" fill="#9ccaf9" opacity="${ice > .9 && temp < 0 ? .15 : .55}"/>${cubes}${bub}
        <path d="M90 120 V290 H210 V120" fill="none" stroke="#5b8fb0" stroke-width="4"/>
        <rect x="186" y="40" width="12" height="240" rx="6" fill="#fff" stroke="#5b8fb0" stroke-width="2"/><rect x="189" y="${merc}" width="6" height="${284 - merc}" fill="#e23b3b" style="transition:all .3s"/><circle cx="192" cy="282" r="9" fill="#e23b3b"/>
        <rect x="80" y="292" width="140" height="8" fill="#6c727a"/>${lamp(150, 336, !!iv)}
        ${T(150, 30, 'Nhiệt kế: ' + Math.round(temp) + ' °C', 18, '#c0392b')}
        <line x1="330" y1="40" x2="330" y2="290" stroke="#1f2459" stroke-width="2"/><line x1="330" y1="${gy(0)}" x2="660" y2="${gy(0)}" stroke="#1f2459" stroke-width="2"/>
        ${[0, 50, 100].map(c => `${T(318, gy(c) + 5, c, 12, '#1f2459', 'end')}<line x1="326" y1="${gy(c)}" x2="660" y2="${gy(c)}" stroke="#e3e6f3" stroke-width="1"/>`).join('')}${T(495, 312, 'thời gian (phút)', 13)}${T(345, 34, '°C', 13)}
        <path d="${path}" fill="none" stroke="#c2477e" stroke-width="4" stroke-linejoin="round"/>
        ${melted ? T(400, gy(0) - 10, 'nóng chảy: 0 °C', 12, '#3b7be3', 'start') : ''}${boiled ? T(560, gy(100) - 10, 'sôi: 100 °C', 12, '#c0392b') : ''}`);
      const tb = $('.vtable', L.ctrl); if (tb) tb.innerHTML = `<tr><th>Phút</th><th>Nhiệt độ</th><th>Thể của nước</th></tr>` + rows.slice(-6).map(r => `<tr><td>${r[0]}</td><td>${Math.round(r[1])} °C</td><td>${r[2]}</td></tr>`).join('');
    }
    L.btn('🔥 Bật đèn cồn và theo dõi', b => { if (iv) { clearInterval(iv); iv = null; b.textContent = '🔥 Tiếp tục đun'; draw(); return; } iv = setInterval(stepSim, 380); b.textContent = '⏸️ Tạm dừng'; draw(); L.say('Đang đun... Theo dõi **nhiệt kế** và **đồ thị** nhé!'); });
    L.ctrl.appendChild(h('<table class="result vtable"></table>'));
    draw(); L.say('Trong cốc có **nước đá** ở −5 °C. Bật đèn cồn và quan sát nhiệt độ thay đổi thế nào.');
  };

  /* ===== Bài 11: hơi nước trong không khí + nến cháy trong cốc úp ===== */
  SIM.candleJar = function (L) {
    let mode = 0;
    L.tabs(['💧 Hơi nước', '🕯️ Nến và oxygen'], i => { mode = i; L.ctrl.innerHTML = ''; i ? candle() : vapor(); });
    function vapor() {
      let wait = 0;
      const draw = () => {
        const tube = (x, nm, ice) => `<g transform="translate(${x},40)"><rect x="0" y="40" width="70" height="200" rx="35" fill="#fff" stroke="#5b8fb0" stroke-width="3"/><rect x="3" y="140" width="64" height="98" rx="30" fill="#f48aa6" opacity=".6"/><rect x="-4" y="26" width="78" height="22" rx="6" fill="#8a5a2b"/>
          ${ice ? [0, 1, 2].map(k => `<rect x="${12 + k * 16}" y="${120 + k * 10}" width="16" height="16" rx="3" fill="#e9f6ff" stroke="#9ccaf9"/>`).join('') : ''}
          ${ice && wait ? Array.from({ length: 14 }, (_, k) => `<circle cx="${k % 2 ? -2 : 72}" cy="${70 + k * 12}" r="${3 + (k % 3)}" fill="#9ccaf9" stroke="#5b8fb0" stroke-width="1" class="drop-in" style="animation-delay:${k * .08}s"/>`).join('') : ''}${T(35, 270, nm, 16)}</g>`;
        L.svg('0 0 600 340', `<rect width="600" height="340" rx="18" fill="#f6f7fb"/>${tube(150, 'Ống A (có đá)', true)}${tube(380, 'Ống B', false)}${wait ? T(300, 40, 'Mặt ngoài ống A đọng nước!', 18, '#3b7be3') : ''}`);
      };
      draw();
      L.btn('⏳ Chờ vài phút', b => { wait = 1; draw(); b.disabled = true; L.ok('vapor', 'Hơi nước trong **không khí** gặp thành ống A lạnh nên **ngưng tụ** thành giọt nước. Vậy không khí có **hơi nước**.'); });
      L.say('Ống A có **nước đá**, ống B không có. Bấm chờ và quan sát mặt ngoài hai ống.');
    }
    function candle() {
      let lit = false, cov = false, f = 1, lvl = 0;
      const draw = () => {
        const cupY = cov ? 70 : -150, top = 90, bot = 290, hgt = bot - top;
        L.svg('0 0 600 340', `<rect width="600" height="340" rx="18" fill="#f6f7fb"/>
          <rect x="130" y="210" width="340" height="100" rx="10" fill="#d6efff" stroke="#5b8fb0" stroke-width="3"/><rect x="130" y="210" width="340" height="12" fill="#bfe3fb"/>
          ${cov ? `<rect x="226" y="${bot - lvl * hgt}" width="148" height="${lvl * hgt}" fill="#bfe3fb" style="transition:all .5s"/>` : ''}
          <rect x="285" y="240" width="30" height="30" rx="4" fill="#4a4f55"/><rect x="291" y="170" width="18" height="74" rx="3" fill="#fff8ec" stroke="#c9b27a" stroke-width="2"/><path d="M300 170 v-8" stroke="#2b2d33" stroke-width="2"/>
          ${lit && f > 0 ? `<g class="flame" style="transform-origin:300px 162px;transform:scale(${f})"><path d="M300 120 q-14 18 -9 32 q4 9 9 9 q5 0 9 -9 q5 -14 -9 -32z" fill="#ffb238"/><path d="M300 136 q-6 9 -4 16 q2 4 4 4 q2 0 4 -4 q2 -7 -4 -16z" fill="#fff3a0"/></g>` : ''}
          ${!lit || f > 0 ? '' : `<g class="rise"><path d="M300 160 q-8 -14 0 -28 q8 -14 0 -28" stroke="#9aa0a6" stroke-width="3" fill="none"/></g>`}
          <g style="transition:transform 1.4s ease-in-out;transform:translateY(${cupY - 70}px)"><path d="M224 ${bot} V${top} H376 V${bot}" fill="#e9f6ff" fill-opacity=".25" stroke="#5b8fb0" stroke-width="5"/>
            ${[1, 2, 3, 4, 5].map(k => `<line x1="376" y1="${bot - k * hgt / 5}" x2="392" y2="${bot - k * hgt / 5}" stroke="#1f2459" stroke-width="2"/>${T(404, bot - k * hgt / 5 + 5, k, 13)}`).join('')}</g>
          ${T(300, 34, !lit ? 'Nến chưa cháy' : !cov ? 'Nến đang cháy' : f > 0 ? 'Oxygen trong cốc đang hết dần...' : 'Nến tắt! Nước dâng lên khoảng 1/5 cốc', 18)}`);
      };
      draw();
      L.btn('🔥 Châm lửa nến', () => { lit = true; draw(); });
      L.btn('🥛 Úp cốc lên nến', b => {
        if (!lit) { L.say('Châm lửa nến trước đã!'); return; } cov = true; b.disabled = true; draw();
        const iv = setInterval(() => { f = Math.max(0, f - .1); lvl = (1 - f) * .2; draw(); if (f === 0) { clearInterval(iv); L.ok('candle', 'Nến **tắt** khi oxygen trong cốc **hết**. Nước dâng lên khoảng **1/5** cốc: oxygen chiếm khoảng **1/5** thể tích không khí, tức khoảng **21%**.'); } }, 500);
      });
      L.say('Châm nến trong chậu nước vôi trong, rồi **úp cốc** lên nến.');
    }
    $$('.vtabs .btn', L.ui.parentNode)[0].click();
  };
})();
