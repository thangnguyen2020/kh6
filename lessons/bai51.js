/* BÀI 51. TIẾT KIỆM NĂNG LƯỢNG – SGK KHTN 6 (Kết nối tri thức), trang 176–178
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai51 = {
  id: 'bai51',
  num: 51,
  title: 'Tiết kiệm năng lượng',
  chapter: 'Chương IX',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 176–178',
  goals: ['Đề xuất được biện pháp để tiết kiệm năng lượng trong các hoạt động hằng ngày.'],
  badge: { id: 'b51', icon: '🌱', name: 'Đại sứ tiết kiệm năng lượng', desc: 'Hoàn thành [[5]] chặng chính của Bài 51' },
  stages: [
    {
      key: 'v2_why',
      name: 'Vì sao phải tiết kiệm?',
      sub: 'Lãng phí quanh ta',
      icon: '🤔',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Tại sao cần tiết kiệm năng lượng?',
          slides: [
            {
              art: 'wasteHouse',
              cap: 'Những chỗ lãng phí năng lượng trong nhà',
              title: '🤔 Tìm chỗ lãng phí',
              text: 'Chào {name}! Hằng ngày chúng ta thường dùng **nhiều năng lượng hơn mức cần thiết**: bật đèn giữa ban ngày, ti vi bật không ai xem, mở tủ lạnh quá lâu, để vòi nước chảy... Vừa **lãng phí**, vừa **tốn tiền**. Mặt khác, năng lượng không tái tạo đang **cạn kiệt dần**, khi đốt cháy lại gây **ô nhiễm môi trường**.',
              ask: {
                id: 'q51_waste',
                q: 'Việc nào gây lãng phí năng lượng?',
                options: ['Bật ti vi cả ngày dù không ai xem', 'Tắt đèn khi ra khỏi phòng', 'Rút phích sạc khi sạc xong', 'Tắt vòi khi đánh răng'],
                answer: 0
              }
            },
            {
              art: 'saveTips',
              cap: 'Một số biện pháp tiết kiệm năng lượng',
              title: '🌱 Lợi ích của tiết kiệm',
              text: 'Tiết kiệm năng lượng giúp: **tiết kiệm chi phí**; **bảo tồn** các nguồn năng lượng không tái tạo; góp phần **giảm lượng chất thải**, **giảm ô nhiễm môi trường**. Ô nhiễm do đốt than, dầu gây **bệnh hô hấp** cho trẻ em và người lớn, làm thời tiết khắc nghiệt, cháy rừng, hạn hán, lũ lụt và **Trái Đất nóng lên**.',
              ask: {
                id: 'q51_benefit',
                q: 'Tiết kiệm năng lượng KHÔNG giúp điều nào?',
                options: ['Làm tăng ô nhiễm môi trường', 'Tiết kiệm chi phí', 'Bảo tồn năng lượng không tái tạo', 'Giảm chất thải'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Tiết kiệm hay lãng phí?',
          intro: 'Kéo mỗi việc làm vào đúng nhóm.',
          bins: [{ id: 's', icon: '🌱', name: 'Tiết kiệm' }, { id: 'w', icon: '💸', name: 'Lãng phí' }],
          items: [
            { icon: '🔌', name: 'Rút phích cắm khi không dùng', bin: 's' },
            { icon: '🪥', name: 'Tắt vòi nước khi đánh răng', bin: 's' },
            { icon: '♻️', name: 'Thu gom giấy, nhựa để tái chế', bin: 's' },
            { icon: '🚲', name: 'Đi xe đạp đến trường gần nhà', bin: 's' },
            { icon: '📺', name: 'Bật ti vi xem cả ngày', bin: 'w' },
            { icon: '🧊', name: 'Mở tủ lạnh rất lâu để chọn đồ', bin: 'w' },
            { icon: '💡', name: 'Bật đèn khi trời còn sáng', bin: 'w' }
          ],
          outro: 'Những việc nhỏ hằng ngày cũng giúp **tiết kiệm năng lượng**!'
        }
      ]
    },
    {
      key: 'v2_how',
      name: 'Biện pháp tiết kiệm',
      sub: 'Điện, nước, nhiên liệu',
      icon: '💡',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Một số biện pháp tiết kiệm năng lượng',
          slides: [
            {
              art: 'saveTips',
              cap: 'Biện pháp tiết kiệm trong hoạt động hằng ngày',
              title: '💡 Em làm được gì?',
              text: '**Sử dụng điện, nước hợp lí**: tắt đèn, quạt khi ra khỏi phòng; rút phích cắm khi không dùng; đóng, mở **tủ lạnh, điều hoà** đúng cách; tắt vòi nước khi đánh răng. **Tiết kiệm nhiên liệu**: đi bộ, đi xe đạp khi đi gần. **Ưu tiên** dùng **năng lượng tái tạo**: tận dụng ánh sáng mặt trời, bình nước nóng năng lượng mặt trời. **Thu gom** đồ dùng để **tái sử dụng, tái chế**.',
              ask: {
                id: 'q51_ac',
                q: 'Dùng điều hoà tiết kiệm điện nên:',
                options: ['Đóng cửa phòng, để khoảng 26 °C', 'Mở toang cửa sổ', 'Để 16 °C cả ngày', 'Bật cả khi ra ngoài'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Chọn cách tiết kiệm',
          questions: [
            {
              id: 'q51_k1',
              q: 'Lớp học có nhiều cửa sổ, ban ngày trời sáng, nên:',
              options: ['Mở cửa sổ, tắt bớt đèn', 'Đóng cửa, bật hết đèn', 'Bật đèn cả khi về', 'Kéo rèm kín'],
              answer: 0
            },
            {
              id: 'q51_k2',
              q: 'Đi học ở trường gần nhà (500 m), cách tiết kiệm năng lượng nhất là:',
              options: ['Đi bộ hoặc đi xe đạp', 'Đi ô tô riêng', 'Đi xe máy', 'Gọi taxi'],
              answer: 0
            },
            { id: 'q51_k3', q: 'Hạn chế dùng túi nylon, chai nhựa, thay bằng:', options: ['Túi giấy, bình nước cá nhân', 'Nhiều túi nylon hơn', 'Hộp xốp', 'Ống hút nhựa'], answer: 0 }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Ngôi nhà tiết kiệm',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🏠',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'saveHouse',
          title: 'Phòng thí nghiệm: biến nhà em thành nhà tiết kiệm',
          intro: 'Ngôi nhà đang **lãng phí năng lượng** ở 6 chỗ! Tìm và sửa hết để **hoá đơn** giảm xuống. Rồi tính xem **bóng đèn nào** rẻ hơn sau 1 năm.',
          tasks: [{ k: 'fix', t: 'Sửa **6 chỗ lãng phí**' }, { k: 'year', t: 'So sánh 2 loại bóng sau **1 năm**' }, { k: 'pick', t: 'Chọn loại bóng **nên dùng**' }],
          questions: [
            {
              id: 'q51_lab1',
              q: 'Sau 1 năm (12 giờ mỗi ngày), loại bóng nào tốn ít tiền hơn?',
              options: ['Đèn compact 20 W', 'Đèn dây tóc 75 W', 'Bằng nhau', 'Không tính được'],
              answer: 0
            },
            {
              id: 'q51_lab2',
              q: 'Bóng compact đắt hơn lúc mua nhưng rẻ hơn về lâu dài vì:',
              options: ['Tốn ít điện hơn và bền hơn', 'Sáng ít hơn', 'Nặng hơn', 'Màu đẹp hơn'],
              answer: 0
            }
          ],
          outro: 'Em đã trở thành **Đại sứ tiết kiệm năng lượng** của gia đình!'
        }
      ]
    },
    {
      key: 'v2_recycle',
      name: 'Tái sử dụng, tái chế',
      sub: 'Đại sứ môi trường',
      icon: '♻️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Tái sử dụng và tái chế',
          slides: [
            {
              art: 'recycleCrafts',
              cap: 'Sản phẩm tái chế từ chai nhựa, hộp giấy',
              title: '♻️ Đồ cũ thành đồ mới',
              text: '**Tái sử dụng** (dùng lại) và **tái chế** (làm thành vật mới) giúp **giảm rác thải**, **tiết kiệm nguyên liệu và năng lượng** để sản xuất đồ mới. Hạn chế **túi nylon, chai nhựa, ống hút nhựa** vì chúng rất lâu phân huỷ; thay bằng **túi giấy, bình nước cá nhân, ống hút giấy**. Em có thể làm **chậu cây từ chai nhựa**, **nhà đồ chơi từ hộp giấy**!',
              ask: {
                id: 'q51_bag',
                q: 'Vì sao nên hạn chế dùng túi nylon?',
                options: ['Rất lâu phân huỷ, gây ô nhiễm', 'Vì túi nylon quá đắt', 'Vì túi nylon nặng', 'Vì túi nylon dễ rách nát ngay'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'order',
          id: 'q51_order',
          title: 'Dự án của Đại sứ Môi trường',
          intro: 'Sắp xếp các bước thực hiện một dự án tiết kiệm năng lượng ở trường.',
          items: ['🔍 Tìm những chỗ lãng phí năng lượng ở trường', '💡 Đề ra biện pháp khắc phục', '📢 Tuyên truyền cho các bạn cùng làm', '✅ Thực hiện và theo dõi kết quả'],
          outro: 'Em hãy rủ các bạn cùng làm **Đại sứ Môi trường** nhé!'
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
            {
              id: 'q51_c1',
              q: 'Tiết kiệm năng lượng giúp:',
              options: ['Tiết kiệm chi phí, bảo tồn năng lượng, giảm ô nhiễm', 'Tăng tiền điện', 'Làm Trái Đất nóng lên', 'Tăng rác thải'],
              answer: 0
            },
            { id: 'q51_c2', q: 'Việc làm tiết kiệm năng lượng:', options: ['Tắt đèn khi ra khỏi phòng', 'Bật ti vi cả ngày', 'Mở tủ lạnh lâu', 'Để vòi nước chảy'], answer: 0 },
            { id: 'q51_c3', q: 'Khi đánh răng nên:', options: ['Tắt vòi nước', 'Để vòi nước chảy liên tục', 'Mở vòi thật to', 'Dùng nước nóng'], answer: 0 },
            { id: 'q51_c4', q: 'Thiết bị điện không dùng nên:', options: ['Tắt và rút phích cắm', 'Để chế độ chờ cả ngày', 'Cắm thêm ổ điện', 'Bật to hơn'], answer: 0 },
            {
              id: 'q51_c5',
              q: 'Năng lượng không tái tạo khi đốt cháy gây ra:',
              options: ['Ô nhiễm môi trường, bệnh hô hấp', 'Không khí trong lành', 'Mưa thuận gió hoà', 'Rừng xanh tốt'],
              answer: 0
            },
            { id: 'q51_c6', q: 'Nên ưu tiên dùng:', options: ['Năng lượng tái tạo', 'Than đá', 'Dầu mỏ', 'Củi rừng'], answer: 0 },
            { id: 'q51_c7', q: 'Tái chế là:', options: ['Làm vật đã dùng thành vật mới', 'Vứt bỏ đồ cũ', 'Đốt rác', 'Mua đồ mới'], answer: 0 },
            { id: 'q51_c8', q: 'Thay ống hút nhựa bằng:', options: ['Ống hút giấy', 'Nhiều ống hút nhựa hơn', 'Túi nylon', 'Hộp xốp'], answer: 0 },
            { id: 'q51_c9', q: 'Đèn dây tóc 75 W thắp 1 giờ tiêu thụ:', options: ['0,075 kWh', '75 kWh', '7,5 kWh', '0,75 kWh'], answer: 0 },
            { id: 'q51_c10', q: 'Thắp 12 giờ mỗi ngày trong 1 năm (365 ngày) là:', options: ['4 380 giờ', '365 giờ', '1 000 giờ', '12 giờ'], answer: 0 },
            { id: 'q51_c11', q: 'Đi quãng đường ngắn, nên:', options: ['Đi bộ hoặc xe đạp', 'Đi ô tô', 'Đi máy bay', 'Đi xe máy phân khối lớn'], answer: 0 },
            { id: 'q51_c12', q: 'Tủ lạnh dùng tiết kiệm khi:', options: ['Đóng ngay sau khi lấy đồ', 'Mở cửa thật lâu', 'Cho đồ nóng vào ngay', 'Để cửa hé suốt ngày'], answer: 0 }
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
            ['Tắt đèn', 'Khi ra khỏi phòng'],
            ['Rút phích', 'Khi không dùng'],
            ['Khoá vòi', 'Khi đánh răng'],
            ['Xe đạp', 'Tiết kiệm nhiên liệu'],
            ['Tái chế', 'Đồ cũ thành mới'],
            ['Đèn compact, LED', 'Ít tốn điện']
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
          title: 'Vẽ tiết kiệm năng lượng',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'poster',
              name: '📢 Áp phích tiết kiệm',
              hint: 'Vẽ áp phích: bóng đèn tắt, bàn tay bấm công tắc, dòng chữ "Tắt đèn khi ra khỏi phòng".',
              shapes: [{ b: [150, 80, 700, 480] }, { c: [500, 250, 90] }, { b: [460, 340, 80, 50] }, { t: [500, 480, 'TẮT ĐÈN KHI RA KHỎI PHÒNG', 32] }]
            },
            {
              id: 'bottle',
              name: '🪴 Chậu cây từ chai nhựa',
              hint: 'Vẽ chai nhựa cắt đôi làm chậu, trồng một cây hoa nhỏ.',
              shapes: [{ b: [400, 300, 200, 220] }, { l: [500, 300, 500, 180] }, { c: [500, 160, 30] }, { e: [450, 240, 40, 16] }, { e: [550, 240, 40, 16] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: {
            id: 'q51_c1_draw',
            q: 'Tiết kiệm năng lượng giúp:',
            options: ['Tiết kiệm chi phí, bảo tồn năng lượng, giảm ô nhiễm', 'Tăng tiền điện', 'Làm Trái Đất nóng lên', 'Tăng rác thải'],
            answer: 0
          }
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
          title: 'Thẻ ghi nhớ Bài 51',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c51_0', f: 'Vì sao cần tiết kiệm năng lượng?', b: 'Tiết kiệm chi phí, bảo tồn năng lượng không tái tạo, giảm chất thải và ô nhiễm môi trường' },
            { id: 'c51_1', f: 'Kể 3 biện pháp tiết kiệm điện?', b: 'Tắt đèn khi ra khỏi phòng; rút phích cắm khi không dùng; đóng mở tủ lạnh, điều hoà đúng cách' },
            { id: 'c51_2', f: 'Tiết kiệm nhiên liệu bằng cách nào?', b: 'Đi bộ, đi xe đạp khi đi gần; ưu tiên năng lượng tái tạo' },
            { id: 'c51_3', f: 'Vì sao nên tái sử dụng, tái chế?', b: 'Giảm rác thải, tiết kiệm nguyên liệu và năng lượng' }
          ]
        }
      ]
    }
  ]
};
