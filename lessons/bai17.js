/* BÀI 17. TÁCH CHẤT KHỎI HỖN HỢP – SGK KHTN 6 (Kết nối tri thức), trang 60–63
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai17 = {
  id: 'bai17',
  num: 17,
  title: 'Tách chất khỏi hỗn hợp',
  chapter: 'Chương IV',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 60–63',
  goals: ['Trình bày được một số cách đơn giản để tách chất ra khỏi hỗn hợp và ứng dụng.', 'Sử dụng được một số dụng cụ, thiết bị cơ bản để tách chất bằng cách lọc, cô cạn, chiết.'],
  badge: { id: 'b17', icon: '🧻', name: 'Thợ tách chất', desc: 'Hoàn thành [[5]] chặng chính của Bài 17' },
  stages: [
    {
      key: 'v2_why',
      name: 'Tách chất quanh ta',
      sub: 'Dựa vào tính chất khác nhau',
      icon: '🏞️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Tách chất trong tự nhiên và đời sống',
          slides: [
            {
              art: 'natureSep',
              cap: 'Hình 17.1: Một số hiện tượng tách chất khỏi hỗn hợp',
              title: '✨ Đãi cát tìm vàng',
              text: 'Chào {name}! Ông cha ta có câu **"Đãi cát tìm vàng"**: vàng **nặng hơn** cát nên khi lắc đãi trong nước, cát bị cuốn đi còn vàng ở lại. Trong tự nhiên cũng có rất nhiều hiện tượng **tách chất**.',
              ask: { id: 'q17_gold', q: 'Đãi cát tìm được vàng vì vàng:', options: ['Nặng hơn cát', 'Nhẹ hơn cát', 'Tan trong nước', 'Bay hơi được'], answer: 0 }
            },
            {
              art: 'natureSep',
              cap: 'Phù sa lắng xuống; phơi nước biển thu muối',
              title: '🌊 Dựa vào tính chất khác nhau',
              text: 'Hạt **phù sa nặng hơn nước** nên lắng xuống đáy sông. **Muối ăn không bay hơi**, nên làm nước biển bay hơi sẽ thu được muối rắn. Vậy có thể tách chất dựa trên **sự khác nhau về tính chất** của chúng.',
              ask: {
                id: 'q17_salt',
                q: 'Người làm muối thu muối từ nước biển bằng cách:',
                options: ['Cho nước bay hơi dưới nắng, gió', 'Lọc qua giấy', 'Để đông đá', 'Thêm đường vào'],
                answer: 0
              }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_filter',
      name: 'Lắng, gạn và lọc',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧻',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Lắng, gạn và lọc',
          slides: [
            {
              art: 'filterKit',
              cap: 'Hình 17.3, 17.4: Bộ dụng cụ lọc đơn giản',
              title: '🧻 Lọc',
              text: 'Nước đục để yên thì bùn đất **nặng hơn lắng xuống**; **gạn** lấy lớp nước phía trên. Hạt rắn **lơ lửng khó lắng** thì ta **lọc**: dùng **phễu lót giấy lọc**. Giấy lọc có **lỗ nhỏ li ti**, giữ lại hạt rắn to hơn lỗ.',
              ask: {
                id: 'q17_paper',
                q: 'Giấy lọc giữ lại được hạt đất vì:',
                options: ['Giấy có lỗ nhỏ li ti, hạt đất to hơn lỗ', 'Giấy hút hết nước', 'Đất tan trong giấy', 'Giấy có nam châm'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'separate',
          title: 'Phòng thí nghiệm: ba cách tách chất',
          intro: 'Làm lần lượt **Lọc**, **Cô cạn**, **Chiết** bằng các thẻ ở trên nhé!',
          tasks: [{ k: 'loc', t: '**Lọc** nước lẫn đất' }, { k: 'cocan', t: '**Cô cạn** nước muối' }, { k: 'chiet', t: '**Chiết** dầu ăn khỏi nước' }],
          questions: [
            { id: 'q17_lab1', q: 'So với nước gạn, nước lọc:', options: ['Trong hơn', 'Đục hơn', 'Mặn hơn', 'Có màu đỏ'], answer: 0 },
            { id: 'q17_lab2', q: 'Nước và dầu ăn, chất lỏng nào nặng hơn?', options: ['Nước', 'Dầu ăn', 'Bằng nhau', 'Không biết được'], answer: 0 },
            {
              id: 'q17_lab3',
              q: 'Tại sao phải mở khoá phễu chiết **từ từ**?',
              options: ['Để kịp đóng khoá khi dầu chạm khoá', 'Để nước nóng lên', 'Để dầu tan vào nước', 'Để phễu không vỡ'],
              answer: 0
            }
          ],
          outro: 'Ba cách này đều dựa vào **tính chất vật lí** khác nhau của các chất.'
        }
      ]
    },
    {
      key: 'v2_more',
      name: 'Cô cạn và chiết',
      sub: 'Khi lọc không được',
      icon: '🔥',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Cô cạn và chiết',
          slides: [
            {
              art: 'evapSalt',
              cap: 'Hình 17.5: Đun nước bay hơi, thu được muối',
              title: '🔥 Cô cạn',
              text: 'Khi chất rắn **đã tan** trong chất lỏng thì không lọc được. Ta **đun nóng** cho dung môi bay hơi hết, còn lại chất rắn. **Cô cạn** dùng để tách **chất tan rắn** ra khỏi dung dịch.',
              ask: { id: 'q17_evap', q: 'Muốn lấy muối từ nước muối, ta dùng cách:', options: ['Cô cạn', 'Lọc', 'Chiết', 'Lắng'], answer: 0 }
            },
            {
              art: 'oilFunnel',
              cap: 'Hình 17.6: Tách dầu ăn khỏi nước bằng phễu chiết',
              title: '🫗 Chiết',
              text: 'Hai chất lỏng **không tan vào nhau** sẽ tách thành **hai lớp**. Dùng **phễu chiết**: mở khoá **từ từ** cho lớp dưới (nước) chảy xuống; khi dầu chạm khoá thì **đóng lại**. Khai thác dầu mỏ dưới biển cũng tách dầu khỏi nước như vậy!',
              ask: { id: 'q17_funnel', q: 'Trong phễu chiết, dầu ăn nằm ở:', options: ['Lớp trên', 'Lớp dưới', 'Trộn đều', 'Đáy cốc'], answer: 0 }
            }
          ]
        },
        {
          type: 'order',
          id: 'q17_order',
          title: 'Tách muối có lẫn cát',
          intro: 'Có một mẫu muối lẫn cát. Sắp xếp các bước để thu được muối sạch.',
          items: ['💧 Cho hỗn hợp vào nước, khuấy cho muối tan hết', '🧻 Lọc để giữ cát lại trên giấy lọc', '🔥 Cô cạn nước lọc để thu muối'],
          outro: 'Đúng rồi! **Hoà tan → Lọc → Cô cạn**: kết hợp nhiều cách để tách chất.'
        }
      ]
    },
    {
      key: 'v2_apply',
      name: 'Vận dụng',
      sub: 'Chọn cách tách phù hợp',
      icon: '🧠',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Máy lọc nước gia đình',
          slides: [
            {
              art: 'waterPurifier',
              cap: 'Hình 17.7: Sơ đồ cơ chế lọc nước',
              title: '🚰 Máy lọc nước',
              text: 'Máy lọc nước có nhiều **lõi lọc**, mỗi lõi có **màng lọc** với khe kích thước khác nhau. Nước được bơm qua, **tạp chất bị giữ lại**, chỉ cho nước sạch đi qua. Đeo **khẩu trang** khi bụi mịn cũng là một cách **lọc** không khí!',
              ask: { id: 'q17_mask', q: 'Đeo khẩu trang khi trời bụi mịn là áp dụng cách:', options: ['Lọc', 'Cô cạn', 'Chiết', 'Đun sôi'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Chọn cách tách phù hợp',
          intro: 'Chạm vào từng hỗn hợp, rồi chọn **cách tách** phù hợp nhất.',
          materials: ['Lọc', 'Cô cạn', 'Chiết', 'Lắng, gạn'],
          items: [
            { name: 'Lấy nước trong từ nước lẫn cát', icon: '🏖️', answer: 'Lọc' },
            { name: 'Lấy muối từ nước biển', icon: '🧂', answer: 'Cô cạn' },
            { name: 'Tách dầu ăn khỏi nước', icon: '🫒', answer: 'Chiết' },
            { name: 'Làm trong nước sông đục', icon: '🏞️', answer: 'Lắng, gạn' },
            { name: 'Làm sạch nước bể cá bị bẩn', icon: '🐠', answer: 'Lọc' },
            { name: 'Tách dầu mỏ khỏi nước biển', icon: '🛢️', answer: 'Chiết' }
          ],
          outro: '**Lọc**: rắn không tan khỏi lỏng. **Lắng**: rắn nặng hơn khỏi lỏng. **Cô cạn**: chất khó bay hơi khỏi chất dễ bay hơi. **Chiết**: hai chất lỏng không tan vào nhau.'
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
              id: 'q17_c1',
              q: 'Tách chất ra khỏi hỗn hợp dựa vào:',
              options: ['Sự khác nhau về tính chất của các chất', 'Màu của cốc', 'Thời tiết', 'Cân nặng của người làm'],
              answer: 0
            },
            {
              id: 'q17_c2',
              q: 'Phễu lót giấy lọc dùng để:',
              options: ['Tách chất rắn không tan khỏi chất lỏng', 'Tách muối khỏi nước muối', 'Tách dầu khỏi nước', 'Làm nóng nước'],
              answer: 0
            },
            { id: 'q17_c3', q: 'Cô cạn là:', options: ['Làm dung môi bay hơi để thu chất rắn', 'Lọc qua giấy', 'Để lắng rồi gạn', 'Lắc mạnh hỗn hợp'], answer: 0 },
            { id: 'q17_c4', q: 'Chiết dùng để tách:', options: ['Hai chất lỏng không tan vào nhau', 'Chất rắn tan trong nước', 'Bụi khỏi không khí', 'Cát khỏi sỏi'], answer: 0 },
            { id: 'q17_c5', q: 'Phù sa lắng xuống đáy sông vì:', options: ['Hạt phù sa nặng hơn nước', 'Phù sa tan trong nước', 'Phù sa nhẹ hơn nước', 'Nước bay hơi'], answer: 0 },
            { id: 'q17_c6', q: 'Muối ăn lẫn cát, cách tách đúng là:', options: ['Hoà tan, lọc, cô cạn', 'Chỉ cần lọc', 'Chiết', 'Để lắng là xong'], answer: 0 },
            { id: 'q17_c7', q: 'Khi chiết dầu ăn và nước, chất chảy xuống cốc trước là:', options: ['Nước', 'Dầu ăn', 'Cả hai cùng lúc', 'Không có gì'], answer: 0 },
            { id: 'q17_c8', q: 'Lắng dùng để tách:', options: ['Chất rắn lơ lửng nặng hơn khỏi chất nhẹ hơn', 'Hai chất khí', 'Đường khỏi nước đường', 'Dầu khỏi nước'], answer: 0 },
            { id: 'q17_c9', q: 'Máy lọc nước giữ lại tạp chất nhờ:', options: ['Màng lọc có khe nhỏ', 'Đun sôi nước', 'Thêm muối', 'Làm lạnh nước'], answer: 0 },
            { id: 'q17_c10', q: 'Trong bộ dụng cụ lọc, nước chảy ra khỏi phễu gọi là:', options: ['Nước lọc', 'Nước gạn', 'Nước muối', 'Nước cất'], answer: 0 },
            { id: 'q17_c11', q: 'Người làm muối dùng gì để nước biển bay hơi?', options: ['Nắng và gió', 'Tủ lạnh', 'Giấy lọc', 'Phễu chiết'], answer: 0 },
            { id: 'q17_c12', q: 'Đeo khẩu trang khi bụi mịn là ứng dụng của:', options: ['Lọc', 'Chiết', 'Cô cạn', 'Hoà tan'], answer: 0 }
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
            ['Lọc', 'Phễu và giấy lọc'],
            ['Cô cạn', 'Đun cho nước bay hơi'],
            ['Chiết', 'Phễu chiết'],
            ['Lắng', 'Hạt nặng chìm xuống'],
            ['Đãi cát', 'Tìm vàng'],
            ['Máy lọc nước', 'Màng lọc']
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
          title: 'Vẽ bộ dụng cụ lọc',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'filter',
              name: '🧻 Bộ dụng cụ lọc',
              hint: 'Tô phễu, giấy lọc màu trắng, nước đục màu nâu và nước lọc màu xanh trong.',
              shapes: [{ p: 'M330 120 L630 120 L480 360 Z' }, { b: [460, 360, 40, 120] }, { b: [380, 480, 200, 180, 'Cốc hứng'] }, { b: [120, 40, 30, 640] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: {
            id: 'q17_c1_draw',
            q: 'Tách chất ra khỏi hỗn hợp dựa vào:',
            options: ['Sự khác nhau về tính chất của các chất', 'Màu của cốc', 'Thời tiết', 'Cân nặng của người làm'],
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
          title: 'Thẻ ghi nhớ Bài 17',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c17_0', f: 'Lọc dùng để làm gì?', b: 'Tách chất rắn không tan ra khỏi chất lỏng' },
            { id: 'c17_1', f: 'Cô cạn dùng để làm gì?', b: 'Tách chất khó bay hơi (như muối) ra khỏi chất dễ bay hơi (như nước)' },
            { id: 'c17_2', f: 'Chiết dùng để làm gì?', b: 'Tách các chất lỏng không tan vào nhau, như dầu ăn và nước' },
            { id: 'c17_3', f: 'Tách muối lẫn cát thế nào?', b: 'Hoà tan vào nước, lọc bỏ cát, rồi cô cạn nước lọc để thu muối' }
          ]
        }
      ]
    }
  ]
};
