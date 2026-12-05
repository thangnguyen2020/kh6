/* BÀI 43. TRỌNG LƯỢNG, LỰC HẤP DẪN – SGK KHTN 6 (Kết nối tri thức), trang 154–156
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai43 = {
  id: 'bai43',
  num: 43,
  title: 'Trọng lượng, lực hấp dẫn',
  chapter: 'Chương VIII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 154–156',
  goals: ['Nêu được các khái niệm: khối lượng, lực hấp dẫn, trọng lượng của vật.', 'Phân biệt trọng lượng và khối lượng.'],
  badge: { id: 'b43', icon: '🍎', name: 'Nhà vật lí Niu-tơn nhí', desc: 'Hoàn thành [[5]] chặng chính của Bài 43' },
  stages: [
    {
      key: 'v2_pull',
      name: 'Lực hút Trái Đất',
      sub: 'Vì sao quả táo rơi?',
      icon: '🍎',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Quả táo của Niu-tơn',
          slides: [
            {
              art: 'appleNewton',
              cap: 'Niu-tơn và quả táo rơi (năm 1666)',
              title: '🍎 Vì sao quả táo rơi?',
              text: 'Chào {name}! Năm 1666, nhà bác học **Niu-tơn** ngồi dưới gốc cây táo thì thấy **một quả táo chín rơi xuống**. Ông tự hỏi: vì sao táo rơi xuống mà không bay lên? Đó là vì **Trái Đất hút** quả táo. Khi ta thả một vật đang cầm trên tay, vật **rơi xuống** do chịu **lực hút của Trái Đất**.',
              ask: { id: 'q43_why', q: 'Thả viên phấn trên tay, viên phấn rơi xuống vì:', options: ['Lực hút của Trái Đất', 'Gió thổi', 'Tay đẩy xuống', 'Viên phấn tự muốn rơi'], answer: 0 }
            },
            {
              art: 'arrowDemo',
              cap: 'Phương và chiều của lực hút Trái Đất',
              title: '⬇️ Lực hút hướng về đâu?',
              text: 'Quan sát đường rơi của các vật, ta biết: lực hút của Trái Đất có **phương thẳng đứng**, **chiều từ trên xuống dưới** (hướng về phía Trái Đất). Thuyền bị nước tràn vào **chìm xuống** cũng là do lực hút của Trái Đất.',
              ask: { id: 'q43_dir', q: 'Lực hút của Trái Đất có:', options: ['Phương thẳng đứng, chiều từ trên xuống', 'Phương nằm ngang', 'Chiều từ dưới lên', 'Không có phương'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Lực nào là lực hút của Trái Đất?',
          intro: 'Kéo mỗi hiện tượng vào đúng nhóm.',
          bins: [{ id: 'y', icon: '🌍', name: 'Do lực hút Trái Đất' }, { id: 'n', icon: '✋', name: 'Lực khác' }],
          items: [
            { icon: '🍂', name: 'Lá cây rụng xuống đất', bin: 'y' },
            { icon: '🌧️', name: 'Mưa rơi', bin: 'y' },
            { icon: '🚣', name: 'Thuyền bị nước tràn vào chìm xuống', bin: 'y' },
            { icon: '🏀', name: 'Bóng ném lên rồi rơi xuống', bin: 'y' },
            { icon: '⛵', name: 'Gió đẩy thuyền buồm', bin: 'n' },
            { icon: '🧲', name: 'Nam châm hút đinh ghim', bin: 'n' },
            { icon: '🛒', name: 'Đẩy xe hàng đi', bin: 'n' },
            { icon: '🌊', name: 'Dòng nước đẩy thuyền trôi', bin: 'n' }
          ],
          outro: 'Mọi vật **rơi xuống** đều do **lực hút của Trái Đất**.'
        }
      ]
    },
    {
      key: 'v2_weight',
      name: 'Trọng lượng',
      sub: 'Độ lớn lực hút',
      icon: '⚖️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Trọng lượng và khối lượng',
          slides: [
            {
              art: 'gravityTable',
              cap: 'Trọng lượng P đo bằng niutơn (N)',
              title: '⚖️ Trọng lượng là gì?',
              text: '**Độ lớn lực hút của Trái Đất** tác dụng lên một vật gọi là **trọng lượng** của vật, kí hiệu **P**, đơn vị là **niutơn (N)**, đo bằng **lực kế**. Còn **khối lượng** là **số đo lượng chất** của vật, đơn vị **kilôgam (kg)**, đo bằng **cân**. Khối lượng càng lớn thì trọng lượng càng lớn.',
              ask: { id: 'q43_unit', q: 'Đơn vị đo trọng lượng là:', options: ['Niutơn (N)', 'Kilôgam (kg)', 'Mét (m)', 'Lít (l)'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Đặc điểm của trọng lượng hay khối lượng?',
          intro: 'Kéo mỗi đặc điểm vào đúng cột (theo SGK).',
          bins: [{ id: 'p', icon: '⬇️', name: 'Trọng lượng' }, { id: 'm', icon: '🧱', name: 'Khối lượng' }],
          items: [
            { icon: '🔤', name: 'Đơn vị niutơn', bin: 'p' },
            { icon: '↕️', name: 'Có phương và chiều', bin: 'p' },
            { icon: '🔩', name: 'Đo bằng lực kế', bin: 'p' },
            { icon: '🔠', name: 'Đơn vị kilôgam', bin: 'm' },
            { icon: '⚖️', name: 'Đo bằng cân', bin: 'm' },
            { icon: '⭕', name: 'Không có phương và chiều', bin: 'm' }
          ],
          outro: 'Trọng lượng là **lực** (có phương, chiều, đo bằng N). Khối lượng là **lượng chất** (đo bằng kg).'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Thí nghiệm hấp dẫn',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'gravityLab',
          title: 'Phòng thí nghiệm: cân đo và du hành vũ trụ',
          intro: 'Dùng **lực kế** đo trọng lượng các quả cân, rồi bay lên **Mặt Trăng, Hoả tinh** xem cùng một vật nặng bao nhiêu nhé!',
          tasks: [
            { k: 'ten', t: 'Đo trọng lượng quả cân **100 g, 200 g, 500 g**' },
            { k: 'planets', t: 'Nhảy trên **Trái Đất, Mặt Trăng, Hoả tinh**' },
            { k: 'down', t: 'Xem **bốn bạn** khắp Trái Đất cùng thả táo' }
          ],
          questions: [
            { id: 'q43_lab1', q: 'Quả cân 500 g có trọng lượng khoảng:', options: ['5 N', '500 N', '50 N', '0,5 N'], answer: 0 },
            {
              id: 'q43_lab2',
              q: 'Cùng vật 1 kg, ở đâu lực hút yếu nhất (theo Bảng 43.1)?',
              options: ['Mặt Trăng (1,7 N)', 'Trái Đất (9,8 N)', 'Hoả tinh (3,6 N)', 'Ở đâu cũng như nhau'],
              answer: 0
            }
          ],
          outro: 'Số đo trọng lượng P (N) **gần bằng 10 lần** số đo khối lượng m (kg): **P ≈ 10 × m**.'
        }
      ]
    },
    {
      key: 'v2_grav',
      name: 'Lực hấp dẫn',
      sub: 'Mọi vật hút nhau',
      icon: '🪐',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Lực hấp dẫn',
          slides: [
            {
              art: 'appleNewton',
              cap: 'Trái Đất hút táo, táo cũng hút Trái Đất',
              title: '🪐 Mọi vật đều hút nhau',
              text: 'Không chỉ Trái Đất hút các vật mà **mọi vật có khối lượng đều hút lẫn nhau**. Lực hút này gọi chung là **lực hấp dẫn**. Trái Đất hút quả táo thì **quả táo cũng hút Trái Đất**, nhưng lực này rất nhỏ so với khối lượng khổng lồ của Trái Đất nên Trái Đất không "rơi" về phía táo.',
              ask: { id: 'q43_apple', q: 'Quả táo có hút Trái Đất không?', options: ['Có, đó là lực hấp dẫn', 'Không bao giờ', 'Chỉ khi táo chín', 'Chỉ vào ban đêm'], answer: 0 }
            },
            {
              art: 'astronaut',
              cap: 'Nhà du hành vũ trụ trên Mặt Trăng',
              title: '🌕 Nhảy cao trên Mặt Trăng',
              text: 'Độ lớn lực hấp dẫn **phụ thuộc khối lượng** các vật. Mặt Trăng nhỏ hơn Trái Đất nên hút vật **yếu hơn khoảng 6 lần** (1 kg: 9,8 N ở Trái Đất, chỉ 1,7 N ở Mặt Trăng). Vì vậy bộ đồ du hành nặng **50 kg** mà các nhà du hành vẫn **đi lại, nhảy nhót dễ dàng** trên Mặt Trăng.',
              ask: {
                id: 'q43_moon',
                q: 'Vì sao nhà du hành đi lại dễ dàng trên Mặt Trăng dù bộ đồ nặng 50 kg?',
                options: ['Mặt Trăng hút vật yếu hơn Trái Đất nhiều', 'Bộ đồ biến mất', 'Khối lượng bộ đồ giảm còn 0', 'Trên Mặt Trăng có gió mạnh'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Tính trọng lượng',
          questions: [
            { id: 'q43_k1', q: 'Bạn An có khối lượng 30 kg. Trọng lượng của An khoảng:', options: ['300 N', '30 N', '3 N', '3000 N'], answer: 0 },
            { id: 'q43_k2', q: 'Túi gạo có trọng lượng 50 N. Khối lượng túi gạo khoảng:', options: ['5 kg', '50 kg', '500 kg', '0,5 kg'], answer: 0 },
            { id: 'q43_k3', q: 'Mang quả cân 1 kg lên Mặt Trăng, khối lượng của nó:', options: ['Vẫn là 1 kg', 'Còn 0 kg', 'Tăng lên 6 kg', 'Còn 1,7 kg'], answer: 0 }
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
            { id: 'q43_c1', q: 'Vật rơi xuống đất là do:', options: ['Lực hút của Trái Đất', 'Lực ma sát', 'Lực đẩy của gió', 'Lực của nam châm'], answer: 0 },
            {
              id: 'q43_c2',
              q: 'Trọng lượng của vật là:',
              options: ['Độ lớn lực hút của Trái Đất tác dụng lên vật', 'Lượng chất của vật', 'Chiều dài của vật', 'Thể tích của vật'],
              answer: 0
            },
            { id: 'q43_c3', q: 'Khối lượng của vật là:', options: ['Số đo lượng chất của vật', 'Lực hút của Trái Đất', 'Độ dãn lò xo', 'Tốc độ rơi'], answer: 0 },
            { id: 'q43_c4', q: 'Kí hiệu của trọng lượng là:', options: ['P', 'm', 'l', 'V'], answer: 0 },
            { id: 'q43_c5', q: 'Dụng cụ đo trọng lượng là:', options: ['Lực kế', 'Cân đồng hồ', 'Thước dây', 'Nhiệt kế'], answer: 0 },
            { id: 'q43_c6', q: 'Lực hấp dẫn là:', options: ['Lực hút giữa các vật có khối lượng', 'Lực đẩy giữa hai nam châm', 'Lực của gió', 'Lực ma sát'], answer: 0 },
            { id: 'q43_c7', q: 'Người phát hiện ra lực hấp dẫn là:', options: ['Niu-tơn', 'Lê Quý Đôn', 'Ê-đi-xơn', 'Hooke'], answer: 0 },
            { id: 'q43_c8', q: 'Vật có khối lượng 2 kg thì trọng lượng khoảng:', options: ['20 N', '2 N', '200 N', '0,2 N'], answer: 0 },
            { id: 'q43_c9', q: 'Lực hút của Trái Đất có chiều:', options: ['Từ trên xuống dưới', 'Từ dưới lên trên', 'Từ trái sang phải', 'Từ phải sang trái'], answer: 0 },
            { id: 'q43_c10', q: 'Cùng 1 kg, trên Hoả tinh lực hấp dẫn khoảng:', options: ['3,6 N', '9,8 N', '1,7 N', '36 N'], answer: 0 },
            { id: 'q43_c11', q: 'Đặc điểm nào là của khối lượng?', options: ['Đo bằng cân, đơn vị kg', 'Có phương và chiều', 'Đo bằng lực kế', 'Đơn vị niutơn'], answer: 0 },
            { id: 'q43_c12', q: 'Khối lượng vật càng lớn thì trọng lượng:', options: ['Càng lớn', 'Càng nhỏ', 'Không đổi', 'Bằng 0'], answer: 0 }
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
            ['P', 'Trọng lượng'],
            ['m', 'Khối lượng'],
            ['Niutơn', 'Đơn vị lực'],
            ['Kilôgam', 'Đơn vị khối lượng'],
            ['Niu-tơn', 'Quả táo rơi'],
            ['Mặt Trăng', '1 kg ↔ 1,7 N']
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
          title: 'Vẽ quả táo rơi',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'apple',
              name: '🍎 Quả táo rơi',
              hint: 'Vẽ cây táo và một quả táo đang rơi, thêm mũi tên đỏ chỉ thẳng xuống đất (lực hút của Trái Đất).',
              shapes: [{ b: [470, 250, 60, 250] }, { c: [500, 200, 140] }, { c: [650, 330, 25] }, { a: [650, 370, 650, 470] }, { l: [200, 500, 800, 500] }]
            },
            {
              id: 'moon',
              name: '🌕 Nhảy trên Mặt Trăng',
              hint: 'Vẽ nhà du hành nhảy thật cao trên Mặt Trăng, Trái Đất xanh ở xa.',
              shapes: [{ e: [500, 520, 400, 60] }, { c: [480, 260, 45] }, { b: [440, 305, 80, 100] }, { c: [800, 120, 50] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q43_c1_draw', q: 'Vật rơi xuống đất là do:', options: ['Lực hút của Trái Đất', 'Lực ma sát', 'Lực đẩy của gió', 'Lực của nam châm'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 43',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c43_0', f: 'Lực hút của Trái Đất có phương, chiều thế nào?', b: 'Phương thẳng đứng, chiều từ trên xuống dưới' },
            { id: 'c43_1', f: 'Trọng lượng là gì?', b: 'Độ lớn lực hút của Trái Đất tác dụng lên vật, kí hiệu P, đơn vị N' },
            { id: 'c43_2', f: 'Khối lượng là gì?', b: 'Số đo lượng chất của vật, đơn vị kg, đo bằng cân' },
            { id: 'c43_3', f: 'Lực hấp dẫn là gì?', b: 'Lực hút giữa các vật có khối lượng' },
            { id: 'c43_4', f: 'Liên hệ P và m?', b: 'P (N) ≈ 10 × m (kg)' }
          ]
        }
      ]
    }
  ]
};
