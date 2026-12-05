/* BÀI 16. HỖN HỢP CÁC CHẤT – SGK KHTN 6 (Kết nối tri thức), trang 56–59
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai16 = {
  id: 'bai16',
  num: 16,
  title: 'Hỗn hợp các chất',
  chapter: 'Chương IV',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 56–59',
  goals: ['Nêu được khái niệm hỗn hợp, chất tinh khiết.', 'Nhận ra dung môi, dung dịch, chất tan và chất không tan.', 'Phân biệt hỗn hợp đồng nhất và không đồng nhất; dung dịch, huyền phù, nhũ tương.', 'Nêu các yếu tố ảnh hưởng đến lượng chất rắn hoà tan trong nước; ví dụ về sự hoà tan của chất khí.'],
  badge: { id: 'b16', icon: '🥤', name: 'Phù thuỷ pha chế', desc: 'Hoàn thành [[5]] chặng chính của Bài 16' },
  stages: [
    {
      key: 'v2_pure',
      name: 'Chất tinh khiết và hỗn hợp',
      sub: 'Một chất hay nhiều chất?',
      icon: '✨',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Chất tinh khiết và hỗn hợp',
          slides: [
            {
              art: 'pureMix',
              cap: 'Hình 16.1: Nước cất tiêm, nước cam, nước đường',
              title: '🌊 Nước biển có gì mà mặn?',
              text: 'Chào {name}! Nước biển có vị mặn vì ngoài **nước** còn có **muối ăn** và nhiều chất khác. Hôm nay mình cùng tìm hiểu: vật thể chứa **một chất** hay **nhiều chất**?',
              ask: { id: 'q16_sea', q: 'Nước biển mặn vì có:', options: ['Muối ăn hoà tan trong nước', 'Chỉ có nước', 'Đường', 'Dầu ăn'], answer: 0 }
            },
            {
              art: 'pureMix',
              cap: 'Chất tinh khiết chỉ có một chất',
              title: '✨ Chất tinh khiết',
              text: '**Nước cất** dùng pha thuốc tiêm chỉ có một chất là nước; **thìa bạc** chỉ có bạc; **bình khí oxygen** chỉ có oxygen. Đó là **chất tinh khiết**: chỉ có **một chất**, có **tính chất xác định**. Ví dụ nước tinh khiết sôi ở **100 °C**, nóng chảy ở **0 °C**.',
              ask: { id: 'q16_pure', q: 'Chất nào là **chất tinh khiết**?', options: ['Nước cất', 'Nước cam', 'Nước biển', 'Nước đường'], answer: 0 }
            },
            {
              art: 'pureMix',
              cap: 'Hỗn hợp có từ hai chất trở lên',
              title: '🥤 Hỗn hợp',
              text: 'Nước đường có nước và đường. Nước cam còn có thêm acid, tinh dầu... **Hỗn hợp** chứa **từ hai chất trở lên**. Tính chất của hỗn hợp **thay đổi** tuỳ thành phần các chất trong đó.',
              ask: { id: 'q16_mix', q: 'Hỗn hợp là:', options: ['Chứa từ hai chất trở lên', 'Chỉ có một chất', 'Không có chất nào', 'Luôn là chất rắn'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Chất tinh khiết hay hỗn hợp?',
          intro: 'Kéo từng thứ vào đúng thùng.',
          bins: [{ id: 'p', icon: '✨', name: 'Chất tinh khiết' }, { id: 'm', icon: '🥤', name: 'Hỗn hợp' }],
          items: [
            { icon: '💉', name: 'Nước cất', bin: 'p' },
            { icon: '🥄', name: 'Thìa bạc', bin: 'p' },
            { icon: '🫧', name: 'Khí oxygen trong bình', bin: 'p' },
            { icon: '🍊', name: 'Nước cam', bin: 'm' },
            { icon: '🌊', name: 'Nước biển', bin: 'm' },
            { icon: '🥛', name: 'Sữa', bin: 'm' },
            { icon: '🌬️', name: 'Không khí', bin: 'm' }
          ],
          outro: '**Không khí** cũng là hỗn hợp: có nitrogen, oxygen, hơi nước...'
        }
      ]
    },
    {
      key: 'v2_sol',
      name: 'Dung dịch',
      sub: 'Chất tan, dung môi',
      icon: '🍬',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Dung dịch',
          slides: [
            {
              art: 'sugarSolution',
              cap: 'Hình 16.2: Sự tạo thành dung dịch đường',
              title: '🍬 Hoà tan đường vào nước',
              text: 'Cho đường vào nước và khuấy đều: đường **tách thành hạt vô cùng nhỏ**, mắt thường không thấy, phân bố **đồng đều** trong nước. Ta được **hỗn hợp đồng nhất**.',
              ask: {
                id: 'q16_even',
                q: 'Khi khuấy đường vào nước, các hạt đường:',
                options: ['Phân bố đồng đều, không nhìn thấy', 'Nổi lên trên mặt', 'Lắng hết xuống đáy', 'Biến thành muối'],
                answer: 0
              }
            },
            {
              art: 'sugarSolution',
              cap: 'Đường là chất tan, nước là dung môi',
              title: '🧪 Chất tan, dung môi, dung dịch',
              text: 'Trong nước đường: **đường là chất tan**, **nước là dung môi**, còn **nước đường là dung dịch**. **Dung dịch** là hỗn hợp **đồng nhất** của dung môi và chất tan.',
              ask: { id: 'q16_solv', q: 'Trong nước muối, **dung môi** là:', options: ['Nước', 'Muối', 'Nước muối', 'Không khí'], answer: 0 }
            },
            {
              art: 'sugarSolution',
              cap: 'Thử ở nhà cùng bố mẹ',
              title: '🏠 Thử ở nhà: cô cạn nước muối',
              text: 'Pha 3 – 5 thìa nhỏ muối vào 20 mL nước ấm, nếm thấy **mặn**. Nhỏ vài giọt lên thìa inox, hơ nóng đến khi nước bay hơi hết: còn lại chất rắn **màu trắng, vị mặn**, giống muối ban đầu. Chất tan **giữ nguyên tính chất**!',
              ask: { id: 'q16_home', q: 'Chất rắn còn lại trên thìa có vị:', options: ['Mặn, giống muối ăn ban đầu', 'Ngọt', 'Chua', 'Không có vị'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_kinds',
      name: 'Huyền phù, nhũ tương',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Huyền phù và nhũ tương',
          slides: [
            {
              art: 'suspEmul',
              cap: 'Hình 16.3: Dung dịch, huyền phù, nhũ tương',
              title: '🌫️ Hỗn hợp không đồng nhất',
              text: '**Huyền phù**: các hạt **chất rắn** lơ lửng trong chất lỏng, ví dụ nước phù sa, nước bột màu. **Nhũ tương**: các giọt **chất lỏng** lơ lửng trong chất lỏng khác, ví dụ sữa, dầu ăn lắc với nước. Chúng là hỗn hợp **không đồng nhất**, thường **không trong suốt**.',
              ask: { id: 'q16_susp', q: 'Nước phù sa là:', options: ['Huyền phù', 'Dung dịch', 'Nhũ tương', 'Chất tinh khiết'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'mixtures',
          title: 'Phòng thí nghiệm: ba cốc nước bí ẩn',
          intro: 'Cho **đường**, **bột sắn dây**, **dầu ăn** vào ba cốc nước. Khuấy đều, để yên, rồi gọi tên từng hỗn hợp!',
          tasks: [
            { k: 'stir', t: 'Cho chất vào ba cốc, **khuấy đều**' },
            { k: 'wait', t: '**Để yên** 30 phút, quan sát' },
            { k: 'name', t: 'Gọi tên **dung dịch, huyền phù, nhũ tương**' }
          ],
          questions: [
            { id: 'q16_lab1', q: 'Cốc nào **trong suốt**?', options: ['Cốc nước đường', 'Cốc nước bột sắn dây', 'Cốc dầu ăn lắc với nước', 'Không cốc nào'], answer: 0 },
            { id: 'q16_lab2', q: 'Để yên một lúc, cốc nước bột sắn dây:', options: ['Bột lắng xuống đáy', 'Trong suốt hoàn toàn', 'Biến thành đường', 'Không thay đổi gì'], answer: 0 },
            { id: 'q16_lab3', q: 'Sữa là ví dụ của:', options: ['Nhũ tương', 'Huyền phù', 'Dung dịch', 'Chất tinh khiết'], answer: 0 }
          ],
          outro: 'Vì vậy trên chai thuốc dạng huyền phù thường ghi: **"Lắc kĩ trước khi dùng"**.'
        }
      ]
    },
    {
      key: 'v2_dissolve',
      name: 'Sự hoà tan',
      sub: 'Tan nhiều, tan ít, không tan',
      icon: '🌡️',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Khả năng tan của các chất',
          slides: [
            {
              art: 'dissolveTubes',
              cap: 'Hình 16.5: Thí nghiệm về sự hoà tan một số chất rắn',
              title: '🧂 Chất tan nhiều, chất không tan',
              text: 'Chất rắn, lỏng, khí đều có thể tan trong nước. **Đường** tan nhiều; **muối ăn, bột nở** tan khá nhiều; **thạch cao, đá vôi** hầu như **không tan**. **Rượu, giấm** là dung dịch có chất tan là **chất lỏng**.',
              ask: { id: 'q16_lime', q: 'Chất nào hầu như **không tan** trong nước?', options: ['Đá vôi', 'Đường', 'Muối ăn', 'Bột nở'], answer: 0 }
            },
            {
              art: 'gasDissolve',
              cap: 'Hình 16.4: Chất khí cũng tan trong nước',
              title: '🥤 Chất khí cũng tan!',
              text: 'Mở chai nước ngọt thấy **bọt khí sủi lên**: đó là khí **carbon dioxide** đã được nén, hoà tan trong nước. Cá sống được dưới nước nhờ **oxygen hoà tan** trong nước.',
              ask: { id: 'q16_gas', q: 'Cá thở được dưới nước nhờ:', options: ['Oxygen hoà tan trong nước', 'Muối trong nước', 'Ánh sáng', 'Cát dưới đáy'], answer: 0 }
            },
            {
              art: 'hotCold',
              cap: 'Nước nóng hoà tan đường nhanh và nhiều hơn',
              title: '🌡️ Nhiệt độ và sự hoà tan',
              text: 'Trong cốc **nước nóng**, đường tan **nhanh và nhiều hơn** cốc nước lạnh. Thường chất **rắn** tan tốt hơn trong nước **nóng**, còn chất **khí** thì **ngược lại**. Hoà tan còn nhanh hơn nếu **khuấy, trộn** hoặc **nghiền nhỏ**. 100 mL nước sôi hoà tan được tới **487 g đường**!',
              ask: {
                id: 'q16_fast',
                q: 'Cách nào giúp đường tan **nhanh hơn**?',
                options: ['Dùng nước nóng và khuấy đều', 'Dùng nước đá', 'Để nguyên không khuấy', 'Dùng cục đường thật to'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'solubility',
          title: 'Phòng thí nghiệm: chất nào tan?',
          intro: 'Làm cả **ba thí nghiệm** nhé: chọn từng thẻ ở trên.',
          tasks: [
            { k: 'tubes', t: 'Lắc **ba ống nghiệm**: đường, muối, đá vôi' },
            { k: 'temp', t: 'So sánh **nước nóng** và **nước lạnh**' },
            { k: 'gas', t: 'Mở chai **nước ngọt**' }
          ],
          questions: [
            {
              id: 'q16_lab4',
              q: 'Không làm thí nghiệm, em dự đoán **bột gạo** trong nước:',
              options: ['Hầu như không tan, làm nước đục', 'Tan hết như đường', 'Biến thành khí', 'Nổi thành lớp dầu'],
              answer: 0
            },
            { id: 'q16_lab5', q: 'Khi tăng nhiệt độ, chất **khí** tan trong nước:', options: ['Ít hơn', 'Nhiều hơn', 'Không đổi', 'Biến thành chất rắn'], answer: 0 }
          ],
          outro: 'Qua hàng triệu năm, nước biển còn **hoà tan dần** cả đảo đá vôi, tạo nên hình thù kì lạ như **Hòn Trống Mái** ở Hạ Long.'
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
            { id: 'q16_c1', q: 'Chất tinh khiết là:', options: ['Chỉ có một chất duy nhất', 'Có từ hai chất trở lên', 'Luôn có màu', 'Luôn ở thể lỏng'], answer: 0 },
            { id: 'q16_c2', q: 'Ví dụ nào là hỗn hợp?', options: ['Nước cam', 'Nước cất', 'Thìa bạc', 'Khí oxygen trong bình'], answer: 0 },
            { id: 'q16_c3', q: 'Trong nước đường, chất tan là:', options: ['Đường', 'Nước', 'Nước đường', 'Cốc'], answer: 0 },
            {
              id: 'q16_c4',
              q: 'Dung dịch là:',
              options: ['Hỗn hợp đồng nhất của dung môi và chất tan', 'Hỗn hợp có hạt rắn lơ lửng', 'Chất tinh khiết', 'Hai chất lỏng tách lớp'],
              answer: 0
            },
            {
              id: 'q16_c5',
              q: 'Huyền phù gồm:',
              options: ['Hạt chất rắn lơ lửng trong chất lỏng', 'Giọt lỏng trong chất lỏng khác', 'Chỉ một chất', 'Chất khí tan trong nước'],
              answer: 0
            },
            { id: 'q16_c6', q: 'Nhũ tương gồm:', options: ['Giọt chất lỏng lơ lửng trong chất lỏng khác', 'Hạt rắn trong chất lỏng', 'Chất rắn tan hết', 'Chất tinh khiết'], answer: 0 },
            { id: 'q16_c7', q: 'Hỗn hợp nào là nhũ tương?', options: ['Sữa', 'Nước muối', 'Nước phù sa', 'Nước cất'], answer: 0 },
            { id: 'q16_c8', q: 'Hỗn hợp nào trong suốt, đồng nhất?', options: ['Nước muối', 'Nước bột sắn dây', 'Nước phù sa', 'Dầu ăn lắc với nước'], answer: 0 },
            { id: 'q16_c9', q: 'Đường tan nhanh và nhiều hơn trong:', options: ['Nước nóng', 'Nước lạnh', 'Nước đá', 'Không khí'], answer: 0 },
            { id: 'q16_c10', q: 'Bọt khí sủi lên khi mở chai nước ngọt là khí:', options: ['Carbon dioxide', 'Oxygen', 'Hơi nước', 'Khói'], answer: 0 },
            { id: 'q16_c11', q: 'Chất rắn nào tan nhiều nhất trong nước?', options: ['Đường', 'Đá vôi', 'Thạch cao', 'Cát'], answer: 0 },
            { id: 'q16_c12', q: 'Chai thuốc dạng huyền phù cần:', options: ['Lắc kĩ trước khi dùng', 'Đun sôi trước khi dùng', 'Để đông đá', 'Không cần làm gì'], answer: 0 }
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
            ['Nước cất', 'Chất tinh khiết'],
            ['Nước cam', 'Hỗn hợp'],
            ['Nước muối', 'Dung dịch'],
            ['Nước phù sa', 'Huyền phù'],
            ['Sữa', 'Nhũ tương'],
            ['Đá vôi', 'Không tan trong nước']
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
          title: 'Vẽ ba cốc nước',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'cups',
              name: '🥤 Ba loại hỗn hợp',
              hint: 'Tô cốc dung dịch trong suốt, cốc huyền phù có hạt bột, cốc nhũ tương có giọt dầu vàng.',
              shapes: [{ b: [60, 180, 240, 380, 'Dung dịch'] }, { b: [360, 180, 240, 380, 'Huyền phù'] }, { b: [660, 180, 240, 380, 'Nhũ tương'] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q16_c1_draw', q: 'Chất tinh khiết là:', options: ['Chỉ có một chất duy nhất', 'Có từ hai chất trở lên', 'Luôn có màu', 'Luôn ở thể lỏng'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 16',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c16_0', f: 'Chất tinh khiết khác hỗn hợp thế nào?', b: 'Chất tinh khiết chỉ có một chất, có tính chất xác định; hỗn hợp có từ hai chất trở lên' },
            { id: 'c16_1', f: 'Chất tan, dung môi, dung dịch trong nước đường?', b: 'Đường là chất tan, nước là dung môi, nước đường là dung dịch' },
            { id: 'c16_2', f: 'Huyền phù và nhũ tương?', b: 'Huyền phù: hạt rắn lơ lửng trong lỏng. Nhũ tương: giọt lỏng lơ lửng trong lỏng khác. Đều không đồng nhất' },
            { id: 'c16_3', f: 'Nhiệt độ ảnh hưởng sự hoà tan thế nào?', b: 'Tăng nhiệt độ: chất rắn tan nhiều và nhanh hơn, chất khí tan ít hơn' }
          ]
        }
      ]
    }
  ]
};
