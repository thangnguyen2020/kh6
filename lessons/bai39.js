/* BÀI 39. TÌM HIỂU SINH VẬT NGOÀI THIÊN NHIÊN – SGK KHTN 6 (Kết nối tri thức), trang 139–143
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai39 = {
  id: 'bai39',
  num: 39,
  title: 'Tìm hiểu sinh vật ngoài thiên nhiên',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 139–143',
  goals: ['Thực hiện được một số phương pháp tìm hiểu sinh vật ngoài thiên nhiên.', 'Quan sát và phân biệt được một số nhóm sinh vật.', 'Sử dụng khoá lưỡng phân để phân loại.', 'Làm bộ sưu tập ảnh và báo cáo kết quả.'],
  badge: { id: 'b39', icon: '🏕️', name: 'Nhà sinh học dã ngoại', desc: 'Hoàn thành [[5]] chặng chính của Bài 39' },
  stages: [
    {
      key: 'v2_ready',
      name: 'Chuẩn bị',
      sub: 'Dụng cụ dã ngoại',
      icon: '🎒',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Chuẩn bị đi dã ngoại',
          slides: [
            {
              art: 'fieldKit',
              cap: 'Hình 39.1: Một số dụng cụ dùng trong buổi quan sát',
              title: '🎒 Dụng cụ',
              text: 'Chào {name}! Địa điểm có thể là **vườn quốc gia**, khu bảo tồn, thảo cầm viên. Dụng cụ: bút, **sổ ghi chép**, **kính lúp**, **ống nhòm**, **máy ảnh** (hoặc điện thoại), **vợt bắt bướm**, vợt thuỷ sinh, **lọ đựng mẫu**, **panh kẹp**, nhãn dán mẫu.',
              ask: { id: 'q39_net', q: 'Để bắt bướm, châu chấu, chuồn chuồn, dùng:', options: ['Vợt bắt bướm', 'Ống nhòm', 'Kính lúp', 'Sổ ghi chép'], answer: 0 }
            },
            {
              art: 'fieldKit',
              cap: 'Nhãn dán mẫu',
              title: '🏷️ Nhãn dán mẫu',
              text: 'Nhãn giấy trắng cỡ **5 cm × 8 cm**, đục lỗ buộc dây, để trong túi nylon cho khỏi ướt. Ghi: **tên mẫu**, **địa điểm thu thập**, **môi trường sống**, **ngày lấy mẫu**, **học sinh lấy mẫu**.',
              ask: { id: 'q39_label', q: 'Nhãn dán mẫu **không cần** ghi:', options: ['Món ăn yêu thích', 'Tên mẫu', 'Địa điểm thu thập', 'Ngày lấy mẫu'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Dùng đúng dụng cụ',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧭',
      minutes: 6,
      steps: [
        {
          type: 'vlab',
          sim: 'fieldTools',
          title: 'Thực địa ảo: chọn đúng dụng cụ',
          intro: 'Mỗi tình huống cần một **dụng cụ** khác nhau. Chọn đúng để điền vào **nhật kí thực địa** nhé!',
          tasks: [{ k: 'tools', t: 'Dùng đúng dụng cụ cho cả **6 tình huống**' }],
          questions: [
            { id: 'q39_lab1', q: 'Gặp bông hoa đẹp trong vườn quốc gia, em nên:', options: ['Chụp ảnh, không hái', 'Hái về làm mẫu', 'Nhổ cả cây', 'Giẫm lên cho vui'], answer: 0 },
            { id: 'q39_lab2', q: 'Bắt ong (có thể đốt) nên dùng:', options: ['Panh kẹp từ bên ngoài vợt', 'Tay không', 'Miệng thổi', 'Kính lúp'], answer: 0 }
          ],
          outro: 'Bắt mẫu xong để quan sát thì nhớ **thả lại** về thiên nhiên nhé!'
        }
      ]
    },
    {
      key: 'v2_how',
      name: 'Cách quan sát',
      sub: 'Mắt, kính lúp, ống nhòm',
      icon: '👀',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Hướng dẫn chung',
          slides: [
            {
              art: 'biodiversity',
              cap: 'Hình 39.2: Một số hoạt động ngoài thiên nhiên',
              title: '👀 Ba cách quan sát',
              text: '**Mắt thường**: sinh vật đủ lớn. **Kính lúp**: loài nhỏ, khó nhìn. **Ống nhòm**: động, thực vật **ở xa** (chim bay lượn). **Chụp ảnh** để làm bộ sưu tập. **Ghi chép**: tên, môi trường sống, số lượng, kích thước.',
              ask: { id: 'q39_bird', q: 'Quan sát loài chim đang bay lượn dùng:', options: ['Ống nhòm', 'Kính lúp', 'Lọ đựng mẫu', 'Panh kẹp'], answer: 0 }
            },
            {
              art: 'camoArt',
              cap: 'Hình 39.4: Thu mẫu côn trùng',
              title: '🦋 Cách bắt, thả mẫu',
              text: 'Động vật ở **nước**: dùng **vợt thuỷ sinh**, chuyển sang khay nước. Côn trùng biết **bay, nhảy**: dùng **vợt bắt bướm**, rồi **khoá vợt** (gập miệng vợt) cho khỏi bay ra. Loài **đốt, cắn, có độc**: dùng **panh kẹp**. Quan sát xong thì **thả lại**.',
              ask: {
                id: 'q39_lock',
                q: 'Sau khi vợt được côn trùng, cần:',
                options: ['Khoá vợt để côn trùng không bay ra', 'Thả ngay lập tức', 'Lắc thật mạnh', 'Bỏ vợt xuống đất'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'order',
          id: 'q39_order',
          title: 'Thu mẫu ong an toàn',
          intro: 'Kéo để xếp đúng thứ tự thu mẫu một con ong.',
          items: ['🥅 Dùng vợt bắt ong', '🔒 Khoá vợt lại', '🥢 Dùng panh kẹp chặt ong từ bên ngoài vợt', '🫙 Đưa lọ đựng mẫu vào trong vợt, thả ong vào lọ', '🔲 Đậy nhanh nắp lọ'],
          outro: 'An toàn là trên hết! Không bao giờ bắt ong bằng **tay không**.'
        }
      ]
    },
    {
      key: 'v2_key',
      name: 'Phân loại mẫu',
      sub: 'Khoá lưỡng phân',
      icon: '🔑',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Quan sát hình thái để phân loại',
          slides: [
            {
              art: 'plantGroups',
              cap: 'Các câu hỏi giúp phân loại thực vật',
              title: '🔑 Hỏi gì khi phân loại?',
              text: 'Với **thực vật**: có **rễ thật** không? Lá hình gì, xếp thế nào? Thân **gỗ hay cỏ**? Sinh sản bằng **bào tử hay hoa**? Hạt **trong quả** hay **lộ ra ngoài**? Với **động vật**: có xương sống không? Cơ thể phủ gì? Di chuyển bằng gì? Ví dụ: **chân vịt có màng bơi** thích nghi với bơi lội.',
              ask: { id: 'q39_duck', q: 'Chân vịt có màng giúp vịt:', options: ['Bơi giỏi', 'Bay cao', 'Leo cây', 'Đào hang'], answer: 0 }
            }
          ]
        },
        {
          type: 'dichoKey',
          title: 'Khoá lưỡng phân mẫu vật thu được',
          intro: 'Chạm vào một mẫu vật rồi trả lời từng câu hỏi để biết nó thuộc nhóm nào.',
          animals: [
            { name: 'Cây rêu', icon: '🌿' },
            { name: 'Cây dương xỉ', icon: '🌱' },
            { name: 'Cây hoa hồng', icon: '🌹' },
            { name: 'Con ốc sên', icon: '🐌' },
            { name: 'Con bướm', icon: '🦋' },
            { name: 'Con chim sẻ', icon: '🐦' }
          ],
          tree: {
            q: 'Tự quang hợp được (thực vật) hay không (động vật)?',
            opts: [
              {
                label: 'Thực vật',
                next: {
                  q: 'Có mạch dẫn không?',
                  opts: [
                    { label: 'Không có mạch', leaf: 'Cây rêu' },
                    { label: 'Có mạch', next: { q: 'Sinh sản bằng gì?', opts: [{ label: 'Bào tử', leaf: 'Cây dương xỉ' }, { label: 'Hoa, quả, hạt', leaf: 'Cây hoa hồng' }] } }
                  ]
                }
              },
              {
                label: 'Động vật',
                next: {
                  q: 'Có xương sống không?',
                  opts: [
                    { label: 'Có xương sống', leaf: 'Con chim sẻ' },
                    {
                      label: 'Không xương sống',
                      next: { q: 'Có chân phân đốt không?', opts: [{ label: 'Có, chân phân đốt', leaf: 'Con bướm' }, { label: 'Không, thân mềm có vỏ', leaf: 'Con ốc sên' }] }
                    }
                  ]
                }
              }
            ]
          },
          outro: 'Em đã dùng **khoá lưỡng phân** như một nhà sinh học thực thụ!'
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
            { id: 'q39_c1', q: 'Địa điểm tìm hiểu sinh vật có thể là:', options: ['Vườn quốc gia, thảo cầm viên', 'Bãi đỗ xe', 'Phòng ngủ', 'Siêu thị'], answer: 0 },
            { id: 'q39_c2', q: 'Ống nhòm dùng để quan sát:', options: ['Sinh vật ở xa', 'Sinh vật rất nhỏ ở gần', 'Tế bào', 'Vi khuẩn'], answer: 0 },
            { id: 'q39_c3', q: 'Kính lúp dùng để quan sát:', options: ['Sinh vật nhỏ, khó nhìn bằng mắt', 'Chim trên trời', 'Núi xa', 'Mặt Trăng'], answer: 0 },
            { id: 'q39_c4', q: 'Động vật dưới nước được thu bằng:', options: ['Vợt thuỷ sinh', 'Vợt bắt bướm', 'Ống nhòm', 'Panh kẹp'], answer: 0 },
            { id: 'q39_c5', q: 'Nhãn dán mẫu có kích thước khoảng:', options: ['5 cm × 8 cm', '1 m × 1 m', '1 mm × 1 mm', '50 cm × 80 cm'], answer: 0 },
            { id: 'q39_c6', q: 'Loài có thể đốt, cắn nên bắt bằng:', options: ['Panh kẹp', 'Tay không', 'Áo khoác', 'Mũ'], answer: 0 },
            { id: 'q39_c7', q: 'Ghi chép ngoài thực địa gồm:', options: ['Tên, môi trường sống, số lượng, kích thước', 'Giá tiền', 'Bài hát yêu thích', 'Điểm thi'], answer: 0 },
            { id: 'q39_c8', q: 'Phân loại mẫu vật bằng:', options: ['Khoá lưỡng phân', 'Cân điện tử', 'Nhiệt kế', 'Đồng hồ'], answer: 0 },
            {
              id: 'q39_c9',
              q: 'Bộ sưu tập ảnh có thể phân loại theo:',
              options: ['Môi trường sống, vai trò, nhóm phân loại', 'Màu áo của bạn', 'Giờ chụp', 'Kích thước điện thoại'],
              answer: 0
            },
            { id: 'q39_c10', q: 'Quan sát xong con vật bắt được, em nên:', options: ['Thả lại về thiên nhiên', 'Mang về nhà nuôi nhốt', 'Vứt bỏ', 'Bán đi'], answer: 0 },
            { id: 'q39_c11', q: 'Trang phục khi đi thực địa nên:', options: ['Gọn gàng, phù hợp', 'Váy dài lướt thướt', 'Dép cao gót', 'Áo mưa giữa trời nắng'], answer: 0 },
            { id: 'q39_c12', q: 'Câu hỏi "hạt trong quả hay lộ ra ngoài" giúp phân biệt:', options: ['Hạt kín và Hạt trần', 'Rêu và Dương xỉ', 'Cá và Chim', 'Nấm và Tảo'], answer: 0 }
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
            ['Ống nhòm', 'Quan sát ở xa'],
            ['Vợt bắt bướm', 'Côn trùng bay'],
            ['Vợt thuỷ sinh', 'Động vật dưới nước'],
            ['Panh kẹp', 'Loài có độc'],
            ['Nhãn dán', 'Ghi thông tin mẫu'],
            ['Máy ảnh', 'Bộ sưu tập']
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
          title: 'Vẽ chuyến dã ngoại',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'trip',
              name: '🏕️ Chuyến dã ngoại',
              hint: 'Vẽ em đang cầm ống nhòm ngắm chim trên cây, bên cạnh là hồ nước.',
              shapes: [{ l: [0, 520, 1000, 520] }, { c: [760, 240, 110] }, { b: [740, 340, 40, 180] }, { e: [260, 600, 200, 50] }]
            },
            {
              id: 'label',
              name: '🏷️ Nhãn mẫu vật',
              hint: 'Vẽ một nhãn mẫu và ghi: tên mẫu, địa điểm, môi trường sống, ngày lấy mẫu.',
              shapes: [{ b: [250, 180, 500, 340] }, { c: [290, 220, 14] }, { l: [320, 300, 700, 300] }, { l: [320, 380, 700, 380] }, { l: [320, 460, 700, 460] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q39_c1_draw', q: 'Địa điểm tìm hiểu sinh vật có thể là:', options: ['Vườn quốc gia, thảo cầm viên', 'Bãi đỗ xe', 'Phòng ngủ', 'Siêu thị'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 39',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c39_0', f: 'Dụng cụ đi dã ngoại?', b: 'Sổ, bút, kính lúp, ống nhòm, máy ảnh, vợt bắt bướm, vợt thuỷ sinh, lọ đựng mẫu, panh kẹp, nhãn' },
            { id: 'c39_1', f: 'Khi nào dùng kính lúp, ống nhòm?', b: 'Kính lúp: sinh vật nhỏ; ống nhòm: sinh vật ở xa' },
            { id: 'c39_2', f: 'Cách bắt côn trùng bay?', b: 'Dùng vợt bắt bướm, khoá vợt; loài có độc dùng panh kẹp' },
            { id: 'c39_3', f: 'Nhãn dán mẫu ghi gì?', b: 'Tên mẫu, địa điểm thu thập, môi trường sống, ngày lấy mẫu, học sinh lấy mẫu' }
          ]
        }
      ]
    }
  ]
};
