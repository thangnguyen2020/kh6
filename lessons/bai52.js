/* BÀI 52. CHUYỂN ĐỘNG NHÌN THẤY CỦA MẶT TRỜI. THIÊN THỂ – SGK KHTN 6 (Kết nối tri thức), trang 179–182
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai52 = {
  id: 'bai52',
  num: 52,
  title: 'Chuyển động nhìn thấy của Mặt Trời. Thiên thể',
  chapter: 'Chương X',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 179–182',
  goals: ['Giải thích được một cách định tính và sơ lược: từ Trái Đất thấy Mặt Trời mọc và lặn hằng ngày.', 'Nêu được Mặt Trời và sao là các thiên thể phát sáng; Mặt Trăng, các hành tinh và sao chổi phản xạ ánh sáng Mặt Trời.'],
  badge: { id: 'b52', icon: '🌅', name: 'Nhà thiên văn nhí', desc: 'Hoàn thành [[5]] chặng chính của Bài 52' },
  stages: [
    {
      key: 'v2_seen',
      name: 'Nhìn thấy và thực',
      sub: 'Chuyển động nhìn thấy',
      icon: '🪑',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Chuyển động "nhìn thấy" và chuyển động "thực"',
          slides: [
            {
              art: 'apparentMotion',
              cap: 'Ngồi ghế quay, đồ vật như quay ngược lại',
              title: '🪑 Ghế quay kì lạ',
              text: 'Chào {name}! Khi em **tự quay** trên ghế, em thấy cây, nhà, cửa quanh em như **quay theo chiều ngược lại**. Chuyển động quay của các vật quanh ta chỉ là chuyển động **"nhìn thấy"**, không phải chuyển động thực. **Chuyển động quay của ta** mới là chuyển động **thực**.',
              ask: {
                id: 'q52_train',
                q: 'Ngồi trên tàu hoả đang chạy, em thấy cây bên đường lùi lại. Chuyển động của cây là:',
                options: ['Chuyển động nhìn thấy', 'Chuyển động thực', 'Cây đang chạy thật', 'Cây bị gió thổi'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Nhìn thấy hay thực?',
          questions: [
            {
              id: 'q52_k1',
              q: 'Khi em quay tròn, thấy căn phòng quay ngược lại. Chuyển động thực là:',
              options: ['Em đang quay', 'Căn phòng đang quay', 'Cả hai cùng quay', 'Không có gì quay'],
              answer: 0
            },
            {
              id: 'q52_k2',
              q: 'Ngồi trên xe buýt, thấy nhà cửa chạy lùi về sau. Thực ra:',
              options: ['Xe buýt đang chạy về phía trước', 'Nhà cửa đang chạy', 'Đường đang chạy', 'Không ai chạy'],
              answer: 0
            },
            {
              id: 'q52_k3',
              q: 'Chuyển động "nhìn thấy" là:',
              options: ['Chuyển động ta trông thấy nhưng không phải chuyển động thực', 'Chuyển động luôn có thật', 'Chuyển động không nhìn được', 'Chuyển động rất nhanh'],
              answer: 0
            }
          ]
        }
      ]
    },
    {
      key: 'v2_sun',
      name: 'Mặt Trời mọc, lặn',
      sub: 'Vì Trái Đất quay',
      icon: '🌅',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Chuyển động nhìn thấy của Mặt Trời',
          slides: [
            {
              art: 'sunPath',
              cap: 'Hình 52.1: Chuyển động nhìn thấy của Mặt Trời',
              title: '🌅 Mọc ở Đông, lặn ở Tây',
              text: 'Buổi sáng Mặt Trời **mọc ở hướng Đông**, đi ngang qua bầu trời, đến chiều **lặn ở hướng Tây**. Trước Công nguyên, người ta tưởng Trái Đất **đứng yên** ở trung tâm vũ trụ, Mặt Trời quay quanh Trái Đất. Đến **thế kỉ XVI**, người ta mới giải thích đúng bằng sự **tự quay của Trái Đất**.',
              ask: { id: 'q52_east', q: 'Mặt Trời mọc ở hướng nào?', options: ['Hướng Đông', 'Hướng Tây', 'Hướng Bắc', 'Hướng Nam'], answer: 0 }
            },
            {
              art: 'earthRotation',
              cap: 'Hình 52.2: Sự quay của Trái Đất quanh trục',
              title: '🌍 Trái Đất tự quay',
              text: 'Trái Đất **tự quay quanh trục từ Tây sang Đông**, nên người trên Trái Đất thấy Mặt Trời chuyển động **từ Đông sang Tây**. Đó là chuyển động **nhìn thấy**; chuyển động quay của **Trái Đất** mới là chuyển động **thực**. Trái Đất quay một vòng hết **24 giờ** (một ngày đêm). Nửa được chiếu sáng là **ngày**, nửa kia là **đêm**.',
              ask: { id: 'q52_24', q: 'Trái Đất tự quay một vòng quanh trục hết:', options: ['24 giờ', '12 giờ', '1 tháng', '365 ngày'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Thí nghiệm bầu trời',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'skyLab',
          title: 'Phòng thí nghiệm: ghế quay, ngày đêm, đồng hồ mặt trời',
          intro: 'Ngồi **ghế quay**, cho **Trái Đất quay** để xem Mặt Trời mọc và lặn, rồi đọc giờ bằng **đồng hồ mặt trời**!',
          tasks: [
            { k: 'spin', t: 'Quay ghế một vòng' },
            { k: 'daynight', t: 'Xem **sáng sớm, trưa, chiều tối, nửa đêm**' },
            { k: 'shadow', t: 'Xem bóng kim **sáng, trưa, chiều**' }
          ],
          questions: [
            {
              id: 'q52_lab1',
              q: 'Vì sao Trái Đất có ngày và đêm nối tiếp nhau?',
              options: ['Trái Đất tự quay, mỗi nơi lần lượt được chiếu sáng', 'Mặt Trời tắt vào ban đêm', 'Mặt Trăng che Mặt Trời', 'Trái Đất đứng yên'],
              answer: 0
            },
            { id: 'q52_lab2', q: 'Buổi sáng, bóng của cây ngả về phía nào?', options: ['Phía Tây', 'Phía Đông', 'Thẳng xuống', 'Không có bóng'], answer: 0 }
          ],
          outro: 'Mặt Trời "chuyển động" trên bầu trời là do **Trái Đất tự quay** từ Tây sang Đông!'
        }
      ]
    },
    {
      key: 'v2_bodies',
      name: 'Các thiên thể',
      sub: 'Sao, hành tinh, vệ tinh',
      icon: '✨',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Phân biệt các thiên thể',
          slides: [
            {
              art: 'celestialBodies',
              cap: 'Hình 52.4–52.5: Sao chổi và chòm sao Gấu Lớn',
              title: '✨ Thiên thể là gì?',
              text: '**Thiên thể** là các vật thể tự nhiên trong vũ trụ. **Sao** tự phát sáng (Mặt Trời). **Hành tinh** không tự phát sáng, quay quanh sao (Trái Đất). **Vệ tinh** không tự phát sáng, quay quanh hành tinh (Mặt Trăng). **Sao chổi** cấu tạo chủ yếu từ khí đóng băng và bụi, có hình **cái chổi**. **Chòm sao** là tập hợp các sao nối thành hình (chòm **Gấu Lớn**, còn gọi là Cái Gáo, Bắc Đẩu).',
              ask: { id: 'q52_star', q: 'Thiên thể nào tự phát sáng?', options: ['Mặt Trời', 'Mặt Trăng', 'Trái Đất', 'Sao chổi'], answer: 0 }
            },
            {
              art: 'sundial',
              cap: 'Hình 52.6: Cấu tạo của đồng hồ mặt trời',
              title: '🕰️ Tự làm đồng hồ mặt trời',
              text: 'Vì Trái Đất quay, **bóng** của vật dưới nắng **đổi hướng và độ dài** theo giờ. Làm mặt đồng hồ bằng bìa tròn đường kính khoảng **15 cm**, chia **24 vạch** (mỗi giờ **15°**). Cắm một dây kim loại xuyên qua tâm, nghiêng so với mặt đất bằng **vĩ độ** nơi em sống (Hà Nội **21°**, TP Hồ Chí Minh **11°**), hướng về **phía Bắc**.',
              ask: { id: 'q52_dial', q: 'Mặt đồng hồ mặt trời chia 24 vạch, mỗi giờ ứng với góc:', options: ['15°', '24°', '30°', '60°'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Tự phát sáng hay phản chiếu?',
          intro: 'Kéo mỗi thiên thể vào đúng nhóm.',
          bins: [{ id: 's', icon: '🌟', name: 'Tự phát sáng' }, { id: 'p', icon: '🪞', name: 'Phản chiếu ánh sáng Mặt Trời' }],
          items: [
            { icon: '☀️', name: 'Mặt Trời', bin: 's' },
            { icon: '⭐', name: 'Các ngôi sao', bin: 's' },
            { icon: '🌕', name: 'Mặt Trăng', bin: 'p' },
            { icon: '🌍', name: 'Trái Đất', bin: 'p' },
            { icon: '🪐', name: 'Thổ tinh', bin: 'p' },
            { icon: '☄️', name: 'Sao chổi', bin: 'p' }
          ],
          outro: '**Sao** tự phát sáng. Mặt Trăng, các hành tinh, sao chổi **phản chiếu** ánh sáng Mặt Trời. Vệ tinh nhân tạo **không phải** thiên thể vì do con người làm ra.'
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
              id: 'q52_c1',
              q: 'Ta thấy Mặt Trời mọc ở Đông, lặn ở Tây là do:',
              options: ['Trái Đất tự quay quanh trục từ Tây sang Đông', 'Mặt Trời quay quanh Trái Đất', 'Mặt Trăng kéo Mặt Trời', 'Gió thổi Mặt Trời'],
              answer: 0
            },
            {
              id: 'q52_c2',
              q: 'Chuyển động của Mặt Trời ta thấy hằng ngày là:',
              options: ['Chuyển động nhìn thấy', 'Chuyển động thực', 'Không có chuyển động', 'Chuyển động ngẫu nhiên'],
              answer: 0
            },
            { id: 'q52_c3', q: 'Trái Đất tự quay quanh trục theo chiều:', options: ['Từ Tây sang Đông', 'Từ Đông sang Tây', 'Từ Bắc xuống Nam', 'Không quay'], answer: 0 },
            { id: 'q52_c4', q: 'Sao là thiên thể:', options: ['Tự phát sáng', 'Không tự phát sáng', 'Quay quanh hành tinh', 'Do con người làm ra'], answer: 0 },
            { id: 'q52_c5', q: 'Trái Đất là:', options: ['Hành tinh quay quanh Mặt Trời', 'Một ngôi sao', 'Vệ tinh của Mặt Trăng', 'Sao chổi'], answer: 0 },
            { id: 'q52_c6', q: 'Mặt Trăng là:', options: ['Vệ tinh tự nhiên của Trái Đất', 'Một ngôi sao', 'Hành tinh', 'Sao chổi'], answer: 0 },
            { id: 'q52_c7', q: 'Sao chổi được cấu tạo chủ yếu từ:', options: ['Khí đóng băng và bụi vũ trụ', 'Sắt thép', 'Nước biển', 'Gỗ'], answer: 0 },
            { id: 'q52_c8', q: 'Chòm sao Gấu Lớn còn được gọi là:', options: ['Cái Gáo (Bắc Đẩu)', 'Sao Hôm', 'Sao Mai', 'Thần Nông'], answer: 0 },
            {
              id: 'q52_c9',
              q: 'Vệ tinh nhân tạo Spút-nhích có phải thiên thể không?',
              options: ['Không, vì do con người làm ra', 'Có, vì bay trong vũ trụ', 'Có, vì tự phát sáng', 'Có, vì quay quanh Mặt Trời'],
              answer: 0
            },
            { id: 'q52_c10', q: 'Người ta giải thích đúng chuyển động của Mặt Trời từ:', options: ['Thế kỉ XVI', 'Năm 2000', 'Hôm qua', 'Trước Công nguyên'], answer: 0 },
            { id: 'q52_c11', q: 'Đồng hồ mặt trời hoạt động nhờ:', options: ['Bóng của kim thay đổi theo giờ', 'Pin', 'Lò xo', 'Điện'], answer: 0 },
            {
              id: 'q52_c12',
              q: 'Nơi nào trên Trái Đất đang là ban đêm?',
              options: ['Nửa không được Mặt Trời chiếu sáng', 'Nửa được chiếu sáng', 'Khắp nơi', 'Không nơi nào'],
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
            ['Sao', 'Tự phát sáng'],
            ['Hành tinh', 'Quay quanh sao'],
            ['Vệ tinh', 'Quay quanh hành tinh'],
            ['Sao chổi', 'Hình cái chổi'],
            ['Mặt Trời mọc', 'Hướng Đông'],
            ['24 giờ', 'Trái Đất quay 1 vòng']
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
          title: 'Vẽ bầu trời',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'sunrise',
              name: '🌅 Bình minh',
              hint: 'Vẽ Mặt Trời đỏ đang mọc trên biển ở hướng Đông.',
              shapes: [{ l: [100, 400, 900, 400] }, { c: [500, 400, 110] }, { l: [500, 250, 500, 210] }, { l: [380, 300, 350, 270] }, { l: [620, 300, 650, 270] }]
            },
            {
              id: 'dipper',
              name: '✨ Chòm sao Gấu Lớn',
              hint: 'Vẽ 7 ngôi sao nối nhau thành hình cái gáo múc nước.',
              shapes: [{ c: [200, 200, 12] }, { c: [320, 170, 12] }, { c: [430, 200, 12] }, { c: [530, 240, 12] }, { c: [560, 360, 12] }, { c: [720, 380, 12] }, { c: [740, 260, 12] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: {
            id: 'q52_c1_draw',
            q: 'Ta thấy Mặt Trời mọc ở Đông, lặn ở Tây là do:',
            options: ['Trái Đất tự quay quanh trục từ Tây sang Đông', 'Mặt Trời quay quanh Trái Đất', 'Mặt Trăng kéo Mặt Trời', 'Gió thổi Mặt Trời'],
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
          title: 'Thẻ ghi nhớ Bài 52',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c52_0', f: 'Vì sao ta thấy Mặt Trời mọc ở Đông, lặn ở Tây?', b: 'Vì Trái Đất tự quay quanh trục từ Tây sang Đông' },
            { id: 'c52_1', f: 'Chuyển động thực là chuyển động nào?', b: 'Chuyển động tự quay của Trái Đất quanh trục' },
            {
              id: 'c52_2',
              f: 'Sao, hành tinh, vệ tinh khác nhau thế nào?',
              b: 'Sao tự phát sáng; hành tinh quay quanh sao; vệ tinh quay quanh hành tinh (hành tinh, vệ tinh không tự phát sáng)'
            },
            { id: 'c52_3', f: 'Vì sao có ngày và đêm?', b: 'Trái Đất hình cầu tự quay; nửa được chiếu sáng là ngày, nửa kia là đêm' }
          ]
        }
      ]
    }
  ]
};
