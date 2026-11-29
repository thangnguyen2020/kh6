/* BÀI 25. HỆ THỐNG PHÂN LOẠI SINH VẬT – SGK KHTN 6 (Kết nối tri thức), trang 86–89
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai25 = {
  id: 'bai25',
  num: 25,
  title: 'Hệ thống phân loại sinh vật',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 86–89',
  goals: ['Nêu được sự cần thiết của việc phân loại thế giới sống.', 'Phân biệt được các đơn vị phân loại sinh vật.', 'Nhận biết được năm giới sinh vật và lấy được ví dụ minh hoạ.'],
  badge: { id: 'b25', icon: '🗂️', name: 'Thủ thư sự sống', desc: 'Hoàn thành [[5]] chặng chính của Bài 25' },
  stages: [
    {
      key: 'v2_why',
      name: 'Vì sao cần phân loại?',
      sub: 'Như xếp sách trong thư viện',
      icon: '📚',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Sự cần thiết của phân loại thế giới sống',
          slides: [
            {
              art: 'library',
              cap: 'Sách được xếp theo từng nhóm',
              title: '📚 Thư viện sự sống',
              text: 'Chào {name}! Vào hiệu sách, em dễ tìm cuốn sách cần vì sách đã được **xếp thành từng nhóm**. Thế giới sống có hàng triệu loài, nên cũng cần được **sắp xếp** như vậy.',
              ask: {
                id: 'q25_lib',
                q: 'Vì sao trong thư viện tìm sách lại dễ?',
                options: ['Vì sách được xếp theo từng nhóm', 'Vì sách rất ít', 'Vì sách đều giống nhau', 'Vì sách để lộn xộn'],
                answer: 0
              }
            },
            {
              art: 'kingdoms',
              cap: 'Sinh vật được xếp thành từng nhóm',
              title: '🗂️ Phân loại thế giới sống',
              text: '**Phân loại** là sắp xếp sinh vật vào một hệ thống theo **trật tự** nhất định dựa vào **đặc điểm** cơ thể.',
              points: ['Giúp **gọi đúng tên** sinh vật.', 'Giúp **xác định vị trí** của loài, **dễ tìm** chúng.', 'Thấy được sự **giống, khác nhau** và **mối quan hệ** giữa các nhóm sinh vật.'],
              ask: {
                id: 'q25_why',
                q: 'Phân loại thế giới sống giúp ích gì?',
                options: ['Dễ xác định vị trí và tìm ra loài', 'Làm cho sinh vật lớn nhanh', 'Làm sinh vật đẹp hơn', 'Không giúp ích gì'],
                answer: 0
              }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_units',
      name: 'Bảy đơn vị phân loại',
      sub: 'Giới đến loài',
      icon: '🪜',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Các đơn vị phân loại',
          slides: [
            {
              art: 'taxLadder',
              cap: 'Hình 25.1: Các bậc phân loại',
              title: '🪜 Từ lớn đến nhỏ',
              text: 'Có **bảy** đơn vị phân loại, từ **lớn nhất đến nhỏ nhất**: **giới, ngành, lớp, bộ, họ, chi (giống), loài**. Ở thực vật gọi là "chi", ở động vật gọi là "giống".',
              ask: { id: 'q25_small', q: 'Đơn vị phân loại **nhỏ nhất** là:', options: ['Loài', 'Giới', 'Ngành', 'Họ'], answer: 0 }
            },
            {
              art: 'lionTax',
              cap: 'Hình 25.2: Sơ đồ phân loại sư tử',
              title: '🦁 Ví dụ: con sư tử',
              text: 'Sư tử thuộc: giới **Động vật**, ngành **Dây sống**, lớp **Động vật có vú**, bộ **Ăn thịt**, họ **Mèo**, chi **Báo**, loài **Sư tử**.',
              ask: { id: 'q25_lion', q: 'Sư tử thuộc **họ** nào?', options: ['Họ Mèo', 'Họ Chó', 'Họ Gấu', 'Họ Báo'], answer: 0 }
            },
            {
              art: 'beeName',
              cap: 'Hình 25.3: Ong mật châu Á',
              title: '🐝 Tên địa phương và tên khoa học',
              text: 'Mỗi loài có **tên địa phương** (gọi theo từng vùng) và **tên khoa học** (dùng chung trên thế giới). Tên khoa học gồm **hai phần**: **tên giống (chi)** viết hoa chữ đầu, rồi đến **tên loài**, viết nghiêng.',
              ask: { id: 'q25_name', q: 'Tên khoa học của một loài gồm mấy phần?', options: ['Hai phần: tên giống và tên loài', 'Một phần', 'Ba phần', 'Bảy phần'], answer: 0 }
            }
          ]
        },
        {
          type: 'order',
          id: 'q25_ranks',
          title: 'Xếp đơn vị phân loại',
          intro: 'Chạm theo thứ tự từ **lớn nhất đến nhỏ nhất**.',
          items: ['Giới', 'Ngành', 'Lớp', 'Bộ', 'Họ', 'Chi (giống)', 'Loài'],
          outro: 'Mẹo nhớ: "**Giới – Ngành – Lớp – Bộ – Họ – Chi – Loài**". Đọc to [[3]] lần nhé!'
        },
        {
          type: 'order',
          id: 'q25_lion',
          title: 'Đường về nhà của sư tử (Hình [[25.2]])',
          intro: 'Xếp vị trí của loài sư tử từ giới đến loài.',
          items: ['Giới Động vật', 'Ngành Dây sống', 'Lớp Động vật có vú', 'Bộ Ăn thịt', 'Họ Mèo', 'Chi Báo', 'Loài Sư tử'],
          outro: 'Còn hoa li thuộc giới **Thực vật**, ngành **Thực vật có hoa**, lớp **Thực vật một lá mầm**, bộ **Hành**, họ **Bách hợp**, chi **Loa kèn**.'
        }
      ]
    },
    {
      key: 'v2_kingdoms',
      name: 'Năm giới sinh vật',
      sub: 'Khởi sinh đến Động vật',
      icon: '🌍',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Các giới sinh vật',
          slides: [
            {
              art: 'kingdoms',
              cap: 'Hình 25.4: Năm giới sinh vật',
              title: '🌍 Năm giới',
              text: 'Sinh vật được chia thành **năm giới**: **Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật**.',
              points: ['**Khởi sinh**: đơn bào, nhân sơ (vi khuẩn).', '**Nguyên sinh**: phần lớn đơn bào, nhân thực (trùng biến hình, tảo).', '**Nấm**: đơn bào hoặc đa bào, nhân thực (nấm men, nấm rơm).', '**Thực vật**: đa bào, nhân thực, tự tạo chất dinh dưỡng (lúa, hoa).', '**Động vật**: đa bào, nhân thực, lấy thức ăn có sẵn (sư tử, ong).'],
              ask: { id: 'q25_kg', q: 'Vi khuẩn thuộc giới nào?', options: ['Khởi sinh', 'Nguyên sinh', 'Nấm', 'Động vật'], answer: 0 }
            }
          ]
        },
        {
          type: 'flipCards',
          title: '[[5]] giới sinh vật (Hình [[25.4]])',
          intro: 'Lật từng thẻ để xem đặc điểm của mỗi giới!',
          cards: [
            { name: 'Khởi sinh', icon: '🦠', props: 'Cơ thể đơn bào, nhân sơ.', uses: 'Ví dụ: vi khuẩn.' },
            { name: 'Nguyên sinh', icon: '🫧', props: 'Phần lớn là cơ thể đơn bào, nhân thực.', uses: 'Ví dụ: trùng biến hình, tảo.' },
            { name: 'Nấm', icon: '🍄', props: 'Cơ thể đơn bào hoặc đa bào, nhân thực.', uses: 'Ví dụ: nấm men, nấm rơm.' },
            { name: 'Thực vật', icon: '🌳', props: 'Cơ thể đa bào, nhân thực.', uses: 'Ví dụ: cây lúa, hoa li.' },
            { name: 'Động vật', icon: '🦁', props: 'Cơ thể đa bào, nhân thực.', uses: 'Ví dụ: sư tử, ong mật.' }
          ]
        },
        {
          type: 'sortBins',
          title: 'Xếp vào giới (Hình [[25.5]])',
          intro: 'Kéo từng loài vào đúng **giới** của nó.',
          bins: [{ id: 'nam', icon: '🍄', name: 'Giới Nấm' }, { id: 'tv', icon: '🌳', name: 'Giới Thực vật' }, { id: 'dv', icon: '🦁', name: 'Giới Động vật' }],
          items: [
            { icon: '🍄', name: 'Nấm rơm', bin: 'nam' },
            { icon: '🍞', name: 'Nấm men', bin: 'nam' },
            { icon: '🌾', name: 'Cây lúa', bin: 'tv' },
            { icon: '🌻', name: 'Hoa hướng dương', bin: 'tv' },
            { icon: '🌵', name: 'Xương rồng', bin: 'tv' },
            { icon: '🐝', name: 'Ong mật', bin: 'dv' },
            { icon: '🐟', name: 'Con cá', bin: 'dv' },
            { icon: '🦁', name: 'Sư tử', bin: 'dv' }
          ],
          outro: 'Em dựa vào đặc điểm của từng loài để xếp chúng vào các giới khác nhau. Giỏi lắm!'
        }
      ]
    },
    {
      key: 'v2_apply',
      name: 'Vận dụng',
      sub: 'Xếp đúng chỗ',
      icon: '🔎',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Vận dụng',
          slides: [
            {
              art: 'kingdoms',
              opt: { only: 2 },
              cap: 'Nấm không phải thực vật',
              title: '🍄 Nấm có phải là cây?',
              text: '"Cây" nấm mọc ở đất như cây cỏ, nhưng nấm **không có màu xanh**, **không tự tạo** chất dinh dưỡng được nên được xếp vào **giới Nấm**, không phải giới Thực vật.',
              ask: { id: 'q25_mush', q: 'Nấm rơm thuộc giới nào?', options: ['Giới Nấm', 'Giới Thực vật', 'Giới Động vật', 'Giới Khởi sinh'], answer: 0 }
            },
            {
              art: 'taxLadder',
              cap: 'Ôn nhanh',
              title: '🧠 Nhớ thứ tự',
              text: 'Mẹo nhớ thứ tự: **Giới – Ngành – Lớp – Bộ – Họ – Chi – Loài**. Càng xuống dưới, nhóm càng **nhỏ** và các sinh vật càng **giống nhau**.',
              ask: { id: 'q25_after', q: 'Đơn vị nào đứng **ngay sau "Lớp"**?', options: ['Bộ', 'Họ', 'Ngành', 'Loài'], answer: 0 }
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
            { id: 'q25_7', q: 'Có bao nhiêu đơn vị phân loại từ giới đến loài?', options: ['[[5]]', '[[6]]', '[[7]]', '[[8]]'], answer: 2 },
            { id: 'q25_5', q: 'Hệ thống phân loại gồm bao nhiêu giới?', options: ['[[2]]', '[[3]]', '[[5]]', '[[7]]'], answer: 2 },
            { id: 'q25_1969', q: 'Hệ thống năm giới được đề xuất năm nào?', options: ['[[1742]]', '[[1969]]', '[[1999]]', '[[1869]]'], answer: 1 },
            { id: 'q25_2m', q: 'Khoảng bao nhiêu loài sinh vật đã được đặt tên khoa học?', options: ['Gần [[2]] triệu', 'Gần [[2]] nghìn', 'Gần [[200]]', 'Gần [[20]]'], answer: 0 },
            { id: 'q25_smallest', q: 'Đơn vị phân loại **nhỏ nhất** là:', options: ['Loài', 'Giới', 'Ngành', 'Lớp'], answer: 0 },
            { id: 'q25_after_lop', q: 'Sau **lớp** là đơn vị nào?', options: ['Bộ', 'Họ', 'Ngành', 'Loài'], answer: 0 },
            { id: 'q25_monera', q: 'Giới nào gồm cơ thể đơn bào, **nhân sơ**?', options: ['Khởi sinh', 'Nấm', 'Thực vật', 'Động vật'], answer: 0 },
            { id: 'q25_lion_fam', q: 'Sư tử thuộc họ nào?', options: ['Họ Mèo', 'Họ Chó', 'Họ Bách hợp', 'Họ Ong'], answer: 0 },
            { id: 'q25_name2', q: 'Tên khoa học của loài gồm mấy phần?', options: ['[[1]]', '[[2]]', '[[3]]', '[[4]]'], answer: 1 },
            {
              id: 'q25_old',
              q: 'Trước đây sinh vật chỉ được chia thành mấy giới?',
              options: ['[[2]] giới', '[[5]] giới', '[[10]] giới', '[[1]] giới'],
              answer: 0,
              explain: 'Trước đây chỉ có [[2]] giới: Thực vật và Động vật.'
            },
            { id: 'q25_why', q: 'Phân loại giúp:', options: ['Xác định vị trí và dễ tìm loài', 'Làm loài biến mất', 'Đổi màu sinh vật', 'Tăng số loài'], answer: 0 }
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
          intro: 'Tìm đúng đôi **giới** và **đặc điểm**!',
          pairs: [
            ['Khởi sinh', 'Đơn bào, nhân sơ'],
            ['Nguyên sinh', 'Phần lớn đơn bào, nhân thực'],
            ['Nấm', 'Đơn bào hoặc đa bào, nhân thực'],
            ['Thực vật', 'Cây lúa, hoa li'],
            ['Động vật', 'Sư tử, ong mật'],
            ['Loài', 'Đơn vị nhỏ nhất']
          ]
        }
      ]
    },
    {
      key: 'v2_draw',
      bonus: true,
      name: 'Góc họa sĩ',
      sub: 'Vẽ năm giới',
      icon: '🎨',
      minutes: 5,
      steps: [
        {
          type: 'draw',
          title: 'Vẽ năm giới',
          intro: 'Chọn một tranh để vẽ nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'kingdoms',
              name: '🌍 5 giới sinh vật',
              hint: 'Vẽ vào mỗi vòng tròn một sinh vật thuộc giới đó.',
              shapes: [
                { c: [170, 210, 120, 'Khởi sinh'] },
                { c: [480, 210, 120, 'Nguyên sinh'] },
                { c: [790, 210, 120, 'Nấm'] },
                { c: [320, 540, 120, 'Thực vật'] },
                { c: [640, 540, 120, 'Động vật'] }
              ]
            },
            {
              id: 'tower',
              name: '🗼 Tháp phân loại',
              hint: 'Tô mỗi tầng một màu, từ Giới rộng nhất đến Loài nhỏ nhất.',
              shapes: [
                { b: [80, 610, 800, 80, 'Giới'] },
                { b: [140, 525, 680, 80, 'Ngành'] },
                { b: [200, 440, 560, 80, 'Lớp'] },
                { b: [260, 355, 440, 80, 'Bộ'] },
                { b: [320, 270, 320, 80, 'Họ'] },
                { b: [370, 185, 220, 80, 'Chi'] },
                { b: [410, 100, 140, 80, 'Loài'] }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ con vật em thích và ghi tên giới của nó.' }
          ],
          after: { id: 'q25_largest', q: 'Đơn vị phân loại **lớn nhất** là:', options: ['Giới', 'Loài', 'Họ', 'Bộ'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 25',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c25_def', f: 'Phân loại sinh học là gì?', b: 'Sắp xếp sinh vật có đặc điểm chung vào từng nhóm theo thứ tự nhất định' },
            { id: 'c25_ranks', f: '[[7]] đơn vị phân loại từ lớn đến nhỏ?', b: 'Giới → Ngành → Lớp → Bộ → Họ → Chi (giống) → Loài' },
            { id: 'c25_5', f: '[[5]] giới sinh vật?', b: 'Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật' },
            { id: 'c25_monera', f: 'Giới Khởi sinh có đặc điểm gì?', b: 'Đơn bào, nhân sơ' },
            { id: 'c25_names', f: 'Mỗi loài có mấy cách gọi tên?', b: '[[2]]: tên địa phương và tên khoa học' },
            { id: 'c25_lion', f: 'Sư tử thuộc lớp và họ nào?', b: 'Lớp Động vật có vú · Họ Mèo' },
            { id: 'c25_1969', f: 'Hệ thống năm giới có từ năm nào?', b: '[[1969]]' },
            { id: 'c25_gc', f: '"Chi" và "giống" khác nhau thế nào?', b: 'Ở động vật gọi là giống, ở thực vật gọi là chi' }
          ]
        }
      ]
    }
  ]
};
