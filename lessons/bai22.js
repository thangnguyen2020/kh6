/* BÀI 22. CƠ THỂ SINH VẬT – SGK KHTN 6 (Kết nối tri thức), trang 75–78
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai22 = {
  id: 'bai22',
  num: 22,
  title: 'Cơ thể sinh vật',
  chapter: 'Chương VI',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 75–78',
  goals: ['Nhận biết được cơ thể sống.', 'Nhận biết được cơ thể đơn bào và cơ thể đa bào. Lấy được ví dụ minh hoạ.'],
  badge: { id: 'b22', icon: '🐘', name: 'Nhà sinh vật học nhí', desc: 'Hoàn thành [[5]] chặng chính của Bài 22' },
  stages: [
    {
      key: 'v2_what',
      name: 'Cơ thể là gì?',
      sub: 'Con ếch và trùng biến hình',
      icon: '🐸',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Cơ thể sinh vật',
          slides: [
            {
              art: 'frogAmoeba',
              cap: 'Con ếch và trùng biến hình (amip)',
              title: '🔬 Vì sao chỉ thấy amip qua kính hiển vi?',
              text: 'Chào {name}! Mắt thường dễ thấy **con ếch**, nhưng **trùng biến hình** chỉ thấy được dưới **kính hiển vi**. Điều đó liên quan đến **số lượng tế bào**: con ếch có rất nhiều tế bào, còn trùng biến hình chỉ có **một tế bào**.',
              ask: {
                id: 'q22_amip',
                q: 'Vì sao trùng biến hình phải xem bằng kính hiển vi?',
                options: ['Vì cơ thể chỉ có một tế bào, rất nhỏ', 'Vì nó sống dưới nước', 'Vì nó trong suốt hoàn toàn', 'Vì nó chạy rất nhanh'],
                answer: 0
              }
            },
            {
              art: 'lifeProcesses',
              cap: 'Hình 22.1: Các quá trình sống cơ bản',
              title: '🌱 Cơ thể là gì?',
              text: '**Cơ thể** là một cá thể sinh vật có khả năng thực hiện các **quá trình sống cơ bản**.',
              points: ['**Cảm ứng và vận động**: cảm nhận và phản ứng với thay đổi của môi trường.', '**Sinh trưởng**: cơ thể lớn lên về kích thước.', '**Sinh sản**: tạo ra con non.', '**Dinh dưỡng**: lấy thức ăn, nước.', '**Hô hấp**: lấy oxygen, thải carbon dioxide qua hít vào, thở ra.', '**Bài tiết**: loại bỏ các chất thải.'],
              ask: { id: 'q22_grow', q: 'Quá trình cơ thể **lớn lên về kích thước** gọi là gì?', options: ['Sinh trưởng', 'Sinh sản', 'Bài tiết', 'Cảm ứng'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Ghép quá trình sống (Hình [[22.1]])',
          intro: 'Chạm vào từng mô tả, rồi chọn **tên quá trình sống** phù hợp.',
          materials: ['Cảm ứng và vận động', 'Sinh trưởng', 'Sinh sản', 'Dinh dưỡng', 'Hô hấp', 'Bài tiết'],
          items: [
            { name: 'Cảm nhận và phản ứng với sự thay đổi của môi trường', icon: '👂', answer: 'Cảm ứng và vận động' },
            { name: 'Cơ thể lớn lên về kích thước', icon: '📏', answer: 'Sinh trưởng' },
            { name: 'Tạo ra con non', icon: '🐣', answer: 'Sinh sản' },
            { name: 'Lấy thức ăn, nước', icon: '🍽️', answer: 'Dinh dưỡng' },
            { name: 'Lấy oxygen, thải carbon dioxide', icon: '🌬️', answer: 'Hô hấp' },
            { name: 'Loại bỏ các chất thải', icon: '🚽', answer: 'Bài tiết' }
          ],
          outro: 'Tuyệt! Vật sống thực hiện được các quá trình sống này. Vật không sống thì không.'
        }
      ]
    },
    {
      key: 'v2_living',
      name: 'Vật sống, vật không sống',
      sub: 'Hình 22.2, chiếc ô tô',
      icon: '🚗',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Nhận biết vật sống',
          slides: [
            {
              art: 'livingVsCar',
              cap: 'Bạn nhỏ và chiếc ô tô',
              title: '🧒 Vật sống có gì đặc biệt?',
              text: 'Ô tô cũng lấy **oxygen** để đốt xăng và thải khí **carbon dioxide**, giống như vật sống hô hấp. Nhưng ô tô **không lớn lên, không sinh sản, không cảm ứng** nên **không phải vật sống**.',
              good: ['Vật sống: lớn lên, sinh sản, cảm ứng, dinh dưỡng, hô hấp, bài tiết.'],
              bad: ['Vật không sống: không tự thực hiện các quá trình sống đó.'],
              ask: {
                id: 'q22_car',
                q: 'Vì sao ô tô **không phải** vật sống?',
                options: ['Vì không lớn lên, không sinh sản', 'Vì không chuyển động được', 'Vì không dùng oxygen', 'Vì làm bằng kim loại màu đỏ'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Vật sống hay vật không sống? (Hình [[22.2]])',
          intro: 'Kéo từng thứ vào đúng thùng nhé!',
          bins: [{ id: 'song', icon: '🌱', name: 'Vật sống' }, { id: 'khong', icon: '🪨', name: 'Vật không sống' }],
          items: [
            { icon: '🐕', name: 'Con chó', bin: 'song' },
            { icon: '🌳', name: 'Cái cây', bin: 'song' },
            { icon: '🐦', name: 'Con chim', bin: 'song' },
            { icon: '👧', name: 'Bạn nhỏ', bin: 'song' },
            { icon: '🚗', name: 'Ô tô', bin: 'khong' },
            { icon: '🪨', name: 'Hòn đá', bin: 'khong' },
            { icon: '🏠', name: 'Ngôi nhà', bin: 'khong' },
            { icon: '🚲', name: 'Xe đạp', bin: 'khong' }
          ],
          outro: 'Vật sống lớn lên, sinh sản, cảm ứng, lấy thức ăn, hô hấp, bài tiết. Vật không sống thì không làm được những việc đó.'
        }
      ]
    },
    {
      key: 'v2_cells',
      name: 'Đơn bào và đa bào',
      sub: 'Một tế bào hay nhiều tế bào',
      icon: '🦠',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Cơ thể đơn bào và cơ thể đa bào',
          slides: [
            {
              art: 'unicell',
              cap: 'Hình 22.3: Một số cơ thể đơn bào',
              title: '1️⃣ Cơ thể đơn bào',
              text: '**Cơ thể đơn bào** có tổ chức đơn giản, cơ thể chỉ là **một tế bào**. Tế bào này **thực hiện tất cả** các quá trình sống.',
              points: ['Ví dụ: **vi khuẩn**, **nấm men**, **trùng biến hình** (nguyên sinh động vật).'],
              ask: { id: 'q22_uni', q: 'Sinh vật nào là cơ thể **đơn bào**?', options: ['Nấm men', 'Con thỏ', 'Cây quất', 'Con bướm'], answer: 0 }
            },
            {
              art: 'multicell',
              cap: 'Hình 22.4: Một số cơ thể đa bào',
              title: '🔢 Cơ thể đa bào',
              text: '**Cơ thể đa bào** gồm **nhiều tế bào**. Mỗi loại tế bào thường làm **một chức năng riêng** nhưng **phối hợp** với nhau thực hiện các quá trình sống của cơ thể.',
              points: ['Ví dụ: cây quất, cây hoa mai, con thỏ, con bướm, "cây" nấm, con người.'],
              ask: {
                id: 'q22_multi',
                q: 'Trong cơ thể đa bào, các tế bào:',
                options: ['Mỗi loại làm việc riêng nhưng phối hợp với nhau', 'Đều làm giống hệt nhau', 'Không liên quan gì đến nhau', 'Chỉ có một tế bào làm việc'],
                answer: 0
              }
            },
            {
              art: 'frogAmoeba',
              cap: 'Em có biết?',
              title: '💡 Vì sao cơ thể đa bào cần tế bào chuyên hoá?',
              text: 'Cơ thể đơn bào **nhỏ**, mặt ngoài tiếp xúc nhiều với môi trường nên trao đổi chất **nhanh**. Cơ thể đa bào **lớn**, chất không đi thẳng qua màng tới mọi tế bào được, nên cần các tế bào **chuyên hoá** để cung cấp đủ chất.'
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Đơn bào hay đa bào?',
          intro: 'Kéo từng sinh vật vào đúng nhóm.',
          bins: [{ id: 'don', icon: '🦠', name: 'Cơ thể đơn bào (1 tế bào)' }, { id: 'da', icon: '🐰', name: 'Cơ thể đa bào (nhiều tế bào)' }],
          items: [
            { icon: '🦠', name: 'Vi khuẩn', bin: 'don' },
            { icon: '🍞', name: 'Nấm men bánh mì', bin: 'don' },
            { icon: '🫧', name: 'Trùng biến hình', bin: 'don' },
            { icon: '🍊', name: 'Cây quất', bin: 'da' },
            { icon: '🐰', name: 'Con thỏ', bin: 'da' },
            { icon: '🦋', name: 'Con bướm', bin: 'da' },
            { icon: '🌼', name: 'Cây hoa mai', bin: 'da' },
            { icon: '🍄', name: 'Cây nấm', bin: 'da' }
          ],
          outro: 'Hầu hết sinh vật có kích thước khác nhau là do **số lượng tế bào** khác nhau.'
        }
      ]
    },
    {
      key: 'v2_care',
      name: 'Chăm sóc sinh vật',
      sub: 'Vận dụng điều đã học',
      icon: '💚',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Vận dụng',
          slides: [
            {
              art: 'lifeProcesses',
              cap: 'Sinh vật cần được đáp ứng các quá trình sống',
              title: '🪴 Chăm sóc cây và vật nuôi',
              text: 'Biết các quá trình sống giúp ta **chăm sóc, bảo vệ sinh vật**: cây cần nước, ánh sáng, không khí; vật nuôi cần thức ăn, nước uống, chỗ ở sạch, thoáng.',
              points: ['Tưới cây và để cây nơi có ánh sáng: giúp cây **dinh dưỡng**, **sinh trưởng**.', 'Cho vật nuôi ăn đủ, chuồng thoáng: giúp **hô hấp**, **bài tiết** tốt.'],
              ask: {
                id: 'q22_care',
                q: 'Để chậu cây trong tủ tối nhiều ngày, cây sẽ ra sao?',
                options: ['Yếu dần vì thiếu ánh sáng để sống', 'Lớn nhanh hơn', 'Không thay đổi gì', 'Ra hoa nhiều hơn'],
                answer: 0
              }
            },
            {
              art: 'livingVsCar',
              cap: 'Ôn nhanh',
              title: '🧠 Bông hỏi nhanh',
              text: 'Một chiếc **lá khô rụng** trên sân có còn là cơ thể sống không? Lá khô không còn dinh dưỡng, hô hấp, lớn lên... nên **không còn sống**.',
              ask: { id: 'q22_leaf', q: 'Vật nào sau đây là **vật sống**?', options: ['Cây hoa mai đang ra hoa', 'Hòn đá', 'Chiếc lá khô đã rụng', 'Chiếc xe máy'], answer: 0 }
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
            { id: 'q22_6', q: 'Hình [[22.1]] nêu bao nhiêu quá trình sống cơ bản?', options: ['[[4]]', '[[5]]', '[[6]]', '[[8]]'], answer: 2 },
            { id: 'q22_one', q: 'Cơ thể đơn bào có bao nhiêu tế bào?', options: ['[[1]]', '[[2]]', '[[10]]', 'Rất nhiều'], answer: 0 },
            { id: 'q22_amip', q: 'Trùng biến hình (amip) là cơ thể:', options: ['Đơn bào', 'Đa bào', 'Không sống', 'Thực vật'], answer: 0 },
            { id: 'q22_rabbit', q: 'Con thỏ là cơ thể:', options: ['Đa bào', 'Đơn bào', 'Không sống', 'Vi khuẩn'], answer: 0 },
            { id: 'q22_yeast', q: 'Nấm men bánh mì là cơ thể:', options: ['Đơn bào', 'Đa bào', 'Động vật', 'Vật không sống'], answer: 0 },
            {
              id: 'q22_car',
              q: 'Vì sao ô tô **không** phải vật sống?',
              options: ['Không lớn lên, không sinh sản', 'Vì ô tô chạy nhanh', 'Vì ô tô dùng xăng', 'Vì ô tô có bánh xe'],
              answer: 0
            },
            {
              id: 'q22_size',
              q: 'Sinh vật có kích thước khác nhau chủ yếu do:',
              options: ['Số lượng tế bào khác nhau', 'Màu sắc khác nhau', 'Tuổi khác nhau', 'Tên khác nhau'],
              answer: 0
            },
            { id: 'q22_scope', q: 'Muốn thấy trùng biến hình cần dùng:', options: ['Kính hiển vi', 'Mắt thường', 'Thước kẻ', 'Nhiệt kế'], answer: 0 },
            { id: 'q22_grow', q: '"Cơ thể lớn lên về kích thước" là quá trình:', options: ['Sinh trưởng', 'Sinh sản', 'Bài tiết', 'Hô hấp'], answer: 0 },
            {
              id: 'q22_multi',
              q: 'Ở cơ thể đa bào, các tế bào:',
              options: ['Phối hợp với nhau thực hiện quá trình sống', 'Hoạt động riêng, không liên quan', 'Đều giống hệt nhau', 'Không làm gì cả'],
              answer: 0
            },
            { id: 'q22_excrete', q: '"Loại bỏ các chất thải" là quá trình:', options: ['Bài tiết', 'Dinh dưỡng', 'Cảm ứng', 'Sinh trưởng'], answer: 0 }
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
          intro: 'Tìm đúng đôi **quá trình sống** và **ý nghĩa** của nó!',
          pairs: [
            ['Sinh trưởng', 'Lớn lên về kích thước'],
            ['Sinh sản', 'Tạo ra con non'],
            ['Dinh dưỡng', 'Lấy thức ăn, nước'],
            ['Hô hấp', 'Lấy oxygen, thải carbon dioxide'],
            ['Bài tiết', 'Loại bỏ chất thải'],
            ['Cảm ứng', 'Phản ứng với môi trường']
          ]
        }
      ]
    },
    {
      key: 'v2_draw',
      bonus: true,
      name: 'Góc họa sĩ',
      sub: 'Vẽ cơ thể sống',
      icon: '🎨',
      minutes: 5,
      steps: [
        {
          type: 'draw',
          title: 'Vẽ cơ thể sống',
          intro: 'Chọn một tranh để vẽ nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'life6',
              name: '🐘 6 quá trình sống',
              hint: 'Vẽ con vật em thích ở giữa, rồi vẽ vào mỗi ô một hình minh hoạ cho quá trình sống đó.',
              shapes: [
                { c: [480, 370, 140] },
                { b: [20, 40, 280, 180, 'Cảm ứng'] },
                { b: [340, 20, 280, 150, 'Sinh trưởng'] },
                { b: [660, 40, 280, 180, 'Sinh sản'] },
                { b: [20, 500, 280, 180, 'Dinh dưỡng'] },
                { b: [340, 560, 280, 150, 'Hô hấp'] },
                { b: [660, 500, 280, 180, 'Bài tiết'] }
              ]
            },
            {
              id: 'cells',
              name: '🦠 Đơn bào – đa bào',
              hint: 'Bên trái vẽ [[1]] tế bào (cơ thể đơn bào). Bên phải vẽ con vật được ghép từ thật nhiều tế bào!',
              shapes: [{ b: [40, 80, 400, 560, 'Đơn bào'] }, { b: [520, 80, 400, 560, 'Đa bào'] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ một vật sống và một vật không sống.' }
          ],
          after: { id: 'q22_def', q: 'Cơ thể đơn bào là gì?', options: ['Cơ thể chỉ có một tế bào', 'Cơ thể có hai tế bào', 'Cơ thể không có tế bào', 'Cơ thể rất to'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 22',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c22_def', f: 'Cơ thể là gì?', b: 'Một cá thể sinh vật thực hiện được các quá trình sống cơ bản' },
            { id: 'c22_6', f: 'Kể [[6]] quá trình sống cơ bản', b: 'Cảm ứng và vận động, sinh trưởng, sinh sản, dinh dưỡng, hô hấp, bài tiết' },
            { id: 'c22_uni', f: 'Cơ thể đơn bào là gì? Ví dụ?', b: 'Chỉ [[1]] tế bào · Vi khuẩn, nấm men, nguyên sinh động vật' },
            { id: 'c22_multi', f: 'Cơ thể đa bào là gì? Ví dụ?', b: 'Nhiều tế bào phối hợp · Cây quất, con thỏ, con người' },
            { id: 'c22_resp', f: 'Hô hấp là gì?', b: 'Lấy oxygen, thải carbon dioxide qua hít vào, thở ra' },
            { id: 'c22_car', f: 'Ô tô có phải vật sống?', b: 'Không: không lớn lên, không sinh sản, không cảm ứng' },
            { id: 'c22_size', f: 'Vì sao sinh vật to nhỏ khác nhau?', b: 'Do số lượng tế bào khác nhau' }
          ]
        }
      ]
    }
  ]
};
