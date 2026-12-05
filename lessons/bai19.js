/* BÀI 19. CẤU TẠO VÀ CHỨC NĂNG CÁC THÀNH PHẦN CỦA TẾ BÀO – SGK KHTN 6 (Kết nối tri thức), trang 67–69
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai19 = {
  id: 'bai19',
  num: 19,
  title: 'Cấu tạo và chức năng các thành phần của tế bào',
  chapter: 'Chương V',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 67–69',
  goals: ['Trình bày được cấu tạo và chức năng các thành phần chính của tế bào.', 'Phân biệt được tế bào nhân sơ, tế bào nhân thực; tế bào động vật, tế bào thực vật.'],
  badge: { id: 'b19', icon: '🧫', name: 'Kiến trúc sư tế bào', desc: 'Hoàn thành [[5]] chặng chính của Bài 19' },
  stages: [
    {
      key: 'v2_parts',
      name: 'Ba thành phần chính',
      sub: 'Màng, chất, nhân',
      icon: '🧫',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Cấu tạo của tế bào',
          slides: [
            {
              art: 'cellParts',
              cap: 'Hình 19.1: Các thành phần chính của tế bào',
              title: '🧫 Ba thành phần chính',
              text: 'Chào {name}! Tế bào có hình dạng, kích thước khác nhau nhưng đều có **ba thành phần cơ bản**: **màng tế bào**, **tế bào chất** và **nhân** (hoặc **vùng nhân**).',
              ask: { id: 'q19_three', q: 'Ba thành phần chính của tế bào là:', options: ['Màng tế bào, tế bào chất, nhân', 'Lá, thân, rễ', 'Tim, phổi, gan', 'Xương, cơ, da'], answer: 0 }
            },
            {
              art: 'cellParts',
              cap: 'Màng tế bào bao bọc, trao đổi chất',
              title: '🛡️ Màng tế bào',
              text: '**Màng tế bào** có ở **mọi tế bào**, bao bọc tế bào chất, tham gia **trao đổi chất** giữa tế bào và môi trường. Trên màng có rất nhiều **lỗ nhỏ li ti** để các chất đi vào, đi ra.',
              ask: {
                id: 'q19_mem',
                q: 'Những lỗ nhỏ li ti trên màng tế bào giúp:',
                options: ['Các chất đi vào và đi ra tế bào', 'Tế bào phát sáng', 'Tế bào đổi màu', 'Tế bào bay lên'],
                answer: 0
              }
            },
            {
              art: 'cellParts',
              cap: 'Tế bào chất và nhân',
              title: '🧠 Tế bào chất và nhân',
              text: '**Tế bào chất** nằm giữa màng và nhân, là nơi diễn ra **phần lớn hoạt động trao đổi chất**. **Nhân** chứa **vật chất di truyền**, là **trung tâm điều khiển** mọi hoạt động sống của tế bào.',
              ask: { id: 'q19_nuc', q: 'Bộ phận **điều khiển** hoạt động sống của tế bào là:', options: ['Nhân', 'Màng tế bào', 'Tế bào chất', 'Không bào'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Thành phần nào làm việc này?',
          intro: 'Chạm vào từng nhiệm vụ rồi chọn **thành phần** phụ trách.',
          materials: ['Màng tế bào', 'Tế bào chất', 'Nhân'],
          items: [
            { name: 'Cho các chất đi vào, đi ra', icon: '🚪', answer: 'Màng tế bào' },
            { name: 'Bao bọc bên ngoài tế bào chất', icon: '🛡️', answer: 'Màng tế bào' },
            { name: 'Nơi diễn ra trao đổi chất', icon: '⚙️', answer: 'Tế bào chất' },
            { name: 'Chứa vật chất di truyền', icon: '🧬', answer: 'Nhân' },
            { name: 'Điều khiển mọi hoạt động sống', icon: '🎮', answer: 'Nhân' }
          ],
          outro: 'Ba thành phần **phối hợp** với nhau để tế bào sống và hoạt động.'
        }
      ]
    },
    {
      key: 'v2_pro',
      name: 'Nhân sơ và nhân thực',
      sub: 'Có màng nhân hay không?',
      icon: '🦠',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Tế bào nhân sơ và tế bào nhân thực',
          slides: [
            {
              art: 'proEuk',
              cap: 'Hình 19.2: Cấu tạo tế bào nhân sơ và nhân thực',
              title: '🦠 Tế bào nhân sơ',
              text: '**Tế bào nhân sơ** **chưa có nhân hoàn chỉnh**: không có màng nhân, vật chất di truyền nằm ở **vùng nhân**. Tế bào chất chỉ có bào quan duy nhất là **ribosome**. **Vi khuẩn** là tế bào nhân sơ.',
              ask: { id: 'q19_pro', q: 'Tế bào nào là **nhân sơ**?', options: ['Tế bào vi khuẩn', 'Tế bào da người', 'Tế bào lá cây', 'Tế bào trứng cá'], answer: 0 }
            },
            {
              art: 'proEuk',
              cap: 'Tế bào nhân thực có màng nhân',
              title: '🧫 Tế bào nhân thực',
              text: '**Tế bào nhân thực** đã có **nhân hoàn chỉnh**: vật chất di truyền nằm trong nhân, được bao bọc bởi **màng nhân**. Tế bào chất có **hệ thống nội màng** và nhiều **bào quan có màng**. Tế bào động vật, thực vật đều là nhân thực.',
              ask: {
                id: 'q19_euk',
                q: 'Điểm khác nhau chính giữa tế bào nhân sơ và nhân thực là:',
                options: ['Nhân thực có màng nhân, nhân sơ thì không', 'Nhân sơ to hơn', 'Nhân thực không có màng tế bào', 'Nhân sơ có lục lạp'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Nhân sơ hay nhân thực?',
          intro: 'Kéo từng đặc điểm, sinh vật vào đúng thùng.',
          bins: [{ id: 's', icon: '🦠', name: 'Nhân sơ' }, { id: 't', icon: '🧫', name: 'Nhân thực' }],
          items: [
            { icon: '🦠', name: 'Vi khuẩn', bin: 's' },
            { icon: '🌀', name: 'Có vùng nhân, chưa có màng nhân', bin: 's' },
            { icon: '⚪', name: 'Chỉ có ribosome', bin: 's' },
            { icon: '🐶', name: 'Tế bào động vật', bin: 't' },
            { icon: '🌿', name: 'Tế bào thực vật', bin: 't' },
            { icon: '🟣', name: 'Có màng nhân', bin: 't' }
          ],
          outro: 'Nhân **sơ** là "sơ khai", nhân chưa hoàn chỉnh; nhân **thực** là "thật sự", có nhân hoàn chỉnh.'
        }
      ]
    },
    {
      key: 'v2_build',
      name: 'Động vật và thực vật',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧩',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Tế bào động vật và tế bào thực vật',
          slides: [
            {
              art: 'animalPlant',
              cap: 'Hình 19.3: Cấu tạo tế bào động vật và thực vật',
              title: '🌿 Tế bào thực vật có thêm gì?',
              text: 'Cả hai đều là tế bào nhân thực, có màng, tế bào chất, nhân. Tế bào **thực vật** có thêm: **thành tế bào** (quy định hình dạng, bảo vệ), **lục lạp** (chứa diệp lục, giúp **quang hợp**) và **không bào lớn** (chứa sắc tố, chất thải, dự trữ dinh dưỡng).',
              ask: { id: 'q19_chl', q: 'Bộ phận giúp tế bào thực vật **quang hợp** là:', options: ['Lục lạp', 'Nhân', 'Màng tế bào', 'Không bào'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'cellBuilder',
          title: 'Phòng thí nghiệm: lắp ráp tế bào',
          intro: 'Chọn một **thành phần**, rồi chạm vào tế bào **động vật** hoặc **thực vật** để đặt vào. Cẩn thận: không phải thành phần nào cũng có ở cả hai!',
          tasks: [{ k: 'animal', t: 'Lắp đủ **tế bào động vật** (3 phần)' }, { k: 'plant', t: 'Lắp đủ **tế bào thực vật** (6 phần)' }],
          questions: [
            { id: 'q19_lab1', q: 'Cấu trúc nào giúp cây **cứng cáp** dù không có xương?', options: ['Thành tế bào', 'Nhân', 'Tế bào chất', 'Màng tế bào'], answer: 0 },
            {
              id: 'q19_lab2',
              q: 'Vì sao tế bào động vật không có lục lạp?',
              options: ['Động vật không tự quang hợp, phải ăn thức ăn có sẵn', 'Vì động vật sống trong nước', 'Vì động vật không cần năng lượng', 'Vì lục lạp quá to'],
              answer: 0
            }
          ],
          outro: 'Nhìn Trái Đất từ vũ trụ thấy đất liền **màu xanh**: đó là nhờ hàng tỉ tỉ **lục lạp** nhỏ bé trong lá cây!'
        }
      ]
    },
    {
      key: 'v2_compare',
      name: 'So sánh và mô hình',
      sub: 'Giống và khác',
      icon: '⚖️',
      minutes: 3,
      steps: [
        {
          type: 'sortBins',
          title: 'Động vật, thực vật hay cả hai?',
          intro: 'Kéo từng thành phần vào đúng thùng.',
          bins: [{ id: 'dv', icon: '🐾', name: 'Chỉ tế bào động vật' }, { id: 'tv', icon: '🌿', name: 'Chỉ tế bào thực vật' }, { id: 'ca', icon: '🤝', name: 'Cả hai' }],
          items: [
            { icon: '🛡️', name: 'Màng tế bào', bin: 'ca' },
            { icon: '🧪', name: 'Tế bào chất', bin: 'ca' },
            { icon: '🟣', name: 'Nhân', bin: 'ca' },
            { icon: '🧱', name: 'Thành tế bào', bin: 'tv' },
            { icon: '🟢', name: 'Lục lạp', bin: 'tv' },
            { icon: '💧', name: 'Không bào lớn', bin: 'tv' },
            { icon: '🔄', name: 'Hình dạng dễ thay đổi', bin: 'dv' }
          ],
          outro: 'Thử ở nhà: dùng **túi nylon** làm màng, **hộp nhựa** làm thành tế bào, **thạch** làm tế bào chất, rau củ làm bào quan để làm **mô hình tế bào**!'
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
            { id: 'q19_c1', q: 'Thành phần có ở mọi tế bào, bao bọc tế bào chất là:', options: ['Màng tế bào', 'Thành tế bào', 'Lục lạp', 'Không bào'], answer: 0 },
            { id: 'q19_c2', q: 'Nơi diễn ra phần lớn hoạt động trao đổi chất là:', options: ['Tế bào chất', 'Nhân', 'Thành tế bào', 'Màng nhân'], answer: 0 },
            {
              id: 'q19_c3',
              q: 'Nhân tế bào có chức năng:',
              options: ['Chứa vật chất di truyền, điều khiển hoạt động sống', 'Quang hợp', 'Bảo vệ bên ngoài', 'Chứa chất thải'],
              answer: 0
            },
            { id: 'q19_c4', q: 'Tế bào nhân sơ có đặc điểm:', options: ['Chưa có màng nhân', 'Có nhiều lục lạp', 'Có không bào lớn', 'Có nhân hoàn chỉnh'], answer: 0 },
            { id: 'q19_c5', q: 'Vi khuẩn được cấu tạo từ tế bào:', options: ['Nhân sơ', 'Nhân thực', 'Thực vật', 'Động vật'], answer: 0 },
            { id: 'q19_c6', q: 'Bào quan duy nhất trong tế bào nhân sơ là:', options: ['Ribosome', 'Lục lạp', 'Không bào', 'Nhân'], answer: 0 },
            { id: 'q19_c7', q: 'Tế bào thực vật khác tế bào động vật ở chỗ có:', options: ['Thành tế bào, lục lạp, không bào lớn', 'Màng tế bào', 'Nhân', 'Tế bào chất'], answer: 0 },
            { id: 'q19_c8', q: 'Lục lạp chứa:', options: ['Diệp lục giúp quang hợp', 'Vật chất di truyền', 'Chất thải', 'Xương'], answer: 0 },
            { id: 'q19_c9', q: 'Thành tế bào có chức năng:', options: ['Quy định hình dạng và bảo vệ tế bào', 'Quang hợp', 'Điều khiển tế bào', 'Tiêu hoá thức ăn'], answer: 0 },
            { id: 'q19_c10', q: 'Tế bào nào là tế bào nhân thực?', options: ['Tế bào lá cây', 'Vi khuẩn lactic', 'Vi khuẩn E. coli', 'Xoắn khuẩn'], answer: 0 },
            { id: 'q19_c11', q: 'Đất liền nhìn từ vũ trụ có màu xanh là nhờ:', options: ['Lục lạp trong lá cây', 'Nước biển', 'Không khí', 'Mây'], answer: 0 },
            {
              id: 'q19_c12',
              q: 'Không bào lớn trong tế bào thực vật có thể:',
              options: ['Chứa sắc tố, chất thải, dự trữ dinh dưỡng', 'Điều khiển tế bào', 'Giúp tế bào di chuyển', 'Tạo ra xương'],
              answer: 0
            }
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
            ['Màng tế bào', 'Trao đổi chất với môi trường'],
            ['Tế bào chất', 'Nơi diễn ra trao đổi chất'],
            ['Nhân', 'Trung tâm điều khiển'],
            ['Lục lạp', 'Quang hợp'],
            ['Thành tế bào', 'Giữ hình dạng'],
            ['Vi khuẩn', 'Tế bào nhân sơ']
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
          title: 'Vẽ tế bào',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'animal',
              name: '🐾 Tế bào động vật',
              hint: 'Tô màng tế bào màu hồng, tế bào chất màu hồng nhạt, nhân màu tím.',
              shapes: [{ e: [480, 360, 360, 260] }, { c: [500, 360, 80, 'Nhân'] }]
            },
            {
              id: 'plant',
              name: '🌿 Tế bào thực vật',
              hint: 'Tô thành tế bào xanh đậm, lục lạp xanh lá, không bào xanh dương, nhân tím.',
              shapes: [
                { b: [120, 120, 720, 480] },
                { b: [160, 160, 640, 400] },
                { b: [380, 260, 300, 200, 'Không bào'] },
                { c: [250, 260, 50, 'Nhân'] },
                { e: [230, 470, 50, 26] },
                { e: [740, 220, 50, 26] },
                { e: [730, 500, 50, 26] }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q19_c1_draw', q: 'Thành phần có ở mọi tế bào, bao bọc tế bào chất là:', options: ['Màng tế bào', 'Thành tế bào', 'Lục lạp', 'Không bào'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 19',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c19_0', f: 'Ba thành phần chính của tế bào?', b: 'Màng tế bào, tế bào chất, nhân (hoặc vùng nhân)' },
            { id: 'c19_1', f: 'Nhân sơ khác nhân thực?', b: 'Nhân sơ chưa có màng nhân, chỉ có ribosome; nhân thực có màng nhân và các bào quan có màng' },
            { id: 'c19_2', f: 'Tế bào thực vật có thêm gì?', b: 'Thành tế bào, lục lạp và không bào lớn' },
            { id: 'c19_3', f: 'Chức năng của nhân?', b: 'Chứa vật chất di truyền, điều khiển mọi hoạt động sống của tế bào' }
          ]
        }
      ]
    }
  ]
};
