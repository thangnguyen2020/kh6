/* BÀI 27. VI KHUẨN – SGK KHTN 6 (Kết nối tri thức), trang 92–95
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai27 = {
  id: 'bai27',
  num: 27,
  title: 'Vi khuẩn',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 92–95',
  goals: ['Mô tả được hình dạng và cấu tạo của vi khuẩn. Nhận ra được sự đa dạng của vi khuẩn.', 'Nêu được một số vai trò và ứng dụng của vi khuẩn trong đời sống.', 'Nêu được một số bệnh do vi khuẩn gây ra và cách phòng, tránh bệnh.', 'Vận dụng kiến thức để giải thích các hiện tượng trong thực tiễn.'],
  badge: { id: 'b27', icon: '🦠', name: 'Thợ săn vi khuẩn', desc: 'Hoàn thành [[5]] chặng chính của Bài 27' },
  stages: [
    {
      key: 'v2_shape',
      name: 'Vi khuẩn ở đâu, hình gì?',
      sub: 'Que, xoắn, cầu',
      icon: '🔬',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Hình dạng vi khuẩn',
          slides: [
            {
              art: 'shrink',
              cap: 'Tàu thu nhỏ đi thăm vi khuẩn',
              title: '🔬 Vi khuẩn ở khắp mọi nơi',
              text: 'Chào {name}! **Vi khuẩn** rất nhỏ, chỉ quan sát được bằng **kính hiển vi**. Chúng có ở **khắp mọi nơi**: trong đất, nước, không khí, trong cơ thể người và sinh vật khác.',
              ask: {
                id: 'q27_where',
                q: 'Vi khuẩn sống ở đâu?',
                options: ['Khắp mọi nơi: đất, nước, không khí, cơ thể', 'Chỉ trong nước biển', 'Chỉ trên mặt trăng', 'Chỉ trong tủ lạnh'],
                answer: 0
              }
            },
            {
              art: 'bacteriaShapes',
              cap: 'Hình 27.1: Một số hình dạng vi khuẩn',
              title: '🧪 Ba dạng điển hình',
              text: 'Vi khuẩn có nhiều hình dạng khác nhau, với **ba dạng điển hình**: **hình que**, **hình xoắn**, **hình cầu**.',
              ask: { id: 'q27_shape', q: 'Đâu **không phải** dạng điển hình của vi khuẩn?', options: ['Hình vuông', 'Hình que', 'Hình xoắn', 'Hình cầu'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_cell',
      name: 'Cấu tạo vi khuẩn',
      sub: 'Đơn giản nhất thế giới sống',
      icon: '🦠',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Cấu tạo của vi khuẩn',
          slides: [
            {
              art: 'bacteriumCell',
              cap: 'Hình 27.2: Cấu tạo một vi khuẩn',
              title: '🦠 Một tế bào, chưa có nhân hoàn chỉnh',
              text: 'Vi khuẩn có cấu tạo **đơn bào**, gồm: **thành tế bào** bao ngoài **màng tế bào**, **tế bào chất** và **vùng nhân** (chưa có nhân hoàn chỉnh). Nhiều vi khuẩn có **roi** để di chuyển và **lông** để bám vào tế bào vật chủ.',
              ask: { id: 'q27_roi', q: 'Bộ phận nào giúp vi khuẩn **di chuyển**?', options: ['Roi', 'Lông', 'Vùng nhân', 'Thành tế bào'], answer: 0 }
            },
            {
              art: 'bacteriumCell',
              cap: 'Cấu tạo đơn giản',
              title: '💡 Vì sao vi khuẩn đơn giản nhất?',
              text: 'Vi khuẩn chỉ là **một tế bào nhân sơ**, chưa có nhân hoàn chỉnh. Vì vậy vi khuẩn là sinh vật có cấu tạo cơ thể **đơn giản nhất** trong thế giới sống.',
              ask: {
                id: 'q27_simple',
                q: 'Vì sao vi khuẩn có cấu tạo đơn giản nhất?',
                options: ['Chỉ là một tế bào, chưa có nhân hoàn chỉnh', 'Vì nó có rất nhiều tế bào', 'Vì nó có roi', 'Vì nó có màu xanh'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'flipCards',
          title: 'Cấu tạo vi khuẩn (Hình [[27.2]])',
          intro: 'Lật từng thẻ để biết các phần của vi khuẩn!',
          cards: [
            { name: 'Thành tế bào', icon: '🛡️', props: 'Bao ngoài màng tế bào (hầu hết vi khuẩn có).', uses: 'Bảo vệ tế bào.' },
            { name: 'Màng tế bào', icon: '⭕', props: 'Nằm bên trong thành tế bào.', uses: 'Bao bọc tế bào chất.' },
            { name: 'Tế bào chất', icon: '💧', props: 'Phần bên trong tế bào.', uses: 'Nơi diễn ra các hoạt động sống.' },
            { name: 'Vùng nhân', icon: '🧬', props: 'Vi khuẩn chưa có nhân hoàn chỉnh (nhân sơ).', uses: 'Chứa vật chất di truyền.' },
            { name: 'Roi', icon: '〰️', props: 'Có ở nhiều vi khuẩn.', uses: 'Giúp vi khuẩn di chuyển.' },
            { name: 'Lông', icon: '🪮', props: 'Có ở nhiều vi khuẩn.', uses: 'Giúp vi khuẩn bám vào tế bào vật chủ.' }
          ]
        }
      ]
    },
    {
      key: 'v2_good',
      name: 'Vi khuẩn có lợi',
      sub: 'Tự nhiên và đời sống',
      icon: '🥛',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Vai trò của vi khuẩn',
          slides: [
            {
              art: 'goodBacteria',
              cap: 'Ứng dụng của vi khuẩn',
              title: '🌱 Phần lớn vi khuẩn có lợi',
              text: 'Trong tự nhiên, vi khuẩn **phân giải** xác sinh vật, chất thải thành **chất dinh dưỡng** cho cây; vi khuẩn **cố định nitrogen** từ không khí cho cây.',
              points: ['Trong cơ thể người: giúp **tiêu hoá**, bảo vệ da, tăng cường miễn dịch.', 'Trong đời sống: làm **sữa chua, dưa muối, nước mắm**; sản xuất kháng sinh, thuốc trừ sâu; **xử lí chất thải**.'],
              ask: { id: 'q27_food', q: 'Món nào được làm nhờ vi khuẩn?', options: ['Sữa chua', 'Nước lọc', 'Muối ăn', 'Đường kính'], answer: 0 }
            },
            {
              art: 'goodBacteria',
              cap: 'Sữa chua có vi khuẩn có lợi',
              title: '🥛 Vì sao ăn sữa chua lại ngon cơm?',
              text: 'Sữa chua chứa nhiều **vi khuẩn có lợi**, giúp **tiêu hoá** thức ăn tốt hơn, nên ăn uống ngon miệng hơn.',
              ask: {
                id: 'q27_yog',
                q: 'Ăn sữa chua hằng ngày giúp gì?',
                options: ['Hỗ trợ tiêu hoá, ăn ngon miệng hơn', 'Làm răng mọc nhanh', 'Làm tóc dài ra', 'Không có tác dụng gì'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'order',
          id: 'q27_cycle',
          title: 'Vai trò trong tự nhiên (Hình [[27.3]])',
          intro: 'Xếp vòng tuần hoàn chất dinh dưỡng nhờ vi khuẩn.',
          items: ['🌿 Xác sinh vật và chất thải động vật', '🦠 Vi khuẩn phân giải', '🌱 Chất dinh dưỡng cho cây'],
          outro: 'Ngoài ra **vi khuẩn cố định nitrogen** biến nitrogen trong không khí thành hợp chất nitrogen cho cây. Vi khuẩn rất quan trọng với sự sống trên Trái Đất!'
        }
      ]
    },
    {
      key: 'v2_bad',
      name: 'Bệnh do vi khuẩn',
      sub: 'Tả, lao, nhiễm khuẩn da',
      icon: '🩺',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Một số bệnh do vi khuẩn',
          slides: [
            {
              art: 'badBacteria',
              cap: 'Vi khuẩn có hại',
              title: '⚠️ Vi khuẩn gây bệnh',
              text: 'Một số vi khuẩn gây bệnh nguy hiểm: **lao, viêm phổi, uốn ván, tả, phong**... Chúng còn gây bệnh cho cây trồng, vật nuôi và làm **thức ăn bị hỏng**.',
              points: ['**Bệnh tả**: tiêu chảy, nôn, sốt cao; lây qua **ăn uống**.', '**Nhiễm khuẩn da** (tụ cầu vàng): sưng đỏ; lây khi **tiếp xúc**.', '**Lao phổi**: ho kéo dài, sốt, mệt; lây qua **đường hô hấp**.'],
              ask: { id: 'q27_cholera', q: 'Bệnh tả lây truyền qua đường nào?', options: ['Đường ăn, uống', 'Đường hô hấp', 'Qua ánh nắng', 'Qua tiếng ồn'], answer: 0 }
            },
            {
              art: 'badBacteria',
              opt: { prevent: true },
              cap: 'Phòng bệnh do vi khuẩn',
              title: '🧼 Phòng bệnh thế nào?',
              text: 'Giữ **vệ sinh cá nhân**, **ăn chín uống sôi**, **bảo quản thức ăn** cẩn thận, giữ môi trường sạch. Không ăn thức ăn **ôi thiu**. Chỉ dùng **thuốc kháng sinh** theo chỉ định của bác sĩ để tránh **kháng thuốc**.',
              ask: {
                id: 'q27_anti',
                q: 'Dùng thuốc kháng sinh tuỳ tiện sẽ dẫn đến điều gì?',
                options: ['Vi khuẩn kháng thuốc, khó chữa bệnh', 'Khỏi bệnh nhanh hơn', 'Không ảnh hưởng gì', 'Cơ thể cao lớn hơn'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Bệnh do vi khuẩn',
          intro: 'Chạm vào từng bệnh, rồi chọn **cách lây** của nó.',
          materials: ['Qua đường ăn, uống', 'Qua da bị tổn thương', 'Qua đường hô hấp'],
          items: [
            { name: 'Bệnh tả (tiêu chảy, nôn, sốt cao)', icon: '🚽', answer: 'Qua đường ăn, uống' },
            { name: 'Nhiễm khuẩn da do tụ cầu vàng', icon: '🩹', answer: 'Qua da bị tổn thương' },
            { name: 'Lao phổi (ho kéo dài, sốt, mệt)', icon: '🫁', answer: 'Qua đường hô hấp' }
          ],
          outro: 'Phòng bệnh: giữ **vệ sinh cá nhân**, **vệ sinh ăn uống**, **vệ sinh môi trường**. Chỉ dùng kháng sinh theo chỉ định của bác sĩ, tránh bị **kháng thuốc**.'
        },
        {
          type: 'sortBins',
          title: 'Có lợi hay có hại?',
          intro: 'Kéo từng việc vào đúng thùng.',
          bins: [{ id: 'loi', icon: '😊', name: 'Vi khuẩn có lợi' }, { id: 'hai', icon: '😷', name: 'Vi khuẩn có hại' }],
          items: [
            { icon: '🥛', name: 'Làm sữa chua', bin: 'loi' },
            { icon: '🥒', name: 'Làm dưa muối', bin: 'loi' },
            { icon: '🐟', name: 'Làm nước mắm', bin: 'loi' },
            { icon: '💊', name: 'Sản xuất kháng sinh', bin: 'loi' },
            { icon: '♻️', name: 'Xử lí chất thải', bin: 'loi' },
            { icon: '🤒', name: 'Gây bệnh tả', bin: 'hai' },
            { icon: '🫁', name: 'Gây bệnh lao phổi', bin: 'hai' },
            { icon: '🍅', name: 'Héo xanh cà chua', bin: 'hai' },
            { icon: '🍲', name: 'Làm thức ăn ôi thiu', bin: 'hai' }
          ],
          outro: 'Nhớ: **đa số vi khuẩn có lợi**, chỉ một số có hại.'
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
            { id: 'q27_3', q: 'Vi khuẩn có mấy dạng điển hình?', options: ['[[2]]', '[[3]]', '[[4]]', '[[5]]'], answer: 1 },
            { id: 'q27_shapes', q: 'Ba dạng điển hình của vi khuẩn là:', options: ['Que, xoắn, cầu', 'Vuông, tròn, tam giác', 'Lá, hoa, quả', 'Dài, ngắn, tròn'], answer: 0 },
            { id: 'q27_cell', q: 'Vi khuẩn có cấu tạo:', options: ['Đơn bào', 'Đa bào', 'Không có tế bào', 'Gồm nhiều mô'], answer: 0 },
            { id: 'q27_see', q: 'Muốn quan sát vi khuẩn cần dùng:', options: ['Kính hiển vi', 'Kính lúp nhỏ', 'Mắt thường', 'Ống nhòm'], answer: 0 },
            { id: 'q27_body', q: 'Trong cơ thể người có thể chứa đến bao nhiêu vi khuẩn?', options: ['Hàng trăm nghìn tỉ', 'Vài chục', 'Một nghìn', 'Không có con nào'], answer: 0 },
            { id: 'q27_most', q: 'Phần lớn vi khuẩn:', options: ['Có lợi', 'Có hại', 'Đã tuyệt chủng', 'Sống trên Mặt Trăng'], answer: 0 },
            { id: 'q27_temp', q: 'Nuôi "dấu vân tay vi khuẩn" ở nhiệt độ khoảng:', options: ['[[30 – 37 °C]]', '[[0 °C]]', '[[100 °C]]', '[[−10 °C]]'], answer: 0 },
            { id: 'q27_days', q: 'Sau bao lâu thì thấy vi khuẩn mọc theo hình bàn tay?', options: ['[[2]] ngày', '[[2]] phút', '[[2]] tháng', '[[2]] năm'], answer: 0 },
            { id: 'q27_boil', q: 'Tiệt trùng khay nuôi bằng cách đun sôi trong bao lâu?', options: ['[[15]] phút', '[[1]] phút', '[[5]] giờ', '[[2]] ngày'], answer: 0 },
            { id: 'q27_agar', q: 'Lớp thạch nuôi vi khuẩn dày khoảng:', options: ['[[4]] mm', '[[4]] cm', '[[40]] cm', '[[4]] m'], answer: 0 },
            { id: 'q27_tb', q: 'Bệnh lao phổi lây qua đường nào?', options: ['Hô hấp', 'Ăn uống', 'Vết muỗi đốt', 'Không lây'], answer: 0 },
            {
              id: 'q27_lactic',
              q: 'Dưa muối, sữa chua, pho mát dùng vi khuẩn gì?',
              options: ['Vi khuẩn lên men lactic', 'Vi khuẩn tả', 'Vi khuẩn lao', 'Vi khuẩn tụ cầu vàng'],
              answer: 0
            },
            {
              id: 'q27_prevent',
              q: 'Cách phòng bệnh do vi khuẩn:',
              options: ['Vệ sinh cá nhân, ăn uống, môi trường', 'Tự uống kháng sinh khi nào thích', 'Ăn thức ăn ôi thiu', 'Không rửa tay'],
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
          intro: 'Tìm đúng đôi!',
          pairs: [
            ['Roi', 'Giúp di chuyển'],
            ['Lông', 'Giúp bám vào vật chủ'],
            ['Bệnh tả', 'Lây qua ăn uống'],
            ['Lao phổi', 'Lây qua hô hấp'],
            ['Sữa chua', 'Vi khuẩn lên men lactic'],
            ['Kháng sinh', 'Dùng theo chỉ định bác sĩ']
          ]
        }
      ]
    },
    {
      key: 'v2_draw',
      bonus: true,
      name: 'Góc họa sĩ',
      sub: 'Vẽ vi khuẩn',
      icon: '🎨',
      minutes: 5,
      steps: [
        {
          type: 'draw',
          title: 'Vẽ vi khuẩn',
          intro: 'Chọn một tranh để vẽ nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'bacterium',
              name: '🦠 Cấu tạo vi khuẩn',
              hint: 'Tô mỗi phần một màu: thành tế bào, màng tế bào, tế bào chất, vùng nhân, roi.',
              shapes: [
                { e: [440, 360, 300, 170] },
                { e: [440, 360, 275, 148] },
                { p: 'M380 340 q30 -40 60 0 t60 0 t40 20 q-40 40 -100 10 t-60 -30 z' },
                { p: 'M740 360 q40 -40 80 0 t80 0' },
                { p: 'M200 250 l-30 -30 M260 215 l-20 -35 M330 196 l-10 -38 M200 470 l-30 30 M260 505 l-20 35' },
                { t: [440, 130, 'Thành tế bào', 26] },
                { t: [440, 600, 'Màng tế bào', 26] },
                { t: [460, 430, 'Vùng nhân', 24] },
                { t: [320, 300, 'Tế bào chất', 22] },
                { t: [850, 300, 'Roi', 26] },
                { t: [140, 200, 'Lông', 26] }
              ]
            },
            {
              id: 'shapes',
              name: '🔬 3 hình dạng',
              hint: 'Vẽ vi khuẩn đúng hình dạng vào mỗi ô: hình que, hình xoắn, hình cầu.',
              shapes: [{ b: [40, 120, 280, 480, 'Hình que'] }, { b: [340, 120, 280, 480, 'Hình xoắn'] }, { b: [640, 120, 280, 480, 'Hình cầu'] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ món ăn có vi khuẩn có lợi: sữa chua, dưa muối...' }
          ],
          after: { id: 'q27_move', q: 'Bộ phận giúp vi khuẩn di chuyển là:', options: ['Roi', 'Lông', 'Vùng nhân', 'Màng tế bào'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 27',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c27_def', f: 'Vi khuẩn là gì?', b: 'Cơ thể đơn bào, nhân sơ, rất nhỏ, chỉ thấy qua kính hiển vi' },
            { id: 'c27_shapes', f: '[[3]] dạng điển hình của vi khuẩn?', b: 'Hình que, hình xoắn, hình cầu' },
            { id: 'c27_parts', f: 'Cấu tạo vi khuẩn?', b: 'Thành tế bào, màng tế bào, tế bào chất, vùng nhân; nhiều loài có roi, lông' },
            { id: 'c27_good', f: 'Ứng dụng của vi khuẩn?', b: 'Sữa chua, dưa muối, nước mắm, kháng sinh, thuốc trừ sâu, xử lí chất thải' },
            { id: 'c27_bad', f: 'Kể bệnh do vi khuẩn ở người', b: 'Lao, viêm phổi, uốn ván, tả, phong...' },
            { id: 'c27_plant', f: 'Bệnh do vi khuẩn ở cây, vật nuôi?', b: 'Héo xanh cà chua, thối nhũn bắp cải, tụ huyết trùng, đóng dấu lợn' },
            { id: 'c27_prev', f: 'Phòng bệnh do vi khuẩn?', b: 'Vệ sinh cá nhân, vệ sinh ăn uống, vệ sinh môi trường' },
            { id: 'c27_anti', f: 'Dùng kháng sinh tuỳ tiện gây ra gì?', b: 'Kháng thuốc, khó điều trị bệnh' },
            { id: 'c27_print', f: 'Nuôi "dấu vân tay vi khuẩn": nhiệt độ và thời gian?', b: '[[30 – 37 °C]], sau [[2]] ngày' }
          ]
        }
      ]
    }
  ]
};
