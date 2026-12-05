/* BÀI 42. BIẾN DẠNG CỦA LÒ XO – SGK KHTN 6 (Kết nối tri thức), trang 151–153
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai42 = {
  id: 'bai42',
  num: 42,
  title: 'Biến dạng của lò xo',
  chapter: 'Chương VIII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 151–153',
  goals: ['Thực hiện thí nghiệm chứng minh độ dãn của lò xo treo thẳng đứng tỉ lệ với khối lượng vật treo.'],
  badge: { id: 'b42', icon: '🌀', name: 'Kĩ sư lò xo', desc: 'Hoàn thành [[5]] chặng chính của Bài 42' },
  stages: [
    {
      key: 'v2_what',
      name: 'Lò xo biến dạng',
      sub: 'Dãn ra rồi co lại',
      icon: '🌀',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Hiện tượng biến dạng của lò xo',
          slides: [
            {
              art: 'springObjects',
              cap: 'Kẹp quần áo, giảm xóc xe máy, bạt nhún',
              title: '🌀 Lò xo ở quanh ta',
              text: 'Chào {name}! **Kẹp quần áo**, **giảm xóc xe máy**, **bạt nhún** đều hoạt động nhờ **lò xo**. Dùng tay kéo hai đầu lò xo, lò xo **dãn ra**; thôi kéo, lò xo **tự co lại**, trở về hình dạng ban đầu. Đó là **biến dạng của lò xo**.',
              ask: { id: 'q42_back', q: 'Khi thôi kéo, lò xo:', options: ['Tự co lại, trở về hình dạng ban đầu', 'Dãn mãi không co', 'Bị gãy đôi', 'Biến mất'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Vật nào biến dạng giống lò xo?',
          intro: 'Kéo mỗi vật vào đúng nhóm.',
          bins: [{ id: 'y', icon: '🌀', name: 'Giống lò xo (tự trở lại)' }, { id: 'n', icon: '🪨', name: 'Không giống lò xo' }],
          items: [
            { icon: '⚽', name: 'Quả bóng cao su', bin: 'y' },
            { icon: '➰', name: 'Dây cao su', bin: 'y' },
            { icon: '🪚', name: 'Lưỡi cưa', bin: 'y' },
            { icon: '🎋', name: 'Cây tre', bin: 'y' },
            { icon: '🏺', name: 'Cái bình sứ', bin: 'n' },
            { icon: '🪨', name: 'Hòn đá', bin: 'n' },
            { icon: '🪟', name: 'Miếng kính', bin: 'n' },
            { icon: '🧱', name: 'Viên gạch', bin: 'n' }
          ],
          outro: 'Bóng cao su, dây cao su, lưỡi cưa, cây tre có **tính đàn hồi** giống lò xo.'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Thí nghiệm lò xo',
      sub: 'Phòng thí nghiệm ảo',
      icon: '📏',
      minutes: 8,
      steps: [
        {
          type: 'slides',
          title: 'Bố trí thí nghiệm',
          slides: [
            {
              art: 'springSetup',
              cap: 'Hình 42.2: Độ dãn của lò xo và khối lượng vật treo',
              title: '📏 Đo độ dãn',
              text: 'Dụng cụ: giá đỡ, **thước thẳng**, **lò xo xoắn**, các **quả nặng giống nhau**. Đo **độ dài ban đầu l₀**, rồi đo **độ dài l** khi treo vật. **Độ dãn** (độ biến dạng) của lò xo: **Δl = l − l₀**.',
              ask: { id: 'q42_dl', q: 'Độ dãn của lò xo được tính bằng:', options: ['Δl = l − l₀', 'Δl = l + l₀', 'Δl = l × l₀', 'Δl = l₀ − l'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'springLab',
          title: 'Phòng thí nghiệm: treo quả nặng vào lò xo',
          intro: 'Đo lò xo khi **chưa treo gì**, rồi treo **1, 2, 3 quả nặng 50 g**, ghi kết quả vào bảng và tìm ra **quy luật**!',
          tasks: [{ k: 'l0', t: 'Ghi độ dài ban đầu **l₀**' }, { k: 'table', t: 'Ghi kết quả với **1, 2, 3** quả nặng' }, { k: 'rule', t: 'Rút ra **kết luận**' }],
          questions: [
            { id: 'q42_lab1', q: 'Treo 1 quả nặng lò xo dãn 2 cm. Treo 3 quả nặng như thế, lò xo dãn:', options: ['6 cm', '2 cm', '3 cm', '9 cm'], answer: 0 },
            { id: 'q42_lab2', q: 'Treo vật quá nặng, lò xo không co lại như cũ. Ta nói lò xo bị:', options: ['Mỏi (mất tính đàn hồi)', 'Mới hơn', 'Cứng hơn', 'Nhẹ hơn'], answer: 0 }
          ],
          outro: 'Độ dãn của lò xo treo thẳng đứng **tỉ lệ với khối lượng** vật treo.'
        }
      ]
    },
    {
      key: 'v2_calc',
      name: 'Tính toán',
      sub: 'Điền vào bảng',
      icon: '🧮',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Luyện tập',
          slides: [
            {
              art: 'springSetup',
              cap: 'Lò xo có l₀ = 25 cm',
              title: '🧮 Bài tập SGK',
              text: 'Lò xo dài ban đầu **l₀ = 25 cm**. Treo vật **10 g** thì dài **25,5 cm** (dãn 0,5 cm). Vậy cứ thêm **10 g**, lò xo dãn thêm **0,5 cm**: 20 g → dãn 1 cm, dài 26 cm; 40 g → dãn 2 cm, dài 27 cm.',
              ask: { id: 'q42_calc', q: 'Treo vật 60 g, lò xo này dãn:', options: ['3 cm', '6 cm', '0,5 cm', '60 cm'], answer: 0 }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Thử tính xem!',
          questions: [
            { id: 'q42_k1', q: 'l₀ = 20 cm, khi treo vật lò xo dài 23 cm. Độ dãn là:', options: ['3 cm', '43 cm', '20 cm', '23 cm'], answer: 0 },
            { id: 'q42_k2', q: 'Treo 100 g lò xo dãn 1 cm. Treo 400 g lò xo dãn:', options: ['4 cm', '1 cm', '40 cm', '0,4 cm'], answer: 0 },
            { id: 'q42_k3', q: 'Khối lượng vật treo tăng 2 lần thì độ dãn:', options: ['Tăng 2 lần', 'Giảm 2 lần', 'Không đổi', 'Tăng 4 lần'], answer: 0 }
          ]
        }
      ]
    },
    {
      key: 'v2_know',
      name: 'Em có biết?',
      sub: 'Lực đàn hồi và cân lò xo',
      icon: '💡',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Em có biết?',
          slides: [
            {
              art: 'elasticForce',
              cap: 'Hình 42.3: Lực đàn hồi của lò xo',
              title: '🤝 Lực đàn hồi',
              text: 'Kéo dãn lò xo, ta thấy lò xo **kéo lại tay** ta: đó là **lực đàn hồi**. Lực của tay và lực đàn hồi **cùng phương, ngược chiều, cùng độ lớn**. Lò xo thường làm bằng **thép, đồng thau** vì đàn hồi tốt; nhôm, chì đàn hồi kém.',
              ask: { id: 'q42_mat', q: 'Lò xo thường được làm bằng:', options: ['Thép, đồng thau', 'Nhôm, chì', 'Gỗ, giấy', 'Thuỷ tinh'], answer: 0 }
            },
            {
              art: 'forceMeter',
              cap: 'Giới hạn đo',
              title: '⚠️ Đừng quá giới hạn!',
              text: 'Trên **lực kế, cân lò xo** có ghi **giới hạn đo (GHĐ)**. Đo vật vượt GHĐ thì lò xo dãn quá nhiều, **không lấy lại hình dạng ban đầu**: lò xo bị **mỏi**, dụng cụ bị hỏng. **Cân lò xo** đo được khối lượng vì độ dãn **tỉ lệ** với khối lượng vật.',
              ask: {
                id: 'q42_ghd',
                q: 'Vì sao không đo vật vượt giới hạn đo của lực kế?',
                options: ['Lò xo dãn quá mức, bị mỏi, dụng cụ hỏng', 'Vì số đo quá đẹp', 'Vì lò xo co lại', 'Vì lực kế nhẹ đi'],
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
            { id: 'q42_c1', q: 'Kéo hai đầu lò xo, lò xo sẽ:', options: ['Dãn ra', 'Co lại ngắn hơn', 'Không thay đổi', 'Đổi màu'], answer: 0 },
            {
              id: 'q42_c2',
              q: 'Thôi kéo, lò xo trở lại hình dạng ban đầu. Hiện tượng này gọi là:',
              options: ['Biến dạng của lò xo (biến dạng đàn hồi)', 'Lò xo bị mỏi', 'Lò xo bị gãy', 'Lực ma sát'],
              answer: 0
            },
            { id: 'q42_c3', q: 'Vật nào có tính đàn hồi giống lò xo?', options: ['Dây cao su', 'Hòn đá', 'Bình sứ', 'Miếng kính'], answer: 0 },
            { id: 'q42_c4', q: 'Kí hiệu l₀ là:', options: ['Độ dài ban đầu của lò xo', 'Độ dãn của lò xo', 'Khối lượng vật treo', 'Lực đàn hồi'], answer: 0 },
            {
              id: 'q42_c5',
              q: 'Độ dãn của lò xo treo thẳng đứng:',
              options: ['Tỉ lệ với khối lượng vật treo', 'Không phụ thuộc vật treo', 'Luôn bằng 10 cm', 'Tỉ lệ nghịch với khối lượng'],
              answer: 0
            },
            { id: 'q42_c6', q: 'l₀ = 10 cm, treo vật lò xo dài 14 cm. Δl =', options: ['4 cm', '24 cm', '10 cm', '14 cm'], answer: 0 },
            { id: 'q42_c7', q: 'Lực đàn hồi và lực kéo của tay:', options: ['Cùng phương, ngược chiều, cùng độ lớn', 'Cùng chiều', 'Vuông góc nhau', 'Không liên quan'], answer: 0 },
            { id: 'q42_c8', q: 'Dụng cụ dùng lò xo để đo khối lượng là:', options: ['Cân lò xo', 'Thước kẻ', 'Nhiệt kế', 'Ống đong'], answer: 0 },
            { id: 'q42_c9', q: 'Giảm xóc xe máy hoạt động nhờ:', options: ['Biến dạng của lò xo', 'Lực hút nam châm', 'Nhiệt độ', 'Ánh sáng'], answer: 0 },
            {
              id: 'q42_c10',
              q: 'Lò xo "bị mỏi" nghĩa là:',
              options: ['Không trở lại hình dạng ban đầu nữa', 'Lò xo cần ngủ', 'Lò xo dài thêm 1 cm rồi co lại', 'Lò xo mới mua'],
              answer: 0
            },
            { id: 'q42_c11', q: 'Kim loại đàn hồi kém, không dùng làm lò xo là:', options: ['Chì', 'Thép', 'Đồng thau', 'Thép không gỉ'], answer: 0 },
            { id: 'q42_c12', q: 'Để đo chiều dài lò xo trong thí nghiệm, dùng:', options: ['Thước thẳng', 'Lực kế', 'Nhiệt kế', 'Đồng hồ'], answer: 0 }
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
            ['l₀', 'Độ dài ban đầu'],
            ['Δl', 'Độ dãn'],
            ['Lò xo bị mỏi', 'Quá giới hạn'],
            ['Lực đàn hồi', 'Lò xo kéo lại tay'],
            ['Thép', 'Đàn hồi tốt'],
            ['Bạt nhún', 'Dùng lò xo']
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
          title: 'Vẽ lò xo',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'spring',
              name: '🌀 Lò xo treo quả nặng',
              hint: 'Vẽ lò xo xoắn treo trên giá, bên dưới treo 2 quả nặng màu xám.',
              shapes: [{ l: [300, 100, 700, 100] }, { p: 'M500 100 L540 140 L460 180 L540 220 L460 260 L540 300 L460 340 L500 380' }, { b: [460, 380, 80, 60] }, { b: [460, 450, 80, 60] }]
            },
            {
              id: 'tramp',
              name: '🤸 Bạt nhún',
              hint: 'Vẽ em đang nhảy trên bạt nhún, các lò xo xung quanh co dãn.',
              shapes: [{ e: [500, 480, 320, 50] }, { c: [500, 260, 50] }, { l: [500, 310, 500, 420] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q42_c1_draw', q: 'Kéo hai đầu lò xo, lò xo sẽ:', options: ['Dãn ra', 'Co lại ngắn hơn', 'Không thay đổi', 'Đổi màu'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 42',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c42_0', f: 'Biến dạng của lò xo là gì?', b: 'Có lực tác dụng thì lò xo dãn ra; thôi tác dụng thì tự trở về hình dạng ban đầu' },
            { id: 'c42_1', f: 'Công thức độ dãn?', b: 'Δl = l − l₀ (l: độ dài khi treo vật; l₀: độ dài ban đầu)' },
            { id: 'c42_2', f: 'Kết luận thí nghiệm?', b: 'Độ dãn của lò xo treo thẳng đứng tỉ lệ với khối lượng vật treo' },
            { id: 'c42_3', f: 'Lò xo bị mỏi là gì?', b: 'Bị dãn quá giới hạn, không lấy lại được hình dạng ban đầu' }
          ]
        }
      ]
    }
  ]
};
