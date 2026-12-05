/* BÀI 9. SỰ ĐA DẠNG CỦA CHẤT – SGK KHTN 6 (Kết nối tri thức), trang 28–29
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai09 = {
  id: 'bai09',
  num: 9,
  title: 'Sự đa dạng của chất',
  chapter: 'Chương II',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 28–29',
  goals: ['Nêu được sự đa dạng của chất.', 'Nêu được một số tính chất vật lí và tính chất hoá học của chất.'],
  badge: { id: 'b9', icon: '🧂', name: 'Thám tử chất', desc: 'Hoàn thành [[5]] chặng chính của Bài 9' },
  stages: [
    {
      key: 'v2_around',
      name: 'Chất quanh ta',
      sub: 'Vật thể và chất',
      icon: '🌍',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Chất quanh ta',
          slides: [
            {
              art: 'objectsWorld',
              cap: 'Hình 9.1: Vật thể và chất quanh ta',
              title: '🌍 Vật thể quanh ta',
              text: 'Chào {name}! Thế giới quanh ta có vô số **vật thể**. Có **vật thể tự nhiên** (núi đá vôi, cây xanh) và **vật thể nhân tạo** do con người làm ra (bánh mì, cây cầu, nước ngọt, ô tô).',
              ask: { id: 'q9_nat', q: 'Vật thể nào là **vật thể tự nhiên**?', options: ['Núi đá vôi', 'Cây cầu', 'Bánh mì', 'Ô tô'], answer: 0 }
            },
            {
              art: 'objectsWorld',
              cap: 'Ở đâu có vật thể, ở đó có chất',
              title: '🧂 Vật thể được tạo nên từ chất',
              text: 'Các vật thể được tạo thành từ **một hay nhiều chất**. Giọt nước được tạo từ một chất là **nước**; cây kem được làm từ nhiều chất: nước, đường... Khoa học đã biết **hàng chục triệu chất** khác nhau!',
              ask: { id: 'q9_sub', q: 'Cây kem được tạo nên từ:', options: ['Nhiều chất như nước, đường...', 'Chỉ một chất là sắt', 'Không có chất nào', 'Chỉ có không khí'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Tự nhiên hay nhân tạo?',
          intro: 'Kéo từng vật thể vào đúng thùng.',
          bins: [{ id: 't', icon: '🌳', name: 'Vật thể tự nhiên' }, { id: 'n', icon: '🏭', name: 'Vật thể nhân tạo' }],
          items: [
            { icon: '⛰️', name: 'Núi đá', bin: 't' },
            { icon: '🌊', name: 'Nước biển', bin: 't' },
            { icon: '🍎', name: 'Quả táo trên cây', bin: 't' },
            { icon: '🍞', name: 'Bánh mì', bin: 'n' },
            { icon: '🌉', name: 'Cây cầu', bin: 'n' },
            { icon: '🥤', name: 'Chai nước ngọt', bin: 'n' }
          ],
          outro: '**Vật thể tự nhiên** có sẵn trong tự nhiên; **vật thể nhân tạo** do con người tạo ra.'
        }
      ]
    },
    {
      key: 'v2_props',
      name: 'Tính chất của chất',
      sub: 'Vật lí và hoá học',
      icon: '🔎',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Một số tính chất của chất',
          slides: [
            {
              art: 'physChem',
              cap: 'Hình 9.2: Tính chất vật lí và tính chất hoá học',
              title: '🔎 Tính chất vật lí',
              text: 'Mỗi chất có những **tính chất** nhất định. **Thể** (rắn, lỏng, khí), **màu sắc, mùi, vị, nhiệt độ nóng chảy, nhiệt độ sôi, tính tan, tính dẫn điện, dẫn nhiệt**... là **tính chất vật lí**. Ví dụ: nước là chất lỏng, không màu, không mùi, không vị; nước đá nóng chảy ở **0 °C**.',
              ask: { id: 'q9_phys', q: 'Đâu là **tính chất vật lí** của nước?', options: ['Không màu, không mùi', 'Biến thành chất khác khi đun', 'Cháy được', 'Bị gỉ'], answer: 0 }
            },
            {
              art: 'physChem',
              cap: 'Than cháy tạo ra chất mới',
              title: '🔥 Tính chất hoá học',
              text: 'Sự biến đổi một chất thành **chất mới** thể hiện **tính chất hoá học** của chất đó. Ví dụ: đá vôi khi nung tạo ra **vôi sống**; than đá khi cháy tạo ra **khí carbon dioxide**.',
              ask: {
                id: 'q9_chem',
                q: 'Đâu là **tính chất hoá học**?',
                options: ['Than cháy tạo ra khí carbon dioxide', 'Nước đá tan thành nước', 'Muối tan trong nước', 'Đường có vị ngọt'],
                answer: 0
              }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Thí nghiệm đường và muối',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 6,
      steps: [
        {
          type: 'vlab',
          sim: 'sugarSalt',
          title: 'Phòng thí nghiệm: tính chất của đường và muối ăn',
          intro: 'Quan sát màu sắc, thể của muối và đường. Rồi cho vào nước, khuấy đều, và đun nóng xem sao!',
          tasks: [{ k: 'dissolve', t: 'Hoà tan muối, đường vào nước' }, { k: 'heat', t: 'Đun nóng hai bát' }],
          questions: [
            { id: 'q9_lab1', q: 'Muối ăn và đường đều là chất rắn, màu trắng và:', options: ['Tan được trong nước', 'Không tan trong nước', 'Có màu đen', 'Ở thể khí'], answer: 0 },
            { id: 'q9_lab2', q: 'Khi đun nóng, chất trong bát nào biến đổi thành chất khác?', options: ['Bát đường', 'Bát muối', 'Cả hai đều không', 'Cả hai bát'], answer: 0 },
            {
              id: 'q9_lab3',
              q: 'Đường biến thành than khi đun là tính chất gì?',
              options: ['Tính chất hoá học', 'Tính chất vật lí', 'Không phải tính chất', 'Tính chất sinh học'],
              answer: 0
            }
          ],
          outro: 'Người ta dùng tính chất này để làm **nước hàng (caramen)** kho cá, kho thịt: đun đường đến màu nâu sẫm rồi pha thêm nước.'
        }
      ]
    },
    {
      key: 'v2_sort',
      name: 'Phân loại tính chất',
      sub: 'Vật lí hay hoá học?',
      icon: '🧺',
      minutes: 3,
      steps: [
        {
          type: 'sortBins',
          title: 'Tính chất vật lí hay hoá học?',
          intro: 'Kéo từng hiện tượng vào đúng thùng.',
          bins: [{ id: 'vl', icon: '🧊', name: 'Tính chất vật lí' }, { id: 'hh', icon: '🔥', name: 'Tính chất hoá học' }],
          items: [
            { icon: '🧊', name: 'Nước đá nóng chảy ở 0 °C', bin: 'vl' },
            { icon: '🧂', name: 'Muối tan trong nước', bin: 'vl' },
            { icon: '🍋', name: 'Chanh có vị chua', bin: 'vl' },
            { icon: '⚡', name: 'Đồng dẫn điện tốt', bin: 'vl' },
            { icon: '🍬', name: 'Đường cháy thành than', bin: 'hh' },
            { icon: '🪨', name: 'Nung đá vôi tạo vôi sống', bin: 'hh' },
            { icon: '🔩', name: 'Sắt để lâu bị gỉ', bin: 'hh' },
            { icon: '🪵', name: 'Gỗ cháy thành tro', bin: 'hh' }
          ],
          outro: 'Có **chất mới** tạo thành là tính chất **hoá học**; không có chất mới là tính chất **vật lí**.'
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
            { id: 'q9_c1', q: 'Vật thể được tạo nên từ:', options: ['Một hay nhiều chất', 'Không có chất', 'Chỉ ánh sáng', 'Chỉ âm thanh'], answer: 0 },
            { id: 'q9_c2', q: 'Vật thể nào là vật thể nhân tạo?', options: ['Cây cầu', 'Núi đá vôi', 'Dòng sông', 'Mặt Trời'], answer: 0 },
            { id: 'q9_c3', q: 'Khoa học đã biết khoảng bao nhiêu chất?', options: ['Hàng chục triệu chất', 'Khoảng 10 chất', 'Khoảng 100 chất', 'Chỉ 1 chất'], answer: 0 },
            { id: 'q9_c4', q: 'Thể, màu, mùi, vị, nhiệt độ sôi... là:', options: ['Tính chất vật lí', 'Tính chất hoá học', 'Vật thể nhân tạo', 'Vật sống'], answer: 0 },
            { id: 'q9_c5', q: 'Sự biến đổi chất này thành chất khác thể hiện:', options: ['Tính chất hoá học', 'Tính chất vật lí', 'Thể của chất', 'Màu của chất'], answer: 0 },
            { id: 'q9_c6', q: 'Nước đá nóng chảy ở:', options: ['0 °C', '100 °C', '37 °C', '10 °C'], answer: 0 },
            { id: 'q9_c7', q: 'Khi đun nóng, muối ăn:', options: ['Nổ lách tách nhưng vẫn là muối', 'Biến thành than đen', 'Bốc cháy', 'Biến thành đường'], answer: 0 },
            { id: 'q9_c8', q: 'Khi đun nóng, đường:', options: ['Chuyển nâu đen, bốc khói, tạo chất mới', 'Không thay đổi', 'Thành muối', 'Bay hơi hết'], answer: 0 },
            {
              id: 'q9_c9',
              q: 'Nung đá vôi tạo ra vôi sống thể hiện:',
              options: ['Tính chất hoá học của đá vôi', 'Tính chất vật lí của đá vôi', 'Đá vôi tan trong nước', 'Màu của đá vôi'],
              answer: 0
            },
            { id: 'q9_c10', q: 'Ở đâu có vật thể thì ở đó:', options: ['Có chất', 'Không có chất', 'Có vật sống', 'Có điện'], answer: 0 },
            { id: 'q9_c11', q: 'Đường và muối ăn đều:', options: ['Là chất rắn, màu trắng, tan trong nước', 'Là chất lỏng', 'Có màu đen', 'Không tan trong nước'], answer: 0 },
            {
              id: 'q9_c12',
              q: 'Sắt để lâu ngoài trời bị gỉ là hiện tượng:',
              options: ['Tạo ra chất mới (hoá học)', 'Chỉ đổi thể (vật lí)', 'Sắt tan trong nước', 'Sắt nóng chảy'],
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
            ['Núi đá vôi', 'Vật thể tự nhiên'],
            ['Cây cầu', 'Vật thể nhân tạo'],
            ['Muối tan trong nước', 'Tính chất vật lí'],
            ['Đường cháy thành than', 'Tính chất hoá học'],
            ['Nước đá', 'Nóng chảy ở 0 °C'],
            ['Nước hàng', 'Đun đường đến nâu sẫm']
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
          title: 'Vẽ vật thể quanh em',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'obj',
              name: '🏞️ Tự nhiên và nhân tạo',
              hint: 'Bên trái vẽ vật thể tự nhiên, bên phải vẽ vật thể nhân tạo.',
              shapes: [{ b: [40, 80, 420, 560, 'Tự nhiên'] }, { b: [500, 80, 420, 560, 'Nhân tạo'] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q9_c1_draw', q: 'Vật thể được tạo nên từ:', options: ['Một hay nhiều chất', 'Không có chất', 'Chỉ ánh sáng', 'Chỉ âm thanh'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 9',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c9_0', f: 'Vật thể được tạo nên từ đâu?', b: 'Từ một hay nhiều chất. Ở đâu có vật thể, ở đó có chất' },
            { id: 'c9_1', f: 'Tính chất vật lí gồm những gì?', b: 'Thể, màu sắc, mùi, vị, nhiệt độ nóng chảy, nhiệt độ sôi, tính tan, tính dẫn điện, dẫn nhiệt...' },
            { id: 'c9_2', f: 'Tính chất hoá học là gì?', b: 'Sự biến đổi của chất tạo ra chất mới' },
            { id: 'c9_3', f: 'Đun đường và muối thấy gì?', b: 'Muối nổ lách tách vẫn là muối; đường hoá nâu đen, bốc khói, thành chất mới' }
          ]
        }
      ]
    }
  ]
};
