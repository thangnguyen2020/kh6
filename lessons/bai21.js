/* BÀI 21. THỰC HÀNH: QUAN SÁT VÀ PHÂN BIỆT MỘT SỐ LOẠI TẾ BÀO – SGK KHTN 6 (Kết nối tri thức), trang 73–74
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai21 = {
  id: 'bai21',
  num: 21,
  title: 'Thực hành: Quan sát và phân biệt một số loại tế bào',
  chapter: 'Chương V',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 73–74',
  goals: ['Thực hành quan sát tế bào lớn bằng mắt thường và tế bào nhỏ bằng kính hiển vi.', 'Vẽ và phân biệt tế bào biểu bì hành tây với tế bào trứng cá.'],
  badge: { id: 'b21', icon: '🧅', name: 'Thợ làm tiêu bản', desc: 'Hoàn thành [[5]] chặng chính của Bài 21' },
  stages: [
    {
      key: 'v2_prepare',
      name: 'Chuẩn bị',
      sub: 'Dụng cụ và mẫu vật',
      icon: '🧰',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Chuẩn bị',
          slides: [
            {
              art: 'labTools21',
              cap: 'Hình 21.1: Một số dụng cụ thực hành',
              title: '🧰 Dụng cụ cần có',
              text: 'Chào {name}! Hôm nay mình làm **nhà khoa học thật sự**. Cần có: **kính hiển vi** (vật kính 40x), **kính lúp**, **lam kính**, **lamen**, **ống nhỏ giọt**, **kim mũi mác**, **dao mổ**, **đĩa petri**, **giấy thấm**, thìa và cốc nước cất. Mẫu vật: **củ hành tây** và **trứng cá**.',
              ask: { id: 'q21_tool', q: 'Tấm kính mỏng nhỏ dùng để **đậy** lên mẫu vật gọi là:', options: ['Lamen', 'Lam kính', 'Đĩa petri', 'Giấy thấm'], answer: 0 }
            }
          ]
        },
        {
          type: 'memory',
          title: 'Nhớ tên dụng cụ',
          intro: 'Lật thẻ tìm đôi: tên dụng cụ và công dụng.',
          pairs: [
            ['Lam kính', 'Đặt mẫu vật lên'],
            ['Lamen', 'Đậy lên mẫu vật'],
            ['Ống nhỏ giọt', 'Nhỏ giọt nước'],
            ['Kim mũi mác', 'Lột lớp biểu bì'],
            ['Giấy thấm', 'Hút nước thừa'],
            ['Đĩa petri', 'Đựng trứng cá']
          ]
        }
      ]
    },
    {
      key: 'v2_onion',
      name: 'Tiêu bản vảy hành',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧅',
      minutes: 7,
      steps: [
        {
          type: 'slides',
          title: 'Các bước làm tiêu bản',
          slides: [
            {
              art: 'onionSteps',
              cap: 'Hình 21.2: Các bước tiến hành',
              title: '🧅 Ba bước chính',
              text: '**Bước 1**: dùng dao mổ tách một vảy hành, cắt ô vuông 7 – 8 mm ở **mặt trong**, dùng kim mũi mác **lột nhẹ** lớp biểu bì. **Bước 2**: đặt lên lam kính đã nhỏ sẵn **giọt nước cất**, đậy **lamen** bằng cách trượt từ một cạnh, dùng **giấy thấm** hút nước thừa. **Bước 3**: soi ở vật kính **10x** rồi **40x**.',
              ask: { id: 'q21_slide', q: 'Đậy lamen bằng cách trượt từ một cạnh để:', options: ['Không có bọt khí', 'Lamen bị vỡ', 'Nước tràn nhiều hơn', 'Mẫu vật bị gập lại'], answer: 0 }
            }
          ]
        },
        {
          type: 'vlab',
          sim: 'onionPrep',
          title: 'Phòng thí nghiệm: làm tiêu bản và soi tế bào',
          intro: 'Chọn **đúng thứ tự** các bước để làm tiêu bản vảy hành. Sau đó chơi trò **chạm đúng bộ phận**. Rồi sang thẻ **Trứng cá** nhé!',
          tasks: [
            { k: 'prep', t: 'Làm xong **tiêu bản vảy hành**' },
            { k: 'parts', t: 'Chỉ đúng **thành, nhân, tế bào chất**' },
            { k: 'egg', t: 'Quan sát **tế bào trứng cá**' }
          ],
          questions: [
            { id: 'q21_lab1', q: 'Thành phần nào thấy được ở **cả hai** loại tế bào?', options: ['Tế bào chất và nhân (màng)', 'Lục lạp', 'Thành tế bào', 'Lông bơi'], answer: 0 },
            {
              id: 'q21_lab2',
              q: 'Đặc điểm nào giúp phân biệt tế bào hành với tế bào trứng cá?',
              options: ['Tế bào hành nhỏ, có thành tế bào, xếp sát nhau; trứng cá to, hình cầu, rời nhau', 'Tế bào hành màu cam', 'Trứng cá có lục lạp', 'Không có gì khác nhau'],
              answer: 0
            }
          ],
          outro: 'Tế bào hành là tế bào **thực vật** nên có **thành tế bào**. Trứng cá là tế bào **động vật**, to, hình cầu.'
        }
      ]
    },
    {
      key: 'v2_compare',
      name: 'So sánh hai tế bào',
      sub: 'Thu hoạch',
      icon: '📋',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Kết quả quan sát',
          slides: [
            {
              art: 'onionCells',
              cap: 'Các tế bào biểu bì hành tây (vật kính 40x)',
              title: '🧅 Tế bào biểu bì hành',
              text: 'Tế bào hành **nhỏ**, hình **nhiều cạnh, dài**, **xếp sát nhau**. Thấy rõ **thành tế bào**, **nhân** và **tế bào chất**. Phải dùng **kính hiển vi** mới thấy.',
              ask: { id: 'q21_onion', q: 'Muốn thấy tế bào hành, em dùng:', options: ['Kính hiển vi', 'Mắt thường', 'Ống nhòm', 'Kính râm'], answer: 0 }
            },
            {
              art: 'fishEggs',
              cap: 'Hình 21.3: Các tế bào trứng cá',
              title: '🐟 Tế bào trứng cá',
              text: 'Mỗi quả trứng cá là **một tế bào**, **to**, hình **cầu**, tách rời nhau. Nhìn được bằng **mắt thường** hoặc **kính lúp**. Thấy được **màng** và **tế bào chất**; nhân khó thấy.',
              ask: { id: 'q21_egg', q: 'Tế bào trứng cá có hình:', options: ['Cầu', 'Vuông', 'Sao', 'Que'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Tế bào nào có đặc điểm này?',
          intro: 'Kéo từng đặc điểm vào đúng thùng.',
          bins: [{ id: 'h', icon: '🧅', name: 'Tế bào vảy hành' }, { id: 'c', icon: '🐟', name: 'Tế bào trứng cá' }],
          items: [
            { icon: '🔬', name: 'Phải soi kính hiển vi', bin: 'h' },
            { icon: '🧱', name: 'Có thành tế bào', bin: 'h' },
            { icon: '📐', name: 'Hình nhiều cạnh, xếp sát nhau', bin: 'h' },
            { icon: '👀', name: 'Thấy bằng mắt thường', bin: 'c' },
            { icon: '⚪', name: 'Hình cầu, rời nhau', bin: 'c' },
            { icon: '🐾', name: 'Là tế bào động vật', bin: 'c' }
          ],
          outro: 'Cả hai đều có **màng tế bào**, **tế bào chất** và **nhân**.'
        }
      ]
    },
    {
      key: 'v2_safe',
      name: 'Thực hành an toàn',
      sub: 'Nhớ quy tắc',
      icon: '🥽',
      minutes: 3,
      steps: [
        {
          type: 'quiz',
          title: 'Thực hành an toàn và đúng cách',
          questions: [
            {
              id: 'q21_s1',
              q: 'Khi dùng dao mổ, em cần:',
              options: ['Cẩn thận, hướng lưỡi dao ra xa tay', 'Chạy nhảy khi cầm dao', 'Đùa nghịch với bạn', 'Cầm vào lưỡi dao'],
              answer: 0,
              explain: 'Dao mổ rất **sắc**, cần cẩn thận.'
            },
            {
              id: 'q21_s2',
              q: 'Lấy lớp biểu bì ở mặt nào của vảy hành?',
              options: ['Mặt trong', 'Mặt ngoài có đất', 'Phần rễ', 'Lá hành'],
              answer: 0,
              explain: 'Lớp biểu bì **mặt trong** rất mỏng, dễ quan sát.'
            },
            {
              id: 'q21_s3',
              q: 'Khi soi kính hiển vi, chuyển vật kính theo thứ tự:',
              options: ['10x trước rồi 40x', '40x trước rồi 10x', 'Chỉ dùng 100x', 'Không cần vật kính'],
              answer: 0,
              explain: 'Bắt đầu từ **10x** để dễ tìm mẫu.'
            },
            {
              id: 'q21_s4',
              q: 'Nếu lớp biểu bì bị gập lại, em nên:',
              options: ['Dùng kim mũi mác trải phẳng ra', 'Vẫn đậy lamen luôn', 'Vứt kính hiển vi', 'Thổi mạnh vào'],
              answer: 0,
              explain: 'Mẫu vật phải **mỏng, phẳng** mới thấy rõ tế bào.'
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
            { id: 'q21_c1', q: 'Mẫu vật quan sát bằng kính hiển vi trong bài là:', options: ['Biểu bì vảy hành', 'Trứng cá', 'Hòn đá', 'Chiếc lá khô'], answer: 0 },
            { id: 'q21_c2', q: 'Mẫu vật có thể quan sát bằng mắt thường là:', options: ['Trứng cá', 'Biểu bì hành', 'Vi khuẩn', 'Tế bào máu'], answer: 0 },
            { id: 'q21_c3', q: 'Dụng cụ dùng để lột lớp biểu bì hành là:', options: ['Kim mũi mác', 'Ống nhỏ giọt', 'Giấy thấm', 'Đĩa petri'], answer: 0 },
            { id: 'q21_c4', q: 'Trước khi đặt biểu bì, trên lam kính cần có:', options: ['Một giọt nước cất', 'Một ít muối', 'Dầu ăn', 'Không có gì'], answer: 0 },
            { id: 'q21_c5', q: 'Giấy thấm dùng để:', options: ['Hút phần nước thừa', 'Đậy mẫu vật', 'Cắt vảy hành', 'Lau mắt'], answer: 0 },
            { id: 'q21_c6', q: 'Trứng cá được cho vào:', options: ['Đĩa petri có ít nước', 'Lam kính khô', 'Ống nghiệm', 'Phễu lọc'], answer: 0 },
            { id: 'q21_c7', q: 'Dùng kim mũi mác khoắng nhẹ trứng cá để:', options: ['Trứng tách rời nhau', 'Làm vỡ trứng', 'Trứng đổi màu', 'Trứng chìm xuống'], answer: 0 },
            { id: 'q21_c8', q: 'Tế bào hành có thành phần nào mà trứng cá không có?', options: ['Thành tế bào', 'Tế bào chất', 'Màng tế bào', 'Nhân'], answer: 0 },
            { id: 'q21_c9', q: 'Tế bào biểu bì hành xếp:', options: ['Sát nhau', 'Rời rạc', 'Chồng lên nhau', 'Thành vòng tròn'], answer: 0 },
            { id: 'q21_c10', q: 'Soi tiêu bản hành ở vật kính 10x rồi chuyển sang:', options: ['40x', '1x', '5x', 'Tắt đèn'], answer: 0 },
            { id: 'q21_c11', q: 'Cắt ô vuông nhỏ ở vảy hành có kích thước khoảng:', options: ['7 – 8 mm', '7 – 8 cm', '7 – 8 m', '1 km'], answer: 0 },
            { id: 'q21_c12', q: 'Thành phần thấy ở cả tế bào hành và trứng cá là:', options: ['Tế bào chất', 'Lục lạp', 'Thành tế bào', 'Vỏ cứng'], answer: 0 }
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
            ['Vảy hành', 'Kính hiển vi'],
            ['Trứng cá', 'Mắt thường, kính lúp'],
            ['Lamen', 'Trượt từ một cạnh'],
            ['Giấy thấm', 'Hút nước thừa'],
            ['Tế bào hành', 'Có thành tế bào'],
            ['Tế bào trứng cá', 'Hình cầu']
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
          title: 'Vẽ tế bào em quan sát được',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'onion',
              name: '🧅 Tế bào vảy hành',
              hint: 'Vẽ các tế bào hình nhiều cạnh xếp sát nhau. Tô thành tế bào tím, nhân tím đậm.',
              shapes: [
                { c: [480, 360, 300] },
                { b: [220, 220, 170, 110] },
                { b: [390, 220, 170, 110] },
                { b: [560, 220, 170, 110] },
                { b: [300, 330, 170, 110] },
                { b: [470, 330, 170, 110] },
                { b: [220, 440, 170, 110] },
                { b: [390, 440, 170, 110] },
                { b: [560, 440, 170, 110] }
              ]
            },
            {
              id: 'egg',
              name: '🐟 Tế bào trứng cá',
              hint: 'Tô trứng cá màu cam, chấm sáng màu vàng nhạt.',
              shapes: [{ c: [300, 300, 140, 'Trứng cá'] }, { c: [640, 420, 120] }, { c: [420, 560, 80] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q21_c1_draw', q: 'Mẫu vật quan sát bằng kính hiển vi trong bài là:', options: ['Biểu bì vảy hành', 'Trứng cá', 'Hòn đá', 'Chiếc lá khô'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 21',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            {
              id: 'c21_0',
              f: 'Các bước làm tiêu bản biểu bì hành?',
              b: 'Lột biểu bì mặt trong vảy hành; đặt lên giọt nước cất trên lam kính; đậy lamen, thấm nước thừa; soi 10x rồi 40x'
            },
            { id: 'c21_1', f: 'Cách quan sát tế bào trứng cá?', b: 'Cho trứng vào đĩa petri, nhỏ nước, khoắng nhẹ cho tách rời, quan sát bằng mắt thường hoặc kính lúp' },
            { id: 'c21_2', f: 'Tế bào hành và trứng cá giống nhau ở đâu?', b: 'Đều có màng tế bào, tế bào chất, nhân' },
            { id: 'c21_3', f: 'Phân biệt tế bào hành và trứng cá?', b: 'Hành: nhỏ, nhiều cạnh, có thành tế bào, xếp sát. Trứng cá: to, hình cầu, rời nhau' }
          ]
        }
      ]
    }
  ]
};
