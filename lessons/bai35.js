/* BÀI 35. THỰC HÀNH: QUAN SÁT VÀ PHÂN BIỆT MỘT SỐ NHÓM THỰC VẬT – SGK KHTN 6 (Kết nối tri thức), trang 123–124
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai35 = {
  id: 'bai35',
  num: 35,
  title: 'Thực hành: Quan sát và phân biệt một số nhóm thực vật',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 123–124',
  goals: ['Quan sát hình ảnh, mẫu vật thực vật.', 'Phân chia được thực vật vào các nhóm theo tiêu chí đã học.'],
  badge: { id: 'b35', icon: '🌲', name: 'Nhà thực vật học', desc: 'Hoàn thành [[5]] chặng chính của Bài 35' },
  stages: [
    {
      key: 'v2_ready',
      name: 'Chuẩn bị',
      sub: 'Dụng cụ và mẫu vật',
      icon: '🧰',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Chuẩn bị',
          slides: [
            {
              art: 'plantGroups',
              cap: 'Bốn ngành thực vật',
              title: '🧰 Dụng cụ và mẫu vật',
              text: 'Chào {name}! Cần: **kính hiển vi**, **kính lúp**, dao lam, lam kính, lamen, ống nhỏ giọt, nước cất. Mẫu vật: **rêu tường** (có túi bào tử), **dương xỉ** hoặc cỏ bợ, **cành thông** có nón đực và nón cái, **quả bí ngô** già.',
              ask: { id: 'q35_tool', q: 'Để quan sát các bộ phận nhỏ của cây rêu, dùng:', options: ['Kính lúp', 'Ống nhòm', 'Nhiệt kế', 'Cân'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Quan sát mẫu vật',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🔍',
      minutes: 9,
      steps: [
        {
          type: 'vlab',
          sim: 'plantInspect',
          title: 'Phòng thí nghiệm: soi rêu, dương xỉ, thông, bí ngô',
          intro: 'Bốn mẫu vật đang chờ em! Chạm vào **từng bộ phận** để tìm hiểu; nhớ **lật lá**, **tách vảy nón**, **bổ quả** nhé!',
          tasks: [
            { k: 'moss', t: 'Tìm đủ bộ phận của **rêu**' },
            { k: 'fern', t: 'Tìm đủ bộ phận của **dương xỉ**' },
            { k: 'pine', t: 'Tìm đủ bộ phận của **thông**' },
            { k: 'pumpkin', t: 'Tìm đủ bộ phận của **bí ngô**' }
          ],
          questions: [
            { id: 'q35_lab1', q: 'Ổ bào tử của dương xỉ nằm ở:', options: ['Mặt dưới lá già', 'Trên ngọn thân', 'Trong quả', 'Trong rễ'], answer: 0 },
            { id: 'q35_lab2', q: 'Hạt thông nằm ở đâu?', options: ['Lộ trên vảy nón cái', 'Trong quả kín', 'Trong hoa', 'Dưới rễ'], answer: 0 }
          ],
          outro: 'Em đã quan sát đủ đại diện của **bốn ngành** thực vật!'
        }
      ]
    },
    {
      key: 'v2_sort',
      name: 'Phân loại',
      sub: 'Xếp vào đúng ngành',
      icon: '🗂️',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Dấu hiệu nhận biết',
          slides: [
            {
              art: 'mossFern',
              cap: 'Rêu và dương xỉ',
              title: '🔎 Dấu hiệu nhận biết',
              text: '**Rêu**: nhỏ bé, **rễ giả**, chưa có mạch, có **túi bào tử** trên ngọn. **Dương xỉ**: lá non **cuộn tròn**, mặt dưới lá có **ổ bào tử**. **Thông**: lá kim, có **nón đực** (nhỏ, vàng, mọc cụm) và **nón cái** (to, mọc riêng). **Bí ngô**: có **hoa** (hoa đực, hoa cái), **quả** chứa hạt.',
              ask: { id: 'q35_cone', q: 'Nón đực của cây thông có đặc điểm:', options: ['Nhỏ, màu vàng, mọc thành cụm', 'To, mọc riêng lẻ', 'Có cánh hoa đỏ', 'Nằm dưới đất'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Dấu hiệu này của ngành nào?',
          intro: 'Chạm từng dấu hiệu rồi chọn ngành thực vật.',
          materials: ['Rêu', 'Dương xỉ', 'Hạt trần', 'Hạt kín'],
          items: [
            { name: 'Có rễ giả, chưa có mạch dẫn', icon: '🌿', answer: 'Rêu' },
            { name: 'Lá non cuộn tròn, có ổ bào tử', icon: '🌀', answer: 'Dương xỉ' },
            { name: 'Có nón, hạt nằm lộ trên vảy', icon: '🌲', answer: 'Hạt trần' },
            { name: 'Có hoa, quả; hạt nằm trong quả', icon: '🎃', answer: 'Hạt kín' }
          ],
          outro: 'Chính xác! Đây là **dấu hiệu nhận biết** bốn ngành thực vật.'
        }
      ]
    },
    {
      key: 'v2_check',
      name: 'Kiểm tra nhanh',
      sub: 'Em nhớ được bao nhiêu?',
      icon: '✅',
      minutes: 3,
      steps: [
        {
          type: 'quiz',
          title: 'Thu hoạch',
          questions: [
            {
              id: 'q35_k1',
              q: 'Lát cắt ngang thân rêu soi dưới kính hiển vi cho thấy:',
              options: ['Không có mạch dẫn', 'Có mạch dẫn rất to', 'Có hạt bên trong', 'Có hoa nhỏ'],
              answer: 0
            },
            { id: 'q35_k2', q: 'Bổ đôi quả bí ngô, ta thấy hạt:', options: ['Nằm bên trong quả', 'Nằm lộ ra ngoài', 'Không có hạt', 'Nằm trên lá'], answer: 0 },
            { id: 'q35_k3', q: 'Cỏ bợ có quả bào tử nên thuộc ngành:', options: ['Dương xỉ', 'Hạt kín', 'Hạt trần', 'Rêu'], answer: 0 }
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
            { id: 'q35_c1', q: 'Rêu sinh sản bằng:', options: ['Bào tử', 'Hạt', 'Hoa', 'Quả'], answer: 0 },
            { id: 'q35_c2', q: 'Túi bào tử của rêu nằm ở:', options: ['Ngọn cây rêu', 'Dưới rễ giả', 'Trong quả', 'Trong nón'], answer: 0 },
            { id: 'q35_c3', q: 'Lá non của dương xỉ có đặc điểm:', options: ['Cuộn tròn ở đầu', 'Hình kim', 'Có gai', 'Màu đỏ'], answer: 0 },
            { id: 'q35_c4', q: 'Cây thông có lá:', options: ['Hình kim', 'Rất to, tròn', 'Cuộn tròn', 'Không có lá'], answer: 0 },
            { id: 'q35_c5', q: 'Nón cái của thông:', options: ['To hơn nón đực, mọc riêng lẻ', 'Nhỏ, mọc thành cụm', 'Màu vàng như phấn', 'Mọc dưới đất'], answer: 0 },
            { id: 'q35_c6', q: 'Cơ quan sinh sản của bí ngô là:', options: ['Hoa', 'Nón', 'Túi bào tử', 'Ổ bào tử'], answer: 0 },
            { id: 'q35_c7', q: 'Bí ngô có những loại hoa nào?', options: ['Hoa đực và hoa cái', 'Chỉ hoa đực', 'Không có hoa', 'Chỉ có nón'], answer: 0 },
            { id: 'q35_c8', q: 'Hạt bí ngô được bao bọc bởi:', options: ['Quả', 'Vảy nón', 'Không có gì', 'Lá'], answer: 0 },
            { id: 'q35_c9', q: 'Để soi lát cắt thân rêu cần:', options: ['Dao lam, lam kính, kính hiển vi', 'Búa và đinh', 'Ống nhòm', 'Nhiệt kế'], answer: 0 },
            { id: 'q35_c10', q: 'Đại diện ngành Hạt kín trong bài là:', options: ['Bí ngô', 'Thông', 'Rêu', 'Dương xỉ'], answer: 0 },
            { id: 'q35_c11', q: 'Đại diện ngành Hạt trần trong bài là:', options: ['Thông', 'Bí ngô', 'Rêu', 'Cỏ bợ'], answer: 0 },
            { id: 'q35_c12', q: 'Rêu tường cần mẫu vật có đủ:', options: ['Rễ, thân, lá và túi bào tử', 'Hoa và quả', 'Nón đực, nón cái', 'Củ và hạt'], answer: 0 }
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
            ['Túi bào tử', 'Rêu'],
            ['Ổ bào tử', 'Dương xỉ'],
            ['Nón đực, nón cái', 'Thông'],
            ['Hoa đực, hoa cái', 'Bí ngô'],
            ['Lá kim', 'Cây thông'],
            ['Hạt trong quả', 'Hạt kín']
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
          title: 'Vẽ mẫu vật',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'pine',
              name: '🌲 Cành thông',
              hint: 'Vẽ cành thông có lá kim xanh, nón đực vàng nhỏ, nón cái nâu to.',
              shapes: [{ l: [120, 600, 860, 240] }, { e: [560, 470, 60, 90] }, { c: [280, 520, 26] }]
            },
            { id: 'pumpkin', name: '🎃 Quả bí ngô bổ đôi', hint: 'Tô vỏ cam, ruột vàng, vẽ nhiều hạt trắng bên trong.', shapes: [{ e: [500, 380, 300, 220] }, { e: [500, 380, 240, 170] }] },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q35_c1_draw', q: 'Rêu sinh sản bằng:', options: ['Bào tử', 'Hạt', 'Hoa', 'Quả'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 35',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c35_0', f: 'Dấu hiệu nhận biết rêu?', b: 'Nhỏ bé, rễ giả, chưa có mạch dẫn, túi bào tử trên ngọn' },
            { id: 'c35_1', f: 'Dấu hiệu nhận biết dương xỉ?', b: 'Có mạch dẫn, lá non cuộn tròn, ổ bào tử ở mặt dưới lá' },
            { id: 'c35_2', f: 'Dấu hiệu nhận biết thông?', b: 'Lá kim, nón đực nhỏ mọc cụm, nón cái to mọc riêng, hạt lộ trên vảy' },
            { id: 'c35_3', f: 'Dấu hiệu nhận biết bí ngô?', b: 'Có hoa đực, hoa cái; có quả, hạt nằm trong quả' }
          ]
        }
      ]
    }
  ]
};
