/* BÀI 30. NGUYÊN SINH VẬT – SGK KHTN 6 (Kết nối tri thức), trang 102–105
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai30 = {
  id: 'bai30',
  num: 30,
  title: 'Nguyên sinh vật',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 102–105',
  goals: ['Nhận biết được một số đối tượng nguyên sinh vật.', 'Nêu được sự đa dạng về hình dạng của nguyên sinh vật.', 'Nêu được một số bệnh do nguyên sinh vật gây ra và cách phòng tránh.'],
  badge: { id: 'b30', icon: '🌊', name: 'Thám tử nguyên sinh', desc: 'Hoàn thành [[5]] chặng chính của Bài 30' },
  stages: [
    {
      key: 'v2_diverse',
      name: 'Đa dạng nguyên sinh vật',
      sub: 'Lớp váng trên mặt ao',
      icon: '🦠',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Nguyên sinh vật là gì?',
          slides: [
            {
              art: 'protists',
              cap: 'Hình 30.1: Một số nguyên sinh vật',
              title: '🌊 Lớp váng xanh trên ao',
              text: 'Chào {name}! Mặt ao, hồ thường có **lớp váng** màu xanh, vàng hoặc đỏ. Trong đó có **nguyên sinh vật**. Đa số nguyên sinh vật là **cơ thể đơn bào, nhân thực**, kích thước hiển vi. Một số là **đa bào** (như rong biển), nhìn được bằng mắt thường.',
              ask: { id: 'q30_what', q: 'Đa số nguyên sinh vật là:', options: ['Cơ thể đơn bào, nhân thực', 'Cơ thể đa bào rất lớn', 'Virus', 'Cây có hoa'], answer: 0 }
            },
            {
              art: 'protists',
              cap: 'Hình dạng và nơi sống',
              title: '🔍 Mỗi loài một vẻ',
              text: '**Trùng roi xanh**: sống ở mặt ao hồ, bơi bằng **roi**. **Trùng biến hình**: hình dạng **luôn thay đổi**, tạo **chân giả** để di chuyển, bắt mồi. **Trùng giày**: bơi bằng **lông bơi**. **Tảo lục, tảo silic**: có **lục lạp**, quang hợp. **Trùng sốt rét**: sống trong máu người.',
              ask: { id: 'q30_shape', q: 'Nguyên sinh vật nào **luôn thay đổi hình dạng**?', options: ['Trùng biến hình', 'Trùng giày', 'Tảo silic', 'Trùng roi xanh'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Nguyên sinh vật di chuyển bằng gì?',
          intro: 'Chạm từng loài rồi chọn cách di chuyển.',
          materials: ['Roi', 'Lông bơi', 'Chân giả'],
          items: [
            { name: 'Trùng roi xanh', icon: '🌿', answer: 'Roi' },
            { name: 'Trùng giày', icon: '👟', answer: 'Lông bơi' },
            { name: 'Trùng biến hình', icon: '🫧', answer: 'Chân giả' }
          ],
          outro: 'Nguyên sinh vật rất **đa dạng** về hình dạng và cách di chuyển.'
        }
      ]
    },
    {
      key: 'v2_role',
      name: 'Vai trò',
      sub: 'Tảo có ích lắm!',
      icon: '🌱',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Vai trò của nguyên sinh vật',
          slides: [
            {
              art: 'seaweedFood',
              cap: 'Hình 30.2: Rong biển làm thức ăn; tảo dùng làm thạch',
              title: '🌱 Có ích cho tự nhiên và con người',
              text: '**Tự nhiên**: tảo **quang hợp**, cung cấp **oxygen** cho động vật dưới nước; nguyên sinh vật là **thức ăn** cho động vật lớn hơn. **Con người**: tảo xoắn Spirulina làm thực phẩm bổ dưỡng; **rong biển** làm món ăn, **chất tạo thạch**; dùng sản xuất chất dẻo, sơn; giúp **xử lí nước thải**.',
              ask: {
                id: 'q30_algae',
                q: 'Tảo có vai trò gì với động vật dưới nước?',
                options: ['Cung cấp oxygen và thức ăn', 'Làm nước đục, gây chết', 'Không có vai trò gì', 'Làm nước sôi'],
                answer: 0
              }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Ao cá và sốt rét',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Tảo nở hoa',
          slides: [
            {
              art: 'redTide',
              cap: 'Hình 30.4: Hiện tượng "thuỷ triều đỏ"',
              title: '🌊 Tảo nở hoa',
              text: 'Ở nơi nước thải **giàu chất dinh dưỡng**, tảo sinh sản rất nhanh làm **đổi màu nước** cả một vùng: gọi là **"tảo nở hoa"**. Ở biển gọi là **"thuỷ triều đỏ"**. Tảo quá nhiều làm **cá, tôm chết hàng loạt**, có loài tiết **chất độc**.',
              ask: { id: 'q30_bloom', q: 'Tảo nở hoa xảy ra khi nước:', options: ['Giàu chất dinh dưỡng do nước thải', 'Rất sạch', 'Đóng băng', 'Không có ánh sáng'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'algaeBloom',
          title: 'Phòng thí nghiệm: ao cá và bệnh sốt rét',
          intro: 'Thử cho **nước thải** chảy xuống ao xem tảo và cá thay đổi ra sao. Rồi xem **trùng sốt rét** lây bệnh thế nào!',
          tasks: [
            { k: 'food', t: 'Tìm mức tảo **có lợi** cho cá' },
            { k: 'bloom', t: 'Gây ra hiện tượng **tảo nở hoa**' },
            { k: 'clean', t: '**Làm sạch** ao, cứu đàn cá' },
            { k: 'bite', t: 'Xem muỗi truyền **bệnh sốt rét**' },
            { k: 'net', t: 'Chọn cách **phòng** bệnh sốt rét' }
          ],
          questions: [
            { id: 'q30_lab1', q: 'Bệnh sốt rét lây truyền qua:', options: ['Muỗi Anopheles đốt', 'Ăn rau sống', 'Bắt tay', 'Hắt hơi'], answer: 0 },
            { id: 'q30_lab2', q: 'Trùng sốt rét phá huỷ loại tế bào nào trong máu?', options: ['Hồng cầu', 'Tế bào lá', 'Tế bào vỏ hành', 'Tế bào trứng cá'], answer: 0 }
          ],
          outro: 'Ngủ **mắc màn**, diệt muỗi, giữ vệ sinh môi trường để phòng bệnh sốt rét nhé!'
        }
      ]
    },
    {
      key: 'v2_disease',
      name: 'Bệnh do nguyên sinh vật',
      sub: 'Sốt rét và kiết lị',
      icon: '🤒',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Một số bệnh do nguyên sinh vật',
          slides: [
            {
              art: 'malariaCycle',
              cap: 'Hình 30.3: Con đường truyền bệnh sốt rét',
              title: '🦟 Bệnh sốt rét',
              text: 'Do **trùng sốt rét** gây ra, lây qua **muỗi Anopheles**. Muỗi đốt, mầm bệnh vào máu, đến **gan** nhân lên, rồi chui vào **hồng cầu** sinh sản và **phá vỡ hồng cầu**. Biểu hiện: **rét run, sốt, đổ mồ hôi**.',
              ask: { id: 'q30_mal', q: 'Tác nhân gây bệnh sốt rét là:', options: ['Trùng sốt rét', 'Virus cúm', 'Vi khuẩn lactic', 'Nấm mốc'], answer: 0 }
            },
            {
              art: 'protists',
              cap: 'Amip lị',
              title: '🚽 Bệnh kiết lị',
              text: 'Do **amip lị** kí sinh ở **thành ruột** người gây ra. Amip lị tạo **bào xác** theo phân ra ngoài; ăn uống phải thức ăn, nước có bào xác thì bị bệnh. Biểu hiện: **đau bụng, đi ngoài**, phân có máu và chất nhầy, mệt mỏi. Phòng bệnh: **ăn chín, uống sôi**, rửa tay sạch.',
              ask: { id: 'q30_dys', q: 'Bệnh kiết lị lây qua đường:', options: ['Ăn uống', 'Muỗi đốt', 'Gió thổi', 'Nhìn nhau'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Sốt rét hay kiết lị?',
          intro: 'Kéo mỗi thông tin vào đúng bệnh.',
          bins: [{ id: 'm', icon: '🦟', name: 'Sốt rét' }, { id: 'k', icon: '🚽', name: 'Kiết lị' }],
          items: [
            { icon: '🦟', name: 'Lây qua muỗi Anopheles', bin: 'm' },
            { icon: '🩸', name: 'Phá vỡ hồng cầu', bin: 'm' },
            { icon: '🥶', name: 'Rét run, sốt, đổ mồ hôi', bin: 'm' },
            { icon: '🛏️', name: 'Phòng: ngủ mắc màn', bin: 'm' },
            { icon: '🍲', name: 'Lây qua ăn uống', bin: 'k' },
            { icon: '🫃', name: 'Kí sinh ở thành ruột', bin: 'k' },
            { icon: '😣', name: 'Đau bụng, đi ngoài', bin: 'k' },
            { icon: '🧼', name: 'Phòng: ăn chín, uống sôi', bin: 'k' }
          ],
          outro: 'Phòng bệnh: **vệ sinh cá nhân, vệ sinh ăn uống, vệ sinh môi trường**.'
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
            { id: 'q30_c1', q: 'Đa số nguyên sinh vật có kích thước:', options: ['Hiển vi', 'Lớn như cây', 'Bằng con mèo', 'Không xác định'], answer: 0 },
            { id: 'q30_c2', q: 'Trùng roi xanh di chuyển bằng:', options: ['Roi', 'Lông bơi', 'Chân giả', 'Cánh'], answer: 0 },
            { id: 'q30_c3', q: 'Trùng giày di chuyển bằng:', options: ['Lông bơi', 'Roi', 'Chân giả', 'Vây'], answer: 0 },
            { id: 'q30_c4', q: 'Trùng biến hình di chuyển bằng:', options: ['Chân giả', 'Roi', 'Lông bơi', 'Bánh xe'], answer: 0 },
            { id: 'q30_c5', q: 'Nguyên sinh vật nào quang hợp được?', options: ['Tảo lục đơn bào', 'Trùng sốt rét', 'Amip lị', 'Trùng biến hình'], answer: 0 },
            { id: 'q30_c6', q: 'Chất tạo thạch được chiết xuất từ:', options: ['Tảo (rong biển)', 'Nấm mốc', 'Virus', 'Trùng giày'], answer: 0 },
            { id: 'q30_c7', q: 'Bệnh sốt rét do muỗi nào truyền?', options: ['Muỗi Anopheles', 'Muỗi vằn', 'Ruồi nhà', 'Bọ chét'], answer: 0 },
            { id: 'q30_c8', q: 'Bệnh kiết lị do:', options: ['Amip lị', 'Virus', 'Muỗi', 'Tảo silic'], answer: 0 },
            { id: 'q30_c9', q: 'Hiện tượng "thuỷ triều đỏ" xảy ra ở:', options: ['Biển', 'Sa mạc', 'Trên núi tuyết', 'Trong tủ lạnh'], answer: 0 },
            { id: 'q30_c10', q: 'Phòng bệnh sốt rét bằng cách:', options: ['Ngủ mắc màn, diệt muỗi', 'Ăn nhiều đồ ngọt', 'Không tắm', 'Để nước đọng'], answer: 0 },
            { id: 'q30_c11', q: 'Phòng bệnh kiết lị bằng cách:', options: ['Ăn chín, uống sôi, rửa tay', 'Ăn rau sống chưa rửa', 'Uống nước ao', 'Không rửa tay'], answer: 0 },
            { id: 'q30_c12', q: 'Tảo xoắn Spirulina được dùng làm:', options: ['Thực phẩm chức năng', 'Thuốc trừ sâu', 'Nhiên liệu xe', 'Vật liệu xây nhà'], answer: 0 }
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
            ['Trùng roi xanh', 'Bơi bằng roi'],
            ['Trùng giày', 'Bơi bằng lông'],
            ['Trùng biến hình', 'Chân giả'],
            ['Trùng sốt rét', 'Muỗi Anopheles'],
            ['Amip lị', 'Bệnh kiết lị'],
            ['Rong biển', 'Món ăn, thạch']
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
          title: 'Vẽ nguyên sinh vật',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'amoeba',
              name: '🫧 Trùng biến hình',
              hint: 'Tô cơ thể xanh nhạt, vẽ thêm các chân giả lồi ra, nhân ở giữa.',
              shapes: [{ p: 'M300 360 Q320 220 460 250 Q560 180 620 300 Q720 360 620 450 Q520 540 420 470 Q300 480 300 360 Z' }, { c: [480, 360, 40] }]
            },
            {
              id: 'seaweed',
              name: '🌿 Rong biển',
              hint: 'Tô rong biển nhiều màu xanh, nâu, đỏ đang đung đưa dưới biển.',
              shapes: [{ l: [300, 640, 320, 200] }, { l: [500, 640, 480, 180] }, { l: [700, 640, 720, 240] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q30_c1_draw', q: 'Đa số nguyên sinh vật có kích thước:', options: ['Hiển vi', 'Lớn như cây', 'Bằng con mèo', 'Không xác định'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 30',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c30_0', f: 'Nguyên sinh vật là gì?', b: 'Đa số là cơ thể đơn bào, nhân thực, kích thước hiển vi; một số đa bào' },
            { id: 'c30_1', f: 'Vai trò của tảo?', b: 'Quang hợp cung cấp oxygen, làm thức ăn cho động vật; làm thực phẩm, chất tạo thạch' },
            { id: 'c30_2', f: 'Bệnh sốt rét lây thế nào?', b: 'Do trùng sốt rét, lây qua muỗi Anopheles đốt, phá huỷ hồng cầu' },
            { id: 'c30_3', f: 'Phòng bệnh do nguyên sinh vật?', b: 'Vệ sinh cá nhân, vệ sinh ăn uống, vệ sinh môi trường; mắc màn khi ngủ' }
          ]
        }
      ]
    }
  ]
};
