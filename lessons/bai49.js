/* BÀI 49. NĂNG LƯỢNG HAO PHÍ – SGK KHTN 6 (Kết nối tri thức), trang 171–172
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai49 = {
  id: 'bai49',
  num: 49,
  title: 'Năng lượng hao phí',
  chapter: 'Chương IX',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 171–172',
  goals: ['Nêu được: năng lượng hao phí luôn xuất hiện khi năng lượng được chuyển từ dạng này sang dạng khác, từ vật này sang vật khác.'],
  badge: { id: 'b49', icon: '♨️', name: 'Thợ săn hao phí', desc: 'Hoàn thành [[5]] chặng chính của Bài 49' },
  stages: [
    {
      key: 'v2_useful',
      name: 'Hữu ích và hao phí',
      sub: 'Ba cách đun nước',
      icon: '🍲',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Năng lượng hữu ích và hao phí',
          slides: [
            {
              art: 'boilWays',
              cap: 'Ba cách đun nước',
              title: '🍲 Cách đun nào tốt nhất?',
              text: 'Chào {name}! Khi sử dụng năng lượng vào một mục đích nào đó, luôn có một phần là **hữu ích**, phần còn lại là **hao phí**. Đun nước: phần nhiệt làm **nóng nước** là hữu ích; phần nhiệt **toả ra không khí xung quanh** là hao phí. **Nồi treo trên bếp củi** hao phí nhiều nhất vì lửa toả ra tứ phía; **ấm điện** ít hao phí nhất vì nhiệt truyền thẳng vào nước.',
              ask: { id: 'q49_way', q: 'Cách đun nước nào ít hao phí năng lượng nhất?', options: ['Dùng ấm điện', 'Nồi treo trên bếp củi', 'Ấm đặt trên bếp than', 'Như nhau'], answer: 0 }
            },
            {
              art: 'ledSankey',
              cap: 'Hình 49.2: Sơ đồ năng lượng của bóng đèn LED',
              title: '💡 Sơ đồ năng lượng',
              text: 'Người ta dùng **sơ đồ mũi tên** để biểu diễn năng lượng của một thiết bị. Bóng đèn LED được cung cấp **100 J** điện năng, chuyển hoá **80 J** thành **ánh sáng** (hữu ích) và **20 J** thành **nhiệt** (hao phí). **Độ rộng** mũi tên cho biết tỉ lệ mỗi phần.',
              ask: { id: 'q49_led', q: 'Bóng LED nhận 100 J, phát ra 80 J ánh sáng. Năng lượng hao phí là:', options: ['20 J nhiệt', '80 J nhiệt', '100 J', '0 J'], answer: 0 }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Hữu ích hay hao phí?',
          questions: [
            { id: 'q49_k1', q: 'Với bóng đèn, năng lượng hữu ích là:', options: ['Năng lượng ánh sáng', 'Nhiệt làm nóng bóng đèn', 'Tiếng rè', 'Không có'], answer: 0 },
            { id: 'q49_k2', q: 'Với quạt điện, năng lượng hữu ích là:', options: ['Động năng của cánh quạt', 'Tiếng ồn', 'Nhiệt ở động cơ', 'Ánh sáng'], answer: 0 },
            {
              id: 'q49_k3',
              q: 'Với nồi cơm điện, năng lượng hao phí là:',
              options: ['Nhiệt toả ra không khí xung quanh', 'Nhiệt làm chín cơm', 'Điện năng', 'Hoá năng của gạo'],
              answer: 0
            }
          ]
        }
      ]
    },
    {
      key: 'v2_waste',
      name: 'Hao phí ở đâu?',
      sub: 'Thường là nhiệt',
      icon: '♨️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Năng lượng hao phí',
          slides: [
            {
              art: 'lossCases',
              cap: 'Năng lượng hao phí khi đi xe đạp, ô tô chạy',
              title: '♨️ Hao phí thường là nhiệt',
              text: 'Năng lượng hao phí **luôn xuất hiện** khi năng lượng chuyển từ dạng này sang dạng khác, từ vật này sang vật khác. Nó thường ở dạng **nhiệt năng** (đôi khi có cả **âm thanh**, **ánh sáng**). Đi xe đạp: **xích, trục bánh xe, lốp** nóng lên. Ô tô chạy: **động cơ nóng**, **tiếng ồn**, **khí thải** làm ô nhiễm môi trường.',
              ask: { id: 'q49_heat', q: 'Năng lượng hao phí thường xuất hiện dưới dạng:', options: ['Nhiệt năng', 'Thế năng', 'Hoá năng', 'Điện năng'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Hữu ích hay hao phí?',
          intro: 'Kéo mỗi dạng năng lượng vào đúng nhóm.',
          bins: [{ id: 'u', icon: '✅', name: 'Hữu ích' }, { id: 'w', icon: '♨️', name: 'Hao phí' }],
          items: [
            { icon: '🚲', name: 'Xe đạp chạy về phía trước', bin: 'u' },
            { icon: '🔥', name: 'Xích xe đạp nóng lên', bin: 'w' },
            { icon: '📺', name: 'Hình ảnh trên ti vi', bin: 'u' },
            { icon: '🥵', name: 'Mặt sau ti vi nóng lên', bin: 'w' },
            { icon: '🚗', name: 'Ô tô chuyển động', bin: 'u' },
            { icon: '📢', name: 'Tiếng ồn của động cơ ô tô', bin: 'w' }
          ],
          outro: 'Hao phí thường là **nhiệt** và **âm thanh** không mong muốn.'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Thí nghiệm hao phí',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'energyWaste',
          title: 'Phòng thí nghiệm: đun nước, bóng đèn, xe đạp',
          intro: 'Thử **3 cách đun nước**, bật **3 loại bóng đèn**, rồi đạp xe thật nhanh để tìm năng lượng **hao phí** trốn ở đâu!',
          tasks: [{ k: 'boil', t: 'Thử cả **3 cách đun nước**' }, { k: 'bulbs', t: 'Bật **3 loại bóng đèn**' }, { k: 'oil', t: 'Đạp nhanh rồi **tra dầu** cho xe' }],
          questions: [
            { id: 'q49_lab1', q: 'Loại đèn nào hao phí ít nhất?', options: ['Đèn LED', 'Đèn sợi đốt', 'Đèn compact', 'Như nhau'], answer: 0 },
            { id: 'q49_lab2', q: 'Tra dầu vào xích xe đạp giúp:', options: ['Giảm ma sát, giảm năng lượng hao phí', 'Xe nặng hơn', 'Tăng ma sát', 'Xe đẹp hơn'], answer: 0 }
          ],
          outro: 'Năng lượng hao phí **luôn xuất hiện**, nhưng ta có thể **giảm bớt** bằng cách chọn thiết bị tốt, giảm ma sát.'
        }
      ]
    },
    {
      key: 'v2_led',
      name: 'Vì sao dùng đèn LED?',
      sub: 'Thắp sáng hiệu quả',
      icon: '💡',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Em có thể',
          slides: [
            {
              art: 'bulbCompare',
              cap: 'Hình 49.3: Hiệu quả thắp sáng của ba loại đèn',
              title: '💡 Đèn sợi đốt, compact, LED',
              text: '**Đèn sợi đốt** biến phần lớn điện năng thành **nhiệt**, rất nóng, chỉ một phần nhỏ thành ánh sáng. **Đèn compact** tốt hơn. **Đèn LED** biến phần lớn điện năng thành **ánh sáng**, ít nóng, **tiết kiệm điện**, **bền lâu** và **ít tác động** đến môi trường. Vì vậy nên dùng **đèn LED** để thắp sáng.',
              ask: {
                id: 'q49_why',
                q: 'Vì sao nên dùng đèn LED thay đèn sợi đốt?',
                options: ['Ít hao phí, tiết kiệm điện, bền lâu', 'Vì đèn LED nóng hơn', 'Vì đèn LED tối hơn', 'Vì đèn LED nặng hơn'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Hao phí do đâu?',
          intro: 'Chạm từng tình huống rồi chọn dạng năng lượng **hao phí** chính.',
          materials: ['Nhiệt năng', 'Năng lượng âm'],
          items: [
            { name: 'Sạc điện thoại thấy cục sạc ấm lên', icon: '🔌', answer: 'Nhiệt năng' },
            { name: 'Máy giặt kêu ầm ầm khi vắt', icon: '🧺', answer: 'Năng lượng âm' },
            { name: 'Bàn là để lâu bốc nóng ra xung quanh', icon: '👕', answer: 'Nhiệt năng' },
            { name: 'Quạt trần kêu cót két', icon: '🌀', answer: 'Năng lượng âm' },
            { name: 'Máy tính xách tay nóng ở đáy', icon: '💻', answer: 'Nhiệt năng' }
          ],
          outro: 'Hao phí chủ yếu là **nhiệt**, đôi khi là **âm thanh**.'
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
            {
              id: 'q49_c1',
              q: 'Khi sử dụng năng lượng, luôn có:',
              options: ['Một phần hữu ích, một phần hao phí', 'Toàn bộ là hữu ích', 'Toàn bộ là hao phí', 'Năng lượng tự tăng lên'],
              answer: 0
            },
            { id: 'q49_c2', q: 'Năng lượng hao phí thường ở dạng:', options: ['Nhiệt năng', 'Thế năng', 'Hoá năng', 'Điện năng'], answer: 0 },
            {
              id: 'q49_c3',
              q: 'Đun nước bằng nồi treo trên bếp củi hao phí nhiều vì:',
              options: ['Nhiệt toả ra xung quanh nhiều', 'Nước quá ít', 'Củi quá ướt', 'Nồi quá nhỏ'],
              answer: 0
            },
            { id: 'q49_c4', q: 'Bóng LED nhận 100 J điện, phát 80 J ánh sáng. Hao phí là:', options: ['20 J', '80 J', '180 J', '100 J'], answer: 0 },
            { id: 'q49_c5', q: 'Khi đi xe đạp, bộ phận nào nóng lên do hao phí?', options: ['Xích, trục bánh xe, lốp', 'Yên xe', 'Giỏ xe', 'Chuông xe'], answer: 0 },
            { id: 'q49_c6', q: 'Năng lượng hữu ích của bóng đèn là:', options: ['Ánh sáng', 'Nhiệt', 'Tiếng rè', 'Điện'], answer: 0 },
            { id: 'q49_c7', q: 'Hao phí khi ô tô chạy có thể là:', options: ['Nhiệt, tiếng ồn, khí thải', 'Chỉ có ánh sáng', 'Thế năng', 'Không có hao phí'], answer: 0 },
            { id: 'q49_c8', q: 'Độ rộng mũi tên trong sơ đồ năng lượng cho biết:', options: ['Tỉ lệ năng lượng mỗi phần', 'Màu của năng lượng', 'Tốc độ', 'Khối lượng'], answer: 0 },
            { id: 'q49_c9', q: 'Loại đèn rất nóng, hao phí nhiều nhất là:', options: ['Đèn sợi đốt', 'Đèn LED', 'Đèn compact', 'Đèn pin LED'], answer: 0 },
            { id: 'q49_c10', q: 'Năng lượng hao phí xuất hiện khi:', options: ['Năng lượng chuyển hoá hoặc truyền đi', 'Thiết bị tắt', 'Trời tối', 'Không dùng điện'], answer: 0 },
            { id: 'q49_c11', q: 'Để giảm hao phí ở xe đạp, ta nên:', options: ['Tra dầu cho xích, bơm lốp đủ căng', 'Để xích khô rỉ', 'Xì bớt hơi lốp', 'Chở thật nặng'], answer: 0 },
            {
              id: 'q49_c12',
              q: 'Hao phí khi ô tô chạy ảnh hưởng đến môi trường vì:',
              options: ['Khí thải, nhiệt, tiếng ồn gây ô nhiễm', 'Làm không khí sạch hơn', 'Không ảnh hưởng gì', 'Làm cây lớn nhanh'],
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
            ['Hữu ích', 'Phần dùng đúng mục đích'],
            ['Hao phí', 'Phần mất đi vô ích'],
            ['Nhiệt', 'Dạng hao phí thường gặp'],
            ['Đèn LED', '80 J ánh sáng / 100 J'],
            ['Ấm điện', 'Ít hao phí'],
            ['Tra dầu', 'Giảm ma sát']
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
          title: 'Vẽ sơ đồ năng lượng',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'sankey',
              name: '➡️ Sơ đồ đèn LED',
              hint: 'Vẽ mũi tên to màu vàng (100 J) chia thành mũi tên rộng màu vàng (80 J ánh sáng) và mũi tên hẹp màu cam (20 J nhiệt).',
              shapes: [{ b: [100, 220, 300, 120] }, { p: 'M400 220 L800 220 L800 180 L900 280 L800 380 L800 340 L400 340 Z' }, { p: 'M400 340 Q400 460 520 460 L800 460' }]
            },
            {
              id: 'led',
              name: '💡 Bóng đèn LED',
              hint: 'Vẽ bóng đèn LED đang sáng, xung quanh là tia sáng vàng.',
              shapes: [{ c: [500, 250, 120] }, { b: [440, 370, 120, 80] }, { l: [500, 80, 500, 30] }, { l: [330, 250, 270, 250] }, { l: [670, 250, 730, 250] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: {
            id: 'q49_c1_draw',
            q: 'Khi sử dụng năng lượng, luôn có:',
            options: ['Một phần hữu ích, một phần hao phí', 'Toàn bộ là hữu ích', 'Toàn bộ là hao phí', 'Năng lượng tự tăng lên'],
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
          title: 'Thẻ ghi nhớ Bài 49',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c49_0', f: 'Năng lượng hữu ích và hao phí là gì?', b: 'Hữu ích: phần dùng đúng mục đích; hao phí: phần còn lại mất đi vô ích' },
            { id: 'c49_1', f: 'Năng lượng hao phí xuất hiện khi nào?', b: 'Luôn xuất hiện khi năng lượng chuyển hoá từ dạng này sang dạng khác, từ vật này sang vật khác' },
            { id: 'c49_2', f: 'Hao phí thường ở dạng nào?', b: 'Nhiệt năng, đôi khi có âm thanh hoặc ánh sáng' },
            { id: 'c49_3', f: 'Vì sao nên dùng đèn LED?', b: 'Ít hao phí, tiết kiệm điện, bền, ít tác động đến môi trường' }
          ]
        }
      ]
    }
  ]
};
