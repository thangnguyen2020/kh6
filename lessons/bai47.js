/* BÀI 47. MỘT SỐ DẠNG NĂNG LƯỢNG – SGK KHTN 6 (Kết nối tri thức), trang 165–167
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai47 = {
  id: 'bai47',
  num: 47,
  title: 'Một số dạng năng lượng',
  chapter: 'Chương IX',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 165–167',
  goals: ['Phân loại được năng lượng theo tiêu chí.', 'Nhận biết năng lượng qua các biểu hiện của nó.'],
  badge: { id: 'b47', icon: '🔋', name: 'Thám tử năng lượng', desc: 'Hoàn thành [[5]] chặng chính của Bài 47' },
  stages: [
    {
      key: 'v2_sign',
      name: 'Nhận biết năng lượng',
      sub: 'Qua các biểu hiện',
      icon: '👀',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Nhận biết năng lượng',
          slides: [
            {
              art: 'energySigns',
              cap: 'Nhận biết năng lượng qua biểu hiện',
              title: '👀 Nhìn biểu hiện, đoán năng lượng',
              text: 'Chào {name}! Ta nhận ra năng lượng nhờ **các biểu hiện** của nó. **Điện năng** từ ổ cắm làm máy tính **sáng, kêu, nóng lên**. **Hoá năng** trong thức ăn giúp cơ thể **ấm lên**, giúp em **đi bộ, chạy nhảy, đá bóng**. **Năng lượng âm** làm **bàn tay rung nhẹ** khi áp vào loa, làm **mặt nước trong cốc rung động**.',
              ask: { id: 'q47_spk', q: 'Áp tay vào màng loa đang phát nhạc, tay thấy rung. Đó là biểu hiện của:', options: ['Năng lượng âm', 'Hoá năng', 'Thế năng', 'Quang năng'], answer: 0 }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Đoán năng lượng',
          questions: [
            {
              id: 'q47_k1',
              q: 'Máy tính đang chạy phát ra ánh sáng, âm thanh, nóng lên. Năng lượng cung cấp cho nó là:',
              options: ['Điện năng', 'Năng lượng âm', 'Thế năng', 'Động năng'],
              answer: 0
            },
            { id: 'q47_k2', q: 'Ăn cơm xong em có sức chạy nhảy. Năng lượng trong thức ăn là:', options: ['Hoá năng', 'Điện năng', 'Quang năng', 'Năng lượng âm'], answer: 0 },
            { id: 'q47_k3', q: 'Cốc nước đặt gần loa thấy mặt nước rung. Đó là do:', options: ['Năng lượng âm', 'Nhiệt năng', 'Thế năng', 'Hoá năng'], answer: 0 }
          ]
        }
      ]
    },
    {
      key: 'v2_forms',
      name: 'Các dạng năng lượng',
      sub: 'Bảng 47.1',
      icon: '🔋',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Các dạng năng lượng thường gặp',
          slides: [
            {
              art: 'energyForms',
              cap: 'Bảng 47.1: Một số dạng năng lượng thường gặp',
              title: '🔋 Bảy dạng năng lượng',
              text: 'Phân loại theo **nguồn phát**: **Động năng**: do vật **chuyển động** (quạt quay, bóng lăn). **Thế năng hấp dẫn**: vật ở **trên cao** so với mặt đất. **Hoá năng**: lưu trữ trong **hoá chất** (que diêm, pháo hoa, thực phẩm). **Điện năng**: do **dòng điện** (pin, máy phát điện). **Quang năng**: từ **nguồn sáng**. **Năng lượng âm**: từ **nguồn âm** rung động. **Nhiệt năng**: từ **nguồn nhiệt** (Mặt Trời, bếp gas).',
              ask: { id: 'q47_move', q: 'Chiếc ô tô đang chạy trên đường có:', options: ['Động năng', 'Thế năng hấp dẫn', 'Năng lượng âm', 'Quang năng'], answer: 0 }
            },
            {
              art: 'potentialHigh',
              cap: 'Vật ở trên cao có thế năng hấp dẫn',
              title: '🏔️ Thế năng hấp dẫn',
              text: 'Mọi vật ở **cao hơn mặt đất** đều dự trữ **thế năng hấp dẫn**, ngay cả khi **đứng yên**: **nước trong hồ thuỷ điện**, **cánh diều** trên trời, **búa máy**, **lọ hoa** trên bàn, **đồng hồ** treo tường. Vật **càng cao**, thế năng hấp dẫn **càng lớn**.',
              ask: {
                id: 'q47_high',
                q: 'Vật nào có thế năng hấp dẫn?',
                options: ['Nước trong hồ thuỷ điện trên núi', 'Quả bóng nằm trên mặt đất', 'Hòn đá dưới đáy hồ', 'Chiếc dép trên sàn'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Dạng năng lượng nào?',
          intro: 'Kéo mỗi ví dụ vào đúng dạng năng lượng.',
          bins: [{ id: 'd', icon: '⚽', name: 'Động năng' }, { id: 't', icon: '🏔️', name: 'Thế năng hấp dẫn' }, { id: 'h', icon: '🧪', name: 'Hoá năng' }],
          items: [
            { icon: '🌀', name: 'Cánh quạt đang quay', bin: 'd' },
            { icon: '💨', name: 'Gió đang thổi', bin: 'd' },
            { icon: '🪁', name: 'Cánh diều trên bầu trời', bin: 't' },
            { icon: '🔨', name: 'Búa máy nâng trên cao', bin: 't' },
            { icon: '🎆', name: 'Pháo hoa chưa đốt', bin: 'h' },
            { icon: '🍞', name: 'Bánh mì', bin: 'h' }
          ],
          outro: 'Chuyển động: **động năng**. Ở trên cao: **thế năng**. Trong hoá chất, thực phẩm: **hoá năng**.'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Thám tử năng lượng',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🔍',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'energyDetective',
          title: 'Phòng thí nghiệm: truy tìm năng lượng',
          intro: 'Trong căn phòng có **7 đồ vật** chứa **7 dạng năng lượng** khác nhau. Em hãy tìm hết! Rồi thử đặt **cốc nước gần loa** xem chuyện gì xảy ra.',
          tasks: [{ k: 'detect', t: 'Tìm đủ **7 dạng năng lượng**' }, { k: 'sound', t: 'Bật loa **to** làm mặt nước rung' }],
          questions: [
            { id: 'q47_lab1', q: 'Bóng đèn đang sáng phát ra:', options: ['Quang năng (năng lượng ánh sáng)', 'Thế năng', 'Năng lượng âm', 'Động năng'], answer: 0 },
            { id: 'q47_lab2', q: 'Que diêm lưu trữ dạng năng lượng nào?', options: ['Hoá năng', 'Điện năng', 'Động năng', 'Năng lượng âm'], answer: 0 }
          ],
          outro: 'Giỏi lắm! Năng lượng có **nhiều dạng**: động năng, thế năng hấp dẫn, hoá năng, điện năng, quang năng, nhiệt năng, năng lượng âm.'
        }
      ]
    },
    {
      key: 'v2_match',
      name: 'Ghép nguồn năng lượng',
      sub: 'Nối cột A với cột B',
      icon: '🔗',
      minutes: 4,
      steps: [
        {
          type: 'pickMaterial',
          title: 'Nguồn này phát ra năng lượng gì?',
          intro: 'Chạm từng nguồn rồi chọn dạng năng lượng chính của nó.',
          materials: ['Nhiệt năng', 'Điện năng', 'Quang năng', 'Hoá năng', 'Năng lượng âm'],
          items: [
            { name: 'Ngọn lửa, bóng đèn sợi đốt toả ra', icon: '🔥', answer: 'Nhiệt năng' },
            { name: 'Pin, acquy, máy phát điện, sét', icon: '⚡', answer: 'Điện năng' },
            { name: 'Đom đóm, sứa biển phát ra', icon: '✨', answer: 'Quang năng' },
            { name: 'Lưu trữ trong thực phẩm, nến, diêm', icon: '🕯️', answer: 'Hoá năng' },
            { name: 'Dây đàn, mặt trống, màng loa', icon: '🥁', answer: 'Năng lượng âm' }
          ],
          outro: 'Em đã nối đúng cột A với cột B rồi đấy!'
        },
        {
          type: 'slides',
          title: 'Em có biết?',
          slides: [
            {
              art: 'energyForms',
              cap: 'Điện năng dễ chuyển hoá thành các dạng khác',
              title: '⚡ Vì sao điện năng phổ biến?',
              text: 'Trong gia đình em, **điện năng** được dùng nhiều nhất vì nó **dễ vận chuyển** (theo dây điện), **dễ sử dụng** và **dễ chuyển hoá** thành các dạng năng lượng khác: ánh sáng (đèn), nhiệt (bàn là, nồi cơm), động năng (quạt), âm thanh (loa).',
              ask: {
                id: 'q47_elec',
                q: 'Vì sao điện năng được dùng rất phổ biến?',
                options: ['Dễ vận chuyển, dễ sử dụng, dễ chuyển hoá', 'Vì nó có màu đẹp', 'Vì nó nặng', 'Vì nó không cần dây dẫn'],
                answer: 0
              }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_challenge',
      name: 'Thử thách của Bông',
      sub: '10 câu hỏi, gom sao',
      icon: '🏆',
      minutes: 4,
      steps: [
        {
          type: 'quiz',
          title: 'Thử thách của Bông: 10 câu',
          gather: true,
          record: true,
          pick: 10,
          questions: [
            { id: 'q47_c1', q: 'Quả bóng đang lăn có:', options: ['Động năng', 'Hoá năng', 'Quang năng', 'Điện năng'], answer: 0 },
            { id: 'q47_c2', q: 'Lọ hoa đặt trên bàn có:', options: ['Thế năng hấp dẫn', 'Động năng', 'Năng lượng âm', 'Quang năng'], answer: 0 },
            { id: 'q47_c3', q: 'Năng lượng lưu trữ trong que diêm, pháo hoa là:', options: ['Hoá năng', 'Động năng', 'Thế năng', 'Năng lượng âm'], answer: 0 },
            { id: 'q47_c4', q: 'Năng lượng do dòng điện tạo ra là:', options: ['Điện năng', 'Nhiệt năng', 'Hoá năng', 'Thế năng'], answer: 0 },
            { id: 'q47_c5', q: 'Năng lượng phát ra từ nguồn sáng là:', options: ['Quang năng', 'Năng lượng âm', 'Động năng', 'Hoá năng'], answer: 0 },
            { id: 'q47_c6', q: 'Năng lượng lan truyền từ nguồn âm là:', options: ['Năng lượng âm', 'Quang năng', 'Thế năng', 'Hoá năng'], answer: 0 },
            { id: 'q47_c7', q: 'Mặt Trời, bếp gas là nguồn phát ra:', options: ['Nhiệt năng (và quang năng)', 'Năng lượng âm', 'Thế năng', 'Động năng'], answer: 0 },
            { id: 'q47_c8', q: 'Người ta phân loại năng lượng dựa vào:', options: ['Nguồn phát ra nó', 'Màu sắc', 'Khối lượng', 'Kích thước'], answer: 0 },
            { id: 'q47_c9', q: 'Chơi cầu trượt, khi em ở trên đỉnh cầu trượt em có:', options: ['Thế năng hấp dẫn', 'Quang năng', 'Điện năng', 'Năng lượng âm'], answer: 0 },
            { id: 'q47_c10', q: 'Đọc sách ngoài sân, em dùng năng lượng:', options: ['Ánh sáng mặt trời (quang năng)', 'Điện năng', 'Năng lượng âm', 'Thế năng'], answer: 0 },
            { id: 'q47_c11', q: 'Dạng năng lượng dễ vận chuyển, dễ sử dụng nhất trong nhà là:', options: ['Điện năng', 'Thế năng', 'Năng lượng âm', 'Hoá năng'], answer: 0 },
            { id: 'q47_c12', q: 'Nước trong hồ thuỷ điện ở trên cao dự trữ:', options: ['Thế năng hấp dẫn', 'Năng lượng âm', 'Quang năng', 'Hoá năng'], answer: 0 }
          ]
        }
      ]
    },
    {
      key: 'v2_game',
      bonus: true,
      name: 'Lật thẻ tìm đôi',
      sub: 'Trò chơi trí nhớ',
      icon: '🃏',
      minutes: 3,
      steps: [
        {
          type: 'memory',
          title: 'Lật thẻ tìm đôi',
          intro: 'Tìm đúng từng đôi nhé!',
          pairs: [
            ['Động năng', 'Vật chuyển động'],
            ['Thế năng hấp dẫn', 'Vật ở trên cao'],
            ['Hoá năng', 'Que diêm, thức ăn'],
            ['Điện năng', 'Pin, ổ cắm'],
            ['Quang năng', 'Nguồn sáng'],
            ['Năng lượng âm', 'Loa, trống']
          ]
        }
      ]
    },
    {
      key: 'v2_draw',
      bonus: true,
      name: 'Góc họa sĩ',
      sub: 'Vẽ và tô màu',
      icon: '🎨',
      minutes: 5,
      steps: [
        {
          type: 'draw',
          title: 'Vẽ dạng năng lượng',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'kite',
              name: '🪁 Cánh diều trên cao',
              hint: 'Vẽ cánh diều bay trên bầu trời xanh. Cánh diều có thế năng hấp dẫn!',
              shapes: [{ p: 'M500 120 L600 220 L500 340 L400 220 Z' }, { l: [500, 120, 500, 340] }, { l: [400, 220, 600, 220] }, { p: 'M500 340 q40 60 0 120 q-40 60 20 100' }]
            },
            {
              id: 'drum',
              name: '🥁 Cái trống',
              hint: 'Vẽ chiếc trống trường với dùi trống, các đường cong là âm thanh lan ra.',
              shapes: [{ e: [500, 260, 180, 50] }, { b: [320, 260, 360, 200] }, { e: [500, 460, 180, 50] }, { l: [650, 120, 560, 230] }, { p: 'M740 220 q40 80 0 160' }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q47_c1_draw', q: 'Quả bóng đang lăn có:', options: ['Động năng', 'Hoá năng', 'Quang năng', 'Điện năng'], answer: 0 }
        }
      ]
    },
    {
      key: 'v2_review',
      bonus: true,
      name: 'Thẻ ghi nhớ',
      sub: 'Ôn lại để nhớ lâu',
      icon: '🧠',
      minutes: 3,
      steps: [
        {
          type: 'flashcards',
          title: 'Thẻ ghi nhớ Bài 47',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c47_0', f: 'Kể tên 7 dạng năng lượng thường gặp?', b: 'Động năng, thế năng hấp dẫn, hoá năng, điện năng, quang năng, nhiệt năng, năng lượng âm' },
            { id: 'c47_1', f: 'Động năng có ở vật nào?', b: 'Mọi vật đang chuyển động' },
            { id: 'c47_2', f: 'Thế năng hấp dẫn có ở vật nào?', b: 'Vật ở trên cao so với mặt đất, kể cả khi đứng yên' },
            { id: 'c47_3', f: 'Nhận biết năng lượng bằng cách nào?', b: 'Qua các biểu hiện của nó: ánh sáng, âm thanh, nhiệt, chuyển động...' }
          ]
        }
      ]
    }
  ]
};
