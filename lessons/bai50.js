/* BÀI 50. NĂNG LƯỢNG TÁI TẠO – SGK KHTN 6 (Kết nối tri thức), trang 173–175
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai50 = {
  id: 'bai50',
  num: 50,
  title: 'Năng lượng tái tạo',
  chapter: 'Chương IX',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 173–175',
  goals: ['Lấy được ví dụ về một số loại năng lượng tái tạo thông dụng.', 'Nêu ưu điểm và nhược điểm của việc sử dụng năng lượng mặt trời.'],
  badge: { id: 'b50', icon: '♻️', name: 'Kĩ sư năng lượng xanh', desc: 'Hoàn thành [[5]] chặng chính của Bài 50' },
  stages: [
    {
      key: 'v2_kind',
      name: 'Tái tạo và không tái tạo',
      sub: 'Nguồn năng lượng trong tự nhiên',
      icon: '🌍',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Nguồn năng lượng trong tự nhiên',
          slides: [
            {
              art: 'renewVsNon',
              cap: 'Hình 50.1: Nguồn năng lượng tái tạo (a) và không tái tạo (b)',
              title: '🌍 Hai nhóm nguồn năng lượng',
              text: 'Chào {name}! **Nguồn năng lượng tái tạo** có sẵn trong thiên nhiên, **liên tục được bổ sung** qua các quá trình tự nhiên: Mặt Trời, gió, nước... **Nguồn năng lượng không tái tạo** (than đá, dầu mỏ, khí tự nhiên) phải mất **hàng triệu đến hàng trăm triệu năm** để hình thành, không bổ sung nhanh được nên sẽ **cạn kiệt** trong tương lai gần.',
              ask: {
                id: 'q50_non',
                q: 'Than đá là nguồn năng lượng không tái tạo vì:',
                options: ['Mất hàng triệu năm để hình thành, sẽ cạn kiệt', 'Nó có màu đen', 'Nó cháy được', 'Nó có ở khắp nơi'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Tái tạo hay không tái tạo?',
          intro: 'Kéo mỗi nguồn năng lượng vào đúng nhóm.',
          bins: [{ id: 'r', icon: '♻️', name: 'Tái tạo' }, { id: 'n', icon: '⛏️', name: 'Không tái tạo' }],
          items: [
            { icon: '☀️', name: 'Mặt Trời', bin: 'r' },
            { icon: '🌬️', name: 'Gió', bin: 'r' },
            { icon: '🌊', name: 'Sóng biển, thuỷ triều', bin: 'r' },
            { icon: '🌾', name: 'Rơm rạ, gỗ (sinh khối)', bin: 'r' },
            { icon: '⛏️', name: 'Than đá', bin: 'n' },
            { icon: '🛢️', name: 'Dầu mỏ, xăng', bin: 'n' },
            { icon: '🔥', name: 'Khí tự nhiên', bin: 'n' }
          ],
          outro: 'Mặt Trời, gió, nước, sinh khối là **tái tạo**. Than, dầu, khí tự nhiên là **không tái tạo**.'
        }
      ]
    },
    {
      key: 'v2_renew',
      name: 'Các nguồn tái tạo',
      sub: 'Mặt Trời, gió, nước...',
      icon: '♻️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Nguồn năng lượng tái tạo',
          slides: [
            {
              art: 'renewSources',
              cap: 'Các nguồn năng lượng tái tạo',
              title: '♻️ Năm nguồn năng lượng tái tạo',
              text: '**Mặt Trời** và **gió** luôn có sẵn, coi như **vô hạn**. **Năng lượng nước** lấy từ sức chảy của dòng nước, **thuỷ triều, sóng biển**. **Năng lượng địa nhiệt** lấy từ **sức nóng trong lòng Trái Đất** (giếng phun, suối nước nóng, gần núi lửa). **Năng lượng sinh khối** lấy từ **thực vật, gỗ, rơm, rác và chất thải**.',
              ask: { id: 'q50_geo', q: 'Năng lượng địa nhiệt lấy từ:', options: ['Sức nóng bên trong lõi Trái Đất', 'Gió thổi', 'Ánh trăng', 'Than đá'], answer: 0 }
            },
            {
              art: 'solarUses',
              cap: 'Hình 50.2: Sử dụng năng lượng mặt trời',
              title: '☀️ Năng lượng mặt trời',
              text: '**Ưu điểm** của nguồn tái tạo: được bổ sung **nhanh chóng**, dùng để tạo ra **điện và nhiệt**, **ít tác động tiêu cực** đến môi trường. **Pin mặt trời** biến ánh sáng thành **điện năng**; cây xanh dùng ánh sáng để lớn, từ nông sản và phế phẩm làm ra **nhiên liệu sinh học**. **Nhược điểm**: ban đêm, trời nhiều mây thì pin mặt trời **không tạo được điện**; pin mặt trời cũ chứa **hoá chất độc hại**, nếu không thu gom sẽ thành **rác thải**.',
              ask: {
                id: 'q50_night',
                q: 'Một nhược điểm của pin mặt trời là:',
                options: ['Ban đêm không tạo ra điện', 'Gây nhiều khói bụi', 'Sẽ cạn kiệt như than', 'Phát ra tiếng ồn lớn'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Tìm hiểu thêm',
          questions: [
            { id: 'q50_k1', q: 'Bình nước nóng năng lượng mặt trời có thể đun nước đến trên:', options: ['60 °C', '0 °C', '500 °C', '-10 °C'], answer: 0 },
            {
              id: 'q50_k2',
              q: 'Nếu dầu và than cạn kiệt, chúng ta nên:',
              options: ['Dùng nhiều hơn năng lượng tái tạo', 'Ngừng dùng điện mãi mãi', 'Đốt thêm rừng', 'Không làm gì'],
              answer: 0
            },
            { id: 'q50_k3', q: 'Năng lượng sinh khối lấy từ:', options: ['Thực vật, gỗ, rơm, rác thải', 'Dầu mỏ', 'Đá vôi', 'Kim loại'], answer: 0 }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Thị trấn xanh',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🏙️',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'greenTown',
          title: 'Phòng thí nghiệm: thắp sáng thị trấn xanh',
          intro: 'Em là **kĩ sư năng lượng**! Xây nhà máy điện để thắp sáng **4 ngôi nhà**, thử cả **ban đêm**, rồi dùng **sức nước** làm chong chóng nâng vật lên.',
          tasks: [
            { k: 'green', t: 'Thắp sáng 4 nhà chỉ bằng **năng lượng tái tạo**' },
            { k: 'night', t: 'Chuyển sang **ban đêm** khi có pin mặt trời' },
            { k: 'lift', t: 'Dùng **chong chóng nước** kéo vật lên cao' }
          ],
          questions: [
            {
              id: 'q50_lab1',
              q: 'Nhà máy nhiệt điện than có nhược điểm:',
              options: ['Thải khói ô nhiễm, than sẽ cạn kiệt', 'Không tạo ra điện', 'Chỉ chạy ban ngày', 'Không cần nhiên liệu'],
              answer: 0
            },
            {
              id: 'q50_lab2',
              q: 'Trong mô hình chong chóng nước, năng lượng nước chuyển hoá thành:',
              options: ['Động năng của chong chóng rồi thế năng của vật', 'Quang năng', 'Hoá năng', 'Năng lượng âm'],
              answer: 0
            }
          ],
          outro: 'Ưu tiên **năng lượng tái tạo** giúp bảo vệ môi trường và không sợ cạn kiệt!'
        }
      ]
    },
    {
      key: 'v2_model',
      name: 'Mô hình tua-bin',
      sub: 'Tự làm ở nhà',
      icon: '🛠️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Tự làm mô hình tua-bin nước',
          slides: [
            {
              art: 'waterWheel',
              cap: 'Hình 50.4: Cách làm chong chóng quay',
              title: '🛠️ Chong chóng nước',
              text: 'Làm **chong chóng** cắt từ vỏ lon nước ngọt, gắn vào một **que cứng** làm trục quay. Buộc một vật nhẹ (nút áo) vào sợi dây dài khoảng 1 m, quấn quanh trục. Đặt cánh chong chóng **dưới vòi nước** rồi mở vòi: sức nước làm chong chóng **quay** và **nâng vật lên cao**. Năng lượng của dòng nước → **động năng** của chong chóng → **thế năng** của vật.',
              ask: { id: 'q50_wheel', q: 'Muốn chong chóng quay nhanh hơn, em có thể:', options: ['Mở vòi nước mạnh hơn', 'Khoá vòi nước', 'Bẻ bớt cánh', 'Buộc vật nặng hơn'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Thiết bị dùng năng lượng gì?',
          intro: 'Chạm từng thiết bị rồi chọn nguồn năng lượng tái tạo nó dùng.',
          materials: ['Mặt Trời', 'Gió', 'Nước'],
          items: [
            { name: 'Đèn đường dùng pin mặt trời', icon: '🚦', answer: 'Mặt Trời' },
            { name: 'Bình nước nóng trên mái nhà', icon: '🚿', answer: 'Mặt Trời' },
            { name: 'Cối xay gió', icon: '🌬️', answer: 'Gió' },
            { name: 'Thuyền buồm', icon: '⛵', answer: 'Gió' },
            { name: 'Nhà máy thuỷ điện Hoà Bình', icon: '🏞️', answer: 'Nước' },
            { name: 'Cọn nước đưa nước lên ruộng', icon: '🎡', answer: 'Nước' }
          ],
          outro: 'Gia đình em có thể dùng **bình nước nóng năng lượng mặt trời**, **đèn năng lượng mặt trời** thay cho điện lưới!'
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
              id: 'q50_c1',
              q: 'Nguồn năng lượng tái tạo là nguồn:',
              options: ['Có sẵn trong thiên nhiên, liên tục được bổ sung', 'Sẽ cạn kiệt rất nhanh', 'Chỉ có trong phòng thí nghiệm', 'Do con người tạo ra từ không'],
              answer: 0
            },
            { id: 'q50_c2', q: 'Nguồn nào là năng lượng tái tạo?', options: ['Gió', 'Than đá', 'Xăng', 'Khí tự nhiên'], answer: 0 },
            { id: 'q50_c3', q: 'Nguồn nào là năng lượng không tái tạo?', options: ['Dầu mỏ', 'Mặt Trời', 'Gió', 'Sóng biển'], answer: 0 },
            { id: 'q50_c4', q: 'Nhiên liệu hoá thạch gồm:', options: ['Than đá, dầu mỏ, khí tự nhiên', 'Gỗ, rơm, rạ', 'Gió, nước', 'Ánh sáng, nhiệt'], answer: 0 },
            { id: 'q50_c5', q: 'Pin mặt trời biến năng lượng ánh sáng thành:', options: ['Điện năng', 'Hoá năng', 'Thế năng', 'Năng lượng âm'], answer: 0 },
            { id: 'q50_c6', q: 'Ưu điểm của năng lượng tái tạo:', options: ['Ít tác động tiêu cực đến môi trường', 'Gây nhiều khói bụi', 'Sẽ cạn kiệt', 'Rất khó tìm'], answer: 0 },
            {
              id: 'q50_c7',
              q: 'Năng lượng nước lấy từ:',
              options: ['Sức chảy của dòng nước, thuỷ triều, sóng biển', 'Nước đá trong tủ lạnh', 'Nước trong cốc', 'Hơi nước trong nồi'],
              answer: 0
            },
            { id: 'q50_c8', q: 'Năng lượng sinh khối lấy từ:', options: ['Thực vật, gỗ, rơm, rác thải', 'Than đá', 'Đá cuội', 'Kim loại'], answer: 0 },
            { id: 'q50_c9', q: 'Than đá, dầu mỏ hình thành trong khoảng:', options: ['Hàng triệu đến hàng trăm triệu năm', 'Vài ngày', 'Một năm', 'Mười năm'], answer: 0 },
            {
              id: 'q50_c10',
              q: 'Nhược điểm của pin mặt trời:',
              options: ['Ban đêm, trời nhiều mây không tạo điện; pin cũ chứa hoá chất độc', 'Gây khói đen', 'Tốn than đá', 'Quá ồn'],
              answer: 0
            },
            { id: 'q50_c11', q: 'Suối nước nóng, giếng phun gần núi lửa cho năng lượng:', options: ['Địa nhiệt', 'Gió', 'Mặt Trời', 'Than'], answer: 0 },
            { id: 'q50_c12', q: 'Năng lượng mặt trời và gió được coi là:', options: ['Vô hạn', 'Sắp cạn kiệt', 'Không dùng được', 'Rất độc hại'], answer: 0 }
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
            ['Mặt Trời', 'Pin mặt trời'],
            ['Gió', 'Tua-bin gió'],
            ['Nước', 'Thuỷ điện'],
            ['Than đá', 'Sẽ cạn kiệt'],
            ['Địa nhiệt', 'Nhiệt lòng đất'],
            ['Sinh khối', 'Gỗ, rơm, rác']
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
          title: 'Vẽ năng lượng xanh',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'turbine',
              name: '🌬️ Tua-bin gió',
              hint: 'Vẽ tua-bin gió màu trắng trên đồi xanh, ba cánh quạt dài.',
              shapes: [{ l: [500, 220, 480, 520] }, { l: [500, 220, 500, 60] }, { l: [500, 220, 640, 300] }, { l: [500, 220, 360, 300] }, { c: [500, 220, 16] }, { p: 'M100 560 Q500 440 900 560' }]
            },
            {
              id: 'solar',
              name: '☀️ Nhà có pin mặt trời',
              hint: 'Vẽ ngôi nhà có tấm pin mặt trời màu xanh trên mái và Mặt Trời chiếu sáng.',
              shapes: [{ b: [300, 300, 400, 220] }, { p: 'M260 300 L500 140 L740 300 Z' }, { p: 'M420 240 L560 160 L620 210 L480 290 Z' }, { c: [820, 110, 50] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: {
            id: 'q50_c1_draw',
            q: 'Nguồn năng lượng tái tạo là nguồn:',
            options: ['Có sẵn trong thiên nhiên, liên tục được bổ sung', 'Sẽ cạn kiệt rất nhanh', 'Chỉ có trong phòng thí nghiệm', 'Do con người tạo ra từ không'],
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
          title: 'Thẻ ghi nhớ Bài 50',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c50_0', f: 'Nguồn năng lượng tái tạo là gì?', b: 'Nguồn có sẵn trong thiên nhiên, liên tục được bổ sung qua các quá trình tự nhiên' },
            { id: 'c50_1', f: 'Kể tên các nguồn năng lượng tái tạo?', b: 'Mặt Trời, gió, nước, sinh khối, địa nhiệt...' },
            { id: 'c50_2', f: 'Nguồn không tái tạo là gì?', b: 'Than đá, dầu mỏ, khí tự nhiên: mất hàng triệu năm hình thành, sẽ cạn kiệt' },
            { id: 'c50_3', f: 'Ưu điểm của năng lượng tái tạo?', b: 'Được bổ sung nhanh, tạo điện và nhiệt, ít tác động tiêu cực đến môi trường' }
          ]
        }
      ]
    }
  ]
};
