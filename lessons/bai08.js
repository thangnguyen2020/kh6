/* BÀI 8. ĐO NHIỆT ĐỘ – SGK KHTN 6 (Kết nối tri thức), trang 24–27
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai08 = {
  id: 'bai08',
  num: 8,
  title: 'Đo nhiệt độ',
  chapter: 'Chương I',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 24–27',
  goals: ['Lấy được ví dụ chứng tỏ giác quan có thể cảm nhận sai.', 'Phát biểu được: Nhiệt độ là số đo độ "nóng", "lạnh" của vật.', 'Nêu được cách xác định nhiệt độ trong thang nhiệt độ Xen-xi-út.', 'Nêu được sự nở vì nhiệt của chất lỏng là cơ sở để đo nhiệt độ.', 'Đo được nhiệt độ bằng nhiệt kế; ước lượng được nhiệt độ trong trường hợp đơn giản.'],
  badge: { id: 'b08', icon: '🌡️', name: 'Thám tử nhiệt độ', desc: 'Hoàn thành [[5]] chặng chính của Bài 8' },
  stages: [
    {
      key: 'v2_sense',
      name: 'Tay có đáng tin không?',
      sub: 'Cảm giác nóng lạnh và nhiệt độ',
      icon: '🖐️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Thí nghiệm ba bình nước',
          slides: [
            {
              art: 'bowls',
              opt: { phase: 1 },
              cap: 'Bước 1: nhúng hai tay vào nước lạnh và nước ấm',
              title: '🧪 Làm thử nhé',
              text: 'Chào {name}! Nhúng **tay trái** vào bình **nước lạnh**, **tay phải** vào bình **nước ấm** trong một lúc. Sau đó rút hai tay ra, cùng nhúng vào bình **nước nguội** ở giữa.',
              ask: {
                id: 'q08_hand_l',
                q: 'Khi nhúng vào bình nước nguội, **tay trái** (vừa ở nước lạnh) cảm thấy thế nào?',
                options: ['Thấy ấm', 'Thấy lạnh', 'Không thấy gì', 'Thấy đau'],
                answer: 0,
                explain: 'Tay trái vừa ở nước lạnh nên nước nguội làm nó thấy ấm.'
              }
            },
            {
              art: 'bowls',
              opt: { phase: 2 },
              cap: 'Bước 2: cùng một bình nước nguội, hai tay cảm thấy khác nhau',
              title: '🤔 Cảm giác có thể sai',
              text: 'Cùng một bình nước nguội mà **tay trái thấy ấm**, **tay phải thấy lạnh**! Vậy cảm giác nóng, lạnh của tay **có thể sai**. Muốn biết chính xác, ta phải **đo**.',
              remember: 'Giác quan của chúng ta có thể cảm nhận **sai** về nóng, lạnh.',
              ask: {
                id: 'q08_hand_c',
                q: 'Thí nghiệm này cho thấy điều gì?',
                options: ['Cảm giác nóng, lạnh của tay có thể sai', 'Tay trái nóng hơn tay phải', 'Nước nguội lúc nóng lúc lạnh', 'Không cần đo nhiệt độ'],
                answer: 0
              }
            },
            {
              art: 'thermoGauge',
              opt: { v: 37, min: 0, max: 50 },
              cap: 'Nhiệt kế chỉ 37 °C',
              title: '🌡️ Nhiệt độ là gì?',
              text: 'Để xác định mức độ nóng, lạnh của vật, người ta dùng **nhiệt độ**. **Nhiệt độ là số đo độ “nóng”, “lạnh” của vật.** Vật càng nóng thì nhiệt độ càng cao.',
              ask: { id: 'q08_def2', q: 'Nhiệt độ là gì?', options: ['Số đo độ nóng, lạnh của vật', 'Số đo độ dài của vật', 'Số đo lượng chất của vật', 'Thời gian vật nóng lên'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_scale',
      name: 'Thang nhiệt độ Xen-xi-út',
      sub: '0 °C, 100 °C và nhiệt độ âm',
      icon: '🌡️',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Thang nhiệt độ',
          slides: [
            {
              art: 'celsius',
              cap: 'Nước đá đang tan: 0 °C. Hơi nước đang sôi: 100 °C',
              title: '📏 Thang Xen-xi-út (năm 1742)',
              text: 'Năm [[1742]], nhà khoa học Xen-xi-út chia khoảng giữa nhiệt độ **nước đá đang tan** và **hơi nước đang sôi** thành [[100]] phần bằng nhau, mỗi phần là [[1 °C]]. Đơn vị đo nhiệt độ thường dùng ở nước ta là **độ C**, kí hiệu **°C**.',
              points: ['Nước đá đang tan: [[0 °C]]', 'Hơi nước đang sôi: [[100 °C]]', 'Thấp hơn [[0 °C]] gọi là **nhiệt độ âm**'],
              ask: {
                id: 'q08_ice2',
                q: 'Trong thang Xen-xi-út, nước đá đang tan và hơi nước đang sôi là bao nhiêu?',
                options: ['[[0 °C]] và [[100 °C]]', '[[32 °C]] và [[212 °C]]', '[[10 °C]] và [[90 °C]]', '[[0 °C]] và [[37 °C]]'],
                answer: 0
              }
            },
            {
              art: 'tempLadder',
              cap: 'Một số nhiệt độ theo thang Xen-xi-út',
              title: '🔥❄️ Từ rất lạnh đến rất nóng',
              text: 'Nơi lạnh nhất Trái Đất từng đo được [[−89 °C]] ở Nam Cực. Thân nhiệt người khoảng [[37 °C]]. Sa mạc Lút nóng tới [[71 °C]], ngọn nến [[1027 °C]], bề mặt Mặt Trời [[5500 °C]]!',
              ask: { id: 'q08_body2', q: 'Thân nhiệt (nhiệt độ cơ thể) người bình thường khoảng bao nhiêu?', options: ['[[37 °C]]', '[[27 °C]]', '[[71 °C]]', '[[0 °C]]'], answer: 0 }
            },
            {
              art: 'celsius',
              cap: 'Nhìn hơi nước bốc lên, ta đoán nước đang nóng',
              title: '🤔 Ước lượng nhiệt độ',
              text: 'Trước khi đo, ta nên **ước lượng** nhiệt độ. Ví dụ nhìn hơi nước bốc lên từ cốc, ta biết nước đang **nóng**, cần cẩn thận kẻo bỏng, và chọn nhiệt kế có giới hạn đo phù hợp.',
              points: ['Pha nước tắm cho em bé: ước lượng nước ấm vừa phải.', 'Uống sữa nóng: ước lượng để không bị bỏng lưỡi.'],
              ask: {
                id: 'q08_est',
                q: 'Ước lượng nhiệt độ trước khi đo có ích lợi gì?',
                options: ['Tránh bị bỏng và chọn được nhiệt kế phù hợp', 'Không cần đo nữa', 'Làm nước nóng nhanh hơn', 'Không có ích lợi gì'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Chọn nhiệt độ phù hợp (Hình [[8.2]])',
          intro: 'Chọn một trong các nhiệt độ [[0 °C]], [[5 °C]], [[36,5 °C]], [[327 °C]] cho mỗi trường hợp.',
          materials: ['0 °C', '5 °C', '36,5 °C', '327 °C'],
          items: [
            { name: 'Nước chanh đá', icon: '🍋', answer: '5 °C' },
            { name: 'Chì nóng chảy', icon: '🔥', answer: '327 °C' },
            { name: 'Đo thân nhiệt', icon: '🤒', answer: '36,5 °C' },
            { name: 'Nước đá', icon: '🧊', answer: '0 °C' }
          ],
          outro: 'Chính xác! Nước đá đang tan là [[0 °C]], thân nhiệt khoảng [[36,5 – 37 °C]].'
        }
      ]
    },
    {
      key: 'v2_tools',
      name: 'Nhiệt kế',
      sub: 'Chất lỏng nở vì nhiệt, các loại nhiệt kế',
      icon: '🧪',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Dụng cụ đo nhiệt độ',
          slides: [
            {
              art: 'expand',
              cap: 'Thí nghiệm Hình 8.4',
              title: '🔬 Chất lỏng nở vì nhiệt',
              text: 'Đặt bình đựng chất lỏng màu vào chậu nước nóng: mực chất lỏng trong ống **dâng lên**. Chất lỏng **nở ra khi nóng lên**, nhiệt độ càng cao thì nở ra càng nhiều. Hiện tượng này dùng để chế tạo **nhiệt kế**.',
              ask: {
                id: 'q08_base2',
                q: 'Nhiệt kế chất lỏng được chế tạo dựa trên hiện tượng nào?',
                options: ['Sự nở vì nhiệt của chất lỏng', 'Sự bay hơi của chất lỏng', 'Sự đổi màu của chất lỏng', 'Sự đông đặc'],
                answer: 0
              }
            },
            {
              arts: [
                { art: 'thermoLab', cap: 'a) Nhiệt kế rượu (phòng thí nghiệm)' },
                { art: 'thermoRoom', cap: 'c) Nhiệt kế đo nhiệt độ phòng' },
                { art: 'thermoIR', cap: 'd) Nhiệt kế hồng ngoại' }
              ],
              title: '🌡️ Các loại nhiệt kế (Hình 8.5)',
              text: 'Dụng cụ đo nhiệt độ gọi là **nhiệt kế**. Tuỳ mục đích sử dụng và giới hạn nhiệt độ muốn đo, người ta chế tạo nhiều loại nhiệt kế khác nhau.',
              ask: {
                id: 'q08_tool2',
                q: 'Nhiệt kế hồng ngoại thường dùng để đo gì?',
                options: ['Nhiệt độ cơ thể, thức ăn', 'Nhiệt độ bề mặt Mặt Trời', 'Thời gian chạy', 'Độ dài bàn học'],
                answer: 0
              }
            },
            {
              arts: [
                { art: 'thermoMed', cap: 'b) Nhiệt kế y tế thuỷ ngân' },
                { art: 'thermoDigital', cap: 'Nhiệt kế y tế điện tử' },
                { art: 'thermoStrip', cap: 'Nhiệt kế đổi màu' }
              ],
              title: '🤒 Nhiệt kế đo thân nhiệt',
              text: '**Nhiệt kế y tế** đo được từ [[35 °C]] đến [[42 °C]], dùng để đo thân nhiệt. Ngoài ra còn có nhiệt kế y tế **điện tử**, nhiệt kế **đổi màu** dán trán, nhiệt kế **hiện số**.',
              ask: {
                id: 'q08_med_range',
                q: 'Vì sao không dùng nhiệt kế y tế để đo nước đang sôi?',
                options: ['Vì nó chỉ đo được tới khoảng [[42 °C]]', 'Vì nó quá nhỏ', 'Vì nó không có số', 'Vì nước sôi không nóng'],
                answer: 0,
                explain: 'Nước sôi [[100 °C]] vượt quá giới hạn đo, nhiệt kế sẽ hỏng.'
              }
            }
          ]
        },
        {
          type: 'thermo',
          title: 'Chất lỏng nở vì nhiệt',
          intro: 'Nhiệt kế hoạt động nhờ **sự nở vì nhiệt của chất lỏng**: nóng lên thì chất lỏng nở ra, cột chất lỏng dâng cao.',
          min: 0,
          max: 50,
          minor: 1,
          major: 10,
          start: 20,
          expand: 'Thấy chưa! **Chất lỏng nở ra khi nóng lên**, nhiệt độ càng cao thì nở ra càng nhiều. Giờ tập đọc nhiệt kế nhé!',
          read: [25, 37, 18, 42],
          outro: 'Giỏi lắm! Dụng cụ đo nhiệt độ gọi là **nhiệt kế**. Đơn vị đo nhiệt độ thường dùng ở nước ta là **độ C**, kí hiệu **°C**.'
        }
      ]
    },
    {
      key: 'v2_use',
      name: 'Dùng nhiệt kế y tế',
      sub: 'Các bước đo và thao tác sai',
      icon: '🤒',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Cách dùng nhiệt kế y tế',
          slides: [
            {
              art: 'thermoMed',
              cap: 'Nhiệt kế y tế thuỷ ngân',
              title: '🧻 Nhiệt kế y tế thuỷ ngân: 4 bước',
              text: 'Làm đúng [[4]] bước sau:',
              points: ['Bước [[1]]: Dùng bông y tế **lau sạch** thân và bầu nhiệt kế.', 'Bước [[2]]: **Vẩy mạnh** cho thuỷ ngân tụt xuống.', 'Bước [[3]]: Tay phải cầm thân nhiệt kế, đặt bầu vào **nách trái**, kẹp tay lại.', 'Bước [[4]]: Chờ khoảng [[2 – 3]] phút, lấy ra **đọc nhiệt độ**.'],
              remember: 'Thuỷ ngân là chất độc. Nếu làm vỡ nhiệt kế, **đừng sờ** vào thuỷ ngân hay mảnh thuỷ tinh, báo ngay cho thầy cô.',
              ask: { id: 'q08_wait2', q: 'Kẹp nhiệt kế y tế thuỷ ngân ở nách khoảng bao lâu?', options: ['[[2 – 3]] phút', '[[10]] giây', '[[15]] phút', '[[1]] giờ'], answer: 0 }
            },
            {
              art: 'thermoDigital',
              cap: 'Nhiệt kế y tế điện tử',
              title: '📟 Nhiệt kế y tế điện tử: 5 bước',
              text: 'Nhiệt kế điện tử dùng như sau:',
              points: ['Lau sạch đầu kim loại.', 'Bấm nút khởi động.', 'Đặt đầu kim loại xuống lưỡi.', 'Chờ tín hiệu **“bíp”**, rút ra đọc nhiệt độ.', 'Tắt nút khởi động.'],
              ask: {
                id: 'q08_beep',
                q: 'Nhiệt kế y tế điện tử: khi nào rút ra đọc nhiệt độ?',
                options: ['Khi có tín hiệu “bíp”', 'Ngay khi bấm nút', 'Sau [[1]] giờ', 'Khi màn hình tắt'],
                answer: 0
              }
            },
            {
              art: 'thermoWrong',
              opt: { kind: 'grip' },
              cap: 'Tình huống c)',
              title: '❌ Thao tác sai: nắm chặt bầu',
              text: 'Dùng tay **nắm chặt bầu nhiệt kế** là **sai**: hơi ấm của tay làm thay đổi số chỉ. Khi đọc kết quả, tránh cầm vào bầu nhiệt kế.',
              ask: {
                id: 'q08_grip',
                q: 'Vì sao không được nắm chặt bầu nhiệt kế khi đo?',
                options: ['Vì nhiệt của tay làm sai kết quả', 'Vì bầu nhiệt kế rất bẩn', 'Vì sẽ làm nhiệt kế nhẹ đi', 'Không sao cả'],
                answer: 0
              }
            },
            {
              art: 'thermoWrong',
              opt: { kind: 'wait' },
              cap: 'Tình huống b)',
              title: '❌ Thao tác sai: đợi lâu mới đọc',
              text: 'Lấy nhiệt kế ra rồi **đợi một lúc lâu** mới đọc là **sai**: nhiệt kế thay đổi theo không khí bên ngoài. Phải **đọc ngay**.',
              ask: { id: 'q08_wait3', q: 'Lấy nhiệt kế ra khỏi chỗ cần đo, khi nào đọc kết quả?', options: ['Đọc ngay', 'Đợi [[10]] phút', 'Để qua đêm', 'Lúc nào cũng được'], answer: 0 }
            },
            {
              art: 'thermoWrong',
              opt: { kind: 'shake' },
              cap: 'Tình huống a)',
              title: '✅ Vẩy mạnh trước khi đo thì sao?',
              text: 'Với nhiệt kế y tế **thuỷ ngân**, vẩy mạnh trước khi đo là **đúng** (Bước [[2]]) để thuỷ ngân tụt xuống. Nhưng phải **cẩn thận**, tránh va vào đồ vật kẻo vỡ.',
              ask: {
                id: 'q08_shake',
                q: 'Vẩy mạnh nhiệt kế y tế thuỷ ngân trước khi đo là:',
                options: ['Đúng, nhưng phải cẩn thận tránh va chạm', 'Sai hoàn toàn', 'Không cần thiết', 'Làm nhiệt kế nóng lên'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'order',
          id: 'q08_steps',
          title: 'Dùng nhiệt kế y tế thuỷ ngân',
          intro: 'Sắp xếp [[4]] bước đo thân nhiệt cho đúng thứ tự.',
          items: ['🧻 Lau sạch thân và bầu nhiệt kế', '👋 Vẩy mạnh cho thuỷ ngân tụt xuống', '💪 Đặt bầu nhiệt kế vào nách trái, kẹp tay lại', '⏱️ Chờ [[2 – 3]] phút, lấy ra đọc nhiệt độ'],
          outro: 'Lưu ý: Thuỷ ngân là chất độc dễ bay hơi. Nếu làm vỡ nhiệt kế, **đừng sờ** vào thuỷ ngân hay mảnh thuỷ tinh, báo ngay cho thầy cô.'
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
            { id: 'q08_ice', q: 'Nước đá đang tan có nhiệt độ bao nhiêu?', options: ['[[0 °C]]', '[[10 °C]]', '[[100 °C]]', '[[−10 °C]]'], answer: 0 },
            { id: 'q08_boil', q: 'Hơi nước đang sôi có nhiệt độ bao nhiêu (thang Xen-xi-út)?', options: ['[[50 °C]]', '[[90 °C]]', '[[100 °C]]', '[[212 °C]]'], answer: 2 },
            { id: 'q08_parts', q: 'Xen-xi-út chia khoảng giữa nước đá tan và nước sôi thành bao nhiêu phần?', options: ['[[10]]', '[[50]]', '[[100]]', '[[180]]'], answer: 2 },
            { id: 'q08_year', q: 'Thang nhiệt độ Xen-xi-út ra đời năm nào?', options: ['[[1742]]', '[[1701]]', '[[1969]]', '[[1800]]'], answer: 0 },
            { id: 'q08_body', q: 'Thân nhiệt người bình thường khoảng:', options: ['[[27 °C]]', '[[37 °C]]', '[[47 °C]]', '[[71 °C]]'], answer: 1 },
            { id: 'q08_cold', q: 'Nhiệt độ tự nhiên thấp nhất trên Trái Đất (Nam Cực):', options: ['[[−89 °C]]', '[[−8 °C]]', '[[0 °C]]', '[[−189 °C]]'], answer: 0 },
            { id: 'q08_lut', q: 'Sa mạc Lút ở I-ran, nơi nóng nhất Trái Đất:', options: ['[[37 °C]]', '[[50 °C]]', '[[71 °C]]', '[[100 °C]]'], answer: 2 },
            { id: 'q08_sun', q: 'Nhiệt độ tại bề mặt Mặt Trời:', options: ['[[550 °C]]', '[[5500 °C]]', '[[1027 °C]]', '[[55000 °C]]'], answer: 1 },
            { id: 'q08_candle', q: 'Nhiệt độ cao nhất của một ngọn nến:', options: ['[[100 °C]]', '[[327 °C]]', '[[1027 °C]]', '[[5500 °C]]'], answer: 2 },
            { id: 'q08_wait', q: 'Đặt nhiệt kế y tế thuỷ ngân ở nách, chờ bao lâu?', options: ['[[10]] giây', '[[2 – 3]] phút', '[[10]] phút', '[[1]] giờ'], answer: 1 },
            { id: 'q08_tool', q: 'Dụng cụ đo nhiệt độ gọi là gì?', options: ['Nhiệt kế', 'Đồng hồ', 'Lực kế', 'Thước'], answer: 0 },
            {
              id: 'q08_base',
              q: 'Nhiệt kế chất lỏng hoạt động dựa trên hiện tượng nào?',
              options: ['Sự nở vì nhiệt của chất lỏng', 'Chất lỏng đổi màu', 'Chất lỏng bay hơi', 'Chất lỏng đông đặc'],
              answer: 0
            },
            {
              id: 'q08_wrong1',
              q: 'Thao tác nào **sai** khi dùng nhiệt kế?',
              options: ['Dùng tay nắm chặt bầu nhiệt kế', 'Lau sạch nhiệt kế trước khi đo', 'Đặt bầu nhiệt kế vào nách', 'Chờ [[2 – 3]] phút rồi đọc'],
              answer: 0,
              explain: 'Nắm chặt bầu nhiệt kế thì nhiệt của tay làm sai kết quả.'
            },
            {
              id: 'q08_wrong2',
              q: 'Thao tác nào **sai**?',
              options: ['Lấy nhiệt kế ra, đợi một lúc lâu sau mới đọc', 'Đọc ngay khi lấy nhiệt kế ra', 'Vẩy nhiệt kế cẩn thận, tránh va chạm', 'Lau sạch bầu nhiệt kế'],
              answer: 0,
              explain: 'Đợi lâu thì nhiệt độ của nhiệt kế thay đổi theo không khí, kết quả sẽ sai.'
            },
            {
              id: 'q08_digital',
              q: 'Nhiệt kế y tế điện tử: khi nào rút ra đọc nhiệt độ?',
              options: ['Khi có tín hiệu "bíp"', 'Ngay khi bấm nút', 'Sau [[1]] giờ', 'Khi màn hình tắt'],
              answer: 0
            }
          ]
        }
      ]
    },
    {
      key: 'v2_numbers',
      bonus: true,
      name: 'Nóng lạnh kỷ lục',
      sub: 'Phân loại và thang độ F',
      icon: '🔥',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Em có biết?',
          slides: [
            {
              art: 'thermoGauge',
              opt: { v: 98.6, min: 30, max: 220, step: 10, every: 3, col: '#e23b3b' },
              cap: 'Thang Fa-ren-hai (°F)',
              title: '🇺🇸 Độ Fa-ren-hai',
              text: 'Ở các nước nói tiếng Anh, người ta dùng độ **Fa-ren-hai**, kí hiệu **°F**. Nước đá đang tan là [[32 °F]], hơi nước đang sôi là [[212 °F]]. Đổi: [[t(°F) = t(°C) × 1,8 + 32]].',
              ask: { id: 'q08_f', q: 'Hơi nước đang sôi là bao nhiêu độ Fa-ren-hai?', options: ['[[212 °F]]', '[[100 °F]]', '[[32 °F]]', '[[180 °F]]'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Lạnh hay nóng hơn cơ thể em?',
          intro: 'Thân nhiệt khoảng [[37 °C]]. Kéo từng thứ vào thùng **thấp hơn** hoặc **cao hơn** [[37 °C]].',
          bins: [{ id: 'duoi', icon: '❄️', name: 'Thấp hơn [[37 °C]]' }, { id: 'tren', icon: '🔥', name: 'Cao hơn [[37 °C]]' }],
          items: [
            { icon: '🐧', name: 'Nam Cực −89 °C', bin: 'duoi' },
            { icon: '🧊', name: 'Nước đá tan 0 °C', bin: 'duoi' },
            { icon: '🍋', name: 'Nước chanh đá 5 °C', bin: 'duoi' },
            { icon: '🏜️', name: 'Sa mạc Lút 71 °C', bin: 'tren' },
            { icon: '🔩', name: 'Chì nóng chảy 327 °C', bin: 'tren' },
            { icon: '🕯️', name: 'Ngọn nến 1027 °C', bin: 'tren' },
            { icon: '☀️', name: 'Mặt Trời 5500 °C', bin: 'tren' }
          ],
          outro: 'Nhớ nhé: nước đá đang tan là [[0 °C]], nước sôi là [[100 °C]]. Thấp hơn [[0 °C]] là **nhiệt độ âm**.'
        }
      ]
    },
    {
      key: 'v2_draw',
      bonus: true,
      name: 'Góc họa sĩ',
      sub: 'Tô nhiệt kế và ba bình nước',
      icon: '🎨',
      minutes: 5,
      steps: [
        {
          type: 'draw',
          title: 'Hoạ sĩ nhiệt kế',
          intro: 'Chọn một tranh để tô nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'thermo',
              name: '🌡️ Nhiệt kế',
              hint: 'Tô màu đỏ cho cột chất lỏng dâng tới vạch [[37 °C]], thân nhiệt của em!',
              shapes: [
                { b: [440, 60, 80, 560] },
                { c: [480, 650, 50] },
                { l: [520, 580, 560, 580] },
                { t: [600, 588, '0', 28] },
                { l: [520, 470, 560, 470] },
                { t: [610, 478, '10', 28] },
                { l: [520, 360, 560, 360] },
                { t: [610, 368, '20', 28] },
                { l: [520, 250, 560, 250] },
                { t: [610, 258, '30', 28] },
                { l: [520, 173, 545, 173] },
                { t: [610, 181, '37', 28] },
                { l: [520, 140, 560, 140] },
                { t: [610, 148, '40', 28] },
                { t: [700, 100, '°C', 32] }
              ]
            },
            {
              id: 'hands',
              name: '🖐️ Thí nghiệm hai bàn tay',
              hint: 'Tô bình nước lạnh màu xanh, nước ấm màu đỏ, nước nguội màu vàng.',
              shapes: [{ b: [60, 260, 240, 300, 'Nước lạnh'] }, { b: [360, 260, 240, 300, 'Nước nguội'] }, { b: [660, 260, 240, 300, 'Nước ấm'] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ một vật rất nóng và một vật rất lạnh.' }
          ],
          after: { id: 'q08_def', q: 'Nhiệt độ là gì?', options: ['Số đo mức độ nóng, lạnh của vật', 'Độ dài của vật', 'Khối lượng của vật', 'Thời gian đun nóng'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 8',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c08_def', f: 'Nhiệt độ là gì?', b: 'Số đo mức độ nóng, lạnh của một vật' },
            { id: 'c08_unit', f: 'Đơn vị đo nhiệt độ thường dùng ở nước ta?', b: 'Độ C, kí hiệu **°C**' },
            { id: 'c08_scale', f: 'Thang Xen-xi-út: nước đá tan? nước sôi?', b: '[[0 °C]] và [[100 °C]], chia [[100]] phần' },
            { id: 'c08_year', f: 'Xen-xi-út đề nghị thang nhiệt độ năm nào?', b: '[[1742]]' },
            { id: 'c08_neg', f: 'Nhiệt độ âm là gì?', b: 'Nhiệt độ thấp hơn [[0 °C]]' },
            { id: 'c08_base', f: 'Cơ sở để chế tạo nhiệt kế chất lỏng?', b: 'Sự nở vì nhiệt của chất lỏng' },
            { id: 'c08_body', f: 'Thân nhiệt người?', b: 'Khoảng [[37 °C]]' },
            { id: 'c08_records', f: 'Nam Cực / Sa mạc Lút / Mặt Trời?', b: '[[−89 °C]] / [[71 °C]] / [[5500 °C]]' },
            { id: 'c08_steps', f: '[[4]] bước dùng nhiệt kế y tế thuỷ ngân?', b: 'Lau sạch → Vẩy mạnh → Kẹp nách trái → Chờ [[2 – 3]] phút rồi đọc' },
            { id: 'c08_hg', f: 'Làm vỡ nhiệt kế thuỷ ngân thì sao?', b: 'Không sờ vào thuỷ ngân và mảnh thuỷ tinh, báo ngay cho thầy cô' },
            { id: 'c08_hands', f: 'Thí nghiệm hai bàn tay cho thấy gì?', b: 'Cảm giác nóng, lạnh của tay có thể sai' }
          ]
        }
      ]
    }
  ]
};
