/* BÀI 3. SỬ DỤNG KÍNH LÚP – SGK KHTN 6 (Kết nối tri thức), trang 13–14
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai03 = {
  id: 'bai03',
  num: 3,
  title: 'Sử dụng kính lúp',
  chapter: 'Chương I',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 13–14',
  goals: ['Biết cách sử dụng kính lúp.', 'Biết cách bảo quản kính lúp.', 'Dùng kính lúp quan sát và mô tả gân của một chiếc lá.'],
  badge: { id: 'b3', icon: '🔍', name: 'Mắt thần kính lúp', desc: 'Hoàn thành [[5]] chặng chính của Bài 3' },
  stages: [
    {
      key: 'v2_what',
      name: 'Kính lúp là gì?',
      sub: 'Phóng to 3 đến 20 lần',
      icon: '🔍',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Tìm hiểu về kính lúp',
          slides: [
            {
              art: 'leafVein',
              cap: 'Nhìn gân lá qua kính lúp',
              title: '🔍 Muốn nhìn rõ vật nhỏ?',
              text: 'Chào {name}! Muốn nhìn rõ **dấu vân tay**, một con **bọ cánh cứng nhỏ** hay **gân của chiếc lá**, ta dùng **kính lúp**.',
              ask: { id: 'q3_use', q: 'Muốn quan sát rõ gân lá, em dùng dụng cụ nào?', options: ['Kính lúp', 'Thước kẻ', 'Nhiệt kế', 'Cân'], answer: 0 }
            },
            {
              art: 'magnifierTypes',
              cap: 'Hình 3.1: Một số loại kính lúp thông dụng',
              title: '🧐 Cấu tạo và các loại kính lúp',
              text: 'Kính lúp cầm tay là một **tấm kính có phần rìa mỏng hơn phần giữa**, có khung bảo vệ và tay cầm. Kính lúp phóng to ảnh của vật khoảng **từ 3 đến 20 lần**.',
              points: ['Kính lúp **cầm tay**: soi mẫu vải, xem tem.', 'Kính lúp **để bàn có đèn**: đọc chữ nhỏ trong sách.', 'Kính lúp **đeo mắt**: sửa chữa đồng hồ, vi mạch điện tử.'],
              ask: { id: 'q3_zoom', q: 'Kính lúp phóng to ảnh của vật khoảng:', options: ['Từ 3 đến 20 lần', 'Từ 40 đến 3000 lần', 'Đúng 2 lần', 'Hơn 10 000 lần'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Chọn kính lúp phù hợp',
          intro: 'Chạm vào từng công việc, rồi chọn **loại kính lúp** phù hợp nhất.',
          materials: ['Kính lúp cầm tay', 'Kính lúp để bàn có đèn', 'Kính lúp đeo mắt'],
          items: [
            { name: 'Đọc chữ nhỏ trong sách', icon: '📖', answer: 'Kính lúp để bàn có đèn' },
            { name: 'Sửa chữa đồng hồ', icon: '⌚', answer: 'Kính lúp đeo mắt' },
            { name: 'Soi mẫu vải', icon: '🧵', answer: 'Kính lúp cầm tay' }
          ],
          outro: 'Sửa đồng hồ cần **hai tay rảnh** nên dùng kính đeo mắt; đọc sách lâu nên dùng kính để bàn có đèn.'
        }
      ]
    },
    {
      key: 'v2_use',
      name: 'Cách dùng kính lúp',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Sử dụng kính lúp',
          slides: [
            {
              art: 'leafVein',
              cap: 'Dịch kính từ từ ra xa vật',
              title: '👀 Hai bước dùng kính lúp',
              text: '**Bước 1**: Đặt kính lúp **gần sát** vật mẫu, mắt nhìn vào mặt kính. **Bước 2**: **Từ từ dịch kính ra xa** vật cho đến khi nhìn thấy vật **rõ nét**.',
              ask: { id: 'q3_step', q: 'Đầu tiên, em đặt kính lúp ở đâu?', options: ['Gần sát vật mẫu', 'Thật xa vật mẫu', 'Sát mắt', 'Dưới vật mẫu'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'magnifier',
          title: 'Phòng thí nghiệm: kính lúp thần kì',
          intro: '**Kéo kính lúp** lên chiếc lá, trang sách, con kiến. Kéo thanh trượt để dịch kính **ra xa từ từ** cho rõ nét.',
          tasks: [
            { k: 'leaf', t: 'Nhìn rõ **gân lá**' },
            { k: 'text', t: 'Đọc được **dòng chữ bí mật** trên trang sách' },
            { k: 'ant', t: 'Nhìn rõ **con kiến nhỏ**' },
            { k: 'far', t: 'Thử dịch kính **xa quá** xem sao' }
          ],
          questions: [
            {
              id: 'q3_secret',
              q: 'Dòng chữ bí mật trên trang sách là gì?',
              options: ['Bông yêu khoa học tự nhiên', 'Bông thích ăn kẹo', 'Học vui mỗi ngày', 'Kính lúp rất đẹp'],
              answer: 0
            },
            { id: 'q3_far', q: 'Dịch kính lúp ra xa vật quá mức thì ảnh:', options: ['To hơn nhưng mờ đi', 'Nhỏ đi và rõ hơn', 'Không thay đổi', 'Biến mất ngay'], answer: 0 }
          ],
          outro: 'Em đã biết dùng kính lúp! Dịch kính **từ từ** đến khi ảnh rõ nét nhất thì dừng lại.'
        }
      ]
    },
    {
      key: 'v2_keep',
      name: 'Bảo quản kính lúp',
      sub: 'Giữ kính luôn sạch',
      icon: '🧽',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Bảo quản kính lúp',
          slides: [
            {
              art: 'magnifierTypes',
              cap: 'Giữ mặt kính sạch, không trầy xước',
              title: '🧽 Giữ kính lúp bền lâu',
              text: 'Để kính lúp luôn nhìn rõ:',
              points: ['**Lau chùi**, vệ sinh kính thường xuyên bằng **khăn mềm**.', 'Dùng **nước sạch** hoặc nước rửa kính chuyên dụng.', '**Không** để mặt kính tiếp xúc với vật **nhám, bẩn**.'],
              ask: { id: 'q3_clean', q: 'Nên lau kính lúp bằng gì?', options: ['Khăn mềm', 'Giấy nhám', 'Bàn chải sắt', 'Tay bẩn'], answer: 0 }
            },
            {
              art: 'inventions',
              cap: 'Em có biết?',
              title: '📱 Kính lúp điện tử',
              text: 'Một số **điện thoại thông minh** có phần mềm **kính lúp điện tử**, có thể phóng to ảnh lên đến **10 lần**.'
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Nên hay không nên?',
          intro: 'Kéo từng việc vào đúng thùng.',
          bins: [{ id: 'y', icon: '👍', name: 'Nên làm' }, { id: 'n', icon: '👎', name: 'Không nên' }],
          items: [
            { icon: '🧽', name: 'Lau kính bằng khăn mềm', bin: 'y' },
            { icon: '💧', name: 'Rửa bằng nước sạch', bin: 'y' },
            { icon: '📦', name: 'Cất kính vào hộp sau khi dùng', bin: 'y' },
            { icon: '🪨', name: 'Úp mặt kính xuống nền đá nhám', bin: 'n' },
            { icon: '🖐️', name: 'Sờ tay bẩn lên mặt kính', bin: 'n' },
            { icon: '🔨', name: 'Dùng kính để gõ đồ vật', bin: 'n' }
          ],
          outro: 'Bảo quản đúng cách thì kính lúp dùng được rất lâu.'
        }
      ]
    },
    {
      key: 'v2_apply',
      name: 'Kính lúp quanh em',
      sub: 'Dùng khi nào?',
      icon: '🐞',
      minutes: 3,
      steps: [
        {
          type: 'quiz',
          title: 'Kính lúp quanh em',
          questions: [
            { id: 'q3_a1', q: 'Vật nào nên dùng kính lúp để quan sát?', options: ['Con bọ cánh cứng nhỏ', 'Ngôi nhà', 'Cái cây to', 'Con voi'], answer: 0 },
            { id: 'q3_a2', q: 'Vật nào **không** cần kính lúp vẫn nhìn rõ?', options: ['Quả bóng đá', 'Dấu vân tay', 'Chữ trên con tem', 'Sợi vải'], answer: 0 },
            { id: 'q3_a3', q: 'Phần giữa của kính lúp so với phần rìa thì:', options: ['Dày hơn', 'Mỏng hơn', 'Bằng nhau', 'Bị khoét lỗ'], answer: 0 },
            { id: 'q3_a4', q: 'Thợ sửa đồng hồ thường dùng loại kính lúp nào?', options: ['Kính lúp đeo mắt', 'Kính lúp cầm tay rất to', 'Kính viễn vọng', 'Kính râm'], answer: 0 }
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
            { id: 'q3_c1', q: 'Kính lúp dùng để:', options: ['Quan sát các vật nhỏ', 'Đo nhiệt độ', 'Đo chiều dài', 'Cân vật'], answer: 0 },
            { id: 'q3_c2', q: 'Kính lúp phóng to ảnh của vật khoảng:', options: ['3 đến 20 lần', '40 đến 3000 lần', '100 lần trở lên', 'Không phóng to'], answer: 0 },
            { id: 'q3_c3', q: 'Kính lúp cầm tay là tấm kính có:', options: ['Phần rìa mỏng hơn phần giữa', 'Phần rìa dày hơn phần giữa', 'Hai mặt phẳng', 'Màu đen'], answer: 0 },
            { id: 'q3_c4', q: 'Bước đầu tiên khi dùng kính lúp:', options: ['Đặt kính gần sát vật mẫu', 'Đặt kính thật xa vật', 'Nhắm mắt lại', 'Lau kính bằng tay'], answer: 0 },
            {
              id: 'q3_c5',
              q: 'Sau khi đặt kính gần sát vật, ta:',
              options: ['Từ từ dịch kính ra xa đến khi thấy rõ nét', 'Đẩy kính sát hơn nữa', 'Lắc kính thật nhanh', 'Bỏ kính ra'],
              answer: 0
            },
            { id: 'q3_c6', q: 'Nên lau kính lúp bằng:', options: ['Khăn mềm', 'Giấy nhám', 'Bàn chải cứng', 'Đất cát'], answer: 0 },
            { id: 'q3_c7', q: 'Loại kính lúp phù hợp để đọc chữ nhỏ trong sách lâu:', options: ['Kính lúp để bàn có đèn', 'Kính lúp đeo mắt', 'Kính bơi', 'Ống nhòm'], answer: 0 },
            { id: 'q3_c8', q: 'Không nên để mặt kính lúp:', options: ['Tiếp xúc với vật nhám, bẩn', 'Trong hộp', 'Sạch sẽ', 'Khô ráo'], answer: 0 },
            { id: 'q3_c9', q: 'Dịch kính lúp ra xa vật quá mức, ảnh sẽ:', options: ['Mờ đi', 'Rõ nét hơn', 'Biến thành màu đỏ', 'Không đổi'], answer: 0 },
            { id: 'q3_c10', q: 'Kính lúp điện tử trên điện thoại có thể phóng to khoảng:', options: ['10 lần', '3000 lần', '1 lần', '1 triệu lần'], answer: 0 },
            {
              id: 'q3_c11',
              q: 'Muốn quan sát tế bào lá cây, kính lúp có đủ không?',
              options: ['Không, cần kính hiển vi', 'Có, nhìn rất rõ', 'Chỉ cần mắt thường', 'Dùng thước'],
              answer: 0
            },
            { id: 'q3_c12', q: 'Kính lúp được dùng trong:', options: ['Học tập, đọc sách, sửa đồng hồ, xem tem', 'Nấu ăn', 'Đo nhiệt độ', 'Chạy bộ'], answer: 0 }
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
            ['Kính lúp', 'Phóng to 3 đến 20 lần'],
            ['Bước 1', 'Đặt kính gần sát vật'],
            ['Bước 2', 'Dịch kính ra xa đến khi rõ'],
            ['Khăn mềm', 'Lau kính'],
            ['Kính đeo mắt', 'Sửa đồng hồ'],
            ['Kính để bàn có đèn', 'Đọc chữ nhỏ']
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
          title: 'Vẽ gân lá',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'leaf',
              name: '🍃 Chiếc lá',
              hint: 'Tô màu chiếc lá và vẽ thêm các gân nhỏ em thấy qua kính lúp.',
              shapes: [{ p: 'M200 620 Q260 160 760 100 Q700 560 200 620 Z' }, { p: 'M200 620 Q480 360 760 100' }, { c: [700, 560, 90] }, { l: [760, 620, 860, 700] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q3_c1_draw', q: 'Kính lúp dùng để:', options: ['Quan sát các vật nhỏ', 'Đo nhiệt độ', 'Đo chiều dài', 'Cân vật'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 3',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c3_0', f: 'Kính lúp dùng để làm gì?', b: 'Quan sát các vật nhỏ, phóng to ảnh khoảng 3 đến 20 lần' },
            { id: 'c3_1', f: 'Cách dùng kính lúp?', b: 'Đặt kính gần sát vật, mắt nhìn vào mặt kính, từ từ dịch kính ra xa đến khi rõ nét' },
            { id: 'c3_2', f: 'Bảo quản kính lúp thế nào?', b: 'Lau bằng khăn mềm, dùng nước sạch, không để mặt kính chạm vật nhám, bẩn' },
            { id: 'c3_3', f: 'Ba loại kính lúp thông dụng?', b: 'Cầm tay, để bàn có đèn, đeo mắt' }
          ]
        }
      ]
    }
  ]
};
