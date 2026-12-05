/* BÀI 29. VIRUS – SGK KHTN 6 (Kết nối tri thức), trang 98–101
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai29 = {
  id: 'bai29',
  num: 29,
  title: 'Virus',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 98–101',
  goals: ['Mô tả được hình dạng và cấu tạo của virus.', 'Phân biệt được virus và vi khuẩn.', 'Nêu được vai trò, ứng dụng của virus.', 'Nêu được một số bệnh do virus và cách phòng tránh.'],
  badge: { id: 'b29', icon: '🦠', name: 'Chiến binh vaccine', desc: 'Hoàn thành [[5]] chặng chính của Bài 29' },
  stages: [
    {
      key: 'v2_shape',
      name: 'Đa dạng virus',
      sub: 'Ba hình dạng chính',
      icon: '🔷',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Virus là gì?',
          slides: [
            {
              art: 'virusShapes',
              cap: 'Hình 29.1: Ba loại hình dạng chính của virus',
              title: '🦠 Virus nhỏ xíu',
              text: 'Chào {name}! **Sốt xuất huyết** là bệnh do **virus** gây ra. **Virus** là dạng sống **vô cùng nhỏ bé**, **không có cấu tạo tế bào**, chỉ **nhân lên được trong tế bào sống**. Phải dùng **kính hiển vi điện tử** mới thấy được.',
              ask: { id: 'q29_what', q: 'Virus chỉ nhân lên được ở đâu?', options: ['Trong tế bào sống', 'Trong không khí', 'Trong nước sôi', 'Trên mặt bàn'], answer: 0 }
            },
            {
              art: 'virusShapes',
              cap: 'Dạng xoắn, dạng khối, dạng hỗn hợp',
              title: '🔷 Ba dạng',
              text: '**Dạng xoắn**: virus cúm, virus Ebola. **Dạng khối**: virus HIV, virus bại liệt. **Dạng hỗn hợp**: thể thực khuẩn T4, virus đậu mùa. Một vi khuẩn đường ruột còn **dài gấp 300 lần** một virus cảm lạnh!',
              ask: { id: 'q29_flu', q: 'Virus cúm có dạng:', options: ['Dạng xoắn', 'Dạng khối', 'Dạng hỗn hợp', 'Hình chiếc giày'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_struct',
      name: 'Cấu tạo virus',
      sub: 'Vỏ và lõi',
      icon: '🧩',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Cấu tạo của virus',
          slides: [
            {
              art: 'virusStructure',
              cap: 'Hình 29.2: Cấu tạo virus có vỏ ngoài',
              title: '🧩 Vỏ và lõi',
              text: 'Mọi virus đều có hai phần: **vỏ protein** và **lõi là vật chất di truyền** (ADN hoặc ARN). Một số virus có thêm **vỏ ngoài** và **gai glycoprotein**.',
              ask: {
                id: 'q29_parts',
                q: 'Hai thành phần cơ bản của mọi virus là:',
                options: ['Vỏ protein và lõi vật chất di truyền', 'Màng tế bào và nhân', 'Thành tế bào và lục lạp', 'Lông bơi và roi'],
                answer: 0
              }
            },
            {
              art: 'virusVsBact',
              cap: 'Vi khuẩn và virus',
              title: '⚖️ Virus khác vi khuẩn',
              text: '**Vi khuẩn** có **cấu tạo tế bào** (màng, tế bào chất, vùng nhân), tự sống được. **Virus** **chưa có cấu tạo tế bào**, chỉ sống **kí sinh**, nhân lên trong tế bào sinh vật khác. Vì thế virus **không được xem là một tế bào**.',
              ask: {
                id: 'q29_cell',
                q: 'Virus có phải là một tế bào không?',
                options: ['Không, virus chưa có cấu tạo tế bào', 'Có, virus là tế bào nhỏ nhất', 'Có, virus là tế bào thực vật', 'Có, virus là tế bào động vật'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Virus hay vi khuẩn?',
          intro: 'Kéo mỗi đặc điểm vào đúng nhóm.',
          bins: [{ id: 'v', icon: '🦠', name: 'Virus' }, { id: 'b', icon: '🧫', name: 'Vi khuẩn' }],
          items: [
            { icon: '🚫', name: 'Chưa có cấu tạo tế bào', bin: 'v' },
            { icon: '🔁', name: 'Chỉ nhân lên trong tế bào sống', bin: 'v' },
            { icon: '🔬', name: 'Chỉ thấy bằng kính hiển vi điện tử', bin: 'v' },
            { icon: '🧱', name: 'Có màng, tế bào chất, vùng nhân', bin: 'b' },
            { icon: '🥛', name: 'Dùng làm sữa chua', bin: 'b' },
            { icon: '📏', name: 'To hơn hàng trăm lần', bin: 'b' }
          ],
          outro: 'Giỏi lắm! Virus **nhỏ hơn** và **đơn giản hơn** vi khuẩn rất nhiều.'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Virus tấn công',
      sub: 'Phòng thí nghiệm ảo',
      icon: '💉',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Một số bệnh do virus',
          slides: [
            {
              art: 'virusDiseases',
              cap: 'Hình 29.3, 29.4: Bệnh do virus ở người, động vật, thực vật',
              title: '🤒 Virus gây bệnh',
              text: 'Ở **người**: thuỷ đậu, quai bị, viêm gan B, cúm... Khoảng **90%** bệnh đường hô hấp ở người do virus. Ở **động vật**: tai xanh ở lợn, **lở mồm long móng** ở trâu bò, cúm gia cầm. Ở **thực vật**: **khảm lá** cây đậu, xoăn lá cà chua.',
              ask: { id: 'q29_dis', q: 'Bệnh nào do virus gây ra?', options: ['Thuỷ đậu', 'Hắc lào', 'Sốt rét', 'Kiết lị'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'vaccine',
          title: 'Phòng thí nghiệm: virus và vaccine',
          intro: 'Xem virus **nhân lên** trong tế bào, rồi thử xem cơ thể **có vaccine** và **không có vaccine** khác nhau thế nào!',
          tasks: [
            { k: 'mult', t: 'Xếp đúng 4 bước virus **nhân lên** trong tế bào' },
            { k: 'sick', t: 'Xem virus tấn công cơ thể **chưa tiêm vaccine**' },
            { k: 'protect', t: 'Tiêm vaccine rồi xem cơ thể **chống lại virus**' }
          ],
          questions: [
            { id: 'q29_lab1', q: 'Vaccine được tạo ra từ:', options: ['Virus, vi khuẩn đã chết hoặc đã làm yếu', 'Đường và muối', 'Nước cất', 'Lá cây xanh'], answer: 0 },
            {
              id: 'q29_lab2',
              q: 'Nhờ vaccine, khi gặp lại mầm bệnh thì cơ thể:',
              options: ['Tiêu diệt chúng nhanh chóng', 'Bị bệnh nặng hơn', 'Không có phản ứng gì', 'Tạo ra thêm virus'],
              answer: 0
            }
          ],
          outro: 'Dùng **vaccine** là cách phòng bệnh do virus **hữu hiệu nhất**. Nhớ đi **tiêm phòng** đầy đủ nhé!'
        }
      ]
    },
    {
      key: 'v2_role',
      name: 'Có lợi và phòng bệnh',
      sub: 'Vai trò và cách phòng',
      icon: '🛡️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Vai trò của virus và cách phòng bệnh',
          slides: [
            {
              art: 'vaccineArt',
              cap: 'Vaccine giúp cơ thể "làm quen" với mầm bệnh',
              title: '💉 Virus cũng có ích',
              text: '**Y học**: dùng virus để **sản xuất vaccine**, hormone, protein... **Nông nghiệp**: làm **thuốc trừ sâu** không gây ô nhiễm; chuyển gen tạo giống tốt như **bông kháng sâu**, lúa **"gạo vàng"**.',
              ask: { id: 'q29_use', q: 'Trong y học, virus được dùng để:', options: ['Sản xuất vaccine', 'Làm sữa chua', 'Làm bánh mì', 'Lọc nước'], answer: 0 }
            },
            {
              art: 'vaccineArt',
              cap: 'Phòng bệnh do virus',
              title: '🛡️ Phòng bệnh',
              text: 'Cách tốt nhất: **tiêm vaccine**. Ngoài ra: **ăn uống, sinh hoạt điều độ**, **vệ sinh sạch sẽ**, đeo khẩu trang nơi đông người. Vẫn còn nhiều bệnh **chưa có vaccine** như HIV/AIDS, tay chân miệng.',
              ask: {
                id: 'q29_prev',
                q: 'Phương pháp hữu hiệu nhất để phòng bệnh do virus là:',
                options: ['Tiêm vaccine', 'Uống thật nhiều nước ngọt', 'Thức khuya', 'Không rửa tay'],
                answer: 0
              }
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
            { id: 'q29_c1', q: 'Virus có cấu tạo tế bào không?', options: ['Không', 'Có', 'Chỉ có nhân', 'Có thành tế bào'], answer: 0 },
            { id: 'q29_c2', q: 'Virus nhân lên được ở đâu?', options: ['Trong tế bào sống', 'Trong đất khô', 'Trong không khí', 'Trong nước cất'], answer: 0 },
            { id: 'q29_c3', q: 'Virus bại liệt có dạng:', options: ['Dạng khối', 'Dạng xoắn', 'Dạng hỗn hợp', 'Dạng que'], answer: 0 },
            { id: 'q29_c4', q: 'Thể thực khuẩn T4 có dạng:', options: ['Dạng hỗn hợp', 'Dạng xoắn', 'Dạng khối', 'Dạng cầu'], answer: 0 },
            { id: 'q29_c5', q: 'Lõi của virus là:', options: ['Vật chất di truyền', 'Lục lạp', 'Tế bào chất', 'Không bào'], answer: 0 },
            { id: 'q29_c6', q: 'Để quan sát virus, cần dùng:', options: ['Kính hiển vi điện tử', 'Mắt thường', 'Kính lúp', 'Ống nhòm'], answer: 0 },
            { id: 'q29_c7', q: 'Bệnh lở mồm long móng ở bò do:', options: ['Virus', 'Nấm', 'Tảo', 'Giun'], answer: 0 },
            { id: 'q29_c8', q: 'Bệnh khảm lá cây đậu do:', options: ['Virus', 'Vi khuẩn lactic', 'Nấm men', 'Trùng giày'], answer: 0 },
            { id: 'q29_c9', q: 'Vaccine giúp cơ thể:', options: ['"Làm quen" trước với mầm bệnh', 'Nhiễm bệnh nặng hơn', 'Tạo ra virus', 'Không cần ăn uống'], answer: 0 },
            { id: 'q29_c10', q: 'Trong nông nghiệp, virus được dùng để:', options: ['Làm thuốc trừ sâu', 'Làm phân bón hoá học', 'Làm nhựa', 'Làm thuỷ tinh'], answer: 0 },
            { id: 'q29_c11', q: 'Bệnh nào hiện **chưa có** vaccine phòng?', options: ['HIV/AIDS', 'Sởi', 'Bại liệt', 'Thuỷ đậu'], answer: 0 },
            { id: 'q29_c12', q: 'Một số virus có thêm phần nào bên ngoài vỏ protein?', options: ['Vỏ ngoài và gai glycoprotein', 'Thành tế bào', 'Lục lạp', 'Lông bơi'], answer: 0 }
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
            ['Virus cúm', 'Dạng xoắn'],
            ['Virus bại liệt', 'Dạng khối'],
            ['Thể thực khuẩn', 'Dạng hỗn hợp'],
            ['Lõi virus', 'Vật chất di truyền'],
            ['Vaccine', 'Phòng bệnh'],
            ['Khảm lá đậu', 'Bệnh ở thực vật']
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
          title: 'Vẽ virus',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'env',
              name: '🦠 Virus có vỏ ngoài',
              hint: 'Tô vỏ ngoài màu hồng, vỏ protein vàng, lõi đỏ; vẽ các gai xanh xung quanh.',
              shapes: [{ c: [500, 360, 220] }, { c: [500, 360, 150] }, { c: [500, 360, 60] }]
            },
            {
              id: 't4',
              name: '🚀 Thể thực khuẩn T4',
              hint: 'Đầu hình khối, thân là ống, dưới có các chân dài như tàu vũ trụ.',
              shapes: [{ p: 'M500 140 L600 200 L600 300 L500 360 L400 300 L400 200 Z' }, { b: [480, 360, 40, 180] }, { l: [480, 540, 380, 640] }, { l: [520, 540, 620, 640] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q29_c1_draw', q: 'Virus có cấu tạo tế bào không?', options: ['Không', 'Có', 'Chỉ có nhân', 'Có thành tế bào'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 29',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c29_0', f: 'Virus là gì?', b: 'Dạng sống rất nhỏ, chưa có cấu tạo tế bào, chỉ nhân lên trong tế bào sống' },
            { id: 'c29_1', f: 'Cấu tạo virus?', b: 'Vỏ protein và lõi vật chất di truyền (ADN hoặc ARN); một số có vỏ ngoài, gai glycoprotein' },
            { id: 'c29_2', f: 'Ba dạng virus?', b: 'Dạng xoắn (cúm), dạng khối (bại liệt), dạng hỗn hợp (thể thực khuẩn T4)' },
            { id: 'c29_3', f: 'Phòng bệnh do virus?', b: 'Tiêm vaccine; ăn uống, sinh hoạt điều độ; vệ sinh sạch sẽ' }
          ]
        }
      ]
    }
  ]
};
