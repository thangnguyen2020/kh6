/* BÀI 45. LỰC CẢN CỦA NƯỚC – SGK KHTN 6 (Kết nối tri thức), trang 160–161
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai45 = {
  id: 'bai45',
  num: 45,
  title: 'Lực cản của nước',
  chapter: 'Chương VIII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 160–161',
  goals: ['Thực hiện được thí nghiệm chứng tỏ vật chịu tác dụng của lực cản khi chuyển động trong nước.', 'Dùng khái niệm lực cản giải thích một số hiện tượng trong đời sống.'],
  badge: { id: 'b45', icon: '🌊', name: 'Thuyền trưởng tàu ngầm', desc: 'Hoàn thành [[5]] chặng chính của Bài 45' },
  stages: [
    {
      key: 'v2_why',
      name: 'Vì sao tàu ngầm chậm?',
      sub: 'Máy bay và tàu ngầm',
      icon: '🚢',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Máy bay và tàu ngầm',
          slides: [
            {
              art: 'subVsPlane',
              cap: 'Máy bay bay trong không khí, tàu ngầm đi trong nước',
              title: '✈️ Ai nhanh hơn?',
              text: 'Chào {name}! **Máy bay** bay trong không khí nhanh hơn **tàu ngầm** đi dưới nước rất nhiều. Vì sao vậy? Một lí do quan trọng: **nước cản** vật chuyển động **mạnh hơn nhiều** so với không khí. Em thử đi bộ dưới bể bơi sẽ thấy **nước cản** từng bước chân!',
              ask: {
                id: 'q45_why',
                q: 'Đi bộ dưới nước khó hơn đi trên cạn vì:',
                options: ['Nước cản chuyển động mạnh hơn không khí', 'Nước làm chân nặng thêm 10 kg', 'Dưới nước không có lực hút', 'Vì nước lạnh'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Cản mạnh hay cản yếu?',
          intro: 'Chạm từng tình huống rồi chọn: lực cản **mạnh** hay **yếu**.',
          materials: ['Cản mạnh', 'Cản yếu'],
          items: [
            { name: 'Vẫy tay thật nhanh trong nước', icon: '🌊', answer: 'Cản mạnh' },
            { name: 'Vẫy tay thật nhanh trong không khí', icon: '💨', answer: 'Cản yếu' },
            { name: 'Chạy khi nước ngập đến ngực', icon: '🏊', answer: 'Cản mạnh' },
            { name: 'Chạy trên sân trường', icon: '🏃', answer: 'Cản yếu' },
            { name: 'Đẩy bè gỗ vuông trên sông', icon: '🟫', answer: 'Cản mạnh' },
            { name: 'Đẩy thuyền mũi nhọn, thon', icon: '🛶', answer: 'Cản yếu' }
          ],
          outro: 'Nước cản **mạnh hơn** không khí. Vật **thon nhọn** bị cản **yếu hơn**.'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Thí nghiệm lực cản',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 8,
      steps: [
        {
          type: 'slides',
          title: 'Bố trí thí nghiệm',
          slides: [
            {
              art: 'dragSetup',
              cap: 'Hình 45.1: Thí nghiệm lực cản của nước',
              title: '🧪 Dụng cụ',
              text: 'Dụng cụ: **hộp nhựa trong suốt**, **xe lăn** chạy trên **đường ray**, **tấm cản** gắn trên xe, **ròng rọc**, **dây mảnh**, **lực kế 5 N**, phễu rót nước và van xả. **Bước 1:** hộp không có nước, kéo từ từ lực kế cho xe chạy đều, đọc số chỉ. **Bước 2:** rót nước vào hộp, làm lại và so sánh.',
              ask: {
                id: 'q45_tool',
                q: 'Trong thí nghiệm, lực kế dùng để:',
                options: ['Đo lực kéo xe lăn chuyển động', 'Đo khối lượng nước', 'Đo nhiệt độ nước', 'Đo chiều dài hộp'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'waterDrag',
          title: 'Phòng thí nghiệm: kéo xe qua nước',
          intro: 'Kéo xe lăn khi hộp **không có nước**, rồi khi **có nước**, rồi đổi **tấm cản lớn**. Cuối cùng, cho **ba vật** khác hình dạng đua dưới nước!',
          tasks: [
            { k: 'dry', t: 'Kéo xe khi hộp **không có nước**' },
            { k: 'water', t: 'Kéo xe khi hộp **có nước** (tấm cản nhỏ)' },
            { k: 'big', t: 'Kéo xe với **tấm cản lớn** trong nước' },
            { k: 'shape', t: 'Thả **ba vật** đua dưới nước' }
          ],
          questions: [
            { id: 'q45_lab1', q: 'Có nước trong hộp, số chỉ lực kế:', options: ['Lớn hơn khi không có nước', 'Nhỏ hơn', 'Bằng nhau', 'Bằng 0'], answer: 0 },
            { id: 'q45_lab2', q: 'Tấm cản càng lớn thì lực cản của nước:', options: ['Càng mạnh', 'Càng yếu', 'Không đổi', 'Biến mất'], answer: 0 }
          ],
          outro: 'Vật chuyển động trong nước chịu **lực cản**. **Diện tích mặt cản càng lớn**, lực cản **càng mạnh**.'
        }
      ]
    },
    {
      key: 'v2_shape',
      name: 'Hình khí động học',
      sub: 'Thon gọn thì nhanh',
      icon: '🐟',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Hình dạng và lực cản',
          slides: [
            {
              art: 'streamline',
              cap: 'Hình 45.2–45.3: Lực cản của không khí và hình dạng động vật',
              title: '🐟 Thon như con cá',
              text: 'Không chỉ nước mà **không khí cũng cản** vật chuyển động, mặt cản càng lớn thì cản càng mạnh. Vận động viên đua xe đạp đội **mũ hình khí động học** và **cúi gập người** để tăng tốc. Các động vật dưới nước (cá, cá heo) có **hình thon**, gần với hình khí động học vì **lực cản của nước rất lớn**. Động vật trên cạn không cần thế vì lực cản của không khí nhỏ.',
              ask: {
                id: 'q45_bike',
                q: 'Vận động viên đua xe đạp cúi gập người xuống để:',
                options: ['Giảm diện tích mặt cản, giảm lực cản không khí', 'Nhìn đường rõ hơn', 'Nặng hơn', 'Nghỉ ngơi'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Lực cản lớn hay nhỏ?',
          intro: 'Kéo mỗi vật vào nhóm phù hợp khi chuyển động trong nước hoặc không khí.',
          bins: [{ id: 's', icon: '🐟', name: 'Cản nhỏ (thon gọn)' }, { id: 'b', icon: '🪂', name: 'Cản lớn (mặt cản rộng)' }],
          items: [
            { icon: '🐬', name: 'Cá heo bơi', bin: 's' },
            { icon: '🚀', name: 'Tên lửa nhọn đầu', bin: 's' },
            { icon: '🏊', name: 'Người bơi duỗi thẳng tay', bin: 's' },
            { icon: '🪂', name: 'Chiếc dù đang bung', bin: 'b' },
            { icon: '☂️', name: 'Ô mở khi chạy ngược gió', bin: 'b' },
            { icon: '🛶', name: 'Mái chèo đặt ngang để khua nước', bin: 'b' }
          ],
          outro: 'Muốn **đi nhanh**: làm vật **thon gọn**. Muốn **cản nhiều** (dù, mái chèo): làm **mặt cản rộng**.'
        }
      ]
    },
    {
      key: 'v2_life',
      name: 'Lực cản quanh ta',
      sub: 'Có lợi và có hại',
      icon: '🏊',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Lực cản trong đời sống',
          slides: [
            {
              art: 'subVsPlane',
              cap: 'Tàu thuyền được thiết kế thon dài',
              title: '🚤 Lợi dụng và giảm lực cản',
              text: '**Giảm lực cản:** tàu thuyền, tàu ngầm có **mũi nhọn, thân thon dài**; vận động viên bơi mặc **đồ bơi bó sát**, đội **mũ bơi**. **Lợi dụng lực cản:** **mái chèo** bản rộng đẩy nước để thuyền tiến lên; **dù** bung rộng giúp người nhảy dù rơi chậm, tiếp đất an toàn.',
              ask: { id: 'q45_oar', q: 'Mái chèo có bản rộng để:', options: ['Tăng lực cản của nước, đẩy thuyền đi', 'Cho đẹp', 'Cho nhẹ', 'Giảm lực cản'], answer: 0 }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Giải thích hiện tượng',
          questions: [
            { id: 'q45_k1', q: 'Vận động viên bơi lội đội mũ bơi, mặc đồ bó sát để:', options: ['Giảm lực cản của nước', 'Tăng lực cản', 'Nổi lên', 'Giữ ấm'], answer: 0 },
            { id: 'q45_k2', q: 'Nhảy dù rơi chậm được là nhờ:', options: ['Lực cản của không khí lên dù', 'Lực hấp dẫn tăng', 'Lực đàn hồi', 'Lực ma sát nghỉ'], answer: 0 },
            { id: 'q45_k3', q: 'Cá có thân thon, dẹt hai bên giúp:', options: ['Giảm lực cản khi bơi', 'Tăng lực cản', 'Nặng hơn', 'Nhìn xa hơn'], answer: 0 }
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
            { id: 'q45_c1', q: 'Vật chuyển động trong nước chịu tác dụng của:', options: ['Lực cản của nước', 'Lực đàn hồi của lò xo', 'Lực từ', 'Không có lực nào'], answer: 0 },
            {
              id: 'q45_c2',
              q: 'Tàu ngầm chậm hơn máy bay chủ yếu vì:',
              options: ['Lực cản của nước lớn hơn của không khí', 'Tàu ngầm nhỏ hơn', 'Nước không có lực hút', 'Tàu ngầm không có máy'],
              answer: 0
            },
            { id: 'q45_c3', q: 'Lực cản của nước càng mạnh khi:', options: ['Diện tích mặt cản càng lớn', 'Diện tích mặt cản càng nhỏ', 'Nước càng ít', 'Vật càng thon'], answer: 0 },
            { id: 'q45_c4', q: 'Trong thí nghiệm, khi rót nước vào hộp, số chỉ lực kế:', options: ['Tăng lên', 'Giảm đi', 'Không đổi', 'Về 0'], answer: 0 },
            {
              id: 'q45_c5',
              q: 'Không khí có tác dụng lực cản lên vật chuyển động không?',
              options: ['Có, nhưng nhỏ hơn nước', 'Không bao giờ', 'Có, lớn hơn nước', 'Chỉ khi có mưa'],
              answer: 0
            },
            { id: 'q45_c6', q: 'Vật nào chịu lực cản của nước nhỏ nhất?', options: ['Con cá thon dài', 'Tấm ván đặt ngang', 'Hộp vuông to', 'Chiếc ô mở'], answer: 0 },
            { id: 'q45_c7', q: 'Mũ của vận động viên đua xe đạp có hình:', options: ['Khí động học', 'Vuông', 'Tròn to', 'Hình sao'], answer: 0 },
            { id: 'q45_c8', q: 'Ví dụ lợi dụng lực cản của nước:', options: ['Dùng mái chèo đẩy thuyền', 'Mặc đồ bơi bó sát', 'Làm mũi tàu nhọn', 'Cúi người khi bơi'], answer: 0 },
            { id: 'q45_c9', q: 'Ví dụ giảm lực cản của nước:', options: ['Làm mũi tàu nhọn, thân thon', 'Dùng mái chèo bản rộng', 'Mở ô dưới nước', 'Mặc áo phao to'], answer: 0 },
            { id: 'q45_c10', q: 'Lực cản của nước có chiều:', options: ['Ngược chiều chuyển động của vật', 'Cùng chiều chuyển động', 'Luôn hướng xuống', 'Luôn hướng lên'], answer: 0 },
            {
              id: 'q45_c11',
              q: 'Động vật trên cạn không cần hình khí động học vì:',
              options: ['Lực cản của không khí không lớn', 'Không khí không có lực cản', 'Chúng không di chuyển', 'Chúng quá nặng'],
              answer: 0
            },
            { id: 'q45_c12', q: 'Để đo lực kéo xe lăn trong thí nghiệm dùng:', options: ['Lực kế lò xo', 'Cân', 'Thước', 'Nhiệt kế'], answer: 0 }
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
            ['Lực cản của nước', 'Cản vật trong nước'],
            ['Mặt cản lớn', 'Cản mạnh'],
            ['Hình thon', 'Cản nhỏ'],
            ['Mái chèo', 'Lợi dụng lực cản'],
            ['Dù', 'Rơi chậm'],
            ['Mũ bơi', 'Giảm lực cản']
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
          title: 'Vẽ lực cản',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'fish',
              name: '🐟 Cá thon bơi',
              hint: 'Vẽ con cá thân thon đang bơi, mũi tên xanh chỉ hướng bơi, mũi tên đỏ ngược lại là lực cản của nước.',
              shapes: [{ e: [480, 300, 180, 70] }, { p: 'M660 300 L760 230 L760 370 Z' }, { c: [380, 285, 12] }, { a: [300, 450, 150, 450] }]
            },
            {
              id: 'boat',
              name: '🛶 Thuyền và mái chèo',
              hint: 'Vẽ chiếc thuyền mũi nhọn, bạn nhỏ cầm mái chèo bản rộng khua nước.',
              shapes: [{ p: 'M200 350 L800 350 L700 430 L300 430 Z' }, { c: [500, 260, 40] }, { l: [500, 300, 650, 480] }, { e: [660, 490, 40, 18] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q45_c1_draw', q: 'Vật chuyển động trong nước chịu tác dụng của:', options: ['Lực cản của nước', 'Lực đàn hồi của lò xo', 'Lực từ', 'Không có lực nào'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 45',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c45_0', f: 'Lực cản của nước là gì?', b: 'Lực nước tác dụng cản trở vật chuyển động trong nước' },
            { id: 'c45_1', f: 'Thí nghiệm chứng tỏ thế nào?', b: 'Có nước trong hộp, lực kế chỉ số lớn hơn khi không có nước' },
            { id: 'c45_2', f: 'Lực cản phụ thuộc yếu tố nào?', b: 'Diện tích mặt cản càng lớn thì lực cản càng mạnh' },
            { id: 'c45_3', f: 'Hình khí động học có lợi gì?', b: 'Giảm lực cản, giúp chuyển động nhanh hơn' }
          ]
        }
      ]
    }
  ]
};
