/* BÀI 44. LỰC MA SÁT – SGK KHTN 6 (Kết nối tri thức), trang 157–159
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai44 = {
  id: 'bai44',
  num: 44,
  title: 'Lực ma sát',
  chapter: 'Chương VIII',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 157–159',
  goals: ['Nêu được lực ma sát là lực tiếp xúc xuất hiện ở bề mặt tiếp xúc giữa hai vật; lực ma sát trượt, lực ma sát nghỉ.', 'Nêu được tác dụng cản trở và thúc đẩy chuyển động của lực ma sát.', 'Lấy ví dụ về ảnh hưởng của lực ma sát trong an toàn giao thông đường bộ.'],
  badge: { id: 'b44', icon: '🛞', name: 'Chuyên gia ma sát', desc: 'Hoàn thành [[5]] chặng chính của Bài 44' },
  stages: [
    {
      key: 'v2_what',
      name: 'Ma sát là gì?',
      sub: 'Vì sao miếng gỗ dừng lại?',
      icon: '🪵',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Lực ma sát',
          slides: [
            {
              art: 'frictionRough',
              cap: 'Hình 44.3: Phóng to bề mặt tiếp xúc',
              title: '🔍 Bề mặt gồ ghề',
              text: 'Chào {name}! Búng nhẹ miếng gỗ trên mặt bàn, miếng gỗ **trượt chậm dần rồi dừng lại**. Lực do **mặt bàn** tác dụng lên **mặt miếng gỗ** làm nó dừng lại gọi là **lực ma sát**. Nhìn bằng mắt, hai mặt có vẻ nhẵn, nhưng **phóng to lên thì rất gồ ghề**. Các chỗ gồ ghề "móc" vào nhau: đó là nguyên nhân chính gây ra ma sát.',
              ask: {
                id: 'q44_kind',
                q: 'Lực ma sát là lực:',
                options: ['Tiếp xúc, xuất hiện ở bề mặt tiếp xúc giữa hai vật', 'Không tiếp xúc', 'Chỉ có trong nước', 'Lực hút của Trái Đất'],
                answer: 0
              }
            },
            {
              art: 'frictionTypes',
              cap: 'Hình 44.4: Ma sát nghỉ (a) và ma sát trượt (b)',
              title: '🧱 Hai loại ma sát',
              text: '**Lực ma sát nghỉ** giữ cho vật **đứng yên** ngay cả khi bị kéo hoặc đẩy (đẩy mạnh thế mà thùng hàng vẫn đứng yên!). **Lực ma sát trượt** xuất hiện khi vật **trượt** trên bề mặt vật khác (miếng gỗ trượt trên bàn). Lực ma sát trượt có **chiều ngược** với chiều chuyển động.',
              ask: { id: 'q44_rest', q: 'Đẩy tủ lạnh mà tủ vẫn đứng yên. Lực giữ tủ là:', options: ['Lực ma sát nghỉ', 'Lực ma sát trượt', 'Lực hấp dẫn', 'Lực đàn hồi'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Ma sát nghỉ hay ma sát trượt?',
          intro: 'Kéo mỗi tình huống vào đúng loại.',
          bins: [{ id: 'n', icon: '🧍', name: 'Ma sát nghỉ' }, { id: 't', icon: '🛷', name: 'Ma sát trượt' }],
          items: [
            { icon: '📚', name: 'Quyển sách nằm yên trên bàn nghiêng', bin: 'n' },
            { icon: '📦', name: 'Đẩy thùng hàng mà nó không nhúc nhích', bin: 'n' },
            { icon: '👟', name: 'Giày giữ chân không trượt khi đứng trên dốc', bin: 'n' },
            { icon: '🛝', name: 'Em trượt cầu trượt', bin: 't' },
            { icon: '🛑', name: 'Bánh xe bị phanh, trượt trên mặt đường', bin: 't' },
            { icon: '🧽', name: 'Lau bảng bằng giẻ', bin: 't' }
          ],
          outro: 'Vật **đứng yên** dù bị đẩy: **ma sát nghỉ**. Vật **trượt**: **ma sát trượt**.'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Thí nghiệm ma sát',
      sub: 'Phòng thí nghiệm ảo',
      icon: '🧪',
      minutes: 8,
      steps: [
        {
          type: 'vlab',
          sim: 'frictionLab',
          title: 'Phòng thí nghiệm: đẩy hộp và phanh xe',
          intro: 'Đẩy chiếc hộp trên **mặt kính, mặt gỗ, giấy nhám** xem lúc nào hộp bắt đầu trượt. Rồi lái ô tô **phanh gấp** trên đường khô và đường ướt!',
          tasks: [
            { k: 'rest', t: 'Đẩy nhẹ: hộp **đứng yên** (ma sát nghỉ)' },
            { k: 'slide', t: 'Đẩy mạnh cho hộp **trượt** đi' },
            { k: 'surface', t: 'Làm hộp trượt trên **cả 3 mặt**' },
            { k: 'wet', t: 'Phanh trên đường **khô** và đường **ướt**' },
            { k: 'tire', t: 'Thử **lốp mới** và **lốp mòn** khi trời mưa' }
          ],
          questions: [
            { id: 'q44_lab1', q: 'Mặt nào cần đẩy mạnh nhất hộp mới trượt?', options: ['Giấy nhám (gồ ghề nhất)', 'Mặt kính', 'Mặt gỗ', 'Như nhau'], answer: 0 },
            { id: 'q44_lab2', q: 'Đường ướt, lốp mòn thì khi phanh gấp xe:', options: ['Trượt xa hơn, dễ gây tai nạn', 'Dừng ngay', 'Bay lên', 'Chạy nhanh hơn'], answer: 0 }
          ],
          outro: 'Mặt tiếp xúc **càng nhám** thì ma sát **càng lớn**. Đường ướt, lốp mòn làm ma sát **giảm**, xe **khó dừng**.'
        }
      ]
    },
    {
      key: 'v2_effect',
      name: 'Có lợi hay cản trở?',
      sub: 'Tác dụng của ma sát',
      icon: '⚖️',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Tác dụng của lực ma sát',
          slides: [
            {
              art: 'frictionCases',
              cap: 'Hình 44.5–44.7: Các tình huống về lực ma sát',
              title: '⚖️ Cản trở và thúc đẩy',
              text: 'Lực ma sát có thể **cản trở** chuyển động: phanh xe đạp làm xe chậm lại; ma sát nghỉ giữ thùng hàng khi một người đẩy. Lực ma sát cũng có thể **thúc đẩy** chuyển động: khi đi bộ, chân đạp ra sau, ma sát giữa chân và đường **đẩy người tiến lên**. Ô tô sa lầy, bánh quay mà xe không đi được vì **ma sát quá nhỏ**: phải chèn đá, rơm, ván dưới bánh xe.',
              ask: { id: 'q44_mud', q: 'Ô tô sa lầy, muốn thoát ra nên:', options: ['Lót đá, ván dưới bánh để tăng ma sát', 'Đổ thêm nước', 'Tháo bớt lốp', 'Bôi dầu vào bánh'], answer: 0 }
            }
          ]
        },
        {
          type: 'sortBins',
          title: 'Ma sát cản trở hay thúc đẩy?',
          intro: 'Kéo mỗi tình huống vào đúng nhóm.',
          bins: [{ id: 'c', icon: '🛑', name: 'Cản trở chuyển động' }, { id: 'd', icon: '🚶', name: 'Thúc đẩy chuyển động' }],
          items: [
            { icon: '🚲', name: 'Phanh xe đạp', bin: 'c' },
            { icon: '📦', name: 'Thùng hàng nặng khó đẩy', bin: 'c' },
            { icon: '⛸️', name: 'Bánh xe đạp bị rít, khó quay', bin: 'c' },
            { icon: '🚶', name: 'Chân đạp đất để bước đi', bin: 'd' },
            { icon: '🚗', name: 'Lốp ô tô bám đường để xe chạy', bin: 'd' },
            { icon: '🧗', name: 'Tay bám vách để leo núi', bin: 'd' }
          ],
          outro: 'Ma sát vừa **cản trở**, vừa **giúp** ta chuyển động!'
        }
      ]
    },
    {
      key: 'v2_road',
      name: 'An toàn giao thông',
      sub: 'Ma sát trên đường',
      icon: '🚦',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Ma sát trong an toàn giao thông',
          slides: [
            {
              art: 'roadSafety',
              cap: 'Hình 44.8–44.9: Biển báo và lốp xe',
              title: '🚦 Đường trơn, lái chậm!',
              text: 'Lốp ô tô, xe máy có **khía rãnh** để tăng ma sát, xe **bám đường**, phanh dễ dừng. Khi **trời mưa**, đường **ướt, trơn**, ma sát giảm: xe dễ **trượt**, phải **giảm tốc độ** và giữ **khoảng cách xa hơn**. Trên đường cao tốc có biển báo **tốc độ tối đa** khi trời mưa thấp hơn khi trời khô. Lốp **mòn trơn** phải thay ngay!',
              ask: {
                id: 'q44_rain',
                q: 'Vì sao trời mưa xe phải đi chậm hơn?',
                options: ['Đường trơn, ma sát giảm, xe khó dừng', 'Vì mưa làm xe nặng hơn', 'Vì nhìn rõ hơn', 'Vì lốp to ra'],
                answer: 0
              }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Nếu không có ma sát?',
          questions: [
            { id: 'q44_k1', q: 'Nếu không có ma sát, khi bước đi ta sẽ:', options: ['Bị trượt, không bước đi được', 'Đi nhanh hơn', 'Bay lên', 'Không có gì thay đổi'], answer: 0 },
            { id: 'q44_k2', q: 'Lốp xe có khía rãnh để:', options: ['Tăng ma sát, xe bám đường', 'Giảm ma sát', 'Cho đẹp', 'Cho nhẹ xe'], answer: 0 },
            { id: 'q44_k3', q: 'Đi trên sàn nhà trơn ướt dễ ngã vì:', options: ['Ma sát giữa chân và sàn quá nhỏ', 'Sàn hút chân', 'Lực hấp dẫn mất đi', 'Sàn quá nhám'], answer: 0 }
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
            { id: 'q44_c1', q: 'Lực ma sát xuất hiện ở:', options: ['Bề mặt tiếp xúc giữa hai vật', 'Bên trong vật', 'Trên không trung', 'Chỉ ở bánh xe'], answer: 0 },
            { id: 'q44_c2', q: 'Nguyên nhân chính gây ra ma sát là:', options: ['Bề mặt tiếp xúc gồ ghề', 'Màu sắc của vật', 'Nhiệt độ', 'Ánh sáng'], answer: 0 },
            { id: 'q44_c3', q: 'Lực ma sát giữ vật đứng yên khi bị đẩy là:', options: ['Ma sát nghỉ', 'Ma sát trượt', 'Lực đàn hồi', 'Trọng lượng'], answer: 0 },
            { id: 'q44_c4', q: 'Em trượt trên cầu trượt, giữa em và cầu có:', options: ['Ma sát trượt', 'Ma sát nghỉ', 'Lực từ', 'Lực đàn hồi'], answer: 0 },
            { id: 'q44_c5', q: 'Lực ma sát trượt có chiều:', options: ['Ngược chiều chuyển động', 'Cùng chiều chuyển động', 'Thẳng đứng lên trên', 'Không có chiều'], answer: 0 },
            { id: 'q44_c6', q: 'Ma sát có lợi khi:', options: ['Bước đi, chân bám mặt đường', 'Đẩy thùng hàng nặng', 'Xích xe đạp bị rít', 'Kéo vật trên sàn'], answer: 0 },
            { id: 'q44_c7', q: 'Muốn giảm ma sát ở xích xe đạp, ta:', options: ['Tra dầu mỡ', 'Đổ cát vào', 'Quấn dây thừng', 'Phơi nắng'], answer: 0 },
            { id: 'q44_c8', q: 'Mặt nào có ma sát lớn nhất?', options: ['Giấy nhám', 'Mặt kính', 'Mặt băng', 'Sàn đá hoa bóng'], answer: 0 },
            { id: 'q44_c9', q: 'Đường ướt, phanh gấp thì xe:', options: ['Trượt xa hơn đường khô', 'Dừng ngay', 'Không đổi', 'Chạy lùi'], answer: 0 },
            { id: 'q44_c10', q: 'Khi phanh xe đạp, ma sát xuất hiện ở:', options: ['Má phanh với vành bánh và bánh với mặt đường', 'Yên xe', 'Ghi đông', 'Chuông xe'], answer: 0 },
            { id: 'q44_c11', q: 'Lốp xe mòn trơn nguy hiểm vì:', options: ['Ma sát giảm, xe dễ trượt', 'Xe nặng hơn', 'Xe ồn hơn', 'Lốp to ra'], answer: 0 },
            { id: 'q44_c12', q: 'Lực ma sát là lực:', options: ['Tiếp xúc', 'Không tiếp xúc', 'Hấp dẫn', 'Từ'], answer: 0 }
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
            ['Ma sát nghỉ', 'Giữ vật đứng yên'],
            ['Ma sát trượt', 'Vật trượt'],
            ['Giấy nhám', 'Ma sát lớn'],
            ['Dầu mỡ', 'Giảm ma sát'],
            ['Lốp có rãnh', 'Bám đường'],
            ['Đường ướt', 'Xe dễ trượt']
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
          title: 'Vẽ ma sát',
          intro: 'Chọn một tranh để tô màu hoặc vẽ tự do nhé!',
          palette: window.PALETTE,
          templates: [
            {
              id: 'box',
              name: '📦 Đẩy thùng hàng',
              hint: 'Vẽ bạn nhỏ đẩy thùng hàng, mũi tên xanh là lực đẩy, mũi tên đỏ ngược lại là lực ma sát.',
              shapes: [{ l: [150, 450, 850, 450] }, { b: [480, 300, 200, 150] }, { c: [330, 260, 40] }, { a: [380, 370, 470, 370] }, { a: [700, 440, 600, 440] }]
            },
            {
              id: 'tire',
              name: '🛞 Lốp xe có rãnh',
              hint: 'Vẽ chiếc lốp xe với nhiều đường khía rãnh để bám đường.',
              shapes: [{ c: [500, 300, 180] }, { c: [500, 300, 90] }, { l: [500, 120, 500, 210] }, { l: [500, 390, 500, 480] }, { l: [320, 300, 410, 300] }, { l: [590, 300, 680, 300] }]
            },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ điều em thích nhất trong bài học hôm nay.' }
          ],
          after: { id: 'q44_c1_draw', q: 'Lực ma sát xuất hiện ở:', options: ['Bề mặt tiếp xúc giữa hai vật', 'Bên trong vật', 'Trên không trung', 'Chỉ ở bánh xe'], answer: 0 }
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
          title: 'Thẻ ghi nhớ Bài 44',
          intro: 'Đọc câu hỏi, tự nghĩ, rồi chạm để lật thẻ nhé!',
          cards: [
            { id: 'c44_0', f: 'Lực ma sát là gì?', b: 'Lực tiếp xúc xuất hiện ở bề mặt tiếp xúc giữa hai vật' },
            { id: 'c44_1', f: 'Vì sao có ma sát?', b: 'Các bề mặt tiếp xúc gồ ghề, tương tác với nhau' },
            { id: 'c44_2', f: 'Hai loại ma sát thường gặp?', b: 'Ma sát nghỉ (giữ vật đứng yên) và ma sát trượt (khi vật trượt)' },
            { id: 'c44_3', f: 'Tác dụng của ma sát?', b: 'Cản trở hoặc thúc đẩy chuyển động' },
            { id: 'c44_4', f: 'Ma sát và giao thông?', b: 'Đường ướt, lốp mòn làm giảm ma sát, xe dễ trượt: phải đi chậm' }
          ]
        }
      ]
    }
  ]
};
