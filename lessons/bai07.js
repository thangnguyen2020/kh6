/* BÀI 7. ĐO THỜI GIAN – SGK KHTN 6 (Kết nối tri thức), trang 22–23
   Bố cục mới: 5 chặng chính (đủ nội dung SGK, khoảng 20 phút) + 3 chặng thưởng (vẽ, con số, luyện thêm). */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai07 = {
  id: 'bai07', num: 7, title: 'Đo thời gian', chapter: 'Chương I', v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 22–23',
  goals: [
    'Nêu được cách đo, đơn vị đo và dụng cụ thường dùng để đo thời gian.',
    'Dùng đồng hồ để chỉ ra một số thao tác sai khi đo và nêu được cách khắc phục.',
    'Đo được thời gian bằng đồng hồ.',
    'Hiểu tầm quan trọng của việc ước lượng trước khi đo; ước lượng được thời gian trong một số trường hợp đơn giản.'
  ],
  badge: { id: 'b07', icon: '⏱️', name: 'Người giữ thời gian', desc: 'Hoàn thành [[5]] chặng chính của Bài 7' },
  stages: [
    /* ================= CHẶNG CHÍNH ================= */
    { key: 'v2_clocks', name: 'Đồng hồ xưa và nay', sub: 'Ưu điểm, hạn chế của từng loại', icon: '⏳', minutes: 5, steps: [
      { type: 'slides', title: 'Ba chiếc đồng hồ trong sách', slides: [
        { art: 'sundial', opt: { hour: 9 }, cap: 'Đồng hồ mặt trời lúc 9 giờ sáng',
          title: '☀️ Đồng hồ mặt trời',
          text: 'Chào {name}! Đây là **đồng hồ mặt trời**. Nó đo thời gian dựa vào **bóng của vật dưới ánh nắng mặt trời**. Mặt Trời chiếu vào chiếc **kim**, bóng của kim đổ xuống **mặt số** và chỉ giờ.',
          good: ['Không cần pin, không cần điện', 'Bền, đặt ngoài trời được rất lâu'],
          bad: ['Chỉ dùng được khi **có nắng**: ban đêm, trời mưa, nhiều mây thì không xem được', 'Khó đọc chính xác phút, giây', 'To, nặng, không mang theo được'],
          ask: { id: 'q07_sun', q: 'Đồng hồ mặt trời đo thời gian dựa vào điều gì?', options: ['Bóng của vật dưới ánh nắng', 'Lượng cát chảy xuống', 'Pin và bộ máy điện tử', 'Tiếng chuông'], answer: 0,
            explain: 'Bóng của kim di chuyển theo Mặt Trời nên chỉ được giờ.' } },
        { art: 'hourglass', cap: 'Đồng hồ cát: cát chảy từ bầu trên xuống bầu dưới',
          title: '⏳ Đồng hồ cát',
          text: '**Đồng hồ cát** đo thời gian dựa vào **lượng cát chảy xuống**. Cát chảy qua chỗ thắt nhỏ ở giữa. Khi cát chảy hết là hết một khoảng thời gian, ví dụ [[3]] phút.',
          good: ['Đơn giản, không cần điện', 'Dùng được cả ngày lẫn đêm, trời mưa hay nắng', 'Nhìn thấy thời gian đang trôi'],
          bad: ['Chỉ đo được **một khoảng thời gian nhất định**, hết cát phải lật lại', 'Không cho biết bây giờ là mấy giờ', 'Kém chính xác'],
          ask: { id: 'q07_sand', q: 'Đồng hồ cát đo thời gian dựa vào điều gì?', options: ['Lượng cát chảy xuống', 'Bóng của vật dưới nắng', 'Quả lắc đung đưa', 'Ánh sáng Mặt Trăng'], answer: 0,
            explain: 'Cát chảy hết là hết một khoảng thời gian.' } },
        { art: 'digital', cap: 'Đồng hồ điện tử hiện số 12:00',
          title: '📟 Đồng hồ điện tử',
          text: '**Đồng hồ điện tử** có bộ máy điện tử, chạy bằng pin hoặc điện, và **hiện con số** lên màn hình. Nhìn là đọc được ngay: [[12:00]] là mười hai giờ đúng.',
          good: ['**Rất chính xác**, đọc được cả giây', 'Hiện số, dễ đọc', 'Còn cho biết ngày, nhiệt độ...', 'Dùng được mọi lúc'],
          bad: ['Cần **pin hoặc điện**, hết pin là ngừng chạy', 'Dễ hỏng khi rơi hoặc bị ướt'],
          ask: { id: 'q07_digi', q: 'Đồng hồ nào xem được giờ cả ban đêm, khi trời mưa, lại rất chính xác?', options: ['Đồng hồ điện tử', 'Đồng hồ mặt trời', 'Đồng hồ cát', 'Không có đồng hồ nào'], answer: 0,
            explain: 'Đồng hồ điện tử dùng được mọi lúc, chỉ cần còn pin.' } }
      ]},
      { type: 'sundialLab', title: 'Thử làm Mặt Trời',
        intro: 'Kéo thanh trượt để Mặt Trời đi từ sáng đến chiều. Nhìn **bóng của kim** quay trên mặt số nhé!',
        targets: [9, 15, 12],
        question: { id: 'q07_sunlimit', q: 'Hạn chế lớn nhất của đồng hồ mặt trời là gì?', options: ['Chỉ dùng được khi có nắng', 'Phải thay pin thường xuyên', 'Phải lật ngược lại', 'Kêu rất to'], answer: 0 },
        outro: 'Đúng vậy! Không có nắng thì không có bóng, nên đồng hồ mặt trời **chỉ dùng được khi có nắng**. Vì thế con người đã làm ra nhiều loại đồng hồ khác.' }
    ]},

    { key: 'v2_units', name: 'Đơn vị đo thời gian', sub: 'Giây (s) là đơn vị cơ bản', icon: '📏', minutes: 4, steps: [
      { type: 'slides', title: 'Đơn vị đo thời gian', slides: [
        { art: 'units', cap: 'Các đơn vị thời gian, từ ngắn đến dài',
          title: '🔑 Đơn vị cơ bản: giây (s)',
          text: 'Trong Hệ đơn vị đo lường hợp pháp của nước ta, **đơn vị cơ bản đo thời gian là giây**, kí hiệu là **s**.',
          remember: 'Giây – kí hiệu **s** – là đơn vị cơ bản.',
          ask: { id: 'q07_unit', q: 'Đơn vị cơ bản đo thời gian ở nước ta là gì?', options: ['Giây (s)', 'Phút (min)', 'Giờ (h)', 'Ngày'], answer: 0 } },
        { art: 'wristwatch', opt: { h: 10, m: 10, s: 35 }, cap: 'Kim giây, kim phút, kim giờ',
          title: '🕙 Các đơn vị khác',
          text: 'Trong thực tế, thời gian còn được đo bằng nhiều đơn vị khác: **phút (min)**, **giờ (h)**, **ngày**, **tháng**, **năm**, **thế kỉ**...',
          points: ['[[1 min = 60 s]]', '[[1 h = 60 min]]', '[[1 ngày = 24 h]]', '[[1 năm = 12 tháng]]', '[[1 thế kỉ = 100 năm]]'],
          ask: { id: 'q07_h', q: 'Kí hiệu của đơn vị **giờ** là gì?', options: ['h', 'g', 's', 'min'], answer: 0, explain: 'Giờ kí hiệu là h, phút là min, giây là s.' } },
        { art: 'digital', opt: { time: '0:02', date: '', temp: '' }, cap: 'Đã trôi qua 2 phút',
          title: '🧮 Đổi đơn vị',
          text: 'Vì [[1]] phút bằng [[60]] giây, nên [[2]] phút bằng [[2]] lần [[60]] giây.',
          ask: { id: 'q07_2min', q: '[[2]] phút bằng bao nhiêu giây?', options: ['[[120 s]]', '[[60 s]]', '[[200 s]]', '[[20 s]]'], answer: 0, explain: '[[2]] × [[60]] = [[120]] giây.' } }
      ]},
      { type: 'order', id: 'q07_units_order', title: 'Xếp từ ngắn đến dài',
        intro: 'Chạm các đơn vị theo thứ tự **từ ngắn nhất đến dài nhất** nhé!',
        items: ['giây (s)', 'phút (min)', 'giờ (h)', 'ngày', 'tháng', 'năm', 'thế kỉ'],
        outro: 'Chuẩn! Giây ngắn nhất, thế kỉ dài nhất. Đơn vị cơ bản là **giây**.' },
      { type: 'memory', title: 'Lật thẻ tìm đôi', intro: 'Tìm đúng đôi **đơn vị – kí hiệu** và **đổi đơn vị**!',
        pairs: [['Giây', 's'], ['Phút', 'min'], ['Giờ', 'h'], ['1 phút', '60 s'], ['1 giờ', '60 phút'], ['1 ngày', '24 giờ']] }
    ]},

    { key: 'v2_tools', name: 'Dụng cụ đo thời gian', sub: 'Các loại đồng hồ, chọn cho đúng', icon: '⌚', minutes: 4, steps: [
      { type: 'slides', title: 'Đồng hồ là dụng cụ đo thời gian', slides: [
        { arts: [
            { art: 'wristwatch', cap: 'a) Đồng hồ đeo tay' },
            { art: 'pocket', cap: 'b) Đồng hồ bỏ túi' },
            { art: 'pendulum', cap: 'c) Đồng hồ quả lắc' },
            { art: 'stopwatch', opt: { run: true }, cap: 'd) Đồng hồ bấm giây' }],
          title: '🕰️ Một số loại đồng hồ (Hình 7.1)',
          text: '**Đồng hồ là dụng cụ đo thời gian.** Có nhiều loại đồng hồ khác nhau: đồng hồ **đeo tay**, đồng hồ **quả lắc**, đồng hồ **điện tử**, đồng hồ **bấm giây**...',
          ask: { id: 'q07_tool', q: 'Dụng cụ dùng để đo thời gian là gì?', options: ['Đồng hồ', 'Thước', 'Cân', 'Nhiệt kế'], answer: 0 } },
        { art: 'pendulum', cap: 'Quả lắc đung đưa đều đặn',
          title: '🕰️ Đồng hồ quả lắc',
          text: 'Đồng hồ quả lắc thường treo tường hoặc đặt trong tủ gỗ cao. **Quả lắc** đung đưa qua lại rất đều, giúp kim chạy đều. Nhà ông bà {name} có chiếc nào như thế không?',
          ask: { id: 'q07_pend', q: 'Trên đồng hồ quả lắc, bộ phận nào đung đưa qua lại?', options: ['Quả lắc', 'Mặt số', 'Kim giờ', 'Dây đeo'], answer: 0 } },
        { art: 'race', cap: 'Trọng tài bấm giờ cuộc thi chạy',
          title: '🏃 Thi chạy dùng đồng hồ gì?',
          text: 'Muốn đo thời gian làm **thí nghiệm** trong phòng thí nghiệm hay các **cuộc thi thể thao**, người ta thường dùng **đồng hồ bấm giây**. Vì nó đo được những khoảng thời gian **ngắn**, rất **chính xác**, và bấm bắt đầu, dừng đúng lúc được.',
          ask: { id: 'q07_sport', q: 'Đo thời gian chạy thi, người ta thường dùng loại đồng hồ nào?', options: ['Đồng hồ bấm giây', 'Đồng hồ cát', 'Đồng hồ mặt trời', 'Đồng hồ quả lắc'], answer: 0 } }
      ]},
      { type: 'quiz', title: 'Chọn đồng hồ cho đúng việc', pick: 4, questions: [
        { id: 'q07_pick1', q: 'Đo thời gian bạn Lan chạy [[60 m]] trong giờ thể dục:', options: ['Đồng hồ bấm giây', 'Đồng hồ mặt trời', 'Lịch treo tường', 'Đồng hồ cát'], answer: 0, explain: 'Chạy [[60 m]] chỉ mất khoảng [[10]] giây, cần đo chính xác.' },
        { id: 'q07_pick2', q: 'Biết đã đến giờ đi học buổi sáng:', options: ['Đồng hồ treo tường hoặc đồng hồ đeo tay', 'Đồng hồ cát', 'Đồng hồ bấm giây', 'Thước kẻ'], answer: 0, explain: 'Đồng hồ treo tường, đeo tay cho biết bây giờ là mấy giờ.' },
        { id: 'q07_pick3', q: 'Đếm ngược [[3]] phút khi đánh răng:', options: ['Đồng hồ cát [[3]] phút', 'Đồng hồ mặt trời', 'Lịch', 'Nhiệt kế'], answer: 0, explain: 'Đồng hồ cát đo đúng một khoảng thời gian nhất định.' },
        { id: 'q07_pick4', q: 'Đo thời gian một viên bi lăn hết máng nghiêng trong thí nghiệm:', options: ['Đồng hồ bấm giây', 'Đồng hồ quả lắc', 'Đồng hồ mặt trời', 'Lịch treo tường'], answer: 0, explain: 'Thí nghiệm cần đo khoảng thời gian ngắn, chính xác.' }
      ]}
    ]},

    { key: 'v2_stopwatch', name: 'Dùng đồng hồ bấm giây', sub: 'Thao tác đúng, sai và ước lượng', icon: '⏱️', minutes: 5, steps: [
      { type: 'slides', title: 'Cách dùng đồng hồ bấm giây', slides: [
        { art: 'stopwatchDigital', opt: { labels: true }, cap: 'Đồng hồ bấm giây (Hình 7.2)',
          title: '⏱️ Ba thao tác cần thiết',
          text: 'Khi dùng đồng hồ bấm giây, cần làm đúng [[3]] thao tác sau:',
          points: ['**Đặt lại**: đưa đồng hồ về số [[0]] **trước khi** đo.', '**Bắt đầu**: bấm khi sự việc bắt đầu.', '**Dừng**: bấm **đúng thời điểm** sự việc kết thúc.'],
          ask: { id: 'q07_3ops', q: 'Trong [[3]] thao tác trên, thao tác nào là cần thiết?', options: ['Cả [[3]] thao tác đều cần', 'Chỉ cần bấm Bắt đầu', 'Chỉ cần bấm Dừng', 'Không cần Đặt lại'], answer: 0 } },
        { art: 'swMistake', opt: { kind: 'reset' }, cap: 'Chưa đo mà đồng hồ đã chỉ 3,20 s',
          title: '❌ Thao tác sai 1: quên đặt lại',
          text: 'Nếu quên bấm **Đặt lại**, đồng hồ sẽ tính tiếp từ số cũ, nên kết quả **bị cộng thêm**, sai. **Cách khắc phục:** luôn bấm Đặt lại về [[0]] trước khi đo.',
          ask: { id: 'q07_reset', q: 'Chưa đo mà đồng hồ đã chỉ [[3,20 s]]. Em làm gì trước tiên?', options: ['Bấm Đặt lại về [[0]]', 'Bấm Bắt đầu luôn', 'Lắc đồng hồ', 'Cứ đo rồi tự trừ đi'], answer: 0 } },
        { art: 'swMistake', opt: { kind: 'late' }, cap: 'Bấm Dừng quá muộn',
          title: '❌ Thao tác sai 2: bấm sớm hoặc muộn',
          text: 'Bấm **Bắt đầu** hoặc **Dừng** sớm quá hay muộn quá so với sự việc cũng làm kết quả sai. **Cách khắc phục:** tập trung nhìn sự việc, đặt sẵn ngón tay lên nút, bấm đúng lúc.',
          ask: { id: 'q07_late', q: 'Bạn chạy đã qua vạch đích mà An mới bấm Dừng. Kết quả đo sẽ thế nào?', options: ['Dài hơn thời gian thật', 'Ngắn hơn thời gian thật', 'Đúng bằng thời gian thật', 'Bằng [[0]]'], answer: 0 } },
        { art: 'classroom', cap: 'Đi một vòng quanh lớp, đếm thầm',
          title: '🤔 Ước lượng trước khi đo',
          text: '**Ước lượng** là đoán trước xem việc đó mất khoảng bao lâu. Ước lượng giúp em **chọn đồng hồ phù hợp** và **biết kết quả đo có hợp lí không**. Có thể đếm thầm "[[1]] giây, [[2]] giây..." để ước lượng.',
          points: ['Đi học: ước lượng thời gian đi đường để không bị muộn.', 'Qua đường: ước lượng xem xe tới sau bao lâu.', 'Nấu ăn: luộc trứng khoảng mấy phút.'],
          ask: { id: 'q07_est', q: 'Vì sao nên ước lượng thời gian trước khi đo?', options: ['Để chọn đồng hồ phù hợp và kiểm tra kết quả', 'Để khỏi phải đo', 'Để đồng hồ chạy nhanh hơn', 'Không cần ước lượng'], answer: 0 } }
      ]},
      { type: 'order', id: 'q07_order', title: 'Thứ tự dùng đồng hồ bấm giây',
        intro: 'Sắp xếp các thao tác cho đúng thứ tự nhé!',
        items: ['↺ Đặt lại về số 0', '▶ Bấm Bắt đầu khi sự việc bắt đầu', '■ Bấm Dừng đúng lúc kết thúc', '👀 Đọc kết quả'],
        outro: 'Chuẩn rồi! Quên **đặt lại về số 0** là một thao tác sai rất hay gặp đó.' },
      { type: 'stopwatch', title: 'Thực hành: bấm giây và ước lượng',
        intro: 'Đây là **đồng hồ bấm giây**. Bấm **Đặt lại**, rồi **Bắt đầu**, rồi **Dừng**. Sau đó thử đếm thầm để ước lượng nhé!',
        targets: [5, 10],
        outro: 'Ước lượng trước khi đo giúp mình chọn đồng hồ phù hợp và biết kết quả đo có hợp lí không. Đếm thầm "[[1]] giây, [[2]] giây..." là một cách ước lượng đơn giản.' }
    ]},

    { key: 'v2_challenge', name: 'Thử thách của Bông', sub: '10 câu hỏi, gom sao', icon: '🏆', minutes: 4, steps: [
      { type: 'quiz', title: 'Thử thách của Bông: 10 câu', gather: true, record: true, pick: 10, questions: [
        { id: 'q07_c_unit', q: 'Đơn vị cơ bản đo thời gian ở nước ta là:', options: ['Giây', 'Phút', 'Giờ', 'Ngày'], answer: 0 },
        { id: 'q07_s', q: 'Kí hiệu của đơn vị **giây** là gì?', options: ['s', 'g', 'h', 'min'], answer: 0 },
        { id: 'q07_min_sym', q: 'Kí hiệu của đơn vị **phút** là gì?', options: ['min', 'p', 'ph', 'm'], answer: 0 },
        { id: 'q07_hsym', q: 'Kí hiệu của đơn vị **giờ** là gì?', options: ['h', 'g', 's', 'gi'], answer: 0 },
        { id: 'q07_min', q: '[[1]] phút bằng bao nhiêu giây?', options: ['[[60]] s', '[[10]] s', '[[100]] s', '[[24]] s'], answer: 0 },
        { id: 'q07_hour', q: '[[1]] giờ bằng bao nhiêu phút?', options: ['[[60]] phút', '[[100]] phút', '[[30]] phút', '[[24]] phút'], answer: 0 },
        { id: 'q07_c_tool', q: 'Dụng cụ dùng để đo thời gian là:', options: ['Đồng hồ', 'Thước', 'Cân', 'Bình chia độ'], answer: 0 },
        { id: 'q07_c_sport', q: 'Trong thí nghiệm và thi thể thao, người ta thường dùng:', options: ['Đồng hồ bấm giây', 'Đồng hồ cát', 'Đồng hồ mặt trời', 'Lịch treo tường'], answer: 0 },
        { id: 'q07_c_reset', q: 'Trước khi đo bằng đồng hồ bấm giây, cần làm gì?', options: ['Bấm Đặt lại về số [[0]]', 'Bấm Dừng', 'Lắc đồng hồ', 'Không cần làm gì'], answer: 0 },
        { id: 'q07_c_sun', q: 'Đồng hồ mặt trời đo thời gian dựa vào:', options: ['Bóng của vật dưới ánh nắng', 'Cát chảy', 'Nước chảy', 'Pin'], answer: 0 },
        { id: 'q07_c_sand', q: 'Đồng hồ cát đo thời gian dựa vào:', options: ['Lượng cát chảy xuống', 'Bóng của vật', 'Quả lắc', 'Pin'], answer: 0 },
        { id: 'q07_c_limit', q: 'Khi nào **không** dùng được đồng hồ mặt trời?', options: ['Ban đêm hoặc trời mưa', 'Buổi sáng có nắng', 'Buổi trưa có nắng', 'Buổi chiều có nắng'], answer: 0 },
        { id: 'q07_c_late', q: 'Bấm Dừng **muộn** hơn lúc sự việc kết thúc thì kết quả đo:', options: ['Lớn hơn thời gian thật', 'Nhỏ hơn thời gian thật', 'Không đổi', 'Bằng [[0]]'], answer: 0 },
        { id: 'q07_c_est', q: 'Cách đơn giản để ước lượng vài giây là:', options: ['Đếm thầm "[[1]] giây, [[2]] giây..."', 'Nhìn lên trời', 'Đoán bừa', 'Hỏi bạn bên cạnh'], answer: 0 }
      ]}
    ]},

    /* ================= CHẶNG THƯỞNG ================= */
    { key: 'v2_numbers', bonus: true, name: 'Những con số kỳ diệu', sub: 'Em có biết? Nhịp tim, chớp mắt, tia chớp', icon: '💓', minutes: 4, steps: [
      { type: 'slides', title: 'Em có biết?', slides: [
        { art: 'heart', cap: 'Mỗi đỉnh nhọn là một nhịp tim',
          title: '💓 Nhịp tim', text: 'Thời gian giữa **hai nhịp tim liên tiếp** của người bình thường khoảng [[0,8 s]]. Đặt tay lên ngực trái, em sẽ cảm thấy tim đập đều đều đó!',
          ask: { id: 'q07_heart', q: 'Hai nhịp tim liên tiếp cách nhau khoảng bao lâu?', options: ['[[0,8 s]]', '[[0,1 s]]', '[[8 s]]', '[[2 h]]'], answer: 0 } },
        { art: 'eye', cap: 'Chớp mắt nhanh hơn cả nhịp tim',
          title: '😉 Chớp mắt', text: 'Thời gian của **một cái chớp mắt** khoảng [[0,1 s]]. Nhanh hơn một nhịp tim tới [[8]] lần!',
          ask: { id: 'q07_blink', q: 'Một cái chớp mắt khoảng bao lâu?', options: ['[[0,1 s]]', '[[0,8 s]]', '[[1 s]]', '[[0,32 s]]'], answer: 0 } },
        { art: 'lightning', cap: 'Tia chớp loé lên rồi tắt',
          title: '⚡ Tia chớp', text: 'Thời gian của **một tia chớp** khoảng [[0,32 s]], chưa tới nửa giây.',
          ask: { id: 'q07_light', q: 'Một tia chớp kéo dài khoảng bao lâu?', options: ['[[0,32 s]]', '[[3,2 s]]', '[[32 s]]', '[[0,8 s]]'], answer: 0 } },
        { art: 'canh', cap: 'Ngày xưa đánh trống báo canh',
          title: '🏮 Một canh', text: 'Ngày xưa ở Việt Nam, đêm được chia thành các **canh**. [[1]] canh là đơn vị đo thời gian cổ, bằng [[2 h]], tức hai giờ.',
          ask: { id: 'q07_canh', q: '[[1]] canh bằng bao nhiêu giờ?', options: ['[[2 h]]', '[[1 h]]', '[[3 h]]', '[[12 h]]'], answer: 0 } }
      ]},
      { type: 'memory', title: 'Lật thẻ con số', intro: 'Tìm đúng đôi **sự việc** và **con số** nhé!',
        pairs: [['Nhịp tim', '0,8 s'], ['Chớp mắt', '0,1 s'], ['Tia chớp', '0,32 s'], ['1 canh', '2 h'], ['1 phút', '60 s'], ['1 thế kỉ', '100 năm']] }
    ]},

    { key: 'v2_draw', bonus: true, name: 'Góc họa sĩ', sub: 'Vẽ và tô đồng hồ em thích', icon: '🎨', minutes: 5, steps: [
      { type: 'draw', title: 'Hoạ sĩ đồng hồ',
        intro: 'Chọn một tranh để vẽ và tô màu nhé!',
        palette: window.PALETTE,
        templates: [
          { id: 'sundial', name: '☀️ Đồng hồ mặt trời', hint: 'Tô Mặt Trời màu vàng, tô **bóng của kim** màu xám đậm. Bóng đang chỉ [[9]] giờ đó!',
            shapes: [{ c: [150, 130, 70] }, { l: [150, 30, 150, 45] }, { l: [150, 215, 150, 230] }, { l: [50, 130, 65, 130] }, { l: [235, 130, 250, 130] }, { l: [80, 60, 92, 72] }, { l: [208, 188, 220, 200] }, { l: [220, 60, 208, 72] }, { l: [92, 188, 80, 200] },
              { e: [480, 470, 340, 120] }, { p: 'M140 470 L140 500 Q480 640 820 500 L820 470' }, { b: [410, 560, 140, 130] }, { b: [370, 680, 220, 30] },
              { p: 'M480 470 L590 420 L590 250 Z' }, { p: 'M480 470 L770 500 L760 470 Z' },
              { t: [800, 455, '9'] }, { t: [480, 570, '12'] }, { t: [180, 455, '15'] }, { t: [690, 540, 'bóng'] }, { t: [660, 260, 'kim'] }] },
          { id: 'hourglass', name: '⏳ Đồng hồ cát', hint: 'Tô cát đang chảy từ trên xuống dưới. Cát chảy hết là hết một khoảng thời gian.',
            shapes: [{ b: [300, 80, 360, 40] }, { b: [300, 600, 360, 40] }, { b: [320, 120, 22, 480] }, { b: [618, 120, 22, 480] }, { p: 'M360 120 Q360 300 470 360 Q360 420 360 600 M600 120 Q600 300 490 360 Q600 420 600 600' }, { p: 'M375 230 Q480 260 585 230' }, { p: 'M380 590 Q480 470 580 590' }] },
          { id: 'stopwatch', name: '⏱️ Đồng hồ bấm giây', hint: 'Tô vỏ đồng hồ, rồi vẽ kim giây chỉ [[15]] giây!',
            shapes: [{ c: [480, 400, 250] }, { c: [480, 400, 215] }, { c: [480, 400, 12] }, { b: [440, 110, 80, 45] }, { c: [480, 75, 32] }, { t: [480, 240, '60'] }, { t: [655, 412, '15'] }, { t: [480, 588, '30'] }, { t: [305, 412, '45'] }] },
          { id: 'clock', name: '🕒 Mặt đồng hồ', hint: 'Vẽ kim giờ và kim phút cho đồng hồ chỉ **giờ em đi học**, rồi tô màu thật đẹp!',
            shapes: [{ c: [480, 370, 270] }, { c: [480, 370, 12] }, { t: [480, 150, '12', 44] }, { t: [720, 386, '3', 44] }, { t: [480, 625, '6', 44] }, { t: [240, 386, '9', 44] },
              { l: [480, 108, 480, 128] }, { l: [742, 370, 722, 370] }, { l: [480, 632, 480, 612] }, { l: [218, 370, 238, 370] }] },
          { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ một việc em làm trong [[1]] phút!' }
        ],
        after: { id: 'q07_draw_unit', q: 'Đơn vị cơ bản đo thời gian ở nước ta là gì?', options: ['Giây (s)', 'Phút (min)', 'Giờ (h)', 'Ngày'], answer: 0 } }
    ]},

    { key: 'v2_practice', bonus: true, name: 'Bấm giờ như trọng tài', sub: 'Luyện tập: đếm thầm và thẻ ghi nhớ', icon: '🎯', minutes: 5, steps: [
      { type: 'slides', title: 'Luyện tập ở nhà', slides: [
        { art: 'stopwatchDigital', opt: { time: '1:05.40' }, cap: 'Bấm giờ một bài hát',
          title: '🎵 Bấm giờ bài hát "Đội ca"',
          text: 'Sách giáo khoa gợi ý: dùng đồng hồ bấm giây đo thời gian hát bài **"Đội ca"**. Em hãy **ước lượng** trước xem bài hát dài khoảng bao nhiêu giây, rồi nhờ bố mẹ bấm giờ khi em hát nhé!',
          points: ['Bước [[1]]: Ước lượng và ghi ra giấy.', 'Bước [[2]]: Đặt lại về [[0]], bấm Bắt đầu khi hát.', 'Bước [[3]]: Bấm Dừng khi hát xong, so với số đã ước lượng.'] }
      ]},
      { type: 'stopwatch', title: 'Thử thách đếm thầm',
        intro: 'Lần này khó hơn: đếm thầm [[3]] giây, [[7]] giây và [[15]] giây. Màn hình sẽ che số!',
        targets: [3, 7, 15],
        outro: 'Càng luyện, em ước lượng càng giỏi. Trọng tài thật cũng phải tập rất nhiều đó!' },
      { type: 'flashcards', title: 'Thẻ ghi nhớ Bài 7', intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
        cards: [
          { id: 'c07_unit', f: 'Đơn vị cơ bản đo thời gian? Kí hiệu?', b: 'Giây, kí hiệu **s**' },
          { id: 'c07_units', f: 'Kể các đơn vị thời gian khác', b: 'Phút (min), giờ (h), ngày, tháng, năm, thế kỉ' },
          { id: 'c07_tool', f: 'Dụng cụ đo thời gian?', b: 'Đồng hồ' },
          { id: 'c07_kinds', f: 'Kể [[4]] loại đồng hồ', b: 'Đeo tay, quả lắc, điện tử, bấm giây' },
          { id: 'c07_sw', f: '[[3]] thao tác với đồng hồ bấm giây?', b: 'Đặt lại về 0 → Bắt đầu → Dừng đúng lúc kết thúc' },
          { id: 'c07_sun', f: 'Đồng hồ mặt trời dựa vào đâu? Hạn chế?', b: 'Bóng của vật dưới nắng. Chỉ dùng được khi có nắng' },
          { id: 'c07_heart', f: 'Hai nhịp tim cách nhau khoảng?', b: '[[0,8 s]]' },
          { id: 'c07_blink', f: 'Một cái chớp mắt khoảng?', b: '[[0,1 s]]' },
          { id: 'c07_light', f: 'Một tia chớp khoảng?', b: '[[0,32 s]]' },
          { id: 'c07_canh', f: '[[1]] canh bằng?', b: '[[2 h]]' },
          { id: 'c07_est', f: 'Vì sao cần ước lượng trước khi đo?', b: 'Để chọn dụng cụ phù hợp và kiểm tra kết quả đo có hợp lí không' }
        ] }
    ]}
  ]
};
