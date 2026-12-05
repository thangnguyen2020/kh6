/* BÀI 31. THỰC HÀNH: QUAN SÁT NGUYÊN SINH VẬT – SGK KHTN 6 (Kết nối tri thức), trang 106–107
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai31 = {
  id: 'bai31',
  num: 31,
  title: 'Thực hành: Quan sát nguyên sinh vật',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 106–107',
  goals: ['Quan sát nguyên sinh vật bằng kính lúp hoặc kính hiển vi.', 'Vẽ lại hình trùng roi và trùng giày quan sát được.'],
  badge: { id: 'b31', icon: '🔬', name: 'Nhà soi trùng', desc: 'Hoàn thành [[5]] chặng chính của Bài 31' },
  stages: [
    {
      key: 'v2_ready',
      name: 'Chuẩn bị',
      sub: 'Nuôi cấy mẫu vật',
      icon: '🫙',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Chuẩn bị',
          slides: [
            {
              art: 'labTools21',
              cap: 'Dụng cụ thực hành',
              title: '🧰 Dụng cụ',
              text: 'Chào {name}! Cần: **kính hiển vi** có vật kính 10x, 40x; lam kính, lamen, ống nhỏ giọt, giấy thấm, cốc thuỷ tinh. Mẫu vật: **nước ao, hồ** hoặc nước **nuôi cấy**.',
              ask: { id: 'q31_tool', q: 'Dụng cụ để hút mẫu nước nhỏ lên lam kính là:', options: ['Ống nhỏ giọt', 'Giấy thấm', 'Lamen', 'Nhiệt kế'], answer: 0 }
            },
            {
              art: 'cultureJar',
              cap: 'Cách nuôi cấy mẫu',
              title: '🫙 Nuôi cấy trùng',
              text: 'Lấy nước ao, hồ hay chỗ nước đọng **có ánh sáng**, cho vào **lọ thuỷ tinh rộng miệng** có **rơm, rạ, cỏ khô** cắt nhỏ. Đặt lọ ở **chỗ có ánh sáng** một thời gian: trùng roi, trùng giày sẽ sinh sôi rất nhiều!',
              ask: { id: 'q31_jar', q: 'Trong lọ nuôi cấy, ta cho thêm:', options: ['Rơm, rạ, cỏ khô cắt nhỏ', 'Muối ăn', 'Đường', 'Dầu ăn'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Soi trùng',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🔬',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'protistLab',
          title: 'Phòng thí nghiệm: soi trùng roi và trùng giày',
          intro: 'Làm tiêu bản **đúng thứ tự**, soi kính hiển vi, tìm **trùng roi** và **trùng giày**, rồi xem chúng **bơi** thế nào!',
          tasks: [
            { k: 'prep', t: 'Làm tiêu bản đúng 5 bước' },
            { k: 'find', t: 'Tìm đúng **trùng roi** và **trùng giày** ở 40x' },
            { k: 'move', t: 'Xem cách **di chuyển** của hai loài' }
          ],
          questions: [
            {
              id: 'q31_lab1',
              q: 'Vì sao cho vài sợi bông vào giọt nước trước khi đậy lamen?',
              options: ['Để giữ trùng bơi chậm lại, dễ quan sát', 'Để làm trùng chết', 'Để nước có màu', 'Để lamen dính chặt'],
              answer: 0
            },
            { id: 'q31_lab2', q: 'Trùng roi di chuyển nhờ:', options: ['Roi', 'Lông bơi', 'Chân giả', 'Vây'], answer: 0 }
          ],
          outro: 'Giờ vẽ lại **trùng roi** và **trùng giày** em vừa quan sát nhé!'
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
          title: 'Các bước quan sát',
          slides: [
            {
              art: 'onionSteps',
              cap: 'Các bước làm tiêu bản',
              title: '📋 Bốn bước',
              text: '**Bước 1**: Chuyển mẫu vật vào cốc thuỷ tinh. **Bước 2**: Làm tiêu bản: hút mẫu, nhỏ 1 – 2 giọt lên lam kính, đậy lamen, thấm nước thừa. **Bước 3**: Soi ở **vật kính 10x**. **Bước 4**: Quan sát chi tiết hình dạng, cấu tạo, cách di chuyển ở **vật kính 40x**.',
              ask: { id: 'q31_obj', q: 'Quan sát chi tiết hình dạng trùng ở vật kính:', options: ['40x', 'Không cần vật kính', 'Chỉ mắt thường', 'Kính râm'], answer: 0 }
            }
          ]
        },
        {
          type: 'order',
          id: 'q31_order',
          title: 'Xếp đúng thứ tự',
          intro: 'Kéo để sắp xếp các bước quan sát nguyên sinh vật.',
          items: ['🫙 Chuyển mẫu vật vào cốc thuỷ tinh', '💧 Hút mẫu, nhỏ 1 – 2 giọt lên lam kính', '🔲 Đậy lamen, thấm nước thừa', '🔭 Soi ở vật kính 10x', '🔬 Quan sát chi tiết ở vật kính 40x'],
          outro: 'Chính xác! Luôn soi **10x trước**, rồi mới chuyển sang **40x**.'
        }
      ]
    },
    {
      key: 'v2_compare',
      name: 'So sánh hai loài',
      sub: 'Trùng roi và trùng giày',
      icon: '⚖️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Trùng roi và trùng giày',
          slides: [
            {
              art: 'protists',
              cap: 'Hình 31.2: Trùng roi và trùng giày qua kính hiển vi',
              title: '⚖️ Phân biệt',
              text: '**Trùng roi xanh**: hình thoi, có **một roi dài** ở đầu, nhiều **lục lạp** màu xanh và **điểm mắt** đỏ; bơi bằng **roi**, vừa tiến vừa xoay. **Trùng giày**: hình **chiếc giày**, phủ đầy **lông bơi**, không có lục lạp; bơi nhờ lông bơi rung nhịp nhàng.',
              ask: { id: 'q31_green', q: 'Trùng roi xanh có màu xanh vì có:', options: ['Lục lạp', 'Lông bơi', 'Chân giả', 'Vỏ cứng'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Đặc điểm của ai?',
          intro: 'Kéo mỗi đặc điểm vào đúng loài.',
          bins: [{ id: 'r', icon: '🌿', name: 'Trùng roi xanh' }, { id: 'g', icon: '👟', name: 'Trùng giày' }],
          items: [
            { icon: '〰️', name: 'Có một roi dài', bin: 'r' },
            { icon: '🟢', name: 'Có lục lạp màu xanh', bin: 'r' },
            { icon: '🔴', name: 'Có điểm mắt', bin: 'r' },
            { icon: '👟', name: 'Hình chiếc giày', bin: 'g' },
            { icon: '🪮', name: 'Phủ đầy lông bơi', bin: 'g' },
            { icon: '🕳️', name: 'Sống ở nước cống, rãnh', bin: 'g' }
          ],
          outro: 'Giỏi quá! Em đã phân biệt được hai loài trùng.'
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
            { id: 'q31_c1', q: 'Mẫu vật để quan sát nguyên sinh vật lấy từ:', options: ['Nước ao, hồ', 'Nước cất', 'Nước đá', 'Nước muối'], answer: 0 },
            { id: 'q31_c2', q: 'Lọ nuôi cấy cần đặt ở:', options: ['Chỗ có ánh sáng', 'Trong tủ lạnh', 'Trong hộp kín tối', 'Trên bếp lửa'], answer: 0 },
            { id: 'q31_c3', q: 'Nhỏ mẫu lên lam kính khoảng:', options: ['1 – 2 giọt', 'Cả cốc', '20 giọt', 'Không nhỏ giọt nào'], answer: 0 },
            { id: 'q31_c4', q: 'Sợi bông trong giọt nước giúp:', options: ['Giữ trùng bơi chậm lại', 'Giết trùng', 'Nhuộm màu trùng', 'Làm nước bốc hơi'], answer: 0 },
            { id: 'q31_c5', q: 'Soi tiêu bản ở vật kính nào trước?', options: ['10x', '40x', '100x', 'Không cần'], answer: 0 },
            { id: 'q31_c6', q: 'Trùng giày có hình:', options: ['Chiếc giày', 'Ngôi sao', 'Hình que', 'Hình xoắn'], answer: 0 },
            { id: 'q31_c7', q: 'Trùng giày di chuyển nhờ:', options: ['Lông bơi', 'Roi', 'Chân giả', 'Cánh'], answer: 0 },
            { id: 'q31_c8', q: 'Trùng roi xanh có màu xanh vì có:', options: ['Lục lạp', 'Lông bơi', 'Không bào', 'Vỏ đá vôi'], answer: 0 },
            { id: 'q31_c9', q: 'Dùng giấy thấm để:', options: ['Thấm nước thừa trên lam kính', 'Lau thị kính', 'Che ánh sáng', 'Nhuộm màu'], answer: 0 },
            { id: 'q31_c10', q: 'Trùng roi bơi theo kiểu:', options: ['Vừa tiến vừa xoay', 'Nhảy cóc', 'Bò bằng chân', 'Lăn tròn'], answer: 0 },
            { id: 'q31_c11', q: 'Loài nào có điểm mắt màu đỏ?', options: ['Trùng roi xanh', 'Trùng giày', 'Amip lị', 'Trùng sốt rét'], answer: 0 },
            { id: 'q31_c12', q: 'Trùng giày thường sống ở:', options: ['Nước cống, rãnh, nước đục', 'Trong máu người', 'Trên lá khô', 'Trong cát sa mạc'], answer: 0 }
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
            ['Trùng roi xanh', 'Một roi dài'],
            ['Trùng giày', 'Lông bơi'],
            ['Sợi bông', 'Giữ trùng chậm lại'],
            ['Vật kính 10x', 'Soi trước'],
            ['Vật kính 40x', 'Soi chi tiết'],
            ['Rơm, cỏ khô', 'Nuôi cấy trùng']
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
          title: 'Vẽ trùng roi và trùng giày',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'eug',
              name: '🌿 Trùng roi xanh',
              hint: 'Tô thân xanh lá, các hạt lục lạp xanh đậm, điểm mắt đỏ, vẽ roi dài.',
              shapes: [{ e: [460, 360, 240, 100] }, { c: [640, 350, 14] }, { l: [700, 360, 900, 300] }]
            },
            {
              id: 'para',
              name: '👟 Trùng giày',
              hint: 'Vẽ trùng giày hình chiếc giày, tô xanh nhạt, vẽ thật nhiều lông bơi xung quanh.',
              shapes: [{ p: 'M200 380 Q190 260 360 250 Q560 230 720 300 Q800 360 700 440 Q520 500 360 460 Q210 450 200 380 Z' }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q31_c1_draw', q: 'Mẫu vật để quan sát nguyên sinh vật lấy từ:', options: ['Nước ao, hồ', 'Nước cất', 'Nước đá', 'Nước muối'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 31',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c31_0', f: 'Cách nuôi cấy trùng?', b: 'Nước ao cho vào lọ rộng miệng có rơm, rạ, cỏ khô; đặt chỗ có ánh sáng' },
            { id: 'c31_1', f: 'Các bước làm tiêu bản?', b: 'Hút mẫu nhỏ 1 – 2 giọt lên lam kính, đậy lamen, thấm nước thừa' },
            { id: 'c31_2', f: 'Phân biệt trùng roi và trùng giày?', b: 'Trùng roi: có roi, lục lạp xanh; trùng giày: hình chiếc giày, có lông bơi' },
            { id: 'c31_3', f: 'Vì sao cho sợi bông vào giọt nước?', b: 'Sợi bông tạo "chuồng" nhỏ giữ trùng, giúp dễ quan sát' }
          ]
        }
      ]
    }
  ]
};
