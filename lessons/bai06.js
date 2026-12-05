/* BÀI 6. ĐO KHỐI LƯỢNG – SGK KHTN 6 (Kết nối tri thức), trang 20–21
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai06 = {
  id: 'bai06',
  num: 6,
  title: 'Đo khối lượng',
  chapter: 'Chương I',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 20–21',
  goals: ['Nêu được cách đo, đơn vị đo và dụng cụ thường dùng để đo khối lượng.', 'Chỉ ra một số thao tác sai khi dùng cân và cách khắc phục.', 'Đo được khối lượng bằng cân; ước lượng được khối lượng trong trường hợp đơn giản.'],
  badge: { id: 'b6', icon: '⚖️', name: 'Nhà cân đo khéo léo', desc: 'Hoàn thành [[5]] chặng chính của Bài 6' },
  stages: [
    {
      key: 'v2_unit',
      name: 'Khối lượng là gì?',
      sub: 'Đơn vị kilôgam',
      icon: '🥛',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Đơn vị khối lượng',
          slides: [
            {
              art: 'massUnits',
              cap: 'Các đơn vị khối lượng',
              title: '⚖️ Khối lượng',
              text: 'Chào {name}! Hai cốc giống nhau, một cốc sữa, một cốc nước: muốn so sánh **chính xác** cốc nào nặng hơn thì phải **cân**. **Khối lượng** là **số đo lượng chất** của vật. Đơn vị cơ bản là **kilôgam (kg)**.',
              points: ['1 g = 0,001 kg; 1 mg = 0,001 g', '1 lạng = **100 g**', '1 tạ = **100 kg**', '1 tấn = **1 000 kg**'],
              ask: { id: 'q6_unit', q: '1 tấn bằng bao nhiêu kilôgam?', options: ['1 000 kg', '100 kg', '10 kg', '10 000 kg'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Chọn đơn vị phù hợp',
          intro: 'Chạm vào từng vật, rồi chọn đơn vị phù hợp để nói khối lượng của nó.',
          materials: ['g', 'kg', 'tấn'],
          items: [
            { name: 'Một chiếc bút chì', icon: '✏️', answer: 'g' },
            { name: 'Bao gạo', icon: '🌾', answer: 'kg' },
            { name: 'Cơ thể em', icon: '🧒', answer: 'kg' },
            { name: 'Chiếc xe tải chở hàng', icon: '🚚', answer: 'tấn' }
          ],
          outro: 'Vật nhẹ dùng **gam**, vật nặng dùng **kilôgam**, rất nặng dùng **tấn**.'
        }
      ]
    },
    {
      key: 'v2_tools',
      name: 'Các loại cân',
      sub: 'Hình 6.1',
      icon: '⚖️',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Dụng cụ đo khối lượng',
          slides: [
            {
              art: 'scaleTypes',
              cap: 'Hình 6.1: Một số loại cân thông dụng',
              title: '⚖️ Đo khối lượng bằng cân',
              text: 'Dụng cụ đo khối lượng là **cân**: cân Rô-béc-van, cân đòn, cân đồng hồ, cân y tế, cân điện tử...',
              ask: { id: 'q6_tool', q: 'Dụng cụ đo khối lượng là:', options: ['Cân', 'Thước', 'Nhiệt kế', 'Đồng hồ'], answer: 0 }
            },
            {
              art: 'scaleTypes',
              cap: 'Ước lượng trước khi cân',
              title: '🤔 Vì sao cần ước lượng?',
              text: 'Ước lượng khối lượng giúp chọn **cân có GHĐ và ĐCNN** phù hợp. Đặt vật **quá nặng** lên cân nhỏ có thể làm **hỏng cân** (gãy lò xo, kim bị cong).',
              ask: { id: 'q6_heavy', q: 'Đặt vật quá nặng lên cân đồng hồ nhỏ thì:', options: ['Có thể làm hỏng cân', 'Cân chính xác hơn', 'Không sao cả', 'Cân tự lớn lên'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_balance',
      name: 'Cân hai đĩa',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 5,
      steps: [
        {
          type: 'vlab',
          sim: 'balance',
          title: 'Phòng thí nghiệm: cân Rô-béc-van',
          intro: 'Vật đặt ở đĩa trái. Chạm **quả cân** để đặt lên đĩa phải cho đến khi cân **thăng bằng**.',
          objects: [
            {
              name: 'Quả táo',
              g: 135,
              svg: '<circle cx="0" cy="-26" r="26" fill="#e23b3b" stroke="#8a1c1c" stroke-width="3"/><path d="M0 -52 q2 -10 8 -14" stroke="#6b4a2b" stroke-width="3"/><path d="M4 -56 q12 -8 18 0 q-10 6 -18 0z" fill="#5cb85c"/>'
            },
            {
              name: 'Hộp sữa',
              g: 180,
              svg: '<rect x="-22" y="-60" width="44" height="60" rx="4" fill="#fff" stroke="#3b7be3" stroke-width="3"/><path d="M-22 -60 l22 -14 l22 14" fill="#cfe3f7" stroke="#3b7be3" stroke-width="3"/><rect x="-16" y="-40" width="32" height="18" fill="#3b7be3"/>'
            }
          ],
          tasks: [{ k: 'bal0', t: 'Cân quả táo cho thăng bằng' }, { k: 'bal1', t: 'Cân hộp sữa cho thăng bằng' }],
          questions: [
            { id: 'q6_apple', q: 'Quả táo nặng bao nhiêu?', options: ['135 g', '100 g', '1 kg', '35 g'], answer: 0 },
            { id: 'q6_rob', q: 'Khi cân thăng bằng, khối lượng vật bằng:', options: ['Tổng khối lượng các quả cân', 'Số quả cân', 'Quả cân to nhất', 'Không xác định được'], answer: 0 }
          ],
          outro: 'Giỏi quá! Cân Rô-béc-van so sánh khối lượng vật với **quả cân**.'
        }
      ]
    },
    {
      key: 'v2_dial',
      name: 'Cân đồng hồ',
      sub: 'Năm bước, tránh lỗi sai',
      icon: '🕰️',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Cách dùng cân đồng hồ',
          slides: [
            {
              art: 'scaleTypes',
              cap: 'Hình 6.2: Cách dùng cân đồng hồ',
              title: '📋 Năm bước',
              text: 'Dùng cân đồng hồ:',
              points: ['**Bước 1**: ước lượng khối lượng để chọn cân có GHĐ, ĐCNN thích hợp.', '**Bước 2**: vặn **ốc điều chỉnh** để kim chỉ đúng **vạch số 0**.', '**Bước 3**: đặt vật lên đĩa cân.', '**Bước 4**: mắt nhìn **vuông góc** với mặt cân ở đầu kim.', '**Bước 5**: đọc và ghi kết quả.']
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'dialScale',
          title: 'Phòng thí nghiệm: cân túi gạo',
          intro: 'Làm đúng các bước để cân **túi gạo** bằng cân đồng hồ.',
          tasks: [
            { k: 'zero', t: 'Chỉnh kim về **vạch 0**' },
            { k: 'put', t: 'Đặt túi gạo lên đĩa cân' },
            { k: 'eye', t: 'Nhìn **vuông góc** với mặt cân' },
            { k: 'read', t: 'Đọc kết quả' }
          ]
        },
        {
          type: 'sortBins',
          title: 'Thao tác đúng hay sai?',
          intro: 'Kéo từng thao tác vào đúng thùng.',
          bins: [{ id: 'y', icon: '✅', name: 'Đúng' }, { id: 'n', icon: '❌', name: 'Sai' }],
          items: [
            { icon: '👁️', name: 'Đặt mắt vuông góc với mặt đồng hồ', bin: 'y' },
            { icon: '⏳', name: 'Đọc kết quả khi cân ổn định', bin: 'y' },
            { icon: '🎯', name: 'Chỉnh kim về số 0 trước khi cân', bin: 'y' },
            { icon: '📐', name: 'Đặt cân trên mặt không bằng phẳng', bin: 'n' },
            { icon: '↔️', name: 'Để vật lệch một bên đĩa cân', bin: 'n' },
            { icon: '📦', name: 'Để vật cồng kềnh trên đĩa cân', bin: 'n' }
          ],
          outro: 'Khắc phục: đặt cân **trên mặt phẳng**, đặt vật **giữa đĩa**, vật cồng kềnh thì cho vào **hộp chứa** rồi trừ khối lượng hộp.'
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
            { id: 'q6_c1', q: 'Khối lượng là:', options: ['Số đo lượng chất của vật', 'Độ dài của vật', 'Độ nóng của vật', 'Thời gian'], answer: 0 },
            { id: 'q6_c2', q: 'Đơn vị cơ bản đo khối lượng là:', options: ['Kilôgam (kg)', 'Mét (m)', 'Lít (L)', 'Giây (s)'], answer: 0 },
            { id: 'q6_c3', q: '1 lạng bằng:', options: ['100 g', '10 g', '1 000 g', '1 kg'], answer: 0 },
            { id: 'q6_c4', q: '1 tạ bằng:', options: ['100 kg', '10 kg', '1 000 kg', '1 kg'], answer: 0 },
            { id: 'q6_c5', q: 'Bước đầu tiên khi dùng cân đồng hồ:', options: ['Ước lượng khối lượng để chọn cân', 'Đặt vật lên cân ngay', 'Đọc kết quả', 'Lắc cân'], answer: 0 },
            { id: 'q6_c6', q: 'Trước khi cân, kim cân đồng hồ phải chỉ:', options: ['Vạch số 0', 'Vạch số 1', 'Bất kì vạch nào', 'Vạch lớn nhất'], answer: 0 },
            { id: 'q6_c7', q: 'Khi đọc kết quả, mắt nhìn:', options: ['Vuông góc với mặt cân ở đầu kim', 'Xiên từ bên cạnh', 'Từ phía sau cân', 'Nhắm lại'], answer: 0 },
            { id: 'q6_c8', q: 'Thao tác nào **sai**?', options: ['Để vật lệch một bên đĩa cân', 'Đọc khi cân ổn định', 'Đặt cân trên mặt phẳng', 'Nhìn vuông góc'], answer: 0 },
            {
              id: 'q6_c9',
              q: 'Cân Rô-béc-van thăng bằng khi:',
              options: ['Khối lượng vật bằng tổng khối lượng quả cân', 'Không có quả cân nào', 'Vật nặng hơn quả cân', 'Quả cân nặng hơn vật'],
              answer: 0
            },
            { id: 'q6_c10', q: 'Cân sức khoẻ ở trạm y tế gọi là:', options: ['Cân y tế', 'Cân đòn', 'Cân Rô-béc-van', 'Cân tiểu li'], answer: 0 },
            { id: 'q6_c11', q: 'Khối lượng một con voi nên tính bằng:', options: ['Tấn', 'Gam', 'Miligam', 'Lạng'], answer: 0 },
            { id: 'q6_c12', q: 'Đặt vật quá nặng lên cân đồng hồ nhỏ có thể:', options: ['Làm hỏng cân', 'Giúp cân chính xác', 'Không ảnh hưởng', 'Làm vật nhẹ đi'], answer: 0 }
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
            ['1 tấn', '1 000 kg'],
            ['1 tạ', '100 kg'],
            ['1 lạng', '100 g'],
            ['1 kg', '1 000 g'],
            ['Ốc điều chỉnh', 'Đưa kim về số 0'],
            ['Cân Rô-béc-van', 'Cân có hai đĩa']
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
          title: 'Vẽ chiếc cân',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'bal',
              name: '⚖️ Cân hai đĩa',
              hint: 'Tô màu chiếc cân và vẽ một món đồ lên đĩa bên trái.',
              shapes: [
                { b: [300, 600, 360, 50] },
                { b: [460, 300, 40, 300] },
                { b: [200, 280, 560, 24] },
                { p: 'M140 360 L360 360 L330 400 L170 400 Z' },
                { p: 'M600 360 L820 360 L790 400 L630 400 Z' },
                { l: [250, 304, 250, 360] },
                { l: [710, 304, 710, 360] }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q6_c1_draw', q: 'Khối lượng là:', options: ['Số đo lượng chất của vật', 'Độ dài của vật', 'Độ nóng của vật', 'Thời gian'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 6',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c6_0', f: 'Khối lượng là gì? Đơn vị?', b: 'Số đo lượng chất của vật; đơn vị cơ bản là kilôgam (kg)' },
            { id: 'c6_1', f: 'Các loại cân thông dụng?', b: 'Cân Rô-béc-van, cân đòn, cân đồng hồ, cân y tế, cân điện tử' },
            { id: 'c6_2', f: '5 bước dùng cân đồng hồ?', b: 'Ước lượng, chọn cân; chỉnh kim về 0; đặt vật; mắt nhìn vuông góc; đọc và ghi kết quả' },
            { id: 'c6_3', f: 'Lỗi thường gặp khi cân?', b: 'Cân đặt nghiêng, vật để lệch, vật cồng kềnh, nhìn xiên, đọc khi cân chưa ổn định' }
          ]
        }
      ]
    }
  ]
};
