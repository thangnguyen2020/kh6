/* BÀI 54. HỆ MẶT TRỜI – SGK KHTN 6 (Kết nối tri thức), trang 187–189
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai54 = {
  id: 'bai54',
  num: 54,
  title: 'Hệ Mặt Trời',
  chapter: 'Chương X',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 187–189',
  goals: ['Mô tả được sơ lược cấu trúc của hệ Mặt Trời, nêu được các hành tinh cách Mặt Trời các khoảng cách khác nhau và có chu kì quay khác nhau.'],
  badge: { id: 'b54', icon: '🪐', name: 'Phi hành gia nhí', desc: 'Hoàn thành [[5]] chặng chính của Bài 54' },
  stages: [
    {
      key: 'v2_sys',
      name: 'Hệ Mặt Trời',
      sub: 'Thái Dương hệ',
      icon: '☀️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Hệ Mặt Trời',
          slides: [
            {
              art: 'solarSystem',
              cap: 'Hình 54.1: Hệ Mặt Trời',
              title: '☀️ Gia đình Mặt Trời',
              text: 'Chào {name}! **Hệ Mặt Trời** (Thái Dương hệ) gồm **Mặt Trời** ở trung tâm và các thiên thể chuyển động quanh nó: **tám hành tinh**, hơn một trăm **vệ tinh**, các **sao chổi**, **tiểu hành tinh**, thiên thạch và bụi vũ trụ. Tám hành tinh tính từ trong ra: **Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh, Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh**. Các hành tinh vừa **quay quanh Mặt Trời**, vừa **tự quay quanh trục**.',
              ask: { id: 'q54_count', q: 'Hệ Mặt Trời có bao nhiêu hành tinh?', options: ['8', '9', '7', '12'], answer: 0 }
            },
            {
              art: 'sunWarning',
              cap: 'Hình 54.2: Không nhìn thẳng vào Mặt Trời',
              title: '⚠️ Không nhìn thẳng Mặt Trời!',
              text: 'Nhìn thẳng vào Mặt Trời **rất nguy hiểm**: ánh sáng mặt trời có thể **làm mù mắt**. Các nhà thiên văn không bao giờ nhìn trực tiếp mà dùng **kính thiên văn đặc biệt**. Em có thể tự làm **hộp lỗ kim**: dùi lỗ nhỏ trên hộp các-tông, mặt đối diện dán **giấy nến**, hướng lỗ về Mặt Trời để ảnh Mặt Trời in lên giấy nến và xem **vết đen**.',
              ask: {
                id: 'q54_eye',
                q: 'Muốn quan sát Mặt Trời an toàn, em nên:',
                options: ['Dùng hộp lỗ kim, xem ảnh trên giấy nến', 'Nhìn thẳng thật lâu', 'Nhìn qua ống nhòm', 'Đeo kính râm rồi nhìn thẳng'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'order',
          id: 'q54_order',
          title: 'Xếp tám hành tinh từ trong ra ngoài',
          intro: 'Kéo để xếp theo thứ tự từ gần đến xa Mặt Trời.',
          items: ['☿️ Thuỷ tinh', '♀️ Kim tinh', '🌍 Trái Đất', '🔴 Hoả tinh', '🟠 Mộc tinh', '🪐 Thổ tinh', '🔵 Thiên Vương tinh', '🌀 Hải Vương tinh'],
          outro: 'Mẹo nhớ: **Thuỷ – Kim – Đất – Hoả – Mộc – Thổ – Thiên Vương – Hải Vương**.'
        }
      ]
    },
    {
      key: 'v2_planets',
      name: 'Các hành tinh',
      sub: 'Vòng trong và vòng ngoài',
      icon: '🪐',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Các hành tinh của hệ Mặt Trời',
          slides: [
            {
              art: 'innerOuter',
              cap: 'Hành tinh vòng trong và vòng ngoài',
              title: '🪐 Hai nhóm hành tinh',
              text: '**Bốn hành tinh vòng trong** (Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh) nằm phía trong **vành đai tiểu hành tinh**, chủ yếu là **đất đá (silicat) và kim loại**, gần Mặt Trời nên **nhiệt độ cao**. **Bốn hành tinh vòng ngoài** (Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh) là các **hành tinh khí khổng lồ**, kích thước rất lớn, xa Mặt Trời nên **nhiệt độ thấp**.',
              ask: {
                id: 'q54_giant',
                q: 'Các hành tinh khí khổng lồ là:',
                options: ['Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh', 'Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh', 'Chỉ có Trái Đất', 'Mặt Trăng và Mặt Trời'],
                answer: 0
              }
            },
            {
              art: 'planetTable',
              cap: 'Khoảng cách và chu kì quay quanh Mặt Trời',
              title: '📏 Xa hơn thì lâu hơn',
              text: '**1 AU** (đơn vị thiên văn) ≈ **150 triệu km**, bằng khoảng cách Trái Đất – Mặt Trời. **Thuỷ tinh** gần nhất (0,39 AU), quay quanh Mặt Trời chỉ **88 ngày**. **Hải Vương tinh** xa nhất (30,07 AU), mất khoảng **165 năm** mới hết một vòng! Hành tinh **càng xa** Mặt Trời, quay một vòng **càng lâu**. Một ngày trên **Hoả tinh** gần bằng một ngày Trái Đất.',
              ask: { id: 'q54_far', q: 'Hành tinh nào xa Mặt Trời nhất?', options: ['Hải Vương tinh', 'Thuỷ tinh', 'Trái Đất', 'Mộc tinh'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Vòng trong hay vòng ngoài?',
          intro: 'Kéo mỗi hành tinh vào đúng nhóm.',
          bins: [{ id: 'i', icon: '🔥', name: 'Vòng trong (đất đá, nóng)' }, { id: 'o', icon: '❄️', name: 'Vòng ngoài (khí khổng lồ, lạnh)' }],
          items: [
            { icon: '⚪', name: 'Thuỷ tinh', bin: 'i' },
            { icon: '🟡', name: 'Kim tinh', bin: 'i' },
            { icon: '🌍', name: 'Trái Đất', bin: 'i' },
            { icon: '🔴', name: 'Hoả tinh', bin: 'i' },
            { icon: '🟠', name: 'Mộc tinh', bin: 'o' },
            { icon: '🪐', name: 'Thổ tinh', bin: 'o' },
            { icon: '🩵', name: 'Thiên Vương tinh', bin: 'o' },
            { icon: '🔵', name: 'Hải Vương tinh', bin: 'o' }
          ],
          outro: 'Vành đai tiểu hành tinh nằm **giữa Hoả tinh và Mộc tinh**.'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Du hành hệ Mặt Trời',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🚀',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'solarLab',
          title: 'Phòng thí nghiệm: du hành hệ Mặt Trời',
          intro: 'Xem các hành tinh **quay quanh Mặt Trời**, chạm để khám phá từng hành tinh, xếp chúng lên **thước AU**, rồi làm **hộp lỗ kim** xem vết đen Mặt Trời!',
          tasks: [
            { k: 'visit', t: 'Khám phá đủ **8 hành tinh**' },
            { k: 'order', t: 'Xếp hành tinh theo **khoảng cách**' },
            { k: 'pinhole', t: 'Làm **hộp lỗ kim** xem Mặt Trời' }
          ],
          questions: [
            { id: 'q54_lab1', q: 'Hành tinh nào quay quanh Mặt Trời nhanh nhất (88 ngày)?', options: ['Thuỷ tinh', 'Trái Đất', 'Mộc tinh', 'Hải Vương tinh'], answer: 0 },
            {
              id: 'q54_lab2',
              q: 'Nhận xét về khoảng cách giữa các hành tinh:',
              options: ['Vòng trong ở gần nhau, vòng ngoài cách nhau rất xa', 'Cách đều nhau', 'Vòng ngoài sát nhau', 'Tất cả ở cùng một chỗ'],
              answer: 0
            }
          ],
          outro: 'Các hành tinh cách Mặt Trời **khác nhau** và có **chu kì quay khác nhau**: càng xa càng lâu.'
        }
      ]
    },
    {
      key: 'v2_earth',
      name: 'Vị trí Trái Đất',
      sub: 'Hành tinh thứ ba',
      icon: '🌍',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Trái Đất trong hệ Mặt Trời',
          slides: [
            {
              art: 'solarSystem',
              cap: 'Trái Đất: hành tinh thứ ba tính từ Mặt Trời',
              title: '🌍 Nhà của chúng ta',
              text: '**Trái Đất** là hành tinh **thứ ba** tính từ Mặt Trời, cách Mặt Trời **1 AU** (khoảng 150 triệu km), quay quanh Mặt Trời một vòng hết khoảng **365 ngày** (một năm). Ta nhìn thấy các hành tinh vì chúng **phản chiếu ánh sáng Mặt Trời**. Đứng trên **Hải Vương tinh** (rất xa), em sẽ thấy Mặt Trời **nhỏ hơn** nhiều so với khi đứng trên Trái Đất.',
              ask: { id: 'q54_third', q: 'Trái Đất là hành tinh thứ mấy tính từ Mặt Trời?', options: ['Thứ ba', 'Thứ nhất', 'Thứ năm', 'Thứ tám'], answer: 0 }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Thử tài phi hành gia',
          questions: [
            {
              id: 'q54_k1',
              q: 'Đứng trên Hải Vương tinh, Mặt Trời trông:',
              options: ['Nhỏ hơn khi ở Trái Đất', 'To hơn khi ở Trái Đất', 'Bằng như ở Trái Đất', 'Không nhìn thấy'],
              answer: 0
            },
            { id: 'q54_k2', q: 'Ta nhìn thấy các hành tinh vì:', options: ['Chúng phản chiếu ánh sáng Mặt Trời', 'Chúng tự phát sáng', 'Chúng có đèn', 'Chúng rất nóng'], answer: 0 },
            { id: 'q54_k3', q: 'Hành tinh lớn nhất hệ Mặt Trời là:', options: ['Mộc tinh', 'Trái Đất', 'Thuỷ tinh', 'Hoả tinh'], answer: 0 }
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
            { id: 'q54_c1', q: 'Hệ Mặt Trời còn gọi là:', options: ['Thái Dương hệ', 'Ngân Hà', 'Chòm sao', 'Thiên hà'], answer: 0 },
            { id: 'q54_c2', q: 'Ở trung tâm hệ Mặt Trời là:', options: ['Mặt Trời', 'Trái Đất', 'Mặt Trăng', 'Mộc tinh'], answer: 0 },
            { id: 'q54_c3', q: 'Hành tinh gần Mặt Trời nhất là:', options: ['Thuỷ tinh', 'Kim tinh', 'Trái Đất', 'Hải Vương tinh'], answer: 0 },
            { id: 'q54_c4', q: 'Các hành tinh vừa quay quanh Mặt Trời vừa:', options: ['Tự quay quanh trục', 'Đứng yên', 'Phát sáng', 'Rơi xuống'], answer: 0 },
            { id: 'q54_c5', q: 'Bốn hành tinh vòng trong có thành phần chủ yếu là:', options: ['Đất đá (silicat) và kim loại', 'Khí', 'Nước đá', 'Gỗ'], answer: 0 },
            { id: 'q54_c6', q: '1 AU xấp xỉ bằng:', options: ['150 triệu km', '150 km', '1 triệu km', '150 nghìn tỉ km'], answer: 0 },
            { id: 'q54_c7', q: 'Hành tinh nào có vành đai rất đẹp?', options: ['Thổ tinh', 'Thuỷ tinh', 'Trái Đất', 'Kim tinh'], answer: 0 },
            { id: 'q54_c8', q: 'Hành tinh càng xa Mặt Trời thì quay một vòng quanh Mặt Trời:', options: ['Càng lâu', 'Càng nhanh', 'Như nhau', 'Không quay'], answer: 0 },
            {
              id: 'q54_c9',
              q: 'Vành đai tiểu hành tinh nằm giữa:',
              options: ['Hoả tinh và Mộc tinh', 'Trái Đất và Hoả tinh', 'Thổ tinh và Mộc tinh', 'Kim tinh và Thuỷ tinh'],
              answer: 0
            },
            { id: 'q54_c10', q: 'Hành tinh vòng ngoài có nhiệt độ thấp vì:', options: ['Xa Mặt Trời', 'Gần Mặt Trời', 'Có nhiều cây', 'Có nhiều nước'], answer: 0 },
            { id: 'q54_c11', q: 'Trái Đất quay quanh Mặt Trời một vòng hết khoảng:', options: ['365 ngày', '24 giờ', '30 ngày', '88 ngày'], answer: 0 },
            { id: 'q54_c12', q: 'Nhìn thẳng vào Mặt Trời có thể:', options: ['Làm mù mắt', 'Làm mắt sáng hơn', 'Không sao cả', 'Giúp nhìn rõ hơn'], answer: 0 }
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
            ['Thuỷ tinh', 'Gần Mặt Trời nhất'],
            ['Hải Vương tinh', 'Xa Mặt Trời nhất'],
            ['Mộc tinh', 'Lớn nhất'],
            ['Thổ tinh', 'Có vành đai'],
            ['1 AU', '≈ 150 triệu km'],
            ['Trái Đất', 'Hành tinh thứ ba']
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
          title: 'Vẽ hệ Mặt Trời',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'sys',
              name: '🪐 Hệ Mặt Trời',
              hint: 'Vẽ Mặt Trời ở giữa và các vòng quỹ đạo, đặt Trái Đất xanh trên vòng thứ ba.',
              shapes: [{ c: [500, 320, 50] }, { e: [500, 320, 110, 60] }, { e: [500, 320, 170, 95] }, { e: [500, 320, 230, 130] }, { e: [500, 320, 300, 170] }, { c: [730, 320, 16] }]
            },
            { id: 'saturn', name: '🪐 Thổ tinh', hint: 'Vẽ Thổ tinh màu vàng nhạt với vành đai nghiêng.', shapes: [{ c: [500, 320, 140] }, { e: [500, 320, 300, 60] }] },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q54_c1_draw', q: 'Hệ Mặt Trời còn gọi là:', options: ['Thái Dương hệ', 'Ngân Hà', 'Chòm sao', 'Thiên hà'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 54',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c54_0', f: 'Hệ Mặt Trời gồm những gì?', b: 'Mặt Trời ở trung tâm, 8 hành tinh, hơn 100 vệ tinh, sao chổi, tiểu hành tinh, thiên thạch, bụi vũ trụ' },
            { id: 'c54_1', f: 'Kể tên 8 hành tinh từ trong ra?', b: 'Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh, Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh' },
            { id: 'c54_2', f: 'Khoảng cách và chu kì quay của hành tinh?', b: 'Mỗi hành tinh cách Mặt Trời khác nhau; càng xa quay một vòng càng lâu' },
            { id: 'c54_3', f: 'Quan sát Mặt Trời an toàn thế nào?', b: 'Không nhìn thẳng; dùng hộp lỗ kim hoặc kính chuyên dụng' }
          ]
        }
      ]
    }
  ]
};
