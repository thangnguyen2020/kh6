/* BÀI 18. TẾ BÀO – ĐƠN VỊ CƠ BẢN CỦA SỰ SỐNG – SGK KHTN 6 (Kết nối tri thức), trang 64–66
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai18 = {
  id: 'bai18',
  num: 18,
  title: 'Tế bào – Đơn vị cơ bản của sự sống',
  chapter: 'Chương V',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 64–66',
  goals: ['Nêu được khái niệm, chức năng của tế bào.', 'Nhận biết được tế bào là đơn vị cấu trúc của sự sống.', 'Nêu được hình dạng và kích thước của một số loại tế bào.'],
  badge: { id: 'b18', icon: '🔬', name: 'Nhà thám hiểm tế bào', desc: 'Hoàn thành [[5]] chặng chính của Bài 18' },
  stages: [
    {
      key: 'v2_what',
      name: 'Tế bào là gì?',
      sub: 'Viên gạch của sự sống',
      icon: '🧱',
      minutes: 5,
      steps: [
        {
          type: 'slides',
          title: 'Tế bào là gì?',
          slides: [
            {
              art: 'brickCell',
              cap: 'Ngôi nhà xây từ gạch, cơ thể xây từ tế bào',
              title: '🧱 Viên gạch của sự sống',
              text: 'Chào {name}! Mỗi ngôi nhà được xây từ **nhiều viên gạch**. Còn các sinh vật quanh ta: cây cối, con vật, chính chúng ta, được cấu tạo từ những đơn vị **rất nhỏ bé** gọi là **tế bào**.',
              ask: { id: 'q18_brick', q: 'Cơ thể sinh vật được cấu tạo từ:', options: ['Tế bào', 'Gạch', 'Đá', 'Kim loại'], answer: 0 }
            },
            {
              art: 'lifeOfCell',
              cap: 'Tế bào thực hiện đủ các quá trình sống',
              title: '💗 Tế bào nhỏ mà có võ',
              text: 'Tuy nhỏ bé nhưng tế bào thực hiện **đầy đủ các quá trình sống cơ bản**: **lớn lên**, **hấp thụ chất dinh dưỡng**, **hô hấp**, **cảm ứng**, **bài tiết** và **sinh sản**.',
              ask: { id: 'q18_life', q: 'Quá trình nào tế bào **thực hiện được**?', options: ['Hô hấp và sinh sản', 'Chỉ nằm yên', 'Không làm gì', 'Chỉ đổi màu'], answer: 0 }
            },
            {
              art: 'hookeCork',
              cap: 'Hình 18.3: Kính hiển vi và tế bào vỏ cây năm 1665',
              title: '🔭 Người đầu tiên thấy tế bào',
              text: 'Năm **1665**, nhà khoa học người Anh **Rô-bớc Húc** soi một mẫu vỏ cây bằng kính hiển vi đơn giản, thấy hàng trăm cấu trúc giống **những hộp nhỏ** và gọi chúng là **"tế bào"**. Vì mọi cơ thể sống đều cấu tạo từ tế bào, tế bào là **"đơn vị cơ bản của sự sống"**.',
              ask: {
                id: 'q18_hooke',
                q: 'Vì sao tế bào là đơn vị cơ bản của sự sống?',
                options: ['Mọi cơ thể sống đều cấu tạo từ tế bào', 'Tế bào rất to', 'Tế bào chỉ có ở cây', 'Tế bào không sống'],
                answer: 0
              }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_shape',
      name: 'Hình dạng tế bào',
      sub: 'Mỗi loại một kiểu',
      icon: '🔷',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Hình dạng tế bào',
          slides: [
            {
              art: 'cellShapes',
              cap: 'Hình 18.1: Hình dạng một số loại tế bào',
              title: '🔷 Mỗi tế bào một hình',
              text: 'Có nhiều loại tế bào với hình dạng khác nhau: tế bào **da** dẹt, xếp sát nhau; tế bào **thần kinh** có nhiều nhánh dài để **truyền tin**; tế bào **vi khuẩn** hình que; tế bào **lá cây** hình hộp. Hình dạng thường **phản ánh chức năng** của tế bào.',
              ask: { id: 'q18_neuron', q: 'Tế bào thần kinh có nhiều nhánh dài để:', options: ['Truyền thông tin đi xa', 'Làm đẹp', 'Chứa nước', 'Bơi trong máu'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Tế bào này hình gì?',
          intro: 'Chạm vào từng loại tế bào rồi chọn **hình dạng** đúng.',
          materials: ['Hình que', 'Hình sao, nhiều nhánh', 'Hình hộp chữ nhật', 'Hình cầu', 'Hình đĩa lõm'],
          items: [
            { name: 'Tế bào vi khuẩn', icon: '🦠', answer: 'Hình que' },
            { name: 'Tế bào thần kinh', icon: '🧠', answer: 'Hình sao, nhiều nhánh' },
            { name: 'Tế bào lá cây', icon: '🍃', answer: 'Hình hộp chữ nhật' },
            { name: 'Tế bào trứng cá', icon: '🐟', answer: 'Hình cầu' },
            { name: 'Tế bào hồng cầu', icon: '🩸', answer: 'Hình đĩa lõm' }
          ],
          outro: 'Các loại tế bào khác nhau thường có **hình dạng khác nhau**, phù hợp với **chức năng** của chúng.'
        }
      ]
    },
    {
      key: 'v2_size',
      name: 'Kích thước tế bào',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🔎',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Kích thước tế bào',
          slides: [
            {
              art: 'cellSizes',
              cap: 'Hình 18.2: Kích thước một số loại tế bào',
              title: '📏 To nhỏ khác nhau',
              text: 'Kích thước tế bào **khác nhau** giữa các sinh vật và các cơ quan. Rất ít tế bào **đủ lớn** để nhìn bằng **mắt thường** như **trứng cá, tép bưởi**. **Hầu hết** tế bào đều **rất nhỏ**, phải dùng **kính hiển vi** mới thấy.',
              ask: { id: 'q18_eye', q: 'Tế bào nào thấy được bằng **mắt thường**?', options: ['Tế bào trứng cá', 'Tế bào vi khuẩn', 'Tế bào da người', 'Tế bào lá cây'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'cellZoom',
          title: 'Phòng thí nghiệm: phóng to để tìm tế bào',
          intro: 'Chọn từng mẫu vật ở trên, kéo thanh **Phóng to** dần dần cho đến khi thấy **tế bào**.',
          tasks: [
            { k: 'leaf', t: 'Tìm tế bào trong **lá cây**' },
            { k: 'skin', t: 'Tìm tế bào trong **da tay**' },
            { k: 'onion', t: 'Tìm tế bào trong **vảy hành**' },
            { k: 'egg', t: 'Soi **trứng cá**' }
          ],
          questions: [
            {
              id: 'q18_lab1',
              q: 'Muốn thấy tế bào lá cây, em cần phóng to khoảng:',
              options: ['Hàng trăm lần (kính hiển vi)', 'Không cần phóng to', '2 lần', 'Chỉ cần đeo kính râm'],
              answer: 0
            },
            { id: 'q18_lab2', q: 'Mẫu vật nào mỗi tế bào đủ to để thấy bằng mắt thường?', options: ['Trứng cá', 'Lá cây', 'Da tay', 'Vảy hành'], answer: 0 }
          ],
          outro: 'Hầu hết tế bào **rất nhỏ** vì chất dinh dưỡng và oxygen phải đi vào qua **bề mặt** tế bào. Tế bào quá to thì các chất đi vào **không đủ nhanh**!'
        }
      ]
    },
    {
      key: 'v2_debate',
      name: 'Ai nói đúng?',
      sub: 'Tranh luận về tế bào',
      icon: '💬',
      minutes: 4,
      steps: [
        {
          type: 'quiz',
          title: 'Bốn bạn tranh luận',
          questions: [
            {
              id: 'q18_d1',
              q: 'Bạn A: "Tất cả tế bào đều cùng hình dạng." Bạn A:',
              options: ['Sai, vì tế bào thần kinh và tế bào da khác hình dạng', 'Đúng hoàn toàn', 'Đúng với mọi sinh vật', 'Không thể biết'],
              answer: 0,
              explain: 'Tế bào thần kinh có nhiều nhánh, tế bào da dẹt: hình dạng **khác nhau**.'
            },
            {
              id: 'q18_d2',
              q: 'Bạn B: "Tất cả tế bào có cùng kích thước." Bạn B:',
              options: ['Sai, vì trứng cá to hơn vi khuẩn rất nhiều', 'Đúng', 'Đúng với động vật', 'Đúng với thực vật'],
              answer: 0,
              explain: 'Trứng cá nhìn được bằng mắt thường, vi khuẩn phải dùng kính hiển vi.'
            },
            {
              id: 'q18_d3',
              q: 'Bạn D: "Các loại tế bào khác nhau thường có kích thước và hình dạng khác nhau." Bạn D:',
              options: ['Đúng', 'Sai', 'Chỉ đúng với cây', 'Chỉ đúng với người'],
              answer: 0,
              explain: 'Bạn **D** nói đúng!'
            },
            {
              id: 'q18_d4',
              q: 'Vì sao mỗi loại tế bào có hình dạng riêng?',
              options: ['Để phù hợp với chức năng của nó', 'Do ngẫu nhiên', 'Để có màu đẹp', 'Vì không có lí do'],
              answer: 0,
              explain: 'Hình dạng tế bào **phản ánh chức năng**.'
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
            { id: 'q18_c1', q: 'Đơn vị cơ bản cấu tạo nên cơ thể sống là:', options: ['Tế bào', 'Cơ quan', 'Phân tử nước', 'Hạt cát'], answer: 0 },
            { id: 'q18_c2', q: 'Tế bào thực hiện được quá trình nào?', options: ['Sinh trưởng, hô hấp, sinh sản...', 'Chỉ hô hấp', 'Chỉ sinh sản', 'Không quá trình nào'], answer: 0 },
            { id: 'q18_c3', q: 'Người đầu tiên quan sát và gọi tên "tế bào" là:', options: ['Rô-bớc Húc', 'Niu-tơn', 'Ê-đi-xơn', 'Lu-i Pa-xtơ'], answer: 0 },
            { id: 'q18_c4', q: 'Rô-bớc Húc quan sát tế bào vào năm:', options: ['1665', '1965', '2005', '1065'], answer: 0 },
            { id: 'q18_c5', q: 'Hầu hết tế bào quan sát được bằng:', options: ['Kính hiển vi', 'Mắt thường', 'Kính râm', 'Ống nhòm'], answer: 0 },
            { id: 'q18_c6', q: 'Tế bào nào nhìn thấy bằng mắt thường?', options: ['Tép bưởi', 'Vi khuẩn', 'Tế bào máu', 'Tế bào da'], answer: 0 },
            { id: 'q18_c7', q: 'Hình dạng của tế bào thường phản ánh:', options: ['Chức năng của tế bào', 'Màu của tế bào', 'Tuổi của sinh vật', 'Thời tiết'], answer: 0 },
            { id: 'q18_c8', q: 'Tế bào vi khuẩn thường có hình:', options: ['Que (hoặc cầu, xoắn)', 'Sao nhiều nhánh', 'Vuông to', 'Lá cây'], answer: 0 },
            {
              id: 'q18_c9',
              q: 'Phát biểu nào đúng?',
              options: ['Các loại tế bào khác nhau thường có hình dạng, kích thước khác nhau', 'Mọi tế bào giống hệt nhau', 'Tế bào nào cũng to', 'Tế bào không sống'],
              answer: 0
            },
            {
              id: 'q18_c10',
              q: 'Vì sao hầu hết tế bào rất nhỏ?',
              options: ['Để các chất đi vào, đi ra qua bề mặt đủ nhanh', 'Vì thiếu thức ăn', 'Vì sợ lạnh', 'Vì không có nước'],
              answer: 0
            },
            { id: 'q18_c11', q: 'Tế bào thần kinh có chức năng:', options: ['Truyền thông tin trong cơ thể', 'Quang hợp', 'Chứa muối', 'Bảo vệ vỏ cây'], answer: 0 },
            { id: 'q18_c12', q: 'Ngôi nhà xây từ gạch, cơ thể sinh vật xây từ:', options: ['Tế bào', 'Xi măng', 'Gỗ', 'Thép'], answer: 0 }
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
            ['Tế bào', 'Đơn vị cơ bản của sự sống'],
            ['Rô-bớc Húc', 'Năm 1665'],
            ['Trứng cá', 'Thấy bằng mắt thường'],
            ['Vi khuẩn', 'Cần kính hiển vi'],
            ['Tế bào thần kinh', 'Nhiều nhánh dài'],
            ['Tế bào lá', 'Có lục lạp xanh']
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
          title: 'Vẽ các loại tế bào',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'shapes',
              name: '🔷 Bốn loại tế bào',
              hint: 'Tô màu tế bào da, tế bào thần kinh, vi khuẩn và tế bào lá cây.',
              shapes: [{ b: [60, 80, 380, 260, 'Tế bào da'] }, { c: [700, 210, 110, 'Thần kinh'] }, { e: [250, 520, 180, 80] }, { b: [520, 400, 360, 260, 'Tế bào lá'] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q18_c1_draw', q: 'Đơn vị cơ bản cấu tạo nên cơ thể sống là:', options: ['Tế bào', 'Cơ quan', 'Phân tử nước', 'Hạt cát'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 18',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c18_0', f: 'Tế bào là gì?', b: 'Đơn vị rất nhỏ cấu tạo nên mọi cơ thể sinh vật, là đơn vị cơ bản của sự sống' },
            { id: 'c18_1', f: 'Tế bào thực hiện những quá trình sống nào?', b: 'Sinh trưởng, hấp thụ dinh dưỡng, hô hấp, cảm ứng, bài tiết, sinh sản' },
            { id: 'c18_2', f: 'Hình dạng, kích thước tế bào thế nào?', b: 'Khác nhau tuỳ loại; hầu hết rất nhỏ, phải dùng kính hiển vi' },
            { id: 'c18_3', f: 'Ai phát hiện ra tế bào?', b: 'Rô-bớc Húc, năm 1665, khi soi vỏ cây' }
          ]
        }
      ]
    }
  ]
};
