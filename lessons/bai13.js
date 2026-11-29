/* BÀI 13. MỘT SỐ NGUYÊN LIỆU – SGK KHTN 6 (Kết nối tri thức), trang 46–49
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai13 = {
  id: 'bai13',
  num: 13,
  title: 'Một số nguyên liệu',
  chapter: 'Chương III',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 46–49',
  goals: ['Trình bày được tính chất và ứng dụng của một số nguyên liệu.', 'Đề xuất phương án tìm hiểu, thu thập dữ liệu, thảo luận, so sánh để rút ra tính chất của một số nguyên liệu.', 'Đề xuất được cách sử dụng nguyên liệu hiệu quả, đảm bảo phát triển bền vững.'],
  badge: { id: 'b13', icon: '⛏️', name: 'Thợ mỏ nhí', desc: 'Hoàn thành [[5]] chặng chính của Bài 13' },
  stages: [
    {
      key: 'v2_what',
      name: 'Nguyên liệu là gì?',
      sub: 'Tự nhiên và nhân tạo',
      icon: '⛰️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Một số nguyên liệu',
          slides: [
            {
              art: 'cementFlow',
              cap: 'Từ đá vôi đến công trình',
              title: '🏭 Nguyên liệu → sản phẩm',
              text: 'Chào {name}! **Nguyên liệu** là vật liệu tự nhiên (vật liệu thô) **chưa qua xử lí**, được con người **chế biến** để làm ra sản phẩm mới. Ví dụ: đá vôi là nguyên liệu sản xuất xi măng.',
              ask: { id: 'q13_def', q: 'Đá vôi dùng để sản xuất xi măng. Khi đó đá vôi là:', options: ['Nguyên liệu', 'Nhiên liệu', 'Thực phẩm', 'Sản phẩm'], answer: 0 }
            },
            {
              art: 'ores',
              cap: 'Đất đá, quặng: nguyên liệu tự nhiên',
              title: '🪨 Nguyên liệu tự nhiên',
              text: 'Nguyên liệu con người lấy từ tự nhiên gồm: **đất, đá, quặng, dầu mỏ**... Ví dụ: cát để làm thuỷ tinh, đất sét để làm gạch, mía để làm đường, nước biển để làm muối.',
              ask: { id: 'q13_nat', q: 'Gạch được làm từ nguyên liệu nào?', options: ['Đất sét', 'Dầu mỏ', 'Quặng sắt', 'Cây mía'], answer: 0 }
            },
            {
              art: 'fuels3',
              cap: 'Từ dầu mỏ còn làm ra nhiều hoá chất',
              title: '🧴 Nguyên liệu nhân tạo',
              text: 'Từ **dầu mỏ**, người ta điều chế các hoá chất cơ bản, đó là **nguyên liệu nhân tạo**, dùng sản xuất phân bón, thuốc trừ sâu, dược phẩm, mĩ phẩm, len, tơ. Dầu gội, son môi cũng làm từ nguyên liệu nhân tạo!',
              ask: { id: 'q13_art', q: 'Nguyên liệu nhân tạo được điều chế chủ yếu từ:', options: ['Dầu mỏ', 'Nước biển', 'Gỗ', 'Cát'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Từ nguyên liệu nào?',
          intro: 'Chạm vào từng sản phẩm, rồi chọn **nguyên liệu** làm ra nó.',
          materials: ['Đá vôi', 'Quặng', 'Đất, đá, cát', 'Dầu mỏ'],
          items: [
            { name: 'Vôi sống', icon: '⚪', answer: 'Đá vôi' },
            { name: 'Sắt, nhôm, đồng', icon: '🔩', answer: 'Quặng' },
            { name: 'Xi măng, gạch ngói', icon: '🧱', answer: 'Đất, đá, cát' },
            { name: 'Phân bón, mĩ phẩm, len, tơ', icon: '🧶', answer: 'Dầu mỏ' }
          ],
          outro: 'Đúng rồi! Từ đất, đá, cát còn sản xuất ra đồ gốm, thuỷ tinh nữa.'
        }
      ]
    },
    {
      key: 'v2_lime',
      name: 'Đá vôi',
      sub: 'Tính chất và ứng dụng',
      icon: '🪨',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Đá vôi',
          slides: [
            {
              art: 'karst',
              cap: 'Núi đá vôi trên vịnh biển',
              title: '🏞️ Núi đá vôi Việt Nam',
              text: 'Nước ta có nhiều vùng **núi đá vôi**, ở các tỉnh phía Bắc và Bắc Trung Bộ như Lạng Sơn, Cao Bằng, Hà Giang, Ninh Bình, Thanh Hoá, và đảo ở Cát Bà, **Hạ Long**.',
              ask: { id: 'q13_where', q: 'Vịnh nào nổi tiếng với các đảo đá vôi?', options: ['Vịnh Hạ Long', 'Vịnh Cam Ranh', 'Vịnh Vân Phong', 'Vịnh Thái Lan'], answer: 0 }
            },
            {
              art: 'vinegarRock',
              cap: 'Đá vôi sủi bọt khi gặp acid',
              title: '🧪 Tính chất của đá vôi',
              text: 'Thành phần chính của đá vôi là **calcium carbonate**. Đinh sắt vạch lên đá vôi làm đá **bị trầy xước**. Nhỏ acid (giấm) lên đá vôi thấy **sủi bọt khí**.',
              ask: { id: 'q13_acid', q: 'Nhỏ giấm lên đá vôi, ta thấy:', options: ['Sủi bọt khí', 'Đá đổi màu xanh', 'Đá bốc cháy', 'Không có gì'], answer: 0 }
            }
          ]
        },
        {
          type: 'labSteps',
          title: 'Thí nghiệm: Tính chất của đá vôi',
          intro: 'Chuẩn bị: [[1]] viên đá vôi, dung dịch hydrochloric acid (axit clohiđric), ống hút, đĩa, [[1]] chiếc đinh sắt. Bấm từng việc để quan sát.',
          scene: '🪨',
          actions: [
            {
              icon: '🔩',
              btn: 'Vạch đinh sắt lên đá vôi',
              art: '🪨',
              fx: 'shake',
              text: 'Đinh sắt vạch mạnh lên bề mặt viên đá vôi: đá vôi bị **trầy xước**.',
              short: 'Đá vôi bị trầy xước'
            },
            { icon: '💧', btn: 'Nhỏ từng giọt acid lên đá vôi', art: '🪨', fx: 'bubbles', text: 'Nhỏ acid lên đá vôi: thấy **sủi bọt khí**!', short: 'Có sủi bọt khí' }
          ],
          question: { id: 'q13_acid', q: 'Khi nhỏ acid vào đá vôi, em thấy hiện tượng gì?', options: ['Sủi bọt khí', 'Đá vôi bốc cháy', 'Đá vôi phát sáng', 'Không có gì xảy ra'], answer: 0 },
          outro: 'Đá vôi có thành phần chủ yếu là **calcium carbonate**. Đá vôi thường lẫn tạp chất như đất sét, cát nên có nhiều màu: trắng, xám, xanh nhạt, vàng, hồng sẫm hay đen.'
        },
        {
          type: 'slides',
          title: 'Đá vôi dùng để làm gì?',
          slides: [
            {
              art: 'cementFlow',
              cap: 'Đá vôi → xi măng → bê tông',
              title: '🏗️ Ứng dụng của đá vôi',
              text: 'Đá vôi dùng để **sản xuất vôi sống, xi măng**; đập nhỏ để làm **đường, bê tông**; nghiền thành bột nhẹ làm chất độn trong cao su, xà phòng.',
              ask: { id: 'q13_lime_use', q: 'Đá vôi là nguyên liệu để sản xuất:', options: ['Xi măng, vôi sống', 'Nhôm', 'Xăng', 'Đường ăn'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_ore',
      name: 'Quặng',
      sub: 'Quặng sắt, bô-xít, đồng...',
      icon: '⛏️',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Quặng',
          slides: [
            {
              art: 'ores',
              cap: 'Một số loại quặng',
              title: '⛏️ Quặng là gì?',
              text: '**Quặng** là đất đá chứa các chất có giá trị với hàm lượng lớn. Quặng sắt có ở **Thái Nguyên**, quặng nhôm (**bô-xít**) có ở **Tây Nguyên**.',
              points: ['Quặng sắt → gang, thép', 'Quặng bô-xít → nhôm', 'Quặng đồng → dây điện', 'Quặng phosphorus → phân lân'],
              ask: { id: 'q13_al', q: 'Quặng bô-xít dùng để sản xuất kim loại nào?', options: ['Nhôm', 'Sắt', 'Đồng', 'Vàng'], answer: 0 }
            }
          ]
        },
        {
          type: 'flipCards',
          title: 'Đá vôi và các loại quặng',
          intro: 'Lật từng thẻ để xem ứng dụng nhé!',
          cards: [
            {
              name: 'Đá vôi',
              icon: '🪨',
              props: 'Thành phần chủ yếu là calcium carbonate.',
              uses: 'Sản xuất vôi sống; đập nhỏ làm đường, bê tông; làm chất độn (bột nhẹ) trong sản xuất cao su, xà phòng.'
            },
            { name: 'Quặng sắt', icon: '🔩', props: 'Có ở Thái Nguyên.', uses: 'Chế tạo gang và thép, dùng trong xây dựng, chế tạo máy, dụng cụ.' },
            { name: 'Quặng bauxite', icon: '✈️', props: 'Chứa nhôm oxit, có ở Tây Nguyên.', uses: 'Sản xuất nhôm, dùng chế tạo máy bay, ô tô, kĩ thuật điện, xây dựng.' },
            { name: 'Quặng chứa phosphorus', icon: '🌾', props: 'Chứa phosphorus (photpho).', uses: 'Sản xuất phosphorus và phân lân tốt cho cây trồng.' },
            { name: 'Quặng đồng', icon: '🔌', props: 'Đồng là kim loại dẫn điện tốt.', uses: 'Sản xuất đồng làm dây dẫn điện.' },
            { name: 'Quặng titanium', icon: '🚲', props: 'Titanium nhẹ, bền, chịu mài mòn, nóng chảy ở nhiệt độ cao.', uses: 'Động cơ phản lực, khung xe đạp thể thao.' }
          ]
        },
        {
          type: 'order',
          id: 'q13_iron',
          title: 'Từ quặng sắt đến thép (Hình [[13.6]])',
          intro: 'Sắp xếp các bước sản xuất gang, thép.',
          items: ['⛏️ Nghiền nhỏ quặng sắt, bỏ bớt tạp chất', '🔥 Nung với than cốc ở lò cao', '⚙️ Thu được gang (hơn [[95%]] sắt)', '🏗️ Luyện gang thành thép'],
          outro: 'Thép có ít carbon hơn gang và thêm các kim loại khác nên có nhiều công dụng hơn.'
        }
      ]
    },
    {
      key: 'v2_save',
      name: 'Dùng nguyên liệu bền vững',
      sub: 'Tiết kiệm, bảo vệ môi trường',
      icon: '🌏',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Sử dụng nguyên liệu hiệu quả',
          slides: [
            {
              art: 'karst',
              cap: 'Giữ gìn cảnh đẹp thiên nhiên',
              title: '🌏 Không thể tái tạo',
              text: 'Quặng và đá trong tự nhiên ngày một **cạn đi** và **không thể tái tạo**. Vì vậy cần khai thác, sử dụng **hợp lí, tiết kiệm**, tái chế kim loại và **bảo vệ môi trường** nơi khai thác.',
              points: ['Thu gom lon nhôm, sắt vụn để tái chế.', 'Không khai thác bừa bãi, trồng lại cây sau khai thác.'],
              ask: {
                id: 'q13_sus',
                q: 'Vì sao phải dùng quặng tiết kiệm?',
                options: ['Quặng ngày càng cạn và không tái tạo được', 'Quặng mọc lại rất nhanh', 'Quặng rất nhẹ', 'Quặng không có ích'],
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
            { id: 'q13_95', q: 'Gang chứa hơn bao nhiêu phần trăm sắt?', options: ['[[50%]]', '[[75%]]', '[[95%]]', '[[10%]]'], answer: 2 },
            { id: 'q13_iron_place', q: 'Quặng sắt có nhiều ở đâu?', options: ['Thái Nguyên', 'Tây Nguyên', 'Cà Mau', 'Hà Nội'], answer: 0 },
            { id: 'q13_al_place', q: 'Quặng nhôm có nhiều ở đâu?', options: ['Thái Nguyên', 'Tây Nguyên', 'Hạ Long', 'Huế'], answer: 1 },
            { id: 'q13_caco3', q: 'Thành phần chủ yếu của đá vôi là:', options: ['Calcium carbonate', 'Nhôm oxit', 'Sắt', 'Muối ăn'], answer: 0 },
            { id: 'q13_scratch', q: 'Vạch đinh sắt lên đá vôi thì:', options: ['Đá vôi bị trầy xước', 'Đinh sắt bị gãy', 'Đá vôi tan ra', 'Đá vôi sáng lên'], answer: 0 },
            { id: 'q13_bauxite', q: 'Quặng bauxite dùng để sản xuất:', options: ['Nhôm', 'Sắt', 'Đồng', 'Vôi sống'], answer: 0 },
            { id: 'q13_ti', q: 'Kim loại nhẹ, bền, dùng làm khung xe đạp thể thao:', options: ['Titanium', 'Chì', 'Thuỷ ngân', 'Sắt gỉ'], answer: 0 },
            { id: 'q13_p', q: 'Quặng chứa phosphorus dùng sản xuất:', options: ['Phân lân', 'Dây điện', 'Kính', 'Lốp xe'], answer: 0 },
            { id: 'q13_nat', q: 'Nguyên liệu nào là **nhân tạo**?', options: ['Hoá chất cơ bản điều chế từ dầu mỏ', 'Đá vôi', 'Quặng sắt', 'Đất sét'], answer: 0 },
            { id: 'q13_renew', q: 'Nguồn quặng tự nhiên:', options: ['Có hạn, không thể tái tạo', 'Không bao giờ hết', 'Tự mọc lại', 'Tạo ra trong một ngày'], answer: 0 },
            { id: 'q13_cement', q: 'Xi măng được tạo từ đất sét, đá vôi, cát nung thành:', options: ['Clinker', 'Gang', 'Nhôm', 'Thép'], answer: 0 },
            { id: 'q13_lime', q: 'Đá vôi được nung trong lò để biến thành:', options: ['Vôi sống', 'Thép', 'Nhựa', 'Đường'], answer: 0 }
          ]
        }
      ]
    },
    {
      key: 'v2_game',
      bonus: true,
      name: 'Lật thẻ nguyên liệu',
      sub: 'Nguyên liệu và sản phẩm',
      icon: '🃏',
      minutes: 3,
      steps: [
        {
          type: 'memory',
          title: 'Lật thẻ tìm đôi',
          intro: 'Tìm đúng đôi **nguyên liệu** và **sản phẩm**!',
          pairs: [
            ['Đá vôi', 'Vôi sống'],
            ['Quặng sắt', 'Gang, thép'],
            ['Quặng bauxite', 'Nhôm'],
            ['Quặng đồng', 'Dây dẫn điện'],
            ['Dầu mỏ', 'Phân bón, mĩ phẩm'],
            ['Cây mía', 'Đường']
          ]
        }
      ]
    },
    {
      key: 'v2_draw',
      bonus: true,
      name: 'Góc họa sĩ',
      sub: 'Vẽ sơ đồ nguyên liệu',
      icon: '🎨',
      minutes: 5,
      steps: [
        {
          type: 'draw',
          title: 'Sơ đồ nguyên liệu',
          intro: 'Chọn một tranh để vẽ nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'ores',
              name: '⛏️ Quặng thành gì?',
              hint: 'Vẽ vào ô bên phải sản phẩm làm từ mỗi loại quặng.',
              shapes: [
                { b: [60, 60, 300, 170, 'Quặng sắt'] },
                { a: [380, 145, 560, 145] },
                { b: [580, 60, 320, 170, 'Gang, thép'] },
                { b: [60, 275, 300, 170, 'Quặng bauxite'] },
                { a: [380, 360, 560, 360] },
                { b: [580, 275, 320, 170, 'Nhôm'] },
                { b: [60, 490, 300, 170, 'Quặng đồng'] },
                { a: [380, 575, 560, 575] },
                { b: [580, 490, 320, 170, 'Dây điện'] }
              ]
            },
            {
              id: 'limestone',
              name: '🏔️ Núi đá vôi',
              hint: 'Tô màu núi đá vôi Hạ Long: đá xám, nước biển xanh, cây xanh trên núi.',
              shapes: [
                { p: 'M80 520 L200 200 L300 380 L420 140 L560 420 L660 250 L860 520' },
                { l: [40, 520, 920, 520] },
                { p: 'M40 600 Q160 570 280 600 T520 600 T760 600 T920 600' }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ một sản phẩm làm từ nguyên liệu mà em biết.' }
          ],
          after: {
            id: 'q13_save',
            q: 'Vì sao cần khai thác quặng hợp lí?',
            options: ['Vì quặng ngày một cạn đi, không thể tái tạo', 'Vì quặng mọc lại rất nhanh', 'Vì quặng không có ích', 'Vì quặng rất nhẹ'],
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
          title: 'Thẻ ghi nhớ Bài 13',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c13_nat', f: 'Nguyên liệu tự nhiên gồm?', b: 'Đất, đá, quặng, dầu mỏ...' },
            { id: 'c13_art', f: 'Nguyên liệu nhân tạo ví dụ?', b: 'Hoá chất cơ bản điều chế từ dầu mỏ' },
            { id: 'c13_lime', f: 'Đá vôi dùng để làm gì?', b: 'Vôi sống; làm đường, bê tông; bột nhẹ trong cao su, xà phòng' },
            { id: 'c13_caco3', f: 'Thành phần chính của đá vôi?', b: 'Calcium carbonate' },
            { id: 'c13_acid', f: 'Nhỏ acid lên đá vôi thấy gì?', b: 'Sủi bọt khí' },
            { id: 'c13_ore', f: 'Quặng là gì?', b: 'Đất đá chứa chất có giá trị với hàm lượng lớn' },
            { id: 'c13_places', f: 'Quặng sắt ở? Quặng nhôm ở?', b: 'Thái Nguyên / Tây Nguyên' },
            { id: 'c13_cast', f: 'Gang chứa bao nhiêu sắt?', b: 'Hơn [[95%]]' },
            { id: 'c13_save', f: 'Vì sao dùng quặng hợp lí?', b: 'Quặng ngày một cạn, không thể tái tạo; cần bảo vệ môi trường' }
          ]
        }
      ]
    }
  ]
};
