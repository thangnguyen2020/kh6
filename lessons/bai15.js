/* BÀI 15. MỘT SỐ LƯƠNG THỰC, THỰC PHẨM – SGK KHTN 6 (Kết nối tri thức), trang 52–55
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai15 = {
  id: 'bai15',
  num: 15,
  title: 'Một số lương thực, thực phẩm',
  chapter: 'Chương III',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 52–55',
  goals: ['Trình bày được tính chất và ứng dụng của một số lương thực, thực phẩm.', 'Thu thập số liệu, thảo luận, so sánh để rút ra tính chất của một số lương thực, thực phẩm.', 'Đề xuất phương án tìm hiểu tính chất của một số lương thực, thực phẩm.'],
  badge: { id: 'b15', icon: '🍱', name: 'Đầu bếp dinh dưỡng', desc: 'Hoàn thành [[5]] chặng chính của Bài 15' },
  stages: [
    {
      key: 'v2_what',
      name: 'Lương thực và thực phẩm',
      sub: 'Nguồn gốc thực vật, động vật',
      icon: '🍚',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Lương thực, thực phẩm',
          slides: [
            {
              art: 'grains',
              cap: 'Một số loại lương thực',
              title: '🌾 Lương thực',
              text: 'Chào {name}! Con người cần **năng lượng** và **chất dinh dưỡng** để sống và lớn lên. **Lương thực** là các nguồn **tinh bột** như ngũ cốc: lúa gạo, ngô, khoai, sắn, lúa mì.',
              ask: { id: 'q15_lt', q: 'Nhóm nào gồm toàn **lương thực**?', options: ['Gạo, ngô, khoai, sắn', 'Thịt, cá, trứng', 'Rau, quả', 'Dầu ăn, mỡ'], answer: 0 }
            },
            {
              art: 'foodPlate',
              cap: 'Đĩa ăn có nhiều loại thực phẩm',
              title: '🥩🥦 Thực phẩm',
              text: '**Thực phẩm** như thịt, cá, trứng, sữa, rau, củ, quả. Lương thực, thực phẩm có **nguồn gốc thực vật** (gạo, rau) hoặc **động vật** (thịt, cá, trứng).',
              ask: { id: 'q15_origin', q: 'Thực phẩm nào có nguồn gốc **động vật**?', options: ['Trứng gà', 'Rau cải', 'Củ khoai', 'Quả cam'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Nguồn gốc thực vật hay động vật? (Hình [[15.1]])',
          intro: 'Kéo từng loại vào đúng thùng **nguồn gốc** của nó.',
          bins: [{ id: 'tv', icon: '🌱', name: 'Từ thực vật' }, { id: 'dv', icon: '🐄', name: 'Từ động vật' }],
          items: [
            { icon: '🌽', name: 'Ngô', bin: 'tv' },
            { icon: '🍠', name: 'Khoai lang', bin: 'tv' },
            { icon: '🎋', name: 'Mía', bin: 'tv' },
            { icon: '🥜', name: 'Lạc', bin: 'tv' },
            { icon: '🥬', name: 'Rau xanh', bin: 'tv' },
            { icon: '🥩', name: 'Mỡ lợn', bin: 'dv' },
            { icon: '🥛', name: 'Sữa', bin: 'dv' },
            { icon: '🍯', name: 'Mật ong', bin: 'dv' }
          ],
          outro: 'Đúng rồi! Mật ong do ong làm ra nên có nguồn gốc từ động vật. Phần lớn **carbohydrate** có nguồn gốc thực vật.'
        }
      ]
    },
    {
      key: 'v2_nutri',
      name: '5 nhóm chất dinh dưỡng',
      sub: 'Carbohydrate, protein, lipid...',
      icon: '🥗',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Các nhóm chất dinh dưỡng',
          slides: [
            {
              art: 'foodPlate',
              cap: 'Bữa ăn đủ chất',
              title: '🍽️ 5 nhóm chất dinh dưỡng',
              text: 'Có [[5]] nhóm chất dinh dưỡng: **carbohydrate** (chất bột, đường), **protein** (chất đạm), **lipid** (chất béo), **vitamin** và **chất khoáng**.',
              points: ['Carbohydrate: gạo, ngô, khoai, bánh mì, đường – **nguồn năng lượng chính**.', 'Protein: thịt, cá, trứng, sữa, đậu – xây dựng cơ thể.', 'Lipid: dầu ăn, mỡ, bơ, lạc, vừng – dự trữ năng lượng, chống lạnh.', 'Vitamin, chất khoáng: rau xanh, quả tươi, hải sản – cần ít nhưng rất quan trọng.'],
              ask: { id: 'q15_carb', q: 'Chất nào là **nguồn năng lượng chính** của cơ thể?', options: ['Carbohydrate', 'Vitamin', 'Chất khoáng', 'Nước'], answer: 0 }
            },
            {
              art: 'grains',
              cap: '1 g carbohydrate cho khoảng 4 kcal',
              title: '🔢 Tính năng lượng',
              text: 'Mỗi gam chất cung cấp năng lượng khác nhau: [[1 g]] **protein** hoặc **carbohydrate** cho khoảng [[4 kcal]]; [[1 g]] **lipid** cho khoảng [[9 kcal]]. Ví dụ: [[400 kcal]] từ protein cần [[400 : 4 = 100 g]] protein.',
              ask: {
                id: 'q15_kcal',
                q: 'Cần [[270 kcal]] từ lipid. Cần khoảng bao nhiêu gam lipid?',
                options: ['[[30 g]]', '[[67 g]]', '[[270 g]]', '[[9 g]]'],
                answer: 0,
                explain: '[[270 : 9 = 30]] gam.'
              }
            }
          ]
        },
        {
          type: 'flipCards',
          title: '[[5]] nhóm chất dinh dưỡng',
          intro: 'Lật từng thẻ để biết vai trò và nguồn thực phẩm!',
          cards: [
            {
              name: 'Carbohydrate',
              icon: '🍚',
              props: 'Gồm tinh bột, đường, chất xơ. Là nguồn năng lượng chính.',
              uses: 'Gạo, ngô, khoai, sắn, lúa mì; đường có nhiều trong mía, thốt nốt, củ cải đường, hoa quả ngọt.'
            },
            { name: 'Protein (chất đạm)', icon: '🥚', props: 'Cấu tạo, duy trì và phát triển cơ thể.', uses: 'Thịt, cá, trứng, sữa, đậu, đỗ.' },
            { name: 'Lipid (chất béo)', icon: '🧈', props: 'Dự trữ năng lượng, chống lạnh.', uses: 'Bơ, dầu thực vật, sữa, lòng đỏ trứng, thịt, cá, lạc, vừng.' },
            {
              name: 'Chất khoáng',
              icon: '🦴',
              props: 'Calcium, phosphorus, iodine, zinc... Thiếu calcium xương xốp, yếu; thiếu iodine bị bướu cổ.',
              uses: 'Hải sản, rau xanh, củ, quả tươi.'
            },
            {
              name: 'Vitamin',
              icon: '🍊',
              props: 'Cần lượng nhỏ nhưng tác dụng lớn. Thiếu vitamin A mắt kém; thiếu vitamin D xương kém phát triển.',
              uses: 'Rau xanh, củ, quả tươi, hải sản.'
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Thực phẩm giàu chất gì?',
          intro: 'Kéo mỗi thực phẩm vào nhóm chất mà nó **giàu** nhất.',
          bins: [
            { id: 'c', icon: '🍚', name: 'Carbohydrate' },
            { id: 'p', icon: '🥚', name: 'Protein' },
            { id: 'l', icon: '🧈', name: 'Lipid' },
            { id: 'v', icon: '🍊', name: 'Vitamin, khoáng' }
          ],
          items: [
            { icon: '🍚', name: 'Cơm', bin: 'c' },
            { icon: '🍞', name: 'Bánh mì', bin: 'c' },
            { icon: '🎋', name: 'Mía', bin: 'c' },
            { icon: '🐟', name: 'Cá', bin: 'p' },
            { icon: '🥚', name: 'Trứng', bin: 'p' },
            { icon: '🫘', name: 'Đậu, đỗ', bin: 'p' },
            { icon: '🧈', name: 'Bơ', bin: 'l' },
            { icon: '🫗', name: 'Dầu thực vật', bin: 'l' },
            { icon: '🥬', name: 'Rau xanh', bin: 'v' },
            { icon: '🦐', name: 'Hải sản', bin: 'v' }
          ],
          outro: 'Hải sản vừa giàu đạm vừa giàu chất khoáng, vitamin đó! Ăn đa dạng để đủ chất nhé.'
        }
      ]
    },
    {
      key: 'v2_keep',
      name: 'Bảo quản thực phẩm',
      sub: 'Thức ăn hỏng và cách giữ',
      icon: '🧊',
      minutes: 5,
      steps: [
        {
          type: 'labSteps',
          title: 'Tìm hiểu sự biến đổi của lương thực, thực phẩm',
          intro: 'Bấm từng thí nghiệm để xem điều gì xảy ra theo thời gian.',
          scene: '🍚',
          actions: [
            {
              icon: '💧',
              btn: 'Ngâm gạo trong nước [[5 – 10]] giờ',
              art: '🍚',
              fx: 'drop',
              text: 'Gạo ngâm nước [[5 – 10]] giờ **mềm hơn** hẳn gạo để khô.',
              short: 'Gạo ngâm nước mềm hơn'
            },
            { icon: '🍲', btn: 'Để cơm lâu ngoài không khí', art: '🍚', fx: 'mold', text: 'Cơm để lâu bị **thiu**: có mùi chua, lại nhớt, có thể đổi màu.', short: 'Cơm bị thiu' },
            { icon: '🥬', btn: 'Để rau ngoài không khí vài ngày', art: '🥀', fx: 'none', text: 'Rau để vài ngày bị **héo, úa, dập**.', short: 'Rau héo, úa' },
            {
              icon: '❄️',
              btn: 'Cất thịt vào tủ lạnh',
              art: '🥩',
              fx: 'cold',
              text: 'Bảo quản thịt tươi trong **tủ lạnh** giúp giữ thực phẩm lâu hơn.',
              short: 'Tủ lạnh giữ thịt lâu hơn'
            }
          ],
          question: {
            id: 'q15_keep',
            q: 'Vì sao cần bảo quản lương thực, thực phẩm đúng cách?',
            options: ['Vì chúng dễ hư hỏng, sinh chất độc có hại', 'Vì để lâu chúng ngon hơn', 'Vì chúng không bao giờ hỏng', 'Vì để cho đẹp'],
            answer: 0
          },
          outro: 'Thức ăn hỏng là do **vi khuẩn**. Em sẽ học thêm ở Bài [[27]]: Vi khuẩn nhé!'
        },
        {
          type: 'slides',
          title: 'Bảo quản lương thực, thực phẩm',
          slides: [
            {
              art: 'preserve',
              cap: 'Một số cách bảo quản',
              title: '🧊 Cách bảo quản',
              text: 'Lương thực, thực phẩm **dễ hư hỏng**, nhất là khi nóng ẩm. Một số cách bảo quản: **làm lạnh**, **phơi hoặc sấy khô**, **ướp muối**, **ngâm đường, giấm**, đóng hộp, hút chân không...',
              ask: {
                id: 'q15_keep',
                q: 'Cách nào giúp bảo quản thịt, cá tươi lâu hơn?',
                options: ['Cất trong tủ lạnh', 'Để ngoài nắng', 'Để trong túi kín ngoài trời', 'Ngâm nước ấm'],
                answer: 0
              }
            },
            {
              art: 'preserve',
              cap: 'Luôn xem hạn sử dụng',
              title: '⚠️ Thực phẩm hỏng, quá hạn',
              text: 'Ăn thực phẩm **ôi thiu**, **mốc** hoặc **quá hạn sử dụng** có thể bị **ngộ độc thực phẩm**: đau bụng, nôn, tiêu chảy, có khi rất nguy hiểm. Gạo, lạc bị mốc sinh chất **cực độc**.',
              ask: { id: 'q15_expired', q: 'Ăn thực phẩm quá hạn sử dụng có thể bị:', options: ['Ngộ độc thực phẩm', 'Cao nhanh hơn', 'Khoẻ hơn', 'Không sao cả'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_eat',
      name: 'Ăn uống hợp lí',
      sub: 'Đa dạng và đủ chất',
      icon: '🥕',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Ăn uống hợp lí',
          slides: [
            {
              art: 'foodPlate',
              cap: 'Bữa ăn đa dạng',
              title: '🥕 Ăn đa dạng, đủ chất',
              text: 'Mỗi loại thức ăn cung cấp chất dinh dưỡng khác nhau, nên bữa ăn cần **nhiều loại thức ăn**. Cà rốt, cà chua **xào với dầu mỡ** giúp hấp thụ **vitamin A** tốt hơn. Thiếu vitamin A dễ bị **quáng gà**; thiếu calcium xương yếu; thiếu iodine bị bướu cổ.',
              ask: {
                id: 'q15_variety',
                q: 'Vì sao bữa ăn nên có nhiều loại thức ăn?',
                options: ['Để có đủ các chất dinh dưỡng', 'Để ăn nhiều đồ ngọt', 'Để no lâu hơn', 'Để đỡ tốn tiền'],
                answer: 0
              }
            }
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
            { id: 'q15_5', q: 'Có bao nhiêu nhóm chất dinh dưỡng trong bài?', options: ['[[3]]', '[[4]]', '[[5]]', '[[6]]'], answer: 2 },
            { id: 'q15_energy', q: 'Nguồn cung cấp năng lượng chính cho cơ thể là:', options: ['Tinh bột', 'Vitamin', 'Chất khoáng', 'Nước'], answer: 0 },
            { id: 'q15_protein', q: 'Protein có vai trò:', options: ['Cấu tạo, duy trì, phát triển cơ thể', 'Chỉ làm ngọt', 'Làm mắt sáng', 'Làm xương giòn'], answer: 0 },
            { id: 'q15_lipid', q: 'Lipid (chất béo) có tác dụng:', options: ['Dự trữ năng lượng, chống lạnh', 'Chữa bướu cổ', 'Làm xương chắc', 'Làm thức ăn hỏng'], answer: 0 },
            { id: 'q15_ca', q: 'Thiếu calcium thì:', options: ['Xương xốp, yếu', 'Bị bướu cổ', 'Bị quáng gà', 'Mọc thêm răng'], answer: 0 },
            { id: 'q15_i', q: 'Thiếu iodine gây bệnh:', options: ['Bướu cổ', 'Quáng gà', 'Sâu răng', 'Cảm cúm'], answer: 0 },
            { id: 'q15_eye', q: 'Vitamin nào tốt cho mắt?', options: ['Vitamin A', 'Vitamin D', 'Vitamin K', 'Vitamin B1'], answer: 0 },
            { id: 'q15_bone', q: 'Vitamin nào tốt cho sự phát triển của xương?', options: ['Vitamin D', 'Vitamin A', 'Vitamin C', 'Vitamin B2'], answer: 0 },
            { id: 'q15_fat', q: 'Nhóm vitamin tan trong chất béo gồm:', options: ['A, D, E, K', 'B, C', 'Chỉ có C', 'B1, B2'], answer: 0 },
            {
              id: 'q15_rice',
              q: 'Ngâm gạo trong nước khoảng bao lâu thì gạo mềm hơn (thí nghiệm SGK)?',
              options: ['[[5 – 10]] giờ', '[[1]] phút', '[[5]] ngày', '[[1]] tháng'],
              answer: 0
            },
            { id: 'q15_mold', q: 'Gạo, lạc bị mốc thì:', options: ['Sinh chất cực độc, không được ăn', 'Ngon hơn', 'Nhiều vitamin hơn', 'Vẫn ăn bình thường'], answer: 0 },
            { id: 'q15_much', q: 'Ăn quá nhiều mà ít hoạt động thì thức ăn dự trữ dưới dạng:', options: ['Chất béo', 'Vitamin', 'Nước', 'Chất khoáng'], answer: 0 }
          ]
        }
      ]
    },
    {
      key: 'v2_draw',
      bonus: true,
      name: 'Góc họa sĩ',
      sub: 'Vẽ đĩa ăn đủ chất',
      icon: '🎨',
      minutes: 5,
      steps: [
        {
          type: 'draw',
          title: 'Đĩa ăn đủ chất',
          intro: 'Chọn một tranh để vẽ nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'plate',
              name: '🍽️ Đĩa ăn đủ chất',
              hint: 'Vẽ vào mỗi phần của đĩa một món ăn: tinh bột, đạm, béo, rau quả.',
              shapes: [
                { c: [480, 380, 300] },
                { l: [480, 80, 480, 680] },
                { l: [180, 380, 780, 380] },
                { t: [330, 240, 'Tinh bột', 30] },
                { t: [630, 240, 'Đạm', 30] },
                { t: [330, 540, 'Béo', 30] },
                { t: [630, 540, 'Rau, quả', 30] }
              ]
            },
            {
              id: 'carrot',
              name: '🥕 Cà rốt và cà chua',
              hint: 'Tô màu cà rốt và cà chua, hai loại củ quả nhiều vitamin A.',
              shapes: [
                { p: 'M200 250 Q260 230 320 260 L240 620 Z' },
                { p: 'M240 250 L210 150 M260 250 L270 140 M285 255 L320 160' },
                { c: [640, 420, 170] },
                { p: 'M600 260 L640 240 L680 260 M640 240 L640 210' }
              ]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ bữa ăn yêu thích của gia đình em.' }
          ],
          after: {
            id: 'q15_vitA',
            q: 'Vì sao nên xào cà rốt với dầu, mỡ?',
            options: ['Vì vitamin A tan trong chất béo, cơ thể hấp thụ tốt hơn', 'Vì cà rốt sẽ ngọt hơn', 'Vì dầu mỡ có nhiều vitamin C', 'Vì cà rốt sống có độc'],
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
          title: 'Thẻ ghi nhớ Bài 15',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c15_5', f: '[[5]] nhóm chất dinh dưỡng?', b: 'Carbohydrate, protein, lipid, chất khoáng, vitamin' },
            { id: 'c15_carb', f: 'Carbohydrate gồm những gì? Vai trò?', b: 'Tinh bột, đường, chất xơ · Nguồn năng lượng chính' },
            { id: 'c15_pro', f: 'Protein có nhiều trong?', b: 'Thịt, cá, trứng, sữa, đậu, đỗ' },
            { id: 'c15_lip', f: 'Lipid có vai trò gì?', b: 'Dự trữ năng lượng, chống lạnh' },
            { id: 'c15_min', f: 'Thiếu calcium? Thiếu iodine?', b: 'Xương xốp, yếu · Bướu cổ' },
            { id: 'c15_vit', f: 'Thiếu vitamin A? Thiếu vitamin D?', b: 'Mắt kém, quáng gà · Xương kém phát triển' },
            { id: 'c15_fatvit', f: 'Vitamin tan trong chất béo?', b: 'A, D, E, K' },
            { id: 'c15_keep', f: 'Vì sao phải bảo quản thực phẩm?', b: 'Dễ hư hỏng khi nóng ẩm, sinh chất độc có hại' },
            { id: 'c15_variety', f: 'Vì sao bữa ăn cần nhiều loại thức ăn?', b: 'Mỗi loại cho năng lượng và chất dinh dưỡng khác nhau' }
          ]
        }
      ]
    }
  ]
};
