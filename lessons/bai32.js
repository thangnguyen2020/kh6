/* BÀI 32. NẤM – SGK KHTN 6 (Kết nối tri thức), trang 108–111
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai32 = {
  id: 'bai32',
  num: 32,
  title: 'Nấm',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 108–111',
  goals: ['Nhận biết được một số đại diện của nấm, nêu được sự đa dạng của nấm.', 'Trình bày được vai trò của nấm.', 'Nêu được một số bệnh do nấm gây ra và cách phòng tránh.'],
  badge: { id: 'b32', icon: '🍄', name: 'Nhà nấm học', desc: 'Hoàn thành [[5]] chặng chính của Bài 32' },
  stages: [
    {
      key: 'v2_diverse',
      name: 'Đa dạng nấm',
      sub: 'Từ nấm men đến nấm linh chi',
      icon: '🍄',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Nấm là gì?',
          slides: [
            {
              art: 'fungiTypes',
              cap: 'Hình 32.1: Một số loại nấm',
              title: '🍄 Giới Nấm',
              text: 'Chào {name}! "Cây nấm" mọc sau mưa, **mốc đen** trên bánh mì, **mộc nhĩ** trong món ăn: tất cả đều thuộc **giới Nấm**. Nấm là sinh vật **nhân thực**, **đơn bào hoặc đa bào**, sống **dị dưỡng** (không tự làm ra thức ăn). Nấm ưa nơi **nóng ẩm, giàu dinh dưỡng**.',
              ask: { id: 'q32_what', q: 'Nấm sống:', options: ['Dị dưỡng, không tự làm ra thức ăn', 'Tự quang hợp như cây', 'Chỉ trong nước biển', 'Không cần thức ăn'], answer: 0 }
            },
            {
              art: 'fungiTypes',
              cap: 'Các nhóm nấm',
              title: '🗂️ Các nhóm nấm',
              text: '**Nấm túi**: nấm mốc đen bánh mì, **nấm men** rượu. **Nấm đảm**: nấm rơm, nấm hương, nấm sò, **nấm linh chi**. **Nấm tiếp hợp**: các nấm mốc mọc nhanh làm **ôi thiu** bánh mì, đào, dâu, khoai lang.',
              ask: { id: 'q32_group', q: 'Nấm rơm, nấm hương thuộc nhóm:', options: ['Nấm đảm', 'Nấm túi', 'Nấm tiếp hợp', 'Tảo'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Đơn bào hay đa bào?',
          intro: 'Kéo mỗi loại nấm vào đúng nhóm.',
          bins: [{ id: 'd', icon: '⚪', name: 'Nấm đơn bào' }, { id: 'n', icon: '🍄', name: 'Nấm đa bào' }],
          items: [
            { icon: '🍺', name: 'Nấm men', bin: 'd' },
            { icon: '🍄', name: 'Nấm rơm', bin: 'n' },
            { icon: '🟤', name: 'Nấm linh chi', bin: 'n' },
            { icon: '🖤', name: 'Mộc nhĩ', bin: 'n' },
            { icon: '🍞', name: 'Mốc đen bánh mì', bin: 'n' },
            { icon: '🌾', name: 'Nấm kim châm', bin: 'n' }
          ],
          outro: '**Nấm men** là nấm **đơn bào**; phần lớn các nấm khác là **đa bào**, cơ thể gồm nhiều **sợi nấm**.'
        }
      ]
    },
    {
      key: 'v2_role',
      name: 'Vai trò của nấm',
      sub: 'Nhà phân huỷ tài ba',
      icon: '♻️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Vai trò của nấm',
          slides: [
            {
              art: 'fungiRoles',
              cap: 'Một số vai trò của nấm',
              title: '♻️ Có ích',
              text: '**Tự nhiên**: nấm **phân huỷ** chất thải, xác động vật, thực vật thành chất đơn giản cho cây, **làm sạch môi trường**. **Con người**: làm **thức ăn** (nấm rơm, mộc nhĩ); làm **thuốc** (linh chi, đông trùng hạ thảo); **nấm men** làm bánh mì, bia; **nấm mốc** làm tương.',
              ask: { id: 'q32_bread', q: 'Nấm nào được dùng làm bánh mì?', options: ['Nấm men', 'Nấm độc', 'Nấm hắc lào', 'Nấm linh chi'], answer: 0 }
            },
            {
              art: 'lichen',
              cap: 'Hình 32.6: Địa y',
              title: '🤝 Em có biết?',
              text: 'Những **mảng vảy** trên đá, thân cây là **địa y**: nấm **cộng sinh** với tảo. Nấm hút **nước, muối khoáng** cho tảo; tảo **quang hợp** nuôi cả hai. Địa y là **sinh vật tiên phong** mở đường. Còn hệ **sợi nấm mật** ở Mĩ rộng tới **9,1 km²**: sinh vật lớn nhất Trái Đất!',
              ask: { id: 'q32_lichen', q: 'Địa y là sự cộng sinh giữa:', options: ['Nấm và tảo', 'Nấm và virus', 'Tảo và giun', 'Vi khuẩn và cá'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Nấm này dùng để làm gì?',
          intro: 'Chạm từng loại nấm rồi chọn công dụng.',
          materials: ['Thực phẩm', 'Chế biến thực phẩm', 'Dược liệu'],
          items: [
            { name: 'Nấm rơm', icon: '🍄', answer: 'Thực phẩm' },
            { name: 'Mộc nhĩ', icon: '🖤', answer: 'Thực phẩm' },
            { name: 'Nấm men làm bánh mì', icon: '🍞', answer: 'Chế biến thực phẩm' },
            { name: 'Nấm mốc làm tương', icon: '🫘', answer: 'Chế biến thực phẩm' },
            { name: 'Nấm linh chi', icon: '🟤', answer: 'Dược liệu' },
            { name: 'Đông trùng hạ thảo', icon: '🐛', answer: 'Dược liệu' }
          ],
          outro: 'Nấm có rất nhiều công dụng!'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Bánh mì bị mốc',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🍞',
      minutes: 6,
      steps: [
        {
          type: 'vlab',
          sim: 'breadMold',
          title: 'Phòng thí nghiệm: nấm mốc trên bánh mì',
          intro: 'Ba lát bánh mì để ở **tủ lạnh**, **trong phòng khô** và **trong phòng ẩm**. Kéo số ngày xem nấm mốc mọc thế nào!',
          tasks: [
            { k: 'grow', t: 'Theo dõi bánh mì ít nhất **5 ngày**' },
            { k: 'most', t: 'Tìm lát bánh **mốc nhiều nhất**' },
            { k: 'safe', t: 'Chọn cách xử lí bánh mốc **an toàn**' }
          ],
          questions: [
            {
              id: 'q32_lab1',
              q: 'Muốn bánh mì lâu bị mốc, nên:',
              options: ['Bọc kín, để ngăn mát tủ lạnh', 'Vẩy nước rồi để chỗ ấm', 'Để ngoài trời mưa', 'Để cạnh bếp nóng'],
              answer: 0
            },
            { id: 'q32_lab2', q: 'Nấm mốc mọc nhanh nhất ở nơi:', options: ['Ấm và ẩm', 'Lạnh và khô', 'Rất nóng như lò nướng', 'Không có không khí'], answer: 0 }
          ],
          outro: 'Ở nhà, em có thể làm thật: hai lát bánh mì chấm ẩm, bọc màng, một đĩa để **tủ lạnh**, một đĩa để **ngoài**; sau **2 – 3 ngày** mở ra so sánh.'
        }
      ]
    },
    {
      key: 'v2_harm',
      name: 'Nấm gây hại',
      sub: 'Bệnh và ngộ độc',
      icon: '⚠️',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Một số bệnh do nấm',
          slides: [
            {
              art: 'fungiHarm',
              cap: 'Hình 32.3, 32.4: Hắc lào; nấm độc; lạc mốc',
              title: '⚠️ Cẩn thận!',
              text: 'Ở **người**: nấm lưỡi, lang ben, **hắc lào** (vết tròn, đóng vảy, ngứa; lây khi **tiếp xúc da**). Ở **thực vật**: bệnh mốc cam; ở **động vật**: nấm da. **Nấm mốc** trên lạc, bánh có **độc tố**, tăng nguy cơ ung thư. **Nấm độc**: màu **sặc sỡ**, mùi hấp dẫn, vết cắt rỉ **chất trắng như sữa**, mọc hoang.',
              ask: {
                id: 'q32_poison',
                q: 'Dấu hiệu thường gặp của nấm độc là:',
                options: ['Màu sặc sỡ, vết cắt rỉ chất trắng như sữa', 'Màu trắng, bán ở siêu thị', 'Được trồng trong trại nấm', 'Không có mùi gì'],
                answer: 0
              }
            },
            {
              art: 'fungiHarm',
              cap: 'Phòng bệnh do nấm',
              title: '🧼 Phòng bệnh',
              text: '**Vệ sinh cá nhân** sạch sẽ, không dùng chung khăn, quần áo; giữ **nơi ở khô ráo, đủ ánh sáng**. **Không ăn** thực phẩm bị mốc, **không hái nấm lạ** để ăn. Bệnh do nấm được chữa bằng **thuốc kháng nấm**.',
              ask: { id: 'q32_prev', q: 'Để phòng bệnh do nấm, nơi ở nên:', options: ['Khô ráo, đủ ánh sáng', 'Ẩm ướt, tối tăm', 'Đóng kín cửa quanh năm', 'Nhiều nước đọng'], answer: 0 }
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
            { id: 'q32_c1', q: 'Nấm là sinh vật:', options: ['Nhân thực, đơn bào hoặc đa bào, dị dưỡng', 'Chưa có cấu tạo tế bào', 'Tự quang hợp', 'Nhân sơ'], answer: 0 },
            { id: 'q32_c2', q: 'Nấm men là nấm:', options: ['Đơn bào', 'Đa bào rất to', 'Không có tế bào', 'Thực vật'], answer: 0 },
            { id: 'q32_c3', q: 'Nấm linh chi thuộc nhóm:', options: ['Nấm đảm', 'Nấm túi', 'Nấm tiếp hợp', 'Virus'], answer: 0 },
            {
              id: 'q32_c4',
              q: 'Trong tự nhiên, nấm giúp:',
              options: ['Phân huỷ xác sinh vật, làm sạch môi trường', 'Tạo ra oxygen', 'Truyền bệnh sốt rét', 'Làm đất khô cằn'],
              answer: 0
            },
            { id: 'q32_c5', q: 'Nấm mốc được dùng để làm:', options: ['Tương', 'Sữa chua', 'Vaccine', 'Thạch rau câu'], answer: 0 },
            { id: 'q32_c6', q: 'Bệnh nào do nấm gây ra?', options: ['Hắc lào', 'Cúm', 'Sốt rét', 'Thuỷ đậu'], answer: 0 },
            { id: 'q32_c7', q: 'Hắc lào lây qua:', options: ['Tiếp xúc trực tiếp với da người bệnh', 'Muỗi đốt', 'Uống nước sôi', 'Nhìn từ xa'], answer: 0 },
            { id: 'q32_c8', q: 'Lạc (đậu phộng) bị mốc:', options: ['Có độc tố, không được ăn', 'Ăn bổ hơn', 'Ăn được nếu rửa nước', 'Ngọt hơn'], answer: 0 },
            { id: 'q32_c9', q: 'Nấm ưa sống ở nơi:', options: ['Nóng ẩm, giàu dinh dưỡng', 'Khô hạn tuyệt đối', 'Trong nước sôi', 'Trong băng tuyết'], answer: 0 },
            { id: 'q32_c10', q: 'Địa y gồm:', options: ['Nấm cộng sinh với tảo', 'Nấm và virus', 'Rêu và cá', 'Vi khuẩn và muỗi'], answer: 0 },
            { id: 'q32_c11', q: 'Khi đi chơi gặp nấm lạ màu sặc sỡ, em nên:', options: ['Không hái, không ăn', 'Hái về nấu canh', 'Nếm thử một chút', 'Cho bạn ăn thử'], answer: 0 },
            { id: 'q32_c12', q: 'Chữa bệnh do nấm bằng:', options: ['Thuốc kháng nấm', 'Vaccine cúm', 'Uống nước đường', 'Phơi nắng thật lâu'], answer: 0 }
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
            ['Nấm men', 'Làm bánh mì'],
            ['Nấm mốc', 'Làm tương'],
            ['Nấm linh chi', 'Dược liệu'],
            ['Hắc lào', 'Bệnh ở da'],
            ['Địa y', 'Nấm + tảo'],
            ['Lạc mốc', 'Có độc tố']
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
          title: 'Vẽ nấm',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'shroom',
              name: '🍄 Cây nấm rơm',
              hint: 'Tô mũ nấm màu nâu xám, cuống trắng ngà, vẽ bao gốc ở chân.',
              shapes: [{ p: 'M260 360 Q500 100 740 360 Z' }, { b: [460, 360, 80, 220] }, { e: [500, 590, 90, 30] }]
            },
            {
              id: 'bread',
              name: '🍞 Bánh mì bị mốc',
              hint: 'Tô lát bánh mì vàng, vẽ các đốm mốc xanh xám, đen.',
              shapes: [{ p: 'M300 620 V300 Q300 220 380 220 Q420 180 500 180 Q580 180 620 220 Q700 220 700 300 V620 Z' }, { c: [420, 380, 30] }, { c: [560, 460, 40] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q32_c1_draw', q: 'Nấm là sinh vật:', options: ['Nhân thực, đơn bào hoặc đa bào, dị dưỡng', 'Chưa có cấu tạo tế bào', 'Tự quang hợp', 'Nhân sơ'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 32',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c32_0', f: 'Nấm là gì?', b: 'Sinh vật nhân thực, đơn bào hoặc đa bào, sống dị dưỡng' },
            { id: 'c32_1', f: 'Các nhóm nấm?', b: 'Nấm túi (mốc đen, nấm men), nấm đảm (nấm rơm, linh chi), nấm tiếp hợp (mốc làm ôi thiu)' },
            { id: 'c32_2', f: 'Vai trò của nấm?', b: 'Phân huỷ xác sinh vật; làm thức ăn, làm thuốc; nấm men làm bánh mì, nấm mốc làm tương' },
            { id: 'c32_3', f: 'Phòng bệnh do nấm?', b: 'Vệ sinh cá nhân, môi trường; nơi ở khô ráo, đủ ánh sáng; không ăn đồ mốc, nấm lạ' }
          ]
        }
      ]
    }
  ]
};
