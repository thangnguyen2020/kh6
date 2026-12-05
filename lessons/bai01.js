/* BÀI 1. GIỚI THIỆU VỀ KHOA HỌC TỰ NHIÊN – SGK KHTN 6 (Kết nối tri thức), trang 7–10
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai01 = {
  id: 'bai01',
  num: 1,
  title: 'Giới thiệu về Khoa học tự nhiên',
  chapter: 'Chương I',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 7–10',
  goals: ['Nêu được khái niệm Khoa học tự nhiên.', 'Phân biệt được vật sống và vật không sống dựa vào các đặc điểm đặc trưng.', 'Phân biệt được các lĩnh vực Khoa học tự nhiên dựa vào đối tượng nghiên cứu.', 'Trình bày được vai trò của Khoa học tự nhiên trong cuộc sống.'],
  badge: { id: 'b1', icon: '🔭', name: 'Nhà khoa học nhí', desc: 'Hoàn thành [[5]] chặng chính của Bài 1' },
  stages: [
    {
      key: 'v2_what',
      name: 'Khoa học tự nhiên là gì?',
      sub: 'Hiện tượng tự nhiên',
      icon: '🔭',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Khái niệm Khoa học tự nhiên',
          slides: [
            {
              art: 'inventions',
              cap: 'Đồ dùng hằng ngày nhờ phát minh khoa học',
              title: '💡 Nếu không có khoa học?',
              text: 'Chào {name}! Bóng đèn, điện thoại, tủ lạnh, máy tính, quạt điện... đều là **phát minh khoa học và công nghệ**. Nếu không có chúng, cuộc sống sẽ khó khăn hơn rất nhiều!',
              ask: { id: 'q1_inv', q: 'Đồ dùng nào là phát minh khoa học giúp thắp sáng?', options: ['Bóng đèn điện', 'Hòn đá', 'Cây lúa', 'Con mèo'], answer: 0 }
            },
            {
              art: 'natureChange',
              cap: 'Các hiện tượng tự nhiên',
              title: '🌍 Hiện tượng tự nhiên',
              text: 'Các vật quanh ta **chuyển động và biến đổi** không ngừng: Trái Đất quay quanh Mặt Trời, hạt thóc nảy mầm thành cây lúa, con người sinh ra và lớn lên... Đó là các **hiện tượng tự nhiên**. Chúng xảy ra theo những **quy luật** xác định.',
              ask: {
                id: 'q1_phen',
                q: 'Đâu là một **hiện tượng tự nhiên**?',
                options: ['Hạt thóc nảy mầm thành cây lúa', 'Bạn Lan vẽ tranh', 'Bố sửa xe đạp', 'Mẹ nấu cơm'],
                answer: 0,
                explain: 'Hạt nảy mầm là sự biến đổi tự nhiên, không do con người làm ra.'
              }
            },
            {
              art: 'fields',
              cap: 'Khoa học tự nhiên nghiên cứu thế giới quanh ta',
              title: '🔬 Khoa học tự nhiên là gì?',
              text: '**Khoa học tự nhiên** là một nhánh của khoa học, nghiên cứu các **hiện tượng tự nhiên**, tìm ra các **tính chất**, các **quy luật** của chúng.',
              remember: 'Khoa học tự nhiên nghiên cứu các hiện tượng tự nhiên, tìm ra tính chất và quy luật của chúng.'
            }
          ]
        }
      ]
    },
    {
      key: 'v2_living',
      name: 'Vật sống, vật không sống',
      sub: 'Trao đổi chất, lớn lên, sinh sản',
      icon: '🌱',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Vật sống và vật không sống',
          slides: [
            {
              art: 'livingVsCar',
              cap: 'Bạn nhỏ và chiếc ô tô',
              title: '🌱 Vật sống khác vật không sống thế nào?',
              text: '**Vật sống** có khả năng **trao đổi chất** với môi trường, **lớn lên** và **sinh sản**... **Vật không sống** không có các khả năng đó.',
              ask: {
                id: 'q1_alive',
                q: 'Trong các vật sau, vật nào là **vật sống**?',
                options: ['Cây lúa', 'Trái Đất', 'Cái bàn', 'Cây cầu'],
                answer: 0,
                explain: 'Cây lúa lấy nước, chất dinh dưỡng, lớn lên và ra hạt.'
              }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Vật sống hay vật không sống?',
          intro: 'Kéo từng vật vào đúng thùng.',
          bins: [{ id: 's', icon: '🌱', name: 'Vật sống' }, { id: 'k', icon: '🪨', name: 'Vật không sống' }],
          items: [
            { icon: '🧒', name: 'Con người', bin: 's' },
            { icon: '🐘', name: 'Con voi', bin: 's' },
            { icon: '🌾', name: 'Cây lúa', bin: 's' },
            { icon: '🐟', name: 'Con cá', bin: 's' },
            { icon: '🌍', name: 'Trái Đất', bin: 'k' },
            { icon: '🪑', name: 'Cái bàn', bin: 'k' },
            { icon: '🌉', name: 'Cây cầu', bin: 'k' },
            { icon: '🚗', name: 'Ô tô', bin: 'k' }
          ],
          outro: 'Vật sống **trao đổi chất, lớn lên, sinh sản**. Trái Đất, cái bàn, cây cầu không làm được những việc đó.'
        }
      ]
    },
    {
      key: 'v2_fields',
      name: 'Các lĩnh vực chính',
      sub: 'Làm thí nghiệm Hình 1.1',
      icon: '🧪',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Các lĩnh vực của Khoa học tự nhiên',
          slides: [
            {
              art: 'fields',
              cap: 'Năm lĩnh vực chủ yếu',
              title: '🧭 Mỗi lĩnh vực nghiên cứu gì?',
              text: 'Khoa học tự nhiên gồm nhiều lĩnh vực:',
              points: ['**Sinh học**: nghiên cứu về **vật sống**.', '**Hoá học**: nghiên cứu các **chất** và sự biến đổi của chúng.', '**Vật lí học**: nghiên cứu về **chuyển động, lực, năng lượng**.', '**Khoa học Trái Đất**: cấu tạo Trái Đất và bầu khí quyển.', '**Thiên văn học**: nghiên cứu các **thiên thể** (Mặt Trời, Mặt Trăng, các vì sao).'],
              ask: { id: 'q1_bio', q: 'Lĩnh vực nào nghiên cứu về **vật sống**?', options: ['Sinh học', 'Hoá học', 'Vật lí học', 'Thiên văn học'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'phenomena',
          title: 'Phòng thí nghiệm: bốn hiện tượng (Hình 1.1)',
          intro: 'Làm lần lượt **bốn thí nghiệm** trong Hình 1.1. Chọn từng thẻ ở trên nhé!',
          tasks: [
            { k: 'hut', t: 'Hai nam châm **hút** nhau' },
            { k: 'day', t: 'Hai nam châm **đẩy** nhau' },
            { k: 'sugar', t: 'Đun nóng đường' },
            { k: 'chop', t: 'Nhúng đũa vào cốc nước' },
            { k: 'jar', t: 'Chụp kín cây bằng bình' }
          ],
          questions: [
            {
              id: 'q1_sugarfield',
              q: 'Đường bị đun nóng biến thành chất khác. Hiện tượng này thuộc lĩnh vực nào?',
              options: ['Hoá học', 'Vật lí học', 'Sinh học', 'Thiên văn học'],
              answer: 0
            }
          ],
          outro: 'Nam châm và chiếc đũa thuộc **Vật lí**, đun đường thuộc **Hoá học**, cây trong bình thuộc **Sinh học**.'
        },
        {
          type: 'sortBins',
          title: 'Xếp hiện tượng vào lĩnh vực (Bảng 1.1)',
          intro: 'Kéo mỗi hiện tượng vào đúng lĩnh vực.',
          bins: [{ id: 'vl', icon: '🧲', name: 'Vật lí' }, { id: 'hh', icon: '⚗️', name: 'Hoá học' }, { id: 'sh', icon: '🌱', name: 'Sinh học' }],
          items: [
            { icon: '🧲', name: 'Nam châm hút, đẩy nhau', bin: 'vl' },
            { icon: '🥢', name: 'Đũa như gãy trong nước', bin: 'vl' },
            { icon: '🍬', name: 'Đường bị đun thành than', bin: 'hh' },
            { icon: '🔥', name: 'Than cháy thành khí', bin: 'hh' },
            { icon: '🫙', name: 'Cây bị chụp kín thì héo', bin: 'sh' },
            { icon: '🐣', name: 'Gà con nở từ trứng', bin: 'sh' }
          ],
          outro: 'Giỏi lắm! Mỗi hiện tượng đều thuộc một lĩnh vực của Khoa học tự nhiên.'
        }
      ]
    },
    {
      key: 'v2_role',
      name: 'Vai trò trong đời sống',
      sub: 'Lợi ích và tác hại',
      icon: '🚀',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Khoa học tự nhiên với công nghệ và đời sống',
          slides: [
            {
              art: 'techBeforeAfter',
              cap: 'Hình 1.2: Trước và sau khi khoa học công nghệ phát triển',
              title: '🚀 Cuộc sống tốt đẹp hơn',
              text: 'Các thành tựu của khoa học được áp dụng vào **công nghệ** để chế tạo các phương tiện phục vụ đời sống. Khoa học và công nghệ **càng tiến bộ** thì đời sống con người **càng được cải thiện**.',
              ask: { id: 'q1_tech', q: 'Nhờ khoa học, công nghệ, đèn dầu được thay bằng:', options: ['Bóng đèn điện', 'Ngọn nến', 'Đống lửa', 'Đèn dầu to hơn'], answer: 0 }
            },
            {
              art: 'goodBad',
              cap: 'Hình 1.3: Lợi ích và tác hại',
              title: '⚖️ Dùng đúng cách',
              text: 'Nếu **không** sử dụng đúng phương pháp, đúng mục đích, các ứng dụng khoa học có thể **gây hại** cho môi trường và con người, ví dụ khói, khí thải nhà máy làm ô nhiễm không khí.',
              ask: {
                id: 'q1_harm',
                q: 'Ứng dụng khoa học gây hại khi nào?',
                options: ['Khi dùng sai cách, sai mục đích', 'Khi dùng đúng cách', 'Không bao giờ gây hại', 'Khi trời mưa'],
                answer: 0,
                explain: 'Ví dụ: nhà máy không xử lí khí thải sẽ làm ô nhiễm không khí.'
              }
            },
            {
              art: 'natureChange',
              cap: 'Em có biết?',
              title: '🧑‍🚀 Chinh phục vũ trụ',
              text: 'Năm 1957, vệ tinh nhân tạo đầu tiên được phóng lên. Năm 1961, Ga-ga-rin là người đầu tiên bay vòng quanh Trái Đất. Năm 1969, con người đặt chân lên Mặt Trăng. Năm **1980**, **Phạm Tuân** là người châu Á đầu tiên bay vào vũ trụ.',
              ask: { id: 'q1_pt', q: 'Người châu Á đầu tiên bay vào vũ trụ là ai?', options: ['Phạm Tuân', 'Ga-ga-rin', 'Am-xtrong', 'Niu-tơn'], answer: 0 }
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
              id: 'q1_c1',
              q: 'Khoa học tự nhiên nghiên cứu:',
              options: ['Các hiện tượng tự nhiên, tìm ra tính chất và quy luật', 'Lịch sử các nước', 'Cách viết văn hay', 'Cách chơi thể thao'],
              answer: 0
            },
            { id: 'q1_c2', q: 'Vật sống có khả năng:', options: ['Trao đổi chất, lớn lên, sinh sản', 'Không thay đổi gì', 'Chỉ chuyển động', 'Chỉ có màu sắc'], answer: 0 },
            { id: 'q1_c3', q: 'Vật nào là vật **không sống**?', options: ['Cây cầu', 'Con voi', 'Cây lúa', 'Con người'], answer: 0 },
            { id: 'q1_c4', q: 'Hoá học nghiên cứu về:', options: ['Các chất và sự biến đổi của chúng', 'Vật sống', 'Các thiên thể', 'Bầu khí quyển'], answer: 0 },
            { id: 'q1_c5', q: 'Vật lí học nghiên cứu về:', options: ['Chuyển động, lực và năng lượng', 'Cây cối, con vật', 'Các chất', 'Các vì sao'], answer: 0 },
            { id: 'q1_c6', q: 'Thiên văn học nghiên cứu:', options: ['Các thiên thể', 'Đất đá', 'Vi khuẩn', 'Máy móc'], answer: 0 },
            {
              id: 'q1_c7',
              q: 'Chiếc đũa nhúng vào cốc nước trông như bị gãy. Đây là hiện tượng thuộc lĩnh vực:',
              options: ['Vật lí', 'Hoá học', 'Sinh học', 'Thiên văn học'],
              answer: 0
            },
            { id: 'q1_c8', q: 'Hai nam châm đưa hai cực **cùng tên** lại gần thì:', options: ['Đẩy nhau', 'Hút nhau', 'Không có gì xảy ra', 'Bị nóng lên'], answer: 0 },
            {
              id: 'q1_c9',
              q: 'Cây bị chụp kín trong bình lâu ngày sẽ:',
              options: ['Không phát triển bình thường, héo dần', 'Lớn nhanh hơn', 'Ra nhiều hoa', 'Không thay đổi'],
              answer: 0
            },
            {
              id: 'q1_c10',
              q: 'Khoa học và công nghệ càng tiến bộ thì:',
              options: ['Đời sống con người càng được cải thiện', 'Đời sống càng khó khăn', 'Không ảnh hưởng gì', 'Con người làm việc nhiều hơn'],
              answer: 0
            },
            { id: 'q1_c11', q: 'Hiện tượng nào thuộc lĩnh vực **Sinh học**?', options: ['Gà con nở ra từ trứng', 'Than cháy', 'Nam châm hút sắt', 'Mặt Trăng tròn khuyết'], answer: 0 },
            { id: 'q1_c12', q: 'Phát minh nào giúp bảo quản thức ăn lạnh?', options: ['Tủ lạnh', 'Quạt điện', 'Bóng đèn', 'Điện thoại'], answer: 0 }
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
            ['Sinh học', 'Vật sống'],
            ['Hoá học', 'Chất và sự biến đổi'],
            ['Vật lí học', 'Chuyển động, lực, năng lượng'],
            ['Thiên văn học', 'Các thiên thể'],
            ['Khoa học Trái Đất', 'Trái Đất và khí quyển'],
            ['Phạm Tuân', 'Người châu Á đầu tiên bay vào vũ trụ']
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
          title: 'Vẽ nhà khoa học nhí',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'lab1',
              name: '🔬 Năm lĩnh vực',
              hint: 'Tô mỗi ô một màu và vẽ một hình nhỏ cho mỗi lĩnh vực.',
              shapes: [
                { b: [60, 80, 260, 200, 'Sinh học'] },
                { b: [350, 80, 260, 200, 'Hoá học'] },
                { b: [640, 80, 260, 200, 'Vật lí'] },
                { b: [200, 340, 260, 200, 'Trái Đất'] },
                { b: [500, 340, 260, 200, 'Thiên văn'] }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: {
            id: 'q1_c1_draw',
            q: 'Khoa học tự nhiên nghiên cứu:',
            options: ['Các hiện tượng tự nhiên, tìm ra tính chất và quy luật', 'Lịch sử các nước', 'Cách viết văn hay', 'Cách chơi thể thao'],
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
          title: 'Thẻ ghi nhớ Bài 1',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c1_0', f: 'Khoa học tự nhiên là gì?', b: 'Nhánh khoa học nghiên cứu các hiện tượng tự nhiên, tìm ra tính chất và quy luật của chúng' },
            { id: 'c1_1', f: 'Vật sống có đặc điểm gì?', b: 'Trao đổi chất với môi trường, lớn lên, sinh sản...' },
            { id: 'c1_2', f: 'Các lĩnh vực chính của Khoa học tự nhiên?', b: 'Sinh học, Hoá học, Vật lí học, Khoa học Trái Đất, Thiên văn học' },
            { id: 'c1_3', f: 'Vai trò của Khoa học tự nhiên?', b: 'Thành tựu áp dụng vào công nghệ, chế tạo phương tiện phục vụ đời sống' },
            { id: 'c1_4', f: 'Ứng dụng khoa học có thể gây hại không?', b: 'Có, nếu dùng sai phương pháp, sai mục đích' }
          ]
        }
      ]
    }
  ]
};
