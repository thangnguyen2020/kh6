/* BÀI 24. THỰC HÀNH: QUAN SÁT VÀ MÔ TẢ CƠ THỂ ĐƠN BÀO, CƠ THỂ ĐA BÀO – SGK KHTN 6 (Kết nối tri thức), trang 83–85
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai24 = {
  id: 'bai24',
  num: 24,
  title: 'Thực hành: Quan sát và mô tả cơ thể đơn bào, cơ thể đa bào',
  chapter: 'Chương VI',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 83–85',
  goals: ['Quan sát và vẽ được hình cơ thể đơn bào.', 'Quan sát mô hình và mô tả được cấu tạo cơ thể người.', 'Quan sát và mô tả được các cơ quan cấu tạo thực vật.'],
  badge: { id: 'b24', icon: '💧', name: 'Thợ săn vi sinh', desc: 'Hoàn thành [[5]] chặng chính của Bài 24' },
  stages: [
    {
      key: 'v2_ready',
      name: 'Chuẩn bị',
      sub: 'Dụng cụ và mẫu vật',
      icon: '🧰',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Chuẩn bị',
          slides: [
            {
              art: 'labTools21',
              cap: 'Hình 24.1: Dụng cụ thực hành',
              title: '🧰 Dụng cụ và mẫu vật',
              text: 'Chào {name}! Cần: **kính hiển vi** (vật kính 10x, 40x), lam kính, lamen, ống nhỏ giọt, giấy thấm, cốc, thìa. Mẫu vật: **nước ao, hồ**; mô hình, tranh **cơ thể người**; một số **cây** như lúa, hành, rau ngót, bưởi.',
              ask: { id: 'q24_water', q: 'Mẫu vật để tìm sinh vật đơn bào là:', options: ['Nước ao, hồ', 'Nước cất', 'Nước muối', 'Nước đá'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_pond',
      name: 'Giọt nước ao',
      sub: 'Phòng thí nghiệm ảo',
      icon: '💧',
      minutes: 7,
      steps: [
        {
          type: 'slides',
          title: 'Sinh vật đơn bào trong nước ao',
          slides: [
            {
              art: 'pondOrganisms',
              cap: 'Hình 24.2: Một số cơ thể đơn bào phổ biến ở nước ao, hồ',
              title: '💧 Một giọt nước, cả thế giới!',
              text: 'Trong một giọt nước ao có rất nhiều **cơ thể đơn bào** (chỉ gồm **một tế bào**): **trùng giày**, **trùng roi xanh**, **trùng biến hình**, **trùng loa kèn**, **trùng bánh xe**, **xoắn khuẩn**... Chúng quá nhỏ, phải dùng **kính hiển vi**.',
              ask: { id: 'q24_uni', q: 'Cơ thể đơn bào được cấu tạo từ:', options: ['Một tế bào', 'Hàng tỉ tế bào', 'Hai cơ quan', 'Không có tế bào'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'pondDrop',
          title: 'Phòng thí nghiệm: soi giọt nước ao',
          intro: 'Làm tiêu bản giọt nước ao **đúng thứ tự**, soi kính hiển vi, rồi **tìm và chạm** vào từng sinh vật Bông gọi tên!',
          tasks: [{ k: 'prep', t: 'Làm tiêu bản và **soi** giọt nước ao' }, { k: 'find', t: '**Tìm đúng** 4 sinh vật đơn bào' }],
          questions: [
            { id: 'q24_lab1', q: 'Sinh vật đơn bào nào **quang hợp** được?', options: ['Trùng roi xanh', 'Trùng giày', 'Trùng biến hình', 'Trùng bánh xe'], answer: 0 },
            { id: 'q24_lab2', q: 'Dấu hiệu nhận biết trùng roi xanh quang hợp được là:', options: ['Có lục lạp màu xanh', 'Có lông bơi', 'Đổi hình dạng', 'Có cuống dài'], answer: 0 }
          ],
          outro: 'Khi vẽ, nhớ ghi tên sinh vật, **hình dạng** và **cách di chuyển** của nó (bơi bằng lông, bằng roi, hay chân giả).'
        }
      ]
    },
    {
      key: 'v2_human',
      name: 'Cơ thể người',
      sub: 'Các hệ cơ quan',
      icon: '🧍',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Một số hệ cơ quan ở cơ thể người',
          slides: [
            {
              art: 'humanSystems',
              cap: 'Hình 24.3: Một số hệ cơ quan ở cơ thể người',
              title: '🧍 Cơ thể đa bào: người',
              text: '**Hệ tiêu hoá**: miệng, thực quản, dạ dày, ruột, gan, tuỵ, hậu môn; biến đổi thức ăn thành chất dinh dưỡng. **Hệ tuần hoàn**: tim, mạch máu, máu; vận chuyển oxygen, chất dinh dưỡng. **Hệ thần kinh**: não, tuỷ sống, dây thần kinh; truyền thông tin trong cơ thể.',
              ask: { id: 'q24_heart', q: 'Tim thuộc hệ cơ quan nào?', options: ['Hệ tuần hoàn', 'Hệ tiêu hoá', 'Hệ thần kinh', 'Hệ hô hấp'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Cơ quan này thuộc hệ nào?',
          intro: 'Kéo từng cơ quan vào đúng hệ cơ quan.',
          bins: [{ id: 'th', icon: '🍽️', name: 'Hệ tiêu hoá' }, { id: 'tu', icon: '❤️', name: 'Hệ tuần hoàn' }, { id: 'tk', icon: '🧠', name: 'Hệ thần kinh' }],
          items: [
            { icon: '👄', name: 'Miệng', bin: 'th' },
            { icon: '🫃', name: 'Dạ dày', bin: 'th' },
            { icon: '🌀', name: 'Ruột', bin: 'th' },
            { icon: '🟤', name: 'Gan', bin: 'th' },
            { icon: '❤️', name: 'Tim', bin: 'tu' },
            { icon: '🩸', name: 'Mạch máu', bin: 'tu' },
            { icon: '🧠', name: 'Não', bin: 'tk' },
            { icon: '🦴', name: 'Tuỷ sống', bin: 'tk' },
            { icon: '⚡', name: 'Dây thần kinh', bin: 'tk' }
          ],
          outro: 'Các hệ cơ quan **phối hợp** với nhau giúp cơ thể sống khoẻ mạnh.'
        }
      ]
    },
    {
      key: 'v2_plant',
      name: 'Cơ quan thực vật',
      sub: 'Rễ, thân, lá, hoa, quả',
      icon: '🌿',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Quan sát các cơ quan của cây',
          slides: [
            {
              art: 'plantSystems',
              cap: 'Hệ chồi và hệ rễ của cây',
              title: '🌿 Cơ thể đa bào: cây',
              text: 'Quan sát cây lúa, cây hành, rau ngót, cây bưởi: cây có **hệ rễ** (rễ) và **hệ chồi** (thân, lá, hoa, quả). Mỗi loài có hình dạng cơ quan khác nhau: rễ lúa là **rễ chùm**, rễ bưởi là **rễ cọc**.',
              ask: { id: 'q24_root', q: 'Rễ cây lúa là loại rễ:', options: ['Rễ chùm', 'Rễ cọc', 'Không có rễ', 'Rễ khí sinh'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Gọi tên cơ quan của cây',
          intro: 'Chạm vào từng bộ phận rồi chọn **cơ quan** đúng.',
          materials: ['Rễ', 'Thân', 'Lá', 'Hoa', 'Quả'],
          items: [
            { name: 'Hút nước và muối khoáng', icon: '🥕', answer: 'Rễ' },
            { name: 'Nâng đỡ, vận chuyển nước lên lá', icon: '🪵', answer: 'Thân' },
            { name: 'Quang hợp, có màu xanh', icon: '🍃', answer: 'Lá' },
            { name: 'Có cánh hoa sặc sỡ, tạo hạt', icon: '🌸', answer: 'Hoa' },
            { name: 'Múi bưởi chứa hạt', icon: '🍊', answer: 'Quả' }
          ],
          outro: 'Cây là **cơ thể đa bào**: nhiều tế bào → mô → cơ quan → hệ cơ quan → cơ thể.'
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
            { id: 'q24_c1', q: 'Cơ thể đơn bào gồm:', options: ['Một tế bào', 'Nhiều tế bào', 'Nhiều cơ quan', 'Hệ rễ và hệ chồi'], answer: 0 },
            { id: 'q24_c2', q: 'Sinh vật nào là đơn bào?', options: ['Trùng giày', 'Cây bưởi', 'Con người', 'Con mèo'], answer: 0 },
            { id: 'q24_c3', q: 'Để quan sát sinh vật trong nước ao, bước đầu tiên là:', options: ['Khuấy đều nước ao', 'Soi kính ngay', 'Đun sôi nước', 'Lọc nước'], answer: 0 },
            { id: 'q24_c4', q: 'Nhỏ giọt nước ao lên lam kính rồi:', options: ['Đậy lamen', 'Đổ thêm muối', 'Lau khô ngay', 'Thổi mạnh'], answer: 0 },
            { id: 'q24_c5', q: 'Trùng roi xanh di chuyển nhờ:', options: ['Roi', 'Chân', 'Cánh', 'Bánh xe'], answer: 0 },
            { id: 'q24_c6', q: 'Trùng giày di chuyển nhờ:', options: ['Lông bơi', 'Roi dài', 'Chân giả', 'Vây'], answer: 0 },
            { id: 'q24_c7', q: 'Sinh vật đơn bào có lục lạp, quang hợp được là:', options: ['Trùng roi xanh', 'Trùng giày', 'Trùng biến hình', 'Xoắn khuẩn'], answer: 0 },
            { id: 'q24_c8', q: 'Hệ tiêu hoá gồm:', options: ['Miệng, thực quản, dạ dày, ruột, gan, tuỵ...', 'Tim, mạch máu', 'Não, tuỷ sống', 'Phổi, khí quản'], answer: 0 },
            { id: 'q24_c9', q: 'Hệ tuần hoàn có chức năng:', options: ['Vận chuyển oxygen và chất dinh dưỡng', 'Tiêu hoá thức ăn', 'Suy nghĩ', 'Quang hợp'], answer: 0 },
            { id: 'q24_c10', q: 'Não và tuỷ sống thuộc:', options: ['Hệ thần kinh', 'Hệ tiêu hoá', 'Hệ tuần hoàn', 'Hệ rễ'], answer: 0 },
            { id: 'q24_c11', q: 'Hệ chồi của cây gồm:', options: ['Thân, lá, hoa, quả', 'Chỉ có rễ', 'Chỉ có lá', 'Rễ và đất'], answer: 0 },
            { id: 'q24_c12', q: 'Cơ quan hút nước của cây là:', options: ['Rễ', 'Lá', 'Hoa', 'Quả'], answer: 0 }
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
            ['Trùng giày', 'Lông bơi'],
            ['Trùng roi xanh', 'Có lục lạp'],
            ['Trùng biến hình', 'Đổi hình dạng'],
            ['Tim', 'Hệ tuần hoàn'],
            ['Não', 'Hệ thần kinh'],
            ['Dạ dày', 'Hệ tiêu hoá']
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
          title: 'Vẽ sinh vật đơn bào',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'para',
              name: '🦠 Trùng giày',
              hint: 'Vẽ trùng giày hình chiếc giày, tô xanh nhạt, vẽ lông bơi xung quanh.',
              shapes: [{ e: [480, 360, 330, 150] }, { e: [460, 360, 50, 34] }]
            },
            {
              id: 'eug',
              name: '🌿 Trùng roi xanh',
              hint: 'Tô trùng roi xanh màu xanh lá, chấm đỏ là điểm mắt, vẽ thêm chiếc roi.',
              shapes: [{ e: [420, 360, 260, 110] }, { c: [620, 350, 14] }, { l: [680, 360, 900, 300] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q24_c1_draw', q: 'Cơ thể đơn bào gồm:', options: ['Một tế bào', 'Nhiều tế bào', 'Nhiều cơ quan', 'Hệ rễ và hệ chồi'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 24',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c24_0', f: 'Các bước làm tiêu bản nước ao?', b: 'Khuấy đều nước ao; nhỏ một giọt lên lam kính, đậy lamen; thấm nước thừa; soi kính hiển vi 10x, 40x' },
            { id: 'c24_1', f: 'Kể tên một số sinh vật đơn bào trong nước ao?', b: 'Trùng giày, trùng roi xanh, trùng biến hình, trùng loa kèn, trùng bánh xe, xoắn khuẩn' },
            { id: 'c24_2', f: 'Ba hệ cơ quan ở người trong bài?', b: 'Hệ tiêu hoá, hệ tuần hoàn, hệ thần kinh' },
            { id: 'c24_3', f: 'Cơ quan của cây?', b: 'Hệ rễ (rễ) và hệ chồi (thân, lá, hoa, quả)' }
          ]
        }
      ]
    }
  ]
};
