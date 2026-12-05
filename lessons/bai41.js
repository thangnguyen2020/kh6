/* BÀI 41. BIỂU DIỄN LỰC – SGK KHTN 6 (Kết nối tri thức), trang 147–150
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai41 = {
  id: 'bai41',
  num: 41,
  title: 'Biểu diễn lực',
  chapter: 'Chương VIII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 147–150',
  goals: ['Biểu diễn được một lực bằng một mũi tên có điểm đặt, độ lớn và hướng.', 'Đo được lực bằng lực kế lò xo, đơn vị là niutơn.'],
  badge: { id: 'b41', icon: '➡️', name: 'Cung thủ mũi tên', desc: 'Hoàn thành [[5]] chặng chính của Bài 41' },
  stages: [
    {
      key: 'v2_size',
      name: 'Độ lớn của lực',
      sub: 'Lực mạnh, lực yếu',
      icon: '💪',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Các đặc trưng của lực',
          slides: [
            {
              art: 'forcesEveryday',
              cap: 'Hình 41.1: Một số lực thường gặp',
              title: '💪 Lực mạnh hay yếu?',
              text: 'Chào {name}! Đặt hộp bút lên tay, em **cảm thấy** có lực nhưng **không nhìn thấy** lực. Đặc trưng dễ nhận thấy nhất là **độ mạnh, yếu** của lực, gọi là **độ lớn** của lực. Đẩy ô tô chết máy cần lực **lớn**; ấn nút công tắc chỉ cần lực **nhỏ**.',
              ask: { id: 'q41_size', q: 'Độ mạnh hay yếu của một lực gọi là:', options: ['Độ lớn của lực', 'Phương của lực', 'Chiều của lực', 'Điểm đặt của lực'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_meter',
      name: 'Đơn vị và lực kế',
      sub: 'Niutơn và cách đo',
      icon: '⚖️',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Đơn vị lực và dụng cụ đo lực',
          slides: [
            {
              art: 'forceMeter',
              cap: 'Hình 41.3: Lực kế lò xo',
              title: '⚖️ Niutơn và lực kế',
              text: 'Đơn vị lực là **niutơn**, kí hiệu **N**, đặt theo tên nhà bác học **Isaac Newton**. Dụng cụ đo lực là **lực kế**. Cách dùng: **ước lượng** lực; **chọn** lực kế phù hợp; chỉnh kim về **số 0**; móc vật, kéo **theo phương của lực**; **đọc và ghi** kết quả.',
              ask: { id: 'q41_unit', q: 'Đơn vị đo lực là:', options: ['Niutơn (N)', 'Kilôgam (kg)', 'Mét (m)', 'Giây (s)'], answer: 0 }
            }
          ]
        },
        {
          type: 'order',
          id: 'q41_order',
          title: 'Các bước dùng lực kế',
          intro: 'Kéo để sắp xếp đúng thứ tự.',
          items: ['🤔 Ước lượng độ lớn của lực', '🔍 Chọn lực kế thích hợp', '0️⃣ Điều chỉnh kim về số 0', '🪝 Móc vật, kéo theo phương của lực', '📝 Đọc và ghi kết quả'],
          outro: 'Đúng rồi! Nhớ chọn lực kế có **giới hạn đo** lớn hơn lực cần đo nhé.'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Phòng thí nghiệm',
      sub: 'Kéo co, lực kế, mũi tên',
      icon: '🪢',
      minutes: 8,
      steps: [
        {
          type: 'slides',
          title: 'Phương và chiều của lực',
          slides: [
            {
              art: 'tugOfWar',
              cap: 'Hình 41.2: Kéo co',
              title: '🪢 Phương và chiều',
              text: 'Khi kéo co, sợi dây luôn **nằm ngang**: lực kéo của hai đội có **phương ngang**. Đội vàng kéo về **bên trái**, đội xanh kéo về **bên phải**: hai lực **cùng phương, ngược chiều**.',
              ask: { id: 'q41_dir', q: 'Lực kéo của hai đội kéo co có:', options: ['Cùng phương, ngược chiều', 'Khác phương, cùng chiều', 'Phương thẳng đứng', 'Không có chiều'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'forceLab',
          title: 'Phòng thí nghiệm: kéo co, lực kế và mũi tên lực',
          intro: 'Ba thử thách: thử **kéo co**, **đo lực** bằng lực kế, và **vẽ mũi tên** biểu diễn lực!',
          tasks: [
            { k: 'tie', t: 'Làm cho dây kéo co **đứng yên**' },
            { k: 'win', t: 'Làm cho một đội **thắng**' },
            { k: 'zero', t: 'Chỉnh kim lực kế về **số 0**' },
            { k: 'read', t: 'Đo lực của **hộp bút** và **quyển sách**' },
            { k: 'big', t: 'Đo **túi gạo** bằng lực kế phù hợp' },
            { k: 'draw', t: 'Vẽ đúng **3 mũi tên** lực' }
          ],
          questions: [
            { id: 'q41_lab1', q: 'Hai đội kéo co mạnh bằng nhau thì dải băng giữa dây:', options: ['Đứng yên', 'Lệch về đội vàng', 'Lệch về đội xanh', 'Bay lên trời'], answer: 0 },
            { id: 'q41_lab2', q: 'Lực 40 N, tỉ xích 1 cm ứng với 10 N, mũi tên dài:', options: ['4 cm', '40 cm', '1 cm', '10 cm'], answer: 0 }
          ],
          outro: 'Mỗi lực có **4 đặc trưng**: điểm đặt, phương, chiều và độ lớn.'
        }
      ]
    },
    {
      key: 'v2_arrow',
      name: 'Biểu diễn lực',
      sub: 'Mũi tên kì diệu',
      icon: '🏹',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Biểu diễn lực bằng mũi tên',
          slides: [
            {
              art: 'arrowDemo',
              cap: 'Hình 41.5: Biểu diễn lực',
              title: '🏹 Mũi tên lực',
              text: 'Dùng **mũi tên**: **gốc** đặt tại **vật chịu lực**; **phương và chiều** của mũi tên là phương và chiều của lực; **độ dài** biểu diễn **độ lớn** theo **tỉ xích**. Ví dụ: mẹ đẩy xe nôi 30 N sang phải, tỉ xích 1 cm ứng với 10 N → mũi tên dài **3 cm**, nằm ngang, hướng sang phải.',
              ask: { id: 'q41_root', q: 'Gốc của mũi tên biểu diễn lực đặt ở:', options: ['Vật chịu lực tác dụng', 'Vật gây ra lực', 'Bất kì đâu', 'Mép giấy'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Lực này có phương gì?',
          intro: 'Chạm từng lực rồi chọn phương của nó.',
          materials: ['Nằm ngang', 'Thẳng đứng', 'Xiên'],
          items: [
            { name: 'Mẹ đẩy xe nôi trên đường phẳng', icon: '👩', answer: 'Nằm ngang' },
            { name: 'Lực sĩ nâng quả tạ lên cao', icon: '🏋️', answer: 'Thẳng đứng' },
            { name: 'Dây câu kéo con cá lên bờ', icon: '🎣', answer: 'Xiên' },
            { name: 'Kéo co trên sân', icon: '🪢', answer: 'Nằm ngang' },
            { name: 'Quả táo rơi xuống đất', icon: '🍎', answer: 'Thẳng đứng' }
          ],
          outro: 'Giỏi lắm! Phương có thể **nằm ngang**, **thẳng đứng** hoặc **xiên**.'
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
            { id: 'q41_c1', q: 'Mỗi lực có mấy đặc trưng cơ bản?', options: ['4', '2', '3', '5'], answer: 0 },
            {
              id: 'q41_c2',
              q: 'Bốn đặc trưng của lực là:',
              options: ['Điểm đặt, phương, chiều, độ lớn', 'Màu, mùi, vị, độ lớn', 'Khối lượng, thể tích, nhiệt độ, thời gian', 'Chiều dài, chiều rộng, chiều cao, độ lớn'],
              answer: 0
            },
            { id: 'q41_c3', q: 'Kí hiệu của đơn vị lực là:', options: ['N', 'kg', 'm', 'L'], answer: 0 },
            { id: 'q41_c4', q: 'Dụng cụ đo lực là:', options: ['Lực kế', 'Nhiệt kế', 'Cân đồng hồ', 'Thước dây'], answer: 0 },
            { id: 'q41_c5', q: 'Trước khi đo bằng lực kế phải:', options: ['Chỉnh kim về số 0', 'Lắc mạnh lực kế', 'Ngâm vào nước', 'Bỏ lò xo ra'], answer: 0 },
            { id: 'q41_c6', q: 'Độ dài mũi tên biểu diễn:', options: ['Độ lớn của lực theo tỉ xích', 'Màu của lực', 'Thời gian tác dụng', 'Khối lượng vật'], answer: 0 },
            { id: 'q41_c7', q: 'Lực 20 N, tỉ xích 1 cm ứng với 5 N, mũi tên dài:', options: ['4 cm', '20 cm', '5 cm', '2 cm'], answer: 0 },
            { id: 'q41_c8', q: 'Lực sĩ nâng tạ lên có chiều:', options: ['Từ dưới lên', 'Từ trên xuống', 'Từ trái sang phải', 'Từ phải sang trái'], answer: 0 },
            { id: 'q41_c9', q: 'Đơn vị lực đặt theo tên nhà bác học:', options: ['Isaac Newton', 'Thomas Edison', 'Albert Einstein', 'Marie Curie'], answer: 0 },
            { id: 'q41_c10', q: 'Đo vật nặng 20 N nên dùng lực kế có giới hạn đo:', options: ['50 N', '5 N', '1 N', '2 N'], answer: 0 },
            { id: 'q41_c11', q: 'Kéo co, hai đội mạnh bằng nhau thì dây:', options: ['Đứng yên', 'Lệch về một bên', 'Bị đứt ngay', 'Quay tròn'], answer: 0 },
            { id: 'q41_c12', q: 'Khi đo, kéo lực kế:', options: ['Theo phương của lực cần đo', 'Theo bất kì phương nào', 'Thật nhanh và giật mạnh', 'Ngược phương của lực'], answer: 0 }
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
            ['Niutơn', 'Đơn vị lực'],
            ['Lực kế', 'Dụng cụ đo lực'],
            ['Gốc mũi tên', 'Điểm đặt'],
            ['Độ dài mũi tên', 'Độ lớn'],
            ['Kéo co', 'Cùng phương, ngược chiều'],
            ['Số 0', 'Chỉnh kim trước khi đo']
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
          title: 'Vẽ mũi tên lực',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'push',
              name: '👩 Mẹ đẩy xe nôi',
              hint: 'Vẽ mũi tên đỏ dài 3 ô từ tay mẹ trên xe, hướng sang phải.',
              shapes: [{ b: [300, 300, 220, 140] }, { c: [340, 470, 30] }, { c: [480, 470, 30] }, { a: [520, 340, 760, 340] }]
            },
            {
              id: 'tug',
              name: '🪢 Kéo co',
              hint: 'Vẽ hai đội kéo co và hai mũi tên cùng phương, ngược chiều.',
              shapes: [{ l: [100, 400, 900, 400] }, { a: [460, 300, 220, 300] }, { a: [540, 300, 780, 300] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q41_c1_draw', q: 'Mỗi lực có mấy đặc trưng cơ bản?', options: ['4', '2', '3', '5'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 41',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c41_0', f: 'Bốn đặc trưng của lực?', b: 'Điểm đặt, phương, chiều và độ lớn' },
            { id: 'c41_1', f: 'Đơn vị và dụng cụ đo lực?', b: 'Đơn vị niutơn (N); dụng cụ là lực kế' },
            { id: 'c41_2', f: 'Cách biểu diễn lực?', b: 'Mũi tên: gốc ở vật chịu lực, phương chiều theo lực, độ dài theo tỉ xích' },
            { id: 'c41_3', f: 'Các bước dùng lực kế?', b: 'Ước lượng lực; chọn lực kế; chỉnh về 0; móc vật kéo theo phương của lực; đọc kết quả' }
          ]
        }
      ]
    }
  ]
};
