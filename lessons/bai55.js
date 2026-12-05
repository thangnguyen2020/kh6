/* BÀI 55. NGÂN HÀ – SGK KHTN 6 (Kết nối tri thức), trang 190–192
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai55 = {
  id: 'bai55',
  num: 55,
  title: 'Ngân Hà',
  chapter: 'Chương X',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 190–192',
  goals: ['Sử dụng tranh ảnh (hình vẽ hoặc học liệu điện tử) chỉ ra được hệ Mặt Trời là một phần nhỏ của Ngân Hà.'],
  badge: { id: 'b55', icon: '🌌', name: 'Nhà du hành Ngân Hà', desc: 'Hoàn thành [[5]] chặng chính của Bài 55' },
  stages: [
    {
      key: 'v2_what',
      name: 'Ngân Hà là gì?',
      sub: 'Dòng sông bạc trên trời',
      icon: '🌌',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Ngân Hà',
          slides: [
            {
              art: 'milkyWay',
              cap: 'Ảnh Ngân Hà nhìn từ Trái Đất',
              title: '🌌 Dòng sông bạc',
              text: 'Chào {name}! Vào **đêm trời trong, không Trăng**, nhìn bầu trời ta thấy xen giữa các vì sao là một **dải sáng mờ vắt ngang bầu trời**. Người châu Á thấy nó giống **dòng sông bạc** nên gọi là **Ngân Hà** (chữ Hán: **Ngân** là bạc, **Hà** là sông). Ngân Hà là tập hợp **hàng trăm tỉ thiên thể** liên kết với nhau bằng **lực hấp dẫn**, trong đó có **hệ Mặt Trời** của chúng ta.',
              ask: { id: 'q55_name', q: 'Chữ "Ngân Hà" có nghĩa là:', options: ['Dòng sông bạc', 'Ngôi sao vàng', 'Mặt Trời lớn', 'Đám mây trắng'], answer: 0 }
            },
            {
              art: 'galaxyMap',
              cap: 'Hình 55.1: Ngân Hà nhìn từ trên xuống',
              title: '🌀 Hình xoắn ốc',
              text: 'Nhìn từ trên xuống, Ngân Hà có **hình xoắn ốc** với **4 vòng xoắn chính** (4 cánh tay). Hệ Mặt Trời nằm **gần rìa** một vòng xoắn, nên từ Trái Đất ta chỉ thấy **một mẩu** của vòng xoắn đó, trông như **dòng sông**. Đường kính Ngân Hà khoảng **100 000 năm ánh sáng**, bề dày khoảng **300 năm ánh sáng**.',
              ask: { id: 'q55_shape', q: 'Nhìn từ trên xuống, Ngân Hà có hình:', options: ['Xoắn ốc', 'Vuông', 'Tam giác', 'Hình cái chổi'], answer: 0 }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Năm ánh sáng',
          questions: [
            {
              id: 'q55_k1',
              q: 'Một năm ánh sáng là:',
              options: ['Quãng đường ánh sáng đi được trong 1 năm', 'Thời gian 1 năm có nắng', 'Một năm có nhiều ánh sáng', 'Đơn vị đo khối lượng'],
              answer: 0
            },
            { id: 'q55_k2', q: 'Ánh sáng truyền đi với tốc độ gần:', options: ['300 000 km/s', '300 km/h', '3 m/s', '30 km/s'], answer: 0 },
            {
              id: 'q55_k3',
              q: 'Muốn thấy rõ dải Ngân Hà, nên quan sát vào:',
              options: ['Đêm trời trong, không Trăng, xa đèn', 'Buổi trưa nắng', 'Đêm trăng tròn', 'Khi trời mưa'],
              answer: 0
            }
          ]
        }
      ]
    },
    {
      key: 'v2_sun',
      name: 'Hệ Mặt Trời trong Ngân Hà',
      sub: 'Đồng xu và lục địa',
      icon: '🪙',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Ngân Hà và hệ Mặt Trời',
          slides: [
            {
              art: 'galaxyMap',
              cap: 'Hình 55.3: Vị trí hệ Mặt Trời trong Ngân Hà',
              title: '📍 Ta ở đâu?',
              text: 'Hệ Mặt Trời nằm ở **rìa một vòng xoắn** của Ngân Hà, cách **tâm** Ngân Hà khoảng **26 000 năm ánh sáng**. Mặt Trời chuyển động quanh tâm Ngân Hà với tốc độ lên tới **220 000 m/s**, nhưng phải mất khoảng **230 triệu năm** mới quay được **1 vòng**!',
              ask: { id: 'q55_pos', q: 'Hệ Mặt Trời nằm ở đâu trong Ngân Hà?', options: ['Gần rìa một vòng xoắn', 'Chính giữa tâm', 'Ngoài Ngân Hà', 'Ở mọi nơi'], answer: 0 }
            },
            {
              art: 'galaxyCoin',
              cap: 'So sánh kích thước',
              title: '🪙 Nhỏ bé biết bao!',
              text: 'Kích thước hệ Mặt Trời **vô cùng nhỏ** so với Ngân Hà. Nếu xem hệ Mặt Trời bé bằng **một đồng xu**, thì Ngân Hà phải lớn bằng **cả một lục địa**! Vũ trụ còn có **hàng nghìn tỉ thiên hà** khác; Ngân Hà chỉ là **một thiên hà hình xoắn ốc**.',
              ask: { id: 'q55_coin', q: 'Nếu hệ Mặt Trời bằng đồng xu thì Ngân Hà lớn bằng:', options: ['Cả một lục địa', 'Một quả bóng', 'Một ngôi nhà', 'Một cái bàn'], answer: 0 }
            }
          ]
        },
        {
          type: 'order',
          id: 'q55_order',
          title: 'Xếp từ nhỏ đến lớn',
          intro: 'Kéo để xếp các thiên thể từ nhỏ nhất đến lớn nhất.',
          items: ['🌙 Mặt Trăng', '🌍 Trái Đất', '☀️ Mặt Trời', '🪐 Hệ Mặt Trời', '🌌 Ngân Hà'],
          outro: 'Hệ Mặt Trời chỉ là **một phần rất nhỏ** của Ngân Hà!'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Du hành Ngân Hà',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'galaxyLab',
          title: 'Phòng thí nghiệm: du hành Ngân Hà',
          intro: 'Tìm **vị trí hệ Mặt Trời** trong Ngân Hà, **phóng to** để bay về Trái Đất, tìm cách **ngắm dải Ngân Hà**, rồi thổi **chong chóng Ngân Hà**!',
          tasks: [
            { k: 'find', t: 'Chỉ ra **vị trí hệ Mặt Trời**' },
            { k: 'zoom', t: 'Phóng to đến **Trái Đất**' },
            { k: 'see', t: 'Làm cho **dải Ngân Hà** hiện ra' },
            { k: 'pinwheel', t: 'Thổi **chong chóng Ngân Hà** quay' }
          ],
          questions: [
            {
              id: 'q55_lab1',
              q: 'Vì sao ở thành phố khó thấy dải Ngân Hà?',
              options: ['Ánh đèn thành phố làm bầu trời sáng, che mờ', 'Thành phố không có Ngân Hà', 'Ngân Hà chỉ có ở nông thôn', 'Vì nhà cao quá'],
              answer: 0
            },
            { id: 'q55_lab2', q: 'Mặt Trời quay một vòng quanh tâm Ngân Hà mất khoảng:', options: ['230 triệu năm', '1 năm', '24 giờ', '100 năm'], answer: 0 }
          ],
          outro: 'Hệ Mặt Trời là **một phần nhỏ** của Ngân Hà; Ngân Hà là **một trong hàng nghìn tỉ** thiên hà.'
        }
      ]
    },
    {
      key: 'v2_know',
      name: 'Em có biết?',
      sub: 'Ga-li-lê và đài thiên văn',
      icon: '🔭',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Em có biết?',
          slides: [
            {
              art: 'galaxyPinwheel',
              cap: 'Hình 55.2: Cách làm mô hình Ngân Hà',
              title: '🌀 Mô hình Ngân Hà',
              text: 'Cắt tấm bìa **xanh thẫm**, vẽ Ngân Hà xoắn **trắng mờ** với nhiều chấm sáng, rồi làm thành **chong chóng**. Thổi gió mạnh, em sẽ thấy Ngân Hà **đang quay**. Thật vậy: Ngân Hà chuyển động trong vũ trụ với tốc độ khoảng **600 000 m/s** và còn **tự quay quanh lõi** của nó.',
              ask: {
                id: 'q55_move',
                q: 'Ngân Hà có đứng yên không?',
                options: ['Không, nó chuyển động và tự quay quanh lõi', 'Có, đứng yên mãi', 'Chỉ quay khi có gió', 'Chỉ chuyển động ban ngày'],
                answer: 0
              }
            },
            {
              art: 'observatory',
              cap: 'Hình 55.4–55.5: Đài thiên văn ở Việt Nam',
              title: '🔭 Ga-li-lê và đài thiên văn',
              text: '**Ga-li-lê** là người đầu tiên quan sát được các ngôi sao riêng biệt trong dải Ngân Hà, năm **1610**. Ngày nay người ta biết ngoài Ngân Hà còn **hàng nghìn tỉ thiên hà** khác. **Đài thiên văn** có kính thiên văn để quan sát, nghiên cứu các thiên thể. Ở Việt Nam có **Đài thiên văn Hoà Lạc** (Hà Nội) và **Đài thiên văn Nha Trang** (hoàn thành năm 2017).',
              ask: { id: 'q55_gal', q: 'Người đầu tiên quan sát được các ngôi sao riêng biệt trong Ngân Hà là:', options: ['Ga-li-lê', 'Niu-tơn', 'Jun', 'Ê-đi-xơn'], answer: 0 }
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
            {
              id: 'q55_c1',
              q: 'Ngân Hà là:',
              options: ['Tập hợp hàng trăm tỉ thiên thể liên kết bằng lực hấp dẫn', 'Một con sông trên Trái Đất', 'Một ngôi sao', 'Một hành tinh'],
              answer: 0
            },
            { id: 'q55_c2', q: 'Ngân Hà có bao nhiêu vòng xoắn chính?', options: ['4', '2', '8', '1'], answer: 0 },
            { id: 'q55_c3', q: 'Hệ Mặt Trời nằm ở:', options: ['Rìa một vòng xoắn của Ngân Hà', 'Tâm Ngân Hà', 'Ngoài Ngân Hà', 'Giữa hai thiên hà'], answer: 0 },
            { id: 'q55_c4', q: 'Hệ Mặt Trời cách tâm Ngân Hà khoảng:', options: ['26 000 năm ánh sáng', '26 km', '1 AU', '100 năm ánh sáng'], answer: 0 },
            { id: 'q55_c5', q: 'Đường kính Ngân Hà khoảng:', options: ['100 000 năm ánh sáng', '100 km', '1 AU', '300 m'], answer: 0 },
            { id: 'q55_c6', q: 'Các thiên thể trong Ngân Hà liên kết với nhau bằng:', options: ['Lực hấp dẫn', 'Dây thừng', 'Lực ma sát', 'Nam châm'], answer: 0 },
            {
              id: 'q55_c7',
              q: 'Từ Trái Đất ta thấy Ngân Hà giống dòng sông vì:',
              options: ['Ta chỉ thấy một mẩu của vòng xoắn', 'Ngân Hà là nước', 'Ngân Hà rất nhỏ', 'Mây xếp thành hàng'],
              answer: 0
            },
            { id: 'q55_c8', q: 'Ngoài Ngân Hà, vũ trụ còn:', options: ['Hàng nghìn tỉ thiên hà khác', 'Không có gì', 'Chỉ có Mặt Trăng', 'Chỉ có hệ Mặt Trời'], answer: 0 },
            { id: 'q55_c9', q: 'Ngân Hà là một thiên hà hình:', options: ['Xoắn ốc', 'Vuông', 'Tam giác', 'Ngôi sao năm cánh'], answer: 0 },
            { id: 'q55_c10', q: 'Đài thiên văn dùng để:', options: ['Quan sát, nghiên cứu các thiên thể', 'Dự báo giá vàng', 'Nuôi cá', 'Trồng cây'], answer: 0 },
            { id: 'q55_c11', q: 'Năm ánh sáng là đơn vị đo:', options: ['Khoảng cách', 'Thời gian', 'Khối lượng', 'Nhiệt độ'], answer: 0 },
            { id: 'q55_c12', q: 'So với Ngân Hà, hệ Mặt Trời:', options: ['Vô cùng nhỏ', 'Lớn hơn', 'Bằng nhau', 'Không liên quan'], answer: 0 }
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
            ['Ngân Hà', 'Dòng sông bạc'],
            ['4 vòng xoắn', 'Hình xoắn ốc'],
            ['26 000 năm ánh sáng', 'Cách tâm Ngân Hà'],
            ['Ga-li-lê', 'Năm 1610'],
            ['Đồng xu', 'Hệ Mặt Trời'],
            ['Lục địa', 'Cả Ngân Hà']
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
          title: 'Vẽ Ngân Hà',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'spiral',
              name: '🌀 Ngân Hà xoắn ốc',
              hint: 'Tô nền xanh thẫm, vẽ Ngân Hà xoắn ốc trắng mờ với 4 cánh tay và nhiều chấm sáng. Đánh dấu hệ Mặt Trời ở gần rìa.',
              shapes: [
                { c: [500, 320, 40] },
                { p: 'M500 320 Q620 220 700 320 Q720 450 560 500' },
                { p: 'M500 320 Q380 420 300 320 Q280 190 440 140' },
                { p: 'M500 320 Q600 420 500 500 Q380 540 320 460' },
                { p: 'M500 320 Q400 220 500 140 Q620 100 680 180' },
                { c: [330, 440, 10] }
              ]
            },
            {
              id: 'night',
              name: '🌌 Đêm ngắm sao',
              hint: 'Vẽ bầu trời đêm đầy sao, dải Ngân Hà vắt ngang và em ngồi ngắm trên đồi.',
              shapes: [{ p: 'M80 560 Q500 420 920 560' }, { p: 'M80 500 Q450 200 920 120' }, { p: 'M80 420 Q450 120 920 40' }, { c: [500, 470, 28] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: {
            id: 'q55_c1_draw',
            q: 'Ngân Hà là:',
            options: ['Tập hợp hàng trăm tỉ thiên thể liên kết bằng lực hấp dẫn', 'Một con sông trên Trái Đất', 'Một ngôi sao', 'Một hành tinh'],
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
          title: 'Thẻ ghi nhớ Bài 55',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c55_0', f: 'Ngân Hà là gì?', b: 'Tập hợp hàng trăm tỉ thiên thể liên kết bằng lực hấp dẫn, trong đó có hệ Mặt Trời' },
            { id: 'c55_1', f: 'Ngân Hà có hình dạng thế nào?', b: 'Xoắn ốc với 4 vòng xoắn chính' },
            { id: 'c55_2', f: 'Hệ Mặt Trời ở đâu trong Ngân Hà?', b: 'Gần rìa một vòng xoắn, cách tâm khoảng 26 000 năm ánh sáng' },
            { id: 'c55_3', f: 'Hệ Mặt Trời to cỡ nào so với Ngân Hà?', b: 'Vô cùng nhỏ: như đồng xu so với cả một lục địa' }
          ]
        }
      ]
    }
  ]
};
