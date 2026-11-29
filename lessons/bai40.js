/* BÀI 40. LỰC LÀ GÌ? – SGK KHTN 6 (Kết nối tri thức), trang 144–146
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai40 = {
  id: 'bai40',
  num: 40,
  title: 'Lực là gì?',
  chapter: 'Chương VIII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 144–146',
  goals: ['Lấy được ví dụ để chứng tỏ lực là sự đẩy hoặc sự kéo.', 'Lấy được ví dụ về tác dụng của lực làm: thay đổi tốc độ, thay đổi hướng chuyển động, biến dạng vật.', 'Nêu được và lấy ví dụ về lực tiếp xúc và lực không tiếp xúc.'],
  badge: { id: 'b40', icon: '💪', name: 'Siêu nhân lực', desc: 'Hoàn thành [[5]] chặng chính của Bài 40' },
  stages: [
    {
      key: 'v2_push',
      name: 'Lực là sự đẩy, kéo',
      sub: 'Hình 40.1: mẹ đẩy xe',
      icon: '👐',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Lực và sự đẩy, kéo',
          slides: [
            {
              art: 'forceOpen',
              cap: 'Những lực quanh ta',
              title: '💪 Em đã gặp lực ở đâu?',
              text: 'Chào {name}! Kéo dây cung, đá quả bóng, nam châm hút đinh... đều có **lực**. Vậy lực là gì nhỉ?'
            },
            {
              art: 'pram',
              cap: 'Hình 40.1: Mẹ đẩy xe',
              title: '👉 Mẹ đẩy xe',
              text: 'Người mẹ **đẩy** xe làm xe **bắt đầu chuyển động**, chuyển động **nhanh dần**.',
              ask: { id: 'q40_push', q: 'Khi mẹ đẩy, xe nôi:', options: ['Bắt đầu chạy và nhanh dần', 'Dừng lại ngay', 'Bị bẹp', 'Bay lên trời'], answer: 0 }
            },
            {
              art: 'pram',
              opt: { pull: true },
              cap: 'Hình 40.1: Mẹ kéo nhẹ xe',
              title: '👈 Mẹ kéo nhẹ xe',
              text: 'Mẹ **kéo** nhẹ xe làm xe chuyển động **chậm dần**, rồi **dừng lại**. Sự **đẩy, kéo** đó gọi là **lực**. Khi vật A đẩy hoặc kéo vật B, ta nói **vật A tác dụng lực lên vật B**.',
              ask: { id: 'q40_def', q: 'Lực là gì?', options: ['Sự đẩy hoặc kéo của vật này lên vật khác', 'Tốc độ của vật', 'Màu sắc của vật', 'Khối lượng của vật'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_motion',
      name: 'Lực làm đổi chuyển động',
      sub: 'Hình 40.2: sân bóng',
      icon: '⚽',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Lực và chuyển động của vật',
          slides: [
            { art: 'soccer', opt: { k: 0 }, cap: 'Hình 40.2a', title: '⚽ Bắt đầu chuyển động', text: 'Cầu thủ đá vào bóng đang **đứng yên**: lực làm bóng **bắt đầu chuyển động**.' },
            { art: 'soccer', opt: { k: 1 }, cap: 'Hình 40.2b', title: '🐢 Chậm dần', text: 'Bóng lăn trên sân, **lực cản của cỏ** làm bóng chuyển động **chậm dần**.' },
            {
              art: 'soccer',
              opt: { k: 2 },
              cap: 'Hình 40.2c',
              title: '↩️ Đổi hướng',
              text: 'Bóng đang bay về khung thành thì bị hậu vệ phá sang trái: lực làm bóng **đổi hướng** chuyển động.',
              ask: { id: 'q40_dir', q: 'Hậu vệ phá bóng sang trái, lực đã làm bóng:', options: ['Đổi hướng chuyển động', 'Biến mất', 'Đứng yên mãi', 'To ra'], answer: 0 }
            },
            { art: 'soccer', opt: { k: 3 }, cap: 'Hình 40.2d', title: '✋ Dừng lại', text: 'Bóng bay vào khung thành bị thủ môn **bắt dính**: lực làm bóng **dừng lại**.' },
            {
              art: 'soccer',
              opt: { k: 4 },
              cap: 'Hình 40.2e',
              title: '🚀 Nhanh dần',
              text: 'Bóng đang lăn, cầu thủ chạy theo **đá nối**: lực làm bóng chuyển động **nhanh dần**. Vậy lực làm thay đổi **tốc độ** và **hướng chuyển động** của vật.',
              ask: { id: 'q40_fast', q: 'Cầu thủ đá nối quả bóng đang lăn làm bóng:', options: ['Chuyển động nhanh dần', 'Dừng lại', 'Bị bẹp hẳn', 'Chậm dần'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Lực trên sân bóng (Hình [[40.2]])',
          intro: 'Chạm vào từng tình huống, rồi chọn **lực làm bóng thế nào**.',
          materials: ['Bắt đầu chuyển động', 'Chuyển động chậm dần', 'Đổi hướng chuyển động', 'Dừng lại', 'Chuyển động nhanh dần'],
          items: [
            { name: 'a) Cầu thủ đá vào bóng đang đứng yên', icon: '🦶', answer: 'Bắt đầu chuyển động' },
            { name: 'b) Bóng lăn trên sân, lực cản của cỏ', icon: '🌱', answer: 'Chuyển động chậm dần' },
            { name: 'c) Hậu vệ phá bóng sang trái', icon: '↩️', answer: 'Đổi hướng chuyển động' },
            { name: 'd) Thủ môn bắt dính bóng', icon: '🧤', answer: 'Dừng lại' },
            { name: 'e) Cầu thủ chạy theo đá nối', icon: '🏃', answer: 'Chuyển động nhanh dần' }
          ],
          outro: 'Giỏi lắm! Đó là [[5]] tác dụng làm thay đổi chuyển động của lực.'
        }
      ]
    },
    {
      key: 'v2_shape',
      name: 'Lực làm biến dạng',
      sub: 'Lò xo, dây cao su',
      icon: '🌀',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Lực và hình dạng của vật',
          slides: [
            {
              art: 'deform',
              cap: 'Hình 40.3: Ví dụ về biến dạng vật',
              title: '🌀 Lực làm vật biến dạng',
              text: 'Nén một lò xo, lò xo **ngắn lại**; kéo dây cao su, dây **dài ra**. Lực còn làm **biến dạng** vật (thay đổi hình dạng).',
              points: ['Bóp quả bóng cao su, quả bóng méo đi.', 'Ngồi lên đệm, đệm lún xuống.'],
              ask: {
                id: 'q40_deform',
                q: 'Ví dụ nào cho thấy lực làm vật **biến dạng**?',
                options: ['Bóp quả bóng cao su làm bóng méo', 'Xe đang chạy thì dừng lại', 'Bóng lăn chậm dần', 'Hậu vệ phá bóng sang trái'],
                answer: 0
              }
            },
            {
              art: 'soccer',
              opt: { k: 0 },
              cap: 'Vừa đổi chuyển động, vừa biến dạng',
              title: '🤔 Vừa đổi chuyển động vừa biến dạng?',
              text: 'Một lực có thể **vừa** làm vật đổi chuyển động **vừa** làm vật biến dạng. Ví dụ: đá quả bóng, bóng **bay đi** và bị **méo** đi một chút lúc chân chạm vào.',
              ask: {
                id: 'q40_both',
                q: 'Khi đá bóng, lực của chân làm quả bóng:',
                options: ['Vừa bay đi, vừa méo một chút', 'Chỉ méo, không bay', 'Không thay đổi gì', 'Chỉ đổi màu'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'forceLab',
          title: 'Phòng thí nghiệm lực',
          intro: 'Thử cả [[5]] nút bấm để thấy lực làm gì nhé!',
          texts: {
            push: 'Đẩy xe: xe **bắt đầu chuyển động** và **nhanh dần**. Đây là **lực đẩy**, một **lực tiếp xúc**.',
            pull: 'Kéo nhẹ: xe **chậm dần** rồi **dừng lại**. Lực làm thay đổi **tốc độ**.',
            squeeze: 'Nén lò xo: lò xo **ngắn lại**. Lực làm vật **biến dạng**.',
            stretch: 'Kéo dãn: lò xo **dài ra**. Đây cũng là sự **biến dạng**.',
            magnet: 'Xe B **chưa chạm** vào xe A mà xe A đã chạy! Lực của nam châm là **lực không tiếp xúc**.'
          },
          outro: 'Lực tác dụng lên vật có thể làm thay đổi **tốc độ**, **hướng chuyển động**, hoặc làm **biến dạng** vật.'
        }
      ]
    },
    {
      key: 'v2_contact',
      name: 'Tiếp xúc và không tiếp xúc',
      sub: 'Lò xo và nam châm',
      icon: '🧲',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Lực tiếp xúc và lực không tiếp xúc',
          slides: [
            {
              art: 'contactForce',
              cap: 'Hình 40.4: Thí nghiệm lực tiếp xúc',
              title: '✋ Lực tiếp xúc',
              text: 'Lò xo lá tròn chỉ đẩy được xe khi xe **đặt sát** lò xo. **Lực tiếp xúc** xuất hiện khi vật gây ra lực **chạm vào** vật chịu lực.',
              points: ['Ví dụ: tay đẩy xe, chân đá bóng, kéo dây cung.'],
              ask: {
                id: 'q40_cf',
                q: 'Vì sao xe đặt xa thì lò xo bung ra không làm xe chạy?',
                options: ['Vì lò xo không chạm vào xe', 'Vì xe quá nhẹ', 'Vì lò xo bị hỏng', 'Vì xe có nam châm'],
                answer: 0
              }
            },
            {
              art: 'contactForce',
              opt: { magnet: true },
              cap: 'Hình 40.5: Thí nghiệm lực không tiếp xúc',
              title: '🧲 Lực không tiếp xúc',
              text: 'Hai xe có gắn nam châm: đưa xe B **lại gần** xe A, chưa chạm mà xe A đã chuyển động. **Lực không tiếp xúc** xuất hiện khi vật gây ra lực **không chạm** vào vật chịu lực.',
              points: ['Ví dụ: nam châm hút đinh sắt, Trái Đất hút quả táo rơi xuống.'],
              ask: {
                id: 'q40_ncf',
                q: 'Lực nào là lực **không tiếp xúc**?',
                options: ['Nam châm hút cây đinh sắt từ xa', 'Tay đẩy cánh cửa', 'Chân đá quả bóng', 'Tay kéo dây cung'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Tiếp xúc hay không tiếp xúc?',
          intro: 'Kéo từng lực vào đúng thùng.',
          bins: [{ id: 'tx', icon: '🤝', name: 'Lực tiếp xúc' }, { id: 'ktx', icon: '🧲', name: 'Lực không tiếp xúc' }],
          items: [
            { icon: '🛒', name: 'Mẹ đẩy xe', bin: 'tx' },
            { icon: '⚽', name: 'Chân đá bóng', bin: 'tx' },
            { icon: '🌀', name: 'Tay nén lò xo', bin: 'tx' },
            { icon: '🪢', name: 'Kéo co', bin: 'tx' },
            { icon: '🧲', name: 'Nam châm hút xe', bin: 'ktx' },
            { icon: '📎', name: 'Nam châm hút kẹp giấy', bin: 'ktx' }
          ],
          outro: 'Thí nghiệm [[2]] trong sách: xe có nam châm làm xe kia chuyển động **dù chưa chạm vào**.'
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
            { id: 'q40_def2', q: 'Sự đẩy, kéo của vật này lên vật khác gọi là:', options: ['Lực', 'Nhiệt độ', 'Thời gian', 'Khối lượng'], answer: 0 },
            { id: 'q40_5', q: 'Hình [[40.2]] nêu bao nhiêu tác dụng làm thay đổi chuyển động?', options: ['[[3]]', '[[4]]', '[[5]]', '[[6]]'], answer: 2 },
            {
              id: 'q40_2types',
              q: 'Lực được phân thành mấy loại (trong bài)?',
              options: ['[[2]]', '[[3]]', '[[4]]', '[[1]]'],
              answer: 0,
              explain: 'Lực tiếp xúc và lực không tiếp xúc.'
            },
            { id: 'q40_grass', q: 'Bóng lăn trên cỏ chậm dần là do:', options: ['Lực cản của cỏ', 'Nam châm', 'Gió thổi', 'Bóng tự dừng'], answer: 0 },
            { id: 'q40_magnet', q: 'Lực của nam châm hút sắt là:', options: ['Lực không tiếp xúc', 'Lực tiếp xúc', 'Không phải lực', 'Lực kéo co'], answer: 0 },
            { id: 'q40_spring', q: 'Nén lò xo làm lò xo:', options: ['Biến dạng (ngắn lại)', 'Dài ra', 'Đổi màu', 'Nóng lên'], answer: 0 },
            { id: 'q40_keeper', q: 'Thủ môn bắt dính bóng: lực làm bóng:', options: ['Dừng lại', 'Nhanh dần', 'Đổi màu', 'Bắt đầu chuyển động'], answer: 0 },
            { id: 'q40_mom', q: 'Mẹ kéo nhẹ xe đang chạy làm xe:', options: ['Chậm dần, dừng lại', 'Nhanh dần', 'Bay lên', 'Biến dạng'], answer: 0 },
            { id: 'q40_contact', q: 'Lực nào là lực **tiếp xúc**?', options: ['Chân đá vào quả bóng', 'Nam châm hút xe từ xa', 'Nam châm hút kẹp giấy', 'Không có'], answer: 0 },
            {
              id: 'q40_both',
              q: 'Đá mạnh vào quả bóng, lực có thể:',
              options: ['Vừa làm bóng bay đi, vừa làm bóng méo', 'Chỉ làm bóng đổi màu', 'Không làm gì', 'Làm bóng nặng hơn'],
              answer: 0
            },
            { id: 'q40_rubber', q: 'Kéo dãn dây cao su là ví dụ về lực làm:', options: ['Biến dạng vật', 'Vật dừng lại', 'Vật nóng lên', 'Vật phát sáng'], answer: 0 }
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
          intro: 'Tìm đúng đôi **việc làm** và **tác dụng của lực**!',
          pairs: [
            ['Đá bóng đang đứng yên', 'Bắt đầu chuyển động'],
            ['Thủ môn bắt bóng', 'Dừng lại'],
            ['Hậu vệ phá bóng', 'Đổi hướng'],
            ['Nén lò xo', 'Biến dạng'],
            ['Nam châm hút', 'Lực không tiếp xúc'],
            ['Mẹ đẩy xe', 'Lực tiếp xúc']
          ]
        }
      ]
    },
    {
      key: 'v2_draw',
      bonus: true,
      name: 'Góc họa sĩ',
      sub: 'Vẽ lực',
      icon: '🎨',
      minutes: 5,
      steps: [
        {
          type: 'draw',
          title: 'Vẽ lực',
          intro: 'Chọn một tranh để vẽ nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'pushpull',
              name: '👉 Đẩy và kéo',
              hint: 'Vẽ người đang **đẩy** vào ô trái và người đang **kéo** vào ô phải. Vẽ mũi tên chỉ hướng của lực!',
              shapes: [{ b: [40, 80, 420, 560, 'Đẩy'] }, { b: [500, 80, 420, 560, 'Kéo'] }, { a: [120, 600, 380, 600] }, { a: [840, 600, 580, 600] }]
            },
            {
              id: 'effects',
              name: '⚽ 3 tác dụng của lực',
              hint: 'Vẽ ví dụ: lực làm thay đổi tốc độ, đổi hướng, và biến dạng vật.',
              shapes: [{ b: [20, 120, 300, 480, 'Tốc độ'] }, { b: [330, 120, 300, 480, 'Hướng'] }, { b: [640, 120, 300, 480, 'Biến dạng'] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ một trò chơi có dùng lực.' }
          ],
          after: { id: 'q40_def', q: 'Lực là gì?', options: ['Sự đẩy hoặc sự kéo của vật này lên vật khác', 'Màu sắc của vật', 'Nhiệt độ của vật', 'Khối lượng của vật'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 40',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c40_def', f: 'Lực là gì?', b: 'Tác dụng đẩy, kéo của vật này lên vật khác' },
            { id: 'c40_ab', f: 'Khi vật A đẩy hoặc kéo vật B, ta nói gì?', b: 'Vật A tác dụng lực lên vật B' },
            { id: 'c40_effects', f: 'Lực có những tác dụng gì?', b: 'Thay đổi tốc độ, thay đổi hướng chuyển động, biến dạng vật' },
            { id: 'c40_5', f: '[[5]] kiểu thay đổi chuyển động trên sân bóng?', b: 'Bắt đầu chuyển động, nhanh dần, chậm dần, dừng lại, đổi hướng' },
            { id: 'c40_contact', f: 'Lực tiếp xúc là gì? Ví dụ?', b: 'Vật gây lực chạm vào vật chịu lực · Mẹ đẩy xe, chân đá bóng' },
            { id: 'c40_noncontact', f: 'Lực không tiếp xúc là gì? Ví dụ?', b: 'Không cần chạm vào · Nam châm hút sắt' },
            { id: 'c40_deform', f: 'Ví dụ lực làm biến dạng vật?', b: 'Nén lò xo, kéo dãn dây cao su' }
          ]
        }
      ]
    }
  ]
};
