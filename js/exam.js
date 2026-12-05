/* Học KHTN 6 cùng Bông – Ôn tập học kì I
   Mục 1: Câu hỏi ôn tập theo đề cương (luyện từng bài, chấm ngay)
   Mục 2: Bài kiểm tra 25 phút rút từ mục 1 (Trắc nghiệm 53,33% + Tự luận 46,67%)
   Mục 3: Ôn luyện ngoài đề cương (luyện từng bài học + đề 25 phút cùng cấu trúc)
   Làm lại luôn đảo vị trí câu hỏi và đáp án; sau khi nộp: điểm, lỗi sai, hướng dẫn ôn, nút dẫn tới phần cần ôn. */
(function () {
  'use strict';
  const A = window.App, { $, $$, h, esc, fmt, shuffle, beep, Voice } = A;
  const S = A.screens;
  const pt = x => (Math.round(x * 100) / 100).toString().replace('.', ',');
  const clone = o => JSON.parse(JSON.stringify(o));
  const LET = 'ABCDEFGH';
  const EX = () => window.EXAM_HK1;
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
  const prof = () => { const p = A.profile(); p.exams = p.exams || []; p.practice = p.practice || {}; p.practiceWrong = p.practiceWrong || { dc: {}, x: {} }; return p; };
  const store = () => prof().exams;
  const bankOf = set => set === 'dc' ? EX().DC : EX().X;
  const BPof = kind => kind === 'dc' ? EX().BP_DC : EX().BP_X;
  const isDC = g => /^\d/.test(String(g));
  const dcbOf = it => isDC(it.g) ? parseInt(it.g, 10) : EX().TOPICS[it.topic].dcb;
  const dcAnswer = g => { const b = window.DC_HK1.bai.find(x => x.n === parseInt(g, 10)); return b && b.qs.find(q => q.id === String(g)); };

  /* ---------- Chuẩn bị một câu: đảo đáp án ---------- */
  function prep(q) {
    const it = q.item;
    if (it.t === 'mc' || it.t === 'multi') q.ord = shuffle(it.o.map((x, k) => k));
    if (it.t === 'tf') q.ord = shuffle(it.s.map((x, k) => k));
    if (it.t === 'match') q.ord = shuffle(it.R.map((x, k) => k));
    if (it.t === 'order') { let o; do o = shuffle(it.items.map((x, k) => k)); while (o.every((v, k) => v === k) && o.length > 1); q.ord = o; }
    if (it.t === 'fill') q.bank = shuffle(it.bank.slice());
    return q;
  }
  const make = raw => raw.gen ? Object.assign(EX().GEN[raw.gen](), { g: raw.g }) : clone(raw);

  /* ---------- Tạo đề 25 phút: chọn câu theo cấu trúc, đảo câu trong mỗi phần ---------- */
  function build(kind, base) {
    const bank = bankOf(kind), used = new Set(), qs = [];
    BPof(kind).forEach((part, pi) => {
      const list = part.slots.map((sl, si) => {
        let it;
        if (base) it = clone(base.find(q => q.pi === pi && q.si === si).item);
        else {
          const all = bank.filter(x => sl.g.indexOf(x.g) >= 0 && sl.t.indexOf(x.t) >= 0);
          const free = all.filter(x => !used.has(x)); const raw = shuffle(free.length ? free : all)[0];
          used.add(raw); it = make(raw);
        }
        return { pi, si, pts: sl.pts, item: it };
      });
      shuffle(list).forEach(q => qs.push(prep(q)));
    });
    return qs;
  }

  /* ---------- Chấm một câu: tỉ lệ đúng 0..1 ---------- */
  function grade(q, ans) {
    const it = q.item; if (ans == null) return 0;
    if (it.t === 'mc') return ans === it.a ? 1 : 0;
    if (it.t === 'multi') { const hit = ans.filter(k => it.a.indexOf(k) >= 0).length, bad = ans.length - hit; return Math.max(0, (hit - bad) / it.a.length); }
    if (it.t === 'tf') return it.s.filter((s, k) => ans[k] === s[1]).length / it.s.length;
    if (it.t === 'fill') return it.a.filter((w, k) => [].concat(w).indexOf(ans[k]) >= 0).length / it.a.length;
    if (it.t === 'match') return it.a.filter((r, k) => ans[k] === r).length / it.a.length;
    if (it.t === 'order') return ans.length === it.items.length ? ans.filter((v, k) => v === k).length / it.items.length : 0;
    if (it.t === 'num') return it.fields.filter((f, k) => { const v = parseFloat(String(ans[k] || '').replace(',', '.')); return !isNaN(v) && Math.abs(v - f.a) <= f.tol + 1e-9; }).length / it.fields.length;
    return 0;
  }
  const answered = (q, ans) => {
    if (ans == null) return false; const it = q.item;
    if (it.t === 'mc') return true;
    if (it.t === 'multi') return ans.length > 0;
    if (it.t === 'tf') return Object.keys(ans).length === it.s.length;
    if (it.t === 'fill') return it.a.every((w, k) => ans[k]);
    if (it.t === 'match') return it.a.every((w, k) => ans[k] != null);
    if (it.t === 'order') return ans.length === it.items.length;
    if (it.t === 'num') return it.fields.every((f, k) => String(ans[k] || '').trim() !== '');
    return false;
  };
  /* đáp án đúng / đáp án của em, dạng HTML */
  function show(q, ans, right) {
    const it = q.item, numF = v => String(v).replace('.', ',');
    if (it.t === 'mc') return fmt(right ? it.o[it.a] : (ans == null ? '(bỏ trống)' : it.o[ans]));
    if (it.t === 'multi') { const l = right ? it.a : (ans || []); return l.length ? l.map(k => '• ' + fmt(it.o[k])).join('<br>') : '(bỏ trống)'; }
    if (it.t === 'tf') return it.s.map((s, k) => `${fmt(s[0])} → <b>${right ? (s[1] ? 'Đúng' : 'Sai') : (ans && ans[k] != null ? (ans[k] ? 'Đúng' : 'Sai') : '?')}</b>`).join('<br>');
    if (it.t === 'fill') return it.a.map((w, k) => `(${k + 1}) ${esc(right ? [].concat(w).join(' / ') : (ans && ans[k]) || '…')}`).join('; ');
    if (it.t === 'match') return it.L.map((l, k) => `${fmt(l)} → <b>${right ? fmt(it.R[it.a[k]]) : (ans && ans[k] != null ? fmt(it.R[ans[k]]) : '?')}</b>`).join('<br>');
    if (it.t === 'order') return (right ? it.items.map((x, k) => k) : (ans || [])).map((k, n) => `${n + 1}. ${fmt(it.items[k])}`).join('<br>') || '(bỏ trống)';
    if (it.t === 'num') return it.fields.map((f, k) => `${right ? numF(Math.round(f.a)) + (f.a % 1 ? ' (≈ ' + numF(f.a) + ')' : '') : esc((ans && ans[k]) || '…')} ${esc(f.label)}`).join('; ');
    return '';
  }

  /* ---------- Vẽ phần trả lời của một câu (dùng chung cho đề và luyện tập) ---------- */
  function drawQ(body, q, a, setA, redraw) {
    const it = q.item;
    if (it.t === 'mc') {
      body.innerHTML = `<div class="choices one">${q.ord.map((k, n) => `<button class="choice ${a === k ? 'sel' : ''}" data-k="${k}"><b>${LET[n]}.</b> ${fmt(it.o[k])}</button>`).join('')}</div>`;
      $$('.choice', body).forEach(b => b.onclick = () => { beep('tap'); setA(+b.dataset.k); redraw(); });
    }
    if (it.t === 'multi') {
      const v = a || [];
      body.innerHTML = `<p class="muted" style="font-size:16px">Có thể có nhiều đáp án đúng. Chạm để chọn hoặc bỏ chọn.</p><div class="choices one">${q.ord.map((k, n) => `<button class="choice multi ${v.indexOf(k) >= 0 ? 'sel' : ''}" data-k="${k}"><span class="cbox">${v.indexOf(k) >= 0 ? '☑' : '☐'}</span> ${fmt(it.o[k])}</button>`).join('')}</div>`;
      $$('.choice', body).forEach(b => b.onclick = () => { beep('tap'); const k = +b.dataset.k; setA(v.indexOf(k) >= 0 ? v.filter(x => x !== k) : v.concat(k)); redraw(); });
    }
    if (it.t === 'tf') {
      const v = a || {};
      body.innerHTML = `<table class="tf">${q.ord.map((k, n) => `<tr data-k="${k}"><td><b>${'abcdef'[n]})</b> ${fmt(it.s[k][0])}</td><td><button class="tfb ${v[k] === true ? 'sel' : ''}" data-k="${k}" data-v="1">Đúng</button></td><td><button class="tfb ${v[k] === false ? 'sel' : ''}" data-k="${k}" data-v="0">Sai</button></td></tr>`).join('')}</table>`;
      $$('.tfb', body).forEach(b => b.onclick = () => { beep('tap'); const nv = Object.assign({}, v); nv[+b.dataset.k] = b.dataset.v === '1'; setA(nv); redraw(); });
    }
    if (it.t === 'fill') {
      const v = a || {};
      const html = esc(it.text).replace(/\{(\d+)\}/g, (m, k) => `<select class="blank" data-k="${k}"><option value="">(${+k + 1}) chọn…</option>${q.bank.map(w => `<option ${v[k] === w ? 'selected' : ''}>${esc(w)}</option>`).join('')}</select>`).replace(/\n/g, '<br>');
      body.innerHTML = `<div class="bankrow">${q.bank.map(w => `<span class="tag">${esc(w)}</span>`).join('')}</div><div class="filltext">${html}</div>`;
      $$('select', body).forEach(sel => { sel.classList.toggle('done', !!sel.value); sel.onchange = () => { const nv = Object.assign({}, a || {}); nv[+sel.dataset.k] = sel.value; a = nv; setA(nv); sel.classList.toggle('done', !!sel.value); }; });
    }
    if (it.t === 'match') {
      const v = a || {};
      body.innerHTML = `<div class="matchgrid"><div><h4>Cột A</h4>${it.L.map((l, k) => `<div class="mrow"><div class="ml">${fmt(l)}</div><select data-k="${k}"><option value="">→ chọn…</option>${q.ord.map((r, n) => `<option value="${r}" ${v[k] === r ? 'selected' : ''}>${LET[n]}</option>`).join('')}</select></div>`).join('')}</div>
        <div><h4>Cột B</h4>${q.ord.map((r, n) => `<div class="mr"><b>${LET[n]}.</b> ${fmt(it.R[r].replace(/^[A-E]\.\s*/, ''))}</div>`).join('')}</div></div>`;
      $$('select', body).forEach(sel => sel.onchange = () => { const nv = Object.assign({}, a || {}); if (sel.value === '') delete nv[+sel.dataset.k]; else nv[+sel.dataset.k] = +sel.value; a = nv; setA(nv); });
    }
    if (it.t === 'order') {
      const v = a || [];
      body.innerHTML = `<p class="muted">Chạm lần lượt theo đúng thứ tự. Chạm vào ô đã xếp để bỏ ra.</p><div class="seq">${v.map((k, n) => `<button class="seqit" data-k="${k}">${n + 1}. ${fmt(it.items[k])}</button>`).join('')}</div>
        <div class="tagbar">${q.ord.filter(k => v.indexOf(k) < 0).map(k => `<button class="tag" data-k="${k}">${fmt(it.items[k])}</button>`).join('')}</div>`;
      $$('.tag', body).forEach(b => b.onclick = () => { beep('tap'); setA(v.concat(+b.dataset.k)); redraw(); });
      $$('.seqit', body).forEach(b => b.onclick = () => { beep('tap'); setA(v.filter(x => x !== +b.dataset.k)); redraw(); });
    }
    if (it.t === 'num') {
      const v = a || {};
      body.innerHTML = `<div class="numrow">${it.fields.map((f, k) => `<label class="numf"><input type="text" inputmode="decimal" data-k="${k}" value="${esc(v[k] || '')}" autocomplete="off"><span>${esc(f.label)}</span></label>`).join('')}</div><p class="muted" style="font-size:15px">Gõ số, dùng dấu phẩy cho số thập phân. Nháp ra giấy rồi điền kết quả nhé.</p>`;
      $$('input', body).forEach(inp => inp.oninput = () => { const nv = Object.assign({}, a || {}); nv[+inp.dataset.k] = inp.value.replace(/[^0-9,.\-]/g, ''); a = nv; setA(nv); });
    }
  }
  const sayQ = q => { const it = q.item; Voice.speak(it.q + ((it.t === 'mc' || it.t === 'multi') ? '. ' + q.ord.map((k, n) => LET[n] + '. ' + it.o[k]).join('. ') : '')); };

  /* ================= MÀN CHỌN: 3 MỤC ================= */
  const best = k => { const l = store().filter(x => x.kind === k); return l.length ? pt(Math.max.apply(null, l.map(x => x.score))) : '—'; };
  const setProgress = set => { const P = prof().practice, G = EX().SETS[set].groups; const done = G.filter(g => P[set + ':' + g.key]).length, good = G.filter(g => (P[set + ':' + g.key] || {}).best >= 80).length; return { done, good, n: G.length }; };
  S.examHome = function (root) {
    const E = EX();
    root.appendChild(A.topbar('📝 ' + E.title, 'map'));
    const hist = store().slice(-8).reverse(), p1 = setProgress('dc'), p3 = setProgress('x');
    const s = h(`<div class="screen exam-home">
      <div class="say">${A.bongImg('small bob')}<div class="bubble">Ôn tập học kì I có <span class="num">3</span> mục. Nên học theo thứ tự: luyện câu hỏi đề cương trước, rồi làm bài kiểm tra <span class="num">${E.minutes}</span> phút, cuối cùng luyện thêm phần ngoài đề cương. Mỗi lần làm lại, câu hỏi và đáp án đều được <b>đảo vị trí</b>, nên phải hiểu bài chứ không học vẹt được đâu nhé!<button class="speak" id="spk">🔊</button></div><span class="sh-voice"></span></div>
      <div class="sgrid">
        <button class="scard" id="m1"><div class="semo">📖</div><div class="smeta">Mục 1 · ${E.SETS.dc.groups.length} bài · ${E.DC.length} câu</div><div class="sname">Câu hỏi ôn tập theo đề cương</div><div class="ssub">Đủ ý mọi câu trong đề cương, chuyển thành câu chọn đáp án, sắp xếp, ghép nối. Chấm ngay từng câu</div><div class="dcprog"><div style="width:${p1.good / p1.n * 100}%"></div></div><div class="smeta">Đã đạt từ 80%: ${p1.good}/${p1.n} bài</div></button>
        <button class="scard" id="m2"><div class="semo">⏱️</div><div class="smeta">Mục 2 · ${E.minutes} phút · 24 câu</div><div class="sname">Bài kiểm tra 25 phút</div><div class="ssub">Rút từ câu hỏi đề cương. Trắc nghiệm 53,33% + Tự luận 46,67%</div><div class="smeta">Điểm cao nhất: <b>${best('dc')}</b></div></button>
        <button class="scard bonus" id="m3"><div class="semo">🎲</div><div class="smeta">Mục 3 · ${E.SETS.x.groups.length} bài · ${E.X.length} câu</div><div class="sname">Ôn luyện ngoài đề cương</div><div class="ssub">Câu hỏi mới phủ cả 12 bài học, cùng kiểu câu. Có đề ${E.minutes} phút cùng cấu trúc</div><div class="smeta">Đã đạt từ 80%: ${p3.good}/${p3.n} bài · Điểm đề cao nhất: <b>${best('x')}</b></div></button>
      </div>
      <div class="card"><h3>📋 Cấu trúc bài kiểm tra (theo đề cương)</h3><ul>
        <li><b>Phần I. Trắc nghiệm</b> (<span class="num">53,33%</span> = <span class="num">5,33</span> điểm): <span class="num">16</span> câu một lựa chọn, nhiều lựa chọn, đúng/sai.</li>
        <li><b>Phần II. Tự luận</b> (<span class="num">46,67%</span> = <span class="num">4,67</span> điểm): <span class="num">8</span> câu điền khuyết, ghép nối, sắp xếp, tính toán.</li>
        <li>Phạm vi: Bài 7, 8, 12, 13, 14, 15, 22, 23, 25, 26, 27, 40.</li></ul>
        <p class="muted" style="font-size:16px">Đề cương yêu cầu trình bày câu tự luận vào vở. Bài trình bày mẫu của từng câu có trong mục 1, nút <b>📄 Đáp án tự luận</b>.</p></div>
      ${hist.length ? `<div class="card" style="margin-top:14px"><h3>🕘 Các lần làm bài kiểm tra</h3><table class="result"><thead><tr><th>Ngày</th><th>Đề</th><th>Điểm</th><th>Thời gian</th></tr></thead><tbody>${hist.map(x => `<tr><td>${x.d}</td><td>${x.kind === 'dc' ? 'Theo đề cương' : 'Ngoài đề cương'}</td><td><b>${pt(x.score)}</b></td><td>${Math.ceil(x.sec / 60)} phút</td></tr>`).join('')}</tbody></table></div>` : ''}
    </div>`);
    $('.sh-voice', s).appendChild(A.voiceBtn());
    $('#m1', s).onclick = () => { beep('tap'); A.go('practiceHome', { set: 'dc' }); };
    $('#m2', s).onclick = () => { beep('tap'); A.go('exam', { kind: 'dc' }); };
    $('#m3', s).onclick = () => { beep('tap'); A.go('practiceHome', { set: 'x' }); };
    $('#spk', s).onclick = () => Voice.speak($('.bubble', s).textContent);
    root.appendChild(s);
  };

  /* ================= MỤC 1 & 3: DANH SÁCH BÀI LUYỆN ================= */
  const lines = a => (a || []).map(x => `<p>${fmt(x)}</p>`).join('');
  const dcAnsHTML = q => `${q.table ? `<div class="tblwrap"><table class="dc-tbl"><thead><tr>${q.table[0].map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${q.table.slice(1).map(r => `<tr>${r.map((c, k) => k ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}${lines(q.a)}`;
  S.practiceHome = function (root, arg) {
    const E = EX(), set = (arg && arg.set) || 'dc', SET = E.SETS[set], bank = bankOf(set), P = prof().practice, W = prof().practiceWrong[set];
    root.appendChild(A.topbar((set === 'dc' ? '📖 ' : '🎲 ') + SET.title, 'examHome'));
    const nWrong = Object.keys(W).filter(i => bank[+i]).length;
    const s = h(`<div class="screen dc-study">
      <div class="say">${A.bongImg('small bob')}<div class="bubble">${set === 'dc' ? `Mỗi câu hỏi trong đề cương được tách thành nhiều câu nhỏ để ôn cho nhanh. Chọn một bài, trả lời từng câu, Bông chấm ngay và giải thích. Bài trình bày mẫu xem ở nút <b>📄 Đáp án tự luận</b>.` : `Phần này có câu hỏi mới, không có trong đề cương, phủ cả <span class="num">12</span> bài học. Luyện từng bài, hoặc làm đề <span class="num">${E.minutes}</span> phút cùng cấu trúc đề cương.`}<button class="speak" id="spk">🔊</button></div><span class="sh-voice"></span></div>
      <div class="row" style="margin-bottom:12px;flex-wrap:wrap">
        <button class="btn small pink" id="mix">🔀 Ôn ngẫu nhiên 20 câu</button>
        ${nWrong ? `<button class="btn small" id="wrongAll">❗ Ôn lại các câu từng sai (${nWrong})</button>` : ''}
        ${set === 'x' ? `<button class="btn small green" id="xtest">⏱️ Làm đề ${E.minutes} phút ngoài đề cương</button>` : `<button class="btn small green" id="dctest">⏱️ Làm bài kiểm tra ${E.minutes} phút</button>`}
      </div>
      <div class="pgrid"></div></div>`);
    $('.sh-voice', s).appendChild(A.voiceBtn());
    SET.groups.forEach(g => {
      const items = bank.filter(it => g.test(it.g)), st = P[set + ':' + g.key], b = set === 'dc' && window.DC_HK1.bai.find(x => x.n === g.b);
      const L = window.LESSONS[set === 'dc' ? (b.lessons[0]) : E.TOPICS[g.key].lesson];
      const c = h(`<div class="card pcard ${st && st.best >= 80 ? 'good' : ''}" id="pg${g.key}"><div class="dc-head"><span class="dc-emo">${g.icon}</span><div style="flex:1"><div class="sh-meta">${set === 'dc' ? 'Đề cương' : 'Bài học'} · ${items.length} câu</div><h3 style="margin:2px 0">${esc(g.name)}</h3>
        <div class="dcprog"><div style="width:${st ? st.best : 0}%"></div></div><div class="muted" style="font-size:15px">${st ? `Cao nhất ${st.best}% · lần gần nhất ${st.last}% · đã luyện ${st.n} lần` : 'Chưa luyện'}</div></div></div>
        <div class="row" style="margin-top:10px;flex-wrap:wrap"><button class="btn small green go">${st ? '🔁 Luyện lại' : '▶️ Bắt đầu luyện'}</button>${b ? '<button class="btn small light ans">📄 Đáp án tự luận</button>' : ''}${L ? `<button class="btn small light les">📚 Học lại Bài ${L.num}</button>` : ''}</div>
        ${b ? `<div class="dc-ans-all" hidden>${b.qs.map(q => `<div class="dc-q"><div class="dc-qt"><span class="dc-no">${q.id}</span><div class="question">${fmt(q.q).replace(/\n/g, '<br>')}</div></div><div class="dc-ans">${dcAnsHTML(q)}</div></div>`).join('')}</div>` : ''}</div>`);
      $('.go', c).onclick = () => { beep('tap'); A.go('practice', { set, key: g.key, first: !st }); };
      if (b) $('.ans', c).onclick = () => { const d = $('.dc-ans-all', c); d.hidden = !d.hidden; $('.ans', c).textContent = d.hidden ? '📄 Đáp án tự luận' : '🙈 Ẩn đáp án tự luận'; beep('flip'); };
      if (L) $('.les', c).onclick = () => A.go('lessonIntro', set === 'dc' ? b.lessons[0] : E.TOPICS[g.key].lesson);
      $('.pgrid', s).appendChild(c);
    });
    $('#mix', s).onclick = () => A.go('practice', { set, mix: true });
    if ($('#wrongAll', s)) $('#wrongAll', s).onclick = () => A.go('practice', { set, ids: Object.keys(W).map(Number).filter(i => bank[i]) });
    if ($('#xtest', s)) $('#xtest', s).onclick = () => A.go('exam', { kind: 'x' });
    if ($('#dctest', s)) $('#dctest', s).onclick = () => A.go('exam', { kind: 'dc' });
    $('#spk', s).onclick = () => Voice.speak($('.bubble', s).textContent);
    root.appendChild(s);
    if (arg && arg.key) setTimeout(() => { const el = $('#pg' + arg.key, s); if (el) { const d = $('.dc-ans-all', el); if (d && arg.open !== false) { d.hidden = false; $('.ans', el).textContent = '🙈 Ẩn đáp án tự luận'; } el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 2400); } }, 200);
  };
  S.dcStudy = (root, arg) => S.practiceHome(root, { set: 'dc', key: arg && arg.b ? String(arg.b) : null });

  /* ================= LUYỆN TẬP: TỪNG CÂU, CHẤM NGAY ================= */
  S.practice = function (root, arg) {
    const E = EX(), set = arg.set, bank = bankOf(set), SET = E.SETS[set], P = prof().practice, W = prof().practiceWrong[set];
    const grp = arg.key ? SET.groups.find(g => g.key === arg.key) : null;
    let ids;
    if (arg.base) ids = arg.base;
    else if (arg.ids) ids = arg.ids.slice();
    else if (arg.mix) ids = shuffle(bank.map((x, i) => i)).slice(0, 20);
    else ids = bank.map((x, i) => i).filter(i => grp.test(bank[i].g));
    if (!arg.first) ids = shuffle(ids);   // lần đầu: theo thứ tự đề cương; làm lại: đảo vị trí câu hỏi
    const qs = ids.map(i => prep({ id: i, pi: 0, pts: 1, item: make(bank[i]) }));
    const title = grp ? grp.name : arg.mix ? 'Ôn ngẫu nhiên' : 'Ôn lại câu từng sai';
    const bar = h(`<div class="topbar"><button class="iconbtn" id="backBtn" aria-label="Quay lại">⬅️</button><div class="name">${esc(title)}</div><div class="spacer"></div><span class="pill" id="pc">Câu 1/${qs.length}</span><span class="pill" id="ps">✅ 0</span></div>`);
    bar.insertBefore(A.voiceBtn(), $('#pc', bar));
    $('#backBtn', bar).onclick = () => A.go('practiceHome', { set, key: arg.key });
    root.appendChild(bar);
    const s = h(`<div class="screen exam practice"><div class="progress"><div style="width:0"></div></div><div id="qa"></div></div>`);
    root.appendChild(s);
    let cur = 0, ok = 0; const res = [];
    function render() {
      const q = qs[cur], it = q.item; let a = null, checked = false;
      $('#pc', bar).textContent = `Câu ${cur + 1}/${qs.length}`; $('#ps', bar).textContent = '✅ ' + ok;
      $('.progress>div', s).style.width = (cur / qs.length * 100) + '%';
      const tag = isDC(it.g) ? `Đề cương câu ${it.g}` : 'Bài ' + (window.LESSONS[E.TOPICS[it.topic].lesson] || {}).num + '. ' + E.TOPICS[it.topic].name;
      const box = $('#qa', s);
      box.innerHTML = `<div class="card qcard"><div class="qhead"><span>${esc(tag)}</span><span>Câu ${cur + 1}/${qs.length}</span></div>
        <div class="question">${fmt(it.q)} <button class="speak" id="say">🔊</button></div><div class="qbody"></div>
        <div class="row" style="margin-top:14px"><div class="spacer"></div><button class="btn pink" id="check" disabled>Kiểm tra ✔️</button></div><div id="fb"></div></div>`;
      $('#say', box).onclick = () => sayQ(q);
      const body = $('.qbody', box), chk = $('#check', box);
      const setA = v => { a = v; chk.disabled = !answered(q, a); };
      const redraw = () => { if (!checked) drawQ(body, q, a, setA, redraw); };
      redraw();
      chk.onclick = () => {
        checked = true; const r = grade(q, a), right = r === 1;
        body.classList.add('locked'); $$('button,select,input', body).forEach(x => x.disabled = true);
        if (it.t === 'mc') $$('.choice', body).forEach(x => { if (+x.dataset.k === it.a) x.classList.add('right'); else if (+x.dataset.k === a) x.classList.add('wrong'); });
        if (it.t === 'multi') $$('.choice', body).forEach(x => { const k = +x.dataset.k, good = it.a.indexOf(k) >= 0, sel = a.indexOf(k) >= 0; if (good) x.classList.add('right'); else if (sel) x.classList.add('wrong'); });
        if (it.t === 'tf') it.s.forEach((st, k) => { const tr = $(`tr[data-k="${k}"]`, body); tr.classList.add(a[k] === st[1] ? 'tf-ok' : 'tf-bad'); });
        res.push({ q, a, r }); if (right) { ok++; beep('ok'); delete W[q.id]; A.right('pr_' + set + q.id); } else { beep('bad'); W[q.id] = 1; A.mistake('pr_' + set + q.id, it.q, A.plain(show(q, a, false).replace(/<br>/g, '; ').replace(/<[^>]+>/g, '')), E.TOPICS[it.topic].lesson); }
        A.save(); $('#ps', bar).textContent = '✅ ' + ok;
        const dca = isDC(it.g) && dcAnswer(it.g);
        $('#fb', box).innerHTML = `<div class="explain ${right ? 'good' : 'bad'}">${right ? '🎉 <b>Đúng rồi!</b>' : r > 0 ? '🤏 <b>Đúng một phần.</b>' : '💡 <b>Chưa đúng.</b>'} ${fmt(it.ex || '')}</div>
          ${right ? '' : `<div class="ansrow right"><b>Đáp án đúng:</b><div>${show(q, null, true)}</div></div>`}
          ${dca ? `<details class="dcref"><summary>📄 Xem đáp án tự luận câu ${esc(it.g)} trong đề cương</summary><div class="dc-ans">${dcAnsHTML(dca)}</div></details>` : ''}
          <div class="row" style="margin-top:12px"><div class="spacer"></div><button class="btn green" id="nx">${cur + 1 < qs.length ? 'Câu tiếp ➜' : 'Xem kết quả 🏁'}</button></div>`;
        chk.remove();
        Voice.speak((right ? 'Đúng rồi! ' : 'Chưa đúng. ') + (it.ex || ''));
        $('#nx', box).onclick = () => { cur++; if (cur < qs.length) { render(); window.scrollTo({ top: 0, behavior: 'smooth' }); } else finish(); };
      };
    }
    function finish() {
      const pct = Math.round(ok / qs.length * 100), key = set + ':' + (arg.key || (arg.mix ? 'mix' : 'wrong'));
      if (grp) { const o = P[key] || { best: 0, n: 0 }; P[key] = { best: Math.max(o.best, pct), last: pct, n: o.n + 1, d: A.today() }; }
      A.save(); A.markDay(); if (pct >= 80 && grp) A.addStars(1);
      A.log('Luyện ' + (set === 'dc' ? 'câu hỏi đề cương' : 'ngoài đề cương') + ' – ' + title + ': ' + ok + '/' + qs.length);
      const wrong = res.filter(x => x.r < 1);
      const nextG = grp && SET.groups[SET.groups.indexOf(grp) + 1];
      const msg = pct === 100 ? 'Tuyệt vời, đúng hết!' : pct >= 80 ? 'Giỏi lắm! Xem lại vài câu sai nhé.' : pct >= 50 ? 'Khá rồi! Ôn lại các câu sai rồi làm lại nhé.' : 'Cần ôn thêm. Đọc đáp án tự luận rồi làm lại nhé!';
      $('#qa', s).innerHTML = ''; $('.progress>div', s).style.width = '100%';
      const L = window.LESSONS[grp ? (set === 'dc' ? window.DC_HK1.bai.find(b => b.n === grp.b).lessons[0] : E.TOPICS[grp.key].lesson) : ''];
      const box = h(`<div><div class="card center scorecard">${A.bongImg('big bob')}<div class="bigscore"><span class="num">${ok}</span> / ${qs.length}</div><h2>${esc(msg)} (${pct}%)</h2>
        <div class="row" style="justify-content:center;margin-top:12px;flex-wrap:wrap"><button class="btn green" id="again">🔁 Làm lại (đảo câu hỏi và đáp án)</button>${wrong.length ? `<button class="btn pink" id="redo">❗ Làm lại ${wrong.length} câu sai</button>` : ''}${nextG ? `<button class="btn light" id="next">Bài tiếp: ${esc(nextG.name)} ➜</button>` : ''}<button class="btn light" id="home">📋 Danh sách bài</button>${L ? `<button class="btn light" id="les">📚 Học lại Bài ${L.num}</button>` : ''}</div></div>
        ${wrong.length ? `<div class="card" style="margin-top:16px"><h2>❌ Các câu chưa đúng (${wrong.length})</h2>${wrong.map((x, n) => { const it = x.q.item, dca = isDC(it.g) && dcAnswer(it.g); return `<div class="wrongq"><div class="qhead"><span>${isDC(it.g) ? 'Đề cương câu ' + esc(it.g) : esc(E.TOPICS[it.topic].name)}</span></div><div class="question">${fmt(it.q)}</div>
          <div class="ansrow mine"><b>Em trả lời:</b><div>${show(x.q, x.a, false)}</div></div><div class="ansrow right"><b>Đáp án đúng:</b><div>${show(x.q, null, true)}</div></div>${it.ex ? `<div class="explain">💡 ${fmt(it.ex)}</div>` : ''}
          ${dca ? `<details class="dcref"><summary>📄 Đáp án tự luận câu ${esc(it.g)}</summary><div class="dc-ans">${dcAnsHTML(dca)}</div></details>` : ''}</div>`; }).join('')}</div>` : ''}</div>`);
      $('#qa', s).appendChild(box);
      $('#again', box).onclick = () => A.go('practice', Object.assign({}, arg, { base: ids, first: false, ids: null, mix: false }));
      if ($('#redo', box)) $('#redo', box).onclick = () => A.go('practice', { set, key: arg.key, ids: wrong.map(x => x.q.id) });
      if ($('#next', box)) $('#next', box).onclick = () => A.go('practice', { set, key: nextG.key, first: !P[set + ':' + nextG.key] });
      $('#home', box).onclick = () => A.go('practiceHome', { set, key: arg.key });
      if ($('#les', box)) $('#les', box).onclick = () => A.go('lessonIntro', L.id || (set === 'dc' ? window.DC_HK1.bai.find(b => b.n === grp.b).lessons[0] : E.TOPICS[grp.key].lesson));
      beep('star'); if (pct >= 80) A.confetti(20);
      Voice.speak('Em đúng ' + ok + ' trên ' + qs.length + ' câu. ' + msg);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    render();
  };

  /* ================= LÀM BÀI KIỂM TRA 25 PHÚT ================= */
  S.exam = function (root, arg) {
    const E = EX(), kind = arg.kind, BP = BPof(kind);
    const qs = build(kind, arg.base), ans = {}, t0 = Date.now(), LIMIT = E.minutes * 60;
    let cur = 0, done = false;
    S.exam._dbg = { qs, ans };
    const bar = h(`<div class="topbar"><button class="iconbtn" id="backBtn" aria-label="Quay lại">⬅️</button><div class="name">${kind === 'dc' ? 'Bài kiểm tra 25 phút (đề cương)' : 'Đề ngoài đề cương'}</div><div class="spacer"></div>
      <span class="pill" id="clock">⏱ ${E.minutes}:00</span><span class="pill" id="cnt">✏️ 0/${qs.length}</span></div>`);
    bar.insertBefore(A.voiceBtn(), $('#clock', bar));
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
    function render() {
      const q = qs[cur], it = q.item;
      const box = $('#qa', s);
      box.innerHTML = `<div class="card qcard"><div class="qhead"><span>${BP[q.pi].name}</span><span>Câu ${cur + 1} · ${pt(q.pts)} điểm</span></div>
        <div class="question">${fmt(it.q)} <button class="speak" id="say">🔊</button></div><div class="qbody"></div></div>`;
      $('#say', box).onclick = () => sayQ(q);
      drawQ($('.qbody', box), q, ans[cur], v => { ans[cur] = v; nav(); }, render);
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
      const score = Math.min(10, Math.round(res.reduce((x, y) => x + y.got, 0) * 100) / 100);
      const lost = {}; res.forEach(x => { if (x.r < 1) lost[x.q.item.topic] = (lost[x.q.item.topic] || 0) + (1 - x.r) * x.q.pts; });
      store().push({ d: A.today(), kind, score, sec, lost }); A.save(); A.markDay();
      res.forEach(x => { if (x.r < 1) A.mistake('ex_' + x.q.item.topic + '_' + A.plain(x.q.item.q).slice(0, 30), 'Ôn tập HKI: ' + x.q.item.q, A.plain(show(x.q, x.a, false).replace(/<br>/g, '; ').replace(/<[^>]+>/g, '')), E.TOPICS[x.q.item.topic].lesson); });
      A.log('Làm bài kiểm tra ôn tập HKI (' + (kind === 'dc' ? 'theo đề cương' : 'ngoài đề cương') + '): ' + pt(score) + ' điểm');
      A.go('examResult', { kind, res, score, sec, lost, base: qs });
    }
    render();
  };

  /* ================= KẾT QUẢ: ĐIỂM, LỖI SAI, HƯỚNG DẪN ÔN ================= */
  S.examResult = function (root, R) {
    const E = EX(), BP = BPof(R.kind);
    root.appendChild(A.topbar('📝 Kết quả bài kiểm tra', 'examHome'));
    const p1 = R.res.filter(x => x.q.pi === 0).reduce((a, x) => a + x.got, 0), p2 = R.res.filter(x => x.q.pi === 1).reduce((a, x) => a + x.got, 0);
    const sc = R.score, msg = sc >= 9 ? 'Xuất sắc! Em nắm bài rất chắc.' : sc >= 8 ? 'Giỏi lắm! Chỉ còn vài chỗ nhỏ cần ôn lại.' : sc >= 6.5 ? 'Khá tốt! Xem lại các lỗi sai bên dưới nhé.' : sc >= 5 ? 'Đạt rồi, nhưng cần ôn thêm các phần Bông chỉ bên dưới.' : 'Chưa đạt. Đừng buồn, ôn lại từng phần rồi làm lại nhé!';
    const wrong = R.res.map((x, k) => Object.assign({ n: k + 1 }, x)).filter(x => x.r < 1);
    const topics = Object.entries(R.lost).sort((a, b) => b[1] - a[1]);
    /* nút dẫn tới phần cần ôn của từng câu sai */
    const reviewBtn = it => {
      if (isDC(it.g)) return `<button class="btn small pink" data-ps="dc" data-pk="${parseInt(it.g, 10)}">📖 Ôn lại: Đề cương câu ${esc(it.g)} ➜</button>`;
      return `<button class="btn small pink" data-ps="x" data-pk="${it.topic}">📖 Ôn lại: ${esc(E.TOPICS[it.topic].name)} ➜</button><button class="btn small light" data-ps="dc" data-pk="${E.TOPICS[it.topic].dcb}">📄 Câu hỏi đề cương Bài ${E.TOPICS[it.topic].dcb}</button>`;
    };
    const s = h(`<div class="screen exam-res">
      <div class="card center scorecard">${A.bongImg('big bob')}<div class="bigscore"><span class="num">${pt(sc)}</span> / 10</div><h2>${esc(msg)}</h2>
        <div class="row" style="justify-content:center"><span class="pill">Phần I: ${pt(p1)} / 5,33</span><span class="pill">Phần II: ${pt(p2)} / 4,67</span><span class="pill">⏱ ${Math.floor(R.sec / 60)} phút ${R.sec % 60} giây</span><span class="pill">✅ ${R.res.filter(x => x.r === 1).length}/${R.res.length} câu đúng hết</span></div>
        <div class="row" style="justify-content:center;margin-top:16px;flex-wrap:wrap"><button class="btn green" id="again">🔁 Làm lại đề này (đảo câu hỏi và đáp án)</button><button class="btn light" id="newone">🆕 Làm đề khác</button><button class="btn light" id="other">${R.kind === 'dc' ? '🎲 Đề ngoài đề cương' : '⏱️ Bài kiểm tra theo đề cương'}</button></div></div>
      ${topics.length ? `<div class="card" style="margin-top:16px"><h2>📚 Hướng dẫn ôn tập</h2><p>Bông xếp các phần em mất nhiều điểm nhất lên đầu:</p>${topics.map(([t, l]) => { const T = E.TOPICS[t], L = window.LESSONS[T.lesson]; return `<div class="guide"><div><b>Bài ${L ? L.num : ''}. ${esc(T.name)}</b> <span class="muted">(${esc(T.dc)})</span> · mất <span class="num">${pt(l)}</span> điểm<div class="tip">${esc(TIPS[t])}</div></div><div class="gbtns"><button class="btn small pink" data-ps="dc" data-pk="${T.dcb}">📖 Ôn câu hỏi đề cương Bài ${T.dcb}</button><button class="btn small light" data-ps="x" data-pk="${t}">🎲 Luyện thêm bài này</button>${L ? `<button class="btn small light" data-l="${T.lesson}">📚 Học lại Bài ${L.num}</button>` : ''}</div></div>`; }).join('')}</div>` : ''}
      ${wrong.length ? `<div class="card" style="margin-top:16px"><h2>❌ Các câu làm sai (${wrong.length})</h2>${wrong.map(x => `<div class="wrongq"><div class="qhead"><span>Câu ${x.n} · ${BP[x.q.pi].name}</span><span>${pt(x.got)} / ${pt(x.q.pts)} điểm</span></div>
        <div class="question">${fmt(x.q.item.q)}</div>
        <div class="ansrow mine"><b>Em trả lời:</b><div>${show(x.q, x.a, false)}</div></div>
        <div class="ansrow right"><b>Đáp án đúng:</b><div>${show(x.q, null, true)}</div></div>
        ${x.q.item.ex ? `<div class="explain">💡 ${fmt(x.q.item.ex)}</div>` : ''}<div class="row" style="margin-top:8px;flex-wrap:wrap">${reviewBtn(x.q.item)}</div></div>`).join('')}</div>` : '<div class="card center" style="margin-top:16px"><h2>🎉 Không sai câu nào!</h2></div>'}
    </div>`);
    $('#again', s).onclick = () => A.go('exam', { kind: R.kind, base: R.base });
    $('#newone', s).onclick = () => A.go('exam', { kind: R.kind });
    $('#other', s).onclick = () => A.go('exam', { kind: R.kind === 'dc' ? 'x' : 'dc' });
    $$('[data-l]', s).forEach(b => b.onclick = () => A.go('lessonIntro', b.dataset.l));
    $$('[data-ps]', s).forEach(b => b.onclick = () => A.go('practiceHome', { set: b.dataset.ps, key: b.dataset.pk }));
    root.appendChild(s);
    beep('star'); if (sc >= 8) A.confetti(30);
    Voice.speak('Em được ' + pt(sc) + ' điểm. ' + msg);
  };
})();
