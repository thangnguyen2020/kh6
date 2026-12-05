/* BÀI 53. MẶT TRĂNG – SGK KHTN 6 (Kết nối tri thức), trang 183–186
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai53 = {
  id: 'bai53',
  num: 53,
  title: 'Mặt Trăng',
  chapter: 'Chương X',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 183–186',
  goals: ['Thiết kế mô hình thực tế (hoặc vẽ hình) để giải thích được một số hình dạng nhìn thấy của Mặt Trăng trong Tuần Trăng.'],
  badge: { id: 'b53', icon: '🌙', name: 'Chú Cuội thông thái', desc: 'Hoàn thành [[5]] chặng chính của Bài 53' },
  stages: [
    {
      key: 'v2_moon',
      name: 'Mặt Trăng',
      sub: 'Vệ tinh của Trái Đất',
      icon: '🌕',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Mặt Trăng',
          slides: [
            {
              art: 'moonLight',
              cap: 'Hình 53.1: Mặt Trời – Mặt Trăng – Trái Đất',
              title: '🌕 Vì sao Trăng sáng?',
              text: 'Chào {name}! **Mặt Trăng** là **vệ tinh tự nhiên duy nhất** của Trái Đất. Ở nước ta, vết đen trên Mặt Trăng được ví như **"chú Cuội ngồi gốc cây đa"**. Mặt Trăng **không tự phát sáng**: ta thấy nó vì nó **phản chiếu ánh sáng mặt trời**. Mặt Trăng hình cầu nên lúc nào cũng chỉ có **một nửa** được chiếu sáng, nửa kia tối.',
              ask: {
                id: 'q53_light',
                q: 'Ta nhìn thấy Mặt Trăng là do:',
                options: ['Mặt Trăng phản chiếu ánh sáng mặt trời', 'Mặt Trăng tự phát sáng', 'Trái Đất chiếu đèn lên', 'Các ngôi sao chiếu vào'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Hiểu về Mặt Trăng',
          questions: [
            { id: 'q53_k1', q: 'Mặt Trăng là:', options: ['Vệ tinh tự nhiên của Trái Đất', 'Một ngôi sao', 'Một hành tinh', 'Sao chổi'], answer: 0 },
            { id: 'q53_k2', q: 'Lúc nào Mặt Trăng cũng có:', options: ['Một nửa được Mặt Trời chiếu sáng', 'Toàn bộ được chiếu sáng', 'Toàn bộ tối', 'Ánh sáng tự phát'], answer: 0 },
            { id: 'q53_k3', q: 'Mặt Trăng quay quanh Trái Đất một vòng mất khoảng:', options: ['Một tháng', 'Một ngày', 'Một năm', 'Một giờ'], answer: 0 }
          ]
        }
      ]
    },
    {
      key: 'v2_phase',
      name: 'Các pha của Mặt Trăng',
      sub: 'Tuần trăng',
      icon: '🌗',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Hình dạng nhìn thấy của Mặt Trăng',
          slides: [
            {
              art: 'moonPhases',
              cap: 'Hình 53.2: Các hình dạng nhìn thấy của Mặt Trăng',
              title: '🌗 Các pha của Mặt Trăng',
              text: 'Hình dạng Mặt Trăng ta thấy **thay đổi mỗi ngày**: đó là các **pha** của Mặt Trăng. **Không Trăng** (Trăng non): nửa **tối** hướng hoàn toàn về Trái Đất. **Trăng tròn**: nửa **sáng** hướng hoàn toàn về Trái Đất. Từ không Trăng đến Trăng tròn khoảng **2 tuần**, rồi 2 tuần sau lại là không Trăng. Ở giữa có **lưỡi liềm, bán nguyệt** (nửa Trăng), **Trăng khuyết**.',
              ask: { id: 'q53_full', q: 'Khi nửa sáng của Mặt Trăng hướng hoàn toàn về Trái Đất, ta thấy:', options: ['Trăng tròn', 'Không Trăng', 'Bán nguyệt', 'Lưỡi liềm'], answer: 0 }
            },
            {
              art: 'moonOrbit',
              cap: 'Hình 53.3: Vị trí Mặt Trăng trên quỹ đạo',
              title: '🔄 Vì sao có các pha?',
              text: 'Mặt Trăng **quay quanh Trái Đất**, mất khoảng **một tháng** để đi hết một vòng. Phía Mặt Trăng hướng về Mặt Trời **lúc nào cũng sáng**. Ta thấy hình dạng khác nhau vì ta nhìn Mặt Trăng ở **các góc nhìn khác nhau**. Mặt Trăng tự quay một vòng thì cũng quay quanh Trái Đất đúng một vòng, nên ta **luôn chỉ thấy một mặt** của Mặt Trăng.',
              ask: {
                id: 'q53_why',
                q: 'Ta thấy Mặt Trăng có hình dạng khác nhau trong tháng vì:',
                options: ['Ta nhìn phần được chiếu sáng ở các góc khác nhau', 'Mặt Trăng bị ăn mất từng miếng', 'Mặt Trăng đổi hình dạng thật', 'Mây che Mặt Trăng'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'order',
          id: 'q53_order',
          title: 'Sắp xếp các pha trong nửa đầu tháng',
          intro: 'Kéo để sắp xếp từ đầu tháng âm lịch đến Rằm.',
          items: ['🌑 Không Trăng', '🌒 Trăng lưỡi liềm', '🌓 Bán nguyệt', '🌔 Trăng khuyết (gần tròn)', '🌕 Trăng tròn'],
          outro: 'Từ **không Trăng** đến **Trăng tròn** mất khoảng **2 tuần**!'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Thí nghiệm Mặt Trăng',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'moonLab',
          title: 'Phòng thí nghiệm: tuần trăng và hộp mô hình',
          intro: 'Kéo ngày âm lịch cho **Mặt Trăng đi quanh Trái Đất** và xem hình dạng thay đổi. Rồi nhìn vào **hộp mô hình** qua các lỗ như trong SGK!',
          tasks: [
            { k: 'new', t: 'Tìm ngày **không Trăng**' },
            { k: 'half', t: 'Tìm **bán nguyệt**' },
            { k: 'full', t: 'Tìm **Trăng tròn**' },
            { k: 'box', t: 'Nhìn qua **4 lỗ** của hộp mô hình' }
          ],
          questions: [
            { id: 'q53_lab1', q: 'Ngày Rằm (15 âm lịch) ta thường thấy:', options: ['Trăng tròn', 'Không Trăng', 'Lưỡi liềm', 'Bán nguyệt'], answer: 0 },
            { id: 'q53_lab2', q: 'Trong hộp mô hình, quả bóng nhỏ đóng vai:', options: ['Mặt Trăng', 'Mặt Trời', 'Trái Đất', 'Sao chổi'], answer: 0 }
          ],
          outro: 'Các pha của Mặt Trăng do **vị trí** của Trái Đất, Mặt Trăng, Mặt Trời **thay đổi** khi Mặt Trăng quay quanh Trái Đất.'
        }
      ]
    },
    {
      key: 'v2_model',
      name: 'Làm mô hình',
      sub: 'Hộp quan sát pha Mặt Trăng',
      icon: '📦',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Mô hình quan sát các pha của Mặt Trăng',
          slides: [
            {
              art: 'moonBox',
              cap: 'Hình 53.4: Mô hình quan sát các hình dạng nhìn thấy của Mặt Trăng',
              title: '📦 Hộp tám cạnh',
              text: 'Dụng cụ: vài tấm **bìa các-tông** (làm buồng tối), một **quả bóng nhỏ** (Mặt Trăng), một **đèn pin** (Mặt Trời), băng dính, kéo, dây treo. Ghép các tấm bìa thành **hộp tám cạnh**, mỗi cạnh khoét một **lỗ nhỏ**, treo quả bóng ở giữa. Chiếu đèn pin vào một lỗ, đặt mắt vào các lỗ còn lại để quan sát **các pha của Mặt Trăng**.',
              ask: { id: 'q53_torch', q: 'Trong mô hình, đèn pin đóng vai:', options: ['Mặt Trời', 'Mặt Trăng', 'Trái Đất', 'Ngôi sao'], answer: 0 }
            },
            {
              art: 'moonLight',
              cap: 'Con người đã đặt chân lên Mặt Trăng',
              title: '🚀 Em có biết?',
              text: 'Mặt Trăng là thiên thể **duy nhất** ngoài Trái Đất mà con người đã đặt chân tới. Năm **1959**, Liên Xô (cũ) phóng tàu **Luna 1** lên Mặt Trăng. Từ năm **1969 đến 1972**, chương trình **A-pô-lô** của Mĩ đã đưa người **đổ bộ** xuống Mặt Trăng.',
              ask: { id: 'q53_apollo', q: 'Chương trình đưa người lên Mặt Trăng (1969–1972) tên là:', options: ['A-pô-lô', 'Spút-nhích', 'Luna 1', 'Ga-li-lê'], answer: 0 }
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
            { id: 'q53_c1', q: 'Mặt Trăng là vệ tinh tự nhiên:', options: ['Duy nhất của Trái Đất', 'Của Mặt Trời', 'Của Hoả tinh', 'Của Mộc tinh'], answer: 0 },
            {
              id: 'q53_c2',
              q: 'Mặt Trăng có tự phát sáng không?',
              options: ['Không, nó phản chiếu ánh sáng mặt trời', 'Có, như Mặt Trời', 'Có, vào ban đêm', 'Chỉ ngày Rằm'],
              answer: 0
            },
            {
              id: 'q53_c3',
              q: 'Không Trăng (Trăng non) là khi:',
              options: ['Nửa tối của Mặt Trăng hướng hoàn toàn về Trái Đất', 'Nửa sáng hướng về Trái Đất', 'Mặt Trăng biến mất', 'Mây che kín'],
              answer: 0
            },
            { id: 'q53_c4', q: 'Từ không Trăng đến Trăng tròn khoảng:', options: ['2 tuần', '2 ngày', '2 tháng', '2 năm'], answer: 0 },
            { id: 'q53_c5', q: 'Bán nguyệt nghĩa là:', options: ['Nửa Trăng', 'Trăng tròn', 'Không Trăng', 'Hai Mặt Trăng'], answer: 0 },
            { id: 'q53_c6', q: 'Mặt Trăng quay quanh Trái Đất hết một vòng khoảng:', options: ['Một tháng', 'Một ngày', 'Một năm', 'Một tuần'], answer: 0 },
            {
              id: 'q53_c7',
              q: 'Ta luôn chỉ thấy một mặt của Mặt Trăng vì:',
              options: ['Mặt Trăng tự quay 1 vòng đúng bằng 1 vòng quanh Trái Đất', 'Mặt Trăng không quay', 'Mặt sau bị cháy', 'Mặt sau quá tối'],
              answer: 0
            },
            {
              id: 'q53_c8',
              q: 'Các pha Mặt Trăng xuất hiện do:',
              options: ['Vị trí Trái Đất, Mặt Trăng, Mặt Trời thay đổi', 'Mặt Trăng bị mây ăn', 'Mặt Trăng to nhỏ thật', 'Gió thổi'],
              answer: 0
            },
            { id: 'q53_c9', q: 'Ngày mùng 1 âm lịch thường là:', options: ['Không Trăng', 'Trăng tròn', 'Bán nguyệt', 'Trăng khuyết'], answer: 0 },
            { id: 'q53_c10', q: 'Vết đen trên Mặt Trăng được dân gian ví như:', options: ['Chú Cuội ngồi gốc cây đa', 'Con rồng', 'Con thỏ ngọc', 'Ngôi nhà'], answer: 0 },
            { id: 'q53_c11', q: 'Năm 1959, tàu nào được phóng lên Mặt Trăng?', options: ['Luna 1', 'A-pô-lô', 'Spút-nhích', 'Thần Châu'], answer: 0 },
            { id: 'q53_c12', q: 'Phía Mặt Trăng hướng về Mặt Trời luôn:', options: ['Sáng', 'Tối', 'Đỏ', 'Lạnh'], answer: 0 }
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
            ['Trăng tròn', 'Ngày Rằm'],
            ['Không Trăng', 'Đầu tháng'],
            ['Bán nguyệt', 'Nửa Trăng'],
            ['Vệ tinh', 'Mặt Trăng'],
            ['A-pô-lô', 'Người lên Mặt Trăng'],
            ['1 tháng', 'Trăng quay quanh Trái Đất']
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
          title: 'Vẽ Mặt Trăng',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'full',
              name: '🌕 Đêm Trung thu',
              hint: 'Vẽ Trăng tròn vàng trên trời, chú Cuội ngồi gốc cây đa, bên dưới là đèn ông sao.',
              shapes: [
                { c: [500, 220, 160] },
                { l: [460, 300, 460, 200] },
                { c: [440, 180, 50] },
                { p: 'M500 450 L540 520 L620 530 L560 580 L580 660 L500 620 L420 660 L440 580 L380 530 L460 520 Z' }
              ]
            },
            {
              id: 'crescent',
              name: '🌙 Trăng lưỡi liềm',
              hint: 'Vẽ Trăng lưỡi liềm mảnh và vài ngôi sao lấp lánh.',
              shapes: [{ p: 'M500 120 A180 180 0 1 1 500 480 A140 180 0 1 0 500 120 Z' }, { c: [250, 150, 10] }, { c: [800, 200, 10] }, { c: [200, 450, 8] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q53_c1_draw', q: 'Mặt Trăng là vệ tinh tự nhiên:', options: ['Duy nhất của Trái Đất', 'Của Mặt Trời', 'Của Hoả tinh', 'Của Mộc tinh'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 53',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c53_0', f: 'Vì sao ta thấy Mặt Trăng?', b: 'Mặt Trăng phản chiếu ánh sáng mặt trời' },
            { id: 'c53_1', f: 'Không Trăng và Trăng tròn là khi nào?', b: 'Không Trăng: nửa tối hướng về Trái Đất; Trăng tròn: nửa sáng hướng về Trái Đất' },
            { id: 'c53_2', f: 'Vì sao Mặt Trăng có nhiều hình dạng?', b: 'Mặt Trăng quay quanh Trái Đất, ta nhìn phần được chiếu sáng ở các góc khác nhau' },
            { id: 'c53_3', f: 'Mặt Trăng quay quanh Trái Đất bao lâu?', b: 'Khoảng một tháng' }
          ]
        }
      ]
    }
  ]
};
