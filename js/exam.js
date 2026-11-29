/* Học KHTN 6 cùng Bông – Ôn tập học kì: bài kiểm tra 25 phút, chấm điểm, chỉ lỗi sai, hướng dẫn ôn */
(function () {
  'use strict';
  const A = window.App, { $, $$, h, esc, fmt, shuffle, beep, Voice } = A;
  const S = A.screens;
  const pt = x => (Math.round(x * 100) / 100).toString().replace('.', ',');
  const clone = o => JSON.parse(JSON.stringify(o));
  const LET = 'ABCDEFGH';
  const TIPS = {
    t7: 'Đơn vị cơ bản là giây (s), dụng cụ là đồng hồ. Thuộc 5 bước đo thời gian, biết chọn đồng hồ phù hợp. Tính giờ kết thúc = giờ bắt đầu + thời gian học + thời gian nghỉ.',
    t8: 'Nhiệt độ là số đo độ nóng, lạnh; đơn vị °C; nhiệt kế hoạt động nhờ sự nở vì nhiệt của chất lỏng. Nước đá tan 0 °C, nước sôi 100 °C. Chọn nhiệt kế có giới hạn đo phù hợp; các bước đo nhiệt độ cơ thể.',
    t12: 'Vật liệu dùng để làm ra đồ vật. Nhớ tính chất của kim loại, nhựa, gỗ, cao su, gốm, thuỷ tinh: dẫn điện, dẫn nhiệt, cách điện, dễ vỡ...',
    t13: 'Phân biệt vật liệu, nguyên liệu, nhiên liệu theo cách sử dụng. Ví dụ: đá vôi → xi măng, quặng → kim loại, nước biển → muối ăn.',
    t14: 'Nhiên liệu hoá thạch: than đá, dầu mỏ, khí tự nhiên (nguồn gốc, thể, khả năng cháy, ứng dụng). 3 việc nên làm, 3 việc nên tránh khi dùng nhiên liệu. Vì sao gas được pha chất có mùi.',
    t15: '5 nhóm chất dinh dưỡng (carbohydrate, protein, lipid, vitamin, chất khoáng), mỗi nhóm 5 ví dụ. Cách bảo quản thực phẩm. Tính số gam: protein, carbohydrate 4 kcal/g; lipid 9 kcal/g.',
    t22: 'Phân biệt vật sống và vật không sống. Cơ thể đơn bào và đa bào: ví dụ, điểm khác nhau.',
    t23: 'Cấp độ tổ chức: tế bào → mô → cơ quan → hệ cơ quan → cơ thể. Phối hợp hệ hô hấp, tuần hoàn, bài tiết khi chạy bộ.',
    t25: 'Bậc phân loại từ nhỏ đến lớn: loài, chi, họ, bộ, lớp, ngành, giới. Tên khoa học = tên chi + tên loài. Bảng đặc điểm 5 giới sinh vật.',
    t26: 'Khoá lưỡng phân: mỗi bước chia đôi theo một cặp đặc điểm đối lập; n sinh vật cần n − 1 bước.',
    t27: 'Hình dạng vi khuẩn (cầu, que, xoắn, phẩy). Cấu tạo: thành tế bào, màng tế bào, chất tế bào, vùng nhân, roi và chức năng. Bài toán phân đôi.',
    t40: 'Lực là đẩy hoặc kéo. Tác dụng của lực: đổi tốc độ, đổi hướng, làm biến dạng. Lực tiếp xúc và không tiếp xúc; phân tích tình huống đá bóng.'
  };
  const store = () => { const p = A.profile(); p.exams = p.exams || []; return p.exams; };

  /* ---------- Tạo đề: đảo thứ tự câu trong mỗi phần và đảo đáp án ---------- */
  function build(E, kind, base) {
    const qs = [];
    E.parts.forEach((part, pi) => {
      let list = part.slots.map((sl, si) => {
        let it;
        if (base) it = clone(base.find(q => q.pi === pi && q.si === si).item);
        else {
          it = kind === 'dc' ? sl.items[0] : shuffle(sl.items.length > 1 ? sl.items.slice(1) : sl.items)[0];
          it = it.gen ? E.GEN[it.gen]() : clone(it);
        }
        return { pi, si, pts: sl.pts, item: it };
      });
      shuffle(list).forEach(q => {
        const it = q.item;
        if (it.t === 'mc') q.ord = shuffle(it.o.map((x, k) => k));
        if (it.t === 'multi') q.ord = shuffle(it.o.map((x, k) => k));
        if (it.t === 'tf') q.ord = shuffle(it.s.map((x, k) => k));
        if (it.t === 'match') q.ord = shuffle(it.R.map((x, k) => k));
        if (it.t === 'order') q.ord = (() => { let o; do o = shuffle(it.items.map((x, k) => k)); while (o.every((v, k) => v === k) && o.length > 1); return o; })();
        if (it.t === 'fill') q.bank = shuffle(it.bank.slice());
        qs.push(q);
      });
    });
    return qs;
  }

  /* ---------- Chấm một câu: trả về tỉ lệ đúng 0..1 ---------- */
  function grade(q, ans) {
    const it = q.item; if (ans == null) return 0;
    if (it.t === 'mc') return ans === it.a ? 1 : 0;
    if (it.t === 'tf') return it.s.filter((s, k) => ans[k] === s[1]).length / it.s.length;
    if (it.t === 'fill') return it.a.filter((w, k) => ans[k] === w).length / it.a.length;
    if (it.t === 'match') return it.a.filter((r, k) => ans[k] === r).length / it.a.length;
    if (it.t === 'order') return ans.length === it.items.length ? ans.filter((v, k) => v === k).length / it.items.length : 0;
    if (it.t === 'num') return it.fields.filter((f, k) => { const v = parseFloat(String(ans[k] || '').replace(',', '.')); return !isNaN(v) && Math.abs(v - f.a) <= f.tol + 1e-9; }).length / it.fields.length;
    return 0;
  }
  const answered = (q, ans) => {
    if (ans == null) return false; const it = q.item;
    if (it.t === 'mc') return true;
    if (it.t === 'tf') return Object.keys(ans).length === it.s.length;
    if (it.t === 'fill') return it.a.every((w, k) => ans[k]);
    if (it.t === 'match') return it.a.every((w, k) => ans[k] != null);
    if (it.t === 'order') return ans.length === it.items.length;
    if (it.t === 'num') return it.fields.every((f, k) => String(ans[k] || '').trim() !== '');
    return false;
  };
  /* đáp án đúng / đáp án của em, dạng chữ */
  function show(q, ans, right) {
    const it = q.item, numF = v => String(v).replace('.', ',');
    if (it.t === 'mc') return right ? it.o[it.a] : (ans == null ? '(bỏ trống)' : it.o[ans]);
    if (it.t === 'tf') return it.s.map((s, k) => `${A.plain(s[0])} → ${right ? (s[1] ? 'Đúng' : 'Sai') : (ans && ans[k] != null ? (ans[k] ? 'Đúng' : 'Sai') : '?')}`).join('<br>');
    if (it.t === 'fill') return it.a.map((w, k) => `(${k + 1}) ${right ? w : (ans && ans[k]) || '…'}`).join('; ');
    if (it.t === 'match') return it.L.map((l, k) => `${A.plain(l).slice(0, 40)} → ${right ? A.plain(it.R[it.a[k]]) : (ans && ans[k] != null ? A.plain(it.R[ans[k]]) : '?')}`).join('<br>');
    if (it.t === 'order') return (right ? it.items.map((x, k) => k) : (ans || [])).map((k, n) => `${n + 1}. ${A.plain(it.items[k])}`).join('<br>') || '(bỏ trống)';
    if (it.t === 'num') return it.fields.map((f, k) => `${right ? numF(Math.round(f.a)) + (f.a % 1 ? ' (≈ ' + numF(f.a) + ')' : '') : (ans && ans[k]) || '…'} ${f.label}`).join('; ');
    return '';
  }

  /* ---------- Màn chọn đề ---------- */
  S.examHome = function (root) {
    const E = window.EXAM_HK1;
    root.appendChild(A.topbar('📝 ' + E.title, 'map'));
    const hist = store().slice(-8).reverse();
    const s = h(`<div class="screen exam-home">
      <div class="say">${A.bongImg('small bob')}<div class="bubble">Bài kiểm tra làm trong <span class="num">${E.minutes}</span> phút, thang điểm <span class="num">10</span>. Mỗi lần làm, câu hỏi và đáp án được <b>đảo vị trí</b>, nên phải hiểu bài chứ không học vẹt được đâu nhé!<button class="speak" id="spk">🔊</button></div></div>
      <div class="sgrid two">
        <button class="scard" id="dc"><div class="semo">📄</div><div class="smeta">${E.minutes} phút · 24 câu</div><div class="sname">Đề theo đề cương</div><div class="ssub">Câu hỏi bám sát đề cương ôn tập của trường</div></button>
        <button class="scard bonus" id="x"><div class="semo">🎲</div><div class="smeta">${E.minutes} phút · 24 câu</div><div class="sname">Đề luyện thêm</div><div class="ssub">Câu hỏi ngoài đề cương, cùng cấu trúc. Mỗi lần một đề khác</div></button>
      </div>
      <div class="card"><h3>📋 Cấu trúc đề</h3><ul>
        <li><b>Phần I. Trắc nghiệm</b> (<span class="num">5,33</span> điểm): <span class="num">16</span> câu nhiều lựa chọn và đúng/sai.</li>
        <li><b>Phần II. Tự luận</b> (<span class="num">4,67</span> điểm): <span class="num">8</span> câu điền từ, ghép nối, sắp xếp, tính toán.</li>
        <li>Phạm vi: Bài 7, 8, 12, 13, 14, 15, 22, 23, 25, 26, 27, 40.</li></ul>
        <p class="muted" style="font-size:16px">Đề cương yêu cầu trình bày câu tự luận vào vở. Ở đây phần tự luận được chuyển thành dạng bấm chọn, nhập số để máy chấm được.</p></div>
      ${hist.length ? `<div class="card" style="margin-top:14px"><h3>🕘 Các lần đã làm</h3><table class="result"><thead><tr><th>Ngày</th><th>Đề</th><th>Điểm</th><th>Thời gian</th></tr></thead><tbody>${hist.map(x => `<tr><td>${x.d}</td><td>${x.kind === 'dc' ? 'Theo đề cương' : 'Luyện thêm'}</td><td><b>${pt(x.score)}</b></td><td>${Math.ceil(x.sec / 60)} phút</td></tr>`).join('')}</tbody></table></div>` : ''}
    </div>`);
    $('#dc', s).onclick = () => { beep('tap'); A.go('exam', { kind: 'dc' }); };
    $('#x', s).onclick = () => { beep('tap'); A.go('exam', { kind: 'x' }); };
    $('#spk', s).onclick = () => Voice.speak($('.bubble', s).textContent);
    root.appendChild(s);
  };

  /* ---------- Làm bài ---------- */
  S.exam = function (root, arg) {
    const E = window.EXAM_HK1, kind = arg.kind;
    const qs = build(E, kind, arg.base), ans = {}, t0 = Date.now(), LIMIT = E.minutes * 60;
    let cur = 0, done = false;
    S.exam._dbg = { qs, ans };
    const bar = h(`<div class="topbar"><button class="iconbtn" id="backBtn" aria-label="Quay lại">⬅️</button><div class="name">${kind === 'dc' ? 'Đề theo đề cương' : 'Đề luyện thêm'}</div><div class="spacer"></div>
      <span class="pill" id="clock">⏱ ${E.minutes}:00</span><span class="pill" id="cnt">✏️ 0/${qs.length}</span></div>`);
    root.appendChild(bar);
    const s = h(`<div class="screen exam"><div class="qnav"></div><div id="qa"></div>
      <div class="stepnav"><button class="btn light" id="prev">⬅️ Câu trước</button><button class="btn pink" id="submit">📤 Nộp bài</button><button class="btn green" id="next">Câu sau ➡️</button></div></div>`);
    root.appendChild(s);
    $('#backBtn', bar).onclick = () => A.modal('<h2>Thoát bài kiểm tra?</h2><p>Bài làm sẽ không được lưu.</p>', [{ t: 'Ở lại', c: 'green' }, { t: 'Thoát', c: 'light', fn: () => { done = true; A.go('examHome'); } }]);
    const tick = setInterval(() => {
      if (!document.body.contains(s)) return clearInterval(tick);
      const left = Math.max(0, LIMIT - Math.floor((Date.now() - t0) / 1000));
      const c = $('#clock', bar); c.textContent = '⏱ ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); c.classList.toggle('late', left <= 300);
      if (left === 300) { A.toast('⏰ Còn 5 phút!'); Voice.speak('Còn năm phút nữa thôi!'); }
      if (!left && !done) { clearInterval(tick); A.toast('⏰ Hết giờ! Bài được nộp tự động.'); submit(); }
    }, 1000);
    const nav = () => {
      $('.qnav', s).innerHTML = qs.map((q, k) => `${k === 0 || q.pi !== qs[k - 1].pi ? `<span class="qpart">${q.pi ? 'II' : 'I'}</span>` : ''}<button class="qn ${k === cur ? 'on' : ''} ${answered(q, ans[k]) ? 'ok' : ''}" data-k="${k}">${k + 1}</button>`).join('');
      $$('.qn', s).forEach(b => b.onclick = () => { cur = +b.dataset.k; render(); });
      $('#cnt', bar).textContent = '✏️ ' + qs.filter((q, k) => answered(q, ans[k])).length + '/' + qs.length;
    };
    const setA = v => { ans[cur] = v; nav(); };
    function render() {
      const q = qs[cur], it = q.item, a = ans[cur];
      const box = $('#qa', s);
      box.innerHTML = `<div class="card qcard"><div class="qhead"><span>${E.parts[q.pi].name}</span><span>Câu ${cur + 1} · ${pt(q.pts)} điểm</span></div>
        <div class="question">${fmt(it.q)} <button class="speak" id="say">🔊</button></div><div class="qbody"></div></div>`;
      $('#say', box).onclick = () => Voice.speak(it.q + (it.t === 'mc' ? '. ' + q.ord.map((k, n) => LET[n] + '. ' + it.o[k]).join('. ') : ''));
      const body = $('.qbody', box);
      if (it.t === 'mc') {
        body.innerHTML = `<div class="choices one">${q.ord.map((k, n) => `<button class="choice ${a === k ? 'sel' : ''}" data-k="${k}"><b>${LET[n]}.</b> ${fmt(it.o[k])}</button>`).join('')}</div>`;
        $$('.choice', body).forEach(b => b.onclick = () => { beep('tap'); setA(+b.dataset.k); render(); });
      }
      if (it.t === 'tf') {
        const v = a || {};
        body.innerHTML = `<table class="tf">${q.ord.map((k, n) => `<tr><td><b>${'abcd'[n]})</b> ${fmt(it.s[k][0])}</td><td><button class="tfb ${v[k] === true ? 'sel' : ''}" data-k="${k}" data-v="1">Đúng</button></td><td><button class="tfb ${v[k] === false ? 'sel' : ''}" data-k="${k}" data-v="0">Sai</button></td></tr>`).join('')}</table>`;
        $$('.tfb', body).forEach(b => b.onclick = () => { beep('tap'); const nv = Object.assign({}, ans[cur] || {}); nv[+b.dataset.k] = b.dataset.v === '1'; setA(nv); render(); });
      }
      if (it.t === 'fill') {
        const v = a || {}; let n = 0;
        const html = esc(it.text).replace(/\{(\d+)\}/g, (m, k) => `<select class="blank" data-k="${k}"><option value="">(${+k + 1}) chọn…</option>${q.bank.map(w => `<option ${v[k] === w ? 'selected' : ''}>${esc(w)}</option>`).join('')}</select>`).replace(/\n/g, '<br>');
        body.innerHTML = `<div class="bankrow">${q.bank.map(w => `<span class="tag">${esc(w)}</span>`).join('')}</div><div class="filltext">${html}</div>`;
        $$('select', body).forEach(sel => sel.onchange = () => { const nv = Object.assign({}, ans[cur] || {}); nv[+sel.dataset.k] = sel.value; setA(nv); sel.classList.toggle('done', !!sel.value); });
        $$('select', body).forEach(sel => sel.classList.toggle('done', !!sel.value)); n++;
      }
      if (it.t === 'match') {
        const v = a || {};
        body.innerHTML = `<div class="matchgrid"><div><h4>Cột A</h4>${it.L.map((l, k) => `<div class="mrow"><div class="ml">${fmt(l)}</div><select data-k="${k}"><option value="">→ chọn…</option>${q.ord.map((r, n) => `<option value="${r}" ${v[k] === r ? 'selected' : ''}>${LET[n]}</option>`).join('')}</select></div>`).join('')}</div>
          <div><h4>Cột B</h4>${q.ord.map((r, n) => `<div class="mr"><b>${LET[n]}.</b> ${fmt(it.R[r].replace(/^[A-E]\.\s*/, ''))}</div>`).join('')}</div></div>`;
        $$('select', body).forEach(sel => sel.onchange = () => { const nv = Object.assign({}, ans[cur] || {}); if (sel.value === '') delete nv[+sel.dataset.k]; else nv[+sel.dataset.k] = +sel.value; setA(nv); });
      }
      if (it.t === 'order') {
        const v = a || [];
        body.innerHTML = `<p class="muted">Chạm lần lượt theo đúng thứ tự. Chạm vào ô đã xếp để bỏ ra.</p><div class="seq">${v.map((k, n) => `<button class="seqit" data-k="${k}">${n + 1}. ${fmt(it.items[k])}</button>`).join('')}</div>
          <div class="tagbar">${q.ord.filter(k => v.indexOf(k) < 0).map(k => `<button class="tag" data-k="${k}">${fmt(it.items[k])}</button>`).join('')}</div>`;
        $$('.tag', body).forEach(b => b.onclick = () => { beep('tap'); setA(v.concat(+b.dataset.k)); render(); });
        $$('.seqit', body).forEach(b => b.onclick = () => { beep('tap'); setA(v.filter(x => x !== +b.dataset.k)); render(); });
      }
      if (it.t === 'num') {
        const v = a || {};
        body.innerHTML = `<div class="numrow">${it.fields.map((f, k) => `<label class="numf"><input type="text" inputmode="decimal" data-k="${k}" value="${esc(v[k] || '')}" autocomplete="off"><span>${esc(f.label)}</span></label>`).join('')}</div><p class="muted" style="font-size:15px">Gõ số, dùng dấu phẩy cho số thập phân. Nháp ra giấy rồi điền kết quả nhé.</p>`;
        $$('input', body).forEach(inp => inp.oninput = () => { const nv = Object.assign({}, ans[cur] || {}); nv[+inp.dataset.k] = inp.value.replace(/[^0-9,.\-]/g, ''); ans[cur] = nv; nav(); });
      }
      $('#prev', s).style.visibility = cur ? 'visible' : 'hidden';
      $('#next', s).style.visibility = cur < qs.length - 1 ? 'visible' : 'hidden';
      nav(); window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    $('#prev', s).onclick = () => { if (cur) { cur--; render(); } };
    $('#next', s).onclick = () => { if (cur < qs.length - 1) { cur++; render(); } };
    $('#submit', s).onclick = () => {
      const left = qs.filter((q, k) => !answered(q, ans[k])).length;
      if (left) A.modal(`<h2>Còn <span class="num">${left}</span> câu chưa làm xong</h2><p>Em có muốn nộp bài luôn không?</p>`, [{ t: 'Làm tiếp', c: 'green' }, { t: 'Nộp bài', c: 'pink', fn: submit }]);
      else A.modal('<h2>Nộp bài nhé?</h2><p>Em đã làm hết các câu. Kiểm tra lại lần nữa cũng được!</p>', [{ t: 'Kiểm tra lại', c: 'light' }, { t: 'Nộp bài 📤', c: 'pink', fn: submit }]);
    };
    function submit() {
      if (done) return; done = true; clearInterval(tick);
      const sec = Math.min(LIMIT, Math.round((Date.now() - t0) / 1000));
      const res = qs.map((q, k) => { const r = grade(q, ans[k]); return { q, a: ans[k], r, got: r * q.pts }; });
      const score = Math.round(res.reduce((x, y) => x + y.got, 0) * 100) / 100;
      const lost = {}; res.forEach(x => { if (x.r < 1) lost[x.q.item.topic] = (lost[x.q.item.topic] || 0) + (1 - x.r) * x.q.pts; });
      store().push({ d: A.today(), kind, score, sec, lost }); A.save(); A.markDay();
      res.forEach(x => { if (x.r < 1) A.mistake('ex_' + x.q.item.topic + '_' + A.plain(x.q.item.q).slice(0, 30), 'Ôn tập HKI: ' + x.q.item.q, show(x.q, x.a, false).replace(/<br>/g, '; '), E.TOPICS[x.q.item.topic].lesson); });
      A.log('Làm bài ôn tập HKI (' + (kind === 'dc' ? 'theo đề cương' : 'luyện thêm') + '): ' + pt(score) + ' điểm');
      A.go('examResult', { kind, res, score, sec, lost, base: qs });
    }
    render();
  };

  /* ---------- Kết quả: điểm, lỗi sai, hướng dẫn ôn ---------- */
  S.examResult = function (root, R) {
    const E = window.EXAM_HK1;
    root.appendChild(A.topbar('📝 Kết quả bài kiểm tra', 'examHome'));
    const p1 = R.res.filter(x => x.q.pi === 0).reduce((a, x) => a + x.got, 0), p2 = R.res.filter(x => x.q.pi === 1).reduce((a, x) => a + x.got, 0);
    const sc = R.score, msg = sc >= 9 ? 'Xuất sắc! Em nắm bài rất chắc.' : sc >= 8 ? 'Giỏi lắm! Chỉ còn vài chỗ nhỏ cần ôn lại.' : sc >= 6.5 ? 'Khá tốt! Xem lại các lỗi sai bên dưới nhé.' : sc >= 5 ? 'Đạt rồi, nhưng cần ôn thêm các phần Bông chỉ bên dưới.' : 'Chưa đạt. Đừng buồn, ôn lại từng bài rồi làm lại nhé!';
    const wrong = R.res.map((x, k) => Object.assign({ n: k + 1 }, x)).filter(x => x.r < 1);
    const topics = Object.entries(R.lost).sort((a, b) => b[1] - a[1]);
    const s = h(`<div class="screen exam-res">
      <div class="card center scorecard">${A.bongImg('big bob')}<div class="bigscore"><span class="num">${pt(sc)}</span> / 10</div><h2>${esc(msg)}</h2>
        <div class="row" style="justify-content:center"><span class="pill">Phần I: ${pt(p1)} / 5,33</span><span class="pill">Phần II: ${pt(p2)} / 4,67</span><span class="pill">⏱ ${Math.floor(R.sec / 60)} phút ${R.sec % 60} giây</span><span class="pill">✅ ${R.res.filter(x => x.r === 1).length}/${R.res.length} câu đúng hết</span></div>
        <div class="row" style="justify-content:center;margin-top:16px"><button class="btn green" id="again">🔁 Làm lại (đảo câu hỏi và đáp án)</button><button class="btn light" id="other">${R.kind === 'dc' ? '🎲 Làm đề luyện thêm' : '🎲 Đề luyện thêm khác'}</button></div></div>
      ${topics.length ? `<div class="card" style="margin-top:16px"><h2>📚 Hướng dẫn ôn tập</h2><p>Bông xếp các phần em mất nhiều điểm nhất lên đầu:</p>${topics.map(([t, l]) => { const T = E.TOPICS[t], L = window.LESSONS[T.lesson]; return `<div class="guide"><div><b>Bài ${L ? L.num : ''}. ${esc(T.name)}</b> <span class="muted">(${esc(T.dc)})</span> · mất <span class="num">${pt(l)}</span> điểm<div class="tip">${esc(TIPS[t])}</div></div>${L ? `<button class="btn small" data-l="${T.lesson}">Ôn bài này ➜</button>` : ''}</div>`; }).join('')}</div>` : ''}
      ${wrong.length ? `<div class="card" style="margin-top:16px"><h2>❌ Các câu làm sai (${wrong.length})</h2>${wrong.map(x => `<div class="wrongq"><div class="qhead"><span>Câu ${x.n} · ${E.parts[x.q.pi].name}</span><span>${pt(x.got)} / ${pt(x.q.pts)} điểm</span></div>
        <div class="question">${fmt(x.q.item.q)}</div>
        <div class="ansrow mine"><b>Em trả lời:</b><div>${x.q.item.t === 'mc' || x.q.item.t === 'num' ? fmt(show(x.q, x.a, false)) : show(x.q, x.a, false)}</div></div>
        <div class="ansrow right"><b>Đáp án đúng:</b><div>${x.q.item.t === 'mc' || x.q.item.t === 'num' ? fmt(show(x.q, null, true)) : show(x.q, null, true)}</div></div>
        ${x.q.item.ex ? `<div class="explain">💡 ${fmt(x.q.item.ex)}</div>` : ''}</div>`).join('')}</div>` : '<div class="card center" style="margin-top:16px"><h2>🎉 Không sai câu nào!</h2></div>'}
    </div>`);
    $('#again', s).onclick = () => A.go('exam', { kind: R.kind, base: R.kind === 'x' ? R.base : null });
    $('#other', s).onclick = () => A.go('exam', { kind: 'x' });
    $$('[data-l]', s).forEach(b => b.onclick = () => A.go('lessonIntro', b.dataset.l));
    root.appendChild(s);
    beep('star'); if (sc >= 8) A.confetti(30);
    Voice.speak('Em được ' + pt(sc) + ' điểm. ' + msg);
  };
})();
