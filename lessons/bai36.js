/* BÀI 36. ĐỘNG VẬT – SGK KHTN 6 (Kết nối tri thức), trang 125–132
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai36 = {
  id: 'bai36',
  num: 36,
  title: 'Động vật',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 125–132',
  goals: ['Phân biệt được hai nhóm động vật có xương sống và không xương sống.', 'Nhận biết các nhóm động vật qua hình ảnh, mẫu vật.', 'Nêu được vai trò và tác hại của động vật.'],
  badge: { id: 'b36', icon: '🐾', name: 'Bạn của muôn loài', desc: 'Hoàn thành [[5]] chặng chính của Bài 36' },
  stages: [
    {
      key: 'v2_diverse',
      name: 'Đa dạng động vật',
      sub: 'Hơn 1,5 triệu loài',
      icon: '🌏',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Động vật quanh ta',
          slides: [
            {
              art: 'biodiversity',
              cap: 'Động vật ở khắp nơi',
              title: '🌏 Ở đâu cũng có',
              text: 'Chào {name}! Đã có hơn **1,5 triệu loài** động vật được mô tả. Chúng sống **dưới nước, trên cạn, trong đất**, cả **trong cơ thể sinh vật khác**. Hầu hết động vật là sinh vật **đa bào, nhân thực, dị dưỡng**, tế bào **không có thành tế bào**, và **di chuyển được**.',
              ask: {
                id: 'q36_what',
                q: 'Đặc điểm chung của hầu hết động vật là:',
                options: ['Đa bào, dị dưỡng, di chuyển được', 'Tự quang hợp', 'Có thành tế bào', 'Đơn bào, nhân sơ'],
                answer: 0
              }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_inv',
      name: 'Không xương sống',
      sub: 'Sáu ngành chính',
      icon: '🐌',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Động vật không xương sống',
          slides: [
            {
              art: 'invertebrates',
              cap: 'Hình 36.1 – 36.6: Một số ngành không xương sống',
              title: '🐌 Chiếm khoảng 95%',
              text: '**Ruột khoang**: đối xứng toả tròn, có **tua** quanh miệng (thuỷ tức, sứa, hải quỳ, san hô). **Giun dẹp**: cơ thể **dẹp** (sán lá gan, sán dây). **Giun tròn**: hình **trụ** (giun kim, giun đũa). **Giun đốt**: cơ thể **phân đốt** (giun đất, rươi).',
              ask: { id: 'q36_ring', q: 'Giun đất thuộc ngành:', options: ['Giun đốt', 'Giun dẹp', 'Giun tròn', 'Ruột khoang'], answer: 0 }
            },
            {
              art: 'invertebrates',
              cap: 'Thân mềm và Chân khớp',
              title: '🦐 Thân mềm và Chân khớp',
              text: '**Thân mềm**: cơ thể **rất mềm**, thường có **vỏ cứng** bao ngoài (trai, ốc, mực, bạch tuộc). **Chân khớp**: **chân phân đốt**, nối với nhau bằng **khớp động** (tôm, rết, nhện, châu chấu, chuồn chuồn).',
              ask: { id: 'q36_arth', q: 'Dấu hiệu của ngành Chân khớp là:', options: ['Chân phân đốt, có khớp động', 'Cơ thể dẹp', 'Có tua quanh miệng', 'Cơ thể rất mềm'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Con vật này thuộc ngành nào?',
          intro: 'Chạm từng con vật rồi chọn ngành.',
          materials: ['Ruột khoang', 'Giun', 'Thân mềm', 'Chân khớp'],
          items: [
            { name: 'Sứa', icon: '🪼', answer: 'Ruột khoang' },
            { name: 'San hô', icon: '🪸', answer: 'Ruột khoang' },
            { name: 'Giun đũa', icon: '🪱', answer: 'Giun' },
            { name: 'Hàu biển', icon: '🦪', answer: 'Thân mềm' },
            { name: 'Bạch tuộc', icon: '🐙', answer: 'Thân mềm' },
            { name: 'Châu chấu', icon: '🦗', answer: 'Chân khớp' },
            { name: 'Nhện', icon: '🕷️', answer: 'Chân khớp' }
          ],
          outro: '**San hô** trông như bông hoa nhưng là **động vật** ngành Ruột khoang đấy!'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Máy X-quang',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🦴',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Động vật có xương sống',
          slides: [
            {
              art: 'vertebrates',
              cap: 'Hình 36.8 – 36.13: Các lớp động vật có xương sống',
              title: '🦴 Có xương sống',
              text: '**Cá**: sống ở nước, thở bằng **mang**, bơi bằng **vây** (cá sụn: cá nhám; cá xương: cá chép). **Lưỡng cư**: sống nơi ẩm, thở bằng **da và phổi** (ếch, cóc). **Bò sát**: có **vảy sừng**, thở bằng phổi (rùa, rắn, cá sấu). **Chim**: **lông vũ**, chi trước thành **cánh**. **Thú**: có **lông mao**, **đẻ con, nuôi con bằng sữa**.',
              ask: { id: 'q36_bird', q: 'Lớp động vật có lông vũ bao phủ cơ thể là:', options: ['Chim', 'Thú', 'Bò sát', 'Lưỡng cư'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'spineScan',
          title: 'Phòng thí nghiệm: máy chiếu X-quang',
          intro: 'Chiếu **X-quang** từng con vật để xem có **cột xương sống** hay không, rồi xếp vào đúng nhóm!',
          tasks: [{ k: 'xray', t: 'Chiếu **X-quang** một con vật' }, { k: 'sort', t: 'Xếp đúng **8 con vật** vào hai nhóm' }],
          questions: [
            { id: 'q36_lab1', q: 'Nhóm động vật nào nhiều loài hơn?', options: ['Không xương sống (khoảng 95%)', 'Có xương sống', 'Bằng nhau', 'Không biết được'], answer: 0 },
            { id: 'q36_lab2', q: 'Cá heo, cá voi thuộc lớp:', options: ['Thú (động vật có vú)', 'Cá xương', 'Cá sụn', 'Bò sát'], answer: 0 }
          ],
          outro: 'Cá heo, cá voi sống dưới nước nhưng **thở bằng phổi, đẻ con, nuôi con bằng sữa** nên là **Thú**!'
        },
        {
          type: 'dichoKey',
          title: 'Khoá lưỡng phân động vật có xương sống',
          intro: 'Chạm vào một con vật rồi trả lời câu hỏi để tìm lớp của nó.',
          animals: [
            { name: 'Cá chép', icon: '🐟' },
            { name: 'Ếch đồng', icon: '🐸' },
            { name: 'Thằn lằn', icon: '🦎' },
            { name: 'Chim bồ câu', icon: '🕊️' },
            { name: 'Con thỏ', icon: '🐇' }
          ],
          tree: {
            q: 'Sống ở nước, thở bằng mang?',
            opts: [
              { label: 'Có, bơi bằng vây', leaf: 'Cá chép' },
              {
                label: 'Không',
                next: {
                  q: 'Da trần, ẩm ướt?',
                  opts: [
                    { label: 'Da trần, thở bằng da và phổi', leaf: 'Ếch đồng' },
                    {
                      label: 'Có vảy, lông vũ hoặc lông mao',
                      next: { q: 'Cơ thể phủ gì?', opts: [{ label: 'Vảy sừng', leaf: 'Thằn lằn' }, { label: 'Lông vũ', leaf: 'Chim bồ câu' }, { label: 'Lông mao', leaf: 'Con thỏ' }] }
                    }
                  ]
                }
              }
            ]
          },
          outro: 'Cá, Lưỡng cư, Bò sát, Chim, Thú: năm nhóm động vật có xương sống!'
        }
      ]
    },
    {
      key: 'v2_role',
      name: 'Vai trò và tác hại',
      sub: 'Có lợi, có hại',
      icon: '⚖️',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Vai trò và tác hại của động vật',
          slides: [
            {
              art: 'animalUses',
              cap: 'Hình 36.16: Một số vai trò của động vật',
              title: '🐝 Có ích',
              text: '**Tự nhiên**: là mắt xích của **chuỗi thức ăn**; giun đất, dế **cải tạo đất**; ong, bướm **thụ phấn**; dơi **phát tán hạt**. **Con người**: **thực phẩm** (bò, lợn, gà, tôm), **nguyên liệu** (lông cừu, mật ong), đồ mĩ nghệ (ốc, trai), ong mắt đỏ **diệt sâu hại**, mèo diệt chuột.',
              ask: { id: 'q36_soil', q: 'Động vật giúp cải tạo đất là:', options: ['Giun đất', 'Muỗi', 'Chuột', 'Ốc bươu vàng'], answer: 0 }
            },
            {
              art: 'animalHarm',
              cap: 'Hình 36.17: Một số động vật gây hại',
              title: '⚠️ Có hại',
              text: '**Giun, sán** kí sinh gây bệnh. **Muỗi Anopheles** truyền sốt rét, **ốc** là vật trung gian truyền giun sán, **chuột** truyền dịch hạch. **Ốc bươu vàng**, bọ xít, sâu hại phá **cây trồng**. Phòng giun sán: **ăn chín, uống sôi**, rửa tay, không ăn **thịt lợn gạo**.',
              ask: { id: 'q36_pest', q: 'Con vật phá hại lúa là:', options: ['Ốc bươu vàng', 'Ong mắt đỏ', 'Giun đất', 'Mèo'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Có lợi hay có hại?',
          intro: 'Kéo mỗi con vật vào đúng nhóm.',
          bins: [{ id: 'l', icon: '👍', name: 'Có lợi' }, { id: 'h', icon: '⚠️', name: 'Gây hại' }],
          items: [
            { icon: '🐝', name: 'Ong mật', bin: 'l' },
            { icon: '🪱', name: 'Giun đất', bin: 'l' },
            { icon: '🐄', name: 'Bò sữa', bin: 'l' },
            { icon: '🐑', name: 'Cừu', bin: 'l' },
            { icon: '🦟', name: 'Muỗi Anopheles', bin: 'h' },
            { icon: '🐌', name: 'Ốc bươu vàng', bin: 'h' },
            { icon: '🐀', name: 'Chuột', bin: 'h' },
            { icon: '🪱', name: 'Sán dây', bin: 'h' }
          ],
          outro: 'Hãy **bảo vệ** động vật có ích và **phòng tránh** động vật gây hại.'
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
            { id: 'q36_c1', q: 'Khoảng bao nhiêu % loài động vật là không xương sống?', options: ['95%', '5%', '50%', '10%'], answer: 0 },
            { id: 'q36_c2', q: 'Thuỷ tức, sứa thuộc ngành:', options: ['Ruột khoang', 'Giun dẹp', 'Thân mềm', 'Chân khớp'], answer: 0 },
            { id: 'q36_c3', q: 'Sán dây kí sinh ở:', options: ['Ruột người', 'Lá cây', 'Nước biển', 'Trong đá'], answer: 0 },
            { id: 'q36_c4', q: 'Giun đũa có cơ thể:', options: ['Hình trụ', 'Dẹp', 'Phân đốt', 'Hình sao'], answer: 0 },
            { id: 'q36_c5', q: 'Mực, bạch tuộc thuộc ngành:', options: ['Thân mềm', 'Chân khớp', 'Giun đốt', 'Ruột khoang'], answer: 0 },
            { id: 'q36_c6', q: 'Tôm, nhện, châu chấu thuộc ngành:', options: ['Chân khớp', 'Thân mềm', 'Giun tròn', 'Ruột khoang'], answer: 0 },
            { id: 'q36_c7', q: 'Cá thở bằng:', options: ['Mang', 'Phổi', 'Da', 'Lá'], answer: 0 },
            { id: 'q36_c8', q: 'Ếch thở bằng:', options: ['Da và phổi', 'Chỉ bằng mang', 'Lông vũ', 'Vảy'], answer: 0 },
            { id: 'q36_c9', q: 'Rắn thuộc lớp:', options: ['Bò sát', 'Lưỡng cư', 'Cá', 'Thú'], answer: 0 },
            { id: 'q36_c10', q: 'Đặc điểm của lớp Thú:', options: ['Có lông mao, đẻ con, nuôi con bằng sữa', 'Có lông vũ', 'Thở bằng mang', 'Có vảy sừng'], answer: 0 },
            { id: 'q36_c11', q: 'Chuột có thể truyền bệnh:', options: ['Dịch hạch', 'Sốt rét', 'Cúm gia cầm', 'Hắc lào'], answer: 0 },
            { id: 'q36_c12', q: 'San hô là:', options: ['Động vật ngành Ruột khoang', 'Thực vật', 'Đá vô tri', 'Nấm'], answer: 0 }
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
          pairs: [['Sứa', 'Ruột khoang'], ['Sán dây', 'Giun dẹp'], ['Giun đất', 'Giun đốt'], ['Bạch tuộc', 'Thân mềm'], ['Tôm', 'Chân khớp'], ['Cá heo', 'Lớp Thú']]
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
          title: 'Vẽ động vật',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'fish',
              name: '🐟 Con cá',
              hint: 'Tô thân cá màu cam, vẽ vây, mang và vảy; cá bơi bằng vây.',
              shapes: [{ e: [460, 360, 240, 130] }, { p: 'M700 360 L840 260 L840 460 Z' }, { c: [320, 330, 18] }]
            },
            {
              id: 'octo',
              name: '🐙 Bạch tuộc',
              hint: 'Tô bạch tuộc màu tím hồng, vẽ 8 xúc tu uốn lượn.',
              shapes: [{ e: [500, 280, 160, 140] }, { l: [400, 400, 320, 600] }, { l: [460, 410, 440, 640] }, { l: [540, 410, 560, 640] }, { l: [600, 400, 680, 600] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q36_c1_draw', q: 'Khoảng bao nhiêu % loài động vật là không xương sống?', options: ['95%', '5%', '50%', '10%'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 36',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c36_0', f: 'Hai nhóm động vật lớn?', b: 'Không xương sống (khoảng 95%) và có xương sống' },
            { id: 'c36_1', f: 'Các ngành không xương sống?', b: 'Ruột khoang, giun dẹp, giun tròn, giun đốt, thân mềm, chân khớp' },
            { id: 'c36_2', f: 'Các lớp có xương sống?', b: 'Cá (sụn, xương), Lưỡng cư, Bò sát, Chim, Thú' },
            { id: 'c36_3', f: 'Vai trò của động vật?', b: 'Thức ăn, nguyên liệu, cải tạo đất, thụ phấn, phát tán hạt, diệt sâu hại' }
          ]
        }
      ]
    }
  ]
};
