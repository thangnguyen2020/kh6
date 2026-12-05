/* BÀI 38. ĐA DẠNG SINH HỌC – SGK KHTN 6 (Kết nối tri thức), trang 135–138
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai38 = {
  id: 'bai38',
  num: 38,
  title: 'Đa dạng sinh học',
  chapter: 'Chương VII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 135–138',
  goals: ['Nêu được vai trò của đa dạng sinh học.', 'Giải thích được vì sao cần bảo vệ đa dạng sinh học.', 'Nêu các biện pháp bảo vệ đa dạng sinh học.'],
  badge: { id: 'b38', icon: '🌐', name: 'Người giữ cân bằng', desc: 'Hoàn thành [[5]] chặng chính của Bài 38' },
  stages: [
    {
      key: 'v2_what',
      name: 'Đa dạng sinh học',
      sub: 'Là gì?',
      icon: '🌐',
      minutes: 3,
      steps: [
        {
          type: 'slides',
          title: 'Đa dạng sinh học là gì?',
          slides: [
            {
              art: 'biodiversity',
              cap: 'Hình 38.1, 38.2: Đa dạng sinh học trên cạn và dưới nước',
              title: '🌐 Rất nhiều loài',
              text: 'Chào {name}! Mỗi loài sinh vật đều có vai trò trong tự nhiên. **Đa dạng sinh học** biểu thị rõ nét nhất ở **số lượng loài** sinh vật. Hệ sinh thái **trên cạn** (rừng) và **dưới nước** (biển, hồ) đều có rất nhiều loài.',
              ask: { id: 'q38_what', q: 'Đa dạng sinh học biểu thị rõ nhất ở:', options: ['Số lượng loài sinh vật', 'Số lượng ô tô', 'Số toà nhà', 'Số ngọn núi'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Chuỗi thức ăn',
      sub: 'Phòng thí nghiệm ảo',
      icon: '⚖️',
      minutes: 7,
      steps: [
        {
          type: 'slides',
          title: 'Vai trò trong tự nhiên',
          slides: [
            {
              art: 'foodWeb',
              cap: 'Hình 38.3: Sơ đồ mối quan hệ dinh dưỡng',
              title: '🕸️ Gắn bó khăng khít',
              text: 'Các loài trong một khu vực có quan hệ **khăng khít**: hỗ trợ hoặc cạnh tranh nhau. Nhờ vậy mỗi loài và **cả hệ sinh thái** được **ổn định**. Nếu một loài **giảm mạnh hoặc biến mất**, nhiều loài khác bị ảnh hưởng theo.',
              ask: {
                id: 'q38_web',
                q: 'Nếu một loài trong lưới thức ăn biến mất thì:',
                options: ['Nhiều loài khác bị ảnh hưởng', 'Không có gì thay đổi', 'Các loài khác đều tăng mãi', 'Trái Đất ngừng quay'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'ecoBalance',
          title: 'Phòng thí nghiệm: giữ cân bằng chuỗi thức ăn',
          intro: 'Chuỗi thức ăn: **cỏ → châu chấu → ếch → rắn**. Thử xem việc làm của con người ảnh hưởng thế nào, rồi **cứu** chuỗi thức ăn!',
          tasks: [
            { k: 'snake', t: 'Xem chuyện gì xảy ra khi **bắt hết rắn**' },
            { k: 'spray', t: 'Xem chuyện gì xảy ra khi **phun thuốc** diệt châu chấu' },
            { k: 'balance', t: '**Bảo vệ** đa dạng sinh học, đưa chuỗi về cân bằng' }
          ],
          questions: [
            { id: 'q38_lab1', q: 'Khi bắt hết rắn, lúc đầu số lượng ếch:', options: ['Tăng lên', 'Giảm ngay', 'Không đổi', 'Biến thành rắn'], answer: 0 },
            {
              id: 'q38_lab2',
              q: 'Vì sao cần bảo vệ đa dạng sinh học?',
              options: ['Để các loài kiềm chế nhau, giữ cân bằng tự nhiên', 'Để có nhiều đất xây nhà', 'Để chặt nhiều gỗ hơn', 'Không cần thiết'],
              answer: 0
            }
          ],
          outro: 'Mỗi loài đều quan trọng. Bảo vệ đa dạng sinh học là **bảo vệ cuộc sống** của chính chúng ta!'
        }
      ]
    },
    {
      key: 'v2_role',
      name: 'Vai trò với con người',
      sub: 'Rừng, biển, cảnh đẹp',
      icon: '🏞️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Vai trò của đa dạng sinh học',
          slides: [
            {
              art: 'forestRain',
              cap: 'Hình 38.4, 38.6: Rừng tự nhiên, rừng phòng hộ',
              title: '🌳 Rừng tự nhiên',
              text: 'Rừng với vô số loài cây **điều hoà khí hậu**, **bảo vệ đất và nước**, hạn chế **sạt lở, xói mòn, lũ quét**; là **nhà** của động vật hoang dã. Nấm, vi khuẩn **phân huỷ** xác sinh vật làm đất màu mỡ.',
              ask: { id: 'q38_forest', q: 'Rừng phòng hộ giúp:', options: ['Hạn chế tác hại của thiên tai', 'Gây ra lũ lụt', 'Làm đất khô cằn', 'Tăng khói bụi'], answer: 0 }
            },
            {
              art: 'biodiversity',
              cap: 'Hình 38.5: Khu tham quan thiên nhiên',
              title: '🧺 Với con người',
              text: 'Đa dạng sinh học cung cấp ổn định **nước, lương thực, thực phẩm**, nguyên liệu; tạo **cảnh quan đẹp** để tham quan, nghỉ dưỡng; giúp con người **thích ứng với biến đổi khí hậu**.',
              ask: { id: 'q38_human', q: 'Đa dạng sinh học cung cấp cho con người:', options: ['Lương thực, thực phẩm, nước, cảnh đẹp', 'Chỉ có rác thải', 'Khói bụi', 'Tiếng ồn'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_protect',
      name: 'Bảo vệ',
      sub: 'Nguyên nhân và biện pháp',
      icon: '🛡️',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Suy giảm và bảo vệ đa dạng sinh học',
          slides: [
            {
              art: 'bioThreats',
              cap: 'Hình 38.7: Nguyên nhân gây suy giảm đa dạng sinh học',
              title: '😟 Đang suy giảm',
              text: '**Nguyên nhân**: chặt phá, đốt rừng; **săn bắt, buôn bán** động vật hoang dã; **ô nhiễm môi trường**; cùng các yếu tố tự nhiên. **Hậu quả**: thiếu **lương thực, thực phẩm, nguyên liệu**; biến đổi khí hậu, gia tăng **thiên tai**; nhiều loài có nguy cơ **tuyệt chủng**.',
              ask: { id: 'q38_cause', q: 'Việc làm gây suy giảm đa dạng sinh học là:', options: ['Chặt phá rừng', 'Trồng cây xanh', 'Xây vườn quốc gia', 'Phân loại rác'], answer: 0 }
            },
            {
              art: 'bioProtect',
              cap: 'Hình 38.9: Một số biện pháp bảo vệ đa dạng sinh học',
              title: '🛡️ Chung tay bảo vệ',
              text: '**Trồng rừng**; xây dựng **vườn quốc gia, khu bảo tồn**; **nghiêm cấm** khai thác, mua bán động thực vật **quý hiếm**; tuyên truyền, thực hiện **Luật Đa dạng sinh học**, Luật Bảo vệ môi trường, Luật Bảo vệ và Phát triển rừng.',
              ask: {
                id: 'q38_protect',
                q: 'Biện pháp bảo vệ đa dạng sinh học là:',
                options: ['Xây dựng vườn quốc gia, khu bảo tồn', 'Săn bắt thú quý', 'Đốt rừng làm rẫy', 'Xả rác xuống sông'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Nên hay không nên?',
          intro: 'Kéo mỗi việc làm vào đúng nhóm.',
          bins: [{ id: 'y', icon: '✅', name: 'Bảo vệ' }, { id: 'n', icon: '❌', name: 'Gây hại' }],
          items: [
            { icon: '🌱', name: 'Trồng cây gây rừng', bin: 'y' },
            { icon: '🏞️', name: 'Lập khu bảo tồn', bin: 'y' },
            { icon: '📢', name: 'Tuyên truyền bảo vệ thiên nhiên', bin: 'y' },
            { icon: '♻️', name: 'Phân loại rác, giảm rác nhựa', bin: 'y' },
            { icon: '🪓', name: 'Chặt phá rừng', bin: 'n' },
            { icon: '🪤', name: 'Săn bắt thú hoang dã', bin: 'n' },
            { icon: '🐢', name: 'Mua bán động vật quý hiếm', bin: 'n' },
            { icon: '🏭', name: 'Xả nước thải ra sông', bin: 'n' }
          ],
          outro: 'Em cũng có thể góp sức: **trồng cây**, **không mua bán động vật hoang dã**, **giữ môi trường sạch**!'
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
            { id: 'q38_c1', q: 'Đa dạng sinh học thể hiện rõ nhất ở:', options: ['Số lượng loài', 'Số lượng nhà máy', 'Số con đường', 'Số ngôi sao'], answer: 0 },
            { id: 'q38_c2', q: 'Đa dạng sinh học giúp:', options: ['Duy trì và ổn định sự sống trên Trái Đất', 'Tăng ô nhiễm', 'Gây thiên tai', 'Làm nóng Trái Đất'], answer: 0 },
            { id: 'q38_c3', q: 'Rừng giúp hạn chế:', options: ['Sạt lở, xói mòn, lũ quét', 'Mưa', 'Ánh nắng', 'Gió nhẹ'], answer: 0 },
            {
              id: 'q38_c4',
              q: 'Nguyên nhân gây suy giảm đa dạng sinh học:',
              options: ['Săn bắt, buôn bán động vật hoang dã', 'Trồng rừng', 'Lập khu bảo tồn', 'Tuyên truyền'],
              answer: 0
            },
            {
              id: 'q38_c5',
              q: 'Hậu quả của suy giảm đa dạng sinh học:',
              options: ['Thiếu lương thực, gia tăng thiên tai', 'Có thêm nhiều loài mới', 'Không khí trong lành hơn', 'Đất màu mỡ hơn'],
              answer: 0
            },
            { id: 'q38_c6', q: 'Nơi bảo tồn thiên nhiên được nhà nước xây dựng là:', options: ['Vườn quốc gia', 'Khu công nghiệp', 'Bãi rác', 'Siêu thị'], answer: 0 },
            { id: 'q38_c7', q: 'Nấm, vi khuẩn trong rừng có vai trò:', options: ['Phân huỷ xác sinh vật, làm đất màu mỡ', 'Chặt cây', 'Săn thú', 'Gây cháy rừng'], answer: 0 },
            {
              id: 'q38_c8',
              q: 'Trong chuỗi cỏ → châu chấu → ếch → rắn, nếu châu chấu chết hết thì ếch:',
              options: ['Thiếu thức ăn, giảm', 'Tăng vọt', 'Không đổi', 'Thành châu chấu'],
              answer: 0
            },
            {
              id: 'q38_c9',
              q: 'Học sinh có thể bảo vệ đa dạng sinh học bằng cách:',
              options: ['Trồng cây, giữ môi trường sạch', 'Bẻ cành cây', 'Bắt chim non', 'Vứt rác xuống hồ'],
              answer: 0
            },
            { id: 'q38_c10', q: 'Luật nào liên quan trực tiếp đến bài học?', options: ['Luật Đa dạng sinh học', 'Luật Giao thông', 'Luật Thuế', 'Luật Bóng đá'], answer: 0 },
            {
              id: 'q38_c11',
              q: 'Các loài sống cùng một khu vực có quan hệ:',
              options: ['Hỗ trợ hoặc cạnh tranh lẫn nhau', 'Không liên quan gì', 'Luôn giúp đỡ nhau', 'Luôn tiêu diệt nhau'],
              answer: 0
            },
            { id: 'q38_c12', q: 'Đa dạng sinh học giúp con người thích ứng với:', options: ['Biến đổi khí hậu', 'Giờ đi ngủ', 'Môn toán', 'Kì nghỉ hè'], answer: 0 }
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
            ['Chặt phá rừng', 'Gây suy giảm'],
            ['Trồng rừng', 'Bảo vệ'],
            ['Vườn quốc gia', 'Bảo tồn'],
            ['Mất rắn', 'Ếch tăng vọt'],
            ['Rừng phòng hộ', 'Hạn chế thiên tai'],
            ['Nấm, vi khuẩn', 'Phân huỷ xác']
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
          title: 'Vẽ tranh bảo vệ thiên nhiên',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'poster',
              name: '🌏 Tranh cổ động',
              hint: 'Vẽ Trái Đất xanh với cây, chim, cá; viết khẩu hiệu "Bảo vệ đa dạng sinh học".',
              shapes: [{ c: [500, 330, 220] }, { t: [500, 640, 'Bảo vệ đa dạng sinh học', 36] }]
            },
            {
              id: 'chain',
              name: '🔗 Chuỗi thức ăn',
              hint: 'Vẽ cỏ, châu chấu, ếch, rắn nối bằng mũi tên.',
              shapes: [{ c: [160, 360, 60] }, { a: [230, 360, 330, 360] }, { c: [400, 360, 60] }, { a: [470, 360, 570, 360] }, { c: [640, 360, 60] }, { a: [710, 360, 800, 360] }, { c: [860, 360, 60] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q38_c1_draw', q: 'Đa dạng sinh học thể hiện rõ nhất ở:', options: ['Số lượng loài', 'Số lượng nhà máy', 'Số con đường', 'Số ngôi sao'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 38',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c38_0', f: 'Đa dạng sinh học là gì?', b: 'Sự phong phú về số lượng loài sinh vật' },
            { id: 'c38_1', f: 'Vai trò của đa dạng sinh học?', b: 'Duy trì, ổn định sự sống; cung cấp lương thực, nước, nguyên liệu; cảnh quan; thích ứng biến đổi khí hậu' },
            { id: 'c38_2', f: 'Nguyên nhân suy giảm?', b: 'Chặt phá rừng, săn bắt buôn bán động vật hoang dã, ô nhiễm môi trường' },
            { id: 'c38_3', f: 'Biện pháp bảo vệ?', b: 'Trồng rừng; lập vườn quốc gia, khu bảo tồn; cấm mua bán loài quý hiếm; tuyên truyền' }
          ]
        }
      ]
    }
  ]
};
