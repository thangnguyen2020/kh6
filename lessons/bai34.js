/* BÀI 34. THỰC VẬT – SGK KHTN 6 (Kết nối tri thức), trang 115–122
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai34 = {
  id: 'bai34',
  num: 34,
  title: 'Thực vật',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 115–122',
  goals: ['Phân biệt được hai nhóm thực vật có mạch và không có mạch.', 'Nhận biết các nhóm Rêu, Dương xỉ, Hạt trần, Hạt kín.', 'Trình bày được vai trò của thực vật trong tự nhiên và đời sống.'],
  badge: { id: 'b34', icon: '🌳', name: 'Người bạn của cây', desc: 'Hoàn thành [[5]] chặng chính của Bài 34' },
  stages: [
    {
      key: 'v2_diverse',
      name: 'Đa dạng thực vật',
      sub: 'Khắp mọi nơi',
      icon: '🌍',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Thực vật đa dạng',
          slides: [
            {
              art: 'plantCounts',
              cap: 'Bảng số lượng các loài thực vật ở Việt Nam',
              title: '🌍 Gần 400 000 loài',
              text: 'Chào {name}! Trên thế giới có gần **400 000 loài** thực vật; Việt Nam có gần **12 000 loài**: **Hạt kín 10 300**, Dương xỉ 691, Rêu 481, Hạt trần 69. Ngành **Hạt kín** đông nhất!',
              ask: { id: 'q34_most', q: 'Ngành thực vật có nhiều loài nhất ở Việt Nam là:', options: ['Hạt kín', 'Hạt trần', 'Rêu', 'Dương xỉ'], answer: 0 }
            },
            {
              art: 'plantSizes',
              cap: 'Hình 34.1, 34.2: Kích thước và môi trường sống',
              title: '📏 To nhỏ đủ cả',
              text: 'Thực vật rất đa dạng về **kích thước**: bèo tấm lá chỉ vài milimét, **nong tằm** lá hơn 1 mét, **bao báp** thân vài mét. Và về **môi trường sống**: cọ ở đồi núi, **xương rồng** ở sa mạc, **đước** ở vùng nước lợ.',
              ask: { id: 'q34_desert', q: 'Cây sống được ở sa mạc là:', options: ['Xương rồng', 'Đước', 'Nong tằm', 'Rêu'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_groups',
      name: 'Các nhóm thực vật',
      sub: 'Có mạch và không có mạch',
      icon: '🌿',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Các nhóm thực vật',
          slides: [
            {
              art: 'plantGroups',
              cap: 'Sơ đồ các nhóm thực vật',
              title: '🗂️ Hai nhóm chính',
              text: '**Thực vật không có mạch**: ngành **Rêu**. **Thực vật có mạch** gồm: **không hạt** (ngành **Dương xỉ**) và **có hạt** (ngành **Hạt trần**, ngành **Hạt kín**). **Mạch dẫn** là "đường ống" vận chuyển nước và chất dinh dưỡng trong cây.',
              ask: { id: 'q34_nomach', q: 'Thực vật không có mạch là ngành:', options: ['Rêu', 'Dương xỉ', 'Hạt trần', 'Hạt kín'], answer: 0 }
            },
            {
              art: 'mossFern',
              cap: 'Hình 34.3, 34.4: Rêu và Dương xỉ',
              title: '🌱 Rêu và Dương xỉ',
              text: '**Rêu**: thực vật trên cạn **đầu tiên**, cao **1 – 2 cm**, có **rễ giả**, thân lá **không có mạch dẫn**, sinh sản bằng **bào tử**, sống nơi **ẩm ướt, ít ánh sáng**. **Dương xỉ**: **có mạch dẫn**, sinh sản bằng **bào tử**, sống nơi ẩm mát (bờ ruộng, chân tường); lá non **cuộn tròn**.',
              ask: { id: 'q34_fern', q: 'Dương xỉ sinh sản bằng:', options: ['Bào tử', 'Hạt', 'Hoa', 'Quả'], answer: 0 }
            },
            {
              art: 'pineAngio',
              cap: 'Hình 34.5, 34.6: Hạt trần và Hạt kín',
              title: '🌲 Hạt trần và Hạt kín',
              text: '**Hạt trần**: cây gỗ lớn, mạch dẫn phát triển, **chưa có hoa, quả**; hạt **nằm lộ** trên lá noãn hở (thông, pơmu, vạn tuế). **Hạt kín**: có **hoa và quả**, hạt **nằm trong quả**, sống ở nhiều môi trường, **đông loài nhất**.',
              ask: {
                id: 'q34_angio',
                q: 'Đặc điểm chỉ có ở ngành Hạt kín là:',
                options: ['Có hoa và quả, hạt nằm trong quả', 'Có rễ giả', 'Sinh sản bằng bào tử', 'Hạt nằm lộ trên lá noãn'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'dichoKey',
          title: 'Khoá lưỡng phân các ngành thực vật',
          intro: 'Chạm vào một cây, rồi trả lời từng câu hỏi để tìm ra ngành của nó.',
          animals: [{ name: 'Rêu tường', icon: '🌿' }, { name: 'Cây dương xỉ', icon: '🌱' }, { name: 'Cây thông', icon: '🌲' }, { name: 'Cây bưởi', icon: '🍊' }],
          tree: {
            q: 'Có mạch dẫn không?',
            opts: [
              { label: 'Không có mạch dẫn', leaf: 'Rêu tường' },
              {
                label: 'Có mạch dẫn',
                next: {
                  q: 'Có hạt không?',
                  opts: [
                    { label: 'Không có hạt (sinh sản bằng bào tử)', leaf: 'Cây dương xỉ' },
                    { label: 'Có hạt', next: { q: 'Hạt nằm ở đâu?', opts: [{ label: 'Hạt nằm lộ, chưa có hoa quả', leaf: 'Cây thông' }, { label: 'Hạt nằm trong quả', leaf: 'Cây bưởi' }] } }
                  ]
                }
              }
            ]
          },
          outro: 'Rêu tường: **Rêu**; dương xỉ: **Dương xỉ**; thông: **Hạt trần**; bưởi: **Hạt kín**.'
        },
        {
          type: 'sortBins',
          title: 'Xếp cây vào đúng ngành',
          intro: 'Kéo mỗi cây vào ngành thực vật phù hợp.',
          bins: [
            { id: 'r', icon: '🌿', name: 'Rêu' },
            { id: 'd', icon: '🌱', name: 'Dương xỉ' },
            { id: 't', icon: '🌲', name: 'Hạt trần' },
            { id: 'k', icon: '🌸', name: 'Hạt kín' }
          ],
          items: [
            { icon: '🧱', name: 'Rêu tường', bin: 'r' },
            { icon: '🍀', name: 'Bèo ong', bin: 'd' },
            { icon: '🌿', name: 'Cỏ bợ', bin: 'd' },
            { icon: '🌴', name: 'Vạn tuế', bin: 't' },
            { icon: '🌲', name: 'Thông', bin: 't' },
            { icon: '🌾', name: 'Lúa', bin: 'k' },
            { icon: '🫘', name: 'Đậu tương', bin: 'k' },
            { icon: '🌹', name: 'Hoa hồng', bin: 'k' },
            { icon: '🍊', name: 'Bưởi', bin: 'k' },
            { icon: '🌴', name: 'Cau', bin: 'k' }
          ],
          outro: 'Tuyệt vời! Đây chính là bảng phân loại trong SGK.'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Rừng giữ đất',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🌧️',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Vai trò đối với môi trường',
          slides: [
            {
              art: 'forestRain',
              cap: 'Hình 34.9: Dòng nước mưa ở nơi có rừng và đồi trọc',
              title: '🌳 Lá phổi xanh',
              text: 'Cây xanh **hấp thụ carbon dioxide**, **thải ra oxygen**, giúp cân bằng không khí. Thoát hơi nước ở lá giúp **giảm nhiệt độ**, điều hoà không khí. Thực vật còn **bảo vệ đất và nguồn nước**, hạn chế **sạt lở, lũ quét**.',
              ask: { id: 'q34_air', q: 'Khi quang hợp, cây xanh hấp thụ khí nào?', options: ['Carbon dioxide', 'Oxygen', 'Hơi nước nóng', 'Khí độc'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'rainForest',
          title: 'Phòng thí nghiệm: đồi có rừng và đồi trọc',
          intro: 'Cho trời **mưa thật to** xuống hai quả đồi. Rồi **trồng rừng** lên đồi trọc và thử lại xem!',
          tasks: [{ k: 'rain', t: 'Cho mưa to, so sánh **hai quả đồi**' }, { k: 'plant', t: '**Trồng rừng** trên đồi trọc, rồi cho mưa lại' }],
          questions: [
            {
              id: 'q34_lab1',
              q: 'Vì sao đồi trọc dễ bị xói mòn, sạt lở?',
              options: ['Không có rễ cây giữ đất, nước mưa chảy tràn', 'Vì có quá nhiều cây', 'Vì đất quá cứng', 'Vì trời không mưa'],
              answer: 0
            },
            { id: 'q34_lab2', q: 'Để hạn chế lũ quét, sạt lở đất, ta nên:', options: ['Trồng và bảo vệ rừng', 'Chặt cây lấy gỗ', 'Đốt rừng làm rẫy', 'San phẳng đồi núi'], answer: 0 }
          ],
          outro: 'Rừng giúp **giữ đất, giữ nước**. Mỗi cây xanh em trồng đều có ích!'
        }
      ]
    },
    {
      key: 'v2_role',
      name: 'Cây với con người',
      sub: 'Lợi ích và cây độc',
      icon: '🧺',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Vai trò với động vật và con người',
          slides: [
            {
              art: 'plantRoles',
              cap: 'Hình 34.11: Vai trò của thực vật với động vật',
              title: '🐇 "Nhà sản xuất"',
              text: 'Nhờ **quang hợp**, cây tạo ra **chất hữu cơ** và **oxygen** cho sinh giới, nên thực vật là **"nhà sản xuất"** thức ăn. Cây còn là **nhà**, nơi sinh sản của sóc, chim... Với con người: cho **lương thực**, **quả**, **gỗ**, **thuốc**, làm **cảnh**.',
              ask: {
                id: 'q34_prod',
                q: 'Vì sao thực vật được gọi là "nhà sản xuất"?',
                options: ['Vì tạo ra chất hữu cơ làm thức ăn cho sinh giới', 'Vì biết xây nhà', 'Vì ăn thịt động vật', 'Vì sống trong nhà máy'],
                answer: 0
              }
            },
            {
              art: 'poisonPlants',
              cap: 'Hình 34.13: Một số thực vật gây hại',
              title: '☠️ Cẩn thận cây độc',
              text: '**Trúc đào**: các bộ phận chứa **chất độc**, có thể nguy hiểm tính mạng nếu ăn phải. **Cà độc dược**: nhựa có thể gây **dị ứng da**. **Anh túc** (thuốc phiện): chứa **chất gây nghiện**.',
              ask: { id: 'q34_poison', q: 'Cây chứa chất gây nghiện là:', options: ['Anh túc', 'Lúa', 'Cà chua', 'Bạch đàn'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Cây này dùng để làm gì?',
          intro: 'Chạm vào từng cây rồi chọn công dụng chính.',
          materials: ['Lương thực', 'Lấy quả', 'Lấy gỗ', 'Làm thuốc', 'Làm cảnh'],
          items: [
            { name: 'Lúa', icon: '🌾', answer: 'Lương thực' },
            { name: 'Chuối', icon: '🍌', answer: 'Lấy quả' },
            { name: 'Bạch đàn', icon: '🌳', answer: 'Lấy gỗ' },
            { name: 'Đinh lăng', icon: '🌿', answer: 'Làm thuốc' },
            { name: 'Hoa hồng', icon: '🌹', answer: 'Làm cảnh' }
          ],
          outro: 'Trồng **lan ý, lưỡi hổ, thường xuân** trong nhà giúp **làm sạch không khí** đấy!'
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
            { id: 'q34_c1', q: 'Rêu thuộc nhóm thực vật:', options: ['Không có mạch', 'Có mạch, có hạt', 'Hạt kín', 'Hạt trần'], answer: 0 },
            { id: 'q34_c2', q: 'Rêu có loại rễ nào?', options: ['Rễ giả', 'Rễ cọc', 'Rễ chùm', 'Rễ củ'], answer: 0 },
            { id: 'q34_c3', q: 'Dương xỉ khác rêu ở điểm:', options: ['Có mạch dẫn', 'Sinh sản bằng hạt', 'Có hoa', 'Có quả'], answer: 0 },
            { id: 'q34_c4', q: 'Cây thông thuộc ngành:', options: ['Hạt trần', 'Hạt kín', 'Rêu', 'Dương xỉ'], answer: 0 },
            { id: 'q34_c5', q: 'Cây có hoa, quả, hạt nằm trong quả thuộc ngành:', options: ['Hạt kín', 'Hạt trần', 'Rêu', 'Dương xỉ'], answer: 0 },
            { id: 'q34_c6', q: 'Cây đước sống ở:', options: ['Vùng nước lợ', 'Sa mạc', 'Đỉnh núi tuyết', 'Trong nhà'], answer: 0 },
            { id: 'q34_c7', q: 'Cây xanh thải ra khí nào khi quang hợp?', options: ['Oxygen', 'Carbon dioxide', 'Khí độc', 'Khói'], answer: 0 },
            { id: 'q34_c8', q: 'Nơi đồi trọc khi mưa to dễ bị:', options: ['Xói mòn, sạt lở, lũ quét', 'Nước thấm hết, không sao', 'Mọc thêm rừng', 'Không thay đổi'], answer: 0 },
            { id: 'q34_c9', q: 'Rêu thường sống ở nơi:', options: ['Ẩm ướt, ít ánh sáng', 'Khô hạn, nắng gắt', 'Trong nước biển sâu', 'Trên sa mạc'], answer: 0 },
            { id: 'q34_c10', q: 'Cây trúc đào nguy hiểm vì:', options: ['Chứa chất độc', 'Có gai rất to', 'Có mùi thơm', 'Ra quả ngọt'], answer: 0 },
            { id: 'q34_c11', q: 'Vạn tuế thuộc ngành:', options: ['Hạt trần', 'Hạt kín', 'Rêu', 'Dương xỉ'], answer: 0 },
            { id: 'q34_c12', q: 'Bèo ong, cỏ bợ thuộc ngành:', options: ['Dương xỉ', 'Hạt kín', 'Hạt trần', 'Rêu'], answer: 0 }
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
            ['Rêu', 'Rễ giả'],
            ['Dương xỉ', 'Lá non cuộn tròn'],
            ['Hạt trần', 'Hạt nằm lộ'],
            ['Hạt kín', 'Hạt trong quả'],
            ['Anh túc', 'Chất gây nghiện'],
            ['Đồi trọc', 'Dễ xói mòn']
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
          title: 'Vẽ thực vật',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'fern',
              name: '🌱 Cây dương xỉ',
              hint: 'Tô lá dương xỉ xanh, vẽ đầu lá non cuộn tròn như vòi voi.',
              shapes: [{ l: [500, 640, 420, 160] }, { l: [460, 400, 300, 340] }, { l: [460, 400, 600, 330] }, { c: [640, 260, 40] }]
            },
            {
              id: 'forest',
              name: '🌳 Đồi có rừng',
              hint: 'Vẽ đồi xanh nhiều cây, mưa rơi, nước thấm xuống đất.',
              shapes: [{ p: 'M100 620 Q500 120 900 620 Z' }, { c: [380, 360, 50] }, { c: [520, 300, 50] }, { c: [660, 380, 50] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q34_c1_draw', q: 'Rêu thuộc nhóm thực vật:', options: ['Không có mạch', 'Có mạch, có hạt', 'Hạt kín', 'Hạt trần'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 34',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c34_0', f: 'Hai nhóm thực vật chính?', b: 'Không có mạch (Rêu) và có mạch (Dương xỉ, Hạt trần, Hạt kín)' },
            { id: 'c34_1', f: 'Phân biệt Hạt trần và Hạt kín?', b: 'Hạt trần: chưa có hoa quả, hạt nằm lộ; Hạt kín: có hoa quả, hạt nằm trong quả' },
            { id: 'c34_2', f: 'Vai trò của thực vật với môi trường?', b: 'Cân bằng oxygen và carbon dioxide; điều hoà khí hậu; giữ đất, nước, chống sạt lở' },
            { id: 'c34_3', f: 'Một số cây có hại?', b: 'Trúc đào (chất độc), cà độc dược (dị ứng da), anh túc (gây nghiện)' }
          ]
        }
      ]
    }
  ]
};
