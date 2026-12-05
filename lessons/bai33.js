/* BÀI 33. THỰC HÀNH: QUAN SÁT CÁC LOẠI NẤM – SGK KHTN 6 (Kết nối tri thức), trang 112–114
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai33 = {
  id: 'bai33',
  num: 33,
  title: 'Thực hành: Quan sát các loại nấm',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 112–114',
  goals: ['Quan sát nấm bằng mắt thường, kính lúp, kính hiển vi.', 'Vẽ lại hình nấm quan sát được và chú thích các bộ phận.'],
  badge: { id: 'b33', icon: '🔎', name: 'Thám tử nấm', desc: 'Hoàn thành [[5]] chặng chính của Bài 33' },
  stages: [
    {
      key: 'v2_ready',
      name: 'Chuẩn bị',
      sub: 'Dụng cụ và mẫu vật',
      icon: '🧤',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Chuẩn bị',
          slides: [
            {
              art: 'labTools21',
              cap: 'Dụng cụ thực hành',
              title: '🧰 Dụng cụ',
              text: 'Chào {name}! Cần: **kính hiển vi** (10x, 40x), **kính lúp**, dao mổ, **panh**, **kim mũi mác**, lam kính, lamen, giấy thấm, ống nhỏ giọt, nước cất. Bảo hộ: **khẩu trang, găng tay**, kính bảo vệ mắt.',
              ask: { id: 'q33_safe', q: 'Khi làm thí nghiệm với nấm mốc, cần đeo:', options: ['Khẩu trang và găng tay', 'Kính râm và mũ', 'Tai nghe', 'Không cần gì'], answer: 0 }
            },
            {
              art: 'moldSamples',
              cap: 'Mẫu vật đã bị mốc',
              title: '🍊 Mẫu vật',
              text: '**Mẫu bị mốc**: bánh mì, mẩu gỗ, quả cam, bánh chưng hoặc cơm. **Nấm tươi**: mộc nhĩ, nấm rơm (hoặc nấm hương, nấm đùi gà, nấm sò), nấm linh chi. Nhớ **rửa tay** trước và sau khi làm thí nghiệm!',
              ask: { id: 'q33_wash', q: 'Trước và sau khi làm thí nghiệm, em cần:', options: ['Rửa tay sạch', 'Ăn thử mẫu vật', 'Ngửi thật gần đám mốc', 'Lau tay vào áo'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Soi nấm',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🔬',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'mushroom',
          title: 'Phòng thí nghiệm: cấu tạo nấm và sợi nấm mốc',
          intro: '**Bổ dọc** cây nấm rồi tìm các bộ phận. Sau đó làm tiêu bản **nấm mốc** và soi kính hiển vi!',
          tasks: [{ k: 'cut', t: '**Bổ dọc** cây nấm' }, { k: 'parts', t: 'Tìm đúng **4 bộ phận** của nấm' }, { k: 'mold', t: 'Soi thấy **sợi nấm mốc** ở 40x' }],
          questions: [
            { id: 'q33_lab1', q: 'Bào tử của nấm đảm được tạo ra ở:', options: ['Phiến nấm dưới mũ nấm', 'Bao gốc', 'Cuống nấm', 'Sợi nấm trong đất'], answer: 0 },
            {
              id: 'q33_lab2',
              q: 'Dưới kính hiển vi, nấm mốc gồm:',
              options: ['Nhiều sợi nấm, đầu có túi bào tử', 'Các tế bào hình chiếc giày', 'Vi khuẩn hình que', 'Hạt tinh bột'],
              answer: 0
            }
          ],
          outro: 'Vẽ lại cây nấm và chú thích đủ các bộ phận nhé!'
        }
      ]
    },
    {
      key: 'v2_mold',
      name: 'Nấm mốc quanh ta',
      sub: 'Mắt thường và kính lúp',
      icon: '🍞',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Quan sát nấm mốc',
          slides: [
            {
              art: 'moldSamples',
              cap: 'Hình 33.1: Nấm mốc mọc trên một số mẫu vật',
              title: '🔍 Đám mốc',
              text: 'Dùng **mắt thường** và **kính lúp**: mốc trên bánh mì có màu **đen, xanh xám**; mốc trên quả cam màu **xanh lục**, như lớp bột. Nhìn kĩ thấy đám mốc là **nhiều sợi** mảnh đan vào nhau.',
              ask: { id: 'q33_see', q: 'Đám mốc trên bánh mì thực chất gồm:', options: ['Rất nhiều sợi nấm', 'Bụi đất', 'Đường bị cháy', 'Lông của bánh'], answer: 0 }
            }
          ]
        },
        {
          type: 'order',
          id: 'q33_order',
          title: 'Làm tiêu bản nấm mốc',
          intro: 'Kéo để sắp xếp các bước quan sát sợi nấm mốc.',
          items: ['🥢 Dùng panh gắp một đám mốc nhỏ lên lam kính', '💧 Nhỏ 1 – 2 giọt nước cất lên đám mốc', '📍 Dùng kim tách nhẹ đám mốc thành mảnh nhỏ', '🔲 Đậy lamen, thấm nước thừa', '🔬 Soi ở vật kính 10x rồi 40x'],
          outro: 'Đúng rồi! Tách nhỏ đám mốc giúp thấy rõ **từng sợi nấm**.'
        }
      ]
    },
    {
      key: 'v2_types',
      name: 'Các loại nấm',
      sub: 'Gọi tên bộ phận',
      icon: '🍄',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Cấu tạo một nấm đảm',
          slides: [
            {
              art: 'mushroomAnatomy',
              cap: 'Hình 33.4: Cấu tạo một nấm đảm',
              title: '🍄 Các bộ phận',
              text: 'Một cây nấm đảm gồm: **mũ nấm** (có thể có **vảy**), **phiến nấm** dưới mũ, **cổ nấm** (vòng), **cuống nấm**, **bao gốc**, và **sợi nấm** trong đất. "Cây nấm" ta thấy chỉ là **cơ quan sinh sản**; cơ thể thật của nấm là **hệ sợi** trong đất.',
              ask: { id: 'q33_part', q: 'Bộ phận bao lấy chân cuống nấm là:', options: ['Bao gốc', 'Mũ nấm', 'Phiến nấm', 'Vảy nấm'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Bộ phận nào?',
          intro: 'Chạm từng mô tả rồi chọn tên bộ phận.',
          materials: ['Mũ nấm', 'Phiến nấm', 'Cuống nấm', 'Sợi nấm'],
          items: [
            { name: 'Ở trên cùng, che mưa nắng', icon: '☂️', answer: 'Mũ nấm' },
            { name: 'Lá mỏng xếp toả tròn dưới mũ', icon: '🪭', answer: 'Phiến nấm' },
            { name: 'Nâng mũ nấm lên cao', icon: '🦯', answer: 'Cuống nấm' },
            { name: 'Len lỏi trong đất hút chất dinh dưỡng', icon: '🕸️', answer: 'Sợi nấm' }
          ],
          outro: 'Em đã thuộc cấu tạo cây nấm rồi!'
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
            { id: 'q33_c1', q: 'Để quan sát đám mốc bằng mắt, có thể dùng thêm:', options: ['Kính lúp', 'Ống nhòm', 'Kính râm', 'Nhiệt kế'], answer: 0 },
            { id: 'q33_c2', q: 'Gắp đám mốc lên lam kính bằng:', options: ['Panh', 'Tay không', 'Thìa ăn', 'Ống hút'], answer: 0 },
            { id: 'q33_c3', q: 'Tách nhẹ đám mốc bằng:', options: ['Kim mũi mác', 'Búa', 'Kéo lớn', 'Thước kẻ'], answer: 0 },
            { id: 'q33_c4', q: 'Phiến nấm nằm ở:', options: ['Mặt dưới mũ nấm', 'Trong đất', 'Chân cuống', 'Trên đỉnh mũ'], answer: 0 },
            { id: 'q33_c5', q: 'Cơ thể thật sự của nấm là:', options: ['Hệ sợi nấm', 'Mũ nấm', 'Bao gốc', 'Vảy nấm'], answer: 0 },
            { id: 'q33_c6', q: 'Vòng màng quanh cuống nấm gọi là:', options: ['Cổ nấm', 'Bao gốc', 'Phiến nấm', 'Sợi nấm'], answer: 0 },
            { id: 'q33_c7', q: 'Đầu sợi nấm mốc có:', options: ['Túi bào tử hình cầu', 'Lục lạp', 'Roi dài', 'Lông bơi'], answer: 0 },
            { id: 'q33_c8', q: 'Mốc trên quả cam thường có màu:', options: ['Xanh lục như lớp bột', 'Đỏ tươi', 'Trong suốt', 'Vàng óng'], answer: 0 },
            { id: 'q33_c9', q: 'Bổ dọc nấm để:', options: ['Thấy rõ các bộ phận bên trong', 'Nấu ăn ngay', 'Làm nấm mọc nhanh', 'Giết vi khuẩn'], answer: 0 },
            { id: 'q33_c10', q: 'Mộc nhĩ là:', options: ['Một loại nấm', 'Một loại tảo', 'Một loại rêu', 'Một loại virus'], answer: 0 },
            { id: 'q33_c11', q: 'Sau khi làm thí nghiệm với nấm mốc cần:', options: ['Rửa tay sạch', 'Ăn bánh mì mốc', 'Để mẫu lên bàn ăn', 'Không cần làm gì'], answer: 0 },
            { id: 'q33_c12', q: 'Soi sợi nấm mốc ở vật kính nào trước?', options: ['10x', '40x', '100x', 'Không cần vật kính'], answer: 0 }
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
          pairs: [['Mũ nấm', 'Có vảy'], ['Phiến nấm', 'Tạo bào tử'], ['Cổ nấm', 'Vòng quanh cuống'], ['Bao gốc', 'Chân cuống'], ['Sợi nấm', 'Trong đất'], ['Panh', 'Gắp mốc']]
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
          title: 'Vẽ nấm và chú thích',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'anat',
              name: '🍄 Nấm đảm có chú thích',
              hint: 'Tô mũ nâu, phiến nấm vàng nhạt, cuống trắng, bao gốc xám, sợi nấm trắng trong đất.',
              shapes: [
                { p: 'M240 330 Q500 60 760 330 Z' },
                { b: [470, 330, 60, 230] },
                { e: [500, 400, 70, 16] },
                { e: [500, 570, 80, 26] },
                { l: [500, 600, 400, 680] },
                { l: [500, 600, 600, 680] }
              ]
            },
            {
              id: 'mold',
              name: '🔬 Sợi nấm mốc',
              hint: 'Vẽ các sợi nấm mảnh, đầu mỗi sợi là một túi bào tử tròn màu đen.',
              shapes: [{ l: [300, 620, 320, 260] }, { c: [320, 240, 30] }, { l: [500, 620, 520, 220] }, { c: [520, 200, 30] }, { l: [700, 620, 680, 280] }, { c: [680, 260, 30] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q33_c1_draw', q: 'Để quan sát đám mốc bằng mắt, có thể dùng thêm:', options: ['Kính lúp', 'Ống nhòm', 'Kính râm', 'Nhiệt kế'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 33',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c33_0', f: 'Các bộ phận của nấm đảm?', b: 'Mũ nấm (có vảy), phiến nấm, cổ nấm (vòng), cuống nấm, bao gốc, sợi nấm' },
            { id: 'c33_1', f: 'Các bước soi nấm mốc?', b: 'Panh gắp mốc lên lam kính; nhỏ nước cất; kim tách nhỏ; đậy lamen, thấm nước; soi 10x rồi 40x' },
            { id: 'c33_2', f: 'Nấm mốc dưới kính hiển vi?', b: 'Nhiều sợi nấm mảnh, đầu sợi có túi bào tử chứa bào tử' },
            { id: 'c33_3', f: 'An toàn khi làm thí nghiệm với nấm?', b: 'Đeo khẩu trang, găng tay; rửa tay trước và sau khi làm' }
          ]
        }
      ]
    }
  ]
};
