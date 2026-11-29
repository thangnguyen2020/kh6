/* BÀI 26. KHOÁ LƯỠNG PHÂN – SGK KHTN 6 (Kết nối tri thức), trang 90–91
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai26 = {
  id: 'bai26',
  num: 26,
  title: 'Khoá lưỡng phân',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 90–91',
  goals: ['Nhận biết được cách xây dựng khoá lưỡng phân.', 'Thực hành xây dựng được khoá lưỡng phân với đối tượng sinh vật.'],
  badge: { id: 'b26', icon: '🔑', name: 'Thám tử phân loại', desc: 'Hoàn thành [[5]] chặng chính của Bài 26' },
  stages: [
    {
      key: 'v2_what',
      name: 'Khoá lưỡng phân là gì?',
      sub: 'Chia đôi, chia đôi',
      icon: '🔑',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Khoá lưỡng phân',
          slides: [
            {
              art: 'garden',
              cap: 'Một khu vườn có nhiều loài',
              title: '🌳 Khu vườn bí ẩn',
              text: 'Chào {name}! Trong một khu vườn rộng có rất nhiều loài: thực vật, động vật, nấm... Làm sao phân biệt được **từng loài**? Các nhà khoa học dùng **khoá phân loại**.'
            },
            {
              art: 'dichoTree',
              cap: 'Mỗi lần tách được hai nhóm',
              title: '✌️ Nguyên tắc khoá lưỡng phân',
              text: '**Khoá lưỡng phân** là kiểu khoá phân loại **phổ biến nhất**. "Lưỡng" nghĩa là **hai**: từ một tập hợp ban đầu, tách thành **hai nhóm** có đặc điểm **đối lập**. Sau mỗi lần tách, ta được hai nhóm nhỏ hơn.',
              ask: { id: 'q26_two', q: 'Mỗi lần tách trong khoá lưỡng phân được mấy nhóm?', options: ['Hai nhóm', 'Ba nhóm', 'Bốn nhóm', 'Mười nhóm'], answer: 0 }
            },
            {
              art: 'dichoTree',
              cap: 'Đặc điểm đối lập',
              title: '↔️ Đặc điểm đối lập là gì?',
              text: 'Hai nhóm phải khác nhau rõ ràng bởi một đặc điểm, trả lời được bằng **có** hoặc **không**.',
              good: ['Có chân / không có chân', 'Có cánh / không có cánh', 'Có vảy / không có vảy'],
              bad: ['To / nhỏ (khó so sánh)', 'Đẹp / xấu (tuỳ người nhìn)'],
              ask: {
                id: 'q26_pair',
                q: 'Cặp đặc điểm nào dùng được để tách hai nhóm?',
                options: ['Có cánh hay không có cánh', 'Đẹp hay xấu', 'Đáng yêu hay không', 'Con nào em thích'],
                answer: 0
              }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_steps',
      name: 'Hai bước xây dựng khoá',
      sub: 'Hình 26.1, 26.2',
      icon: '🪜',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Xây dựng khoá lưỡng phân',
          slides: [
            {
              art: 'dichoTree',
              cap: 'Hình 26.2: Sơ đồ phân loại một số loài động vật',
              title: '1️⃣ Bước 1: chọn đặc điểm để chia đôi',
              text: 'Chọn đặc điểm để chia các loài thành **hai nhóm**, ví dụ "**có chân hay không có chân?**". Tiếp tục làm như vậy với từng nhóm nhỏ cho đến khi xác định được **từng loài**.',
              points: ['Không có chân: **có vảy** (cá rô) / **không vảy** (lươn).', 'Có chân, có cánh: **4 cánh** (chuồn chuồn) / **2 cánh** (nhặng xanh).', 'Có chân, không cánh: **8 chân** (nhện nhà) / **10 chân** (cua đồng).'],
              ask: { id: 'q26_spider', q: 'Theo sơ đồ, con vật có chân, không cánh, có **8 chân** là:', options: ['Con nhện nhà', 'Con cua đồng', 'Con chuồn chuồn', 'Con lươn'], answer: 0 }
            },
            {
              art: 'dichoTree',
              cap: 'Lập sơ đồ phân loại',
              title: '2️⃣ Bước 2: lập sơ đồ phân loại',
              text: 'Vẽ **sơ đồ** như Hình 26.2: mỗi chỗ rẽ là một câu hỏi, mỗi nhánh là một câu trả lời, cuối cùng là **tên từng loài**.',
              ask: {
                id: 'q26_eel',
                q: 'Con lươn được xác định nhờ đặc điểm nào?',
                options: ['Không có chân, không có vảy', 'Có chân, có cánh', 'Không có chân, có vảy', 'Có chân, 10 chân'],
                answer: 0
              }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_practice',
      name: 'Thám tử thực hành',
      sub: 'Phân loại sáu con vật',
      icon: '🕵️',
      minutes: 6,
      steps: [
        {
          type: 'dichoKey',
          title: 'Phân loại [[6]] con vật (Hình [[26.1]], [[26.2]])',
          intro: 'Chạm vào một con vật, rồi trả lời từng câu hỏi để tìm ra tên nó. Làm hết [[6]] con nhé!',
          animals: [
            { name: 'Con cá rô', icon: '🐟' },
            { name: 'Con lươn', icon: '🐍' },
            { name: 'Con chuồn chuồn', icon: '🪽' },
            { name: 'Con nhặng xanh', icon: '🪰' },
            { name: 'Con nhện nhà', icon: '🕷️' },
            { name: 'Con cua đồng', icon: '🦀' }
          ],
          tree: {
            q: 'Có chân hay không có chân?',
            opts: [
              { label: 'Không có chân', next: { q: 'Có vảy hay không có vảy?', opts: [{ label: 'Có vảy', leaf: 'Con cá rô' }, { label: 'Không có vảy', leaf: 'Con lươn' }] } },
              {
                label: 'Có chân',
                next: {
                  q: 'Có cánh hay không có cánh?',
                  opts: [
                    { label: 'Có cánh', next: { q: 'Có mấy cánh?', opts: [{ label: '4 cánh', leaf: 'Con chuồn chuồn' }, { label: '2 cánh', leaf: 'Con nhặng xanh' }] } },
                    { label: 'Không có cánh', next: { q: 'Có mấy chân?', opts: [{ label: '8 chân', leaf: 'Con nhện nhà' }, { label: '10 chân', leaf: 'Con cua đồng' }] } }
                  ]
                }
              }
            ]
          },
          outro: 'Tuyệt vời! Em vừa đi hết khoá lưỡng phân giống Hình [[26.2]] trong sách. Mỗi câu hỏi chia đôi một nhóm.'
        }
      ]
    },
    {
      key: 'v2_check',
      name: 'Kiểm tra khoá',
      sub: 'Chia đôi và hỏi nhanh',
      icon: '✅',
      minutes: 4,
      steps: [
        {
          type: 'sortBins',
          title: 'Chia đôi: Có chân hay không có chân?',
          intro: 'Thử làm bước đầu của khoá lưỡng phân với các con vật khác nhé!',
          bins: [{ id: 'co', icon: '🦵', name: 'Có chân' }, { id: 'khong', icon: '🐍', name: 'Không có chân' }],
          items: [
            { icon: '🐕', name: 'Con chó', bin: 'co' },
            { icon: '🐓', name: 'Con gà', bin: 'co' },
            { icon: '🐜', name: 'Con kiến', bin: 'co' },
            { icon: '🐸', name: 'Con ếch', bin: 'co' },
            { icon: '🐍', name: 'Con rắn', bin: 'khong' },
            { icon: '🐟', name: 'Con cá', bin: 'khong' },
            { icon: '🪱', name: 'Con giun', bin: 'khong' },
            { icon: '🐬', name: 'Cá heo', bin: 'khong' }
          ],
          outro: 'Giờ mỗi nhóm lại có thể chia đôi tiếp bằng một câu hỏi mới. Đó chính là khoá lưỡng phân!'
        },
        {
          type: 'quiz',
          title: 'Bông hỏi nhanh về khoá',
          timed: false,
          questions: [
            { id: 'q26_dragon', q: 'Chuồn chuồn có mấy cánh?', options: ['[[4]] cánh', '[[2]] cánh', '[[6]] cánh', 'Không có cánh'], answer: 0 },
            { id: 'q26_spider', q: 'Nhện nhà có mấy chân?', options: ['[[8]] chân', '[[6]] chân', '[[10]] chân', '[[4]] chân'], answer: 0 },
            { id: 'q26_crab', q: 'Cua đồng có mấy chân?', options: ['[[10]] chân', '[[8]] chân', '[[6]] chân', '[[4]] chân'], answer: 0 },
            {
              id: 'q26_eel',
              q: 'Đặc điểm giúp phân biệt cá rô với con lươn?',
              options: ['Cá rô có vảy, lươn không có vảy', 'Cá rô có chân', 'Lươn có cánh', 'Lươn có 8 chân'],
              answer: 0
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
            { id: 'q26_dragon', q: 'Chuồn chuồn có mấy cánh?', options: ['[[4]] cánh', '[[2]] cánh', '[[6]] cánh', 'Không có cánh'], answer: 0 },
            { id: 'q26_spider', q: 'Nhện nhà có mấy chân?', options: ['[[8]] chân', '[[6]] chân', '[[10]] chân', '[[4]] chân'], answer: 0 },
            { id: 'q26_crab', q: 'Cua đồng có mấy chân?', options: ['[[10]] chân', '[[8]] chân', '[[6]] chân', '[[4]] chân'], answer: 0 },
            {
              id: 'q26_eel',
              q: 'Đặc điểm giúp phân biệt cá rô với con lươn?',
              options: ['Cá rô có vảy, lươn không có vảy', 'Cá rô có chân', 'Lươn có cánh', 'Lươn có 8 chân'],
              answer: 0
            },
            { id: 'q26_2', q: 'Mỗi lần tách trong khoá lưỡng phân được mấy nhóm?', options: ['[[2]]', '[[3]]', '[[4]]', '[[1]]'], answer: 0 },
            { id: 'q26_steps', q: 'Xây dựng khoá lưỡng phân gồm mấy bước (SGK)?', options: ['[[2]]', '[[3]]', '[[5]]', '[[7]]'], answer: 0 },
            { id: 'q26_6', q: 'Hình [[26.2]] phân loại bao nhiêu loài động vật?', options: ['[[4]]', '[[5]]', '[[6]]', '[[8]]'], answer: 2 },
            { id: 'q26_fly', q: 'Nhặng xanh có mấy cánh?', options: ['[[2]]', '[[4]]', '[[6]]', '[[0]]'], answer: 0 },
            { id: 'q26_spider2', q: 'Con nào có [[8]] chân, không có cánh?', options: ['Nhện nhà', 'Cua đồng', 'Chuồn chuồn', 'Cá rô'], answer: 0 },
            { id: 'q26_crab2', q: 'Con nào có [[10]] chân?', options: ['Cua đồng', 'Nhện nhà', 'Nhặng xanh', 'Lươn'], answer: 0 },
            { id: 'q26_first', q: 'Câu hỏi đầu tiên trong Hình [[26.2]] là:', options: ['Có chân hay không có chân?', 'Có mấy cánh?', 'Có vảy không?', 'Có mấy chân?'], answer: 0 },
            { id: 'q26_popular', q: 'Kiểu khoá phân loại phổ biến nhất là:', options: ['Khoá lưỡng phân', 'Khoá cửa', 'Khoá ba nhánh', 'Không có'], answer: 0 },
            { id: 'q26_scale', q: 'Không có chân và **có vảy** là con:', options: ['Cá rô', 'Lươn', 'Nhện', 'Cua'], answer: 0 }
          ]
        }
      ]
    },
    {
      key: 'v2_draw',
      bonus: true,
      name: 'Góc họa sĩ',
      sub: 'Vẽ sơ đồ khoá',
      icon: '🎨',
      minutes: 5,
      steps: [
        {
          type: 'draw',
          title: 'Vẽ sơ đồ khoá lưỡng phân',
          intro: 'Chọn một tranh để vẽ nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'key',
              name: '🔑 Sơ đồ khoá',
              hint: 'Vẽ con vật vào mỗi ô cuối: cá rô, lươn, chuồn chuồn, nhặng xanh, nhện nhà, cua đồng.',
              shapes: [
                { b: [330, 15, 300, 70, 'Có chân?'] },
                { l: [480, 85, 200, 140] },
                { l: [480, 85, 680, 140] },
                { b: [80, 140, 240, 70, 'Có vảy?'] },
                { b: [560, 140, 240, 70, 'Có cánh?'] },
                { l: [200, 210, 100, 290] },
                { l: [200, 210, 280, 290] },
                { l: [680, 210, 540, 290] },
                { l: [680, 210, 820, 290] },
                { b: [420, 290, 240, 70, 'Mấy cánh?'] },
                { b: [700, 290, 240, 70, 'Mấy chân?'] },
                { b: [20, 290, 160, 160, 'Cá rô'] },
                { b: [200, 290, 160, 160, 'Lươn'] },
                { l: [540, 360, 470, 470] },
                { l: [540, 360, 610, 470] },
                { l: [820, 360, 770, 470] },
                { l: [820, 360, 900, 470] },
                { b: [380, 470, 160, 180, '4 cánh'] },
                { b: [550, 470, 140, 180, '2 cánh'] },
                { b: [700, 470, 120, 180, '8 chân'] },
                { b: [830, 470, 120, 180, '10 chân'] }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ [[2]] con vật và một câu hỏi có – không để phân biệt chúng.' }
          ],
          after: {
            id: 'q26_def',
            q: 'Nguyên tắc của khoá lưỡng phân là gì?',
            options: ['Tách thành hai nhóm có đặc điểm đối lập', 'Tách thành ba nhóm giống nhau', 'Xếp theo màu sắc', 'Xếp theo tên'],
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
          title: 'Thẻ ghi nhớ Bài 26',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c26_def', f: 'Khoá lưỡng phân là gì?', b: 'Kiểu khoá phân loại phổ biến nhất: tách thành [[2]] nhóm có đặc điểm đối lập' },
            { id: 'c26_steps', f: '[[2]] bước xây dựng khoá lưỡng phân?', b: 'Bước 1: chọn đặc điểm chia đôi · Bước 2: lập sơ đồ phân loại' },
            { id: 'c26_noleg', f: 'Không có chân: cá rô và lươn khác nhau ở?', b: 'Cá rô có vảy, lươn không có vảy' },
            { id: 'c26_wing', f: 'Chuồn chuồn và nhặng xanh khác nhau ở?', b: 'Chuồn chuồn [[4]] cánh, nhặng xanh [[2]] cánh' },
            { id: 'c26_legs', f: 'Nhện nhà và cua đồng khác nhau ở?', b: 'Nhện [[8]] chân, cua [[10]] chân' },
            { id: 'c26_use', f: 'Khoá phân loại giúp gì?', b: 'Xác định vị trí phân loại của loài thuận lợi' }
          ]
        }
      ]
    }
  ]
};
