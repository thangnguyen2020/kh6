/* BÀI 5. ĐO CHIỀU DÀI – SGK KHTN 6 (Kết nối tri thức), trang 17–19
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai05 = {
  id: 'bai05',
  num: 5,
  title: 'Đo chiều dài',
  chapter: 'Chương I',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 17–19',
  goals: ['Lấy được ví dụ chứng tỏ giác quan có thể cảm nhận sai.', 'Nêu được cách đo, đơn vị đo và dụng cụ thường dùng để đo chiều dài.', 'Chỉ ra một số thao tác sai khi đo và cách khắc phục.', 'Đo được chiều dài bằng thước; hiểu tầm quan trọng của việc ước lượng trước khi đo.'],
  badge: { id: 'b5', icon: '📏', name: 'Thợ đo tài ba', desc: 'Hoàn thành [[5]] chặng chính của Bài 5' },
  stages: [
    {
      key: 'v2_eye',
      name: 'Mắt có đánh lừa ta?',
      sub: 'Đơn vị đo độ dài',
      icon: '👀',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Giác quan và đơn vị độ dài',
          slides: [
            {
              art: 'illusion',
              cap: 'Đoạn AB hay CD dài hơn?',
              title: '👀 Đoán xem!',
              text: 'Chào {name}! Nhìn hình này, em thấy đoạn **AB** hay **CD** dài hơn? Thật ra hai đoạn **dài bằng nhau**! Giác quan có thể **cảm nhận sai**, nên muốn biết chính xác ta phải **đo**.',
              ask: { id: 'q5_ill', q: 'Muốn biết chính xác đoạn nào dài hơn, ta phải:', options: ['Dùng thước đo', 'Nhìn thật kĩ', 'Đoán', 'Hỏi bạn'], answer: 0 }
            },
            {
              art: 'lengthUnits',
              cap: 'Các đơn vị đo độ dài',
              title: '📐 Đơn vị độ dài',
              text: 'Đơn vị đo độ dài trong hệ đơn vị đo lường hợp pháp của nước ta là **mét**, kí hiệu **m**.',
              points: ['1 km = **1 000 m**', '1 dm = 0,1 m (1 m = **10 dm**)', '1 cm = 0,01 m (1 m = **100 cm**)', '1 mm = 0,001 m (1 m = **1 000 mm**)'],
              ask: { id: 'q5_unit', q: '1 m bằng bao nhiêu cm?', options: ['100 cm', '10 cm', '1 000 cm', '1 cm'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Chọn đơn vị phù hợp',
          intro: 'Chạm vào từng vật cần đo, rồi chọn **đơn vị** phù hợp nhất.',
          materials: ['mm', 'cm', 'm', 'km'],
          items: [
            { name: 'Độ dày cuốn sách', icon: '📕', answer: 'mm' },
            { name: 'Chu vi quả cam', icon: '🍊', answer: 'cm' },
            { name: 'Chiều dài phòng học', icon: '🏫', answer: 'm' },
            { name: 'Khoảng cách Hà Nội đến Huế', icon: '🗺️', answer: 'km' }
          ],
          outro: 'Vật nhỏ đo bằng **mm, cm**; quãng đường dài đo bằng **km**.'
        }
      ]
    },
    {
      key: 'v2_tools',
      name: 'Dụng cụ đo',
      sub: 'GHĐ và ĐCNN',
      icon: '📏',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Dụng cụ đo chiều dài',
          slides: [
            {
              art: 'rulerTypes',
              cap: 'Hình 5.1: Một số loại thước thông dụng',
              title: '📏 Các loại thước',
              text: 'Tuỳ mục đích, ta dùng **thước thẳng**, **thước dây**, **thước cuộn**, **thước kẹp**...',
              ask: { id: 'q5_tape', q: 'Đo vòng eo của em, nên dùng thước nào?', options: ['Thước dây', 'Thước kẹp', 'Thước thẳng ngắn', 'Thước cuộn sắt dài 50 m'], answer: 0 }
            },
            {
              art: 'rulerRead',
              cap: 'Thước thẳng chia đến milimét',
              title: '🔎 GHĐ và ĐCNN',
              text: '**Giới hạn đo (GHĐ)** của thước là **độ dài lớn nhất** ghi trên thước. **Độ chia nhỏ nhất (ĐCNN)** là độ dài **giữa hai vạch chia liên tiếp**. Nên chọn thước có GHĐ **lớn hơn** vật một chút để đo một lần.',
              ask: {
                id: 'q5_ghd',
                q: 'Thước có số lớn nhất là 15 cm, mỗi khoảng nhỏ là 1 mm. GHĐ và ĐCNN là:',
                options: ['GHĐ 15 cm, ĐCNN 1 mm', 'GHĐ 1 mm, ĐCNN 15 cm', 'GHĐ 30 cm, ĐCNN 1 cm', 'GHĐ 15 mm, ĐCNN 1 cm'],
                answer: 0
              }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_measure',
      name: 'Năm bước đo',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Cách đo chiều dài',
          slides: [
            {
              art: 'rulerRead',
              cap: 'Đo đúng cách',
              title: '📋 Năm bước đo chiều dài',
              text: 'Để đo chính xác:',
              points: ['**Bước 1**: ước lượng chiều dài để chọn thước.', '**Bước 2**: đặt thước dọc theo vật, **vạch số 0** ngang một đầu của vật.', '**Bước 3**: mắt nhìn **vuông góc** với cạnh thước ở đầu kia.', '**Bước 4**: đọc theo vạch chia **gần nhất** với đầu kia của vật.', '**Bước 5**: ghi kết quả theo ĐCNN của thước.']
            },
            {
              art: 'rulerRead',
              opt: { k: 1 },
              cap: 'Hình 5.3: Tìm lỗi sai',
              title: '❌ Lỗi sai thường gặp',
              text: 'Đặt vật **không trùng vạch 0** thì đọc sai kết quả.',
              ask: { id: 'q5_err1', q: 'Lỗi sai trong hình là gì?', options: ['Đầu bút không đặt ở vạch số 0', 'Mắt nhìn vuông góc', 'Thước quá dài', 'Không có lỗi'], answer: 0 }
            },
            {
              art: 'rulerRead',
              opt: { k: 2 },
              cap: 'Mắt nhìn lệch',
              title: '❌ Nhìn lệch',
              text: 'Mắt nhìn **lệch** sẽ đọc sai. Phải đặt mắt **vuông góc** với cạnh thước.',
              ask: {
                id: 'q5_err2',
                q: 'Cách khắc phục lỗi trong hình?',
                options: ['Đặt mắt vuông góc với cạnh thước ở đầu vật', 'Nhìn từ xa hơn', 'Nhắm một mắt', 'Đổi sang thước dây'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'ruler',
          title: 'Phòng thí nghiệm: tự tay đo',
          intro: 'Kéo vật cho **một đầu trùng vạch 0**, chọn **cách nhìn**, rồi **đọc kết quả**.',
          objects: [{ name: 'chiếc bút chì', len: 8.6, kind: 'pencil' }, { name: 'cục tẩy', len: 3.4, kind: 'eraser' }],
          tasks: [
            { k: 'zero0', t: 'Đặt bút chì trùng vạch 0' },
            { k: 'eye0', t: 'Nhìn vuông góc' },
            { k: 'read0', t: 'Đọc chiều dài bút chì' },
            { k: 'zero1', t: 'Đặt cục tẩy trùng vạch 0' },
            { k: 'eye1', t: 'Nhìn vuông góc' },
            { k: 'read1', t: 'Đọc chiều dài cục tẩy' }
          ],
          outro: 'Em đo rất chính xác! Nhớ ghi kết quả kèm **đơn vị** nhé.'
        }
      ]
    },
    {
      key: 'v2_volume',
      name: 'Đo thể tích',
      sub: 'Bình chia độ, bình tràn',
      icon: '🧪',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Vận dụng cách đo vào đo thể tích',
          slides: [
            {
              art: 'lengthUnits',
              cap: 'Đơn vị thể tích',
              title: '🧊 Đơn vị đo thể tích',
              text: 'Đơn vị đo thể tích thường dùng là **mét khối (m³)** và **lít (L)**: **1 m³ = 1 000 L**, **1 mL = 1 cm³**.',
              ask: { id: 'q5_ml', q: '1 mL bằng:', options: ['1 cm³', '1 m³', '1 L', '10 cm³'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'cylinder',
          title: 'Phòng thí nghiệm: đo thể tích vật rắn (Hình 5.4)',
          intro: 'Đo thể tích **hòn đá nhỏ** bằng bình chia độ và **vật to** bằng bình tràn.',
          tasks: [{ k: 'stone', t: 'Thả hòn đá vào bình chia độ' }, { k: 'big', t: 'Dùng bình tràn cho vật to' }],
          questions: [{ id: 'q5_vstone', q: 'Nước dâng từ 50 mL lên 62 mL. Thể tích hòn đá là:', options: ['12 cm³', '62 cm³', '50 cm³', '112 cm³'], answer: 0 }]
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
            { id: 'q5_c1', q: 'Đơn vị đo độ dài hợp pháp của nước ta là:', options: ['Mét (m)', 'Kilôgam (kg)', 'Giây (s)', 'Lít (L)'], answer: 0 },
            { id: 'q5_c2', q: '1 km bằng:', options: ['1 000 m', '100 m', '10 m', '10 000 m'], answer: 0 },
            { id: 'q5_c3', q: 'GHĐ của thước là:', options: ['Độ dài lớn nhất ghi trên thước', 'Độ dài giữa hai vạch liên tiếp', 'Chiều rộng của thước', 'Độ dày của thước'], answer: 0 },
            { id: 'q5_c4', q: 'ĐCNN của thước là:', options: ['Độ dài giữa hai vạch chia liên tiếp', 'Số lớn nhất trên thước', 'Độ dài của vật', 'Đơn vị mét'], answer: 0 },
            {
              id: 'q5_c5',
              q: 'Khi đo, đặt thước sao cho:',
              options: ['Vạch số 0 ngang với một đầu của vật', 'Vạch số 5 ngang đầu vật', 'Thước nằm chéo', 'Đầu thước cách xa vật'],
              answer: 0
            },
            { id: 'q5_c6', q: 'Khi đọc kết quả, mắt nhìn:', options: ['Vuông góc với cạnh thước', 'Lệch sang trái', 'Lệch sang phải', 'Từ dưới lên'], answer: 0 },
            { id: 'q5_c7', q: 'Vì sao nên ước lượng trước khi đo?', options: ['Để chọn thước phù hợp', 'Để khỏi phải đo', 'Để đo lâu hơn', 'Không cần thiết'], answer: 0 },
            { id: 'q5_c8', q: 'Đo chiều dài lớp học, nên dùng:', options: ['Thước cuộn', 'Thước kẹp', 'Thước 20 cm', 'Kính lúp'], answer: 0 },
            { id: 'q5_c9', q: '1 m³ bằng bao nhiêu lít?', options: ['1 000 L', '100 L', '10 L', '1 L'], answer: 0 },
            { id: 'q5_c10', q: 'Vật to không bỏ lọt bình chia độ thì đo thể tích bằng:', options: ['Bình tràn', 'Thước dây', 'Cân', 'Nhiệt kế'], answer: 0 },
            { id: 'q5_c11', q: 'Muốn đo đến milimét, chọn thước có ĐCNN:', options: ['1 mm', '1 cm', '1 dm', '1 m'], answer: 0 },
            { id: 'q5_c12', q: 'Hai đoạn AB và CD trong hình ảo giác thực ra:', options: ['Dài bằng nhau', 'AB dài hơn rất nhiều', 'CD dài gấp đôi', 'Không đo được'], answer: 0 }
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
            ['1 km', '1 000 m'],
            ['1 m', '100 cm'],
            ['1 cm', '10 mm'],
            ['GHĐ', 'Độ dài lớn nhất trên thước'],
            ['ĐCNN', 'Khoảng giữa hai vạch liên tiếp'],
            ['1 mL', '1 cm³']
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
          title: 'Vẽ cây thước',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'ruler',
              name: '📏 Cây thước',
              hint: 'Tô màu cây thước và chiếc bút chì, viết số lên các vạch.',
              shapes: [
                { b: [80, 340, 800, 120] },
                { l: [120, 340, 120, 400] },
                { l: [270, 340, 270, 400] },
                { l: [420, 340, 420, 400] },
                { l: [570, 340, 570, 400] },
                { l: [720, 340, 720, 400] },
                { b: [120, 220, 520, 60] },
                { p: 'M640 220 L720 250 L640 280 Z' }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q5_c1_draw', q: 'Đơn vị đo độ dài hợp pháp của nước ta là:', options: ['Mét (m)', 'Kilôgam (kg)', 'Giây (s)', 'Lít (L)'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 5',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c5_0', f: 'Đơn vị đo độ dài?', b: 'Mét (m); 1 m = 10 dm = 100 cm = 1 000 mm; 1 km = 1 000 m' },
            { id: 'c5_1', f: 'GHĐ và ĐCNN?', b: 'GHĐ: độ dài lớn nhất ghi trên thước. ĐCNN: độ dài giữa hai vạch chia liên tiếp' },
            { id: 'c5_2', f: '5 bước đo chiều dài?', b: 'Ước lượng, chọn thước; đặt vạch 0 ngang đầu vật; mắt nhìn vuông góc; đọc vạch gần nhất; ghi theo ĐCNN' },
            { id: 'c5_3', f: 'Đo thể tích vật rắn?', b: 'Thả vào bình chia độ: thể tích vật = mực nước sau trừ mực nước trước; vật to dùng bình tràn' }
          ]
        }
      ]
    }
  ]
};
