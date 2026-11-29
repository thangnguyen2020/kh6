/* BÀI 23. TỔ CHỨC CƠ THỂ ĐA BÀO – SGK KHTN 6 (Kết nối tri thức), trang 79–82
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai23 = {
  id: 'bai23',
  num: 23,
  title: 'Tổ chức cơ thể đa bào',
  chapter: 'Chương VI',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 79–82',
  goals: ['Nêu được mối quan hệ từ tế bào hình thành nên mô, cơ quan, hệ cơ quan, cơ thể.', 'Nêu được các khái niệm mô, cơ quan, hệ cơ quan, cơ thể và lấy được ví dụ minh hoạ.'],
  badge: { id: 'b23', icon: '🧩', name: 'Kiến trúc sư cơ thể', desc: 'Hoàn thành [[5]] chặng chính của Bài 23' },
  stages: [
    {
      key: 'v2_levels',
      name: 'Các cấp tổ chức',
      sub: 'Tế bào đến cơ thể',
      icon: '🪜',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Từ tế bào đến cơ thể',
          slides: [
            {
              art: 'team',
              cap: 'Một đội bóng cần cả đội phối hợp',
              title: '⚽ Đội bóng tế bào',
              text: 'Chào {name}! Em không thể thắng trận bóng nếu chỉ đá một mình. Trong cơ thể đa bào, các **tế bào** cũng **phối hợp** như các cầu thủ trong một đội.'
            },
            {
              art: 'levels',
              cap: 'Hình 23.1: Các cấp tổ chức của cơ thể người',
              title: '🪜 Năm cấp tổ chức',
              text: 'Cơ thể đa bào có các cấp tổ chức từ thấp đến cao: **tế bào → mô → cơ quan → hệ cơ quan → cơ thể**.',
              ask: { id: 'q23_order', q: 'Cấp tổ chức nào đứng **ngay sau mô**?', options: ['Cơ quan', 'Tế bào', 'Hệ cơ quan', 'Cơ thể'], answer: 0 }
            }
          ]
        },
        {
          type: 'order',
          id: 'q23_levels',
          title: 'Xếp các cấp tổ chức (Hình [[23.1]])',
          intro: 'Chạm theo thứ tự từ **thấp đến cao**.',
          items: ['🔵 Tế bào', '🧱 Mô', '🫃 Cơ quan (dạ dày)', '🍽️ Hệ cơ quan (hệ tiêu hoá)', '🧍 Cơ thể'],
          outro: 'Tế bào → mô → cơ quan → hệ cơ quan → cơ thể. Nhớ [[5]] bậc thang này nhé!'
        }
      ]
    },
    {
      key: 'v2_tissue',
      name: 'Mô',
      sub: 'Ở người và thực vật',
      icon: '🧫',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Mô',
          slides: [
            {
              art: 'tissues',
              cap: 'Hình 23.3: Một số mô ở người',
              title: '🧫 Mô là gì?',
              text: '**Mô** là tập hợp các tế bào **giống nhau** cùng thực hiện **một chức năng** nhất định.',
              points: ['Ở người: **mô cơ** (co, dãn giúp vận động), **mô liên kết** (nâng đỡ, nối các phần), **mô biểu bì** (lót, phủ bề mặt).'],
              ask: {
                id: 'q23_tissue',
                q: 'Mô là:',
                options: ['Nhóm tế bào giống nhau cùng thực hiện một chức năng', 'Một tế bào duy nhất', 'Nhiều cơ quan cùng làm việc', 'Toàn bộ cơ thể'],
                answer: 0
              }
            },
            {
              art: 'tissues',
              opt: { plant: true },
              cap: 'Hình 23.4: Một số mô ở thực vật',
              title: '🌿 Mô ở thực vật',
              text: 'Thực vật cũng có mô: **mô biểu bì** (che chở), **mô dẫn** (vận chuyển nước, chất), **mô mềm** (dự trữ, quang hợp).',
              ask: { id: 'q23_plant', q: 'Mô nào giúp cây **vận chuyển nước** và các chất?', options: ['Mô dẫn', 'Mô biểu bì', 'Mô cơ', 'Mô mềm'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Mô ở người và thực vật (Hình [[23.3]], [[23.4]])',
          intro: 'Chạm vào từng chức năng, rồi chọn **tên mô** phù hợp.',
          materials: ['Mô liên kết', 'Mô cơ', 'Mô biểu bì', 'Mô mạch gỗ', 'Mô mạch rây'],
          items: [
            { name: 'Nâng đỡ, liên kết các cơ quan (người)', icon: '🦴', answer: 'Mô liên kết' },
            { name: 'Co, dãn, tạo nên sự vận động (người)', icon: '💪', answer: 'Mô cơ' },
            { name: 'Bao bọc và bảo vệ cơ thể, rễ, thân, lá', icon: '🛡️', answer: 'Mô biểu bì' },
            { name: 'Dẫn nước và muối khoáng từ rễ lên lá', icon: '💧', answer: 'Mô mạch gỗ' },
            { name: 'Dẫn chất hữu cơ từ lá đến các phần khác', icon: '🍃', answer: 'Mô mạch rây' }
          ],
          outro: 'Mô gồm nhiều tế bào **có cấu tạo giống nhau** và **cùng thực hiện một chức năng**.'
        }
      ]
    },
    {
      key: 'v2_organ',
      name: 'Cơ quan',
      sub: 'Tim, phổi, rễ, lá...',
      icon: '❤️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Cơ quan',
          slides: [
            {
              art: 'organs',
              cap: 'Hình 23.5: Một số cơ quan ở người',
              title: '❤️ Cơ quan là gì?',
              text: '**Cơ quan** được cấu tạo từ **nhiều mô** cùng thực hiện **một hoạt động sống** nhất định.',
              points: ['Ở người: **não, tim, phổi, dạ dày**, ruột, gan, thận...', 'Ví dụ: dạ dày gồm mô cơ, mô liên kết, mô biểu bì... cùng giúp tiêu hoá thức ăn.'],
              ask: { id: 'q23_organ', q: 'Đâu là một **cơ quan**?', options: ['Tim', 'Mô cơ', 'Tế bào thần kinh', 'Hệ tiêu hoá'], answer: 0 }
            },
            {
              art: 'organs',
              opt: { plant: true },
              cap: 'Hình 23.6: Các cơ quan của cây có hoa',
              title: '🌸 Cơ quan ở thực vật',
              text: 'Cây có hoa có các cơ quan: **rễ, thân, lá** (sinh dưỡng) và **hoa, quả, hạt** (sinh sản).',
              ask: { id: 'q23_porgan', q: 'Cơ quan nào của cây hút nước và muối khoáng?', options: ['Rễ', 'Hoa', 'Lá', 'Quả'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Cơ quan ở cây có hoa (Hình [[23.6]])',
          intro: 'Chạm vào từng cơ quan, rồi chọn **chức năng** của nó.',
          materials: ['Hút nước và chất khoáng', 'Nâng đỡ, vận chuyển chất', 'Tổng hợp chất dinh dưỡng', 'Tạo ra quả và hạt'],
          items: [
            { name: 'Rễ', icon: '🥕', answer: 'Hút nước và chất khoáng' },
            { name: 'Thân', icon: '🪵', answer: 'Nâng đỡ, vận chuyển chất' },
            { name: 'Lá', icon: '🍃', answer: 'Tổng hợp chất dinh dưỡng' },
            { name: 'Hoa', icon: '🌸', answer: 'Tạo ra quả và hạt' }
          ],
          outro: 'Mỗi cơ quan giữ một vai trò nhất định với cơ thể.'
        }
      ]
    },
    {
      key: 'v2_system',
      name: 'Hệ cơ quan',
      sub: 'Phối hợp thành cơ thể',
      icon: '🫁',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Hệ cơ quan',
          slides: [
            {
              art: 'respSystem',
              cap: 'Hình 23.7: Hệ hô hấp ở người',
              title: '🫁 Hệ cơ quan là gì?',
              text: '**Hệ cơ quan** gồm **nhiều cơ quan** cùng phối hợp thực hiện **một quá trình sống** chung.',
              points: ['Ví dụ **hệ hô hấp**: mũi, khí quản, phổi... cùng giúp trao đổi khí.', 'Ở người còn có hệ tiêu hoá, hệ tuần hoàn, hệ thần kinh, hệ vận động...'],
              ask: { id: 'q23_resp', q: 'Mũi, khí quản, phổi cùng thuộc hệ cơ quan nào?', options: ['Hệ hô hấp', 'Hệ tiêu hoá', 'Hệ tuần hoàn', 'Hệ rễ'], answer: 0 }
            },
            {
              art: 'plantSystems',
              cap: 'Hình 23.8: Các hệ cơ quan chính ở thực vật',
              title: '🌳 Hệ cơ quan ở thực vật',
              text: 'Thực vật có **hai hệ cơ quan chính**: **hệ rễ** (ở dưới mặt đất) và **hệ chồi** (thân, lá, hoa, quả ở trên mặt đất).',
              ask: { id: 'q23_shoot', q: 'Lá và hoa thuộc hệ cơ quan nào của cây?', options: ['Hệ chồi', 'Hệ rễ', 'Hệ hô hấp', 'Hệ tiêu hoá'], answer: 0 }
            },
            {
              art: 'levels',
              cap: 'Các hệ cơ quan phối hợp',
              title: '🤝 Cơ thể là một khối thống nhất',
              text: 'Các hệ cơ quan **phối hợp** với nhau tạo thành **cơ thể**. Khi một cơ quan bị bệnh, ví dụ đau dạ dày, **cả cơ thể** đều mệt mỏi. Vì thế cần chăm sóc, bảo vệ cơ thể.',
              ask: {
                id: 'q23_sick',
                q: 'Khi bị đau dạ dày, vì sao cả người thấy mệt?',
                options: ['Vì các cơ quan phối hợp, ảnh hưởng lẫn nhau', 'Vì dạ dày làm việc một mình', 'Vì não bị đau', 'Vì không liên quan gì'],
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
            { id: 'q23_5', q: 'Cơ thể đa bào có bao nhiêu cấp tổ chức (từ tế bào đến cơ thể)?', options: ['[[3]]', '[[4]]', '[[5]]', '[[6]]'], answer: 2 },
            { id: 'q23_after', q: 'Cấp tổ chức ngay sau **tế bào** là:', options: ['Mô', 'Cơ quan', 'Hệ cơ quan', 'Cơ thể'], answer: 0 },
            { id: 'q23_plant2', q: 'Thực vật có mấy hệ cơ quan chính?', options: ['[[1]]', '[[2]]', '[[3]]', '[[5]]'], answer: 1 },
            { id: 'q23_resp', q: 'Hệ hô hấp gồm:', options: ['Mũi, khí quản, phổi', 'Tim, mạch máu', 'Dạ dày, ruột', 'Não, tuỷ sống'], answer: 0 },
            { id: 'q23_muscle', q: 'Mô giúp co, dãn, tạo nên sự vận động là:', options: ['Mô cơ', 'Mô biểu bì', 'Mô liên kết', 'Mô mạch rây'], answer: 0 },
            { id: 'q23_xylem', q: 'Mô dẫn nước và muối khoáng từ rễ lên lá:', options: ['Mô mạch gỗ', 'Mô mạch rây', 'Mô cơ', 'Mô biểu bì'], answer: 0 },
            { id: 'q23_root', q: 'Cơ quan hút nước và chất khoáng cho cây:', options: ['Rễ', 'Lá', 'Hoa', 'Quả'], answer: 0 },
            { id: 'q23_leaf', q: 'Cơ quan tổng hợp chất dinh dưỡng cho cây:', options: ['Lá', 'Rễ', 'Hoa', 'Thân'], answer: 0 },
            { id: 'q23_stomach', q: 'Dạ dày là một:', options: ['Cơ quan', 'Mô', 'Tế bào', 'Hệ cơ quan'], answer: 0 },
            { id: 'q23_digest', q: 'Hệ tiêu hoá là một:', options: ['Hệ cơ quan', 'Cơ quan', 'Mô', 'Tế bào'], answer: 0 },
            { id: 'q23_two', q: 'Cơ quan được cấu tạo từ:', options: ['Hai hay nhiều mô', 'Một tế bào', 'Nhiều cơ thể', 'Chỉ một mô'], answer: 0 }
          ]
        }
      ]
    },
    {
      key: 'v2_game',
      bonus: true,
      name: 'Mô, cơ quan hay hệ?',
      sub: 'Trò chơi phân loại',
      icon: '🧺',
      minutes: 3,
      steps: [
        {
          type: 'sortBins',
          title: 'Mô, cơ quan hay hệ cơ quan?',
          intro: 'Kéo từng thứ vào đúng **cấp tổ chức**.',
          bins: [{ id: 'mo', icon: '🧱', name: 'Mô' }, { id: 'cq', icon: '🫀', name: 'Cơ quan' }, { id: 'he', icon: '🔗', name: 'Hệ cơ quan' }],
          items: [
            { icon: '💪', name: 'Mô cơ', bin: 'mo' },
            { icon: '🛡️', name: 'Mô biểu bì', bin: 'mo' },
            { icon: '💧', name: 'Mô mạch gỗ', bin: 'mo' },
            { icon: '🫀', name: 'Tim', bin: 'cq' },
            { icon: '🧠', name: 'Não', bin: 'cq' },
            { icon: '🍃', name: 'Lá cây', bin: 'cq' },
            { icon: '🫁', name: 'Hệ hô hấp', bin: 'he' },
            { icon: '🍽️', name: 'Hệ tiêu hoá', bin: 'he' },
            { icon: '🌱', name: 'Hệ rễ', bin: 'he' }
          ],
          outro: 'Ở người còn có hệ tuần hoàn, hệ thần kinh, hệ bài tiết, hệ cơ...'
        }
      ]
    },
    {
      key: 'v2_draw',
      bonus: true,
      name: 'Góc họa sĩ',
      sub: 'Vẽ sơ đồ tổ chức',
      icon: '🎨',
      minutes: 5,
      steps: [
        {
          type: 'draw',
          title: 'Vẽ sơ đồ tổ chức',
          intro: 'Chọn một tranh để vẽ nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'ladder',
              name: '🪜 Bậc thang tổ chức',
              hint: 'Vẽ vào mỗi ô một hình minh hoạ: tế bào, mô, cơ quan, hệ cơ quan, cơ thể.',
              shapes: [
                { b: [20, 520, 180, 170, 'Tế bào'] },
                { b: [205, 420, 180, 170, 'Mô'] },
                { b: [390, 320, 180, 170, 'Cơ quan'] },
                { b: [575, 220, 180, 170, 'Hệ cơ quan'] },
                { b: [760, 120, 180, 170, 'Cơ thể'] }
              ]
            },
            {
              id: 'plant',
              name: '🌱 Hệ rễ và hệ chồi',
              hint: 'Tô hệ chồi (thân, lá, hoa) màu xanh, vàng; tô hệ rễ dưới đất màu nâu.',
              shapes: [
                { l: [40, 400, 920, 400] },
                { l: [480, 400, 480, 150] },
                { e: [400, 260, 70, 30] },
                { e: [560, 220, 70, 30] },
                { c: [480, 120, 40] },
                { p: 'M480 400 L420 520 M480 400 L540 540 M480 400 L480 600 M420 520 L380 600 M540 540 L590 620' },
                { t: [800, 300, 'Hệ chồi', 30] },
                { t: [800, 520, 'Hệ rễ', 30] }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ một hệ cơ quan ở người mà em biết.' }
          ],
          after: { id: 'q23_organ', q: 'Cơ quan được tạo thành từ:', options: ['Các mô cùng thực hiện một hoạt động sống', 'Một tế bào duy nhất', 'Các hệ cơ quan', 'Các cơ thể'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 23',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c23_levels', f: '[[5]] cấp tổ chức từ thấp đến cao?', b: 'Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể' },
            { id: 'c23_tissue', f: 'Mô là gì?', b: 'Nhóm tế bào giống nhau, cùng thực hiện một chức năng' },
            { id: 'c23_organ', f: 'Cơ quan là gì?', b: 'Hai hay nhiều mô cùng thực hiện một hoạt động sống' },
            { id: 'c23_system', f: 'Hệ cơ quan là gì?', b: 'Nhóm cơ quan cùng thực hiện một quá trình sống' },
            { id: 'c23_resp', f: 'Hệ hô hấp gồm những cơ quan nào?', b: 'Mũi, khí quản, phổi' },
            { id: 'c23_plant', f: 'Hai hệ cơ quan chính của thực vật?', b: 'Hệ rễ và hệ chồi' },
            { id: 'c23_human', f: 'Kể tên mô ở người', b: 'Mô cơ, mô liên kết, mô biểu bì' },
            { id: 'c23_xyl', f: 'Mô mạch gỗ và mô mạch rây làm gì?', b: 'Gỗ: dẫn nước, muối khoáng từ rễ lên lá · Rây: dẫn chất hữu cơ từ lá đi' }
          ]
        }
      ]
    }
  ]
};
