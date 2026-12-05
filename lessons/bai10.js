/* BÀI 10. CÁC THỂ CỦA CHẤT VÀ SỰ CHUYỂN THỂ – SGK KHTN 6 (Kết nối tri thức), trang 30–35
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai10 = {
  id: 'bai10',
  num: 10,
  title: 'Các thể của chất và sự chuyển thể',
  chapter: 'Chương II',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 30–35',
  goals: ['Trình bày và đưa được ví dụ về đặc điểm cơ bản ba thể của chất.', 'Nêu được khái niệm sự nóng chảy, sự đông đặc, sự hoá hơi (sự sôi, sự bay hơi) và sự ngưng tụ.', 'Trình bày được quá trình diễn ra sự chuyển thể.', 'Tiến hành được thí nghiệm về sự chuyển thể của chất.'],
  badge: { id: 'b10', icon: '💧', name: 'Phù thuỷ chuyển thể', desc: 'Hoàn thành [[5]] chặng chính của Bài 10' },
  stages: [
    {
      key: 'v2_states',
      name: 'Ba thể của chất',
      sub: 'Rắn, lỏng, khí',
      icon: '🧊',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Các thể của chất',
          slides: [
            {
              art: 'particles',
              cap: 'Các hạt ở ba thể',
              title: '🧊💧💨 Rắn, lỏng, khí',
              text: 'Chào {name}! Nước có thể ở **thể rắn** (nước đá, băng, tuyết), **thể lỏng**, **thể khí** (hơi nước). Mọi chất trên Trái Đất thường ở một trong ba thể đó: đất đá ở thể rắn; xăng, dầu ở thể lỏng; không khí ở thể khí.',
              ask: { id: 'q10_gas', q: 'Không khí trong lốp xe ở thể nào?', options: ['Khí', 'Rắn', 'Lỏng', 'Không có thể nào'], answer: 0 }
            },
            {
              art: 'particles',
              cap: 'Bảng 10.2',
              title: '🔬 Các hạt sắp xếp thế nào?',
              text: 'Ở **thể rắn**, các hạt xếp **trật tự**, chỉ dao động tại chỗ: vật có **hình dạng cố định**. Ở **thể lỏng**, các hạt **trượt lên nhau**: chất lỏng có hình dạng của **phần vật chứa** nó, rót được. Ở **thể khí**, các hạt **chuyển động tự do**, chiếm đầy vật chứa, **dễ lan toả**.',
              ask: { id: 'q10_shape', q: 'Chất ở thể nào có **hình dạng cố định**?', options: ['Thể rắn', 'Thể lỏng', 'Thể khí', 'Cả ba thể'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'syringe',
          title: 'Phòng thí nghiệm: chất có bị nén không? (Hình 10.1 đến 10.3)',
          intro: 'Thử ấn miếng gỗ, xi-lanh chứa nước và xi-lanh chứa không khí (đã bịt đầu).',
          tasks: [{ k: 'wood', t: 'Ấn miếng gỗ' }, { k: 'water', t: 'Ấn xi-lanh nước' }, { k: 'air', t: 'Ấn xi-lanh không khí' }],
          questions: [{ id: 'q10_comp', q: 'Chất ở thể nào **dễ bị nén** nhất?', options: ['Thể khí', 'Thể rắn', 'Thể lỏng', 'Như nhau'], answer: 0 }],
          outro: 'Chất rắn **rất khó nén**, chất lỏng **khó nén**, chất khí **dễ bị nén**.'
        }
      ]
    },
    {
      key: 'v2_melt',
      name: 'Nóng chảy, đông đặc',
      sub: 'Thác nước hai mùa',
      icon: '❄️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Sự nóng chảy và sự đông đặc',
          slides: [
            {
              art: 'waterfall',
              opt: { winter: true },
              cap: 'Hình 10.4b: Thác nước mùa đông',
              title: '❄️ Sự đông đặc',
              text: 'Trời rất lạnh ở Sa Pa, Mẫu Sơn: nước **đóng băng**, chuyển từ thể **lỏng** sang thể **rắn**. Quá trình đó gọi là **sự đông đặc**.',
              ask: { id: 'q10_freeze', q: 'Nước đóng băng là sự:', options: ['Đông đặc', 'Nóng chảy', 'Bay hơi', 'Ngưng tụ'], answer: 0 }
            },
            {
              art: 'waterfall',
              cap: 'Hình 10.4a: Thác nước mùa hè',
              title: '☀️ Sự nóng chảy',
              text: 'Trời ấm lên, băng tuyết **tan ra**: chất chuyển từ thể **rắn** sang thể **lỏng** gọi là **sự nóng chảy**. Nó xảy ra ở một nhiệt độ xác định gọi là **nhiệt độ nóng chảy**. Mỗi chất nóng chảy và đông đặc **ở cùng một nhiệt độ**: nước là **0 °C**.',
              ask: {
                id: 'q10_melt',
                q: 'Để cục nước đá ở nhiệt độ phòng, nước đá sẽ:',
                options: ['Nóng chảy thành nước lỏng', 'Đông đặc hơn', 'Bay hơi ngay thành khí', 'Không đổi'],
                answer: 0
              }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_boil',
      name: 'Bay hơi, sôi, ngưng tụ',
      sub: 'Phòng thí nghiệm nhiệt độ',
      icon: '♨️',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Sự hoá hơi và sự ngưng tụ',
          slides: [
            {
              art: 'evapBoil',
              cap: 'Hình 10.6: Sự bay hơi và sự sôi',
              title: '♨️ Bay hơi và sôi',
              text: 'Chất chuyển từ thể **lỏng** sang thể **hơi** là **sự hoá hơi**. Hoá hơi trên **bề mặt** chất lỏng là **sự bay hơi**; xảy ra **cả trên bề mặt và trong lòng** chất lỏng là **sự sôi**. Ngược lại, từ thể hơi sang thể lỏng là **sự ngưng tụ**.',
              points: ['Bay hơi và ngưng tụ xảy ra **ở mọi nhiệt độ**.', 'Sự sôi chỉ xảy ra ở **nhiệt độ sôi** (nước: 100 °C).'],
              ask: { id: 'q10_cond', q: 'Hơi nước gặp lạnh thành giọt nước là sự:', options: ['Ngưng tụ', 'Bay hơi', 'Nóng chảy', 'Sôi'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'heatCurve',
          title: 'Phòng thí nghiệm: theo dõi nhiệt độ (Hình 10.5, 10.8)',
          intro: 'Đun nóng cốc **nước đá**. Theo dõi nhiệt kế, đồ thị và bảng ghi kết quả.',
          tasks: [{ k: 'melt', t: 'Quan sát nước đá **nóng chảy**' }, { k: 'boil', t: 'Quan sát nước **sôi**' }],
          questions: [
            { id: 'q10_t0', q: 'Trong lúc nước đá đang nóng chảy, nhiệt độ:', options: ['Giữ nguyên 0 °C', 'Tăng liên tục', 'Giảm dần', 'Lên 100 °C'], answer: 0 },
            { id: 'q10_t100', q: 'Trong lúc nước đang sôi, nhiệt độ:', options: ['Giữ nguyên 100 °C', 'Tăng mãi', 'Giảm về 0 °C', 'Thay đổi lung tung'], answer: 0 }
          ],
          outro: 'Sự nóng chảy, sự đông đặc, sự sôi xảy ra ở **nhiệt độ xác định**.'
        }
      ]
    },
    {
      key: 'v2_cycle',
      name: 'Vòng tuần hoàn của nước',
      sub: 'Sơ đồ chuyển thể',
      icon: '🌧️',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Chuyển thể trong tự nhiên',
          slides: [
            {
              art: 'stateCycle',
              cap: 'Sơ đồ sự chuyển thể',
              title: '🔄 Sơ đồ chuyển thể',
              text: 'Rắn ⇄ lỏng: **nóng chảy**, **đông đặc**. Lỏng ⇄ khí: **hoá hơi**, **ngưng tụ**.',
              ask: { id: 'q10_map', q: 'Chất chuyển từ thể rắn sang thể lỏng gọi là:', options: ['Nóng chảy', 'Đông đặc', 'Ngưng tụ', 'Hoá hơi'], answer: 0 }
            },
            {
              art: 'waterCycle',
              cap: 'Vòng tuần hoàn của nước',
              title: '🌧️ Mây và mưa',
              text: 'Nước trên mặt đất **bay hơi**, bị gió cuốn lên cao, gặp lạnh **ngưng tụ** thành **mây**. Mây đủ nặng rơi xuống thành **mưa**, rồi chảy về sông, biển.',
              ask: { id: 'q10_cloud', q: 'Mây được tạo thành nhờ sự:', options: ['Ngưng tụ', 'Nóng chảy', 'Đông đặc', 'Sôi'], answer: 0 }
            },
            {
              art: 'evapBoil',
              cap: 'Em có biết?',
              title: '⛰️ Nấu cơm trên núi cao',
              text: 'Trên núi cao, áp suất không khí thấp, nước **sôi ở nhiệt độ thấp hơn 100 °C** nên nấu cơm **khó chín**.'
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Gọi tên sự chuyển thể',
          intro: 'Chạm vào từng hiện tượng, rồi chọn tên sự chuyển thể.',
          materials: ['Nóng chảy', 'Đông đặc', 'Bay hơi', 'Ngưng tụ'],
          items: [
            { name: 'Cây kem để ngoài nắng tan ra', icon: '🍦', answer: 'Nóng chảy' },
            { name: 'Nước trong ngăn đá thành đá', icon: '🧊', answer: 'Đông đặc' },
            { name: 'Quần áo phơi nắng khô dần', icon: '👕', answer: 'Bay hơi' },
            { name: 'Sương đọng trên lá buổi sáng', icon: '🍃', answer: 'Ngưng tụ' }
          ],
          outro: 'Giỏi quá! Chuyển thể diễn ra quanh em mỗi ngày.'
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
            { id: 'q10_c1', q: 'Ba thể của chất là:', options: ['Rắn, lỏng, khí', 'Nóng, lạnh, ấm', 'To, nhỏ, vừa', 'Đỏ, xanh, vàng'], answer: 0 },
            { id: 'q10_c2', q: 'Chất lỏng có hình dạng:', options: ['Của phần vật chứa nó', 'Cố định', 'Hình tròn', 'Hình vuông'], answer: 0 },
            { id: 'q10_c3', q: 'Chất khí:', options: ['Dễ lan toả, dễ bị nén', 'Có hình dạng cố định', 'Rất khó nén', 'Không chiếm chỗ'], answer: 0 },
            { id: 'q10_c4', q: 'Sự chuyển từ thể rắn sang thể lỏng gọi là:', options: ['Sự nóng chảy', 'Sự đông đặc', 'Sự ngưng tụ', 'Sự bay hơi'], answer: 0 },
            { id: 'q10_c5', q: 'Sự chuyển từ thể lỏng sang thể rắn gọi là:', options: ['Sự đông đặc', 'Sự nóng chảy', 'Sự sôi', 'Sự bay hơi'], answer: 0 },
            { id: 'q10_c6', q: 'Nước nóng chảy và đông đặc ở:', options: ['0 °C', '100 °C', '50 °C', '37 °C'], answer: 0 },
            { id: 'q10_c7', q: 'Sự bay hơi xảy ra ở:', options: ['Bề mặt chất lỏng, ở mọi nhiệt độ', 'Chỉ ở 100 °C', 'Trong lòng chất rắn', 'Chỉ ban đêm'], answer: 0 },
            { id: 'q10_c8', q: 'Sự sôi xảy ra:', options: ['Cả trên bề mặt và trong lòng chất lỏng', 'Chỉ trên bề mặt', 'Ở mọi nhiệt độ', 'Trong chất rắn'], answer: 0 },
            { id: 'q10_c9', q: 'Nước sôi ở (điều kiện thường):', options: ['100 °C', '0 °C', '50 °C', '200 °C'], answer: 0 },
            { id: 'q10_c10', q: 'Sương đọng trên lá vào sáng sớm là do:', options: ['Sự ngưng tụ', 'Sự nóng chảy', 'Sự đông đặc', 'Sự sôi'], answer: 0 },
            { id: 'q10_c11', q: 'Trong khi nước đá nóng chảy, nhiệt độ:', options: ['Không thay đổi', 'Tăng nhanh', 'Giảm', 'Lên 100 °C'], answer: 0 },
            { id: 'q10_c12', q: 'Trên núi cao nấu cơm khó chín vì:', options: ['Nước sôi ở nhiệt độ thấp hơn 100 °C', 'Nước sôi ở 200 °C', 'Không có nước', 'Gạo cứng hơn'], answer: 0 }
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
            ['Nóng chảy', 'Rắn sang lỏng'],
            ['Đông đặc', 'Lỏng sang rắn'],
            ['Hoá hơi', 'Lỏng sang hơi'],
            ['Ngưng tụ', 'Hơi sang lỏng'],
            ['Nước đá tan', '0 °C'],
            ['Nước sôi', '100 °C']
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
          title: 'Vẽ vòng tuần hoàn của nước',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'cycle',
              name: '🌧️ Vòng tuần hoàn của nước',
              hint: 'Tô biển màu xanh, mây trắng, mưa và Mặt Trời. Ghi chữ: bay hơi, ngưng tụ, mưa.',
              shapes: [
                { c: [130, 120, 60, 'Mặt Trời'] },
                { e: [480, 140, 160, 60] },
                { b: [40, 520, 520, 160, 'Biển'] },
                { p: 'M560 680 L700 340 L900 680 Z' },
                { a: [200, 500, 300, 220] },
                { a: [600, 220, 680, 380] }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q10_c1_draw', q: 'Ba thể của chất là:', options: ['Rắn, lỏng, khí', 'Nóng, lạnh, ấm', 'To, nhỏ, vừa', 'Đỏ, xanh, vàng'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 10',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c10_0', f: 'Đặc điểm ba thể của chất?', b: 'Rắn: hình dạng cố định, rất khó nén. Lỏng: có hình dạng vật chứa, khó nén. Khí: lan toả, dễ nén' },
            { id: 'c10_1', f: 'Nóng chảy và đông đặc?', b: 'Rắn sang lỏng là nóng chảy; lỏng sang rắn là đông đặc; nước ở 0 °C' },
            { id: 'c10_2', f: 'Bay hơi khác sôi thế nào?', b: 'Bay hơi: trên bề mặt, mọi nhiệt độ. Sôi: cả trong lòng chất lỏng, ở nhiệt độ sôi' },
            { id: 'c10_3', f: 'Ngưng tụ là gì?', b: 'Chất chuyển từ thể hơi sang thể lỏng, ví dụ tạo thành mây, sương' }
          ]
        }
      ]
    }
  ]
};
