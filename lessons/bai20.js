/* BÀI 20. SỰ LỚN LÊN VÀ SINH SẢN CỦA TẾ BÀO – SGK KHTN 6 (Kết nối tri thức), trang 70–72
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai20 = {
  id: 'bai20',
  num: 20,
  title: 'Sự lớn lên và sinh sản của tế bào',
  chapter: 'Chương V',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 70–72',
  goals: ['Nhận biết được sự lớn lên và sinh sản của tế bào.', 'Nêu được ý nghĩa của sự lớn lên và sinh sản của tế bào.'],
  badge: { id: 'b20', icon: '➗', name: 'Bậc thầy phân chia', desc: 'Hoàn thành [[5]] chặng chính của Bài 20' },
  stages: [
    {
      key: 'v2_grow',
      name: 'Tế bào lớn lên',
      sub: 'Nhờ trao đổi chất',
      icon: '📈',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Sự lớn lên của tế bào',
          slides: [
            {
              art: 'cellGrow',
              cap: 'Hình 20.1: Sự lớn lên của tế bào',
              title: '👶 Em bé lớn lên thế nào?',
              text: 'Chào {name}! Em bé mới sinh dài khoảng **50 cm**. Lớn lên, người Việt Nam trưởng thành cao trung bình **164,4 cm** (nam) và **154 cm** (nữ). Quá trình nào giúp chúng ta lớn lên như vậy? Bí mật nằm ở **tế bào**!',
              ask: { id: 'q20_baby', q: 'Cơ thể lớn lên được là nhờ:', options: ['Tế bào lớn lên và sinh sản', 'Mặc quần áo to hơn', 'Ngủ ít đi', 'Uống nước đá'], answer: 0 }
            },
            {
              art: 'cellGrow',
              cap: 'Tế bào con nhỏ lớn dần thành tế bào trưởng thành',
              title: '📈 Tế bào lớn lên',
              text: 'Tế bào con mới hình thành có **kích thước bé**. Nhờ quá trình **trao đổi chất**, **tế bào chất và nhân** to dần, kích thước và khối lượng tăng lên, trở thành **tế bào trưởng thành**. Nhưng tế bào **không lớn lên mãi** được!',
              ask: {
                id: 'q20_forever',
                q: 'Tế bào có lớn lên mãi được không?',
                options: ['Không, chỉ đến một kích thước nhất định', 'Có, lớn mãi mãi', 'Có, lớn bằng quả bóng', 'Tế bào không bao giờ lớn'],
                answer: 0
              }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_divide',
      name: 'Tế bào sinh sản',
      sub: 'Phòng thí nghiệm ảo',
      icon: '➗',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Sự sinh sản (phân chia) của tế bào',
          slides: [
            {
              art: 'cellDivide',
              cap: 'Hình 20.2: Sơ đồ quá trình lớn lên và sinh sản của tế bào',
              title: '➗ Một thành hai',
              text: 'Mỗi tế bào **lớn lên đến một kích thước nhất định** sẽ **phân chia** thành **hai tế bào con**. Đây là **sự sinh sản** của tế bào. 1 tế bào → 2 → 4 → 8 → 16...',
              ask: { id: 'q20_when', q: 'Khi nào tế bào phân chia?', options: ['Khi lớn đến một kích thước nhất định', 'Ngay khi mới sinh ra', 'Khi trời mưa', 'Không bao giờ'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'cellDivide',
          title: 'Phòng thí nghiệm: nuôi tế bào',
          intro: 'Cho tế bào **trao đổi chất** để lớn lên, rồi cho nó **phân chia**. Nuôi đến khi có ít nhất **8 tế bào** nhé!',
          tasks: [
            { k: 'grow', t: 'Cho tế bào **lớn lên** thành tế bào trưởng thành' },
            { k: 'div', t: 'Cho tế bào **phân chia** lần đầu' },
            { k: 'eight', t: 'Nuôi đến khi có **8 tế bào**' }
          ],
          questions: [
            { id: 'q20_lab1', q: 'Sau 3 lần phân chia, từ 1 tế bào sẽ có:', options: ['8 tế bào', '3 tế bào', '6 tế bào', '4 tế bào'], answer: 0 },
            {
              id: 'q20_lab2',
              q: 'Cơ thể chúng ta có hàng tỉ tế bào là nhờ:',
              options: ['Tế bào lớn lên và phân chia nhiều lần', 'Ăn nhiều tế bào', 'Tế bào tự rơi vào', 'Uống thuốc'],
              answer: 0
            }
          ],
          outro: 'Mỗi lần phân chia, số tế bào **tăng gấp đôi**. Thật kì diệu!'
        }
      ]
    },
    {
      key: 'v2_meaning',
      name: 'Ý nghĩa',
      sub: 'Lớn lên và thay thế',
      icon: '💪',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Ý nghĩa của sự lớn lên và sinh sản tế bào',
          slides: [
            {
              art: 'cellDivide',
              cap: 'Đa bào: tăng kích thước và số lượng tế bào',
              title: '🌱 Giúp cơ thể lớn lên',
              text: 'Sinh vật **đa bào** lớn lên chủ yếu nhờ **tăng kích thước và số lượng** tế bào. Sinh vật **đơn bào** lớn lên nhờ **tăng kích thước** tế bào.',
              ask: {
                id: 'q20_multi',
                q: 'Sinh vật đa bào lớn lên chủ yếu do:',
                options: ['Tăng kích thước và số lượng tế bào', 'Chỉ tăng kích thước một tế bào', 'Giảm số tế bào', 'Tế bào đổi màu'],
                answer: 0
              }
            },
            {
              art: 'cellReplace',
              cap: 'Hình 20.3: Ý nghĩa của quá trình sinh sản tế bào',
              title: '🔁 Thay thế tế bào già, chết',
              text: 'Khi cơ thể ngừng lớn, tế bào **vẫn tiếp tục sinh sản**. Mỗi lần đánh răng, súc miệng có **hàng nghìn tế bào chết** được thải ra và cần thay thế. Dạ dày có nhiều acid nên tế bào lớp bề mặt **vài ngày** lại được **thay mới** một lần.',
              ask: {
                id: 'q20_replace',
                q: 'Sinh sản tế bào còn giúp:',
                options: ['Thay thế tế bào già, chết, bị tổn thương', 'Làm cơ thể nhẹ đi', 'Đổi màu tóc', 'Không có ích gì'],
                answer: 0
              }
            },
            {
              art: 'cellReplace',
              cap: 'Ăn uống, tập luyện hợp lí để cao lớn',
              title: '🏃 Vận dụng: lớn khoẻ, cao hơn',
              text: 'Hiểu được ý nghĩa của sinh sản tế bào, em hãy có **chế độ dinh dưỡng** đủ chất và **tập luyện** hợp lí (bơi, nhảy dây, bóng rổ...), **ngủ đủ giấc** để cơ thể đạt **chiều cao tối ưu**.',
              ask: {
                id: 'q20_tall',
                q: 'Việc nào giúp em cao lớn khoẻ mạnh?',
                options: ['Ăn đủ chất, tập thể thao, ngủ đủ giấc', 'Thức khuya chơi điện tử', 'Bỏ bữa sáng', 'Chỉ ăn kẹo'],
                answer: 0
              }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_know',
      name: 'Em có biết?',
      sub: 'Điều thú vị về tế bào',
      icon: '💡',
      minutes: 4,
      steps: [
        {
          type: 'quiz',
          title: 'Em có biết?',
          questions: [
            {
              id: 'q20_k1',
              q: 'Ở thực vật, tế bào nào còn khả năng sinh sản?',
              options: ['Tế bào mô phân sinh (đầu rễ, chồi)', 'Mọi tế bào lá già', 'Tế bào vỏ cây chết', 'Không tế bào nào'],
              answer: 0,
              explain: 'Chỉ tế bào ở **mô phân sinh** (đầu chóp rễ, chồi) mới sinh sản được.'
            },
            {
              id: 'q20_k2',
              q: 'Tế bào hồng cầu sau khi mất nhân sẽ:',
              options: ['Hoạt động vài tuần rồi chết, được thay bằng tế bào mới', 'Sống mãi mãi', 'Biến thành tế bào thần kinh', 'Phân chia liên tục'],
              answer: 0,
              explain: 'Hồng cầu chỉ hoạt động một thời gian rồi được **thay mới**.'
            },
            {
              id: 'q20_k3',
              q: 'Nếu tế bào sinh sản **không kiểm soát được** sẽ:',
              options: ['Tạo nên khối u, ảnh hưởng cơ thể', 'Làm cơ thể khoẻ hơn', 'Không sao cả', 'Giúp cao nhanh hơn'],
              answer: 0,
              explain: 'Tế bào sinh sản liên tục, không kiểm soát sẽ tạo **khối u**.'
            },
            {
              id: 'q20_k4',
              q: 'Bình thường, tế bào ngừng sinh sản khi:',
              options: ['Đã đủ số lượng cần thay thế', 'Trời tối', 'Cơ thể đói', 'Không bao giờ ngừng'],
              answer: 0,
              explain: 'Quá trình sinh sản tế bào được **điều khiển chính xác**.'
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
            { id: 'q20_c1', q: 'Tế bào con mới hình thành có kích thước:', options: ['Bé', 'Rất to', 'Bằng tế bào mẹ', 'Bằng quả bóng'], answer: 0 },
            { id: 'q20_c2', q: 'Tế bào lớn lên nhờ quá trình:', options: ['Trao đổi chất', 'Ngủ', 'Đổi màu', 'Bay hơi'], answer: 0 },
            { id: 'q20_c3', q: 'Khi tế bào lớn lên, tế bào chất và nhân:', options: ['To dần lên', 'Nhỏ đi', 'Biến mất', 'Không đổi'], answer: 0 },
            { id: 'q20_c4', q: 'Một tế bào phân chia một lần tạo ra:', options: ['2 tế bào con', '3 tế bào con', '1 tế bào', '10 tế bào'], answer: 0 },
            { id: 'q20_c5', q: 'Từ 1 tế bào, sau 2 lần phân chia có:', options: ['4 tế bào', '2 tế bào', '3 tế bào', '8 tế bào'], answer: 0 },
            { id: 'q20_c6', q: 'Sự sinh sản của tế bào còn gọi là:', options: ['Sự phân chia tế bào', 'Sự quang hợp', 'Sự hô hấp', 'Sự bay hơi'], answer: 0 },
            { id: 'q20_c7', q: 'Sinh vật đơn bào lớn lên là do:', options: ['Tăng kích thước tế bào', 'Tăng số lượng tế bào', 'Giảm kích thước', 'Đổi màu'], answer: 0 },
            { id: 'q20_c8', q: 'Khi cơ thể ngừng lớn, tế bào:', options: ['Vẫn tiếp tục sinh sản để thay thế', 'Ngừng sinh sản hoàn toàn', 'Chết hết', 'Lớn mãi'], answer: 0 },
            { id: 'q20_c9', q: 'Tế bào lớp bề mặt dạ dày được thay mới khoảng:', options: ['Vài ngày một lần', '100 năm một lần', 'Không bao giờ', 'Mỗi giây'], answer: 0 },
            {
              id: 'q20_c10',
              q: 'Ý nghĩa của sinh sản tế bào là:',
              options: ['Tăng số tế bào, thay tế bào già chết, giúp cơ thể lớn lên', 'Làm cơ thể nhỏ lại', 'Làm tế bào đổi màu', 'Không có ý nghĩa'],
              answer: 0
            },
            { id: 'q20_c11', q: 'Tế bào sinh sản không kiểm soát có thể tạo ra:', options: ['Khối u', 'Lá cây', 'Xương mới', 'Răng mới'], answer: 0 },
            { id: 'q20_c12', q: 'Để đạt chiều cao tối ưu, em nên:', options: ['Ăn uống đủ chất và tập luyện hợp lí', 'Thức khuya', 'Ăn ít', 'Ngồi một chỗ cả ngày'], answer: 0 }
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
            ['Tế bào con', 'Kích thước bé'],
            ['Trao đổi chất', 'Tế bào lớn lên'],
            ['Phân chia', '1 thành 2'],
            ['Đa bào lớn lên', 'Tăng số và kích thước tế bào'],
            ['Dạ dày', 'Thay tế bào vài ngày một lần'],
            ['Khối u', 'Sinh sản mất kiểm soát']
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
          title: 'Vẽ tế bào phân chia',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'div',
              name: '➗ 1 → 2 → 4',
              hint: 'Tô màu tế bào mẹ, hai tế bào con và bốn tế bào cháu. Vẽ mũi tên nối chúng.',
              shapes: [
                { c: [130, 360, 90, '1'] },
                { c: [400, 230, 70] },
                { c: [400, 490, 70] },
                { c: [700, 120, 55] },
                { c: [700, 290, 55] },
                { c: [700, 450, 55] },
                { c: [700, 610, 55] },
                { a: [230, 330, 320, 260] },
                { a: [480, 230, 630, 150] }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q20_c1_draw', q: 'Tế bào con mới hình thành có kích thước:', options: ['Bé', 'Rất to', 'Bằng tế bào mẹ', 'Bằng quả bóng'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 20',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c20_0', f: 'Tế bào lớn lên thế nào?', b: 'Nhờ trao đổi chất, tế bào con nhỏ lớn dần thành tế bào trưởng thành' },
            { id: 'c20_1', f: 'Tế bào sinh sản thế nào?', b: 'Tế bào lớn đến một kích thước nhất định thì phân chia thành hai tế bào con' },
            { id: 'c20_2', f: 'Ý nghĩa của lớn lên và sinh sản tế bào?', b: 'Tăng số lượng tế bào, thay thế tế bào già, chết, tổn thương, giúp cơ thể lớn lên và phát triển' },
            { id: 'c20_3', f: 'Muốn cao lớn em cần làm gì?', b: 'Ăn uống đủ chất, tập luyện hợp lí, ngủ đủ giấc' }
          ]
        }
      ]
    }
  ]
};
