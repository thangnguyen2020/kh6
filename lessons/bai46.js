/* BÀI 46. NĂNG LƯỢNG VÀ SỰ TRUYỀN NĂNG LƯỢNG – SGK KHTN 6 (Kết nối tri thức), trang 162–164
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai46 = {
  id: 'bai46',
  num: 46,
  title: 'Năng lượng và sự truyền năng lượng',
  chapter: 'Chương IX',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 162–164',
  goals: ['Lấy ví dụ chứng tỏ năng lượng đặc trưng cho khả năng tác dụng lực.', 'Nêu được: vật liệu giải phóng năng lượng, tạo ra nhiệt và ánh sáng khi bị đốt cháy gọi là nhiên liệu.', 'Nêu được sự truyền năng lượng trong một số trường hợp đơn giản.'],
  badge: { id: 'b46', icon: '⚡', name: 'Nhà thám hiểm năng lượng', desc: 'Hoàn thành [[5]] chặng chính của Bài 46' },
  stages: [
    {
      key: 'v2_what',
      name: 'Năng lượng ở quanh ta',
      sub: 'Không nhìn thấy nhưng cảm nhận được',
      icon: '⚡',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Năng lượng',
          slides: [
            {
              art: 'energyAround',
              cap: 'Năng lượng từ thức ăn, pin, ánh sáng mặt trời',
              title: '⚡ Năng lượng ở đâu?',
              text: 'Chào {name}! Chúng ta **không nhìn thấy** năng lượng nhưng **cảm nhận được** tác dụng của nó. Em chạy nhảy, học bài nhờ năng lượng dự trữ trong **thức ăn**. Đèn pin sáng nhờ năng lượng trong **pin**. Cây cối lớn lên, ra hoa, kết trái nhờ hấp thụ năng lượng **ánh sáng mặt trời**.',
              ask: { id: 'q46_food', q: 'Mọi hoạt động hằng ngày của em cần năng lượng lấy từ:', options: ['Thức ăn', 'Quần áo', 'Sách vở', 'Bóng tối'], answer: 0 }
            },
            {
              art: 'jouleCard',
              cap: 'Đơn vị năng lượng là jun (J)',
              title: '📏 Đơn vị năng lượng',
              text: 'Đơn vị năng lượng là **jun**, kí hiệu **J** (theo tên nhà bác học người Anh Jun). Năng lượng để nâng vật nặng **1 N** lên cao **1 m** là khoảng **1 J**. Ngoài ra: **1 kJ = 1 000 J**; **1 cal (calo) ≈ 4,2 J**. Trên bao bì thực phẩm thường ghi năng lượng bằng **kcal** hoặc **kJ**.',
              ask: { id: 'q46_unit', q: 'Đơn vị đo năng lượng là:', options: ['Jun (J)', 'Niutơn (N)', 'Mét (m)', 'Kilôgam (kg)'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Năng lượng lấy từ đâu?',
          intro: 'Kéo mỗi hoạt động vào nguồn năng lượng của nó.',
          bins: [{ id: 'f', icon: '🍚', name: 'Thức ăn' }, { id: 'p', icon: '🔋', name: 'Pin, điện' }, { id: 's', icon: '☀️', name: 'Ánh sáng mặt trời' }],
          items: [
            { icon: '⚽', name: 'Em đá bóng', bin: 'f' },
            { icon: '🐄', name: 'Con bò kéo cày', bin: 'f' },
            { icon: '🔦', name: 'Đèn pin chiếu sáng', bin: 'p' },
            { icon: '📱', name: 'Điện thoại phát nhạc', bin: 'p' },
            { icon: '🌻', name: 'Cây hướng dương lớn lên', bin: 's' },
            { icon: '🌾', name: 'Lúa chín vàng', bin: 's' }
          ],
          outro: 'Không có năng lượng thì **không có hoạt động nào** diễn ra được!'
        }
      ]
    },
    {
      key: 'v2_force',
      name: 'Năng lượng và lực',
      sub: 'Năng lượng càng lớn, lực càng mạnh',
      icon: '🌬️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Năng lượng và tác dụng lực',
          slides: [
            {
              art: 'windForce',
              cap: 'Hình 46.1: Tác dụng của gió',
              title: '🌬️ Sức gió',
              text: '**Gió nhẹ** làm quay chong chóng, **gió mạnh** làm quay cánh quạt của **tua-bin gió**, **lốc xoáy** phá huỷ nhà cửa. Gió có năng lượng càng lớn thì **tác dụng lực càng mạnh**. Vậy: **năng lượng đặc trưng cho khả năng tác dụng lực**.',
              ask: {
                id: 'q46_wind',
                q: 'Vì sao lốc xoáy phá huỷ được nhà cửa còn gió nhẹ thì không?',
                options: ['Lốc xoáy có năng lượng lớn hơn rất nhiều', 'Gió nhẹ không có năng lượng', 'Vì lốc xoáy có màu xám', 'Vì nhà cửa quá nhẹ'],
                answer: 0
              }
            },
            {
              art: 'blowCar',
              cap: 'Hình 46.2: Thổi xe đồ chơi',
              title: '🚗 Thổi xe đồ chơi',
              text: 'Thổi hơi qua ống hút tạo **lực đẩy** làm xe đồ chơi chuyển động. Muốn xe chạy **nhanh hơn, xa hơn**, phải thổi **mạnh hơn** và **lâu hơn**: lực tác dụng **càng lớn**, thời gian **càng lâu** thì năng lượng truyền cho xe **càng lớn**.',
              ask: { id: 'q46_blow', q: 'Muốn xe đồ chơi chạy xa hơn, em nên:', options: ['Thổi mạnh hơn và lâu hơn', 'Thổi thật nhẹ', 'Không thổi', 'Thổi ngược chiều'], answer: 0 }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Năng lượng và lực',
          questions: [
            {
              id: 'q46_k1',
              q: 'Ví dụ nào cho thấy năng lượng có khả năng tác dụng lực?',
              options: ['Gió mạnh làm gãy cành cây', 'Viên đá nằm im', 'Quyển sách trên bàn', 'Bức tranh treo tường'],
              answer: 0
            },
            { id: 'q46_k2', q: '1 kJ bằng:', options: ['1 000 J', '100 J', '10 J', '4,2 J'], answer: 0 },
            { id: 'q46_k3', q: 'Nước lũ chảy xiết cuốn trôi cả cây cối vì:', options: ['Dòng nước có năng lượng lớn', 'Cây cối quá nhẹ', 'Nước có màu đục', 'Trời mưa nhỏ'], answer: 0 }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Thí nghiệm năng lượng',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'energyLab',
          title: 'Phòng thí nghiệm: thổi xe, gió và bếp',
          intro: 'Thổi xe đồ chơi bằng ống hút, tạo **gió** từ nhẹ đến **lốc xoáy**, rồi bật **bếp** đun ấm nước. Xem năng lượng làm được những gì!',
          tasks: [
            { k: 'blow', t: 'Thổi cho xe chạy' },
            { k: 'far', t: 'Làm xe chạy **xa hơn 280 cm**' },
            { k: 'wind', t: 'Thử **gió nhẹ, gió mạnh, lốc xoáy**' },
            { k: 'heat', t: 'Đun ấm nước đến khi **sôi**' }
          ],
          questions: [
            {
              id: 'q46_lab1',
              q: 'Gió mạnh làm tua-bin quay và đèn sáng. Năng lượng đã:',
              options: ['Truyền từ gió sang tua-bin qua tác dụng lực', 'Biến mất', 'Truyền qua bóng tối', 'Không thay đổi'],
              answer: 0
            },
            { id: 'q46_lab2', q: 'Năng lượng từ bếp truyền cho ấm nước bằng cách:', options: ['Truyền nhiệt', 'Tác dụng lực kéo', 'Âm thanh', 'Nam châm'], answer: 0 }
          ],
          outro: 'Năng lượng có thể **truyền** từ vật này sang vật khác qua **tác dụng lực** hoặc **truyền nhiệt**.'
        }
      ]
    },
    {
      key: 'v2_fuel',
      name: 'Nhiên liệu và sự truyền',
      sub: 'Xăng, dầu, than, gỗ',
      icon: '🔥',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Nhiên liệu và sự truyền năng lượng',
          slides: [
            {
              art: 'energyTransfer',
              cap: 'Hai cách truyền năng lượng',
              title: '🔥 Nhiên liệu',
              text: '**Xăng, dầu** và các chất đốt như **than, gỗ, rác thải** được gọi là **nhiên liệu**: chúng **giải phóng năng lượng**, tạo ra **nhiệt và ánh sáng** khi bị **đốt cháy**. Năng lượng có thể **truyền đi** từ vật này sang vật khác: **qua tác dụng lực** (gió quay chong chóng) và **qua truyền nhiệt** (bếp làm nóng ấm nước).',
              ask: { id: 'q46_fuel', q: 'Vật nào là nhiên liệu?', options: ['Than đá', 'Hòn đá cuội', 'Cốc nước', 'Chiếc thìa sắt'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Truyền năng lượng bằng cách nào?',
          intro: 'Kéo mỗi ví dụ vào đúng cách truyền năng lượng.',
          bins: [{ id: 'l', icon: '💪', name: 'Qua tác dụng lực' }, { id: 'n', icon: '♨️', name: 'Qua truyền nhiệt' }],
          items: [
            { icon: '⛵', name: 'Gió đẩy thuyền buồm', bin: 'l' },
            { icon: '⚽', name: 'Chân đá quả bóng bay đi', bin: 'l' },
            { icon: '🏹', name: 'Dây cung bắn mũi tên', bin: 'l' },
            { icon: '🍳', name: 'Bếp làm nóng chảo', bin: 'n' },
            { icon: '☕', name: 'Cốc trà nóng làm ấm tay', bin: 'n' },
            { icon: '🔥', name: 'Lửa trại sưởi ấm', bin: 'n' }
          ],
          outro: 'Năng lượng truyền **qua tác dụng lực** hoặc **qua truyền nhiệt**.'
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
            { id: 'q46_c1', q: 'Năng lượng đặc trưng cho:', options: ['Khả năng tác dụng lực', 'Màu sắc của vật', 'Khối lượng của vật', 'Hình dạng của vật'], answer: 0 },
            { id: 'q46_c2', q: 'Đơn vị năng lượng là:', options: ['Jun (J)', 'Niutơn (N)', 'Oát (W)', 'Mét (m)'], answer: 0 },
            { id: 'q46_c3', q: '1 cal (calo) xấp xỉ bằng:', options: ['4,2 J', '1 000 J', '1 J', '42 J'], answer: 0 },
            {
              id: 'q46_c4',
              q: 'Nhiên liệu là vật liệu:',
              options: ['Giải phóng năng lượng, tạo nhiệt và ánh sáng khi bị đốt cháy', 'Không cháy được', 'Chỉ dùng để uống', 'Luôn lạnh'],
              answer: 0
            },
            { id: 'q46_c5', q: 'Cây xanh lớn lên nhờ năng lượng của:', options: ['Ánh sáng mặt trời', 'Pin', 'Xăng', 'Gió lốc'], answer: 0 },
            { id: 'q46_c6', q: 'Đèn pin phát sáng nhờ năng lượng dự trữ trong:', options: ['Pin', 'Bóng tối', 'Không khí', 'Vỏ đèn'], answer: 0 },
            { id: 'q46_c7', q: 'Gió truyền năng lượng cho cánh quạt bằng cách:', options: ['Tác dụng lực', 'Truyền nhiệt', 'Phát sáng', 'Phát âm'], answer: 0 },
            { id: 'q46_c8', q: 'Bếp truyền năng lượng cho nồi canh bằng cách:', options: ['Truyền nhiệt', 'Đẩy nồi đi', 'Kéo nồi lên', 'Hút nồi'], answer: 0 },
            { id: 'q46_c9', q: 'Thổi xe đồ chơi càng mạnh và lâu, xe chạy:', options: ['Càng nhanh và xa', 'Càng chậm', 'Đứng yên', 'Chạy lùi'], answer: 0 },
            { id: 'q46_c10', q: 'Chất nào KHÔNG phải nhiên liệu?', options: ['Nước lọc', 'Xăng', 'Củi gỗ', 'Than'], answer: 0 },
            { id: 'q46_c11', q: 'Năng lượng để nâng vật 1 N lên cao 1 m khoảng:', options: ['1 J', '10 J', '100 J', '1 kJ'], answer: 0 },
            { id: 'q46_c12', q: 'Mọi biến đổi trong tự nhiên đều cần:', options: ['Năng lượng', 'Bóng tối', 'Âm thanh', 'Màu sắc'], answer: 0 }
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
            ['Jun (J)', 'Đơn vị năng lượng'],
            ['1 kJ', '1 000 J'],
            ['Than, xăng', 'Nhiên liệu'],
            ['Gió quay chong chóng', 'Truyền qua lực'],
            ['Bếp đun nước', 'Truyền nhiệt'],
            ['Thức ăn', 'Năng lượng cho cơ thể']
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
          title: 'Vẽ năng lượng',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'pin',
              name: '🌀 Chong chóng quay',
              hint: 'Vẽ chong chóng 4 cánh nhiều màu đang quay trong gió, thêm các đường gió thổi.',
              shapes: [
                { l: [500, 300, 500, 520] },
                { p: 'M500 300 L500 180 L570 230 Z' },
                { p: 'M500 300 L620 300 L570 370 Z' },
                { p: 'M500 300 L500 420 L430 370 Z' },
                { p: 'M500 300 L380 300 L430 230 Z' },
                { l: [150, 250, 300, 250] },
                { l: [130, 320, 300, 320] }
              ]
            },
            {
              id: 'kettle',
              name: '♨️ Ấm nước trên bếp',
              hint: 'Vẽ ấm nước đặt trên bếp lửa, hơi nước bốc lên.',
              shapes: [{ b: [350, 430, 300, 60] }, { e: [500, 360, 130, 80] }, { l: [620, 330, 700, 280] }, { p: 'M480 260 q-20 -40 0 -80 q20 -40 0 -80' }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q46_c1_draw', q: 'Năng lượng đặc trưng cho:', options: ['Khả năng tác dụng lực', 'Màu sắc của vật', 'Khối lượng của vật', 'Hình dạng của vật'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 46',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c46_0', f: 'Năng lượng đặc trưng cho điều gì?', b: 'Khả năng tác dụng lực' },
            { id: 'c46_1', f: 'Đơn vị năng lượng?', b: 'Jun (J); 1 kJ = 1 000 J; 1 cal ≈ 4,2 J' },
            { id: 'c46_2', f: 'Nhiên liệu là gì?', b: 'Vật liệu giải phóng năng lượng, tạo ra nhiệt và ánh sáng khi bị đốt cháy (xăng, dầu, than, gỗ...)' },
            { id: 'c46_3', f: 'Năng lượng truyền bằng những cách nào?', b: 'Qua tác dụng lực và qua truyền nhiệt' }
          ]
        }
      ]
    }
  ]
};
