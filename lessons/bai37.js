/* BÀI 37. THỰC HÀNH: QUAN SÁT VÀ NHẬN BIẾT MỘT SỐ NHÓM ĐỘNG VẬT NGOÀI THIÊN NHIÊN – SGK KHTN 6 (Kết nối tri thức), trang 133–134
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai37 = {
  id: 'bai37',
  num: 37,
  title: 'Thực hành: Quan sát và nhận biết một số nhóm động vật ngoài thiên nhiên',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 133–134',
  goals: ['Quan sát và kể tên một số động vật ngoài thiên nhiên.', 'Nhận biết màu sắc, hình dạng, cách di chuyển của động vật.'],
  badge: { id: 'b37', icon: '🔭', name: 'Nhà thám hiểm nhí', desc: 'Hoàn thành [[5]] chặng chính của Bài 37' },
  stages: [
    {
      key: 'v2_ready',
      name: 'Chuẩn bị',
      sub: 'Địa điểm và dụng cụ',
      icon: '🎒',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Chuẩn bị đi quan sát',
          slides: [
            {
              art: 'fieldKit',
              cap: 'Dụng cụ quan sát',
              title: '🎒 Chuẩn bị',
              text: 'Chào {name}! **Địa điểm**: gần trường, nhiều môi trường sống (vườn cây, ven hồ, công viên, vườn thú), **an toàn**. **Dụng cụ**: **ống nhòm**, **kính lúp**, **máy ảnh**, vở bút ghi chép, tài liệu nhận diện động vật. Luôn **nghe lời thầy cô** và đi theo nhóm.',
              ask: { id: 'q37_far', q: 'Để quan sát con chim ở xa, dùng:', options: ['Ống nhòm', 'Kính lúp', 'Thước kẻ', 'Nhiệt kế'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Đi tìm con vật',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🔍',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'hideSeek',
          title: 'Thực địa ảo: vườn cây và ven hồ',
          intro: 'Nhiều con vật đang **ẩn nấp**! Chọn **dụng cụ** phù hợp (mắt thường, kính lúp, ống nhòm) rồi chạm để tìm chúng.',
          tasks: [{ k: 'garden', t: 'Tìm đủ 5 con vật ở **vườn cây**' }, { k: 'lake', t: 'Tìm đủ 5 con vật ở **ven hồ**' }],
          questions: [
            { id: 'q37_lab1', q: 'Màu xanh của châu chấu giúp nó:', options: ['Lẩn trốn kẻ thù giữa lá cây', 'Bay nhanh hơn', 'Thở dễ hơn', 'Kêu to hơn'], answer: 0 },
            { id: 'q37_lab2', q: 'Để quan sát con ốc nhỏ trên cành, dùng:', options: ['Kính lúp', 'Ống nhòm', 'Máy đo nhiệt', 'Không cần nhìn'], answer: 0 }
          ],
          outro: 'Ghi lại **tên, nơi sống, cách di chuyển** của các con vật em tìm thấy vào sổ nhé!'
        }
      ]
    },
    {
      key: 'v2_camo',
      name: 'Nguỵ trang',
      sub: 'Tài lẩn trốn',
      icon: '🦎',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Màu sắc, hình dạng nguỵ trang',
          slides: [
            {
              art: 'camoArt',
              cap: 'Hình 37.2: Màu sắc, hình dạng nguỵ trang của một số động vật',
              title: '🦎 Trốn tài thật!',
              text: 'Nhiều động vật có **màu sắc trùng với môi trường** (sâu xanh, châu chấu xanh giữa lá) hoặc **hình dạng giống vật khác** (bọ que giống cành cây). Nhờ vậy chúng **lẩn tránh kẻ thù** và **rình bắt mồi** dễ hơn.',
              ask: { id: 'q37_stick', q: 'Bọ que nguỵ trang bằng cách:', options: ['Có hình dạng giống cành cây', 'Kêu thật to', 'Có màu đỏ chói', 'Bay thật cao'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Con vật di chuyển bằng gì?',
          intro: 'Chạm từng con vật rồi chọn cơ quan di chuyển.',
          materials: ['Chân', 'Cánh', 'Vây'],
          items: [
            { name: 'Cá chép', icon: '🐟', answer: 'Vây' },
            { name: 'Chim sẻ', icon: '🐦', answer: 'Cánh' },
            { name: 'Bướm', icon: '🦋', answer: 'Cánh' },
            { name: 'Ếch (nhảy)', icon: '🐸', answer: 'Chân' },
            { name: 'Tôm (chân phân đốt)', icon: '🦐', answer: 'Chân' }
          ],
          outro: 'Động vật di chuyển bằng nhiều cách: **đi, chạy, bơi, nhảy, bay**.'
        }
      ]
    },
    {
      key: 'v2_report',
      name: 'Thu hoạch',
      sub: 'Hoàn thành bảng',
      icon: '📒',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Bảng thu hoạch',
          slides: [
            {
              art: 'vertebrates',
              cap: 'Ví dụ bảng thu hoạch',
              title: '📒 Ghi chép',
              text: 'Ví dụ: **Tôm**: sống **dưới nước**, **chân phân đốt** (Chân khớp). Với mỗi con vật, ghi: **tên**, **môi trường sống**, **đặc điểm nhận biết**, **nhóm**. Chụp ảnh hoặc vẽ lại để làm bộ sưu tập.',
              ask: { id: 'q37_shrimp', q: 'Tôm có đặc điểm nhận biết:', options: ['Chân phân đốt', 'Có lông vũ', 'Có tua quanh miệng', 'Cơ thể dẹp'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Có ích hay có hại cho cây?',
          intro: 'Kéo mỗi con vật vào đúng nhóm.',
          bins: [{ id: 'l', icon: '🌱', name: 'Có ích cho cây' }, { id: 'h', icon: '🐛', name: 'Có hại cho cây' }],
          items: [
            { icon: '🐝', name: 'Ong (thụ phấn)', bin: 'l' },
            { icon: '🦋', name: 'Bướm (thụ phấn)', bin: 'l' },
            { icon: '🪱', name: 'Giun đất (làm tơi đất)', bin: 'l' },
            { icon: '🐞', name: 'Bọ rùa (ăn rệp)', bin: 'l' },
            { icon: '🐛', name: 'Sâu xanh (ăn lá)', bin: 'h' },
            { icon: '🐌', name: 'Ốc sên (ăn lá non)', bin: 'h' },
            { icon: '🦗', name: 'Châu chấu (cắn lá lúa)', bin: 'h' }
          ],
          outro: 'Thiên nhiên luôn có **cả bạn và thù** của cây trồng.'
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
            { id: 'q37_c1', q: 'Nên chọn địa điểm quan sát:', options: ['An toàn, nhiều môi trường sống', 'Đường cao tốc', 'Vực sâu', 'Bãi rác'], answer: 0 },
            { id: 'q37_c2', q: 'Để quan sát loài nhỏ như kiến, dùng:', options: ['Kính lúp', 'Ống nhòm', 'Máy đo gió', 'Cân'], answer: 0 },
            { id: 'q37_c3', q: 'Quan sát chim ở xa dùng:', options: ['Ống nhòm', 'Kính lúp', 'Thước dây', 'Nhiệt kế'], answer: 0 },
            { id: 'q37_c4', q: 'Sâu xanh có màu xanh giúp:', options: ['Lẩn trốn giữa lá', 'Bay nhanh', 'Bơi giỏi', 'Phát sáng'], answer: 0 },
            { id: 'q37_c5', q: 'Cá di chuyển nhờ:', options: ['Vây', 'Cánh', 'Chân', 'Roi'], answer: 0 },
            { id: 'q37_c6', q: 'Con vật nào giúp thụ phấn cho hoa?', options: ['Ong', 'Ốc sên', 'Sâu xanh', 'Chuột'], answer: 0 },
            { id: 'q37_c7', q: 'Ếch sống ở:', options: ['Cả nước và cạn', 'Chỉ trên cây cao', 'Chỉ trong sa mạc', 'Trong lòng đất sâu'], answer: 0 },
            {
              id: 'q37_c8',
              q: 'Khi đi quan sát ngoài thiên nhiên, em cần:',
              options: ['Đi theo nhóm, nghe hướng dẫn', 'Tự ý đi một mình', 'Trêu chọc con vật', 'Leo trèo nguy hiểm'],
              answer: 0
            },
            { id: 'q37_c9', q: 'Bọ que thuộc ngành:', options: ['Chân khớp', 'Thân mềm', 'Giun đốt', 'Ruột khoang'], answer: 0 },
            { id: 'q37_c10', q: 'Ghi chép ngay tại chỗ giúp:', options: ['Không quên thông tin quan sát', 'Làm con vật sợ', 'Không có ích gì', 'Tốn giấy'], answer: 0 },
            { id: 'q37_c11', q: 'Con vật có hại cho cây trồng là:', options: ['Sâu xanh', 'Ong mật', 'Giun đất', 'Bọ rùa'], answer: 0 },
            { id: 'q37_c12', q: 'Chim bay được nhờ:', options: ['Cánh', 'Vây', 'Chân giả', 'Lông bơi'], answer: 0 }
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
          pairs: [['Ống nhòm', 'Nhìn xa'], ['Kính lúp', 'Nhìn vật nhỏ'], ['Bọ que', 'Giống cành cây'], ['Châu chấu', 'Màu xanh lá'], ['Cá', 'Bơi bằng vây'], ['Ong', 'Thụ phấn']]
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
          title: 'Vẽ con vật em gặp',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'hopper',
              name: '🦗 Châu chấu trên lá',
              hint: 'Tô chiếc lá xanh và chú châu chấu cũng màu xanh để thấy nó nguỵ trang tài thế nào.',
              shapes: [{ e: [500, 380, 360, 150] }, { e: [500, 360, 140, 40] }, { l: [580, 380, 660, 300] }, { l: [660, 300, 700, 400] }]
            },
            {
              id: 'frog',
              name: '🐸 Ếch trên lá sen',
              hint: 'Tô ếch xanh ngồi trên lá sen, mặt hồ xanh dương.',
              shapes: [{ e: [500, 470, 300, 80] }, { e: [500, 380, 110, 70] }, { c: [450, 320, 22] }, { c: [550, 320, 22] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q37_c1_draw', q: 'Nên chọn địa điểm quan sát:', options: ['An toàn, nhiều môi trường sống', 'Đường cao tốc', 'Vực sâu', 'Bãi rác'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 37',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c37_0', f: 'Dụng cụ quan sát ngoài thiên nhiên?', b: 'Ống nhòm, kính lúp, máy ảnh, vở bút ghi chép, tài liệu nhận diện' },
            { id: 'c37_1', f: 'Khi nào dùng kính lúp, ống nhòm?', b: 'Kính lúp: loài nhỏ ở gần; ống nhòm: loài ở xa' },
            { id: 'c37_2', f: 'Nguỵ trang là gì?', b: 'Màu sắc hoặc hình dạng giống môi trường giúp động vật lẩn trốn, bắt mồi' },
            { id: 'c37_3', f: 'Bảng thu hoạch ghi gì?', b: 'Tên con vật, môi trường sống, đặc điểm nhận biết, nhóm động vật' }
          ]
        }
      ]
    }
  ]
};
