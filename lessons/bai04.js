/* BÀI 4. SỬ DỤNG KÍNH HIỂN VI QUANG HỌC – SGK KHTN 6 (Kết nối tri thức), trang 15–16
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai04 = {
  id: 'bai04',
  num: 4,
  title: 'Sử dụng kính hiển vi quang học',
  chapter: 'Chương I',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 15–16',
  goals: ['Biết cách sử dụng kính hiển vi quang học.', 'Biết các bộ phận chính của kính hiển vi và cách bảo quản kính.'],
  badge: { id: 'b4', icon: '🔬', name: 'Bậc thầy kính hiển vi', desc: 'Hoàn thành [[5]] chặng chính của Bài 4' },
  stages: [
    {
      key: 'v2_what',
      name: 'Kính hiển vi là gì?',
      sub: 'Phóng to 40 đến 3000 lần',
      icon: '🔬',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Tìm hiểu về kính hiển vi quang học',
          slides: [
            {
              art: 'cellsView',
              cap: 'Tế bào biểu bì hành dưới kính hiển vi',
              title: '🔬 Quan sát tế bào bằng gì?',
              text: 'Chào {name}! Gân lá thì nhìn được bằng kính lúp. Nhưng muốn thấy **tế bào** của chiếc lá thì phải dùng **kính hiển vi quang học**. Kính hiển vi phóng to ảnh khoảng **từ 40 đến 3000 lần**.',
              ask: { id: 'q4_zoom', q: 'Kính hiển vi quang học phóng to ảnh khoảng:', options: ['Từ 40 đến 3000 lần', 'Từ 3 đến 20 lần', 'Đúng 2 lần', 'Không phóng to'], answer: 0 }
            },
            {
              art: 'microscopeParts',
              cap: 'Hình 4.1: Các bộ phận cơ bản của kính hiển vi',
              title: '🧩 Các bộ phận chính',
              text: 'Kính hiển vi gồm:',
              points: ['**Ống kính**: **thị kính** (để mắt vào quan sát, ghi 5x, 10x...), **đĩa quay** gắn các **vật kính** (sát với vật, ghi 10x, 40x...).', '**Ốc điều chỉnh**: **ốc to** và **ốc nhỏ**.', '**Bàn kính**: nơi đặt tiêu bản, có kẹp giữ.', '**Đèn chiếu sáng**, **thân kính** và **chân kính** làm giá đỡ.'],
              ask: { id: 'q4_eye', q: 'Bộ phận để **mắt nhìn vào** quan sát là:', options: ['Thị kính', 'Vật kính', 'Bàn kính', 'Chân kính'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Kính lúp hay kính hiển vi?',
          intro: 'Mẫu vật nào cần kính hiển vi mới thấy?',
          bins: [{ id: 'l', icon: '🔍', name: 'Kính lúp là đủ' }, { id: 'h', icon: '🔬', name: 'Cần kính hiển vi' }],
          items: [
            { icon: '🐜', name: 'Con kiến, con ong', bin: 'l' },
            { icon: '🍊', name: 'Tép cam, tép bưởi', bin: 'l' },
            { icon: '🪱', name: 'Con giun, sán dây', bin: 'l' },
            { icon: '🧫', name: 'Tế bào lá cây', bin: 'h' },
            { icon: '🦠', name: 'Vi khuẩn', bin: 'h' },
            { icon: '🩸', name: 'Tế bào máu', bin: 'h' }
          ],
          outro: 'Tế bào và vi khuẩn **quá nhỏ**, kính lúp không phóng to đủ, phải dùng **kính hiển vi**.'
        }
      ]
    },
    {
      key: 'v2_use',
      name: 'Năm bước sử dụng',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 7,
      steps: [
        {
          type: 'slides',
          title: 'Cách sử dụng kính hiển vi',
          slides: [
            {
              art: 'microscopeParts',
              cap: 'Làm theo đúng thứ tự',
              title: '📋 Năm bước',
              text: 'Sử dụng kính hiển vi theo **5 bước**:',
              points: ['**Bước 1**: chọn vật kính thích hợp (10x, 40x hoặc 100x).', '**Bước 2**: điều chỉnh ánh sáng.', '**Bước 3**: đặt tiêu bản lên bàn kính, kẹp lại. Vặn **ốc to** hạ vật kính **gần sát** tiêu bản (không để chạm).', '**Bước 4**: mắt nhìn vào thị kính, vặn **ốc to ngược lại** nâng vật kính lên từ từ đến khi **thấy mẫu vật**.', '**Bước 5**: vặn **ốc nhỏ** thật chậm đến khi **rõ nét**.'],
              ask: { id: 'q4_fine', q: 'Ốc nào dùng để chỉnh cho ảnh **rõ nét** ở bước cuối?', options: ['Ốc nhỏ', 'Ốc to', 'Đĩa quay', 'Kẹp tiêu bản'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'microscope',
          title: 'Phòng thí nghiệm: quan sát tế bào biểu bì hành',
          intro: 'Làm đúng **5 bước** để nhìn thấy tế bào. Bắt đầu bằng việc chọn **vật kính 10x** nhé!',
          tasks: [
            { k: 'obj', t: 'Chọn vật kính **10x**' },
            { k: 'light', t: 'Bật đèn chiếu sáng' },
            { k: 'slide', t: 'Đặt tiêu bản, kẹp lại' },
            { k: 'down', t: 'Hạ vật kính **gần sát** tiêu bản' },
            { k: 'see', t: 'Nâng từ từ đến khi **thấy mẫu**' },
            { k: 'sharp', t: 'Vặn ốc nhỏ cho **rõ nét**' },
            { k: 'parts', t: 'Trò chơi: chạm đúng 6 bộ phận' }
          ],
          questions: [
            {
              id: 'q4_shape',
              q: 'Tế bào biểu bì hành em thấy có hình dạng thế nào?',
              options: ['Nhiều cạnh, xếp sát nhau', 'Tròn, rời rạc', 'Hình sợi dài', 'Không có hình dạng'],
              answer: 0
            }
          ],
          outro: 'Tuyệt vời! Em đã sử dụng kính hiển vi đúng cách như một nhà khoa học.'
        }
      ]
    },
    {
      key: 'v2_order',
      name: 'Ghi nhớ thứ tự',
      sub: 'Sắp xếp các bước',
      icon: '🔢',
      minutes: 3,
      steps: [
        {
          type: 'order',
          id: 'q4_order',
          title: 'Xếp đúng thứ tự các bước',
          intro: 'Kéo để sắp xếp các bước dùng kính hiển vi.',
          items: ['🔭 Chọn vật kính thích hợp', '💡 Điều chỉnh ánh sáng', '🧫 Đặt tiêu bản, hạ vật kính gần sát tiêu bản', '👁️ Nhìn vào thị kính, nâng vật kính đến khi thấy mẫu', '🔧 Vặn ốc nhỏ đến khi rõ nét'],
          outro: 'Đúng rồi! Nhớ **không để vật kính chạm tiêu bản** nhé.'
        }
      ]
    },
    {
      key: 'v2_keep',
      name: 'Bảo quản kính',
      sub: 'Cầm, đặt, lau đúng cách',
      icon: '🧤',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Bảo quản kính hiển vi',
          slides: [
            {
              art: 'microscopeParts',
              cap: 'Một tay cầm thân kính, một tay đỡ chân đế',
              title: '🧤 Giữ gìn kính hiển vi',
              text: 'Kính hiển vi là dụng cụ **đắt tiền, dễ hỏng**:',
              points: ['Khi di chuyển: **một tay cầm thân kính**, **tay kia đỡ chân đế**.', 'Đặt kính trên **bề mặt phẳng**.', '**Không** để tay **ướt** hay **bẩn** lên kính.', 'Lau thị kính, vật kính bằng **giấy chuyên dụng** trước và sau khi dùng.'],
              ask: {
                id: 'q4_carry',
                q: 'Khi di chuyển kính hiển vi, em cầm thế nào?',
                options: ['Một tay cầm thân kính, tay kia đỡ chân đế', 'Cầm một tay ở thị kính', 'Ôm vào bụng chạy nhanh', 'Kéo lê trên bàn'],
                answer: 0
              }
            },
            {
              art: 'cellsView',
              cap: 'Em có biết?',
              title: '📷 Ca-mê-ra hiển vi',
              text: 'Có loại **ca-mê-ra** phóng to từ 40 đến 1000 lần, vừa quan sát vừa **chụp ảnh** và lưu vào máy tính.'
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
            { id: 'q4_c1', q: 'Kính hiển vi quang học phóng to ảnh khoảng:', options: ['40 đến 3000 lần', '3 đến 20 lần', '2 lần', '10 lần'], answer: 0 },
            { id: 'q4_c2', q: 'Thị kính là:', options: ['Kính để mắt vào quan sát', 'Kính sát với vật', 'Nơi đặt tiêu bản', 'Giá đỡ'], answer: 0 },
            { id: 'q4_c3', q: 'Vật kính là:', options: ['Kính sát với vật cần quan sát', 'Kính để mắt nhìn vào', 'Đèn chiếu sáng', 'Ốc điều chỉnh'], answer: 0 },
            { id: 'q4_c4', q: 'Tiêu bản được đặt ở:', options: ['Bàn kính', 'Thị kính', 'Chân kính', 'Đĩa quay'], answer: 0 },
            { id: 'q4_c5', q: 'Ốc nhỏ dùng để:', options: ['Chỉnh cho ảnh rõ nét', 'Bật đèn', 'Kẹp tiêu bản', 'Đổi thị kính'], answer: 0 },
            { id: 'q4_c6', q: 'Bước đầu tiên khi dùng kính hiển vi:', options: ['Chọn vật kính thích hợp', 'Vặn ốc nhỏ', 'Lau tiêu bản bằng tay', 'Nhìn vào thị kính'], answer: 0 },
            { id: 'q4_c7', q: 'Khi hạ vật kính xuống, cần chú ý:', options: ['Không để vật kính chạm tiêu bản', 'Ấn mạnh cho chạm', 'Nhắm mắt lại', 'Tắt đèn'], answer: 0 },
            { id: 'q4_c8', q: 'Mẫu vật nào **phải** dùng kính hiển vi?', options: ['Tế bào thực vật', 'Con kiến', 'Tép bưởi', 'Con giun'], answer: 0 },
            { id: 'q4_c9', q: 'Khi di chuyển kính hiển vi, cần:', options: ['Một tay cầm thân kính, tay kia đỡ chân đế', 'Cầm ở thị kính', 'Lắc nhẹ', 'Ném cho bạn'], answer: 0 },
            { id: 'q4_c10', q: 'Lau thị kính, vật kính bằng:', options: ['Giấy chuyên dụng', 'Áo đang mặc', 'Giấy nhám', 'Tay ướt'], answer: 0 },
            { id: 'q4_c11', q: 'Đĩa quay của kính hiển vi gắn:', options: ['Các vật kính', 'Đèn chiếu sáng', 'Chân kính', 'Kẹp giữ'], answer: 0 },
            { id: 'q4_c12', q: 'Nên đặt kính hiển vi ở đâu?', options: ['Trên bề mặt phẳng', 'Mép bàn nghiêng', 'Dưới sàn ướt', 'Trên ghế lung lay'], answer: 0 }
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
            ['Thị kính', 'Mắt nhìn vào'],
            ['Vật kính', 'Sát với vật'],
            ['Bàn kính', 'Đặt tiêu bản'],
            ['Ốc to', 'Nâng, hạ vật kính'],
            ['Ốc nhỏ', 'Chỉnh rõ nét'],
            ['Chân kính', 'Giá đỡ']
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
          title: 'Vẽ kính hiển vi',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'ms',
              name: '🔬 Kính hiển vi',
              hint: 'Tô màu từng bộ phận: thị kính, vật kính, bàn kính, ốc to, chân kính.',
              shapes: [
                { b: [380, 60, 90, 80, 'Thị kính'] },
                { b: [390, 140, 70, 170] },
                { b: [380, 310, 90, 60] },
                { b: [250, 400, 300, 30] },
                { c: [640, 330, 40, 'Ốc to'] },
                { c: [640, 450, 25] },
                { p: 'M560 250 Q700 380 560 600 L520 600 Q640 380 520 250 Z' },
                { b: [220, 600, 420, 60, 'Chân kính'] }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q4_c1_draw', q: 'Kính hiển vi quang học phóng to ảnh khoảng:', options: ['40 đến 3000 lần', '3 đến 20 lần', '2 lần', '10 lần'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 4',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c4_0', f: 'Kính hiển vi phóng to bao nhiêu lần?', b: 'Khoảng 40 đến 3000 lần' },
            { id: 'c4_1', f: 'Các bộ phận chính?', b: 'Ống kính (thị kính, đĩa quay, vật kính), ốc to, ốc nhỏ, bàn kính, đèn, thân kính, chân kính' },
            { id: 'c4_2', f: '5 bước dùng kính hiển vi?', b: 'Chọn vật kính, chỉnh ánh sáng, đặt tiêu bản và hạ vật kính gần sát, nâng lên đến khi thấy mẫu, vặn ốc nhỏ cho rõ nét' },
            { id: 'c4_3', f: 'Di chuyển kính đúng cách?', b: 'Một tay cầm thân kính, tay kia đỡ chân đế' }
          ]
        }
      ]
    }
  ]
};
