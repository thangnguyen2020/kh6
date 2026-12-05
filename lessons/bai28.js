/* BÀI 28. THỰC HÀNH: LÀM SỮA CHUA VÀ QUAN SÁT VI KHUẨN – SGK KHTN 6 (Kết nối tri thức), trang 96–97
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai28 = {
  id: 'bai28',
  num: 28,
  title: 'Thực hành: Làm sữa chua và quan sát vi khuẩn',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 96–97',
  goals: ['Quan sát vi khuẩn bằng kính hiển vi và vẽ lại hình quan sát được.', 'Biết cách làm sữa chua.'],
  badge: { id: 'b28', icon: '🥛', name: 'Đầu bếp vi khuẩn', desc: 'Hoàn thành [[5]] chặng chính của Bài 28' },
  stages: [
    {
      key: 'v2_ready',
      name: 'Chuẩn bị',
      sub: 'Dụng cụ và nguyên liệu',
      icon: '🧰',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Chuẩn bị',
          slides: [
            {
              art: 'labTools21',
              cap: 'Dụng cụ thực hành',
              title: '🧰 Dụng cụ',
              text: 'Chào {name}! Hôm nay mình làm **đầu bếp vi khuẩn**! Cần: **kính hiển vi** có vật kính 10x và 40x, lam kính, lamen, ống nhỏ giọt, giấy thấm, nước cất, cốc thuỷ tinh, **nhiệt kế**, ấm đun nước, **thùng xốp có nắp**, lọ thuỷ tinh nhỏ có nắp.',
              ask: { id: 'q28_tool', q: 'Dụng cụ để đo nhiệt độ nước khi làm sữa chua là:', options: ['Nhiệt kế', 'Lam kính', 'Giấy thấm', 'Thùng xốp'], answer: 0 }
            },
            {
              art: 'yogurtSteps',
              cap: 'Nguyên liệu làm sữa chua',
              title: '🥛 Nguyên liệu',
              text: 'Hai hộp **sữa chua không đường** (để ở nhiệt độ phòng trước 1 – 2 giờ), một hộp **sữa đặc có đường**, nước lọc (hoặc sữa tươi). **Không dùng sữa chua có đường** làm giống.',
              ask: { id: 'q28_seed', q: 'Sữa chua dùng làm giống nên là:', options: ['Sữa chua không đường', 'Sữa chua có đường', 'Sữa chua đã hỏng', 'Sữa chua đông đá'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Phòng thí nghiệm',
      sub: 'Soi vi khuẩn và làm sữa chua',
      icon: '🔬',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'yogurt',
          title: 'Phòng thí nghiệm: sữa chua và vi khuẩn',
          intro: 'Hai thí nghiệm: **soi vi khuẩn lactic** trong sữa chua, rồi **tự tay làm sữa chua**. Thử cả cách sai để xem chuyện gì xảy ra nhé!',
          tasks: [
            { k: 'see', t: 'Làm tiêu bản, soi thấy **vi khuẩn** ở vật kính 40x' },
            { k: 'mix', t: 'Pha sữa với nước **ấm khoảng 50 °C**' },
            { k: 'warm', t: '**Ủ ấm** 10 – 12 giờ' },
            { k: 'cold', t: 'Bảo quản sữa chua **đúng cách**' }
          ],
          questions: [
            {
              id: 'q28_lab1',
              q: 'Vì sao **không dùng nước sôi** để pha sữa chua làm giống?',
              options: ['Nước sôi làm chết vi khuẩn lactic', 'Nước sôi làm sữa ngọt hơn', 'Nước sôi làm sữa đặc nhanh', 'Nước sôi làm vi khuẩn sinh sản nhanh'],
              answer: 0
            },
            { id: 'q28_lab2', q: 'Vi khuẩn trong sữa chua có hình dạng:', options: ['Hình que, xếp thành chuỗi', 'Hình xoắn', 'Hình chiếc giày', 'Hình sao'], answer: 0 }
          ],
          outro: 'Nhớ vẽ lại vi khuẩn em thấy ở **vật kính 10x** và **40x** vào vở nhé!'
        }
      ]
    },
    {
      key: 'v2_steps',
      name: 'Các bước làm',
      sub: 'Theo đúng thứ tự',
      icon: '📋',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Quy trình làm sữa chua',
          slides: [
            {
              art: 'yogurtSteps',
              cap: 'Các bước làm sữa chua',
              title: '📋 Bốn bước',
              text: '**Bước 1**: Đun sôi 1 lít nước, để nguội đến khoảng **50 °C**. **Bước 2**: Đổ sữa đặc vào cốc, thêm nước ấm cho đủ 1 lít, trộn tan, rồi cho **sữa chua giống** vào, trộn đều. **Bước 3**: Rót vào lọ sạch, đặt trong **thùng xốp**, đậy nắp **ủ ấm 10 – 12 giờ**. Cuối cùng: cất vào **tủ lạnh**.',
              ask: { id: 'q28_hours', q: 'Thời gian ủ ấm sữa chua khoảng:', options: ['10 – 12 giờ', '10 phút', '3 ngày', '1 tuần'], answer: 0 }
            }
          ]
        },
        {
          type: 'order',
          id: 'q28_order',
          title: 'Xếp đúng thứ tự làm sữa chua',
          intro: 'Kéo để sắp xếp các bước.',
          items: ['🔥 Đun sôi nước, để nguội đến khoảng 50 °C', '🥛 Pha sữa đặc với nước ấm cho tan', '🥄 Cho sữa chua giống vào, trộn đều', '📦 Rót vào lọ, ủ ấm trong thùng xốp 10 – 12 giờ', '❄️ Cất vào tủ lạnh'],
          outro: 'Chuẩn rồi! Nhờ **vi khuẩn lactic**, sữa biến thành sữa chua thơm ngon.'
        }
      ]
    },
    {
      key: 'v2_why',
      name: 'Vì sao thế?',
      sub: 'Giải thích thí nghiệm',
      icon: '💡',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Vi khuẩn lactic và cách nhuộm Gram',
          slides: [
            {
              art: 'lactoView',
              cap: 'Vi khuẩn lactic dưới kính hiển vi',
              title: '🦠 Vi khuẩn lactic',
              text: 'Vi khuẩn lactic biến **đường trong sữa** thành **axit lactic**, làm sữa **đông lại** và có **vị chua**. Chúng thích **ấm** (khoảng 40 – 50 °C): nóng quá thì **chết**, lạnh thì **hoạt động chậm**.',
              ask: {
                id: 'q28_cold',
                q: 'Vì sao cất sữa chua vào tủ lạnh?',
                options: ['Nhiệt độ thấp làm vi khuẩn hoạt động chậm, sữa chua để được lâu', 'Để vi khuẩn sinh sản nhanh hơn', 'Để sữa chua ngọt hơn', 'Để giết hết vi khuẩn'],
                answer: 0
              }
            },
            {
              art: 'lactoView',
              cap: 'Nhuộm Gram',
              title: '🎨 Em có biết?',
              text: 'Nhờ **nhuộm Gram**, người ta chia vi khuẩn thành hai nhóm: **Gram dương** (bắt màu **tím**) và **Gram âm** (màu **đỏ hồng**). Phần lớn vi khuẩn gây bệnh là **Gram âm**. Biết điều này giúp bác sĩ chọn **thuốc kháng sinh** phù hợp.',
              ask: { id: 'q28_gram', q: 'Vi khuẩn Gram dương khi nhuộm có màu:', options: ['Tím', 'Đỏ hồng', 'Xanh lá', 'Vàng'], answer: 0 }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Nếu... thì sao?',
          questions: [
            {
              id: 'q28_w1',
              q: 'Nếu để sữa chua ngoài trời (không cho vào tủ lạnh) vài ngày thì:',
              options: ['Sữa chua chua gắt, nhanh hỏng', 'Sữa chua ngọt hơn', 'Sữa chua không đổi', 'Sữa chua thành sữa tươi'],
              answer: 0,
              explain: 'Vi khuẩn tiếp tục sinh sản, tạo nhiều axit nên sữa chua rất chua và nhanh hỏng.'
            },
            {
              id: 'q28_w2',
              q: 'Nếu pha sữa bằng nước **quá nguội** thì:',
              options: ['Vi khuẩn phát triển chậm, sữa lâu đông', 'Sữa đông ngay lập tức', 'Vi khuẩn chết hết', 'Sữa chuyển màu xanh'],
              answer: 0
            },
            { id: 'q28_w3', q: 'Khi soi kính hiển vi, nên soi vật kính nào trước?', options: ['10x rồi mới 40x', '40x rồi mới 10x', 'Chỉ 40x', 'Không cần vật kính'], answer: 0 }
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
            { id: 'q28_c1', q: 'Sữa chua được làm nhờ:', options: ['Vi khuẩn lactic', 'Virus', 'Nấm mốc', 'Tảo'], answer: 0 },
            { id: 'q28_c2', q: 'Nước pha sữa chua nên có nhiệt độ khoảng:', options: ['50 °C', '100 °C', '0 °C', '10 °C'], answer: 0 },
            {
              id: 'q28_c3',
              q: 'Vì sao không pha sữa chua giống bằng nước sôi?',
              options: ['Nước sôi làm chết vi khuẩn', 'Nước sôi làm sữa ngọt', 'Nước sôi làm sữa đông nhanh', 'Không có lí do'],
              answer: 0
            },
            { id: 'q28_c4', q: 'Ủ ấm hỗn hợp sữa trong:', options: ['Thùng xốp có nắp', 'Ngăn đá tủ lạnh', 'Nồi nước sôi', 'Chỗ có gió lùa'], answer: 0 },
            { id: 'q28_c5', q: 'Vi khuẩn lactic có hình:', options: ['Que, xếp thành chuỗi', 'Chiếc giày', 'Xoắn ốc dài', 'Ngôi sao'], answer: 0 },
            { id: 'q28_c6', q: 'Để quan sát rõ hình dạng vi khuẩn, dùng vật kính:', options: ['40x', 'Chỉ dùng mắt thường', 'Kính lúp', 'Ống nhòm'], answer: 0 },
            {
              id: 'q28_c7',
              q: 'Pha loãng sữa chua với nước cất để:',
              options: ['Vi khuẩn tách rời, dễ quan sát', 'Làm sữa chua ngọt', 'Giết vi khuẩn', 'Làm sữa đông nhanh'],
              answer: 0
            },
            { id: 'q28_c8', q: 'Sau khi đậy lamen, ta dùng giấy thấm để:', options: ['Thấm nước thừa', 'Lau mắt kính', 'Nhuộm màu', 'Che ánh sáng'], answer: 0 },
            { id: 'q28_c9', q: 'Sữa chua làm xong cần:', options: ['Cất vào tủ lạnh', 'Để ngoài nắng', 'Đun sôi lại', 'Cho thêm nước sôi'], answer: 0 },
            { id: 'q28_c10', q: 'Vi khuẩn lactic biến đường trong sữa thành:', options: ['Axit lactic', 'Muối ăn', 'Khí oxygen', 'Nước đá'], answer: 0 },
            { id: 'q28_c11', q: 'Vi khuẩn Gram âm khi nhuộm có màu:', options: ['Đỏ hồng', 'Tím', 'Xanh dương', 'Đen'], answer: 0 },
            { id: 'q28_c12', q: 'Sữa chua giống nên để ở nhiệt độ phòng trước khi làm khoảng:', options: ['1 – 2 giờ', '3 ngày', '1 phút', '1 tuần'], answer: 0 }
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
            ['Vi khuẩn lactic', 'Làm sữa chua'],
            ['50 °C', 'Nhiệt độ pha sữa'],
            ['10 – 12 giờ', 'Thời gian ủ ấm'],
            ['Tủ lạnh', 'Bảo quản lâu'],
            ['Gram dương', 'Màu tím'],
            ['Gram âm', 'Màu đỏ hồng']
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
          title: 'Vẽ vi khuẩn trong sữa chua',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'lacto',
              name: '🦠 Vi khuẩn lactic (40x)',
              hint: 'Tô nền vàng nhạt như sữa, tô các vi khuẩn hình que màu tím, nối nhau thành chuỗi.',
              shapes: [{ c: [500, 360, 300] }, { l: [330, 300, 470, 260] }, { l: [520, 420, 680, 380] }, { l: [400, 480, 520, 520] }]
            },
            { id: 'jar', name: '🥛 Hũ sữa chua', hint: 'Tô hũ sữa chua trắng mịn, nắp hồng, vẽ thêm chiếc thìa.', shapes: [{ b: [380, 260, 240, 300] }, { b: [360, 220, 280, 50] }] },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q28_c1_draw', q: 'Sữa chua được làm nhờ:', options: ['Vi khuẩn lactic', 'Virus', 'Nấm mốc', 'Tảo'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 28',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c28_0', f: 'Các bước làm sữa chua?', b: 'Đun sôi nước, để nguội 50 °C; pha sữa đặc, thêm sữa chua giống; rót lọ, ủ ấm 10 – 12 giờ; cất tủ lạnh' },
            { id: 'c28_1', f: 'Vì sao không dùng nước sôi pha sữa chua giống?', b: 'Nước sôi làm chết vi khuẩn lactic, sữa không thành sữa chua' },
            { id: 'c28_2', f: 'Vi khuẩn lactic có hình gì?', b: 'Hình que, xếp nối nhau thành chuỗi' },
            { id: 'c28_3', f: 'Để sữa chua ngoài trời lâu sẽ thế nào?', b: 'Vi khuẩn tiếp tục sinh sản, sữa chua chua gắt, nhanh hỏng' }
          ]
        }
      ]
    }
  ]
};
