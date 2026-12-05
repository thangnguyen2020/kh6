/* BÀI 2. AN TOÀN TRONG PHÒNG THỰC HÀNH – SGK KHTN 6 (Kết nối tri thức), trang 11–12
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai02 = {
  id: 'bai02',
  num: 2,
  title: 'An toàn trong phòng thực hành',
  chapter: 'Chương I',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 11–12',
  goals: ['Nêu được các quy định an toàn khi học trong phòng thực hành.', 'Phân biệt được các kí hiệu cảnh báo trong phòng thực hành.', 'Đọc và phân biệt được các hình ảnh quy định an toàn phòng thực hành.'],
  badge: { id: 'b2', icon: '🥽', name: 'Hiệp sĩ an toàn', desc: 'Hoàn thành [[5]] chặng chính của Bài 2' },
  stages: [
    {
      key: 'v2_risk',
      name: 'Nguy hiểm ở đâu?',
      sub: 'Rủi ro trong phòng thực hành',
      icon: '⚠️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Vì sao phải an toàn?',
          slides: [
            {
              art: 'labGear',
              cap: 'Trang phục khi làm thí nghiệm',
              title: '🧪 Phòng thực hành có gì nguy hiểm?',
              text: 'Chào {name}! Khi làm thí nghiệm, chúng ta tiếp xúc với **nguồn điện, nguồn nhiệt, hoá chất, chất dễ cháy nổ, dụng cụ sắc nhọn, động vật**... Vì thế cần biết các **rủi ro** và **quy định an toàn** để phòng tránh tai nạn.',
              ask: {
                id: 'q2_why',
                q: 'Vì sao cần biết quy định an toàn trong phòng thực hành?',
                options: ['Để phòng tránh tai nạn có thể xảy ra', 'Để làm thí nghiệm nhanh hơn', 'Để không phải học bài', 'Để được chơi đùa'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'labSafety',
          title: 'Thám tử an toàn (Hình 2.1)',
          intro: 'Quan sát các bạn trong phòng thực hành. **Chạm vào những việc không an toàn** nhé!',
          panels: [
            { d: 'sniff', safe: false, why: 'Không được **ngửi** hoặc **nếm** hoá chất, có thể bị ngộ độc.' },
            { d: 'goggles', safe: true, why: 'Bạn đeo **kính bảo vệ** và **găng tay**, rót hoá chất cẩn thận.' },
            { d: 'eat', safe: false, why: 'Không được **ăn uống** trong phòng thí nghiệm.' },
            { d: 'wash', safe: true, why: 'Rửa tay bằng **xà phòng** sau khi làm thí nghiệm.' },
            { d: 'hot', safe: false, why: 'Không dùng **tay** kiểm tra độ nóng của vật đang đun, dễ bị bỏng.' },
            { d: 'label', safe: true, why: 'Đọc kĩ **nhãn** trên lọ hoá chất trước khi dùng.' },
            { d: 'play', safe: false, why: 'Không **đùa nghịch**, dễ làm vỡ dụng cụ thuỷ tinh.' },
            { d: 'clean', safe: true, why: 'Dọn dẹp, cất thiết bị gọn gàng sau khi làm xong.' }
          ],
          tasks: [{ k: 'find', t: 'Tìm đủ **4** việc không an toàn' }],
          questions: [
            {
              id: 'q2_sniff',
              q: 'Có nên ngửi hoặc nếm để tìm hiểu hoá chất không?',
              options: ['Không, rất nguy hiểm', 'Có, để biết mùi vị', 'Chỉ nếm một chút', 'Tuỳ thích'],
              answer: 0
            }
          ]
        }
      ]
    },
    {
      key: 'v2_signs',
      name: 'Kí hiệu cảnh báo',
      sub: 'Hình tam giác vàng',
      icon: '🔺',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Một số kí hiệu cảnh báo (Hình 2.2)',
          slides: [
            {
              art: 'hazardSigns',
              cap: 'Kí hiệu cảnh báo trong phòng thực hành',
              title: '🔺 Đọc kí hiệu cảnh báo',
              text: 'Các kí hiệu cảnh báo thường có **hình tam giác, nền vàng, viền đen** và hình vẽ màu đen bên trong, giúp ta nhận ra **mối nguy hiểm**.',
              points: ['Ngọn lửa: **chất dễ cháy**.', 'Đầu lâu: **chất độc**.', 'Tia chớp: **nguồn điện nguy hiểm**.', 'Dao: **vật sắc nhọn**.', 'Cốc vỡ: **thuỷ tinh dễ vỡ**.', 'Hơi nóng: **nhiệt độ cao**.'],
              ask: { id: 'q2_skull', q: 'Kí hiệu có hình **đầu lâu** cảnh báo điều gì?', options: ['Chất độc', 'Chất dễ cháy', 'Nguồn điện', 'Thuỷ tinh dễ vỡ'], answer: 0 }
            },
            {
              art: 'hazardSigns',
              opt: { only: [0, 2, 5] },
              cap: 'Ba kí hiệu thường gặp',
              title: '🧠 Kí hiệu có gì chung?',
              text: 'Các kí hiệu cảnh báo có điểm chung: **hình tam giác đều**, **viền đen**, **nền vàng**. Gặp kí hiệu này, ta phải **cẩn thận** và làm theo hướng dẫn của thầy cô.',
              ask: { id: 'q2_bolt', q: 'Kí hiệu hình **tia chớp** cảnh báo:', options: ['Nguồn điện nguy hiểm', 'Chất độc', 'Nhiệt độ cao', 'Vật sắc nhọn'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Ghép kí hiệu với ý nghĩa',
          intro: 'Chạm vào từng kí hiệu, rồi chọn **ý nghĩa** đúng.',
          materials: ['Chất dễ cháy', 'Chất độc', 'Nguồn điện nguy hiểm', 'Vật sắc nhọn', 'Nhiệt độ cao'],
          items: [
            { name: 'Tam giác vàng có ngọn lửa', icon: '🔥', answer: 'Chất dễ cháy' },
            { name: 'Tam giác vàng có đầu lâu', icon: '☠️', answer: 'Chất độc' },
            { name: 'Tam giác vàng có tia chớp', icon: '⚡', answer: 'Nguồn điện nguy hiểm' },
            { name: 'Tam giác vàng có con dao', icon: '🔪', answer: 'Vật sắc nhọn' },
            { name: 'Tam giác vàng có làn hơi nóng', icon: '♨️', answer: 'Nhiệt độ cao' }
          ],
          outro: 'Giỏi lắm! Nhớ để ý các kí hiệu cảnh báo trên lọ hoá chất và dụng cụ nhé.'
        }
      ]
    },
    {
      key: 'v2_rules',
      name: 'Quy định an toàn',
      sub: 'Trang phục, thao tác, dọn dẹp',
      icon: '📋',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Một số quy định an toàn',
          slides: [
            {
              art: 'labGear',
              cap: 'Trang phục gọn gàng, đồ bảo hộ',
              title: '🥽 Trước khi làm thí nghiệm',
              text: 'Mặc **trang phục gọn gàng**, buộc tóc cao, đeo **găng tay, khẩu trang, kính bảo vệ mắt** khi cần. Chỉ làm thí nghiệm khi có **người hướng dẫn**.',
              ask: {
                id: 'q2_goggle',
                q: 'Vì sao cần đeo kính bảo vệ mắt, găng tay khi làm thí nghiệm với hoá chất?',
                options: ['Để hoá chất không bắn vào mắt, vào tay', 'Để trông đẹp hơn', 'Để nhìn rõ hơn', 'Để tay ấm hơn'],
                answer: 0
              }
            },
            {
              art: 'hazardSigns',
              opt: { only: [1, 4] },
              cap: 'Cẩn thận với hoá chất và thuỷ tinh',
              title: '🚫 Trong khi làm thí nghiệm',
              text: '**Không** ăn uống, đùa nghịch; **không** ngửi, nếm hoá chất. **Nhận biết** vật liệu nguy hiểm trước khi làm. Thấy nguy hiểm (cháy, vỡ dụng cụ, đổ hoá chất) phải **báo ngay** cho thầy cô.',
              ask: {
                id: 'q2_break',
                q: 'Nếu lỡ làm vỡ ống nghiệm, em nên làm gì?',
                options: ['Báo ngay cho thầy cô', 'Tự nhặt mảnh vỡ bằng tay', 'Giấu đi', 'Tiếp tục làm như không có gì'],
                answer: 0,
                explain: 'Thầy cô sẽ hướng dẫn thu dọn an toàn.'
              }
            },
            {
              art: 'labGear',
              cap: 'Dọn dẹp sau khi làm',
              title: '🧼 Sau khi làm thí nghiệm',
              text: 'Thu gom chất thải để **đúng nơi quy định**, lau dọn chỗ làm việc, sắp xếp dụng cụ gọn gàng, **rửa tay bằng xà phòng**.'
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'An toàn hay không an toàn? (Phiếu học tập)',
          intro: 'Kéo mỗi việc vào đúng cột.',
          bins: [{ id: 'y', icon: '✅', name: 'An toàn' }, { id: 'n', icon: '❌', name: 'Không an toàn' }],
          items: [
            { icon: '👩‍🏫', name: 'Làm theo chỉ dẫn của giáo viên', bin: 'y' },
            { icon: '🏷️', name: 'Đọc kĩ nhãn lọ hoá chất', bin: 'y' },
            { icon: '🧼', name: 'Rửa tay sau khi chạm vào động vật', bin: 'y' },
            { icon: '🧹', name: 'Dọn dẹp, cất thiết bị sau khi làm', bin: 'y' },
            { icon: '✋', name: 'Dùng tay thử độ nóng của vật đang đun', bin: 'n' },
            { icon: '👃', name: 'Ngửi, nếm hoá chất lạ', bin: 'n' },
            { icon: '🍪', name: 'Ăn bánh trong phòng thí nghiệm', bin: 'n' },
            { icon: '🤸', name: 'Chạy nhảy, đùa nghịch', bin: 'n' }
          ],
          outro: 'Tuân thủ nội quy phòng thực hành để tránh những **rủi ro** có thể xảy ra.'
        }
      ]
    },
    {
      key: 'v2_apply',
      name: 'Xử lí tình huống',
      sub: 'Em sẽ làm gì?',
      icon: '🦸',
      minutes: 3,
      steps: [
        {
          type: 'quiz',
          title: 'Em sẽ làm gì?',
          questions: [
            { id: 'q2_s1', q: 'Hoá chất bị đổ tràn ra bàn. Em sẽ:', options: ['Báo ngay cho giáo viên', 'Lấy tay lau đi', 'Ngửi xem là chất gì', 'Bỏ đi chỗ khác'], answer: 0 },
            { id: 'q2_s2', q: 'Trước khi dùng một lọ hoá chất, em cần:', options: ['Đọc kĩ nhãn ghi trên lọ', 'Nếm thử', 'Lắc thật mạnh', 'Đổ ra tay xem'], answer: 0 },
            { id: 'q2_s3', q: 'Làm xong thí nghiệm với cây cỏ, con vật, em cần:', options: ['Rửa tay bằng xà phòng', 'Lau tay vào áo', 'Ăn quà ngay', 'Không cần làm gì'], answer: 0 },
            { id: 'q2_s4', q: 'Bạn có tóc dài vào phòng thực hành cần:', options: ['Buộc tóc cao, gọn gàng', 'Xoã tóc', 'Đội mũ len', 'Không cần chú ý'], answer: 0 }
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
            { id: 'q2_c1', q: 'Kí hiệu cảnh báo thường có hình:', options: ['Tam giác, nền vàng, viền đen', 'Tròn, nền xanh', 'Vuông, nền đỏ', 'Ngôi sao'], answer: 0 },
            { id: 'q2_c2', q: 'Kí hiệu hình ngọn lửa cảnh báo:', options: ['Chất dễ cháy', 'Chất độc', 'Nguồn điện', 'Vật sắc nhọn'], answer: 0 },
            { id: 'q2_c3', q: 'Kí hiệu hình con dao cảnh báo:', options: ['Vật sắc nhọn', 'Thuỷ tinh dễ vỡ', 'Nhiệt độ cao', 'Chất độc'], answer: 0 },
            {
              id: 'q2_c4',
              q: 'Việc nào **an toàn** trong phòng thực hành?',
              options: ['Đeo kính bảo vệ khi làm với hoá chất', 'Ăn uống khi làm thí nghiệm', 'Ngửi hoá chất', 'Đùa nghịch'],
              answer: 0
            },
            { id: 'q2_c5', q: 'Chỉ được tiến hành thí nghiệm khi:', options: ['Có người hướng dẫn', 'Không có ai', 'Đang ăn', 'Trời mưa'], answer: 0 },
            { id: 'q2_c6', q: 'Sau khi làm thí nghiệm, chất thải phải:', options: ['Bỏ đúng nơi quy định', 'Đổ ra cửa sổ', 'Để nguyên trên bàn', 'Mang về nhà'], answer: 0 },
            { id: 'q2_c7', q: 'Không dùng tay thử độ nóng của vật đang đun vì:', options: ['Dễ bị bỏng', 'Tay bị bẩn', 'Vật bị lạnh đi', 'Mất thời gian'], answer: 0 },
            { id: 'q2_c8', q: 'Kí hiệu cảnh báo hình cốc thuỷ tinh vỡ cho biết:', options: ['Thuỷ tinh dễ vỡ', 'Chất độc', 'Nguồn điện', 'Chất dễ cháy'], answer: 0 },
            {
              id: 'q2_c9',
              q: 'Khi thấy có sự cố bất thường (cháy, nổ, vỡ dụng cụ), em cần:',
              options: ['Báo ngay cho giáo viên', 'Tự xử lí một mình', 'Giữ im lặng', 'Chạy về nhà'],
              answer: 0
            },
            { id: 'q2_c10', q: 'Vì sao phải tuân thủ nội quy phòng thực hành?', options: ['Để tránh rủi ro, tai nạn', 'Để được điểm cao', 'Để ra về sớm', 'Không cần thiết'], answer: 0 },
            {
              id: 'q2_c11',
              q: 'Trang phục phù hợp khi vào phòng thực hành là:',
              options: ['Gọn gàng, đeo đồ bảo hộ khi cần', 'Quần áo rộng thùng thình', 'Đi dép lê, xoã tóc', 'Áo khoác dày'],
              answer: 0
            },
            { id: 'q2_c12', q: 'Kí hiệu hình tia chớp thường dán ở:', options: ['Nơi có nguồn điện nguy hiểm', 'Lọ đường', 'Bồn rửa tay', 'Cửa sổ'], answer: 0 }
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
            ['🔥 Ngọn lửa', 'Chất dễ cháy'],
            ['☠️ Đầu lâu', 'Chất độc'],
            ['⚡ Tia chớp', 'Nguồn điện'],
            ['🔪 Con dao', 'Vật sắc nhọn'],
            ['♨️ Hơi nóng', 'Nhiệt độ cao'],
            ['🥽 Kính bảo vệ', 'Bảo vệ mắt']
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
          title: 'Vẽ kí hiệu cảnh báo',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'sign',
              name: '🔺 Kí hiệu cảnh báo',
              hint: 'Tô nền vàng, viền đen, rồi vẽ hình bên trong (ngọn lửa, tia chớp...).',
              shapes: [{ p: 'M480 120 L760 600 L200 600 Z' }, { p: 'M480 200 L690 560 L270 560 Z' }, { t: [480, 680, 'Kí hiệu của em cảnh báo điều gì?', 30] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q2_c1_draw', q: 'Kí hiệu cảnh báo thường có hình:', options: ['Tam giác, nền vàng, viền đen', 'Tròn, nền xanh', 'Vuông, nền đỏ', 'Ngôi sao'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 2',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c2_0', f: 'Kí hiệu cảnh báo trông như thế nào?', b: 'Hình tam giác đều, nền vàng, viền đen, hình vẽ đen bên trong' },
            { id: 'c2_1', f: 'Trang phục khi làm thí nghiệm?', b: 'Gọn gàng, buộc tóc, đeo găng tay, khẩu trang, kính bảo vệ khi cần' },
            { id: 'c2_2', f: 'Ba điều KHÔNG được làm?', b: 'Ăn uống, đùa nghịch; ngửi hoặc nếm hoá chất' },
            { id: 'c2_3', f: 'Làm xong thí nghiệm cần làm gì?', b: 'Thu gom chất thải đúng nơi, dọn dẹp, rửa tay bằng xà phòng' },
            { id: 'c2_4', f: 'Gặp sự cố nguy hiểm thì sao?', b: 'Báo ngay cho giáo viên' }
          ]
        }
      ]
    }
  ]
};
