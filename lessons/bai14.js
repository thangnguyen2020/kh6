/* BÀI 14. MỘT SỐ NHIÊN LIỆU – SGK KHTN 6 (Kết nối tri thức), trang 50–51
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai14 = {
  id: 'bai14',
  num: 14,
  title: 'Một số nhiên liệu',
  chapter: 'Chương III',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 50–51',
  goals: ['Trình bày được tính chất và ứng dụng của một số nhiên liệu.', 'Đề xuất phương án tìm hiểu, thu thập dữ liệu, thảo luận, so sánh để rút ra tính chất của một số nhiên liệu.', 'Nêu được cách sử dụng nhiên liệu an toàn, hiệu quả, đảm bảo sự phát triển bền vững.'],
  badge: { id: 'b14', icon: '🔥', name: 'Người giữ lửa', desc: 'Hoàn thành [[5]] chặng chính của Bài 14' },
  stages: [
    {
      key: 'v2_what',
      name: 'Nhiên liệu là gì?',
      sub: 'Rắn, lỏng, khí',
      icon: '🔥',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Một số nhiên liệu',
          slides: [
            {
              art: 'gasStove',
              cap: 'Bếp gas đang cháy',
              title: '🔥 Nhiên liệu là gì?',
              text: 'Chào {name}! **Nhiên liệu** là những chất **cháy được** và khi cháy **toả nhiều nhiệt**: gỗ, than, dầu mỏ, khí đốt, xăng... Nhiệt dùng để sưởi ấm, nấu ăn, chạy động cơ, phát điện.',
              ask: { id: 'q14_def', q: 'Nhiên liệu là những chất:', options: ['Cháy được và toả nhiều nhiệt', 'Không cháy được', 'Dùng để ăn', 'Dùng để xây nhà'], answer: 0 }
            },
            {
              art: 'fuels3',
              cap: 'Ba thể của nhiên liệu',
              title: '🧊💧💨 Ba thể của nhiên liệu',
              text: 'Nhiên liệu có thể ở thể **rắn** (than đá, gỗ), thể **lỏng** (xăng, dầu hoả), thể **khí** (khí đốt, khí gas).',
              ask: { id: 'q14_state', q: 'Xăng là nhiên liệu ở thể nào?', options: ['Lỏng', 'Rắn', 'Khí', 'Không có thể nào'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Nhiên liệu này ở thể nào?',
          intro: 'Chạm vào từng nhiên liệu, rồi chọn **thể** của nó.',
          materials: ['Rắn', 'Lỏng', 'Khí'],
          items: [
            { name: 'Than đá', icon: '⚫', answer: 'Rắn' },
            { name: 'Gỗ', icon: '🪵', answer: 'Rắn' },
            { name: 'Xăng', icon: '⛽', answer: 'Lỏng' },
            { name: 'Dầu hoả', icon: '🪔', answer: 'Lỏng' },
            { name: 'Khí đốt (gas)', icon: '🔥', answer: 'Khí' }
          ],
          outro: 'Hầu hết nhiên liệu **nhẹ hơn nước** (trừ than đá) và **không tan trong nước** (trừ cồn).'
        }
      ]
    },
    {
      key: 'v2_props',
      name: 'Tính chất của nhiên liệu',
      sub: 'Dễ cháy, toả nhiệt, mùi',
      icon: '🧪',
      minutes: 5,
      steps: [
        {
          type: 'labSteps',
          title: 'Tìm hiểu tính chất của nhiên liệu',
          intro: 'Quan sát việc dùng nhiên liệu hằng ngày. Bấm từng việc để xem Bông giải thích. Nhớ: chỉ làm khi có người lớn!',
          scene: '🍳',
          actions: [
            { icon: '🔥', btn: 'Bật bếp gas', art: '🍳', fx: 'fire', text: 'Bật bếp gas, lửa bắt ngay: khí gas **rất dễ bắt lửa**.', short: 'Gas rất dễ bắt lửa' },
            { icon: '🪔', btn: 'Châm đèn dầu', art: '🪔', fx: 'fire', text: 'Châm đèn dầu: dầu hoả cháy được, lửa cháy qua bấc đèn.', short: 'Dầu hoả cháy được' },
            { icon: '⚫', btn: 'Nhóm than củi', art: '⚫', fx: 'smell', text: 'Than củi khó bắt lửa hơn gas, phải nhóm một lúc mới cháy.', short: 'Than khó bắt lửa hơn' },
            {
              icon: '⛽',
              btn: 'Mở nắp bình xăng',
              art: '⛽',
              fx: 'smell',
              text: 'Mở nắp bình xăng, ngửi thấy **mùi đặc trưng**: xăng dễ bay hơi nên mùi bay ra ngoài.',
              short: 'Có mùi đặc trưng'
            }
          ],
          question: { id: 'q14_fire', q: 'Nhiên liệu nào trong các nhiên liệu trên **dễ bắt lửa nhất**?', options: ['Khí gas', 'Than củi', 'Gỗ ướt', 'Than đá'], answer: 0 },
          outro: 'Hiểu tính chất nhiên liệu giúp em **dùng an toàn** và biết **dập tắt** đám cháy. Khi đun nấu, đun xong phải tắt bếp, không để gas, xăng gần lửa.'
        },
        {
          type: 'flipCards',
          title: 'Nhiên liệu dùng để làm gì?',
          intro: 'Lật từng thẻ để xem ứng dụng!',
          cards: [
            { name: 'Dầu hoả', icon: '🪔', props: 'Nhiên liệu lỏng, thu được khi chưng cất dầu thô.', uses: 'Đèn dầu hoả.' },
            { name: 'Gỗ', icon: '🪵', props: 'Nhiên liệu rắn.', uses: 'Đun nấu, sưởi ấm.' },
            { name: 'Xăng', icon: '🚗', props: 'Nhiên liệu lỏng, nhẹ hơn nước.', uses: 'Chạy động cơ ô tô, xe máy.' },
            { name: 'Than đá', icon: '⚫', props: 'Nhiên liệu rắn, nặng hơn nước, chứa nhiều tạp chất.', uses: 'Đun nấu, phát điện. Khi cháy sinh nhiều chất độc, gây ô nhiễm nhất.' },
            { name: 'Khí thiên nhiên', icon: '🔥', props: 'Nhiên liệu khí, có cùng dầu mỏ trong mỏ dầu.', uses: 'Bếp gas, phát điện.' },
            { name: '"Đá cháy"', icon: '🧊', props: 'Methane hydrate, hình thành ở áp suất cao, nhiệt độ thấp.', uses: 'Có rất nhiều ở sâu dưới biển Bắc Cực.' }
          ]
        }
      ]
    },
    {
      key: 'v2_fossil',
      name: 'Nhiên liệu hoá thạch',
      sub: 'Than đá, dầu mỏ, khí tự nhiên',
      icon: '⛽',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Nhiên liệu hoá thạch',
          slides: [
            {
              art: 'fossil',
              cap: 'Các lớp đất đá vùi lấp xác sinh vật',
              title: '⏳ Hình thành hàng triệu năm',
              text: '**Than đá, dầu mỏ, khí tự nhiên** là **nhiên liệu hoá thạch**. Chúng được tạo thành cách đây **hàng triệu năm** từ xác sinh vật bị vùi lấp, phân huỷ ở nơi không có oxygen.',
              points: ['Than đá: thể rắn, nhiều ở **Quảng Ninh**.', 'Dầu mỏ: thể lỏng, mỏ dầu lớn ở **biển Đông** (Bạch Hổ).', 'Khí tự nhiên: thể khí, có cùng dầu mỏ.', 'Dễ cháy, toả nhiều nhiệt: dùng cho nhà máy điện, xe cộ, đun nấu.'],
              ask: {
                id: 'q14_fossil',
                q: 'Nhóm nào gồm toàn nhiên liệu hoá thạch?',
                options: ['Than đá, dầu mỏ, khí tự nhiên', 'Gỗ, rơm, củi', 'Xăng, gỗ, than củi', 'Cồn, gỗ, khí gas'],
                answer: 0
              }
            },
            {
              art: 'fossil',
              cap: 'Không tái tạo được trong thời gian ngắn',
              title: '♻️ Sẽ cạn dần',
              text: 'Nhiên liệu hoá thạch **không tái tạo** và sẽ cạn dần. Khi đốt còn sinh khí thải gây **ô nhiễm**. Con người đang dùng **năng lượng tái tạo**: thuỷ điện, gió, mặt trời, địa nhiệt, năng lượng sinh học.',
              ask: { id: 'q14_renew', q: 'Nguồn năng lượng nào là **tái tạo**?', options: ['Năng lượng mặt trời', 'Than đá', 'Dầu mỏ', 'Khí tự nhiên'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_safe',
      name: 'Dùng nhiên liệu an toàn',
      sub: 'Nên làm, nên tránh, mùi gas',
      icon: '🧯',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Sử dụng nhiên liệu an toàn, hiệu quả',
          slides: [
            {
              art: 'gasStove',
              cap: 'Bếp gas an toàn',
              title: '✅ Việc nên làm',
              text: 'Để dùng nhiên liệu an toàn, hiệu quả:',
              points: ['**Khoá van gas** sau khi nấu xong.', 'Điều chỉnh lửa vừa phải, đun nấu tiết kiệm.', 'Để bình gas, xăng **xa nguồn lửa**, nơi thoáng mát.', 'Kiểm tra định kì bếp, dây dẫn gas.'],
              ask: {
                id: 'q14_do',
                q: 'Việc nào **nên làm**?',
                options: ['Khoá van gas sau khi nấu xong', 'Để xăng cạnh bếp lửa', 'Đun than trong phòng kín', 'Để trẻ nhỏ nghịch bếp gas'],
                answer: 0
              }
            },
            {
              art: 'gasStove',
              opt: { leak: true },
              cap: 'Khi gas bị rò rỉ',
              title: '👃 Vì sao gas có mùi?',
              text: 'Khí gas vốn **không màu, không mùi**. Nhà sản xuất pha thêm chất có **mùi đặc trưng** (như mùi tỏi, hành) để khi gas **rò rỉ** ta ngửi thấy ngay và xử lí, tránh **cháy nổ**.',
              points: ['Ngửi thấy mùi gas: **khoá van**, mở cửa cho thoáng.', '**Không** bật lửa, **không** bật tắt công tắc điện.', 'Báo ngay cho người lớn.'],
              ask: {
                id: 'q14_smell',
                q: 'Vì sao trong bình gas có pha chất tạo mùi?',
                options: ['Để dễ phát hiện khi gas bị rò rỉ', 'Để gas cháy to hơn', 'Để thức ăn thơm', 'Để gas rẻ hơn'],
                answer: 0
              }
            },
            {
              art: 'fuels3',
              cap: 'Nhiên liệu nguy hiểm nếu dùng sai',
              title: '⛔ Việc nên tránh',
              text: 'Những việc **nên tránh**:',
              points: ['Đun bếp than trong **phòng kín** (sinh khí độc).', 'Để xăng, dầu, gas **gần lửa**.', 'Dùng bật lửa để **tìm chỗ rò gas**.'],
              ask: {
                id: 'q14_avoid',
                q: 'Vì sao không được đun bếp than trong phòng kín?',
                options: ['Vì sinh khí độc, nguy hiểm', 'Vì than không cháy', 'Vì phòng sẽ lạnh', 'Vì tốn diện tích'],
                answer: 0
              }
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
            { id: 'q14_3', q: 'Nhiên liệu tồn tại ở mấy thể?', options: ['[[2]]', '[[3]]', '[[4]]', '[[1]]'], answer: 1, explain: 'Rắn, lỏng, khí: [[3]] thể.' },
            { id: 'q14_heavy', q: 'Nhiên liệu nào **nặng hơn nước**?', options: ['Than đá', 'Xăng', 'Dầu hoả', 'Khí gas'], answer: 0 },
            { id: 'q14_alcohol', q: 'Nhiên liệu nào **tan trong nước**?', options: ['Cồn', 'Xăng', 'Dầu hoả', 'Than đá'], answer: 0 },
            { id: 'q14_years', q: 'Than đá, dầu mỏ được tạo thành cách đây bao lâu?', options: ['Hàng triệu năm', 'Vài năm', 'Một trăm năm', 'Một ngày'], answer: 0 },
            { id: 'q14_qn', q: 'Than đá ở nước ta tập trung nhiều nhất ở tỉnh nào?', options: ['Quảng Ninh', 'Cà Mau', 'Lâm Đồng', 'Hà Giang'], answer: 0 },
            { id: 'q14_oil', q: 'Mỏ dầu Bạch Hổ, Lan Tây nằm ở đâu?', options: ['Biển Đông', 'Quảng Ninh', 'Tây Nguyên', 'Hồ Tây'], answer: 0 },
            { id: 'q14_pollute', q: 'Nhiên liệu hoá thạch nào gây ô nhiễm nhất?', options: ['Than đá', 'Khí thiên nhiên', 'Gió', 'Mặt trời'], answer: 0 },
            { id: 'q14_distill', q: 'Chưng cất dầu thô thu được:', options: ['Dầu hoả, xăng, khí đốt', 'Than đá, gỗ', 'Nước, muối', 'Gang, thép'], answer: 0 },
            { id: 'q14_ice', q: '"Đá cháy" có rất nhiều ở đâu?', options: ['Sâu dưới biển Bắc Cực', 'Trên núi lửa', 'Trong rừng', 'Trên Mặt Trăng'], answer: 0 },
            { id: 'q14_solid', q: 'Nhiên liệu nào ở thể **rắn**?', options: ['Gỗ', 'Xăng', 'Khí gas', 'Dầu hoả'], answer: 0 },
            { id: 'q14_use', q: 'Nhiệt toả ra khi đốt nhiên liệu **không** dùng để:', options: ['Làm đông đá', 'Sưởi ấm', 'Nấu ăn', 'Phát điện'], answer: 0 },
            {
              id: 'q14_safe',
              q: 'Cách dùng nhiên liệu an toàn, tiết kiệm:',
              options: ['Đun xong tắt bếp ngay', 'Để bình gas gần lửa', 'Để bếp cháy khi không nấu', 'Cất xăng trong bếp'],
              answer: 0
            }
          ]
        }
      ]
    },
    {
      key: 'v2_game',
      bonus: true,
      name: 'Tái tạo hay không?',
      sub: 'Phân loại nguồn năng lượng',
      icon: '🌞',
      minutes: 3,
      steps: [
        {
          type: 'sortBins',
          title: 'Tái tạo hay không tái tạo?',
          intro: 'Kéo từng nguồn năng lượng vào đúng thùng!',
          bins: [{ id: 'hoa', icon: '🛢️', name: 'Nhiên liệu hoá thạch (không tái tạo)' }, { id: 'tai', icon: '♻️', name: 'Năng lượng tái tạo' }],
          items: [
            { icon: '⚫', name: 'Than đá', bin: 'hoa' },
            { icon: '🛢️', name: 'Dầu mỏ', bin: 'hoa' },
            { icon: '🔥', name: 'Khí thiên nhiên', bin: 'hoa' },
            { icon: '☀️', name: 'Mặt trời', bin: 'tai' },
            { icon: '🌬️', name: 'Gió', bin: 'tai' },
            { icon: '💧', name: 'Thuỷ điện', bin: 'tai' },
            { icon: '🌋', name: 'Địa nhiệt', bin: 'tai' }
          ],
          outro: 'Nhiên liệu hoá thạch phải mất **hàng triệu năm** để hình thành, nên cần dùng **tiết kiệm** và tìm nguồn năng lượng thay thế.'
        }
      ]
    },
    {
      key: 'v2_draw',
      bonus: true,
      name: 'Góc họa sĩ',
      sub: 'Vẽ nhiên liệu',
      icon: '🎨',
      minutes: 5,
      steps: [
        {
          type: 'draw',
          title: 'Vẽ nhiên liệu',
          intro: 'Chọn một tranh để vẽ nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'states',
              name: '🔥 3 thể nhiên liệu',
              hint: 'Vẽ vào mỗi ô một nhiên liệu đúng thể: rắn, lỏng, khí.',
              shapes: [{ b: [40, 120, 280, 480, 'Rắn'] }, { b: [340, 120, 280, 480, 'Lỏng'] }, { b: [640, 120, 280, 480, 'Khí'] }]
            },
            {
              id: 'renew',
              name: '☀️ Năng lượng xanh',
              hint: 'Tô màu ông mặt trời, tấm pin và cối xay gió.',
              shapes: [
                { c: [180, 160, 80] },
                { p: 'M80 520 L300 420 L340 470 L120 570 Z' },
                { l: [700, 600, 700, 260] },
                { p: 'M700 260 L700 100 L730 250 Z M700 260 L840 330 L710 280 Z M700 260 L560 330 L690 280 Z' },
                { l: [40, 620, 920, 620] }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ gia đình em đun nấu an toàn, tiết kiệm.' }
          ],
          after: {
            id: 'q14_def',
            q: 'Nhiên liệu là gì?',
            options: ['Chất cháy được và khi cháy toả nhiều nhiệt', 'Chất không cháy được', 'Chất chỉ có ở thể lỏng', 'Chất làm mát'],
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
          title: 'Thẻ ghi nhớ Bài 14',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c14_def', f: 'Nhiên liệu là gì?', b: 'Chất cháy được và khi cháy toả nhiều nhiệt' },
            { id: 'c14_states', f: '[[3]] thể của nhiên liệu và ví dụ?', b: 'Rắn: than đá, gỗ · Lỏng: xăng, dầu hoả · Khí: khí đốt' },
            { id: 'c14_water', f: 'Nhiên liệu với nước?', b: 'Hầu hết nhẹ hơn nước (trừ than đá), không tan trong nước (trừ cồn)' },
            { id: 'c14_form', f: 'Nhiên liệu hoá thạch hình thành thế nào?', b: 'Hàng triệu năm, do thực vật phân huỷ ở nơi không có oxygen' },
            { id: 'c14_vn', f: 'Than đá và dầu mỏ ở Việt Nam?', b: 'Than: Quảng Ninh · Dầu: biển Đông (Bạch Hổ, Lan Tây)' },
            { id: 'c14_coal', f: 'Nhiên liệu gây ô nhiễm nhất?', b: 'Than đá (nhiều tạp chất, sinh nhiều chất độc)' },
            { id: 'c14_renew', f: 'Kể các năng lượng tái tạo', b: 'Thuỷ điện, địa nhiệt, mặt trời, gió, sinh học' },
            { id: 'c14_hydrate', f: '"Đá cháy" là gì?', b: 'Methane hydrate, có nhiều ở sâu dưới biển Bắc Cực' }
          ]
        }
      ]
    }
  ]
};
