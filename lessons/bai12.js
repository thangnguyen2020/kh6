/* BÀI 12. MỘT SỐ VẬT LIỆU – SGK KHTN 6 (Kết nối tri thức), trang 42–45
   Bố cục mới: chặng chính đủ nội dung SGK (khoảng 20 phút) + chặng thưởng. */
window.LESSONS = window.LESSONS || {};
window.LESSONS.bai12 = {
  id: 'bai12',
  num: 12,
  title: 'Một số vật liệu',
  chapter: 'Chương III',
  v2: true,
  source: 'SGK KHTN 6 – Kết nối tri thức với cuộc sống, trang 42–45',
  goals: ['Trình bày được tính chất và ứng dụng của một số vật liệu.', 'Đề xuất được phương án tìm hiểu tính chất của một số vật liệu.', 'Nêu được cách sử dụng vật liệu an toàn, hiệu quả.'],
  badge: { id: 'b12', icon: '🧱', name: 'Nhà vật liệu học', desc: 'Hoàn thành [[5]] chặng chính của Bài 12' },
  stages: [
    {
      key: 'v2_history',
      name: 'Vật liệu qua các thời đại',
      sub: 'Đồ đá, đồ đồng, đồ sắt',
      icon: '🪨',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Vật liệu và lịch sử loài người',
          slides: [
            {
              art: 'ages',
              cap: 'Ba thời đại được đặt tên theo vật liệu',
              title: '⏳ Đồ đá → đồ đồng → đồ sắt',
              text: 'Chào {name}! Loài người đã trải qua **thời đại đồ đá** (công cụ bằng đá, như mũi tên đá ở Hình 12.1), **thời đại đồ đồng** và **thời đại đồ sắt**. Tên **vật liệu** được dùng để đặt tên cho cả một thời kì!',
              ask: {
                id: 'q12_ages',
                q: 'Thứ tự đúng của các thời đại là:',
                options: ['Đồ đá → đồ đồng → đồ sắt', 'Đồ sắt → đồ đồng → đồ đá', 'Đồ đồng → đồ đá → đồ sắt', 'Đồ đá → đồ sắt → đồ đồng'],
                answer: 0
              }
            },
            {
              arts: [{ art: 'wood', cap: 'Gỗ (tự nhiên)' }, { art: 'ceramic', cap: 'Gốm, sứ (con người làm ra)' }, { art: 'glassware', cap: 'Thuỷ tinh (con người làm ra)' }],
              title: '🌳 Vật liệu tự nhiên và vật liệu chế tạo',
              text: 'Từ xa xưa, con người dùng **vật liệu tự nhiên** như **đá, gỗ** để làm dụng cụ, xây nhà, đóng thuyền. Sau đó con người chế tạo ra vật liệu **không có trong tự nhiên** như **gốm, sứ, thuỷ tinh, kim loại, nhựa**.',
              ask: { id: 'q12_nat', q: 'Vật liệu nào có sẵn trong **tự nhiên**?', options: ['Gỗ, đá', 'Nhựa, thuỷ tinh', 'Gốm, sứ', 'Thép, nhựa'], answer: 0 }
            },
            {
              art: 'pot',
              cap: 'Nồi bằng kim loại',
              title: '🧱 Vật liệu là gì?',
              text: '**Vật liệu** là chất hoặc hỗn hợp chất được dùng để **làm ra các vật thể**: nhà cửa, bàn ghế, nồi niêu, quần áo... Ví dụ: gỗ dùng làm nhà thì gỗ là vật liệu.',
              ask: { id: 'q12_def', q: 'Gỗ dùng để đóng bàn ghế. Khi đó gỗ là:', options: ['Vật liệu', 'Nhiên liệu', 'Lương thực', 'Thực phẩm'], answer: 0 }
            }
          ]
        }
      ]
    },
    {
      key: 'v2_props',
      name: 'Tính chất 6 vật liệu',
      sub: 'Bảng 12.1: kim loại, thuỷ tinh, nhựa...',
      icon: '🔍',
      minutes: 6,
      steps: [
        {
          type: 'slides',
          title: 'Bảng 12.1: Tính chất của một số vật liệu',
          slides: [
            {
              art: 'pot',
              cap: 'Nồi, dây điện, cầu, khung nhà',
              title: '🔩 Kim loại',
              text: '**Kim loại** có ánh kim, **dẫn điện tốt, dẫn nhiệt tốt**, kéo thành sợi và dát mỏng được, cứng và bền, **có thể bị gỉ**.',
              points: ['Dùng làm: dây dẫn điện, nồi đun nấu, cầu, cống, khung nhà, cửa...'],
              ask: { id: 'q12_metal', q: 'Vì sao nồi nấu làm bằng kim loại?', options: ['Kim loại dẫn nhiệt tốt', 'Kim loại trong suốt', 'Kim loại đàn hồi', 'Kim loại dễ cháy'], answer: 0 }
            },
            {
              art: 'glassware',
              cap: 'Bình hoa, chai lọ, cửa kính',
              title: '🪟 Thuỷ tinh',
              text: '**Thuỷ tinh** trong suốt, cho ánh sáng đi qua, dẫn nhiệt kém, không dẫn điện, **cứng nhưng giòn, dễ vỡ**.',
              ask: { id: 'q12_glass', q: 'Cửa sổ lắp kính vì thuỷ tinh có tính chất gì?', options: ['Trong suốt, cho ánh sáng đi qua', 'Dẫn điện tốt', 'Dẻo, nhẹ', 'Đàn hồi'], answer: 0 }
            },
            {
              art: 'plastic',
              cap: 'Ghế nhựa, ống nước, tấm lợp',
              title: '🪑 Nhựa',
              text: '**Nhựa** dẻo, nhẹ, **không dẫn điện**, dẫn nhiệt kém, không bị ăn mòn, nhưng **dễ bị biến dạng vì nhiệt**.',
              ask: { id: 'q12_plastic', q: 'Không nên để đồ nhựa gần bếp lửa vì:', options: ['Nhựa dễ biến dạng vì nhiệt', 'Nhựa dẫn điện', 'Nhựa có ánh kim', 'Nhựa quá nặng'], answer: 0 }
            },
            {
              art: 'ceramic',
              cap: 'Chum vại, bát đĩa, chậu hoa',
              title: '🏺 Gốm, sứ',
              text: '**Gốm, sứ** không bị ăn mòn, dẫn nhiệt kém, hầu như không dẫn điện, **cứng nhưng giòn, dễ vỡ**.',
              ask: { id: 'q12_ceramic', q: 'Gốm, sứ giống thuỷ tinh ở điểm nào?', options: ['Cứng nhưng giòn, dễ vỡ', 'Dẫn điện tốt', 'Dẻo, đàn hồi', 'Bị gỉ'], answer: 0 }
            },
            {
              art: 'tire',
              cap: 'Lốp xe, gioăng, đệm',
              title: '🛞 Cao su',
              text: '**Cao su** (tự nhiên hoặc nhân tạo) **đàn hồi**, bền, không dẫn điện và nhiệt, **không thấm nước**, dễ cháy.',
              ask: { id: 'q12_rubber', q: 'Lốp xe làm bằng cao su vì cao su:', options: ['Đàn hồi, bền', 'Trong suốt', 'Dẫn điện tốt', 'Dễ vỡ'], answer: 0 }
            },
            {
              art: 'wood',
              cap: 'Nhà, khung cửa, bàn ghế, tủ',
              title: '🪵 Gỗ',
              text: '**Gỗ** bền, chịu lực tốt, **dễ tạo hình**, nhưng dễ cháy và có thể bị **mối mọt**.',
              ask: { id: 'q12_wood', q: 'Nhược điểm của gỗ là:', options: ['Dễ cháy, có thể bị mối mọt', 'Dẫn điện tốt', 'Trong suốt', 'Bị gỉ'], answer: 0 }
            }
          ]
        },
        {
          type: 'pickMaterial',
          title: 'Đồ dùng này làm bằng gì?',
          intro: 'Chạm vào từng đồ dùng, rồi chọn **vật liệu** làm ra nó nhé.',
          materials: ['Cao su', 'Gỗ', 'Thuỷ tinh', 'Nhựa', 'Gốm sứ', 'Kim loại'],
          items: [
            { name: 'Lốp xe', icon: '🛞', answer: 'Cao su' },
            { name: 'Bàn', svg: 'table', answer: 'Gỗ' },
            { name: 'Cốc', svg: 'glass', answer: 'Thuỷ tinh' },
            { name: 'Chậu', svg: 'basin', answer: 'Nhựa' },
            { name: 'Bát', icon: '🥣', answer: 'Gốm sứ' },
            { name: 'Thìa, dĩa', icon: '🍴', answer: 'Kim loại' }
          ],
          outro: 'Giỏi quá! Bông mách nhỏ: **một vật dụng có thể làm bằng nhiều vật liệu** (cốc có thể bằng thuỷ tinh, nhựa, sứ...). Và **một vật liệu làm ra được nhiều vật dụng** (kim loại làm thìa, nồi, khung nhà...).'
        }
      ]
    },
    {
      key: 'v2_lab',
      name: 'Thí nghiệm dẫn điện, dẫn nhiệt',
      sub: 'Tự tay làm thí nghiệm',
      icon: '🔬',
      minutes: 6,
      steps: [
        {
          type: 'circuitLab',
          title: 'Thí nghiệm: Vật liệu nào dẫn điện?',
          intro: 'Bộ dụng cụ giống Hình [[12.3]]: pin, công tắc, bóng đèn và [[2]] chiếc kẹp. Trước hết, hãy **kiểm tra dụng cụ**: kẹp hai đầu kẹp vào nhau xem đèn có sáng không.',
          items: [
            { name: 'Thìa kim loại', icon: '🥄', mat: 'Kim loại', conducts: true },
            { name: 'Thước nhựa', icon: '📏', mat: 'Nhựa', conducts: false },
            { name: 'Đũa gỗ', icon: '🥢', mat: 'Gỗ', conducts: false },
            { name: 'Dây chun cao su', icon: '⭕', mat: 'Cao su', conducts: false },
            { name: 'Cốc thuỷ tinh', icon: '🥛', mat: 'Thuỷ tinh', conducts: false },
            { name: 'Mảnh gốm', icon: '🏺', mat: 'Gốm', conducts: false }
          ],
          outro: 'Nếu đèn sáng thì vật liệu đó **dẫn điện**. Nếu đèn không sáng, vật liệu đó **không dẫn điện (cách điện)**. Vì vậy dây dẫn điện bằng **kim loại** cần được **bọc nhựa cách điện** để tránh bị điện giật.'
        },
        {
          type: 'heatLab',
          title: 'Thí nghiệm: Vật liệu nào dẫn nhiệt tốt?',
          intro: 'Chuẩn bị bát sứ và [[4]] chiếc thìa: kim loại, sứ, nhựa, gỗ. Đổ nước nóng già (khoảng [[90 °C]]) vào [[2/3]] bát, đặt [[4]] chiếc thìa vào. Sau khoảng [[2 – 3]] phút, cầm vào cán từng chiếc thìa.',
          safety: 'Lưu ý: Cẩn thận tránh bị bỏng nước nóng!',
          spoons: [
            { mat: 'Kim loại', color: '#b8c0cc', good: true },
            { mat: 'Sứ', color: '#f4f1ea', good: false },
            { mat: 'Nhựa', color: '#7cc3f0', good: false },
            { mat: 'Gỗ', color: '#c48a52', good: false }
          ],
          question: { q: 'Vậy vật liệu nào **dẫn nhiệt tốt**?', options: ['Kim loại', 'Sứ', 'Nhựa', 'Gỗ'], answer: 'Kim loại' },
          outro: 'Kim loại **dẫn nhiệt tốt** nên nóng (hoặc lạnh) nhanh. Sứ, nhựa, gỗ **dẫn nhiệt kém**. Vì thế nồi nấu bằng kim loại có **quai bằng gỗ hoặc nhựa** để tránh bị bỏng khi cầm.'
        }
      ]
    },
    {
      key: 'v2_safe',
      name: 'Dùng vật liệu an toàn',
      sub: 'Ấm điện, dây điện và rác thải',
      icon: '⚡',
      minutes: 4,
      steps: [
        {
          type: 'slides',
          title: 'Sử dụng vật liệu an toàn, hiệu quả',
          slides: [
            {
              art: 'kettle',
              cap: 'Ấm điện đun nước',
              title: '🫖 Ấm điện làm bằng gì?',
              text: 'Thân ấm làm bằng **kim loại** vì kim loại **dẫn nhiệt tốt**, nước nóng nhanh. Tay cầm, đế và vỏ dây làm bằng **nhựa** vì nhựa **không dẫn điện, dẫn nhiệt kém**: cầm không bỏng, không bị điện giật.',
              ask: { id: 'q12_kettle3', q: 'Tay cầm ấm điện làm bằng nhựa để:', options: ['Không bị bỏng, không bị điện giật', 'Ấm đẹp hơn', 'Nước nóng nhanh hơn', 'Ấm nặng hơn'], answer: 0 }
            },
            {
              art: 'wire',
              cap: 'Dây điện: lõi đồng, vỏ nhựa',
              title: '⚡ Dây điện an toàn',
              text: 'Lõi dây điện bằng **đồng** để dẫn điện. Vỏ bọc bằng **nhựa** để cách điện. Thấy dây điện **bị hở** thì không chạm vào, báo ngay cho người lớn.',
              points: ['Không chạm tay ướt vào ổ điện.', 'Dùng lót tay hoặc găng tay khi cầm nồi nóng.'],
              ask: {
                id: 'q12_safe2',
                q: 'Cách làm nào **an toàn**?',
                options: ['Không chạm vào chỗ dây điện bị hở', 'Dùng tay ướt cắm điện', 'Cầm quai nồi nóng bằng tay trần', 'Dùng dây điện bị bong vỏ'],
                answer: 0
              }
            },
            {
              art: 'recycle',
              cap: 'Chu trình 3R',
              title: '♻️ Hạn chế và phân loại rác',
              text: 'Đồ dùng cũ (chai lọ, đồ điện, túi...) có thể **tái sử dụng** hoặc gom lại để **tái chế**. Hạn chế rác thải, **phân loại rác** là góp phần **bảo vệ môi trường**. Chu trình 3R: **giảm thiểu – tái sử dụng – tái chế**.',
              remember: 'Không nên dùng đi dùng lại chai nhựa chỉ dùng một lần (chai nước khoáng, nước ngọt): có thể sinh chất độc hại.',
              ask: { id: 'q12_3r', q: '3R gồm những việc nào?', options: ['Giảm thiểu, tái sử dụng, tái chế', 'Mua, dùng, vứt bỏ', 'Đốt, chôn, vứt', 'Rửa, phơi, cất'], answer: 0 }
            }
          ]
        },
        {
          type: 'quiz',
          title: 'Bông hỏi nhanh: Dùng vật liệu an toàn',
          timed: false,
          questions: [
            {
              id: 'q12_kettle',
              q: 'Chiếc ấm điện đun nước: thân ấm thường làm bằng **kim loại** vì sao?',
              options: ['Kim loại dẫn nhiệt tốt, nước nóng nhanh', 'Kim loại trong suốt', 'Kim loại dễ cháy', 'Kim loại đàn hồi'],
              answer: 0,
              explain: 'Kim loại **dẫn nhiệt tốt** nên truyền nhiệt nhanh vào nước.'
            },
            {
              id: 'q12_kettle2',
              q: 'Tay cầm và vỏ dây điện của ấm thường làm bằng **nhựa** vì sao?',
              options: ['Nhựa không dẫn điện, dẫn nhiệt kém', 'Nhựa có ánh kim', 'Nhựa dẫn điện tốt', 'Nhựa dễ bị gỉ'],
              answer: 0,
              explain: 'Nhựa **không dẫn điện, dẫn nhiệt kém** nên cầm không bị bỏng, không bị điện giật.'
            },
            {
              id: 'q12_safe',
              q: 'Cách dùng đồ điện nào là **an toàn**?',
              options: ['Không chạm vào chỗ dây điện bị hở', 'Cầm quai nồi kim loại đang nóng bằng tay trần', 'Dùng dây điện bị bong vỏ nhựa', 'Chạm tay ướt vào ổ điện'],
              answer: 0,
              explain: 'Lớp nhựa bọc dây điện giúp **tránh bị điện giật**. Thấy dây hở phải báo người lớn.'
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
            {
              id: 'q12_n_era',
              q: 'Bài học kể về mấy thời đại được đặt tên theo vật liệu?',
              options: ['[[2]]', '[[3]]', '[[4]]', '[[5]]'],
              answer: 1,
              explain: 'Thời đại đồ đá, đồ đồng, đồ sắt: [[3]] thời đại.'
            },
            {
              id: 'q12_order',
              q: 'Thứ tự đúng của các thời đại là:',
              options: ['Đồ đá → Đồ đồng → Đồ sắt', 'Đồ sắt → Đồ đá → Đồ đồng', 'Đồ đồng → Đồ sắt → Đồ đá', 'Đồ đá → Đồ sắt → Đồ đồng'],
              answer: 0
            },
            { id: 'q12_n_90', q: 'Thí nghiệm dẫn nhiệt: nước nóng già khoảng bao nhiêu độ?', options: ['[[50 °C]]', '[[70 °C]]', '[[90 °C]]', '[[150 °C]]'], answer: 2 },
            { id: 'q12_n_23', q: 'Đổ nước nóng vào khoảng bao nhiêu phần bát?', options: ['[[1/3]]', '[[1/2]]', '[[2/3]]', '[[3/4]]'], answer: 2 },
            {
              id: 'q12_n_4',
              q: 'Có bao nhiêu chiếc thìa đặt vào bát nước nóng?',
              options: ['[[2]]', '[[3]]', '[[4]]', '[[6]]'],
              answer: 2,
              explain: 'Thìa kim loại, sứ, nhựa, gỗ: [[4]] chiếc.'
            },
            { id: 'q12_n_min', q: 'Đợi khoảng bao lâu rồi mới cầm vào cán thìa?', options: ['[[10]] giây', '[[2 – 3]] phút', '[[10]] phút', '[[1]] giờ'], answer: 1 },
            {
              id: 'q12_n_6',
              q: 'Bảng [[12.1]] giới thiệu bao nhiêu vật liệu thông dụng?',
              options: ['[[4]]', '[[5]]', '[[6]]', '[[8]]'],
              answer: 2,
              explain: 'Kim loại, thuỷ tinh, nhựa, gốm sứ, cao su, gỗ: [[6]] vật liệu.'
            },
            { id: 'q12_n_pet', q: 'Chai nhựa chỉ dùng [[1]] lần có kí hiệu số mấy trong hình tam giác?', options: ['[[1]]', '[[3]]', '[[5]]', '[[7]]'], answer: 0 },
            {
              id: 'q12_3r',
              q: 'Chu trình [[3]]R gồm những việc nào?',
              options: ['Giảm thiểu, Tái sử dụng, Tái chế', 'Mua thêm, Vứt bỏ, Đốt rác', 'Rửa, Phơi, Cất', 'Giảm thiểu, Vứt bỏ, Tái chế'],
              answer: 0
            },
            { id: 'q12_cond', q: 'Vật liệu nào **dẫn điện tốt**?', options: ['Nhựa', 'Kim loại', 'Cao su', 'Gỗ'], answer: 1 },
            { id: 'q12_glass', q: 'Vật liệu nào **trong suốt, cho ánh sáng đi qua**?', options: ['Gỗ', 'Gốm', 'Thuỷ tinh', 'Cao su'], answer: 2 },
            {
              id: 'q12_wire',
              q: 'Vì sao dây dẫn điện bằng kim loại cần bọc nhựa?',
              options: ['Để tránh bị điện giật', 'Để dây sáng hơn', 'Để dây nặng hơn', 'Để dây dẫn nhiệt tốt'],
              answer: 0
            },
            { id: 'q12_rubber', q: 'Lốp xe làm bằng cao su vì cao su:', options: ['Đàn hồi, bền', 'Trong suốt', 'Có ánh kim', 'Dễ vỡ'], answer: 0 },
            {
              id: 'q12_rust',
              q: 'Tính chất nào là của **kim loại**?',
              options: ['Có thể bị gỉ', 'Có thể bị mối mọt', 'Dễ bị biến dạng nhiệt như nhựa', 'Không thấm nước như cao su'],
              answer: 0
            }
          ]
        }
      ]
    },
    {
      key: 'v2_game',
      bonus: true,
      name: 'Đội phân loại rác',
      sub: 'Lật thẻ và phân loại rác',
      icon: '♻️',
      minutes: 5,
      steps: [
        {
          type: 'memory',
          title: 'Lật thẻ tìm đôi',
          intro: 'Lật [[2]] thẻ một lượt. Tìm đúng đôi **vật liệu** và **tính chất** của nó!',
          pairs: [
            ['Kim loại', 'Có ánh kim, dẫn điện tốt'],
            ['Thuỷ tinh', 'Trong suốt, cho ánh sáng đi qua'],
            ['Nhựa', 'Dẻo, nhẹ, không bị ăn mòn'],
            ['Gốm, sứ', 'Làm chum vại, bát đĩa, chậu hoa'],
            ['Cao su', 'Đàn hồi, không thấm nước'],
            ['Gỗ', 'Chịu lực tốt, có thể bị mối mọt']
          ]
        },
        {
          type: 'sortBins',
          title: 'Đội phân loại rác',
          intro: 'Kéo từng thứ vào đúng thùng (hoặc chạm vào đồ, rồi chạm vào thùng). Hạn chế rác thải, **phân loại rác** là góp phần **bảo vệ môi trường**!',
          bins: [
            { id: 'giay', icon: '📦', name: 'Giấy, báo, sách vở cũ, hộp cũ' },
            { id: 'chai', icon: '🫙', name: 'Chai, lọ cũ' },
            { id: 'dien', icon: '🔌', name: 'Đồ điện cũ, hỏng' },
            { id: 'phan', icon: '🌱', name: 'Rác dễ phân huỷ → ủ làm phân bón' }
          ],
          items: [
            { icon: '📰', name: 'Báo cũ', bin: 'giay' },
            { icon: '📚', name: 'Sách vở cũ', bin: 'giay' },
            { icon: '📦', name: 'Hộp giấy', bin: 'giay' },
            { icon: '🧴', name: 'Chai nhựa', bin: 'chai' },
            { icon: '🍾', name: 'Chai thuỷ tinh', bin: 'chai' },
            { icon: '🫙', name: 'Lọ cũ', bin: 'chai' },
            { icon: '📻', name: 'Đài cũ hỏng', bin: 'dien' },
            { icon: '💡', name: 'Bóng đèn hỏng', bin: 'dien' },
            { icon: '🔌', name: 'Dây sạc hỏng', bin: 'dien' },
            { icon: '🍌', name: 'Vỏ chuối', bin: 'phan' },
            { icon: '🥬', name: 'Rau úa', bin: 'phan' },
            { icon: '🍉', name: 'Vỏ dưa hấu', bin: 'phan' }
          ],
          outro: 'Tuyệt vời! Nhớ **chu trình [[3]]R**: **Giảm thiểu** việc sử dụng, **Tái sử dụng**, **Tái chế**. Và đừng dùng đi dùng lại chai nhựa có **kí hiệu số [[1]]** trong hình tam giác (chai nước khoáng, nước ngọt) vì có thể gây độc hại cho cơ thể.'
        }
      ]
    },
    {
      key: 'v2_draw',
      bonus: true,
      name: 'Góc họa sĩ',
      sub: 'Tô màu đồ vật và vật liệu',
      icon: '🎨',
      minutes: 5,
      steps: [
        {
          type: 'draw',
          title: 'Hoạ sĩ vật liệu',
          intro: 'Chọn một tranh để tô nhé! Dùng đúng **màu của vật liệu**: kim loại màu xám bạc, gỗ màu nâu, nhựa tuỳ màu.',
          palette: [
            { c: '#9aa3b5', n: 'Kim loại' },
            { c: '#a0522d', n: 'Gỗ' },
            { c: '#e74c3c', n: 'Nhựa đỏ' },
            { c: '#3498db', n: 'Nhựa xanh' },
            { c: '#cfeefc', n: 'Thuỷ tinh' },
            { c: '#f5e6c8', n: 'Gốm sứ' },
            { c: '#2d2d2d', n: 'Cao su' },
            { c: '#6aaa64', n: 'Lá cây' },
            { c: '#f8d27e', n: 'Vàng' },
            { c: '#eaa5c4', n: 'Hồng Bông' }
          ],
          templates: [
            { id: 'pot', name: '🍲 Chiếc nồi an toàn', hint: 'Tô thân nồi màu **kim loại**, hai quai màu **gỗ** hoặc **nhựa**. Vì sao quai không làm bằng kim loại nhỉ?' },
            { id: 'wire', name: '🔌 Dây điện', hint: 'Lõi dây là **kim loại** (dẫn điện), vỏ ngoài là **nhựa** (cách điện). Tô cho đúng nhé!' },
            { id: 'r3', name: '♻️ Chu trình 3R', hint: 'Vẽ vào mỗi ô một việc làm: **Giảm thiểu**, **Tái sử dụng**, **Tái chế**.' },
            { id: 'free', name: '✏️ Vẽ tự do', hint: 'Vẽ đồ vật em thích và tô màu đúng vật liệu của nó.' }
          ],
          after: {
            id: 'q12_pot',
            q: 'Vì sao quai nồi kim loại làm bằng **gỗ hoặc nhựa**?',
            options: ['Vì gỗ, nhựa dẫn nhiệt kém, cầm không bị bỏng', 'Vì gỗ, nhựa dẫn nhiệt tốt', 'Vì gỗ, nhựa có ánh kim', 'Vì gỗ, nhựa trong suốt'],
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
          title: 'Thẻ ghi nhớ Bài 12',
          intro: 'Đọc câu hỏi, tự nghĩ câu trả lời, rồi chạm để lật thẻ. Bông sẽ nhắc lại thẻ khó vào những ngày sau!',
          cards: [
            { id: 'c12_era', f: '[[3]] thời đại đặt tên theo vật liệu?', b: 'Đồ đá → Đồ đồng → Đồ sắt' },
            { id: 'c12_nat', f: 'Vật liệu tự nhiên con người dùng từ xa xưa?', b: 'Đá và gỗ' },
            { id: 'c12_made', f: 'Kể [[5]] vật liệu con người chế tạo ra (không có trong tự nhiên)', b: 'Gốm, sứ, thuỷ tinh, kim loại, nhựa' },
            { id: 'c12_metal', f: 'Kim loại có tính chất gì?', b: 'Ánh kim, dẫn điện tốt, dẫn nhiệt tốt, kéo sợi, dát mỏng, cứng, bền, có thể bị gỉ' },
            { id: 'c12_glass', f: 'Thuỷ tinh có tính chất gì?', b: 'Trong suốt, cho ánh sáng đi qua, dẫn nhiệt kém, không dẫn điện, cứng nhưng giòn, dễ vỡ' },
            { id: 'c12_plastic', f: 'Nhựa có tính chất gì?', b: 'Dẻo, nhẹ, không dẫn điện, dẫn nhiệt kém, không bị ăn mòn, dễ biến dạng nhiệt' },
            { id: 'c12_ceramic', f: 'Gốm, sứ có tính chất gì?', b: 'Không bị ăn mòn, dẫn nhiệt kém, hầu như không dẫn điện, cứng nhưng giòn, dễ vỡ' },
            { id: 'c12_rubber', f: 'Cao su có tính chất gì?', b: 'Đàn hồi, bền, không dẫn điện và nhiệt, không thấm nước, dễ cháy' },
            { id: 'c12_wood', f: 'Gỗ có tính chất gì?', b: 'Bền, chịu lực tốt, dễ tạo hình, dễ cháy, có thể bị mối mọt' },
            { id: 'c12_heat', f: 'Thí nghiệm dẫn nhiệt: nước bao nhiêu độ, đổ bao nhiêu bát, chờ bao lâu?', b: '[[90 °C]], [[2/3]] bát, [[2 – 3]] phút, [[4]] chiếc thìa' },
            { id: 'c12_bulb', f: 'Kẹp vật vào mạch điện, đèn sáng nghĩa là gì?', b: 'Vật liệu đó dẫn điện. Đèn không sáng: vật liệu cách điện' },
            { id: 'c12_3r', f: 'Chu trình [[3]]R là gì?', b: 'Giảm thiểu – Tái sử dụng – Tái chế' },
            { id: 'c12_pet', f: 'Chai nhựa kí hiệu số [[1]] trong tam giác?', b: 'Chỉ dùng [[1]] lần, không nên tái sử dụng' }
          ]
        }
      ]
    }
  ]
};
