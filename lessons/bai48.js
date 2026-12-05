/* BÀI 48. SỰ CHUYỂN HOÁ NĂNG LƯỢNG – SGK KHTN 6 (Kết nối tri thức), trang 168–170
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai48 = {
  id: 'bai48',
  num: 48,
  title: 'Sự chuyển hoá năng lượng',
  chapter: 'Chương IX',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 168–170',
  goals: ['Lấy ví dụ chứng tỏ năng lượng có thể chuyển từ dạng này sang dạng khác, từ vật này sang vật khác.', 'Nêu được định luật bảo toàn năng lượng và lấy được ví dụ minh hoạ.'],
  badge: { id: 'b48', icon: '🔄', name: 'Phù thuỷ chuyển hoá', desc: 'Hoàn thành [[5]] chặng chính của Bài 48' },
  stages: [
    {
      key: 'v2_conv',
      name: 'Chuyển hoá năng lượng',
      sub: 'Đổi dạng liên tục',
      icon: '🔄',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Chuyển hoá năng lượng',
          slides: [
            {
              art: 'ballBounce',
              cap: 'Hình 48.1: Chuyển hoá năng lượng của quả bóng',
              title: '🏀 Quả bóng nảy',
              text: 'Chào {name}! Khi trời lạnh, xoa hai bàn tay vào nhau thấy **tay nóng lên**: động năng đã **chuyển hoá** thành **nhiệt năng**. Ném quả bóng lên cao: khi bóng **đi lên**, **động năng → thế năng**; khi bóng **rơi xuống**, **thế năng → động năng**. Khi bóng **chạm đất** phát ra tiếng động, một phần năng lượng chuyển hoá thành **nhiệt năng** và **năng lượng âm**.',
              ask: {
                id: 'q48_rub',
                q: 'Xoa hai bàn tay vào nhau, tay nóng lên. Năng lượng đã chuyển hoá:',
                options: ['Động năng → nhiệt năng', 'Nhiệt năng → động năng', 'Quang năng → điện năng', 'Hoá năng → âm'],
                answer: 0
              }
            },
            {
              art: 'deviceConvert',
              cap: 'Hình 48.2–48.3: Thiết bị điện chuyển hoá năng lượng',
              title: '🔌 Thiết bị điện',
              text: 'Đèn pin biến **điện năng** thành **quang năng** và nhiệt năng. Quạt điện biến điện năng thành **động năng**, năng lượng âm và nhiệt. **Máy sấy tóc** biến điện năng thành **ba dạng**: nhiệt năng, động năng, năng lượng âm. **Hoá năng** trong thức ăn chuyển thành động năng giúp ta đạp xe; trong que diêm chuyển thành **nhiệt năng và quang năng**.',
              ask: { id: 'q48_dryer', q: 'Máy sấy tóc biến điện năng thành:', options: ['Nhiệt năng, động năng, năng lượng âm', 'Chỉ quang năng', 'Hoá năng', 'Thế năng'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Năng lượng chuyển thành dạng nào?',
          intro: 'Chạm từng ví dụ rồi chọn dạng năng lượng **hữu ích** được tạo ra.',
          materials: ['Động năng', 'Quang năng', 'Nhiệt năng', 'Năng lượng âm'],
          items: [
            { name: 'Ăn cơm để có sức đạp xe', icon: '🚲', answer: 'Động năng' },
            { name: 'Bật đèn học', icon: '💡', answer: 'Quang năng' },
            { name: 'Nồi cơm điện nấu cơm', icon: '🍚', answer: 'Nhiệt năng' },
            { name: 'Bật loa nghe nhạc', icon: '🔊', answer: 'Năng lượng âm' },
            { name: 'Vỗ hai tay vào nhau nghe tiếng', icon: '👏', answer: 'Năng lượng âm' }
          ],
          outro: 'Năng lượng **chuyển hoá** từ dạng này sang dạng khác!'
        }
      ]
    },
    {
      key: 'v2_law',
      name: 'Định luật bảo toàn',
      sub: 'Không tự sinh ra, không tự mất đi',
      icon: '⚖️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Định luật bảo toàn năng lượng',
          slides: [
            {
              art: 'pendulumAB',
              cap: 'Hình 48.5: Thí nghiệm về sự bảo toàn năng lượng',
              title: '⚖️ Hai con lắc',
              text: 'Kéo quả cầu (2) đến điểm **B** rồi thả. Quả cầu (2) va vào quả cầu (1), làm quả cầu (1) lên **gần tới A**, cùng độ cao với B. Năng lượng đã **truyền** từ quả cầu này sang quả cầu kia. **Định luật bảo toàn năng lượng:** *Năng lượng không tự sinh ra hoặc tự mất đi mà chỉ chuyển hoá từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác.*',
              ask: {
                id: 'q48_law',
                q: 'Theo định luật bảo toàn năng lượng, năng lượng:',
                options: ['Không tự sinh ra, không tự mất đi', 'Tự sinh ra khi cần', 'Tự mất đi sau một lúc', 'Chỉ có ở Mặt Trời'],
                answer: 0
              }
            },
            {
              art: 'swingPush',
              cap: 'Hình 48.6: Đẩy xích đu',
              title: '🎠 Vì sao mẹ phải đẩy xích đu?',
              text: 'Quả cầu (1) **không lên đúng tới A**, xích đu lên **thấp dần** vì một phần năng lượng đã chuyển hoá thành **nhiệt năng** do **ma sát** và **lực cản của không khí**. Năng lượng **không mất đi**, chỉ chuyển sang dạng khác. Muốn xích đu luôn lên cao, mẹ phải **đẩy** để **bù** phần năng lượng đó.',
              ask: {
                id: 'q48_swing',
                q: 'Xích đu lên thấp dần vì:',
                options: ['Một phần năng lượng thành nhiệt do ma sát, lực cản', 'Năng lượng tự biến mất', 'Bé nặng thêm', 'Trái Đất ngừng hút'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Bảo toàn năng lượng',
          questions: [
            { id: 'q48_k1', q: 'Thả bóng tennis từ độ cao 1 m, bóng nảy lên:', options: ['Thấp hơn 1 m', 'Đúng 1 m', 'Cao hơn 1 m', 'Không nảy lên'], answer: 0 },
            {
              id: 'q48_k2',
              q: 'Bóng không nảy lại độ cao ban đầu, định luật bảo toàn năng lượng:',
              options: ['Vẫn đúng, một phần năng lượng thành nhiệt và âm', 'Không còn đúng', 'Bị sai', 'Chỉ đúng ban đêm'],
              answer: 0
            },
            { id: 'q48_k3', q: 'Năng lượng toàn phần của quả bóng luôn được:', options: ['Bảo toàn', 'Tăng thêm', 'Mất đi', 'Tạo ra thêm'], answer: 0 }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Thí nghiệm chuyển hoá',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'energyConvert',
          title: 'Phòng thí nghiệm: bóng, con lắc, xích đu, thiết bị',
          intro: 'Thả bóng và xem **các cột năng lượng** thay đổi, làm thí nghiệm **hai con lắc**, đẩy **xích đu**, rồi xem các **thiết bị** chuyển hoá năng lượng!',
          tasks: [
            { k: 'bounce', t: 'Thả **quả bóng** nảy' },
            { k: 'pendulum', t: 'Làm thí nghiệm **hai con lắc**' },
            { k: 'swing', t: 'Đẩy **xích đu** khi nó lên thấp dần' },
            { k: 'devices', t: 'Xem **3 thiết bị** chuyển hoá năng lượng' }
          ],
          questions: [
            {
              id: 'q48_lab1',
              q: 'Khi quả bóng rơi xuống, năng lượng chuyển hoá:',
              options: ['Thế năng → động năng', 'Động năng → thế năng', 'Điện năng → quang năng', 'Âm → nhiệt'],
              answer: 0
            },
            {
              id: 'q48_lab2',
              q: 'Cột "Nhiệt + âm" tăng dần sau mỗi lần bóng chạm đất, chứng tỏ:',
              options: ['Năng lượng chuyển sang dạng khác, không mất đi', 'Năng lượng tự sinh ra', 'Bóng nặng thêm', 'Mặt đất lạnh đi'],
              answer: 0
            }
          ],
          outro: 'Năng lượng luôn được **bảo toàn**: chỉ **chuyển hoá** hoặc **truyền** đi, không tự sinh ra hay mất đi.'
        }
      ]
    },
    {
      key: 'v2_toy',
      name: 'Đồ chơi ống chỉ',
      sub: 'Tự làm đồ chơi',
      icon: '🧵',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Đồ chơi ống chỉ lăn',
          slides: [
            {
              art: 'spoolToy',
              cap: 'Hình 48.4: Cách làm đồ chơi ống chỉ lăn',
              title: '🧵 Ống chỉ biết lăn',
              text: 'Luồn **dây cao su** qua lõi **ống chỉ**, một đầu giữ bằng que tăm, đầu kia quấn quanh **bút chì**. Vặn bút chì để **xoắn dây cao su**, đặt ống chỉ xuống rồi thả tay: ống chỉ **lăn đi**! Năng lượng dự trữ trong dây cao su bị xoắn đã **chuyển hoá thành động năng**. Muốn ống chỉ lăn **xa hơn**: vặn **nhiều vòng hơn**.',
              ask: { id: 'q48_spool', q: 'Muốn ống chỉ lăn xa hơn, em nên:', options: ['Vặn bút chì nhiều vòng hơn', 'Vặn ít vòng hơn', 'Cắt dây cao su', 'Bôi keo vào ống chỉ'], answer: 0 }
            }
          ]
        },
        {
          type: 'order',
          id: 'q48_order',
          title: 'Sắp xếp các bước làm ống chỉ lăn',
          intro: 'Kéo các bước theo đúng thứ tự.',
          items: ['🧵 Quấn dây cao su quanh que tăm, luồn qua lõi ống chỉ', '🩹 Dán băng dính giữ que tăm vào ống chỉ', '✏️ Luồn dây qua vòng đệm, quấn quanh bút chì', '🔄 Vặn bút chì để xoắn dây cao su', '🖐️ Đặt ống chỉ xuống mặt phẳng rồi thả tay'],
          outro: 'Thử làm thật ở nhà với bố mẹ nhé!'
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
              id: 'q48_c1',
              q: 'Bóng được ném lên cao, khi bóng đi lên:',
              options: ['Động năng → thế năng', 'Thế năng → động năng', 'Nhiệt năng → âm', 'Quang năng → điện năng'],
              answer: 0
            },
            { id: 'q48_c2', q: 'Đèn pin bật sáng chuyển hoá điện năng thành:', options: ['Quang năng và nhiệt năng', 'Thế năng', 'Hoá năng', 'Năng lượng âm'], answer: 0 },
            { id: 'q48_c3', q: 'Quạt điện chuyển hoá điện năng chủ yếu thành:', options: ['Động năng', 'Quang năng', 'Hoá năng', 'Thế năng'], answer: 0 },
            { id: 'q48_c4', q: 'Hoá năng trong que diêm khi cọ xát chuyển thành:', options: ['Nhiệt năng và quang năng', 'Thế năng', 'Điện năng', 'Động năng'], answer: 0 },
            {
              id: 'q48_c5',
              q: 'Định luật bảo toàn năng lượng: năng lượng không tự sinh ra hoặc tự mất đi mà chỉ:',
              options: ['Chuyển hoá từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác', 'Tăng lên mãi', 'Biến mất dần', 'Đứng yên'],
              answer: 0
            },
            {
              id: 'q48_c6',
              q: 'Quả cầu (1) không lên đúng tới A vì:',
              options: ['Một phần năng lượng thành nhiệt do ma sát, lực cản', 'Năng lượng tự mất', 'Quả cầu bị nhẹ đi', 'Dây bị đứt'],
              answer: 0
            },
            { id: 'q48_c7', q: 'Vỗ tay nghe tiếng: động năng chuyển hoá thành:', options: ['Năng lượng âm (và nhiệt)', 'Quang năng', 'Điện năng', 'Hoá năng'], answer: 0 },
            { id: 'q48_c8', q: 'Xăng, dầu đốt cháy trong động cơ xe máy chuyển thành:', options: ['Nhiệt năng và động năng', 'Quang năng', 'Thế năng', 'Hoá năng'], answer: 0 },
            { id: 'q48_c9', q: 'Quả bóng đang được giữ yên trên cao có:', options: ['Thế năng', 'Động năng', 'Năng lượng âm', 'Quang năng'], answer: 0 },
            {
              id: 'q48_c10',
              q: 'Mẹ đẩy xích đu để:',
              options: ['Bù phần năng lượng chuyển thành nhiệt', 'Tạo ra năng lượng từ không', 'Làm xích đu nặng hơn', 'Làm xích đu chậm lại'],
              answer: 0
            },
            { id: 'q48_c11', q: 'Ống chỉ lăn được nhờ năng lượng của:', options: ['Dây cao su bị xoắn', 'Ánh sáng', 'Âm thanh', 'Nam châm'], answer: 0 },
            { id: 'q48_c12', q: 'Năng lượng toàn phần của quả bóng trong quá trình chuyển động:', options: ['Luôn được bảo toàn', 'Tăng lên', 'Mất đi', 'Bằng 0'], answer: 0 }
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
            ['Bóng đi lên', 'Động năng → thế năng'],
            ['Bóng rơi xuống', 'Thế năng → động năng'],
            ['Xoa tay', 'Động năng → nhiệt'],
            ['Đèn pin', 'Điện → quang'],
            ['Bảo toàn', 'Không tự sinh, không tự mất'],
            ['Đẩy xích đu', 'Bù năng lượng']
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
          title: 'Vẽ chuyển hoá năng lượng',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'ball',
              name: '🏀 Quả bóng nảy',
              hint: 'Vẽ đường đi của quả bóng nảy thấp dần trên sàn.',
              shapes: [{ l: [100, 500, 900, 500] }, { c: [180, 150, 30] }, { p: 'M180 180 Q250 400 300 500 Q400 200 500 500 Q570 330 640 500 Q690 420 740 500' }]
            },
            {
              id: 'swing',
              name: '🎠 Xích đu',
              hint: 'Vẽ khung xích đu và em bé đang đung đưa.',
              shapes: [{ l: [300, 100, 700, 100] }, { l: [320, 100, 260, 520] }, { l: [680, 100, 740, 520] }, { l: [480, 100, 420, 380] }, { l: [520, 100, 460, 380] }, { b: [400, 380, 90, 16] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: {
            id: 'q48_c1_draw',
            q: 'Bóng được ném lên cao, khi bóng đi lên:',
            options: ['Động năng → thế năng', 'Thế năng → động năng', 'Nhiệt năng → âm', 'Quang năng → điện năng'],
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
          title: 'Thẻ ghi nhớ Bài 48',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c48_0', f: 'Năng lượng có thể chuyển hoá như thế nào?', b: 'Từ dạng này sang dạng khác, từ vật này sang vật khác' },
            {
              id: 'c48_1',
              f: 'Phát biểu định luật bảo toàn năng lượng?',
              b: 'Năng lượng không tự sinh ra hoặc tự mất đi mà chỉ chuyển hoá từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác'
            },
            { id: 'c48_2', f: 'Vì sao bóng nảy thấp dần?', b: 'Mỗi lần chạm đất, một phần năng lượng thành nhiệt năng và năng lượng âm' },
            { id: 'c48_3', f: 'Ví dụ thiết bị biến điện năng thành nhiều dạng?', b: 'Máy sấy tóc: nhiệt năng, động năng, năng lượng âm' }
          ]
        }
      ]
    }
  ]
};
