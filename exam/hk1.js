/* ÔN TẬP HỌC KÌ I – KHTN 6 (theo đề cương ôn tập HKI, năm học 2026–2027)
   Cấu trúc đề: Phần I trắc nghiệm 16 câu (5,33 điểm) + Phần II tự luận 8 câu (4,67 điểm), làm trong 25 phút.
   Mỗi "ô" (slot) có items[0] là câu bám sát đề cương; các câu còn lại (hoặc gen) dùng cho "Đề ngoài đề cương" cùng cấu trúc. */
(function () {
  'use strict';
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pad = n => (n < 10 ? '0' : '') + n;

  /* Chủ đề → bài trong app để hướng dẫn ôn */
  const TOPICS = {
    t7: { name: 'Đo thời gian', lesson: 'bai07', dc: 'Đề cương Bài 7', dcb: 7 },
    t8: { name: 'Đo nhiệt độ', lesson: 'bai08', dc: 'Đề cương Bài 8', dcb: 8 },
    t12: { name: 'Một số vật liệu', lesson: 'bai12', dc: 'Đề cương Bài 1', dcb: 1 },
    t13: { name: 'Một số nguyên liệu', lesson: 'bai13', dc: 'Đề cương Bài 1', dcb: 1 },
    t14: { name: 'Một số nhiên liệu', lesson: 'bai14', dc: 'Đề cương Bài 2', dcb: 2 },
    t15: { name: 'Lương thực, thực phẩm', lesson: 'bai15', dc: 'Đề cương Bài 3', dcb: 3 },
    t22: { name: 'Cơ thể sinh vật', lesson: 'bai22', dc: 'Đề cương Bài 4', dcb: 4 },
    t23: { name: 'Tổ chức cơ thể đa bào', lesson: 'bai23', dc: 'Đề cương Bài 4', dcb: 4 },
    t25: { name: 'Hệ thống phân loại sinh vật', lesson: 'bai25', dc: 'Đề cương Bài 5', dcb: 5 },
    t26: { name: 'Khoá lưỡng phân', lesson: 'bai26', dc: 'Đề cương Bài 5', dcb: 5 },
    t27: { name: 'Vi khuẩn', lesson: 'bai27', dc: 'Đề cương Bài 6', dcb: 6 },
    t40: { name: 'Lực là gì?', lesson: 'bai40', dc: 'Đề cương Bài 9', dcb: 9 }
  };

  /* ---------- Câu sinh tự động (số liệu thay đổi mỗi lần) ---------- */
  const GEN = {
    schedule() {
      const start = rnd([[7, 0], [7, 15], [7, 30], [13, 30], [13, 45]]), n = rnd([4, 5]), len = rnd([40, 45]), small = 5, big = rnd([15, 20, 25]);
      let t = start[0] * 60 + start[1] + n * len + (n - 2) * small + big;
      const hh = Math.floor(t / 60), mm = t % 60;
      return { t: 'num', topic: 't7', q: `Một buổi học bắt đầu lúc **${start[0]} giờ ${pad(start[1])} phút**, gồm [[${n}]] tiết, mỗi tiết [[${len}]] phút. Giữa hai tiết liên tiếp nghỉ [[${small}]] phút, riêng giữa tiết 2 và tiết 3 nghỉ [[${big}]] phút. Buổi học kết thúc lúc mấy giờ?`,
        fields: [{ label: 'giờ', a: hh, tol: 0 }, { label: 'phút', a: mm, tol: 0 }],
        ex: `Thời gian học: ${n} × ${len} = ${n * len} phút. Nghỉ: ${n - 2} lần × ${small} phút + ${big} phút = ${(n - 2) * small + big} phút. Tổng ${n * len + (n - 2) * small + big} phút. Kết thúc lúc ${hh} giờ ${pad(mm)} phút.` };
    },
    bacteria() {
      const d = rnd([20, 30]), tot = d === 20 ? rnd([60, 80, 100, 120]) : rnd([60, 90, 120, 150]), n0 = rnd([1, 1, 2, 3, 5]);
      const k = tot / d, n = n0 * Math.pow(2, k);
      const tt = tot % 60 ? (Math.floor(tot / 60) ? Math.floor(tot / 60) + ' giờ ' + (tot % 60) + ' phút' : tot + ' phút') : (tot / 60) + ' giờ';
      return { t: 'num', topic: 't27', q: `Một vi khuẩn cứ [[${d}]] phút lại phân đôi một lần. Từ [[${n0}]] vi khuẩn, sau **${tt}** sẽ có bao nhiêu vi khuẩn?`,
        fields: [{ label: 'vi khuẩn', a: n, tol: 0 }],
        ex: `${tt} = ${tot} phút, số lần phân đôi: ${tot} : ${d} = ${k} lần. Mỗi lần số vi khuẩn gấp đôi: ${n0} × ${Array(k).fill(2).join(' × ')} = ${n}.` };
    },
    nutrition() {
      const E = rnd([1800, 1900, 2000, 2110, 2200, 2300]), p = rnd([14, 15, 16, 18, 19, 20]), l = rnd([12, 13, 15, 18, 20, 25]), c = 100 - p - l;
      const g = (pct, kc) => Math.round(E * pct / 100 / kc * 10) / 10;
      return { t: 'num', topic: 't15', q: `Một bạn học sinh cần [[${E}]] kcal/ngày với cơ cấu năng lượng: protein [[${p}%]], lipid [[${l}%]], carbohydrate [[${c}%]]. Biết [[1 g]] protein hoặc carbohydrate cho [[4 kcal]], [[1 g]] lipid cho [[9 kcal]]. Tính số gam mỗi chất cần trong ngày (làm tròn đến hàng đơn vị).`,
        fields: [{ label: 'g protein', a: g(p, 4), tol: 1 }, { label: 'g lipid', a: g(l, 9), tol: 1 }, { label: 'g carbohydrate', a: g(c, 4), tol: 1 }],
        ex: `Protein: ${E} × ${p}% = ${Math.round(E * p) / 100} kcal : 4 ≈ ${g(p, 4)} g. Lipid: ${E} × ${l}% = ${Math.round(E * l) / 100} kcal : 9 ≈ ${g(l, 9)} g. Carbohydrate: ${E} × ${c}% = ${Math.round(E * c) / 100} kcal : 4 ≈ ${g(c, 4)} g.` };
    }
  };

  /* ---------- Phần I: trắc nghiệm ---------- */
  const mc = (topic, q, o, ex) => ({ t: 'mc', topic, q, o, a: 0, ex });
  const P1 = [
    { topic: 't7', items: [
      mc('t7', 'Đơn vị đo thời gian cơ bản trong Hệ đơn vị đo lường hợp pháp của nước ta là:', ['giây (s)', 'phút (min)', 'giờ (h)', 'ngày'], 'Đơn vị cơ bản đo thời gian là giây, kí hiệu s.'),
      mc('t7', 'Để đo thời gian chạy [[100 m]] của một học sinh, dùng dụng cụ nào phù hợp nhất?', ['Đồng hồ bấm giây', 'Đồng hồ treo tường', 'Đồng hồ cát', 'Đồng hồ mặt trời'], 'Chạy 100 m chỉ mất khoảng 15 giây, cần đo chính xác đến phần mười giây.'),
      mc('t7', 'Để đo thời gian một tiết học, dùng dụng cụ nào phù hợp nhất?', ['Đồng hồ treo tường hoặc đồng hồ đeo tay', 'Đồng hồ cát [[1]] phút', 'Đồng hồ mặt trời', 'Nhiệt kế'], 'Tiết học dài 45 phút, đồng hồ treo tường hoặc đeo tay là đủ.'),
      mc('t7', 'Bước đầu tiên khi dùng đồng hồ bấm giây để đo là:', ['Bấm nút Đặt lại để đưa đồng hồ về số [[0]]', 'Bấm nút Dừng', 'Đọc kết quả', 'Ghi kết quả vào vở'], 'Luôn đưa đồng hồ về số 0 trước khi đo.'),
      mc('t7', '[[1]] giờ bằng bao nhiêu giây?', ['[[3600]] s', '[[60]] s', '[[360]] s', '[[600]] s'], '1 h = 60 min = 60 × 60 s = 3600 s.')
    ]},
    { topic: 't8', items: [
      mc('t8', 'Nhiệt kế thường dùng hoạt động dựa trên hiện tượng nào?', ['Sự nở vì nhiệt của chất lỏng', 'Sự bay hơi của chất lỏng', 'Sự đông đặc của chất lỏng', 'Sự nóng chảy của chất rắn'], 'Chất lỏng trong ống nở ra khi nóng lên, co lại khi lạnh đi.'),
      mc('t8', 'Đơn vị đo nhiệt độ thường dùng ở nước ta là:', ['độ C (°C)', 'độ F (°F)', 'kelvin (K)', 'mét (m)'], 'Ở Việt Nam thường dùng thang nhiệt độ Celsius, đơn vị °C.'),
      mc('t8', 'Nhiệt độ là gì?', ['Số đo độ "nóng", "lạnh" của vật', 'Lượng chất có trong vật', 'Độ dài của vật', 'Khoảng thời gian vật nóng lên'], 'Nhiệt độ là số đo độ nóng, lạnh của vật.'),
      mc('t8', 'Dụng cụ dùng để đo nhiệt độ là:', ['Nhiệt kế', 'Đồng hồ', 'Cân', 'Thước dây'], 'Đo nhiệt độ bằng nhiệt kế.'),
      mc('t8', 'Nhiệt kế y tế có giới hạn đo khoảng:', ['Từ [[35 °C]] đến [[42 °C]]', 'Từ [[0 °C]] đến [[100 °C]]', 'Từ [[−20 °C]] đến [[50 °C]]', 'Từ [[0 °C]] đến [[42 °C]]'], 'Thân nhiệt người chỉ dao động trong khoảng 35 °C – 42 °C.')
    ]},
    { topic: 't8', items: [
      mc('t8', 'Trong thang nhiệt độ Celsius, nhiệt độ của nước đá đang tan và của nước đang sôi lần lượt là:', ['[[0 °C]] và [[100 °C]]', '[[32 °C]] và [[100 °C]]', '[[0 °C]] và [[37 °C]]', '[[100 °C]] và [[0 °C]]'], 'Nước đá đang tan: 0 °C. Nước đang sôi: 100 °C.'),
      mc('t8', 'Vì sao **không** dùng nhiệt kế y tế để đo nhiệt độ nước đang sôi?', ['Vì nhiệt kế y tế chỉ đo được tới khoảng [[42 °C]], đo nước sôi sẽ hỏng nhiệt kế', 'Vì nhiệt kế y tế quá dài', 'Vì nhiệt kế y tế không có vạch chia', 'Vì nước sôi không có nhiệt độ'], 'Giới hạn đo của nhiệt kế y tế khoảng 35 °C – 42 °C, nhỏ hơn nhiều so với 100 °C.'),
      mc('t8', 'Nhiệt độ cơ thể người bình thường khoảng:', ['[[37 °C]]', '[[27 °C]]', '[[42 °C]]', '[[100 °C]]'], 'Thân nhiệt người bình thường khoảng 37 °C.'),
      mc('t8', 'Để đo nhiệt độ không khí trong phòng học, nên dùng nhiệt kế nào?', ['Nhiệt kế đo từ [[−20 °C]] đến [[50 °C]]', 'Nhiệt kế y tế đo từ [[35 °C]] đến [[42 °C]]', 'Nhiệt kế đo từ [[100 °C]] đến [[300 °C]]', 'Không cần nhiệt kế'], 'Nhiệt độ không khí khoảng 10 °C – 40 °C, nằm trong giới hạn đo của nhiệt kế −20 °C đến 50 °C.'),
      mc('t8', 'Khi đọc kết quả trên nhiệt kế, cần đặt mắt:', ['Nhìn ngang với mức chất lỏng trong ống', 'Nhìn từ trên xuống', 'Nhìn từ dưới lên', 'Nhìn chéo theo hướng bất kì'], 'Đặt mắt ngang mức chất lỏng để đọc đúng.')
    ]},
    { topic: 't12', items: [
      mc('t12', 'Gỗ dùng để làm nhà. Khi đó gỗ được gọi là:', ['vật liệu', 'nhiên liệu', 'nguyên liệu', 'chất dinh dưỡng'], 'Vật liệu là chất hoặc hỗn hợp chất dùng làm ra các vật thể (nhà, bàn ghế...).'),
      mc('t12', 'Vật liệu nào sau đây dẫn điện tốt?', ['Đồng', 'Nhựa', 'Gỗ khô', 'Cao su'], 'Kim loại như đồng, nhôm dẫn điện tốt.'),
      mc('t12', 'Xi măng dùng để làm bê tông trong xây dựng. Xi măng là:', ['vật liệu', 'nhiên liệu', 'chất dinh dưỡng', 'lương thực'], 'Xi măng là vật liệu xây dựng.'),
      mc('t12', 'Vì sao nồi, chảo thường được làm bằng kim loại?', ['Vì kim loại dẫn nhiệt tốt', 'Vì kim loại cách nhiệt tốt', 'Vì kim loại dễ vỡ', 'Vì kim loại nhẹ hơn nhựa'], 'Kim loại dẫn nhiệt tốt nên thức ăn nhanh chín.'),
      mc('t12', 'Vật liệu nào sau đây **dễ vỡ** khi bị va đập mạnh?', ['Thuỷ tinh', 'Cao su', 'Nhựa dẻo', 'Vải'], 'Thuỷ tinh, gốm sứ cứng nhưng giòn, dễ vỡ.')
    ]},
    { topic: 't13', items: [
      mc('t13', 'Đá vôi dùng để sản xuất xi măng. Khi đó đá vôi là:', ['nguyên liệu', 'nhiên liệu', 'vật liệu', 'thực phẩm'], 'Nguyên liệu là vật liệu tự nhiên (vật liệu thô) chưa qua xử lí, dùng để sản xuất ra sản phẩm khác.'),
      mc('t13', 'Quặng bô-xít là nguyên liệu để sản xuất:', ['nhôm', 'sắt', 'xi măng', 'muối ăn'], 'Quặng bô-xít → nhôm; quặng sắt → gang, thép.'),
      mc('t13', 'Nước biển là nguyên liệu dùng để sản xuất:', ['muối ăn', 'xi măng', 'thép', 'giấy'], 'Phơi nước biển thu được muối ăn.'),
      mc('t13', 'Quặng sắt là nguyên liệu để sản xuất:', ['Gang, thép', 'Nhôm', 'Thuỷ tinh', 'Giấy'], 'Quặng sắt → gang, thép; quặng bô-xít → nhôm.'),
      mc('t13', 'Cát là nguyên liệu chính để sản xuất:', ['Thuỷ tinh', 'Nhựa', 'Giấy', 'Muối ăn'], 'Nấu chảy cát (cùng một số chất khác) thu được thuỷ tinh.')
    ]},
    { topic: 't14', items: [
      mc('t14', 'Nhóm nào gồm toàn **nhiên liệu hoá thạch**?', ['Than đá, dầu mỏ, khí tự nhiên', 'Củi, than đá, cồn', 'Xăng, gỗ, rơm rạ', 'Khí tự nhiên, củi, cồn'], 'Nhiên liệu hoá thạch hình thành từ xác sinh vật bị vùi lấp hàng triệu năm: than đá, dầu mỏ, khí tự nhiên.'),
      mc('t14', 'Vì sao nhà sản xuất pha thêm chất có mùi đặc trưng (mùi tỏi, hành) vào bình gas?', ['Để dễ phát hiện khi gas bị rò rỉ, phòng tránh cháy nổ', 'Để gas cháy to hơn', 'Để gas rẻ hơn', 'Để món ăn thơm hơn'], 'Khí gas không màu, không mùi. Có mùi giúp ta nhận ra gas bị rò để khoá van, mở cửa thông gió.'),
      mc('t14', 'Việc nào **nên làm** để sử dụng nhiên liệu an toàn ở gia đình?', ['Khoá van bình gas sau khi nấu xong', 'Để xăng gần bếp lửa', 'Bật lửa để kiểm tra chỗ rò gas', 'Đun bếp than trong phòng kín'], 'Khoá van gas sau khi dùng; không để nhiên liệu gần lửa; không đun than trong phòng kín.'),
      mc('t14', 'Nhiên liệu nào sau đây ở **thể lỏng**?', ['Xăng', 'Than đá', 'Củi', 'Khí tự nhiên'], 'Xăng, dầu là nhiên liệu lỏng; than, củi là nhiên liệu rắn; khí tự nhiên là nhiên liệu khí.'),
      mc('t14', 'Khi phát hiện gas bị rò rỉ trong bếp, việc làm đúng là:', ['Khoá van gas, mở cửa cho thoáng khí', 'Bật đèn để tìm chỗ rò', 'Bật quạt điện cho gas bay đi', 'Dùng bật lửa để kiểm tra'], 'Không được tạo tia lửa (bật lửa, công tắc điện) khi có gas rò rỉ.')
    ]},
    { topic: 't15', items: [
      mc('t15', 'Nhóm chất dinh dưỡng nào cung cấp năng lượng **chủ yếu** cho cơ thể và có nhiều trong gạo, ngô, khoai?', ['Carbohydrate (chất bột, đường)', 'Vitamin', 'Chất khoáng', 'Nước'], 'Gạo, ngô, khoai, bánh mì giàu carbohydrate.'),
      mc('t15', 'Thực phẩm nào giàu **protein** (chất đạm)?', ['Thịt, cá, trứng, đậu', 'Dầu ăn, mỡ', 'Rau cải, cam', 'Gạo, khoai'], 'Thịt, cá, trứng, sữa, đậu giàu protein.'),
      mc('t15', 'Ăn phải thực phẩm đã quá hạn sử dụng có thể dẫn đến:', ['Ngộ độc thực phẩm: đau bụng, nôn, tiêu chảy', 'Cơ thể khoẻ hơn', 'Tăng chiều cao nhanh', 'Không ảnh hưởng gì'], 'Thực phẩm quá hạn có thể chứa vi khuẩn, chất độc gây ngộ độc.'),
      mc('t15', 'Nhóm thực phẩm nào giàu **lipid** (chất béo)?', ['Dầu ăn, mỡ, bơ, lạc', 'Gạo, ngô, khoai', 'Rau cải, cà rốt', 'Muối ăn, nước'], 'Dầu, mỡ, bơ, lạc, vừng giàu chất béo.'),
      mc('t15', 'Cách nào sau đây là cách **bảo quản** thực phẩm đúng?', ['Phơi hoặc sấy khô', 'Để thức ăn chín ngoài trời nhiều ngày', 'Để chung thịt sống với thức ăn chín', 'Ngâm thực phẩm trong nước bẩn'], 'Các cách bảo quản: làm lạnh, phơi sấy khô, ướp muối, ngâm đường, đóng hộp...')
    ]},
    { topic: 't22', items: [
      mc('t22', 'Trong các vật: con gà, chiếc xe đạp, cây bàng, hòn đá, trùng roi, rô-bốt. Những **vật sống** là:', ['Con gà, cây bàng, trùng roi', 'Con gà, xe đạp, rô-bốt', 'Cây bàng, hòn đá, trùng roi', 'Xe đạp, hòn đá, rô-bốt'], 'Vật sống có trao đổi chất, sinh trưởng, sinh sản, cảm ứng... Rô-bốt cử động được nhưng không sống.'),
      mc('t22', 'Nhóm nào gồm toàn sinh vật **đơn bào**?', ['Vi khuẩn E. coli, nấm men, trùng giày', 'Con mèo, cây phượng, con ếch', 'Nấm men, con ếch, cây phượng', 'Trùng giày, con mèo, vi khuẩn E. coli'], 'Cơ thể đơn bào chỉ gồm một tế bào.'),
      mc('t22', 'Điểm khác nhau giữa cơ thể đơn bào và đa bào là:', ['Đơn bào có một tế bào; đa bào có nhiều tế bào', 'Đơn bào to hơn đa bào', 'Đơn bào không cần thức ăn', 'Đa bào chỉ có ở thực vật'], 'Cơ thể đa bào gồm nhiều tế bào, mỗi loại làm một nhiệm vụ riêng.'),
      mc('t22', 'Đặc điểm nào **chỉ có ở vật sống**?', ['Lớn lên và sinh sản', 'Có thể di chuyển', 'Có màu sắc', 'Có hình dạng'], 'Ô tô, rô-bốt cũng di chuyển được nhưng không lớn lên, không sinh sản.'),
      mc('t22', 'Sinh vật nào sau đây có cơ thể **đa bào**?', ['Cây hoa hồng', 'Trùng roi', 'Vi khuẩn E. coli', 'Nấm men'], 'Trùng roi, vi khuẩn, nấm men đều là đơn bào.')
    ]},
    { topic: 't23', items: [
      mc('t23', 'Các cấp độ tổ chức của cơ thể đa bào **từ thấp đến cao** là:', ['Tế bào → mô → cơ quan → hệ cơ quan → cơ thể', 'Mô → tế bào → cơ quan → cơ thể → hệ cơ quan', 'Cơ thể → hệ cơ quan → cơ quan → mô → tế bào', 'Tế bào → cơ quan → mô → cơ thể → hệ cơ quan'], 'Nhiều tế bào tạo thành mô, nhiều mô tạo cơ quan, các cơ quan tạo hệ cơ quan, các hệ tạo cơ thể.'),
      mc('t23', 'Khi chạy, cơ thể **toát mồ hôi** nhờ hoạt động của hệ cơ quan nào?', ['Hệ bài tiết', 'Hệ tiêu hoá', 'Hệ thần kinh', 'Hệ vận động'], 'Hệ bài tiết (da, thận) thải mồ hôi giúp toả nhiệt và thải chất thải.'),
      mc('t23', 'Khi chạy, **thở nhanh** giúp cơ thể:', ['Lấy nhiều khí oxygen và thải khí carbon dioxide', 'Tiêu hoá thức ăn nhanh hơn', 'Lớn nhanh hơn', 'Giảm nhịp tim'], 'Hệ hô hấp lấy O₂, thải CO₂; hệ tuần hoàn đưa O₂ tới các cơ.'),
      mc('t23', '**Mô** là:', ['Tập hợp các tế bào giống nhau cùng thực hiện một chức năng', 'Một tế bào đứng riêng lẻ', 'Tập hợp nhiều cơ quan', 'Tập hợp các hệ cơ quan'], 'Ví dụ: mô cơ, mô thần kinh, mô biểu bì.'),
      mc('t23', 'Tim và mạch máu thuộc hệ cơ quan nào?', ['Hệ tuần hoàn', 'Hệ hô hấp', 'Hệ tiêu hoá', 'Hệ bài tiết'], 'Hệ tuần hoàn gồm tim và mạch máu, vận chuyển máu đi khắp cơ thể.')
    ]},
    { topic: 't25', items: [
      mc('t25', 'Các bậc phân loại sinh vật **từ nhỏ đến lớn** là:', ['Loài → chi → họ → bộ → lớp → ngành → giới', 'Giới → ngành → lớp → bộ → họ → chi → loài', 'Loài → họ → chi → bộ → lớp → ngành → giới', 'Chi → loài → họ → bộ → ngành → lớp → giới'], 'Loài là bậc nhỏ nhất, giới là bậc lớn nhất.'),
      mc('t25', 'Tên khoa học của sinh vật gồm:', ['Tên chi + tên loài', 'Tên họ + tên bộ', 'Tên giới + tên ngành', 'Tên địa phương + tên loài'], 'Ví dụ: Homo sapiens (người), Oryza sativa (lúa).'),
      mc('t25', 'Giới sinh vật nào gồm các sinh vật **nhân sơ**, đơn bào?', ['Giới Khởi sinh', 'Giới Nấm', 'Giới Thực vật', 'Giới Động vật'], 'Giới Khởi sinh gồm vi khuẩn, tế bào nhân sơ.'),
      mc('t25', 'Bậc phân loại **lớn nhất** là:', ['Giới', 'Loài', 'Ngành', 'Chi'], 'Từ nhỏ đến lớn: loài, chi, họ, bộ, lớp, ngành, giới.'),
      mc('t25', 'Tên khoa học của người là Homo sapiens. Tên chi là:', ['Homo', 'sapiens', 'Homo sapiens', 'người'], 'Tên khoa học = tên chi (viết hoa chữ đầu) + tên loài.')
    ]},
    { topic: 't25', items: [
      mc('t25', 'Sinh vật nào thuộc **giới Nấm**?', ['Nấm men, nấm hương', 'Cây rêu, cây bàng', 'Trùng roi, tảo lục', 'Vi khuẩn lactic'], 'Giới Nấm: nhân thực, đơn bào hoặc đa bào, dị dưỡng.'),
      mc('t25', 'Giới Thực vật có hình thức dinh dưỡng là:', ['Tự dưỡng (quang hợp)', 'Dị dưỡng', 'Kí sinh', 'Không cần dinh dưỡng'], 'Thực vật tự tổng hợp chất hữu cơ nhờ quang hợp.'),
      mc('t25', 'Trong tên khoa học, cách viết đúng là:', ['Viết nghiêng, chữ đầu tên chi viết hoa', 'Viết hoa toàn bộ', 'Viết thường, không nghiêng', 'Viết tiếng Việt có dấu'], 'Ví dụ: Felis catus (mèo nhà).'),
      mc('t25', 'Trùng giày, trùng roi, tảo lục thuộc giới:', ['Nguyên sinh', 'Khởi sinh', 'Nấm', 'Động vật'], 'Giới Nguyên sinh: nhân thực, phần lớn đơn bào.'),
      mc('t25', 'Giới nào gồm sinh vật đa bào, dị dưỡng và có khả năng di chuyển?', ['Động vật', 'Thực vật', 'Khởi sinh', 'Nấm'], 'Động vật dị dưỡng và di chuyển được; nấm dị dưỡng nhưng không di chuyển.')
    ]},
    { topic: 't26', items: [
      mc('t26', 'Khoá lưỡng phân là cách phân loại sinh vật dựa trên:', ['Từng cặp đặc điểm đối lập, chia dần thành hai nhóm', 'Kích thước từ nhỏ đến lớn', 'Màu sắc sinh vật', 'Nơi sống của sinh vật'], 'Mỗi bước chia sinh vật thành 2 nhóm theo một cặp đặc điểm đối lập.'),
      mc('t26', 'Cặp đặc điểm nào **đối lập** dùng được trong khoá lưỡng phân?', ['Có chân / Không có chân', 'Có chân / Có cánh', 'Màu đỏ / To', 'Sống ở nước / Có vảy'], 'Hai đặc điểm phải trái ngược nhau.'),
      mc('t26', 'Để phân loại [[6]] sinh vật bằng khoá lưỡng phân, cần ít nhất bao nhiêu bước chia đôi?', ['[[5]]', '[[3]]', '[[6]]', '[[2]]'], 'Mỗi bước tách thêm 1 nhóm: n sinh vật cần n − 1 bước.'),
      mc('t26', 'Trong khoá lưỡng phân, ở mỗi bước các sinh vật được chia thành mấy nhóm?', ['[[2]] nhóm', '[[3]] nhóm', '[[4]] nhóm', '[[1]] nhóm'], 'Lưỡng phân nghĩa là chia đôi.'),
      mc('t26', 'Để tách **con mèo** và **con cua**, cặp đặc điểm phù hợp nhất là:', ['Có xương sống / Không có xương sống', 'Có chân / Có mắt', 'Màu vàng / Màu đỏ', 'Sống trên cạn / Ăn thịt'], 'Mèo có xương sống; cua không có xương sống, có vỏ cứng bên ngoài.')
    ]},
    { topic: 't27', items: [
      mc('t27', 'Vi khuẩn có những hình dạng chính nào?', ['Hình cầu, hình que, hình xoắn, hình phẩy', 'Hình vuông, hình tam giác', 'Hình sao, hình tim', 'Chỉ có hình cầu'], 'Vi khuẩn có hình cầu, que, xoắn, phẩy.'),
      mc('t27', 'Thành phần nào của vi khuẩn chứa vật chất di truyền?', ['Vùng nhân', 'Thành tế bào', 'Roi', 'Màng tế bào'], 'Vi khuẩn chưa có nhân hoàn chỉnh, vật chất di truyền nằm ở vùng nhân.'),
      mc('t27', 'Roi (lông roi) của vi khuẩn có chức năng:', ['Giúp vi khuẩn di chuyển', 'Chứa vật chất di truyền', 'Bảo vệ tế bào', 'Tạo năng lượng'], 'Roi giúp vi khuẩn bơi, di chuyển.'),
      mc('t27', 'Tế bào vi khuẩn thuộc loại:', ['Tế bào nhân sơ', 'Tế bào nhân thực', 'Không có tế bào', 'Tế bào thực vật'], 'Vi khuẩn chưa có nhân hoàn chỉnh nên là tế bào nhân sơ.'),
      mc('t27', 'Vi khuẩn nào có ích, dùng để muối dưa, làm sữa chua?', ['Vi khuẩn lactic', 'Vi khuẩn tả', 'Vi khuẩn lao', 'Vi khuẩn uốn ván'], 'Vi khuẩn lactic lên men đường thành acid lactic.')
    ]},
    { topic: 't40', items: [
      mc('t40', 'Lực là:', ['Tác dụng đẩy hoặc kéo của vật này lên vật khác', 'Độ nóng lạnh của vật', 'Khoảng thời gian vật chuyển động', 'Lượng chất chứa trong vật'], 'Lực là tác dụng đẩy hoặc kéo.'),
      mc('t40', 'Trường hợp nào là **lực kéo**?', ['Kéo gàu nước từ dưới giếng lên', 'Đẩy cửa bước vào lớp', 'Đá quả bóng', 'Đẩy xe hàng'], 'Kéo gàu nước là lực kéo.'),
      mc('t40', 'Trường hợp nào là **lực đẩy**?', ['Đẩy chiếc xe đạp đi lên dốc', 'Kéo co', 'Nhổ cỏ', 'Kéo rèm cửa'], 'Đẩy xe là lực đẩy.'),
      mc('t40', 'Kéo ngăn bàn ra là:', ['Lực kéo', 'Lực đẩy', 'Lực hút của Trái Đất', 'Không có lực'], 'Tay kéo ngăn bàn về phía mình: lực kéo.'),
      mc('t40', 'Gió thổi làm cánh buồm căng phồng, thuyền đi tới. Gió đã tác dụng lên buồm:', ['Lực đẩy', 'Lực kéo', 'Lực hút của nam châm', 'Không có lực'], 'Gió đẩy cánh buồm.')
    ]},
    { topic: 't40', items: [
      mc('t40', 'Lực nào sau đây là **lực không tiếp xúc**?', ['Lực hút của Trái Đất lên quả bóng đang rơi', 'Lực của chân đá vào quả bóng', 'Lực của tay đẩy cửa', 'Lực của tay kéo dây cao su'], 'Lực hút Trái Đất, lực nam châm tác dụng mà không cần chạm vào vật.'),
      mc('t40', 'Bóp mạnh quả bóng cao su làm quả bóng bị méo. Lực đã làm quả bóng:', ['Biến dạng', 'Chuyển động nhanh hơn', 'Đổi hướng chuyển động', 'Không bị ảnh hưởng'], 'Lực có thể làm vật biến dạng.'),
      mc('t40', 'Thủ môn đẩy quả bóng sang hướng khác. Lực đã làm quả bóng:', ['Thay đổi hướng chuyển động', 'Biến dạng mạnh', 'Đứng yên mãi', 'Nóng lên'], 'Lực có thể làm vật đổi hướng chuyển động.'),
      mc('t40', 'Lực nào sau đây là **lực tiếp xúc**?', ['Lực của vợt đánh vào quả cầu', 'Lực nam châm hút đinh sắt từ xa', 'Lực hút của Trái Đất lên quả táo', 'Lực hút của Trái Đất lên Mặt Trăng'], 'Vợt chạm vào quả cầu: lực tiếp xúc.'),
      mc('t40', 'Đạp mạnh vào bàn đạp, xe đạp chạy nhanh hơn. Lực đã làm xe:', ['Thay đổi tốc độ', 'Bị biến dạng', 'Đổi hướng chuyển động', 'Đứng yên'], 'Lực làm tốc độ xe tăng lên.')
    ]},
    { topic: 't14', items: [
      { t: 'tf', topic: 't14', q: 'Mỗi phát biểu sau về **nhiên liệu** là đúng hay sai?', s: [['Than đá, dầu mỏ, khí tự nhiên là nhiên liệu hoá thạch.', true], ['Nhiên liệu hoá thạch được hình thành trong vài năm.', false], ['Khí gas dùng để đun nấu là nhiên liệu ở thể khí.', true], ['Nên dùng bật lửa để tìm chỗ gas bị rò.', false]],
        ex: 'Nhiên liệu hoá thạch hình thành từ xác sinh vật qua hàng triệu năm. Khi nghi rò gas: khoá van, mở cửa, tuyệt đối không bật lửa hay công tắc điện.' },
      { t: 'tf', topic: 't14', q: 'Mỗi phát biểu sau là đúng hay sai?', s: [['Xăng, dầu là nhiên liệu ở thể lỏng.', true], ['Than đá là nhiên liệu ở thể rắn.', true], ['Nhiên liệu hoá thạch là nguồn năng lượng vô tận.', false], ['Đun bếp than trong phòng kín là an toàn.', false]],
        ex: 'Nhiên liệu hoá thạch có hạn, cần tiết kiệm. Đốt than trong phòng kín sinh khí độc carbon monoxide.' },
      { t: 'tf', topic: 't15', q: 'Mỗi phát biểu sau về **chất dinh dưỡng** là đúng hay sai?', s: [['Rau xanh, hoa quả giàu vitamin và chất khoáng.', true], ['Dầu ăn, mỡ, bơ giàu lipid (chất béo).', true], ['Chỉ cần ăn một loại thức ăn là đủ chất.', false], ['Làm lạnh là một cách bảo quản thực phẩm.', true]],
        ex: 'Cần ăn đa dạng, đủ các nhóm chất. Bảo quản: làm lạnh, phơi sấy khô, ướp muối, ngâm đường...' },
      { t: 'tf', topic: 't27', q: 'Mỗi phát biểu sau về **vi khuẩn** là đúng hay sai?', s: [['Vi khuẩn có hình cầu, hình que, hình xoắn, hình phẩy.', true], ['Tế bào vi khuẩn có nhân hoàn chỉnh.', false], ['Roi giúp vi khuẩn di chuyển.', true], ['Mọi vi khuẩn đều có hại cho con người.', false]],
        ex: 'Vi khuẩn là tế bào nhân sơ (chỉ có vùng nhân). Nhiều vi khuẩn có ích như vi khuẩn lactic, vi khuẩn cố định đạm.' },
      { t: 'tf', topic: 't8', q: 'Mỗi phát biểu sau về **nhiệt độ** là đúng hay sai?', s: [['Nhiệt kế thường dùng hoạt động dựa trên sự nở vì nhiệt của chất lỏng.', true], ['Nước đang sôi có nhiệt độ [[0 °C]].', false], ['Có thể dùng nhiệt kế y tế để đo nhiệt độ nước sôi.', false], ['Đơn vị đo nhiệt độ thường dùng ở nước ta là °C.', true]],
        ex: 'Nước đá đang tan 0 °C, nước sôi 100 °C. Nhiệt kế y tế chỉ đo đến khoảng 42 °C.' },
      { t: 'tf', topic: 't40', q: 'Mỗi phát biểu sau về **lực** là đúng hay sai?', s: [['Lực là tác dụng đẩy hoặc kéo của vật này lên vật khác.', true], ['Lực hút của Trái Đất là lực tiếp xúc.', false], ['Lực có thể làm vật bị biến dạng.', true], ['Muốn có lực thì hai vật luôn phải chạm vào nhau.', false]],
        ex: 'Lực hút Trái Đất, lực nam châm là lực không tiếp xúc: không cần chạm vẫn tác dụng được.' }
    ]}
  ];

  /* ---------- Phần II: tự luận (dạng tương tác, chấm tự động) ---------- */
  const P2 = [
    { pts: 1, topic: 't13', items: [
      { t: 'fill', topic: 't13', q: 'Chọn từ thích hợp điền vào chỗ trống (một từ có thể dùng nhiều lần):',
        bank: ['vật liệu', 'nguyên liệu', 'nhiên liệu', 'chất dinh dưỡng', 'chuyển hoá', 'năng lượng'],
        text: 'a. Gỗ vừa là {0} để làm nhà, vừa là {1} sản xuất giấy, vừa là {2} để đun nấu.\nb. Nước biển là {3} dùng để sản xuất muối ăn, muối ăn là {4} dùng để sản xuất nước muối sinh lí.\nc. Xi măng là {5} dùng để làm bê tông trong xây dựng. Đá vôi là {6} dùng để sản xuất xi măng.\nd. Động vật phải lấy {7} thông qua ăn thức ăn. Sau khi ăn, thức ăn được tiêu hoá, xảy ra các quá trình {8} để biến thức ăn thành các chất cơ thể cần.',
        a: ['vật liệu', 'nguyên liệu', 'nhiên liệu', 'nguyên liệu', 'nguyên liệu', 'vật liệu', 'nguyên liệu', ['chất dinh dưỡng', 'năng lượng'], 'chuyển hoá'],
        ex: 'Ô (8) chấp nhận cả “chất dinh dưỡng” và “năng lượng” vì động vật lấy cả hai từ thức ăn. Cùng một chất có thể là vật liệu (làm ra vật), nguyên liệu (sản xuất ra chất khác) hoặc nhiên liệu (đốt cháy lấy nhiệt), tuỳ cách sử dụng.' },
      { t: 'fill', topic: 't13', q: 'Chọn từ thích hợp điền vào chỗ trống (một từ có thể dùng nhiều lần):',
        bank: ['vật liệu', 'nguyên liệu', 'nhiên liệu', 'chất dinh dưỡng', 'lương thực'],
        text: 'a. Quặng sắt là {0} để sản xuất gang, thép. Thép là {1} để làm khung nhà, cầu.\nb. Than đá được đốt trong nhà máy nhiệt điện, khi đó than đá là {2}.\nc. Cát là {3} để sản xuất thuỷ tinh. Thuỷ tinh là {4} để làm cốc, cửa kính.\nd. Gạo, ngô, khoai, sắn là các loại {5}, cung cấp nhiều {6} cho cơ thể.\ne. Củi khô dùng để đun nấu là {7}; gỗ dùng để đóng bàn ghế là {8}.',
        a: ['nguyên liệu', 'vật liệu', 'nhiên liệu', 'nguyên liệu', 'vật liệu', 'lương thực', 'chất dinh dưỡng', 'nhiên liệu', 'vật liệu'],
        ex: 'Nguyên liệu → qua chế biến → sản phẩm; vật liệu dùng để làm ra đồ vật; nhiên liệu cháy cho nhiệt.' },
      { t: 'fill', topic: 't12', q: 'Chọn từ thích hợp điền vào chỗ trống (một từ có thể dùng nhiều lần):',
        bank: ['vật liệu', 'nguyên liệu', 'nhiên liệu', 'dẫn điện', 'cách điện', 'dẫn nhiệt'],
        text: 'a. Lõi dây điện làm bằng đồng vì đồng {0} tốt; vỏ dây điện làm bằng nhựa vì nhựa {1}.\nb. Nồi nấu làm bằng kim loại vì kim loại {2} tốt.\nc. Dầu mỏ là {3} để sản xuất xăng, dầu, nhựa. Xăng là {4} cho xe máy.\nd. Nhựa, cao su, gỗ, gốm, thuỷ tinh là những {5} thông dụng.\ne. Mía là {6} để sản xuất đường. Khí gas là {7} để đun nấu. Gạch là {8} xây nhà.',
        a: ['dẫn điện', 'cách điện', 'dẫn nhiệt', 'nguyên liệu', 'nhiên liệu', 'vật liệu', 'nguyên liệu', 'nhiên liệu', 'vật liệu'],
        ex: 'Chọn vật liệu theo tính chất: dẫn điện, cách điện, dẫn nhiệt...' }
    ]},
    { pts: .5, topic: 't7', items: [
      { t: 'num', topic: 't7', q: 'Một buổi học bắt đầu lúc **7 giờ 15 phút**, gồm [[5]] tiết học, mỗi tiết [[45]] phút. Giữa hai tiết liên tiếp được nghỉ [[5]] phút, riêng giữa tiết 2 và tiết 3 được nghỉ [[20]] phút. Hỏi buổi học kết thúc lúc mấy giờ?',
        fields: [{ label: 'giờ', a: 11, tol: 0 }, { label: 'phút', a: 35, tol: 0 }],
        ex: 'Học: 5 × 45 = 225 phút. Nghỉ: 5 + 20 + 5 + 5 = 35 phút. Tổng 260 phút = 4 giờ 20 phút. 7 giờ 15 phút + 4 giờ 20 phút = 11 giờ 35 phút.' },
      { gen: 'schedule' }
    ]},
    { pts: .5, topic: 't8', items: [
      { t: 'match', topic: 't8', q: 'Ghép mỗi trường hợp cần đo ở Cột A với nhiệt kế phù hợp nhất ở Cột B.',
        L: ['1. Nhiệt độ cơ thể người.', '2. Nhiệt độ không khí trong phòng học.', '3. Nhiệt độ của nước đang đun sôi trong phòng thí nghiệm.'],
        R: ['A. Nhiệt kế đo từ [[35 °C]] đến [[42 °C]], ĐCNN [[0,1 °C]]', 'B. Nhiệt kế đo từ [[−20 °C]] đến [[50 °C]], ĐCNN [[1 °C]]', 'C. Nhiệt kế đo từ [[−10 °C]] đến [[110 °C]], ĐCNN [[1 °C]]'],
        a: [0, 1, 2], ex: 'Cơ thể người 35–42 °C cần đo chính xác (0,1 °C) → A. Không khí trong phòng → B. Nước sôi 100 °C cần GHĐ trên 100 °C → C.' },
      { t: 'match', topic: 't8', q: 'Ghép mỗi trường hợp ở Cột A với nhiệt kế phù hợp nhất ở Cột B.',
        L: ['1. Đo nhiệt độ ngăn đá tủ lạnh ([[khoảng −18 °C]]).', '2. Đo xem em bé có sốt không.', '3. Đo nhiệt độ nồi nước khi đun đến sôi.'],
        R: ['A. Nhiệt kế đo từ [[−30 °C]] đến [[50 °C]]', 'B. Nhiệt kế y tế, đo từ [[35 °C]] đến [[42 °C]]', 'C. Nhiệt kế đo từ [[0 °C]] đến [[150 °C]]'],
        a: [0, 1, 2], ex: 'Chọn nhiệt kế có giới hạn đo chứa nhiệt độ cần đo.' }
    ]},
    { pts: .5, topic: 't8', items: [
      { t: 'order', topic: 't8', q: 'Sắp xếp các bước **đo nhiệt độ cơ thể** bằng nhiệt kế y tế cho đúng thứ tự.',
        items: ['Vẩy mạnh nhiệt kế cho mức chất lỏng tụt xuống dưới [[35 °C]]', 'Lau sạch bầu nhiệt kế', 'Đặt bầu nhiệt kế vào nách, kẹp chặt khoảng [[2–3]] phút', 'Lấy nhiệt kế ra, đặt mắt nhìn ngang mức chất lỏng để đọc kết quả'],
        ex: 'Ước lượng → chuẩn bị nhiệt kế (vẩy, lau) → đo (kẹp nách) → đọc kết quả đúng cách.' },
      { t: 'order', topic: 't7', q: 'Sắp xếp các bước **đo thời gian** bằng đồng hồ cho đúng thứ tự.',
        items: ['Ước lượng khoảng thời gian cần đo', 'Chọn đồng hồ phù hợp', 'Hiệu chỉnh đồng hồ về số [[0]]', 'Thực hiện đo thời gian', 'Đọc và ghi kết quả đo'],
        ex: 'Các bước: ước lượng → chọn đồng hồ → hiệu chỉnh về 0 → đo → đọc, ghi kết quả.' }
    ]},
    { pts: .67, topic: 't15', items: [
      { t: 'num', topic: 't15', q: 'Học sinh độ tuổi 12–14 cần [[2110]] kcal/ngày với cơ cấu năng lượng: protein [[19%]], lipid [[13%]], carbohydrate [[68%]]. Biết [[1 g]] protein hoặc carbohydrate cho [[4 kcal]], [[1 g]] lipid cho [[9 kcal]]. Tính số gam mỗi chất cần thiết trong ngày (làm tròn đến hàng đơn vị).',
        fields: [{ label: 'g protein', a: 100.2, tol: 1 }, { label: 'g lipid', a: 30.5, tol: 1 }, { label: 'g carbohydrate', a: 358.7, tol: 1 }],
        ex: 'Protein: 2110 × 19% = 400,9 kcal : 4 ≈ 100 g. Lipid: 2110 × 13% = 274,3 kcal : 9 ≈ 30 g. Carbohydrate: 2110 × 68% = 1434,8 kcal : 4 ≈ 359 g.' },
      { gen: 'nutrition' }
    ]},
    { pts: .5, topic: 't27', items: [
      { t: 'num', topic: 't27', q: 'Một vi khuẩn cứ [[20]] phút phân đôi một lần. Hỏi sau [[1]] giờ, từ [[1]] vi khuẩn sẽ tạo ra bao nhiêu vi khuẩn?',
        fields: [{ label: 'vi khuẩn', a: 8, tol: 0 }],
        ex: '1 giờ = 60 phút = 3 lần phân đôi: 1 → 2 → 4 → 8 vi khuẩn.' },
      { gen: 'bacteria' }
    ]},
    { pts: .5, topic: 't40', items: [
      { t: 'match', topic: 't40', q: 'Một bạn đá vào quả bóng đang nằm yên, quả bóng bay lên cao rồi rơi xuống đất. Ghép mỗi lực với loại lực và tác dụng của nó.',
        L: ['1. Lực của chân tác dụng lên quả bóng', '2. Lực hút của Trái Đất tác dụng lên quả bóng'],
        R: ['A. Lực tiếp xúc, làm bóng từ đứng yên chuyển sang chuyển động (thay đổi tốc độ)', 'B. Lực không tiếp xúc, làm bóng đổi hướng và rơi xuống đất'],
        a: [0, 1], ex: 'Chân chạm vào bóng → lực tiếp xúc. Trái Đất hút bóng mà không chạm → lực không tiếp xúc.' },
      { t: 'match', topic: 't40', q: 'Ghép mỗi tình huống với tác dụng của lực.',
        L: ['1. Hãm phanh, xe đạp chạy chậm dần rồi dừng', '2. Đập vợt, quả cầu lông bay ngược lại', '3. Kéo dãn sợi dây cao su'],
        R: ['A. Thay đổi tốc độ của vật', 'B. Thay đổi hướng chuyển động của vật', 'C. Làm vật bị biến dạng'],
        a: [0, 1, 2], ex: 'Lực có thể làm thay đổi tốc độ, hướng chuyển động, hoặc làm vật biến dạng.' },
      { t: 'match', topic: 't40', q: 'Ghép mỗi lực với loại lực phù hợp.',
        L: ['1. Nam châm hút chiếc đinh sắt từ xa', '2. Tay đẩy cánh cửa', '3. Quả táo rơi từ trên cây xuống'],
        R: ['A. Lực không tiếp xúc', 'B. Lực tiếp xúc', 'C. Lực không tiếp xúc (lực hút Trái Đất)'],
        a: [0, 1, 2], ex: 'Lực tiếp xúc khi vật gây lực chạm vào vật chịu lực.' }
    ]},
    { pts: .5, topic: 't25', items: [
      { t: 'match', topic: 't25', q: 'Ghép mỗi giới sinh vật với đặc điểm và đại diện phù hợp.',
        L: ['Giới Khởi sinh', 'Giới Nguyên sinh', 'Giới Nấm', 'Giới Thực vật', 'Giới Động vật'],
        R: ['Nhân sơ, đơn bào; vi khuẩn', 'Nhân thực, đa số đơn bào; trùng roi, tảo', 'Nhân thực, dị dưỡng, không có diệp lục; nấm men, nấm hương', 'Nhân thực, đa bào, tự dưỡng (quang hợp); cây bàng, cây rêu', 'Nhân thực, đa bào, dị dưỡng, di chuyển được; con mèo, con cua'],
        a: [0, 1, 2, 3, 4], ex: 'Nhớ: chỉ Khởi sinh là nhân sơ. Thực vật tự dưỡng; Nấm và Động vật dị dưỡng.' },
      { t: 'match', topic: 't26', q: 'Hoàn thành khoá lưỡng phân: ghép mỗi bước với sinh vật được tách ra.',
        L: ['1a. Tế bào nhân sơ', '2a. Tự dưỡng, có rễ thân lá rõ', '3a. Không có mạch dẫn, sống nơi ẩm', '4a. Dị dưỡng, không di chuyển', '5a. Có lớp vỏ cứng, nhiều chân'],
        R: ['Vi khuẩn lactic', 'Cây bàng', 'Cây rêu', 'Nấm hương', 'Con cua'],
        a: [0, 1, 2, 3, 4], ex: 'Khoá lưỡng phân tách dần từng sinh vật bằng cặp đặc điểm đối lập; sinh vật còn lại cuối cùng là con mèo.' },
      { t: 'order', topic: 't25', q: 'Sắp xếp các bậc phân loại sinh vật **từ nhỏ đến lớn**.',
        items: ['Loài', 'Chi', 'Họ', 'Bộ', 'Lớp', 'Ngành', 'Giới'], ex: 'Loài < Chi < Họ < Bộ < Lớp < Ngành < Giới.' }
    ]}
  ];

  window.EXAM_HK1 = {
    title: 'Ôn tập học kì I', minutes: 25, TOPICS, GEN,
    parts: [{ name: 'Phần I. Trắc nghiệm', slots: P1.map(s => Object.assign({ pts: 1 / 3 }, s)) },
            { name: 'Phần II. Tự luận', slots: P2 }]
  };
})();
