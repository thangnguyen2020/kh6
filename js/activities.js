/* Học KHTN 6 cùng Bông – trình chạy bài học và các loại hoạt động dùng chung cho mọi bài */
(function () {
  'use strict';
  const A = window.App, { $, $$, h, esc, fmt, shuffle, beep, Voice } = A;

  /* Lời Bông + tiêu đề cho mỗi hoạt động */
  function head(box, title, text) {
    const el = h(`<div><h2>${fmt(title || '')}</h2><div class="say">${A.bongImg('small bob')}<div class="bubble"><span class="txt">${fmt(text || '')}</span><button class="speak">🔊</button></div></div></div>`);
    const say = t => { $('.txt', el).innerHTML = fmt(t); if (A.db.settings.autoRead) Voice.speak(t); };
    $('.speak', el).onclick = () => Voice.speak($('.txt', el).textContent);
    box.appendChild(el);
    if (text && A.db.settings.autoRead) setTimeout(() => Voice.speak(text), 250);
    return { el, say };
  }
  function nextBtn(box, label, fn) {
    const b = h(`<div class="stepnav"><span></span><button class="btn green">${label || 'Tiếp ➡️'}</button></div>`);
    $('button', b).onclick = () => { beep('tap'); fn(); }; box.appendChild(b); b.scrollIntoView({ behavior: 'smooth', block: 'end' }); return b;
  }

  const Act = {};

  /* ===== 1. Truyện kể có hoạt hình ===== */
  Act.story = function (box, step, ctx) {
    let i = 0;
    const wrap = h(`<div><div class="scene"></div><div class="say" style="margin-top:14px">${A.bongImg('small')}<div class="bubble"><span class="txt"></span><button class="speak">🔊</button></div></div><div class="choices" style="display:none"></div>
      <div class="stepnav"><button class="btn light" id="prev">⬅️</button><span class="muted" id="cnt"></span><button class="btn green" id="next">Tiếp ➡️</button></div></div>`);
    box.appendChild(wrap);
    const sc = $('.scene', wrap), txt = $('.txt', wrap), ch = $('.choices', wrap);
    $('.speak', wrap).onclick = () => Voice.speak(txt.textContent);
    function show() {
      const s = step.scenes[i];
      sc.style.background = s.bg; sc.innerHTML = '';
      if (s.caption) sc.appendChild(h(`<div class="caption">${fmt(s.caption)}</div>`));
      if (s.rocket) sc.appendChild(h('<div class="rocket">🚀</div>'));
      if (s.timeline) sc.appendChild(h(`<div class="timeline">${s.timeline.map((t, k) => `<span class="t" style="animation:pop .5s ${k * .4}s both">${esc(t)}</span>`).join('<span>➡️</span>')}</div>`));
      else if (s.art) sc.appendChild(h(`<div class="art">${s.art.map(a => `<span>${a}</span>`).join('')}</div>`));
      txt.innerHTML = fmt(s.text); $('#cnt', wrap).textContent = (i + 1) + ' / ' + step.scenes.length;
      $('#prev', wrap).style.visibility = i ? 'visible' : 'hidden';
      ch.style.display = 'none'; ch.innerHTML = ''; $('#next', wrap).disabled = false;
      if (s.ask) {
        $('#next', wrap).disabled = true; ch.style.display = 'grid';
        s.ask.options.forEach(o => { const b = h(`<button class="choice">${esc(o)}</button>`); b.onclick = () => { $$('.choice', ch).forEach(x => x.classList.remove('picked')); b.classList.add('picked'); beep('ok'); txt.innerHTML = fmt(s.ask.reply); Voice.speak(s.ask.reply); $('#next', wrap).disabled = false; A.log('Chọn tên thời đại: ' + o); }; ch.appendChild(b); });
      }
      $('#next', wrap).textContent = i === step.scenes.length - 1 ? 'Xong chặng ⭐' : 'Tiếp ➡️';
      if (A.db.settings.autoRead) Voice.speak(s.text);
    }
    $('#prev', wrap).onclick = () => { if (i > 0) { i--; show(); } };
    $('#next', wrap).onclick = () => { beep('tap'); if (i < step.scenes.length - 1) { i++; show(); } else ctx.done({}); };
    show();
  };

  /* ===== 2. Chọn vật liệu cho đồ vật ===== */
  const SVG = {
    table: '<svg viewBox="0 0 80 80"><rect x="6" y="22" width="68" height="10" rx="3" fill="#b5784a"/><rect x="12" y="32" width="7" height="38" fill="#8d5a33"/><rect x="61" y="32" width="7" height="38" fill="#8d5a33"/><rect x="22" y="32" width="36" height="5" fill="#9b6a40"/></svg>',
    glass: '<svg viewBox="0 0 80 80"><path d="M22 10h36l-5 60H27z" fill="#e3f4ff" stroke="#9ccaf9" stroke-width="3"/><path d="M26 38h28l-2 28H28z" fill="#bfe3fb"/></svg>',
    basin: '<svg viewBox="0 0 80 80"><ellipse cx="40" cy="28" rx="34" ry="9" fill="#5fb6e8"/><path d="M6 28q4 34 34 34t34-34" fill="#3aa0dd"/><ellipse cx="40" cy="28" rx="28" ry="6" fill="#a8dbf7"/></svg>'
  };
  Act.pickMaterial = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    let sel = null, first = 0, done = 0; const tried = {};
    const grid = h('<div class="objects"></div>'), bar = h('<div class="tagbar"></div>');
    step.items.forEach(it => {
      const o = h(`<button class="obj"><div class="ic">${it.svg ? SVG[it.svg] : it.icon}</div><div class="nm">${esc(it.name)}</div><div class="ans"></div></button>`);
      o.onclick = () => { if (o.classList.contains('ok')) return; $$('.obj', grid).forEach(x => x.classList.remove('on')); o.classList.add('on'); sel = { it, o }; beep('tap'); H.say(it.name + ' làm bằng vật liệu gì?'); };
      grid.appendChild(o);
    });
    step.materials.forEach(m => {
      const t = h(`<button class="tag">${esc(m)}</button>`);
      t.onclick = () => {
        if (!sel) { H.say('Chạm vào một đồ dùng trước nhé!'); return; }
        const { it, o } = sel;
        if (m === it.answer) {
          o.classList.remove('on'); o.classList.add('ok'); $('.ans', o).textContent = '✅ ' + m; beep('ok');
          if (!tried[it.name]) first++; A.right('pm_' + it.name); sel = null; done++;
          H.say('Đúng rồi! ' + it.name + ' làm bằng ' + m.toLowerCase() + '.');
          if (done === step.items.length) { setTimeout(() => { H.say(step.outro); nextBtn(box, 'Tiếp ➡️', () => ctx.done({ score: first, total: step.items.length })); }, 900); }
        } else { tried[it.name] = 1; o.classList.add('wrong'); setTimeout(() => o.classList.remove('wrong'), 400); beep('bad'); A.mistake('pm_' + it.name, it.name + ' làm bằng vật liệu gì?', m, ctx.lessonId); H.say('Chưa đúng, thử lại nhé! Nhìn kĩ ' + it.name.toLowerCase() + ' xem.'); }
      };
      bar.appendChild(t);
    });
    box.appendChild(grid); box.appendChild(bar);
  };

  /* ===== 3. Thí nghiệm ảo: dẫn điện ===== */
  Act.circuitLab = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    const lab = h(`<div class="lab"><div class="labbox">
      <svg viewBox="0 0 400 270">
        <path d="M70 140 V40 H330 V230 H232 M168 230 H70 V170" fill="none" stroke="#c0392b" stroke-width="5" stroke-linejoin="round"/>
        <g><rect x="50" y="140" width="40" height="30" rx="4" fill="#1f2459"/><rect x="62" y="134" width="16" height="7" fill="#1f2459"/><text x="70" y="161" font-size="14" fill="#fff" text-anchor="middle" font-weight="bold">PIN</text></g>
        <g id="bulb"><circle id="glass" cx="200" cy="40" r="22" fill="#eef2f7" stroke="#8d93b8" stroke-width="3"/><path d="M192 44 q8 -14 16 0" stroke="#8d93b8" stroke-width="2" fill="none"/>
          <g id="rays" opacity="0" stroke="#f2b705" stroke-width="4" stroke-linecap="round"><line x1="200" y1="4" x2="200" y2="-8"/><line x1="168" y1="16" x2="158" y2="8"/><line x1="232" y1="16" x2="242" y2="8"/></g></g>
        <g><circle cx="330" cy="110" r="5" fill="#1f2459"/><line id="sw" x1="330" y1="110" x2="330" y2="150" stroke="#1f2459" stroke-width="5" stroke-linecap="round"/><circle cx="330" cy="150" r="5" fill="#1f2459"/></g>
        <text x="345" y="135" font-size="13" fill="#4a4f86">Công tắc</text><text x="200" y="84" font-size="13" fill="#4a4f86" text-anchor="middle">Bóng đèn</text>
        <g id="clL"><path d="M168 230 l14 -8 v16 z" fill="#555"/></g><g id="clR"><path d="M232 230 l-14 -8 v16 z" fill="#555"/></g>
        <text x="200" y="262" font-size="13" fill="#4a4f86" text-anchor="middle">Hai chiếc kẹp</text>
      </svg>
      <div id="slot" style="position:absolute;left:50%;top:79%;transform:translate(-50%,-50%);font-size:44px"></div></div>
      <div><div class="center"><button class="btn pink" id="test">🔧 Kiểm tra dụng cụ</button></div>
      <div id="pred" class="row" style="justify-content:center;margin:10px 0;display:none"></div>
      <div class="tray" id="tray" style="margin-top:10px;opacity:.4;pointer-events:none"></div>
      <table class="result"><thead><tr><th>Vật liệu</th><th>Đèn sáng hay không?</th><th>Dẫn điện hay không?</th></tr></thead><tbody></tbody></table></div></div>`);
    box.appendChild(lab);
    const svg = $('svg', lab);
    function light(on) { $('#glass', svg).setAttribute('fill', on ? '#ffe066' : '#eef2f7'); $('#rays', svg).setAttribute('opacity', on ? 1 : 0); $('#bulb', svg).classList.toggle('glow', on); }
    function sw(on) { $('#sw', svg).setAttribute('x2', on ? 330 : 355); $('#sw', svg).setAttribute('y2', on ? 150 : 140); }
    function clamp(close) { $('#clL', svg).setAttribute('transform', close ? 'translate(24,0)' : ''); $('#clR', svg).setAttribute('transform', close ? 'translate(-24,0)' : ''); }
    sw(false);
    let right = 0, count = 0, busy = false;
    $('#test', lab).onclick = () => {
      clamp(true); sw(true); setTimeout(() => { light(true); beep('ok'); H.say('Đèn sáng! Bộ dụng cụ hoạt động tốt. Giờ lần lượt chọn từng đồ vật kẹp vào hai chiếc kẹp nhé.'); }, 500);
      setTimeout(() => { light(false); clamp(false); sw(false); $('#test', lab).style.display = 'none'; const t = $('#tray', lab); t.style.opacity = 1; t.style.pointerEvents = 'auto'; }, 2200);
    };
    step.items.forEach(it => {
      const b = h(`<button class="tool"><span class="ic">${it.icon}</span>${esc(it.name)}</button>`);
      b.onclick = () => {
        if (busy || b.classList.contains('used')) return; busy = true; beep('tap');
        $('#slot', lab).textContent = it.icon; light(false); sw(false);
        H.say('Kẹp ' + it.name.toLowerCase() + ' vào. ' + A.profile().name + ' đoán xem: đèn sẽ sáng hay không sáng?');
        const pr = $('#pred', lab); pr.style.display = 'flex'; pr.innerHTML = '';
        [['💡 Đèn sáng', true], ['⚫ Không sáng', false]].forEach(([t, v]) => {
          const x = h(`<button class="btn light small">${t}</button>`);
          x.onclick = () => {
            pr.style.display = 'none'; sw(true);
            setTimeout(() => {
              light(it.conducts); const ok = v === it.conducts; count++;
              if (ok) { right++; beep('ok'); A.right('cl_' + it.mat); } else { beep('bad'); A.mistake('cl_' + it.mat, it.mat + ' có dẫn điện không?', v ? 'Đoán: đèn sáng' : 'Đoán: không sáng', ctx.lessonId); }
              H.say((ok ? 'Đoán đúng! ' : 'Ồ, chưa đúng! ') + (it.conducts ? 'Đèn sáng: ' + it.mat.toLowerCase() + ' dẫn điện.' : 'Đèn không sáng: ' + it.mat.toLowerCase() + ' không dẫn điện.'));
              $('tbody', lab).appendChild(h(`<tr><td>${it.icon} ${esc(it.mat)}</td><td>${it.conducts ? '💡 Sáng' : '⚫ Không sáng'}</td><td><b>${it.conducts ? 'Dẫn điện' : 'Không dẫn điện'}</b></td></tr>`));
              b.classList.add('used'); busy = false;
              if (count === step.items.length) setTimeout(() => {
                if (right === count) A.award('electric');
                H.say(step.outro); nextBtn(box, 'Tiếp ➡️', () => ctx.done({ score: right, total: count }));
              }, 2200);
            }, 500);
          };
          pr.appendChild(x);
        });
      };
      $('#tray', lab).appendChild(b);
    });
  };

  /* ===== 4. Thí nghiệm ảo: dẫn nhiệt ===== */
  Act.heatLab = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    const n = step.spoons.length;
    const lab = h(`<div class="lab"><div class="labbox"><svg viewBox="0 0 400 300"></svg>
      <div class="center"><div class="thermo" id="th"></div><p style="color:#c0392b;font-weight:800;font-size:17px;margin:4px 0">⚠️ ${esc(step.safety)}</p></div></div>
      <div><div class="center"><button class="btn pink" id="wait">⏳ Đặt thìa và chờ</button></div>
      <p class="muted center" id="hint" style="font-size:17px"></p>
      <table class="result"><thead><tr><th>Vật liệu</th><th>Nước nóng</th><th>Nước đá</th><th>Dẫn nhiệt</th></tr></thead><tbody>
      ${step.spoons.map((s, k) => `<tr><td><b>${esc(s.mat)}</b></td><td id="h${k}">?</td><td id="c${k}">?</td><td id="g${k}">?</td></tr>`).join('')}</tbody></table>
      <div id="q"></div></div></div>`);
    box.appendChild(lab);
    const svg = $('svg', lab);
    let mode = 'hot', ready = false; const felt = { hot: {}, cold: {} };
    function draw(t) {
      const hot = mode === 'hot';
      let s = `<defs><linearGradient id="hg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e74c3c"/><stop offset="1" stop-color="#f39c12"/></linearGradient><linearGradient id="cg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3498db"/><stop offset="1" stop-color="#a5d8ff"/></linearGradient></defs>`;
      step.spoons.forEach((sp, k) => {
        const x = 120 + k * 52, fx = felt[mode][k] !== undefined;
        const tip = ready && sp.good ? (hot ? 'url(#hg)' : 'url(#cg)') : sp.color;
        s += `<g><rect x="${x - 7}" y="${30 + (k % 2) * 8}" width="14" height="170" rx="7" fill="${tip}" stroke="#1f2459" stroke-width="2"/>
          <ellipse cx="${x}" cy="210" rx="14" ry="20" fill="${sp.color}" stroke="#1f2459" stroke-width="2"/>
          <text x="${x}" y="${22 + (k % 2) * 8}" font-size="13" text-anchor="middle" font-weight="bold" fill="#1f2459">${esc(sp.mat)}</text>
          ${fx ? `<text x="${x}" y="120" font-size="22" text-anchor="middle">${felt[mode][k] ? (hot ? '🔥' : '🧊') : '😐'}</text>` : ''}</g>`;
      });
      s += `<path d="M60 170 H340 Q330 285 200 285 Q70 285 60 170Z" fill="#fbfaf6" stroke="#1f2459" stroke-width="3"/>
        <path d="M70 192 H330 Q318 270 200 272 Q82 270 70 192Z" fill="${hot ? '#ffd1c4' : '#d6efff'}" opacity=".9"/>`;
      if (hot) for (let k = 0; k < 4; k++) s += `<path d="M${110 + k * 60} 160 q-10 -15 0 -30 q10 -15 0 -30" stroke="#bbb" stroke-width="3" fill="none" opacity=".7"><animate attributeName="opacity" values=".2;.8;.2" dur="${2 + k * .3}s" repeatCount="indefinite"/></path>`;
      else for (let k = 0; k < 5; k++) s += `<rect x="${95 + k * 45}" y="${200 + (k % 2) * 18}" width="24" height="22" rx="4" fill="#ecf8ff" stroke="#9ccaf9" stroke-width="2"/>`;
      step.spoons.forEach((sp, k) => { s += `<rect class="spoon-btn" data-k="${k}" x="${120 + k * 52 - 24}" y="10" width="48" height="170" fill="transparent" style="cursor:pointer"/>`; });
      svg.innerHTML = s;
      $('#th', lab).innerHTML = hot ? 'Nước nóng: <span class="num">90 °C</span> · <span class="num">2/3</span> bát' : 'Nước đá 🧊';
      $$('.spoon-btn', svg).forEach(g => g.addEventListener('click', () => feel(+g.dataset.k)));
    }
    function feel(k) {
      if (!ready) { H.say('Bấm nút chờ trước đã nhé!'); return; }
      const sp = step.spoons[k], hot = mode === 'hot'; felt[mode][k] = sp.good;
      beep(sp.good ? 'ok' : 'tap');
      const res = sp.good ? (hot ? 'Nóng hơn rõ!' : 'Lạnh hơn rõ!') : 'Không nhận thấy thay đổi nhiều';
      H.say('Cán thìa ' + sp.mat.toLowerCase() + ': ' + res);
      $('#' + (hot ? 'h' : 'c') + k, lab).innerHTML = sp.good ? (hot ? '🔥 Nóng hơn' : '🧊 Lạnh hơn') : '😐 Không thấy thay đổi';
      draw();
      if (Object.keys(felt[mode]).length === n) {
        if (hot) setTimeout(() => { H.say('Giờ lặp lại thí nghiệm, nhưng thay nước nóng bằng nước đá nhé!'); const b = $('#wait', lab); b.style.display = ''; b.textContent = '🧊 Thay bằng nước đá và chờ'; mode = 'cold'; ready = false; draw(); }, 1500);
        else setTimeout(ask, 1300);
      }
    }
    $('#wait', lab).onclick = () => {
      const b = $('#wait', lab); b.style.display = 'none'; let sec = 0;
      const iv = setInterval(() => { sec += 10; $('#hint', lab).innerHTML = '⏱️ Đã chờ <span class="num">' + Math.floor(sec / 60) + ' phút ' + (sec % 60) + ' giây</span> (tua nhanh)'; if (sec >= 150) { clearInterval(iv); ready = true; draw(); $('#hint', lab).textContent = 'Chạm vào cán từng chiếc thìa để cảm nhận!'; H.say('Đã khoảng 2 đến 3 phút rồi. Chạm vào cán từng chiếc thìa để cảm nhận nhé!'); } }, 180);
    };
    function ask() {
      step.spoons.forEach((s, k) => $('#g' + k, lab).innerHTML = s.good ? '<b>Tốt</b>' : 'Kém');
      const q = step.question; H.say(q.q);
      const c = h('<div class="choices"></div>');
      q.options.forEach(o => {
        const b = h(`<button class="choice">${esc(o)}</button>`);
        b.onclick = () => {
          if (o === q.answer) { b.classList.add('right'); beep('ok'); A.right('hl_good'); H.say(step.outro); nextBtn(box, 'Tiếp ➡️', () => ctx.done({ score: 1, total: 1 })); $$('.choice', c).forEach(x => x.disabled = true); }
          else { b.classList.add('wrong'); beep('bad'); A.mistake('hl_good', 'Vật liệu nào dẫn nhiệt tốt?', o, ctx.lessonId); H.say('Chưa đúng. Nhìn lại bảng kết quả xem chiếc thìa nào nóng lên rõ nhất?'); }
        };
        c.appendChild(b);
      });
      $('#q', lab).appendChild(c);
    }
    draw();
  };

  /* ===== 5. Thẻ lật tính chất ===== */
  Act.flipCards = function (box, step, ctx) {
    head(box, step.title, step.intro);
    const g = h('<div class="flips"></div>'); const seen = new Set();
    step.cards.forEach((c, k) => {
      const f = h(`<button class="flip"><div class="in"><div class="f"><div class="ic">${c.icon}</div><div class="nm">${esc(c.name)}</div><div class="muted" style="font-size:15px">Chạm để lật</div></div>
        <div class="b"><div><b>${esc(c.name)}</b> – <b>Tính chất:</b> ${esc(c.props)}</div><div style="margin-top:6px"><b>Ứng dụng:</b> ${esc(c.uses)}</div></div></div></button>`);
      f.onclick = () => {
        f.classList.toggle('on'); beep('flip');
        if (f.classList.contains('on')) { Voice.speak(c.name + '. ' + c.props + ' Dùng làm: ' + c.uses); seen.add(k); }
        if (seen.size === step.cards.length && !g.dataset.done) { g.dataset.done = 1; setTimeout(() => nextBtn(box, 'Tiếp ➡️', () => ctx.done({})), 600); }
      };
      g.appendChild(f);
    });
    box.appendChild(g);
  };

  /* ===== 6. Đố vui (có thể tính giờ) ===== */
  Act.quiz = function (box, step, ctx) {
    const qs = shuffle(step.questions).slice(0, step.pick || step.questions.length);
    let i = 0, score = 0, tmr;
    const H = head(box, step.title, step.timed ? 'Mỗi câu có [[' + step.seconds + ']] giây. Trả lời nhanh và đúng để nhận thêm sao!' : 'Chọn câu trả lời đúng nhé!');
    const area = h('<div class="card"></div>'); box.appendChild(area);
    function show() {
      clearInterval(tmr);
      const q = qs[i]; const order = shuffle(q.options.map((o, k) => k));
      area.innerHTML = `<div class="quizhead"><span>Câu ${i + 1}/${qs.length}</span><span>${step.gather ? '⭐' : '✅'} ${score}</span></div>${step.timed ? '<div class="timer"><div style="width:100%"></div></div>' : ''}
        <div class="question">${fmt(q.q)}</div><div class="choices"></div><div id="ex"></div>`;
      Voice.speak(q.q);
      const ch = $('.choices', area); let answered = false;
      function finish(k, b) {
        if (answered) return; answered = true; clearInterval(tmr);
        const ok = k === q.answer;
        $$('.choice', ch).forEach(x => { x.disabled = true; if (+x.dataset.k === q.answer) x.classList.add('right'); });
        if (ok) { score++; beep('ok'); A.right(q.id); }
        else { if (b) b.classList.add('wrong'); beep('bad'); A.mistake(q.id, q.q, k == null ? '(hết giờ)' : q.options[k], ctx.lessonId); }
        const msg = (ok ? 'Chính xác! ' : (k == null ? 'Hết giờ rồi! ' : 'Chưa đúng! ')) + (q.explain || ('Đáp án: ' + q.options[q.answer]));
        $('#ex', area).innerHTML = `<div class="explain">${ok ? '🎉' : '💡'} ${fmt(msg)}</div>`;
        Voice.speak(msg);
        nextBtn($('#ex', area), i < qs.length - 1 ? 'Câu tiếp ➡️' : 'Xem kết quả', () => { i++; i < qs.length ? show() : end(); });
      }
      order.forEach(k => { const b = h(`<button class="choice" data-k="${k}">${fmt(q.options[k])}</button>`); b.onclick = () => finish(k, b); ch.appendChild(b); });
      if (step.timed) {
        const t0 = Date.now(), bar = $('.timer>div', area);
        tmr = setInterval(() => { const left = 1 - (Date.now() - t0) / (step.seconds * 1000); bar.style.width = Math.max(0, left * 100) + '%'; bar.style.background = left < .3 ? '#e86f6f' : '#6aaa64'; if (left <= 0) finish(null); }, 200);
      }
    }
    function end() {
      const pct = Math.round(score / qs.length * 100);
      if ((step.timed || step.record) && ctx.lessonId) { const st = A.lessonState(ctx.lessonId); st.quiz.push({ d: A.today(), score, total: qs.length, pct }); A.save(); }
      const msg = pct === 100 ? 'Tuyệt đỉnh! Đúng hết ' + qs.length + ' câu!' : pct >= 70 ? 'Giỏi lắm! Đúng ' + score + ' trên ' + qs.length + ' câu.' : 'Đúng ' + score + ' trên ' + qs.length + ' câu. Học lại một chút rồi thử nữa nhé!';
      area.innerHTML = `<div class="center"><div style="font-size:64px">${pct === 100 ? '🏆' : pct >= 70 ? '🌟' : '💪'}</div><h2><span class="num">${score}/${qs.length}</span></h2><p>${esc(msg)}</p></div>`;
      H.say(msg);
      if (pct === 100 && step.timed) { A.award('numbers'); A.addStars(1); A.toast('⭐ Thưởng thêm 1 sao vì đúng hết!'); }
      const row = h('<div class="row" style="justify-content:center"></div>');
      const again = h('<button class="btn light">🔁 Chơi lại</button>'); again.onclick = () => { box.innerHTML = ''; Act.quiz(box, step, ctx); };
      const go = h('<button class="btn green">Tiếp ➡️</button>'); go.onclick = () => ctx.done({ score, total: qs.length });
      row.appendChild(again); row.appendChild(go); area.appendChild(row);
      clearInterval(tmr);
    }
    ctx.onLeave(() => clearInterval(tmr));
    show();
  };

  /* ===== 7. Vẽ và tô màu (hợp với ngón tay, bút iPad) ===== */
  Act.draw = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    const W = 960, HH = 720;
    const ui = h(`<div><div class="templates"></div>
      <div class="drawwrap" style="margin-top:12px"><div class="palette"></div>
      <div><div class="canvasbox"><canvas class="paint" width="${W}" height="${HH}"></canvas><canvas class="lines" width="${W}" height="${HH}"></canvas></div>
      <div class="row" style="margin-top:10px">
        <button class="btn small" id="brush">🖌️ Bút</button><button class="btn small light" id="fill">🪣 Đổ màu</button><button class="btn small light" id="eraser">🧽 Tẩy</button>
        <div class="sizes"></div><div class="spacer"></div>
        <button class="iconbtn" id="undo" aria-label="Hoàn tác">↩️</button><button class="iconbtn" id="clear" aria-label="Xoá hết">🗑️</button>
        <button class="btn green small" id="save">💾 Lưu tranh</button></div></div></div><div id="after"></div></div>`);
    box.appendChild(ui);
    const paint = $('.paint', ui), over = $(".lines", ui), pc = paint.getContext('2d', { willReadFrequently: true }), oc = over.getContext('2d');
    let color = step.palette[0].c, size = 14, tool = 'brush', tpl = step.templates[0], undo = [], saved = false;
    // bảng màu
    step.palette.forEach((p, k) => { const s = h(`<button class="sw ${k ? '' : 'on'}" style="background:${p.c}" aria-label="${esc(p.n)}"><small>${esc(p.n)}</small></button>`); s.onclick = () => { color = p.c; if (tool === 'eraser') setTool('brush'); $$('.sw', ui).forEach(x => x.classList.remove('on')); s.classList.add('on'); beep('tap'); }; $('.palette', ui).appendChild(s); });
    [6, 14, 30].forEach(z => { const b = h(`<button class="size ${z === size ? 'on' : ''}"><i style="width:${z / 1.6 + 4}px;height:${z / 1.6 + 4}px"></i></button>`); b.onclick = () => { size = z; $$('.size', ui).forEach(x => x.classList.remove('on')); b.classList.add('on'); }; $('.sizes', ui).appendChild(b); });
    function setTool(t) { tool = t; ['brush', 'fill', 'eraser'].forEach(x => $('#' + x, ui).classList.toggle('light', x !== t)); }
    $('#brush', ui).onclick = () => setTool('brush'); $('#fill', ui).onclick = () => setTool('fill'); $('#eraser', ui).onclick = () => setTool('eraser');
    function clearPaint() { pc.fillStyle = '#fff'; pc.fillRect(0, 0, W, HH); }
    function snap() { undo.push(pc.getImageData(0, 0, W, HH)); if (undo.length > 12) undo.shift(); }
    $('#undo', ui).onclick = () => { if (undo.length) pc.putImageData(undo.pop(), 0, 0); };
    $('#clear', ui).onclick = () => { snap(); clearPaint(); };
    // mẫu tranh
    step.templates.forEach((t, k) => { const b = h(`<button class="btn small ${k ? 'light' : ''}">${esc(t.name)}</button>`); b.onclick = () => { tpl = t; $$('.templates .btn', ui).forEach(x => x.classList.add('light')); b.classList.remove('light'); snap(); clearPaint(); drawTpl(); H.say(t.hint); setTool(t.id === 'free' ? 'brush' : 'fill'); }; $('.templates', ui).appendChild(b); });
    function drawTpl() {
      oc.clearRect(0, 0, W, HH); oc.strokeStyle = '#1f2459'; oc.lineWidth = 7; oc.lineJoin = oc.lineCap = 'round'; oc.fillStyle = '#1f2459'; oc.font = 'bold 30px ui-rounded, system-ui, sans-serif'; oc.textAlign = 'center';
      const L = (f) => { oc.beginPath(); f(); oc.stroke(); };
      if (tpl.id === 'pot') {
        L(() => { oc.moveTo(250, 300); oc.lineTo(250, 560); oc.quadraticCurveTo(250, 610, 300, 610); oc.lineTo(660, 610); oc.quadraticCurveTo(710, 610, 710, 560); oc.lineTo(710, 300); oc.closePath(); });
        L(() => { oc.ellipse(480, 290, 250, 40, 0, 0, Math.PI * 2); });
        L(() => { oc.ellipse(480, 240, 45, 22, 0, 0, Math.PI * 2); });
        L(() => { oc.rect(130, 360, 120, 50); }); L(() => { oc.rect(710, 360, 120, 50); });
        L(() => { oc.moveTo(300, 660); oc.lineTo(660, 660); });
        oc.fillText('Thân nồi', 480, 470); oc.fillText('Quai', 190, 450); oc.fillText('Quai', 770, 450);
      } else if (tpl.id === 'wire') {
        L(() => { oc.rect(80, 300, 140, 110); }); L(() => { oc.rect(40, 320, 40, 18); oc.rect(40, 372, 40, 18); });
        L(() => { oc.moveTo(220, 320); oc.bezierCurveTo(400, 200, 560, 460, 700, 320); oc.lineTo(700, 390); oc.bezierCurveTo(560, 530, 400, 270, 220, 390); oc.closePath(); });
        L(() => { oc.rect(700, 335, 150, 40); });
        oc.fillText('Phích cắm', 150, 460); oc.fillText('Vỏ nhựa', 460, 250); oc.fillText('Lõi kim loại', 775, 320);
      } else if (tpl.id === 'r3') {
        const C = [[480, 190], [700, 520], [260, 520]], N = ['Giảm thiểu', 'Tái sử dụng', 'Tái chế'];
        C.forEach((c, k) => { L(() => oc.arc(c[0], c[1], 135, 0, Math.PI * 2)); oc.fillText(N[k], c[0], c[1] - 85); });
        const arrow = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d; const s = [a[0] + ux * 150, a[1] + uy * 150], e = [b[0] - ux * 150, b[1] - uy * 150]; L(() => { oc.moveTo(s[0], s[1]); oc.lineTo(e[0], e[1]); oc.moveTo(e[0], e[1]); oc.lineTo(e[0] - ux * 26 - uy * 16, e[1] - uy * 26 + ux * 16); oc.moveTo(e[0], e[1]); oc.lineTo(e[0] - ux * 26 + uy * 16, e[1] - uy * 26 - ux * 16); }); };
        arrow(C[0], C[1]); arrow(C[1], C[2]); arrow(C[2], C[0]);
        oc.fillText('3R', 480, 430);
      }
      /* Mẫu vẽ theo dữ liệu: b = khung có nhãn, c = hình tròn, e = elip, l = đoạn thẳng, a = mũi tên, t = chữ, p = đường SVG */
      (tpl.shapes || []).forEach(s => {
        if (s.b) { const [x, y, w, h2, lb] = s.b; L(() => { if (oc.roundRect) oc.roundRect(x, y, w, h2, 18); else oc.rect(x, y, w, h2); }); if (lb) { oc.font = 'bold 26px ui-rounded, system-ui, sans-serif'; oc.fillText(lb, x + w / 2, y + 36); } }
        if (s.c) { const [x, y, r, lb] = s.c; L(() => oc.arc(x, y, r, 0, Math.PI * 2)); if (lb) { oc.font = 'bold 24px ui-rounded, system-ui, sans-serif'; oc.fillText(lb, x, y - r - 12); } }
        if (s.e) { const [x, y, rx, ry] = s.e; L(() => oc.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)); }
        if (s.l) { const [x1, y1, x2, y2] = s.l; L(() => { oc.moveTo(x1, y1); oc.lineTo(x2, y2); }); }
        if (s.a) { const [x1, y1, x2, y2] = s.a, d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; L(() => { oc.moveTo(x1, y1); oc.lineTo(x2, y2); oc.moveTo(x2, y2); oc.lineTo(x2 - ux * 24 - uy * 14, y2 - uy * 24 + ux * 14); oc.moveTo(x2, y2); oc.lineTo(x2 - ux * 24 + uy * 14, y2 - uy * 24 - ux * 14); }); }
        if (s.t) { const [x, y, str, sz] = s.t; oc.font = 'bold ' + (sz || 26) + 'px ui-rounded, system-ui, sans-serif'; oc.fillText(str, x, y); }
        if (s.p) { oc.stroke(new Path2D(s.p)); }
      });
    }
    // vẽ bằng ngón tay / bút
    function pos(e) { const r = paint.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * HH / r.height]; }
    let drawing = false, last = null;
    paint.addEventListener('pointerdown', e => {
      e.preventDefault(); paint.setPointerCapture(e.pointerId); const p = pos(e); snap();
      if (tool === 'fill') { flood(Math.round(p[0]), Math.round(p[1])); beep('tap'); return; }
      drawing = true; last = p; dot(p);
    });
    paint.addEventListener('pointermove', e => {
      if (!drawing) return; e.preventDefault();
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      evs.forEach(ev => { const p = pos(ev); line(last, p, ev.pressure); last = p; });
    });
    const stop = () => { drawing = false; }; paint.addEventListener('pointerup', stop); paint.addEventListener('pointercancel', stop);
    function stroke() { pc.strokeStyle = pc.fillStyle = tool === 'eraser' ? '#fff' : color; }
    function dot(p) { stroke(); pc.beginPath(); pc.arc(p[0], p[1], (tool === 'eraser' ? size * 2 : size) / 2, 0, 7); pc.fill(); }
    function line(a, b, pr) { stroke(); pc.lineCap = pc.lineJoin = 'round'; const s = tool === 'eraser' ? size * 2 : size; pc.lineWidth = pr && pr !== .5 && pr > 0 ? s * (0.6 + pr * 0.8) : s; pc.beginPath(); pc.moveTo(a[0], a[1]); pc.lineTo(b[0], b[1]); pc.stroke(); }
    function flood(x, y) {
      if (x < 0 || y < 0 || x >= W || y >= HH) return;
      const img = pc.getImageData(0, 0, W, HH), d = img.data, wall = oc.getImageData(0, 0, W, HH).data;
      const i0 = (y * W + x) * 4; if (wall[i0 + 3] > 100) return;
      const sr = d[i0], sg = d[i0 + 1], sb = d[i0 + 2];
      const t = document.createElement('canvas').getContext('2d'); t.fillStyle = color; t.fillRect(0, 0, 1, 1); const [fr, fg, fb] = t.getImageData(0, 0, 1, 1).data;
      if (Math.abs(fr - sr) + Math.abs(fg - sg) + Math.abs(fb - sb) < 10) return;
      const same = i => wall[i + 3] < 100 && Math.abs(d[i] - sr) + Math.abs(d[i + 1] - sg) + Math.abs(d[i + 2] - sb) < 60;
      const st = [[x, y]], seen = new Uint8Array(W * HH);
      while (st.length) {
        let [cx, cy] = st.pop(); let i = cy * W + cx;
        while (cx >= 0 && !seen[i] && same(i * 4)) { cx--; i--; } cx++; i++;
        let up = false, dn = false;
        while (cx < W && !seen[i] && same(i * 4)) {
          seen[i] = 1; const k = i * 4; d[k] = fr; d[k + 1] = fg; d[k + 2] = fb; d[k + 3] = 255;
          if (cy > 0) { const u = i - W; if (!seen[u] && same(u * 4)) { if (!up) { st.push([cx, cy - 1]); up = true; } } else up = false; }
          if (cy < HH - 1) { const v = i + W; if (!seen[v] && same(v * 4)) { if (!dn) { st.push([cx, cy + 1]); dn = true; } } else dn = false; }
          cx++; i++;
        }
      }
      // tô lấn vào dưới nét viền để không còn khe trắng
      for (let pass = 0; pass < 4; pass++) {
        const add = [];
        for (let i = 0; i < seen.length; i++) if (seen[i] === 1 || seen[i] === 2 + pass) {
          const x0 = i % W;[i - 1, i + 1, i - W, i + W].forEach(j => { if (j >= 0 && j < seen.length && !seen[j] && wall[j * 4 + 3] > 0 && Math.abs((j % W) - x0) <= 1) add.push(j); });
        }
        add.forEach(j => { if (!seen[j]) { seen[j] = 3 + pass; const k = j * 4; d[k] = fr; d[k + 1] = fg; d[k + 2] = fb; d[k + 3] = 255; } });
      }
      pc.putImageData(img, 0, 0);
    }
    $('#save', ui).onclick = () => {
      const c = document.createElement('canvas'); c.width = 480; c.height = 360; const x = c.getContext('2d');
      x.drawImage(paint, 0, 0, 480, 360); x.drawImage(over, 0, 0, 480, 360);
      const p = A.profile(); p.drawings.push({ img: c.toDataURL('image/jpeg', 0.75), name: tpl.name.replace(/^\S+\s/, ''), date: A.today(), lesson: ctx.lessonId });
      if (p.drawings.length > 30) p.drawings.shift(); A.save(); A.award('artist'); beep('star'); A.confetti(14);
      H.say('Tranh đẹp quá! Bông đã cất vào phòng tranh. Giờ trả lời câu hỏi của Bông nhé.');
      if (!saved) { saved = true; afterQ(); }
    };
    function afterQ() {
      const q = step.after, c = h(`<div class="card" style="margin-top:16px"><div class="question">${fmt(q.q)}</div><div class="choices"></div></div>`);
      shuffle(q.options.map((o, k) => k)).forEach(k => { const b = h(`<button class="choice">${esc(q.options[k])}</button>`); b.onclick = () => { if (k === q.answer) { b.classList.add('right'); beep('ok'); A.right(q.id); Voice.speak('Đúng rồi! ' + q.options[k]); $$('.choice', c).forEach(x => x.disabled = true); nextBtn(c, 'Xong chặng ⭐', () => ctx.done({})); } else { b.classList.add('wrong'); beep('bad'); A.mistake(q.id, q.q, q.options[k], ctx.lessonId); } }; $('.choices', c).appendChild(b); });
      $('#after', ui).appendChild(c); c.scrollIntoView({ behavior: 'smooth' }); Voice.speak(q.q);
    }
    clearPaint(); drawTpl(); setTool('fill');
    setTimeout(() => H.say(step.intro + ' ' + tpl.hint), 50);
  };

  /* ===== 8. Lật thẻ tìm đôi ===== */
  Act.memory = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    const deck = shuffle(step.pairs.flatMap((p, k) => [{ k, t: p[0], mat: true }, { k, t: p[1] }]));
    const g = h('<div class="memory"></div>'); let open = [], got = 0, moves = 0, lock = false;
    const info = h('<p class="center" style="font-weight:800">Lượt lật: <span class="num" id="mv">0</span></p>');
    deck.forEach(c => {
      const el = h(`<button class="mcard"><div class="in"><div class="f">❓</div><div class="b ${c.mat ? 'mat' : ''}">${esc(c.t)}</div></div></button>`);
      el.onclick = () => {
        if (lock || el.classList.contains('open') || el.classList.contains('got')) return;
        el.classList.add('open'); beep('flip'); open.push({ el, c });
        if (open.length === 2) {
          moves++; $('#mv', info).textContent = moves; lock = true;
          const [a, b] = open;
          if (a.c.k === b.c.k) { setTimeout(() => { a.el.classList.add('got'); b.el.classList.add('got'); beep('ok'); got++; open = []; lock = false; const p = step.pairs[a.c.k]; Voice.speak(p[0] + ': ' + p[1]); if (got === step.pairs.length) win(); }, 450); }
          else setTimeout(() => { a.el.classList.remove('open'); b.el.classList.remove('open'); open = []; lock = false; }, 1000);
        }
      };
      g.appendChild(el);
    });
    box.appendChild(info); box.appendChild(g);
    function win() {
      const good = moves <= step.pairs.length + 4;
      H.say('Xong rồi! ' + A.profile().name + ' dùng ' + moves + ' lượt.' + (good ? ' Trí nhớ siêu tốt, thưởng thêm 1 sao!' : ''));
      if (good) A.addStars(1); A.confetti(12);
      nextBtn(box, 'Tiếp ➡️', () => ctx.done({ score: step.pairs.length, total: step.pairs.length, moves }));
    }
  };

  /* ===== 9. Kéo thả phân loại ===== */
  Act.sortBins = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    const tray = h('<div class="items"></div>'), bins = h('<div class="bins"></div>');
    let sel = null, errors = 0, left = step.items.length;
    step.bins.forEach(b => bins.appendChild(h(`<div class="bin" data-id="${b.id}"><div class="ic">${b.icon}</div><div class="nm">${fmt(b.name)}</div><div class="got"></div></div>`)));
    function drop(it, el, binEl) {
      if (!binEl) return;
      if (binEl.dataset.id === it.bin) {
        beep('ok'); A.right('sb_' + it.name); el.remove(); $('.got', binEl).appendChild(h(`<span title="${esc(it.name)}">${it.icon}</span>`)); left--;
        H.say('Đúng rồi! ' + it.name + ' bỏ vào thùng ' + step.bins.find(b => b.id === it.bin).name.split('→')[0]);
        if (!left) { if (!errors) { A.award('green'); A.addStars(1); } A.confetti(16); setTimeout(() => { H.say(step.outro); nextBtn(box, 'Tiếp ➡️', () => ctx.done({ score: step.items.length - errors, total: step.items.length })); }, 900); }
      } else {
        errors++; beep('bad'); binEl.style.animation = 'shake .4s'; setTimeout(() => binEl.style.animation = '', 400);
        A.mistake('sb_' + it.name, 'Phân loại rác: ' + it.name, step.bins.find(b => b.id === binEl.dataset.id).name, ctx.lessonId);
        H.say('Chưa đúng thùng rồi. ' + it.name + ' thuộc loại nào nhỉ?');
      }
    }
    shuffle(step.items).forEach(it => {
      const el = h(`<div class="item" role="button"><span class="ic">${it.icon}</span><span class="nm">${esc(it.name)}</span></div>`);
      let ghost = null, sx = 0, sy = 0, moved = false;
      el.addEventListener('pointerdown', e => { e.preventDefault(); sx = e.clientX; sy = e.clientY; moved = false; el.setPointerCapture(e.pointerId); });
      el.addEventListener('pointermove', e => {
        if (!el.hasPointerCapture(e.pointerId)) return;
        if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) { moved = true; ghost = el.cloneNode(true); ghost.classList.add('drag'); document.body.appendChild(ghost); el.style.opacity = .3; }
        if (ghost) { ghost.style.left = (e.clientX - 52) + 'px'; ghost.style.top = (e.clientY - 40) + 'px'; $$('.bin', bins).forEach(b => b.classList.remove('hover')); const t = document.elementFromPoint(e.clientX, e.clientY); const b = t && t.closest('.bin'); if (b) b.classList.add('hover'); }
      });
      el.addEventListener('pointerup', e => {
        $$('.bin', bins).forEach(b => b.classList.remove('hover'));
        if (ghost) { ghost.remove(); ghost = null; el.style.opacity = 1; const t = document.elementFromPoint(e.clientX, e.clientY); drop(it, el, t && t.closest('.bin')); }
        else { $$('.item', tray).forEach(x => x.classList.remove('on')); el.classList.add('on'); sel = { it, el }; beep('tap'); Voice.speak(it.name); }
      });
      el.addEventListener('pointercancel', () => { if (ghost) { ghost.remove(); ghost = null; el.style.opacity = 1; } });
      tray.appendChild(el);
    });
    $$('.bin', bins).forEach(b => b.addEventListener('click', () => { if (sel) { const s = sel; sel = null; s.el.classList.remove('on'); drop(s.it, s.el, b); } }));
    box.appendChild(tray); box.appendChild(bins);
  };

  /* ===== 10. Thẻ ghi nhớ (ôn ngắt quãng) ===== */
  Act.flashcards = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    if (ctx.lessonId) A.cards.ensure(ctx.lessonId, step.cards);
    let queue = step.cards.slice(), again = new Set(), n = 0, ok = 0;
    const total = queue.length;
    const area = h('<div></div>'); box.appendChild(area);
    function show() {
      if (!queue.length) return end();
      const c = queue[0]; n++;
      area.innerHTML = `<p class="center muted">Thẻ ${Math.min(n, total)} · còn ${queue.length}</p>
        <button class="fc" style="display:block;width:100%"><div class="in"><div class="f"><div style="font-size:40px">❓</div>${fmt(c.f)}<div class="muted" style="font-size:16px;margin-top:10px">Nghĩ câu trả lời, rồi chạm để lật</div></div><div class="b"><div style="font-size:40px">💡</div>${fmt(c.b)}</div></div></button>
        <div class="row" style="justify-content:center;margin-top:14px;visibility:hidden" id="gr"><button class="btn light" id="no">🤔 Chưa nhớ</button><button class="btn green" id="yes">😊 Nhớ rồi!</button></div>`;
      Voice.speak(c.f);
      const fc = $('.fc', area);
      fc.onclick = () => { fc.classList.toggle('on'); beep('flip'); if (fc.classList.contains('on')) { Voice.speak(c.b); $('#gr', area).style.visibility = 'visible'; } };
      $('#yes', area).onclick = () => { if (!again.has(c.id)) ok++; if (c.id && A.profile().cards[c.id]) A.cards.grade(c.id, !again.has(c.id)); beep('ok'); queue.shift(); show(); };
      $('#no', area).onclick = () => { again.add(c.id); A.mistake('fc_' + c.id, 'Thẻ: ' + c.f, '', c.lesson || ctx.lessonId); beep('tap'); queue.push(queue.shift()); show(); };
    }
    function end() {
      area.innerHTML = '';
      H.say('Xong ' + total + ' thẻ! Nhớ ngay ' + ok + ' thẻ. Những thẻ khó Bông sẽ nhắc lại vào ngày mai và những ngày sau.');
      nextBtn(box, 'Xong chặng ⭐', () => ctx.done({ score: ok, total }));
    }
    show();
  };

  /* ===== 11. Sắp xếp đúng thứ tự (chạm lần lượt) ===== */
  Act.order = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    const n = step.items.length; let k = 0, err = 0;
    const built = h(`<div class="seq"></div>`), pool = h('<div class="tagbar"></div>');
    box.appendChild(h(`<p class="center muted" style="margin:4px 0">Chạm theo đúng thứ tự, từ đầu đến cuối 👇</p>`));
    box.appendChild(built); box.appendChild(pool);
    shuffle(step.items.map((x, i) => i)).forEach(i => {
      const it = step.items[i]; const b = h(`<button class="tag">${fmt(it)}</button>`);
      b.onclick = () => {
        if (i === k) {
          b.remove(); built.appendChild(h(`<span class="seqit">${fmt(it)}</span>`)); k++; beep('ok'); Voice.speak(it);
          if (k === n) { A.right(step.id); A.confetti(10); setTimeout(() => { H.say(step.outro); nextBtn(box, 'Tiếp ➡️', () => ctx.done({ score: err ? 0 : 1, total: 1 })); }, 700); }
        } else {
          err++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 400); beep('bad');
          A.mistake(step.id, A.plain(step.title), A.plain(it), ctx.lessonId); H.say('Chưa đúng thứ tự rồi. Thử nghĩ xem cái gì đến tiếp theo nhé!');
        }
      };
      pool.appendChild(b);
    });
  };

  /* ===== 12. Khoá lưỡng phân tương tác ===== */
  Act.dichoKey = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    const pathOf = (node, leaf, acc) => { for (const o of node.opts) { if (o.leaf === leaf) return acc.concat(o.label); if (o.next) { const r = pathOf(o.next, leaf, acc.concat(o.label)); if (r) return r; } } return null; };
    const grid = h('<div class="objects"></div>'), walk = h('<div class="card" style="margin-top:14px;display:none"></div>');
    let done = 0, err = 0;
    step.animals.forEach(an => {
      const o = h(`<button class="obj"><div class="ic">${an.icon}</div><div class="nm">${esc(an.name)}</div><div class="ans"></div></button>`);
      o.onclick = () => { if (o.classList.contains('ok')) return; $$('.obj', grid).forEach(x => x.classList.remove('on')); o.classList.add('on'); beep('tap'); start(an, o); };
      grid.appendChild(o);
    });
    box.appendChild(grid); box.appendChild(walk);
    function start(an, o) {
      const path = pathOf(step.tree, an.name, []); let node = step.tree, depth = 0;
      walk.style.display = 'block';
      const ask = () => {
        walk.innerHTML = `<div class="row"><span style="font-size:56px">${an.icon}</span><div><div class="muted">Đang phân loại: <b>${esc(an.name)}</b></div><div class="question">${fmt(node.q)}</div></div></div><div class="choices"></div>`;
        Voice.speak(node.q);
        node.opts.forEach(op => {
          const b = h(`<button class="choice">${esc(op.label)}</button>`);
          b.onclick = () => {
            if (op.label === path[depth]) {
              beep('ok'); depth++;
              if (op.leaf) { o.classList.remove('on'); o.classList.add('ok'); $('.ans', o).textContent = '✅ ' + path.join(' → '); done++; A.right('dk_' + an.name); H.say('Đúng rồi! ' + path.join(', ') + ': đó là ' + an.name + '.'); walk.style.display = 'none'; if (done === step.animals.length) finish(); }
              else { node = op.next; ask(); }
            } else { err++; b.classList.add('wrong'); beep('bad'); A.mistake('dk_' + an.name, 'Khoá lưỡng phân: ' + an.name + ' – ' + A.plain(node.q), op.label, ctx.lessonId); H.say('Nhìn kĩ ' + an.name + ' xem nào!'); }
          };
          $('.choices', walk).appendChild(b);
        });
      };
      ask(); walk.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    function tree(node) { return `<div class="kq">${fmt(node.q)}</div><div class="kb">${node.opts.map(o => `<div class="kbr"><div class="kl">${esc(o.label)}</div>${o.next ? tree(o.next) : `<div class="kleaf">${esc(o.leaf)}</div>`}</div>`).join('')}</div>`; }
    function finish() {
      box.appendChild(h(`<div class="card keytree" style="margin-top:14px"><h3>🌳 Sơ đồ khoá lưỡng phân</h3>${tree(step.tree)}</div>`));
      H.say(step.outro); nextBtn(box, 'Tiếp ➡️', () => ctx.done({ score: step.animals.length - Math.min(err, step.animals.length), total: step.animals.length }));
    }
  };

  /* ===== 13. Đồng hồ bấm giây ===== */
  Act.stopwatch = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    const ui = h(`<div class="lab"><div class="labbox center"><div class="sw-face"><div id="disp">0,0 s</div></div>
      <div class="row" style="justify-content:center;margin-top:14px"><button class="btn light" id="rs">↺ Đặt lại</button><button class="btn green" id="st">▶ Bắt đầu</button><button class="btn pink" id="sp">■ Dừng</button></div></div>
      <div><div class="card" id="task"></div><table class="result"><thead><tr><th>Thử thách</th><th>Kết quả</th><th>Lệch</th></tr></thead><tbody></tbody></table></div></div>`);
    box.appendChild(ui);
    let t0 = 0, run = false, val = 0, iv, hide = false, ti = -1, good = 0; const disp = $('#disp', ui);
    const show = () => { disp.textContent = hide && run ? '❓ ❓ ❓' : val.toFixed(1).replace('.', ',') + ' s'; };
    $('#rs', ui).onclick = () => { if (run) { H.say('Đang chạy thì bấm Dừng trước nhé!'); return; } val = 0; show(); beep('tap'); if (ti < 0) H.say('Đồng hồ đã về số 0. Giờ bấm Bắt đầu!'); };
    $('#st', ui).onclick = () => {
      if (run) return; if (val > 0) { beep('bad'); A.mistake('sw_reset', 'Phải đặt lại đồng hồ bấm giây về 0 trước khi đo', 'Bấm Bắt đầu khi chưa đặt lại', ctx.lessonId); H.say('Ồ! Phải bấm Đặt lại để đưa đồng hồ về số 0 trước khi đo.'); return; }
      run = true; t0 = performance.now(); beep('tap'); iv = setInterval(() => { val = (performance.now() - t0) / 1000; show(); }, 100);
    };
    $('#sp', ui).onclick = () => {
      if (!run) return; run = false; clearInterval(iv); val = (performance.now() - t0) / 1000; hide = false; show(); beep('tap');
      if (ti >= 0 && ti < step.targets.length) {
        const tg = step.targets[ti], diff = Math.abs(val - tg), ok = diff <= 1;
        if (ok) { good++; beep('ok'); } $('tbody', ui).appendChild(h(`<tr><td>Đếm thầm ${tg} giây</td><td><b>${val.toFixed(1).replace('.', ',')} s</b></td><td>${ok ? '✅ ' : ''}${diff.toFixed(1).replace('.', ',')} s</td></tr>`));
        H.say((ok ? 'Giỏi quá! ' : 'Gần được rồi! ') + 'Bạn dừng ở ' + val.toFixed(1).replace('.', ',') + ' giây, lệch ' + diff.toFixed(1).replace('.', ',') + ' giây.');
        ti++; setTimeout(nextTask, 1600);
      } else if (ti < 0) { H.say('Tuyệt! Đúng [[3]] thao tác: Đặt lại, Bắt đầu, Dừng. Giờ thử ước lượng thời gian nhé!'); ti = 0; setTimeout(nextTask, 1800); }
    };
    function nextTask() {
      const tk = $('#task', ui);
      if (ti >= step.targets.length) { tk.innerHTML = fmt(step.outro); H.say(step.outro); nextBtn(box, 'Tiếp ➡️', () => ctx.done({ score: good, total: step.targets.length })); return; }
      const tg = step.targets[ti]; hide = true;
      tk.innerHTML = `<b>Thử thách ${ti + 1}:</b> Bấm Đặt lại, rồi Bắt đầu. Đếm thầm <span class="num">${tg}</span> giây (1 giây, 2 giây...) rồi bấm Dừng. Màn hình sẽ che số!`;
      H.say('Thử thách ' + (ti + 1) + ': đếm thầm ' + tg + ' giây rồi bấm Dừng.');
    }
    $('#task', ui).innerHTML = 'Bước đầu: tập dùng đồng hồ bấm giây. Bấm <b>Đặt lại</b>, rồi <b>Bắt đầu</b>, rồi <b>Dừng</b>.';
    ctx.onLeave(() => clearInterval(iv));
  };

  /* ===== 14. Nhiệt kế: nở vì nhiệt và đọc nhiệt độ ===== */
  Act.thermo = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    const MIN = step.min, MAX = step.max;
    const svgT = (v) => { const y = t => 300 - (t - MIN) / (MAX - MIN) * 260; let ticks = ''; for (let t = MIN; t <= MAX; t += step.minor) { const big = t % step.major === 0; ticks += `<line x1="70" x2="${big ? 92 : 82}" y1="${y(t)}" y2="${y(t)}" stroke="#1f2459" stroke-width="${big ? 2.5 : 1}"/>${big ? `<text x="98" y="${y(t) + 6}" font-size="16" font-weight="bold" fill="#1f2459">${t}</text>` : ''}`; }
      return `<svg viewBox="0 0 160 360" style="max-height:340px"><rect x="50" y="20" width="20" height="300" rx="10" fill="#fff" stroke="#1f2459" stroke-width="3"/><rect class="col" x="55" y="${y(v)}" width="10" height="${320 - y(v)}" fill="#e74c3c"/><circle cx="60" cy="330" r="20" fill="#e74c3c" stroke="#1f2459" stroke-width="3"/>${ticks}<text x="120" y="20" font-size="18" font-weight="bold" fill="#1f2459">°C</text></svg>`; };
    const ui = h(`<div class="lab"><div class="labbox center" id="th"></div><div id="side"></div></div>`); box.appendChild(ui);
    // Phần 1: chất lỏng nở ra khi nóng lên
    let v = step.start, top = false;
    const side = $('#side', ui);
    side.innerHTML = `<div class="card"><h3>🔥 Đun nóng bầu nhiệt kế</h3><p>Kéo thanh trượt để làm nóng hoặc làm lạnh. Xem cột chất lỏng thay đổi thế nào!</p><input type="range" id="heat" min="${MIN}" max="${MAX}" value="${v}" style="width:100%;height:40px"><p class="thermo center" id="tv"></p></div>`;
    const draw = () => { $('#th', ui).innerHTML = svgT(v); $('#tv', ui).innerHTML = 'Nhiệt độ: <span class="num">' + Math.round(v) + ' °C</span>'; };
    draw();
    $('#heat', ui).oninput = e => { v = +e.target.value; draw(); if (v >= MAX - 5 && !top) { top = true; H.say(step.expand); setTimeout(part2, 2500); } };
    function part2() {
      let i = 0, score = 0; const vals = step.read;
      const ask = () => {
        if (i >= vals.length) { H.say(step.outro); nextBtn(box, 'Tiếp ➡️', () => ctx.done({ score, total: vals.length })); return; }
        v = vals[i]; $('#th', ui).innerHTML = svgT(v);
        const opts = shuffle([v, v + step.minor * 2, v - step.minor * 2, v + step.major / 2].filter((x, k, a) => a.indexOf(x) === k && x >= MIN && x <= MAX)).slice(0, 4);
        if (opts.indexOf(v) < 0) opts[0] = v;
        side.innerHTML = `<div class="card"><h3>👀 Đọc nhiệt kế (${i + 1}/${vals.length})</h3><p>Mắt nhìn ngang mức chất lỏng. Nhiệt kế chỉ bao nhiêu?</p><div class="choices"></div></div>`;
        Voice.speak('Nhiệt kế chỉ bao nhiêu độ?');
        shuffle(opts).forEach(o => { const b = h(`<button class="choice"><span class="num">${o} °C</span></button>`); b.onclick = () => { if (o === v) { b.classList.add('right'); beep('ok'); score++; A.right('th_read'); Voice.speak('Đúng rồi, ' + v + ' độ C'); i++; setTimeout(ask, 1100); } else { b.classList.add('wrong'); beep('bad'); A.mistake('th_read', 'Đọc nhiệt kế (đúng ' + v + ' °C)', o + ' °C', ctx.lessonId); } }; $('.choices', side).appendChild(b); });
      };
      ask();
    }
  };

  /* ===== 15. Thí nghiệm từng bước (bấm và quan sát) ===== */
  Act.labSteps = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    const ui = h(`<div class="lab"><div class="labbox"><div class="stage-art"><span class="main">${step.scene}</span><span class="fxl"></span></div></div>
      <div><div class="tray" id="acts"></div><table class="result"><thead><tr><th>Việc làm</th><th>Em quan sát thấy</th></tr></thead><tbody></tbody></table><div id="q"></div></div></div>`);
    box.appendChild(ui);
    const art = $('.main', ui), fxl = $('.fxl', ui); let n = 0;
    const FX = { bubbles: '🫧', fire: '🔥', smell: '💨', float: '⬆️', sparkle: '✨', mold: '🦠', drop: '💧', cold: '❄️', check: '✅' };
    step.actions.forEach(a => {
      const b = h(`<button class="tool"><span class="ic">${a.icon || '👆'}</span>${esc(a.btn)}</button>`);
      b.onclick = () => {
        beep('tap'); if (a.art) art.textContent = a.art;
        art.className = 'main fx-' + (a.fx || 'none'); fxl.innerHTML = a.fx && FX[a.fx] ? Array.from({ length: 6 }, (_, k) => `<i style="left:${15 + k * 13}%;animation-delay:${k * .25}s">${FX[a.fx]}</i>`).join('') : '';
        H.say(a.text);
        if (!b.classList.contains('used')) { b.classList.add('used'); n++; $('tbody', ui).appendChild(h(`<tr><td>${a.icon || ''} ${esc(a.btn)}</td><td>${fmt(a.short || a.text)}</td></tr>`)); if (n === step.actions.length) setTimeout(ask, 1800); }
      };
      $('#acts', ui).appendChild(b);
    });
    function ask() {
      const q = step.question; if (!q) { H.say(step.outro); nextBtn(box, 'Tiếp ➡️', () => ctx.done({})); return; }
      H.say(q.q); const c = h(`<div class="card" style="margin-top:12px"><div class="question" style="font-size:21px">${fmt(q.q)}</div><div class="choices"></div></div>`);
      shuffle(q.options.map((o, k) => k)).forEach(k => {
        const b = h(`<button class="choice">${fmt(q.options[k])}</button>`);
        b.onclick = () => { if (k === q.answer) { b.classList.add('right'); beep('ok'); A.right(q.id); $$('.choice', c).forEach(x => x.disabled = true); H.say(step.outro); nextBtn(box, 'Tiếp ➡️', () => ctx.done({ score: 1, total: 1 })); } else { b.classList.add('wrong'); beep('bad'); A.mistake(q.id, q.q, q.options[k], ctx.lessonId); } };
        $('.choices', c).appendChild(b);
      });
      $('#q', ui).appendChild(c);
    }
  };

  /* ===== 16. Phòng thí nghiệm lực ===== */
  Act.forceLab = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    const ui = h(`<div>
      <div class="labbox"><h3>1. Đẩy và kéo xe</h3><div class="track"><span class="cart" id="cart">🛒</span></div>
        <div class="row" style="justify-content:center"><button class="btn small" id="push">👉 Đẩy xe</button><button class="btn small light" id="pull">👈 Kéo nhẹ cho dừng</button></div></div>
      <div class="labbox" style="margin-top:12px"><h3>2. Nén lò xo, kéo dây cao su</h3>
        <svg viewBox="0 0 600 120" style="max-height:130px"><line x1="20" y1="10" x2="20" y2="110" stroke="#1f2459" stroke-width="8"/><polyline id="spring" fill="none" stroke="#7a7f9e" stroke-width="6" points=""/><rect id="hand" x="0" y="35" width="50" height="50" rx="12" fill="#f8d27e"/></svg>
        <div class="row" style="justify-content:center"><button class="btn small" id="squeeze">🤏 Nén lò xo</button><button class="btn small light" id="stretch">↔️ Kéo dãn</button></div></div>
      <div class="labbox" style="margin-top:12px"><h3>3. Hai xe có nam châm</h3><div class="track"><span class="cart" id="ca" style="left:55%">🧲🚃</span><span class="cart" id="cb" style="left:5%">🚃🧲</span></div>
        <div class="row" style="justify-content:center"><button class="btn small" id="near">👉 Đưa xe B lại gần xe A</button><button class="btn small light" id="back">↺ Làm lại</button></div></div></div>`);
    box.appendChild(ui);
    const done = new Set(); const mark = (k, t) => { H.say(t); if (!done.has(k)) { done.add(k); beep('ok'); if (done.size === 5) setTimeout(() => { H.say(step.outro); nextBtn(box, 'Tiếp ➡️', () => ctx.done({})); }, 2500); } };
    const cart = $('#cart', ui); let pos = 5;
    $('#push', ui).onclick = () => { pos = Math.min(pos + 40, 82); cart.style.transition = 'left 1.2s cubic-bezier(.2,.8,.4,1)'; cart.style.left = pos + '%'; mark('push', step.texts.push); };
    $('#pull', ui).onclick = () => { pos = Math.max(pos - 8, 0); cart.style.transition = 'left 1.6s ease-out'; cart.style.left = pos + '%'; mark('pull', step.texts.pull); };
    const spring = (len) => { const n = 12, pts = []; for (let i = 0; i <= n; i++) pts.push((24 + len * i / n) + ',' + (i === 0 || i === n ? 60 : (i % 2 ? 25 : 95))); $('#spring', ui).setAttribute('points', pts.join(' ')); $('#hand', ui).setAttribute('x', 24 + len); };
    spring(300);
    $('#squeeze', ui).onclick = () => { spring(140); setTimeout(() => spring(300), 1800); mark('squeeze', step.texts.squeeze); };
    $('#stretch', ui).onclick = () => { spring(480); setTimeout(() => spring(300), 1800); mark('stretch', step.texts.stretch); };
    const ca = $('#ca', ui), cb = $('#cb', ui);
    $('#near', ui).onclick = () => { cb.style.transition = 'left 1.2s'; cb.style.left = '35%'; setTimeout(() => { ca.style.transition = 'left 1.4s ease-out'; ca.style.left = '80%'; }, 700); mark('magnet', step.texts.magnet); };
    $('#back', ui).onclick = () => { cb.style.left = '5%'; ca.style.left = '55%'; };
  };

  /* ===== 17. Trang học có hình minh hoạ chi tiết + câu hỏi nhanh ===== */
  Act.slides = function (box, step, ctx) {
    let i = 0, score = 0, total = 0; const done = {};
    if (step.title) box.appendChild(h(`<h2>${fmt(step.title)}</h2>`));
    const wrap = h(`<div><div class="slide card"></div>
      <div class="stepnav"><button class="btn light" id="prev">⬅️</button><span class="dots"></span><button class="btn green" id="next">Tiếp ➡️</button></div></div>`);
    box.appendChild(wrap);
    const card = $('.slide', wrap), nx = $('#next', wrap);
    const art = s => s.arts ? `<div class="figs">${s.arts.map(a => `<figure>${window.ART.draw(a.art, a.opt)}<figcaption>${fmt(a.cap || '')}</figcaption></figure>`).join('')}</div>`
      : s.art ? `<figure>${window.ART.draw(s.art, s.opt)}${s.cap ? `<figcaption>${fmt(s.cap)}</figcaption>` : ''}</figure>` : (s.html || '');
    function show() {
      const s = step.slides[i];
      card.className = 'slide card ' + (s.arts ? 'wide' : '');
      card.innerHTML = `<div class="slide-art">${art(s)}</div><div class="slide-txt">
        ${s.title ? `<h3>${fmt(s.title)}</h3>` : ''}
        <div class="say">${A.bongImg('small')}<div class="bubble"><span class="txt">${fmt(s.text)}</span><button class="speak">🔊</button></div></div>
        ${s.points ? `<ul class="facts">${s.points.map(p => `<li>${fmt(p)}</li>`).join('')}</ul>` : ''}
        ${s.good ? `<div class="proscons"><div class="pro"><b>👍 Ưu điểm</b><ul>${s.good.map(p => `<li>${fmt(p)}</li>`).join('')}</ul></div><div class="con"><b>👎 Hạn chế</b><ul>${s.bad.map(p => `<li>${fmt(p)}</li>`).join('')}</ul></div></div>` : ''}
        ${s.remember ? `<div class="remember">📌 ${fmt(s.remember)}</div>` : ''}
        <div class="ask"></div></div>`;
      $('.speak', card).onclick = () => Voice.speak(A.plain(s.text) + (s.points ? '. ' + s.points.map(A.plain).join('. ') : ''));
      if (A.db.settings.autoRead) Voice.speak(A.plain(s.text));
      $('.dots', wrap).innerHTML = step.slides.map((x, k) => `<i class="${k === i ? 'on' : k < i ? 'seen' : ''}"></i>`).join('');
      $('#prev', wrap).style.visibility = i ? 'visible' : 'hidden';
      nx.textContent = i < step.slides.length - 1 ? 'Tiếp ➡️' : (step.last || 'Xong ✅');
      nx.disabled = !!(s.ask && !done[i]);
      if (s.ask) {
        const q = s.ask, a = $('.ask', card); let first = true;
        a.innerHTML = `<div class="qbox"><div class="question">❓ ${fmt(q.q)}</div><div class="choices"></div><div class="ex"></div></div>`;
        const order = q.keep ? q.options.map((o, k) => k) : shuffle(q.options.map((o, k) => k));
        order.forEach(k => {
          const b = h(`<button class="choice">${fmt(q.options[k])}</button>`);
          if (done[i]) { b.disabled = true; if (k === q.answer) b.classList.add('right'); }
          b.onclick = () => {
            if (k === q.answer) {
              b.classList.add('right'); beep('ok'); $$('.choice', a).forEach(x => x.disabled = true);
              if (!done[i]) { done[i] = 1; total++; if (first) { score++; A.right(q.id); } }
              const m = (first ? 'Chính xác! ' : 'Đúng rồi! ') + (q.explain || ''); $('.ex', a).innerHTML = `<div class="explain">🎉 ${fmt(m)}</div>`; Voice.speak(A.plain(m));
              nx.disabled = false;
            } else {
              b.classList.add('wrong'); b.disabled = true; beep('bad');
              if (first) A.mistake(q.id, q.q, q.options[k], ctx.lessonId); first = false;
              const m = q.hint || 'Chưa đúng, thử lại nhé!'; $('.ex', a).innerHTML = `<div class="explain">💡 ${fmt(m)}</div>`; Voice.speak(A.plain(m));
            }
          };
          $('.choices', a).appendChild(b);
        });
        if (done[i]) nx.disabled = false;
      }
    }
    $('#prev', wrap).onclick = () => { if (i) { i--; beep('tap'); show(); } };
    nx.onclick = () => { beep('tap'); if (i < step.slides.length - 1) { i++; show(); box.scrollIntoView({ behavior: 'smooth', block: 'start' }); } else ctx.done(total ? { score, total } : {}); };
    show();
  };

  /* ===== 18. Đồng hồ mặt trời tương tác: kéo Mặt Trời, xem bóng kim ===== */
  Act.sundialLab = function (box, step, ctx) {
    const H = head(box, step.title, step.intro);
    const ui = h(`<div class="lab sundial-lab"><div class="labbox"><div id="sd"></div>
      <input type="range" id="hr" min="6" max="18" step="0.25" value="7" aria-label="Giờ trong ngày">
      <div class="row" style="justify-content:space-between"><span>🌅 Sáng sớm</span><span class="thermo" id="lbl"></span><span>🌇 Chiều tối</span></div></div>
      <div><div class="card" id="task"></div><div class="row" id="wx" style="margin-top:12px;display:none"><button class="btn small light" id="rain">🌧️ Trời mưa</button><button class="btn small light" id="night">🌙 Ban đêm</button><button class="btn small light" id="sunny">☀️ Trời nắng</button></div><div id="q"></div></div></div>`);
    box.appendChild(ui);
    let hour = 7, mode = {}, ti = 0, score = 0; const seen = new Set();
    const hn = x => { const hh = Math.floor(x), mm = Math.round((x - hh) * 60); return hh + ' giờ' + (mm ? ' ' + mm + ' phút' : ''); };
    const draw = () => { $('#sd', ui).innerHTML = window.ART.sundial(Object.assign({ hour }, mode)); $('#lbl', ui).innerHTML = mode.cloud || mode.night ? 'Không có bóng!' : 'Bóng chỉ: <span class="num">' + hn(hour) + '</span>'; };
    const task = () => {
      if (ti < step.targets.length) { $('#task', ui).innerHTML = `<b>Thử thách ${ti + 1}/${step.targets.length}:</b> Kéo thanh trượt để Mặt Trời di chuyển, sao cho <b>bóng của kim</b> chỉ đúng <span class="num">${step.targets[ti]} giờ</span>.`; H.say('Kéo Mặt Trời để bóng kim chỉ ' + step.targets[ti] + ' giờ.'); }
      else { $('#task', ui).innerHTML = `<b>Thử thêm:</b> bấm <b>🌧️ Trời mưa</b> và <b>🌙 Ban đêm</b>. Bóng của kim còn không?`; $('#wx', ui).style.display = 'flex'; H.say('Giỏi lắm! Giờ thử bấm Trời mưa và Ban đêm xem bóng kim thế nào.'); }
    };
    $('#hr', ui).oninput = e => {
      hour = +e.target.value; mode = {}; draw();
      if (ti < step.targets.length && Math.abs(hour - step.targets[ti]) < .01) { beep('ok'); score++; A.confetti(8); H.say('Đúng rồi! Bóng kim chỉ ' + step.targets[ti] + ' giờ.'); ti++; setTimeout(task, 1400); }
    };
    const wx = (k, m, txt) => { mode = m; draw(); beep('tap'); H.say(txt); if (k) { seen.add(k); if (seen.size === 2 && !$('#q .card', ui)) setTimeout(ask, 1500); } };
    $('#rain', ui).onclick = () => wx('rain', { cloud: true }, 'Trời mưa, mây che Mặt Trời nên **không có bóng**. Đồng hồ mặt trời không xem được giờ!');
    $('#night', ui).onclick = () => wx('night', { night: true }, 'Ban đêm không có nắng nên **không có bóng**. Đồng hồ mặt trời lại không dùng được!');
    $('#sunny', ui).onclick = () => wx(null, {}, 'Nắng lên, bóng kim lại hiện ra.');
    function ask() {
      const q = step.question; H.say(q.q);
      const c = h(`<div class="card" style="margin-top:12px"><div class="question" style="font-size:21px">${fmt(q.q)}</div><div class="choices"></div></div>`); let first = true;
      shuffle(q.options.map((o, k) => k)).forEach(k => {
        const b = h(`<button class="choice">${fmt(q.options[k])}</button>`);
        b.onclick = () => { if (k === q.answer) { b.classList.add('right'); beep('ok'); if (first) { score++; A.right(q.id); } $$('.choice', c).forEach(x => x.disabled = true); H.say(step.outro); nextBtn(box, 'Tiếp ➡️', () => ctx.done({ score, total: step.targets.length + 1 })); } else { if (first) A.mistake(q.id, q.q, q.options[k], ctx.lessonId); first = false; b.classList.add('wrong'); b.disabled = true; beep('bad'); } };
        $('.choices', c).appendChild(b);
      });
      $('#q', ui).appendChild(c);
    }
    draw(); task();
  };

  window.Activities = Act;

  /* ================= TRÌNH CHẠY BÀI HỌC ================= */
  const Player = {
    timer: null, leaves: [],
    leave() { clearInterval(this.timer); this.timer = null; this.leaves.forEach(f => f()); this.leaves = []; },
    open(root, id, stageIdx, topbar) {
      const L = window.LESSONS[id]; const st = A.lessonState(id);
      st.visits = (st.visits || 0) + 1; st.lastAt = A.today(); A.save();
      const bar = topbar('Bài ' + L.num + '. ' + L.title, 'map'); root.appendChild(bar);
      if (L.v2) { $('#backBtn', bar).onclick = () => A.go('lessonIntro', id); return this.openV2(root, L, st, id, stageIdx); }
      const scr = h(`<div class="screen"><div class="lessonbar"><div class="stages"></div><span class="sh-voice"></span></div><div class="progress"><div style="width:0"></div></div><div id="body"></div></div>`);
      $('.sh-voice', scr).appendChild(A.voiceBtn());
      root.appendChild(scr);
      this.timer = setInterval(() => { if (!document.hidden) { st.timeSec += 5; A.save(); } }, 5000);
      let si = stageIdx, pi = 0;
      const tabs = () => {
        const t = $('.stages', scr); t.innerHTML = '';
        L.stages.forEach((sg, k) => { const b = h(`<button class="stage-tab ${k === si ? 'on' : ''} ${st.stages[sg.key] ? 'done' : ''}">${sg.icon} ${sg.name}</button>`); b.onclick = () => { si = k; pi = 0; run(); }; t.appendChild(b); });
      };
      const run = () => {
        Voice.stop(); this.leaves.forEach(f => f()); this.leaves = [];
        tabs(); const sg = L.stages[si]; const body = $('#body', scr); body.innerHTML = '';
        const totalSteps = L.stages.reduce((a, s) => a + s.steps.length, 0); const before = L.stages.slice(0, si).reduce((a, s) => a + s.steps.length, 0);
        $('.progress>div', scr).style.width = ((before + pi) / totalSteps * 100) + '%';
        const step = sg.steps[pi];
        const ctx = { lessonId: id, onLeave: f => this.leaves.push(f), done: res => { pi++; if (pi < sg.steps.length) { run(); window.scrollTo({ top: 0, behavior: 'smooth' }); } else finishStage(sg, res); } };
        try { Act[step.type](body, step, ctx); } catch (e) { console.error(e); body.textContent = 'Lỗi hoạt động: ' + step.type; }
      };
      const finishStage = (sg) => {
        const first = !st.stages[sg.key];
        st.stages[sg.key] = { at: A.today() }; A.save(); A.markDay();
        if (first) { A.addStars(1); A.award('first'); }
        A.log('Xong chặng "' + sg.name + '" – Bài ' + L.num);
        const all = L.stages.every(s => st.stages[s.key]);
        if (all && L.badge) A.award(L.badge.id);
        beep('star'); A.confetti();
        const nx = si + 1 < L.stages.length ? si + 1 : -1;
        const msg = nx >= 0 ? 'Hoàn thành chặng ' + (si + 1) + '! Bay tiếp chặng ' + (nx + 1) + ': ' + L.stages[nx].name + ' nhé?' : 'Hoàn thành cả bài ' + L.num + '! ' + A.profile().name + ' giỏi quá!';
        Voice.speak(msg);
        A.modal(`${A.bongImg('big bob')}<div class="stars">${first ? '<span>⭐</span>' : '<span>✨</span>'}</div><h2>${esc(msg)}</h2>${first ? '<p>Bạn nhận được <span class="num">1</span> sao!</p>' : ''}`,
          nx >= 0 ? [{ t: 'Về bản đồ', c: 'light', fn: () => A.go('map') }, { t: 'Bay tiếp 🚀', c: 'pink', fn: () => { si = nx; pi = 0; run(); window.scrollTo(0, 0); } }]
            : [{ t: 'Về bản đồ 🗺️', c: 'pink', fn: () => A.go('map') }]);
      };
      run();
    },
    /* Bố cục mới: mỗi chặng là một "chuyến" riêng, chấm 0–3 sao, xong thì về trang bài */
    openV2(root, L, st, id, si) {
      const sg = L.stages[si], main = L.stages.filter(s => !s.bonus);
      const num = L.stages.indexOf(sg) + 1;
      const scr = h(`<div class="screen"><div class="stagehead"><span class="sh-emo">${sg.icon}</span><div><div class="sh-meta">${sg.bonus ? '🎁 Chặng thưởng' : 'Chặng ' + num} · khoảng ${sg.minutes} phút</div><div class="sh-name">${esc(sg.name)}</div></div><div class="spacer"></div><div class="sh-steps"></div><span class="sh-voice"></span></div>
        <div class="progress"><div style="width:0"></div></div><div id="body"></div></div>`);
      $('.sh-voice', scr).appendChild(A.voiceBtn());
      root.appendChild(scr);
      this.timer = setInterval(() => { if (!document.hidden) { st.timeSec += 5; A.save(); } }, 5000);
      let pi = 0; const acc = { s: 0, t: 0 };
      const run = () => {
        Voice.stop(); this.leaves.forEach(f => f()); this.leaves = [];
        const body = $('#body', scr); body.innerHTML = '';
        $('.progress>div', scr).style.width = (pi / sg.steps.length * 100) + '%';
        $('.sh-steps', scr).innerHTML = sg.steps.map((x, k) => `<i class="${k < pi ? 'done' : k === pi ? 'on' : ''}"></i>`).join('');
        const step = sg.steps[pi];
        const ctx = { lessonId: id, onLeave: f => this.leaves.push(f), done: res => {
          if (res && res.total) { acc.s += Math.min(res.score || 0, res.total); acc.t += res.total; }
          pi++; if (pi < sg.steps.length) { run(); window.scrollTo({ top: 0, behavior: 'smooth' }); } else finish();
        } };
        try { Act[step.type](body, step, ctx); } catch (e) { console.error(e); body.textContent = 'Lỗi hoạt động: ' + step.type; }
      };
      const finish = () => {
        this.leave();
        const ratio = acc.t ? acc.s / acc.t : 1, stars = ratio >= .85 ? 3 : ratio >= .55 ? 2 : 1;
        const old = st.stages[sg.key], prev = old ? (old.stars || 1) : 0, best = Math.max(prev, stars);
        st.stages[sg.key] = { at: A.today(), stars: best, last: stars, score: acc.s, total: acc.t }; A.save(); A.markDay();
        if (best > prev) A.addStars(best - prev);
        if (!old) A.award('first');
        A.log('Xong chặng "' + sg.name + '" – Bài ' + L.num + ' (' + stars + ' sao)');
        if (main.every(s => st.stages[s.key]) && L.badge) A.award(L.badge.id);
        beep('star'); A.confetti(stars * 8);
        const nextMain = main.find(s => !st.stages[s.key]);
        const nx = nextMain ? L.stages.indexOf(nextMain) : -1;
        const pname = A.profile().name;
        const msg = (stars === 3 ? 'Tuyệt vời! ' : stars === 2 ? 'Giỏi lắm! ' : 'Hoàn thành rồi! ') + (acc.t ? 'Làm đúng ' + acc.s + ' trên ' + acc.t + ' lượt. ' : '') +
          (nx >= 0 ? 'Bay tiếp chặng ' + (nx + 1) + ': ' + L.stages[nx].name + ' nhé?' : sg.bonus ? 'Chặng thưởng xong rồi!' : 'Xong cả ' + main.length + ' chặng chính! ' + pname + ' có thể chơi chặng thưởng khi còn thời gian.');
        Voice.speak(msg);
        const starRow = [1, 2, 3].map(k => `<span class="${k <= stars ? '' : 'off'}" style="animation-delay:${k * .25}s">⭐</span>`).join('');
        A.modal(`${A.bongImg('big bob')}<div class="stars">${starRow}</div><h2>${esc(msg)}</h2>${best > prev ? `<p>Bạn nhận thêm <span class="num">${best - prev}</span> sao!</p>` : stars < 3 ? '<p>Làm lại chặng này để gom đủ <span class="num">3</span> sao nhé!</p>' : ''}`,
          [{ t: 'Về trang bài', c: 'light', fn: () => A.go('lessonIntro', id) }].concat(nx >= 0 ? [{ t: 'Chặng tiếp 🚀', c: 'pink', fn: () => A.go('lesson', { id, stage: nx }) }] : []));
      };
      run();
    }
  };
  window.Player = Player;
})();
