/* BÀI 11. OXYGEN. KHÔNG KHÍ – SGK KHTN 6 (Kết nối tri thức), trang 36–41
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai11 = {
  id: 'bai11',
  num: 11,
  title: 'Oxygen. Không khí',
  chapter: 'Chương II',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 36–41',
  goals: ['Nêu được một số tính chất của oxygen, tầm quan trọng của oxygen với sự sống, sự cháy và quá trình đốt nhiên liệu.', 'Tiến hành được thí nghiệm xác định thành phần phần trăm thể tích của oxygen trong không khí.', 'Nêu được thành phần, vai trò của không khí và sự ô nhiễm không khí; một số biện pháp bảo vệ môi trường không khí.'],
  badge: { id: 'b11', icon: '🌬️', name: 'Người bảo vệ bầu trời', desc: 'Hoàn thành [[5]] chặng chính của Bài 11' },
  stages: [
    {
      key: 'v2_oxy',
      name: 'Oxygen ở quanh ta',
      sub: 'Tính chất của oxygen',
      icon: '🫧',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Oxygen trên Trái Đất',
          slides: [
            {
              art: 'oxygenWhere',
              cap: 'Hình 11.1: Oxygen có ở khắp nơi',
              title: '🫧 Oxygen ở đâu?',
              text: 'Chào {name}! Động vật, thực vật đều cần **oxygen** để hô hấp. Oxygen có trong **không khí**, trong **nước** (cá sống được nhờ lượng nhỏ oxygen hoà tan), trong **đất xốp**.',
              ask: {
                id: 'q11_fish',
                q: 'Vì sao cá sống được trong nước?',
                options: ['Vì trong nước có oxygen hoà tan', 'Vì cá không cần thở', 'Vì nước có nhiều muối', 'Vì cá ăn rong'],
                answer: 0
              }
            },
            {
              art: 'oxygenWhere',
              cap: 'Oxygen không màu',
              title: '🔎 Tính chất vật lí của oxygen',
              text: 'Ở điều kiện thường, oxygen là **chất khí**, **không màu, không mùi, không vị**, **ít tan** trong nước, **nặng hơn** không khí. Oxygen hoá lỏng ở **−183 °C**, khi đó có màu **xanh nhạt**.',
              ask: { id: 'q11_see', q: 'Vì sao ta không nhìn thấy khí oxygen?', options: ['Vì oxygen không màu', 'Vì oxygen ở rất xa', 'Vì oxygen màu đen', 'Vì trời tối'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_role',
      name: 'Vai trò của oxygen',
      sub: 'Sự sống và sự cháy',
      icon: '🔥',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Tầm quan trọng của oxygen',
          slides: [
            {
              art: 'oxygenRole',
              cap: 'Hình 11.2: Vai trò của oxygen',
              title: '❤️ Ở đâu có oxygen, ở đó có sự sống',
              text: 'Oxygen cần cho **hô hấp** của người, động vật, thực vật; và **không thể thiếu** cho sự **cháy** của nhiên liệu để thắp sáng, cung cấp nhiệt. Không có oxygen thì sự cháy **không xảy ra**.',
              ask: {
                id: 'q11_dive',
                q: 'Vì sao thợ lặn, nhà du hành vũ trụ phải mang bình dưỡng khí?',
                options: ['Vì ở đó thiếu oxygen để thở', 'Để bơi nhanh hơn', 'Để giữ ấm', 'Để nặng hơn'],
                answer: 0
              }
            },
            {
              art: 'oxygenRole',
              cap: 'Cung cấp oxygen cho bệnh nhân',
              title: '🏥 Oxygen trong y tế',
              text: 'Ở bệnh viện, bác sĩ cho bệnh nhân khó thở **thở oxygen** từ bình. Oxygen được vận chuyển dưới dạng **oxygen lỏng**.'
            }
          ]
        }
      ]
    },
    {
      key: 'v2_air',
      name: 'Thành phần không khí',
      sub: 'Thí nghiệm cây nến',
      icon: '🕯️',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Thành phần của không khí',
          slides: [
            {
              art: 'airPie',
              cap: 'Hình 11.3: Thành phần không khí theo thể tích',
              title: '🥧 Không khí gồm những gì?',
              text: 'Không khí gồm khoảng **78% nitrogen**, **21% oxygen**, còn **1%** là carbon dioxide, hơi nước và các khí khác.',
              ask: { id: 'q11_n2', q: 'Khí nào chiếm nhiều nhất trong không khí?', options: ['Nitrogen', 'Oxygen', 'Carbon dioxide', 'Hơi nước'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'candleJar',
          title: 'Phòng thí nghiệm: tìm hiểu không khí (Hình 11.4, 11.5)',
          intro: 'Làm hai thí nghiệm: chứng minh không khí có **hơi nước**, và xác định **phần oxygen** trong không khí.',
          tasks: [{ k: 'vapor', t: 'Thí nghiệm ống nghiệm có đá' }, { k: 'candle', t: 'Thí nghiệm úp cốc lên nến' }],
          questions: [
            { id: 'q11_out', q: 'Khi nào em biết oxygen trong cốc đã hết?', options: ['Khi nến tắt', 'Khi nến cháy to hơn', 'Khi cốc nóng lên', 'Khi nước đổi màu'], answer: 0 },
            {
              id: 'q11_fifth',
              q: 'Nước dâng lên khoảng 1/5 cốc. Vậy oxygen chiếm khoảng:',
              options: ['1/5 thể tích không khí (khoảng 21%)', 'Một nửa không khí', 'Toàn bộ không khí', '1/100 không khí'],
              answer: 0
            }
          ],
          outro: 'Nến cháy sinh ra khí carbon dioxide và hơi nước. Hơi nước ngưng tụ, còn carbon dioxide bị **nước vôi trong hấp thụ** hết.'
        }
      ]
    },
    {
      key: 'v2_protect',
      name: 'Ô nhiễm và bảo vệ',
      sub: 'Giữ không khí trong lành',
      icon: '🌳',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Vai trò và sự ô nhiễm không khí',
          slides: [
            {
              art: 'waterCycle',
              cap: 'Không khí điều hoà khí hậu',
              title: '🌍 Vai trò của không khí',
              text: 'Không khí **điều hoà khí hậu**, bảo vệ Trái Đất khỏi **thiên thạch** (bốc cháy khi cọ xát với không khí). Oxygen cần cho hô hấp, sự cháy; **carbon dioxide** cần cho **quang hợp**; khi có sấm sét, nitrogen chuyển thành **phân bón tự nhiên** cho cây.',
              ask: { id: 'q11_co2', q: 'Cây xanh cần khí nào để quang hợp?', options: ['Carbon dioxide', 'Nitrogen', 'Khí độc', 'Không cần khí nào'], answer: 0 }
            },
            {
              art: 'airPollution',
              cap: 'Hình 11.7: Nguyên nhân gây ô nhiễm không khí',
              title: '😷 Ô nhiễm không khí',
              text: 'Khi lượng oxygen giảm, carbon dioxide tăng, có **khí độc, khói, bụi**: không khí bị **ô nhiễm**. Nguyên nhân: **núi lửa** (tự nhiên), **cháy rừng**, **khí thải** ô tô, nhà máy, rác thải (con người). Hậu quả: Trái Đất **ấm lên**, băng tan, **bệnh hô hấp**, **mưa acid**.',
              ask: { id: 'q11_cause', q: 'Nguyên nhân nào do **con người** gây ra?', options: ['Khí thải từ ô tô, nhà máy', 'Núi lửa phun', 'Sấm sét', 'Gió thổi'], answer: 0 }
            },
            {
              art: 'protectAir',
              cap: 'Hình 11.9: Giữ gìn không khí trong lành',
              title: '🌳 Em làm gì để bảo vệ không khí?',
              text: 'Mỗi người góp một hành động nhỏ:',
              points: ['**Trồng và bảo vệ cây xanh**.', 'Đi **phương tiện công cộng**, đi bộ, đi xe đạp.', 'Dùng **năng lượng sạch**: mặt trời, gió.', 'Xử lí rác, không đốt rác bừa bãi.', 'Tiết kiệm điện.'],
              ask: {
                id: 'q11_co2bad',
                q: 'Carbon dioxide không phải khí độc, nhưng nhiều quá trong không khí thì:',
                options: ['Vẫn gây ô nhiễm, có hại cho sức khoẻ', 'Không sao cả', 'Không khí trong lành hơn', 'Cây chết hết'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Bảo vệ hay gây hại?',
          intro: 'Kéo từng việc vào đúng thùng.',
          bins: [{ id: 'g', icon: '🌳', name: 'Bảo vệ không khí' }, { id: 'b', icon: '😷', name: 'Gây ô nhiễm' }],
          items: [
            { icon: '🌱', name: 'Trồng cây xanh', bin: 'g' },
            { icon: '🚌', name: 'Đi xe buýt đến trường', bin: 'g' },
            { icon: '☀️', name: 'Dùng điện mặt trời', bin: 'g' },
            { icon: '💡', name: 'Tắt đèn khi ra khỏi phòng', bin: 'g' },
            { icon: '🔥', name: 'Đốt rác bừa bãi', bin: 'b' },
            { icon: '🏭', name: 'Nhà máy xả khói không xử lí', bin: 'b' },
            { icon: '🪓', name: 'Chặt phá rừng', bin: 'b' }
          ],
          outro: 'Từng hành động nhỏ của em đều góp phần giữ **bầu không khí trong lành**!'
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
            { id: 'q11_c1', q: 'Ở điều kiện thường, oxygen là chất:', options: ['Khí, không màu, không mùi', 'Lỏng, màu xanh', 'Rắn, màu trắng', 'Khí, màu vàng, mùi hắc'], answer: 0 },
            { id: 'q11_c2', q: 'Oxygen cần cho:', options: ['Sự hô hấp và sự cháy', 'Chỉ sự cháy', 'Chỉ cây xanh', 'Không cần cho gì'], answer: 0 },
            { id: 'q11_c3', q: 'Oxygen chiếm khoảng bao nhiêu phần trăm thể tích không khí?', options: ['21%', '78%', '1%', '50%'], answer: 0 },
            { id: 'q11_c4', q: 'Nitrogen chiếm khoảng bao nhiêu phần trăm thể tích không khí?', options: ['78%', '21%', '1%', '100%'], answer: 0 },
            { id: 'q11_c5', q: 'Thí nghiệm úp cốc lên nến: nến tắt vì:', options: ['Oxygen trong cốc đã hết', 'Nước dập tắt', 'Gió thổi', 'Nến hết sáp'], answer: 0 },
            {
              id: 'q11_c6',
              q: 'Mặt ngoài ống nghiệm có đá đọng nước chứng tỏ:',
              options: ['Không khí có hơi nước', 'Ống nghiệm bị thủng', 'Nước đá bay hơi', 'Không khí có oxygen'],
              answer: 0
            },
            { id: 'q11_c7', q: 'Khí cần cho quang hợp của cây xanh:', options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Khí gas'], answer: 0 },
            { id: 'q11_c8', q: 'Nguyên nhân tự nhiên gây ô nhiễm không khí:', options: ['Núi lửa phun', 'Khí thải nhà máy', 'Đốt rác', 'Khói xe máy'], answer: 0 },
            { id: 'q11_c9', q: 'Ô nhiễm không khí có thể gây:', options: ['Bệnh đường hô hấp, mưa acid', 'Cây lớn nhanh hơn', 'Trời mát hơn', 'Không có tác hại'], answer: 0 },
            { id: 'q11_c10', q: 'Việc làm giúp giảm ô nhiễm không khí:', options: ['Trồng cây xanh', 'Đốt rác', 'Chặt rừng', 'Đi xe máy cả ngày'], answer: 0 },
            {
              id: 'q11_c11',
              q: 'Không khí bảo vệ Trái Đất khỏi thiên thạch vì:',
              options: ['Thiên thạch bốc cháy khi cọ xát với không khí', 'Không khí rất cứng', 'Không khí hút thiên thạch', 'Không khí màu xanh'],
              answer: 0
            },
            { id: 'q11_c12', q: 'Oxygen ở thể lỏng có màu:', options: ['Xanh nhạt', 'Đỏ', 'Không màu', 'Đen'], answer: 0 }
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
            ['78%', 'Nitrogen'],
            ['21%', 'Oxygen'],
            ['Nến tắt', 'Hết oxygen'],
            ['Carbon dioxide', 'Cây quang hợp'],
            ['Núi lửa', 'Ô nhiễm tự nhiên'],
            ['Trồng cây', 'Bảo vệ không khí']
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
          title: 'Vẽ bầu không khí trong lành',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'air',
              name: '🌳 Thành phố xanh',
              hint: 'Tô màu cây xanh, xe buýt, tấm pin mặt trời. Vẽ thêm những việc em làm để bảo vệ không khí.',
              shapes: [
                { c: [800, 110, 60, 'Mặt Trời'] },
                { c: [180, 300, 110] },
                { b: [160, 400, 40, 200] },
                { b: [400, 460, 320, 130, 'Xe buýt'] },
                { c: [460, 610, 30] },
                { c: [660, 610, 30] },
                { b: [40, 640, 880, 30] }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: {
            id: 'q11_c1_draw',
            q: 'Ở điều kiện thường, oxygen là chất:',
            options: ['Khí, không màu, không mùi', 'Lỏng, màu xanh', 'Rắn, màu trắng', 'Khí, màu vàng, mùi hắc'],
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
          title: 'Thẻ ghi nhớ Bài 11',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c11_0', f: 'Tính chất vật lí của oxygen?', b: 'Khí, không màu, không mùi, không vị, ít tan trong nước, nặng hơn không khí' },
            { id: 'c11_1', f: 'Vai trò của oxygen?', b: 'Cần cho hô hấp của người, động vật, thực vật và cho sự cháy' },
            { id: 'c11_2', f: 'Thành phần không khí?', b: '78% nitrogen, 21% oxygen, 1% carbon dioxide, hơi nước và khí khác' },
            { id: 'c11_3', f: 'Nguyên nhân ô nhiễm không khí?', b: 'Núi lửa, cháy rừng, khí thải ô tô, nhà máy, rác thải...' },
            { id: 'c11_4', f: 'Biện pháp bảo vệ không khí?', b: 'Trồng cây, đi phương tiện công cộng, dùng năng lượng sạch, xử lí rác, tiết kiệm điện' }
          ]
        }
      ]
    }
  ]
};
