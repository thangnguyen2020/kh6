/* NGÂN HÀNG CÂU HỎI ÔN TẬP HỌC KÌ I – KHTN 6
   DC: câu hỏi phủ đủ ý từng câu của đề cương (g = số câu đề cương, ví dụ '2a'), tự luận được chuyển thành
       chọn một đáp án (mc), chọn nhiều đáp án (multi), đúng/sai (tf), ghép nối (match), sắp xếp (order), điền từ (fill), tính toán (num).
   X : câu hỏi ngoài đề cương, phủ nội dung 12 bài học (g = mã chủ đề, ví dụ 't14'), cùng các dạng câu như trên.
   BP_DC / BP_X: cấu trúc đề 25 phút: Phần I trắc nghiệm 16 câu × 1/3 điểm = 5,33 điểm (53,33%); Phần II tự luận 8 câu = 4,67 điểm (46,67%). */
(function () {
  'use strict';
  const E = window.EXAM_HK1;
  const mc = (g, topic, q, o, ex) => ({ t: 'mc', g, topic, q, o, a: 0, ex });
  const mu = (g, topic, q, right, wrong, ex) => ({ t: 'multi', g, topic, q: q + ' (chọn **tất cả** đáp án đúng)', o: right.concat(wrong), a: right.map((x, k) => k), ex });
  const tf = (g, topic, q, s, ex) => ({ t: 'tf', g, topic, q, s, ex });
  const mt = (g, topic, q, L, R, a, ex) => ({ t: 'match', g, topic, q, L, R, a, ex });
  const od = (g, topic, q, items, ex) => ({ t: 'order', g, topic, q, items, ex });
  const fl = (g, topic, q, bank, text, a, ex) => ({ t: 'fill', g, topic, q, bank, text, a, ex });
  const nm = (g, topic, q, fields, ex) => ({ t: 'num', g, topic, q, fields, ex });
  const VL = ['vật liệu', 'nguyên liệu', 'nhiên liệu', 'chất dinh dưỡng'];

  /* ====================== THEO ĐỀ CƯƠNG ====================== */
  const DC = [
    /* ---- Bài 1: điền từ ---- */
    fl('1', 't13', 'Chọn từ thích hợp điền vào chỗ trống (một từ có thể dùng nhiều lần):', ['vật liệu', 'nguyên liệu', 'nhiên liệu', 'chất dinh dưỡng', 'chuyển hoá', 'năng lượng'],
      'a. Gỗ vừa là {0} để làm nhà, vừa là {1} sản xuất giấy, vừa là {2} để đun nấu.\nb. Nước biển là {3} dùng để sản xuất muối ăn, muối ăn là {4} dùng để sản xuất nước muối sinh lí.\nc. Xi măng là {5} dùng để làm bê tông trong xây dựng. Đá vôi là {6} dùng để sản xuất xi măng.\nd. Động vật phải lấy {7} thông qua ăn thức ăn. Sau khi ăn, thức ăn được tiêu hoá, xảy ra các quá trình {8} để biến thức ăn thành các chất cơ thể cần.',
      ['vật liệu', 'nguyên liệu', 'nhiên liệu', 'nguyên liệu', 'nguyên liệu', 'vật liệu', 'nguyên liệu', ['chất dinh dưỡng', 'năng lượng'], 'chuyển hoá'],
      'Ô (8) chấp nhận cả “chất dinh dưỡng” và “năng lượng”. Làm ra đồ vật → vật liệu; sản xuất ra chất khác → nguyên liệu; đốt cháy lấy nhiệt → nhiên liệu.'),
    mc('1', 't12', 'Gỗ dùng để **làm nhà**. Khi đó gỗ là:', VL, 'Dùng để làm ra vật (nhà, bàn ghế) → vật liệu.'),
    mc('1', 't13', 'Gỗ dùng để **sản xuất giấy**. Khi đó gỗ là:', ['nguyên liệu', 'vật liệu', 'nhiên liệu', 'chất dinh dưỡng'], 'Dùng để sản xuất ra chất/sản phẩm khác (giấy) → nguyên liệu.'),
    mc('1', 't14', 'Gỗ (củi) dùng để **đun nấu**. Khi đó gỗ là:', ['nhiên liệu', 'vật liệu', 'nguyên liệu', 'chất dinh dưỡng'], 'Đốt cháy để lấy nhiệt → nhiên liệu.'),
    mc('1', 't13', 'Nước biển dùng để **sản xuất muối ăn**. Khi đó nước biển là:', ['nguyên liệu', 'vật liệu', 'nhiên liệu', 'chất dinh dưỡng'], 'Nước biển → muối ăn: nước biển là nguyên liệu.'),
    mc('1', 't13', 'Muối ăn dùng để **sản xuất nước muối sinh lí**. Khi đó muối ăn là:', ['nguyên liệu', 'vật liệu', 'nhiên liệu', 'chất dinh dưỡng'], 'Muối ăn → nước muối sinh lí: muối ăn là nguyên liệu.'),
    mc('1', 't12', 'Xi măng dùng để **làm bê tông** trong xây dựng. Khi đó xi măng là:', ['vật liệu', 'nguyên liệu', 'nhiên liệu', 'chất dinh dưỡng'], 'Xi măng là vật liệu xây dựng.'),
    mc('1', 't13', 'Đá vôi dùng để **sản xuất xi măng**. Khi đó đá vôi là:', ['nguyên liệu', 'vật liệu', 'nhiên liệu', 'chất dinh dưỡng'], 'Đá vôi → xi măng: đá vôi là nguyên liệu.'),
    mc('1', 't15', 'Thực vật dùng ánh sáng mặt trời, nước, khí carbon dioxide để có năng lượng. Còn **động vật** lấy chất dinh dưỡng bằng cách:', ['Ăn thức ăn', 'Quang hợp', 'Hút khí oxygen', 'Uống nước'], 'Động vật phải lấy chất dinh dưỡng (năng lượng) thông qua ăn thức ăn.'),
    mc('1', 't15', 'Sau khi ăn, thức ăn được tiêu hoá, xảy ra các quá trình gì để biến thức ăn thành các chất cơ thể cần?', ['Chuyển hoá', 'Đốt cháy', 'Bay hơi', 'Đông đặc'], 'Quá trình chuyển hoá biến thức ăn thành chất cơ thể cần và năng lượng.'),
    tf('1', 't13', 'Mỗi phát biểu sau là đúng hay sai?', [['Cùng một chất có thể vừa là vật liệu, vừa là nguyên liệu, vừa là nhiên liệu, tuỳ cách sử dụng.', true], ['Đá vôi dùng để sản xuất xi măng là nhiên liệu.', false], ['Củi dùng để đun nấu là nhiên liệu.', true], ['Xi măng dùng làm bê tông là nguyên liệu.', false]], 'Gỗ là ví dụ: vật liệu (làm nhà), nguyên liệu (làm giấy), nhiên liệu (đun nấu).'),
    mt('1', 't13', 'Ghép mỗi cách dùng với tên gọi phù hợp.', ['1. Gỗ dùng để đóng bàn ghế', '2. Gỗ dùng để sản xuất giấy', '3. Củi khô dùng để đun nấu', '4. Nước biển dùng để làm muối'], ['Vật liệu', 'Nguyên liệu', 'Nhiên liệu'], [0, 1, 2, 1], 'Làm ra vật → vật liệu; sản xuất ra chất khác → nguyên liệu; đốt lấy nhiệt → nhiên liệu.'),

    /* ---- Bài 2a: nhiên liệu hoá thạch ---- */
    mu('2a', 't14', 'Chọn các **nhiên liệu hoá thạch**', ['Than đá', 'Dầu mỏ', 'Khí tự nhiên'], ['Củi', 'Cồn', 'Rơm rạ'], 'Nhiên liệu hoá thạch: than đá, dầu mỏ, khí tự nhiên.'),
    mc('2a', 't14', 'Nhiên liệu hoá thạch có **nguồn gốc** từ đâu?', ['Xác thực vật, động vật bị vùi lấp, biến đổi qua hàng triệu năm', 'Do con người sản xuất trong nhà máy', 'Từ nước biển bay hơi', 'Từ đá vôi bị nung nóng'], 'Xác sinh vật bị vùi lấp dưới lòng đất, biến đổi qua hàng triệu năm.'),
    mt('2a', 't14', 'Ghép mỗi nhiên liệu hoá thạch với **trạng thái** của nó.', ['1. Than đá', '2. Dầu mỏ', '3. Khí tự nhiên'], ['Thể rắn', 'Thể lỏng', 'Thể khí'], [0, 1, 2], 'Than đá rắn, dầu mỏ lỏng (sánh), khí tự nhiên ở thể khí.'),
    mt('2a', 't14', 'Ghép mỗi nhiên liệu hoá thạch với **ứng dụng** chính.', ['1. Than đá', '2. Dầu mỏ', '3. Khí tự nhiên'], ['Nhiên liệu cho nhà máy nhiệt điện, luyện kim', 'Chế biến thành xăng, dầu diesel, nhựa đường', 'Làm gas đun nấu, sản xuất phân đạm'], [0, 1, 2], 'Than đá → nhiệt điện, luyện kim; dầu mỏ → xăng, dầu, nhựa đường; khí tự nhiên → gas, phân đạm, điện.'),
    tf('2a', 't14', 'Mỗi phát biểu sau về **khả năng cháy** và đặc điểm của nhiên liệu hoá thạch là đúng hay sai?', [['Than đá, dầu mỏ, khí tự nhiên đều cháy được và toả nhiều nhiệt.', true], ['Khí tự nhiên rất dễ cháy.', true], ['Nhiên liệu hoá thạch là nguồn năng lượng vô tận.', false], ['Đốt nhiên liệu hoá thạch gây ô nhiễm môi trường.', true]], 'Nhiên liệu hoá thạch có hạn và gây ô nhiễm khi đốt, cần dùng tiết kiệm.'),
    mc('2a', 't14', 'Xăng, dầu hoả, dầu diesel được chế biến từ:', ['Dầu mỏ', 'Than đá', 'Khí tự nhiên', 'Gỗ'], 'Dầu mỏ được chưng cất thành xăng, dầu hoả, dầu diesel, nhựa đường...'),
    /* ---- Bài 2b: an toàn ---- */
    mu('2b', 't14', 'Chọn những việc **nên làm** để sử dụng nhiên liệu an toàn, hiệu quả ở gia đình', ['Khoá van bình gas sau khi nấu xong', 'Để nhiên liệu nơi thoáng, xa nguồn lửa', 'Thường xuyên kiểm tra van, dây dẫn gas'], ['Đun bếp than trong phòng kín', 'Bật lửa để tìm chỗ gas bị rò', 'Để can xăng cạnh bếp'], '3 việc nên làm: khoá van gas, để nhiên liệu xa lửa, kiểm tra van/dây gas. Các việc còn lại rất nguy hiểm.'),
    mu('2b', 't14', 'Chọn những việc **nên tránh** để phòng cháy nổ ở gia đình', ['Đun bếp than tổ ong trong phòng kín', 'Bật công tắc điện khi ngửi thấy mùi gas', 'Để xăng, dầu gần bếp lửa'], ['Khoá van gas khi không dùng', 'Mở cửa cho thoáng khi nấu', 'Điều chỉnh ngọn lửa vừa phải'], 'Bếp than trong phòng kín sinh khí độc; tia lửa điện có thể làm gas nổ; xăng dầu dễ bắt lửa.'),
    mc('2b', 't14', 'Việc nào giúp sử dụng nhiên liệu **hiệu quả, tiết kiệm** khi nấu ăn?', ['Điều chỉnh ngọn lửa vừa phải, đậy nắp nồi khi nấu', 'Luôn để lửa to nhất', 'Mở bếp sẵn trước khi chuẩn bị đồ ăn', 'Nấu xong để bếp cháy tiếp'], 'Lửa vừa phải, đậy nắp giúp tiết kiệm nhiên liệu.'),
    tf('2b', 't14', 'Mỗi việc sau là **nên làm** (Đúng) hay **nên tránh** (Sai)?', [['Khoá van bình gas sau khi nấu xong.', true], ['Để trẻ nhỏ nghịch bếp gas.', false], ['Trang bị bình chữa cháy trong nhà.', true], ['Đun than trong phòng đóng kín cửa để sưởi.', false]], 'Phòng cháy nổ và ngộ độc khí là ưu tiên hàng đầu.'),
    /* ---- Bài 2c: gas có mùi ---- */
    mc('2c', 't14', 'Vì sao nhà sản xuất pha thêm chất có mùi đặc trưng (mùi tỏi, hành tây) vào bình gas?', ['Để dễ phát hiện khi gas bị rò rỉ, kịp xử lí, tránh cháy nổ', 'Để gas cháy to hơn', 'Để gas rẻ hơn', 'Để món ăn thơm hơn'], 'Gas không màu, không mùi; có mùi thì ta ngửi thấy ngay khi bị rò.'),
    mc('2c', 't14', 'Khí gas (khí đốt) khi chưa pha chất tạo mùi có đặc điểm:', ['Không màu, không mùi', 'Màu vàng, mùi thơm', 'Màu xanh, không mùi', 'Không màu, mùi tỏi'], 'Vì không màu, không mùi nên phải pha thêm chất tạo mùi.'),
    od('2c', 't14', 'Khi ngửi thấy **mùi gas** trong bếp, sắp xếp các việc cần làm theo thứ tự hợp lí.', ['Không bật lửa, không bật công tắc điện', 'Khoá van bình gas', 'Mở cửa cho thoáng khí', 'Báo người lớn, gọi thợ đến kiểm tra'], 'Tuyệt đối không tạo tia lửa → khoá van → mở cửa thông gió → báo người lớn.'),
    tf('2c', 't14', 'Mỗi phát biểu sau là đúng hay sai?', [['Chất tạo mùi giúp phát hiện gas rò rỉ.', true], ['Chất tạo mùi làm gas cháy mạnh hơn.', false], ['Nếu không có chất tạo mùi, gas rò rỉ rất khó phát hiện.', true], ['Methanethiol có mùi giống tỏi, hành tây.', true]], 'Chất tạo mùi chỉ để cảnh báo, không làm gas cháy mạnh hơn.'),

    /* ---- Bài 3a: nhóm chất dinh dưỡng ---- */
    mu('3a', 't15', 'Chọn các **nhóm chất dinh dưỡng** quan trọng cho cơ thể người', ['Carbohydrate (chất bột, đường)', 'Protein (chất đạm)', 'Lipid (chất béo)', 'Vitamin', 'Chất khoáng'], ['Chất dẻo', 'Nhiên liệu'], 'Có 5 nhóm: carbohydrate, protein, lipid, vitamin, chất khoáng.'),
    mt('3a', 't15', 'Ghép mỗi nhóm thực phẩm với nhóm chất dinh dưỡng có nhiều nhất trong đó.', ['1. Gạo, ngô, khoai lang, bánh mì, mía', '2. Thịt, cá, trứng, sữa, đậu nành', '3. Dầu ăn, mỡ lợn, bơ, lạc, vừng', '4. Cam, cà rốt, gấc, rau cải, chuối', '5. Muối iod, tôm, cua, rau muống'], ['Carbohydrate', 'Protein', 'Lipid', 'Vitamin', 'Chất khoáng'], [0, 1, 2, 3, 4], 'Mỗi nhóm chất có trong các thực phẩm khác nhau, cần ăn đa dạng.'),
    mu('3a', 't15', 'Chọn các thực phẩm giàu **protein** (chất đạm)', ['Thịt bò', 'Cá', 'Trứng', 'Sữa', 'Đậu nành'], ['Gạo', 'Dầu ăn', 'Cà rốt'], 'Thịt, cá, trứng, sữa, đậu giàu protein.'),
    mu('3a', 't15', 'Chọn các thực phẩm giàu **carbohydrate** (chất bột, đường)', ['Gạo', 'Ngô', 'Khoai lang', 'Bánh mì', 'Mía'], ['Thịt lợn', 'Mỡ', 'Muối'], 'Lương thực (gạo, ngô, khoai, sắn) và đường giàu carbohydrate.'),
    mu('3a', 't15', 'Chọn các thực phẩm giàu **lipid** (chất béo)', ['Dầu ăn', 'Mỡ lợn', 'Bơ', 'Lạc', 'Vừng'], ['Rau cải', 'Gạo', 'Cam'], 'Dầu, mỡ, bơ, các loại hạt có dầu giàu chất béo.'),
    mu('3a', 't15', 'Chọn các thực phẩm giàu **vitamin**', ['Cam', 'Cà rốt', 'Gấc', 'Rau cải', 'Chuối'], ['Mỡ lợn', 'Muối ăn', 'Đường'], 'Rau xanh, quả chín giàu vitamin.'),
    mc('3a', 't15', 'Thực phẩm nào là nguồn cung cấp **chất khoáng** (iod, canxi)?', ['Muối iod, sữa, tôm, cua', 'Dầu ăn, bơ', 'Đường, mía', 'Gạo, bánh mì'], 'Muối iod cung cấp iod; sữa, tôm, cua giàu canxi.'),
    /* ---- Bài 3b: bảo quản ---- */
    mu('3b', 't15', 'Chọn các cách **bảo quản thực phẩm** đúng', ['Làm lạnh, đông lạnh', 'Phơi hoặc sấy khô', 'Ướp muối', 'Ngâm đường', 'Đóng hộp, hút chân không'], ['Để thức ăn chín ngoài trời nhiều ngày', 'Để chung thịt sống với đồ ăn chín'], 'Các cách bảo quản giúp hạn chế vi khuẩn phát triển.'),
    mt('3b', 't15', 'Ghép mỗi thực phẩm với cách bảo quản thường dùng.', ['1. Cá tươi', '2. Mứt gừng', '3. Dưa cải', '4. Mực khô', '5. Thịt hộp'], ['Đông lạnh', 'Ngâm đường', 'Muối chua', 'Phơi, sấy khô', 'Đóng hộp'], [0, 1, 2, 3, 4], 'Mỗi loại thực phẩm có cách bảo quản phù hợp.'),
    mc('3b', 't15', 'Ăn phải thực phẩm **đã quá hạn sử dụng** có thể dẫn đến:', ['Ngộ độc thực phẩm: đau bụng, nôn, tiêu chảy, sốt', 'Cơ thể khoẻ hơn', 'Cao lớn nhanh hơn', 'Không ảnh hưởng gì'], 'Thực phẩm quá hạn có thể chứa vi khuẩn, chất độc; nặng có thể nguy hiểm tính mạng.'),
    tf('3b', 't15', 'Mỗi phát biểu sau là đúng hay sai?', [['Thực phẩm quá hạn có thể chứa vi khuẩn gây hại.', true], ['Ngộ độc thực phẩm nặng có thể nguy hiểm đến tính mạng.', true], ['Thực phẩm đóng hộp dùng được mãi mãi.', false], ['Trước khi mua cần xem hạn sử dụng trên bao bì.', true]], 'Luôn kiểm tra hạn sử dụng; không ăn thực phẩm quá hạn.'),
    /* ---- Bài 3c: tính năng lượng ---- */
    nm('3c', 't15', 'Học sinh độ tuổi 12–14 cần [[2110]] kcal/ngày với cơ cấu năng lượng: protein [[19%]], lipid [[13%]], carbohydrate [[68%]]. Biết [[1 g]] protein hoặc carbohydrate cho [[4 kcal]], [[1 g]] lipid cho [[9 kcal]]. Tính số gam mỗi chất cần thiết trong ngày (làm tròn đến hàng đơn vị).',
      [{ label: 'g protein', a: 100.2, tol: 1 }, { label: 'g lipid', a: 30.5, tol: 1 }, { label: 'g carbohydrate', a: 358.7, tol: 1 }],
      'Protein: 2110 × 19% = 400,9 kcal : 4 ≈ 100 g. Lipid: 2110 × 13% = 274,3 kcal : 9 ≈ 30 g. Carbohydrate: 2110 × 68% = 1434,8 kcal : 4 ≈ 359 g.'),
    nm('3c', 't15', 'Một học sinh cần [[2110]] kcal/ngày, trong đó protein chiếm [[19%]]. Tính **số kcal** do protein cung cấp và **số gam** protein cần (1 g protein cho 4 kcal; làm tròn đến hàng đơn vị).', [{ label: 'kcal', a: 400.9, tol: 1 }, { label: 'g protein', a: 100.2, tol: 1 }], '2110 × 19% = 400,9 kcal; 400,9 : 4 ≈ 100 g.'),
    mc('3c', 't15', '[[1 g]] lipid (chất béo) cung cấp khoảng bao nhiêu kcal?', ['[[9]] kcal', '[[4]] kcal', '[[19]] kcal', '[[1]] kcal'], 'Lipid 9 kcal/g; protein và carbohydrate 4 kcal/g.'),
    mc('3c', 't15', '[[1 g]] protein hoặc carbohydrate cung cấp khoảng bao nhiêu kcal?', ['[[4]] kcal', '[[9]] kcal', '[[13]] kcal', '[[68]] kcal'], 'Protein, carbohydrate: 4 kcal/g.'),
    mc('3c', 't15', 'Muốn tính số gam lipid từ số kcal lipid, ta làm thế nào?', ['Lấy số kcal chia cho [[9]]', 'Lấy số kcal nhân với [[9]]', 'Lấy số kcal chia cho [[4]]', 'Lấy số kcal trừ đi [[9]]'], 'Số gam = số kcal : số kcal của 1 g.'),

    /* ---- Bài 4a: vật sống ---- */
    mu('4a', 't22', 'Trong các vật: con gà, chiếc xe đạp, cây bàng, hòn đá, trùng roi, rô-bốt. Chọn các **vật sống**', ['Con gà', 'Cây bàng', 'Trùng roi'], ['Chiếc xe đạp', 'Hòn đá', 'Rô-bốt'], 'Vật sống có trao đổi chất, sinh trưởng, sinh sản, cảm ứng.'),
    mu('4a', 't22', 'Chọn các **đặc trưng của vật sống**', ['Trao đổi chất', 'Sinh trưởng (lớn lên)', 'Sinh sản', 'Cảm ứng'], ['Có màu sắc', 'Có kích thước', 'Chạy bằng pin'], 'Vật sống: trao đổi chất, sinh trưởng, sinh sản, cảm ứng, vận động.'),
    mc('4a', 't22', 'Rô-bốt cử động, nói được nhưng **không phải** vật sống vì:', ['Không trao đổi chất, không lớn lên, không sinh sản', 'Rô-bốt làm bằng kim loại nên nặng', 'Rô-bốt không có màu sắc', 'Rô-bốt không có hình dạng'], 'Cử động chưa đủ, phải có các đặc trưng của sự sống.'),
    /* ---- Bài 4b: đơn bào, đa bào ---- */
    mt('4b', 't22', 'Xếp mỗi sinh vật vào nhóm phù hợp.', ['1. Vi khuẩn E. coli', '2. Con mèo', '3. Nấm men', '4. Cây phượng', '5. Trùng giày', '6. Con ếch'], ['Cơ thể đơn bào', 'Cơ thể đa bào'], [0, 1, 0, 1, 0, 1], 'Đơn bào: E. coli, nấm men, trùng giày. Đa bào: mèo, cây phượng, ếch.'),
    mu('4b', 't22', 'Chọn các sinh vật có cơ thể **đơn bào**', ['Vi khuẩn E. coli', 'Nấm men', 'Trùng giày'], ['Con mèo', 'Cây phượng', 'Con ếch'], 'Cơ thể đơn bào chỉ gồm 1 tế bào.'),
    tf('4b', 't22', 'Điểm khác nhau giữa cơ thể đơn bào và đa bào: mỗi phát biểu đúng hay sai?', [['Cơ thể đơn bào chỉ gồm một tế bào.', true], ['Ở cơ thể đơn bào, một tế bào thực hiện mọi hoạt động sống.', true], ['Cơ thể đa bào gồm nhiều tế bào, mỗi loại làm nhiệm vụ riêng.', true], ['Cơ thể đơn bào luôn to hơn cơ thể đa bào.', false]], 'Đơn bào thường rất nhỏ, phải dùng kính hiển vi mới thấy.'),
    mc('4b', 't22', 'Điểm khác nhau cơ bản giữa cơ thể đơn bào và cơ thể đa bào là:', ['Số lượng tế bào: một tế bào hay nhiều tế bào', 'Màu sắc cơ thể', 'Nơi sống', 'Có cần thức ăn hay không'], 'Đơn bào: 1 tế bào; đa bào: nhiều tế bào.'),
    /* ---- Bài 4c: cấp độ tổ chức ---- */
    od('4c', 't23', 'Sắp xếp các cấp độ tổ chức của cơ thể đa bào **từ thấp đến cao**.', ['Tế bào', 'Mô', 'Cơ quan', 'Hệ cơ quan', 'Cơ thể'], 'Tế bào → mô → cơ quan → hệ cơ quan → cơ thể.'),
    mt('4c', 't23', 'Ghép mỗi ví dụ ở người với cấp độ tổ chức phù hợp.', ['1. Tế bào cơ', '2. Mô cơ tim', '3. Quả tim', '4. Tim và mạch máu', '5. Con người'], ['Tế bào', 'Mô', 'Cơ quan', 'Hệ cơ quan', 'Cơ thể'], [0, 1, 2, 3, 4], 'Tế bào cơ → mô cơ → tim → hệ tuần hoàn → cơ thể.'),
    mc('4c', 't23', '**Mô** là:', ['Tập hợp các tế bào giống nhau cùng thực hiện một chức năng', 'Một tế bào đứng riêng lẻ', 'Tập hợp nhiều cơ quan', 'Tập hợp các hệ cơ quan'], 'Ví dụ: mô cơ, mô thần kinh, mô biểu bì.'),
    mc('4c', 't23', 'Cấp độ tổ chức nằm **ngay trên** cơ quan là:', ['Hệ cơ quan', 'Mô', 'Tế bào', 'Loài'], 'Cơ quan → hệ cơ quan → cơ thể.'),
    /* ---- Bài 4d: phối hợp các hệ cơ quan ---- */
    mt('4d', 't23', 'Khi chạy bộ: ghép mỗi biểu hiện với hệ cơ quan và vai trò của nó.', ['1. Thở nhanh', '2. Tim đập mạnh', '3. Toát mồ hôi'], ['Hệ hô hấp: lấy nhiều oxygen, thải carbon dioxide', 'Hệ tuần hoàn: vận chuyển oxygen, chất dinh dưỡng đến cơ, đưa chất thải đi', 'Hệ bài tiết: thải chất thải, toả bớt nhiệt'], [0, 1, 2], 'Ba hệ phối hợp nhịp nhàng giúp cơ thể chạy được lâu.'),
    mc('4d', 't23', 'Khi chạy, vì sao cơ thể cần nhiều **oxygen** hơn?', ['Vì các cơ hoạt động mạnh, cần nhiều năng lượng', 'Vì cơ thể lạnh đi', 'Vì dạ dày cần tiêu hoá', 'Vì cơ thể ngừng bài tiết'], 'Cơ hoạt động mạnh cần nhiều năng lượng, cần nhiều oxygen để tạo năng lượng.'),
    mc('4d', 't23', 'Khi chạy, **toát mồ hôi** giúp cơ thể:', ['Thải chất thải và toả bớt nhiệt, giữ thân nhiệt ổn định', 'Lấy thêm oxygen', 'Tiêu hoá thức ăn', 'Lớn nhanh hơn'], 'Hệ bài tiết (da) thải mồ hôi.'),
    tf('4d', 't23', 'Mỗi phát biểu sau là đúng hay sai?', [['Khi chạy, tim đập nhanh để đưa máu giàu oxygen đến các cơ.', true], ['Khi chạy, cơ thể sinh ra nhiều khí carbon dioxide và nhiệt.', true], ['Các hệ cơ quan hoạt động riêng rẽ, không liên quan với nhau.', false], ['Hệ hô hấp thải khí carbon dioxide ra ngoài.', true]], 'Các hệ cơ quan luôn phối hợp với nhau.'),

    /* ---- Bài 5a: bậc phân loại ---- */
    od('5a', 't25', 'Sắp xếp các bậc phân loại sinh vật **từ nhỏ đến lớn**.', ['Loài', 'Chi', 'Họ', 'Bộ', 'Lớp', 'Ngành', 'Giới'], 'Loài < Chi < Họ < Bộ < Lớp < Ngành < Giới.'),
    mc('5a', 't25', 'Bậc phân loại **nhỏ nhất** là:', ['Loài', 'Chi', 'Giới', 'Ngành'], 'Loài là bậc nhỏ nhất.'),
    mc('5a', 't25', 'Bậc phân loại **lớn nhất** là:', ['Giới', 'Loài', 'Họ', 'Lớp'], 'Giới là bậc lớn nhất.'),
    mc('5a', 't25', 'Bậc phân loại đứng **ngay sau Họ** (lớn hơn Họ) là:', ['Bộ', 'Chi', 'Lớp', 'Loài'], 'Loài → Chi → Họ → Bộ → Lớp → Ngành → Giới.'),
    /* ---- Bài 5b: tên khoa học ---- */
    mc('5b', 't25', 'Tên khoa học của sinh vật gồm:', ['Tên chi (giống) + tên loài', 'Tên họ + tên bộ', 'Tên giới + tên ngành', 'Tên địa phương + tên loài'], 'Ví dụ: Homo sapiens = tên chi Homo + tên loài sapiens.'),
    mc('5b', 't25', 'Cách viết tên khoa học đúng là:', ['Viết in nghiêng, chữ đầu của tên chi viết hoa', 'Viết hoa toàn bộ', 'Viết thường, không in nghiêng', 'Viết bằng tiếng Việt có dấu'], 'Viết tay thì gạch chân thay cho in nghiêng.'),
    mt('5b', 't25', 'Ghép mỗi tên khoa học với sinh vật tương ứng.', ['1. Homo sapiens', '2. Oryza sativa', '3. Felis catus'], ['Người', 'Cây lúa', 'Mèo nhà'], [0, 1, 2], 'Ba ví dụ hay gặp về tên khoa học.'),
    mc('5b', 't25', 'Trong tên khoa học Homo sapiens (người), **tên chi** là:', ['Homo', 'sapiens', 'Homo sapiens', 'người'], 'Tên chi đứng trước, viết hoa chữ cái đầu.'),
    /* ---- Bài 5c: các giới ---- */
    mt('5c', 't25', 'Ghép mỗi giới sinh vật với đặc điểm phù hợp.', ['1. Giới Khởi sinh', '2. Giới Nguyên sinh', '3. Giới Nấm', '4. Giới Thực vật', '5. Giới Động vật'], ['Đơn bào, nhân sơ; tự dưỡng hoặc dị dưỡng', 'Đơn bào hoặc đa bào, nhân thực; tự dưỡng hoặc dị dưỡng', 'Đơn bào hoặc đa bào, nhân thực; dị dưỡng, không di chuyển', 'Đa bào, nhân thực; tự dưỡng (quang hợp)', 'Đa bào, nhân thực; dị dưỡng, di chuyển được'], [0, 1, 2, 3, 4], 'Chỉ Khởi sinh là nhân sơ. Thực vật tự dưỡng; Nấm và Động vật dị dưỡng.'),
    mt('5c', 't25', 'Ghép mỗi giới với **đại diện** của giới đó.', ['1. Giới Khởi sinh', '2. Giới Nguyên sinh', '3. Giới Nấm', '4. Giới Thực vật', '5. Giới Động vật'], ['Vi khuẩn E. coli, vi khuẩn lactic', 'Trùng roi, trùng giày, tảo', 'Nấm men, nấm hương, nấm mốc', 'Cây bàng, cây rêu, cây lúa', 'Con mèo, con cua, con ếch'], [0, 1, 2, 3, 4], 'Mỗi giới có đại diện điển hình.'),
    mc('5c', 't25', 'Giới nào gồm các sinh vật có tế bào **nhân sơ**?', ['Giới Khởi sinh', 'Giới Nấm', 'Giới Thực vật', 'Giới Nguyên sinh'], 'Vi khuẩn (Khởi sinh) là tế bào nhân sơ.'),
    mc('5c', 't25', 'Hình thức dinh dưỡng của **giới Nấm** là:', ['Dị dưỡng', 'Tự dưỡng', 'Quang hợp', 'Vừa quang hợp vừa di chuyển'], 'Nấm không có diệp lục nên dị dưỡng.'),
    mc('5c', 't25', 'Giới nào gồm sinh vật **đa bào, tự dưỡng** (quang hợp)?', ['Giới Thực vật', 'Giới Động vật', 'Giới Nấm', 'Giới Khởi sinh'], 'Thực vật có diệp lục, quang hợp.'),
    tf('5c', 't25', 'Mỗi phát biểu về các giới sinh vật là đúng hay sai?', [['Giới Động vật gồm sinh vật đa bào, dị dưỡng.', true], ['Giới Nấm có tế bào nhân sơ.', false], ['Trùng roi thuộc giới Nguyên sinh.', true], ['Giới Thực vật có hình thức dinh dưỡng dị dưỡng.', false]], 'Nấm nhân thực; thực vật tự dưỡng.'),
    /* ---- Bài 5d: khoá lưỡng phân ---- */
    mt('5d', 't26', 'Hoàn thành khoá lưỡng phân cho 6 sinh vật: ghép mỗi bước với sinh vật được tách ra.', ['1a. Đơn bào, nhân sơ', '3a. Tự dưỡng, có mạch dẫn, có hoa', '3b. Tự dưỡng, không có mạch dẫn', '4a. Dị dưỡng, không di chuyển', '5a. Không xương sống, vỏ cứng, nhiều chân', '5b. Có xương sống, có lông mao'], ['Vi khuẩn lactic', 'Cây bàng', 'Cây rêu', 'Nấm hương', 'Con cua', 'Con mèo'], [0, 1, 2, 3, 4, 5], 'Mỗi bước chia đôi theo một cặp đặc điểm đối lập.'),
    od('5d', 't26', 'Sắp xếp thứ tự **các bước xây dựng khoá lưỡng phân**.', ['Quan sát, liệt kê đặc điểm của các sinh vật', 'Chọn một cặp đặc điểm đối lập, chia sinh vật thành 2 nhóm', 'Tiếp tục chia đôi mỗi nhóm cho đến khi tách riêng từng sinh vật', 'Vẽ sơ đồ khoá lưỡng phân'], 'Quan sát → chia đôi theo cặp đặc điểm đối lập → lặp lại → vẽ sơ đồ.'),
    mc('5d', 't26', 'Trong 6 sinh vật (vi khuẩn lactic, cua, mèo, cây bàng, nấm hương, cây rêu), dùng đặc điểm “đơn bào, nhân sơ” sẽ tách riêng được:', ['Vi khuẩn lactic', 'Nấm hương', 'Cây rêu', 'Con cua'], 'Chỉ vi khuẩn lactic là đơn bào, nhân sơ.'),
    mc('5d', 't26', 'Cặp đặc điểm nào tách được **cây bàng** với **cây rêu**?', ['Có mạch dẫn, có hoa / Không có mạch dẫn', 'Màu xanh / Màu vàng', 'Tự dưỡng / Dị dưỡng', 'Đa bào / Đơn bào'], 'Cả hai đều tự dưỡng, đa bào; rêu chưa có mạch dẫn.'),
    mc('5d', 't26', 'Để phân loại [[6]] sinh vật bằng khoá lưỡng phân, cần bao nhiêu bước chia đôi?', ['[[5]]', '[[6]]', '[[3]]', '[[2]]'], 'n sinh vật cần n − 1 bước.'),
    mc('5d', 't26', 'Cặp đặc điểm dùng trong khoá lưỡng phân phải:', ['Đối lập nhau (có / không có)', 'Giống nhau', 'Không liên quan đến nhau', 'Chỉ nói về màu sắc'], 'Ví dụ: có xương sống / không có xương sống.'),

    /* ---- Bài 6a: vi khuẩn ---- */
    mu('6a', 't27', 'Chọn các **hình dạng** của vi khuẩn', ['Hình cầu', 'Hình que', 'Hình xoắn', 'Hình phẩy'], ['Hình vuông', 'Hình ngôi sao'], 'Vi khuẩn có hình cầu, que, xoắn, phẩy.'),
    mt('6a', 't27', 'Ghép mỗi thành phần cấu tạo của vi khuẩn với chức năng của nó.', ['1. Thành tế bào', '2. Màng tế bào', '3. Chất tế bào', '4. Vùng nhân', '5. Roi'], ['Bảo vệ, giữ hình dạng tế bào', 'Kiểm soát trao đổi chất giữa tế bào và môi trường', 'Nơi diễn ra các hoạt động sống', 'Chứa vật chất di truyền, điều khiển hoạt động sống', 'Giúp vi khuẩn di chuyển'], [0, 1, 2, 3, 4], 'Vi khuẩn chưa có nhân hoàn chỉnh, chỉ có vùng nhân.'),
    mc('6a', 't27', 'Thành phần nào chứa **vật chất di truyền** của vi khuẩn?', ['Vùng nhân', 'Thành tế bào', 'Roi', 'Màng tế bào'], 'Vùng nhân chưa có màng bao bọc.'),
    mc('6a', 't27', 'Vì sao tế bào vi khuẩn được gọi là **tế bào nhân sơ**?', ['Vì chưa có nhân hoàn chỉnh (chưa có màng nhân)', 'Vì vi khuẩn rất nhỏ', 'Vì vi khuẩn có roi', 'Vì vi khuẩn có hình cầu'], 'Vật chất di truyền nằm ở vùng nhân, không có màng nhân.'),
    mc('6a', 't27', '**Roi** của vi khuẩn có chức năng:', ['Giúp vi khuẩn di chuyển', 'Chứa vật chất di truyền', 'Giữ hình dạng tế bào', 'Kiểm soát trao đổi chất'], 'Không phải vi khuẩn nào cũng có roi.'),
    /* ---- Bài 6b: phân đôi ---- */
    nm('6b', 't27', 'Một vi khuẩn cứ [[20]] phút phân đôi một lần. Hỏi sau [[1]] giờ, từ [[1]] vi khuẩn sẽ tạo ra bao nhiêu vi khuẩn?', [{ label: 'vi khuẩn', a: 8, tol: 0 }], '1 giờ = 60 phút = 3 lần phân đôi: 1 → 2 → 4 → 8.'),
    nm('6b', 't27', 'Một vi khuẩn cứ [[20]] phút phân đôi một lần. Trong [[1]] giờ, vi khuẩn phân đôi bao nhiêu lần?', [{ label: 'lần', a: 3, tol: 0 }], '60 : 20 = 3 lần.'),
    mc('6b', 't27', 'Sau mỗi lần phân đôi, số vi khuẩn:', ['Tăng gấp đôi', 'Tăng thêm 1', 'Giảm một nửa', 'Không đổi'], '1 → 2 → 4 → 8 → ...'),
    mc('6b', 't27', 'Từ [[1]] vi khuẩn, sau [[3]] lần phân đôi có bao nhiêu vi khuẩn?', ['[[8]]', '[[6]]', '[[3]]', '[[9]]'], '1 × 2 × 2 × 2 = 8.'),

    /* ---- Bài 7a: đơn vị, dụng cụ, các bước ---- */
    mc('7a', 't7', 'Đơn vị đo thời gian **cơ bản** của nước ta là:', ['Giây (s)', 'Phút', 'Giờ', 'Ngày'], 'Đơn vị cơ bản là giây, kí hiệu s.'),
    mu('7a', 't7', 'Chọn các **dụng cụ đo thời gian**', ['Đồng hồ treo tường', 'Đồng hồ đeo tay', 'Đồng hồ bấm giây'], ['Nhiệt kế', 'Thước dây', 'Cân đồng hồ'], 'Nhiệt kế đo nhiệt độ, thước đo độ dài, cân đo khối lượng.'),
    od('7a', 't7', 'Sắp xếp **5 bước đo thời gian** bằng đồng hồ cho đúng thứ tự.', ['Ước lượng khoảng thời gian cần đo', 'Chọn đồng hồ phù hợp', 'Hiệu chỉnh đồng hồ đúng cách (về số 0)', 'Thực hiện phép đo thời gian', 'Đọc và ghi kết quả đo'], 'Ước lượng → chọn đồng hồ → hiệu chỉnh → đo → đọc, ghi kết quả.'),
    mc('7a', 't7', 'Bước **đầu tiên** khi đo thời gian là:', ['Ước lượng khoảng thời gian cần đo', 'Đọc kết quả', 'Bấm nút bắt đầu', 'Ghi kết quả vào vở'], 'Phải ước lượng trước để chọn đồng hồ phù hợp.'),
    /* ---- Bài 7b: chọn đồng hồ ---- */
    mt('7b', 't7', 'Ghép mỗi trường hợp với dụng cụ đo thời gian phù hợp nhất.', ['1. Đo thời gian chạy [[100 m]] của một học sinh', '2. Đo thời gian một tiết học', '3. Đo thời gian luộc chín một quả trứng'], ['Đồng hồ bấm giây', 'Đồng hồ treo tường hoặc đồng hồ đeo tay', 'Đồng hồ hẹn giờ'], [0, 1, 2], 'Chạy 100 m rất ngắn, cần chính xác; tiết học 45 phút; luộc trứng khoảng 8–10 phút cần báo giờ.'),
    mc('7b', 't7', 'Vì sao đo thời gian chạy [[100 m]] nên dùng **đồng hồ bấm giây**?', ['Vì thời gian ngắn (khoảng 15 giây), cần đo chính xác đến phần trăm giây', 'Vì đồng hồ bấm giây to, dễ nhìn', 'Vì đồng hồ treo tường không chạy', 'Vì chạy 100 m mất nhiều giờ'], 'Thời gian ngắn cần độ chính xác cao.'),
    mc('7b', 't7', 'Vì sao đo thời gian một tiết học chỉ cần **đồng hồ treo tường**?', ['Vì thời gian dài (45 phút), chỉ cần chính xác đến phút', 'Vì đồng hồ treo tường đo được phần trăm giây', 'Vì tiết học rất ngắn', 'Vì không cần đo'], 'Chỉ cần biết giờ bắt đầu và kết thúc.'),
    /* ---- Bài 7c: buổi học ---- */
    nm('7c', 't7', 'Một buổi học bắt đầu lúc **7 giờ 15 phút**, gồm [[5]] tiết học, mỗi tiết [[45]] phút. Giữa hai tiết liên tiếp được nghỉ [[5]] phút, riêng giữa tiết 2 và tiết 3 được nghỉ [[20]] phút. Hỏi buổi học kết thúc lúc mấy giờ?', [{ label: 'giờ', a: 11, tol: 0 }, { label: 'phút', a: 35, tol: 0 }], 'Học: 5 × 45 = 225 phút. Nghỉ: 5 + 20 + 5 + 5 = 35 phút. Tổng 260 phút = 4 giờ 20 phút → 11 giờ 35 phút.'),
    nm('7c', 't7', 'Buổi học có [[5]] tiết, mỗi tiết [[45]] phút; giữa hai tiết liên tiếp nghỉ [[5]] phút, riêng giữa tiết 2 và tiết 3 nghỉ [[20]] phút. Tính **tổng thời gian học** và **tổng thời gian nghỉ**.', [{ label: 'phút học', a: 225, tol: 0 }, { label: 'phút nghỉ', a: 35, tol: 0 }], 'Học 5 × 45 = 225 phút; 5 tiết có 4 lần nghỉ: 5 + 20 + 5 + 5 = 35 phút.'),
    mc('7c', 't7', 'Một buổi học có [[5]] tiết thì có bao nhiêu lần nghỉ giữa các tiết?', ['[[4]]', '[[5]]', '[[6]]', '[[3]]'], '5 tiết có 4 khoảng nghỉ xen giữa.'),
    mc('7c', 't7', '[[260]] phút bằng:', ['[[4]] giờ [[20]] phút', '[[2]] giờ [[60]] phút', '[[4]] giờ [[2]] phút', '[[3]] giờ [[50]] phút'], '260 = 4 × 60 + 20.'),

    /* ---- Bài 8a ---- */
    mc('8a', 't8', '**Nhiệt độ** là gì?', ['Số đo độ “nóng”, “lạnh” của vật', 'Lượng chất có trong vật', 'Độ dài của vật', 'Thời gian vật nóng lên'], 'Nhiệt độ là số đo độ nóng, lạnh.'),
    mc('8a', 't8', 'Đơn vị đo nhiệt độ thường dùng ở nước ta là:', ['Độ C (°C)', 'Độ F (°F)', 'Mét (m)', 'Kilôgam (kg)'], 'Thang nhiệt độ Celsius, đơn vị °C.'),
    mc('8a', 't8', 'Dụng cụ dùng để đo nhiệt độ là:', ['Nhiệt kế', 'Đồng hồ', 'Cân', 'Thước dây'], 'Nhiệt kế đo nhiệt độ.'),
    mc('8a', 't8', 'Nhiệt kế thường dùng hoạt động dựa trên hiện tượng:', ['Sự nở vì nhiệt của chất lỏng', 'Sự bay hơi của chất lỏng', 'Sự đông đặc của chất lỏng', 'Sự nóng chảy của chất rắn'], 'Chất lỏng (thuỷ ngân, rượu) nở ra khi nóng, co lại khi lạnh.'),
    /* ---- Bài 8b ---- */
    mc('8b', 't8', 'Trong thang Celsius, nhiệt độ của **nước đá đang tan** là:', ['[[0 °C]]', '[[100 °C]]', '[[37 °C]]', '[[32 °C]]'], 'Nước đá đang tan: 0 °C.'),
    mc('8b', 't8', 'Trong thang Celsius, nhiệt độ của **nước đang sôi** là:', ['[[100 °C]]', '[[0 °C]]', '[[90 °C]]', '[[212 °C]]'], 'Nước đang sôi: 100 °C.'),
    tf('8b', 't8', 'Mỗi phát biểu sau là đúng hay sai?', [['Nước đá đang tan có nhiệt độ [[0 °C]].', true], ['Nước đang sôi có nhiệt độ [[100 °C]].', true], ['Nước đá đang tan có nhiệt độ [[100 °C]].', false], ['Trong thang Celsius, khoảng giữa nhiệt độ nước đá tan và nước sôi chia làm [[100]] phần.', true]], 'Mốc thang Celsius: 0 °C và 100 °C.'),
    /* ---- Bài 8c ---- */
    mt('8c', 't8', 'Ghép mỗi trường hợp cần đo với nhiệt kế phù hợp nhất.', ['1. Nhiệt độ cơ thể người', '2. Nhiệt độ không khí trong phòng học', '3. Nhiệt độ nước đang đun sôi trong phòng thí nghiệm'], ['Nhiệt kế đo từ [[35 °C]] đến [[42 °C]], ĐCNN [[0,1 °C]]', 'Nhiệt kế đo từ [[−20 °C]] đến [[50 °C]], ĐCNN [[1 °C]]', 'Nhiệt kế đo từ [[−10 °C]] đến [[110 °C]], ĐCNN [[1 °C]]'], [0, 1, 2], 'Chọn nhiệt kế có giới hạn đo chứa nhiệt độ cần đo.'),
    mc('8c', 't8', 'Để đo nhiệt độ **nước đang sôi**, chọn nhiệt kế nào?', ['Nhiệt kế đo từ [[−10 °C]] đến [[110 °C]]', 'Nhiệt kế đo từ [[35 °C]] đến [[42 °C]]', 'Nhiệt kế đo từ [[−20 °C]] đến [[50 °C]]', 'Nhiệt kế nào cũng được'], 'Nước sôi 100 °C, cần giới hạn đo lớn hơn 100 °C.'),
    mc('8c', 't8', 'Vì sao đo nhiệt độ cơ thể dùng nhiệt kế có ĐCNN [[0,1 °C]]?', ['Vì thân nhiệt chỉ thay đổi trong khoảng nhỏ, cần đo chính xác', 'Vì nhiệt kế này đo được nước sôi', 'Vì nhiệt kế này rẻ hơn', 'Vì cơ thể rất nóng'], 'Sốt 37,5 °C hay 38,5 °C khác nhau rất quan trọng.'),
    /* ---- Bài 8d ---- */
    od('8d', 't8', 'Sắp xếp các bước **đo nhiệt độ cơ thể** bằng nhiệt kế y tế.', ['Vẩy mạnh nhiệt kế cho chất lỏng tụt xuống dưới vạch [[35 °C]]', 'Dùng bông và cồn y tế lau sạch thân và bầu nhiệt kế', 'Đặt bầu nhiệt kế vào nách, kẹp cánh tay lại', 'Sau khoảng [[2–3]] phút, lấy nhiệt kế ra, nhìn ngang mức chất lỏng để đọc'], 'Vẩy → lau sạch → kẹp nách → chờ rồi đọc kết quả.'),
    mc('8d', 't8', 'Vì sao **không** dùng nhiệt kế y tế để đo nhiệt độ nước đang sôi?', ['Vì nhiệt kế y tế chỉ đo được đến khoảng [[42 °C]], nước sôi [[100 °C]] sẽ làm hỏng, vỡ nhiệt kế', 'Vì nhiệt kế y tế quá dài', 'Vì nhiệt kế y tế không có vạch chia', 'Vì nước sôi không có nhiệt độ'], 'Nhiệt độ cần đo vượt giới hạn đo của nhiệt kế.'),
    mc('8d', 't8', 'Khi đọc kết quả trên nhiệt kế, cần đặt mắt:', ['Nhìn ngang với mức chất lỏng trong ống', 'Nhìn từ trên xuống', 'Nhìn từ dưới lên', 'Nhìn chéo bất kì'], 'Đặt mắt ngang mức chất lỏng để đọc đúng.'),

    /* ---- Bài 9a ---- */
    mc('9a', 't40', '**Lực** là:', ['Tác dụng đẩy hoặc kéo của vật này lên vật khác', 'Độ nóng lạnh của vật', 'Khoảng thời gian vật chuyển động', 'Lượng chất chứa trong vật'], 'Lực là tác dụng đẩy hoặc kéo.'),
    mt('9a', 't40', 'Xếp mỗi hoạt động vào loại lực phù hợp.', ['1. Đẩy cửa bước vào lớp', '2. Kéo gàu nước từ giếng lên', '3. Đẩy xe hàng trong siêu thị', '4. Kéo ngăn bàn ra'], ['Lực đẩy', 'Lực kéo'], [0, 1, 0, 1], 'Đẩy ra xa → lực đẩy; kéo về phía mình → lực kéo.'),
    mu('9a', 't40', 'Chọn các ví dụ về **lực kéo**', ['Kéo co', 'Kéo gàu nước từ giếng lên', 'Nhổ cỏ'], ['Đẩy xe đạp lên dốc', 'Đá quả bóng', 'Đẩy cửa'], 'Kéo co, kéo gàu, nhổ cỏ đều là kéo.'),
    mu('9a', 't40', 'Chọn các ví dụ về **lực đẩy**', ['Đẩy xe đạp lên dốc', 'Đẩy cửa', 'Đẩy bàn sang bên'], ['Kéo rèm cửa', 'Kéo co', 'Nhổ cỏ'], 'Đẩy vật ra xa mình là lực đẩy.'),
    /* ---- Bài 9b ---- */
    mt('9b', 't40', 'Ghép mỗi tình huống với tác dụng của lực.', ['1. Đạp mạnh bàn đạp, xe đạp chạy nhanh hơn', '2. Thủ môn đẩy quả bóng bay chệch hướng', '3. Bóp quả bóng cao su, quả bóng bị méo'], ['Thay đổi tốc độ của vật', 'Thay đổi hướng chuyển động của vật', 'Làm vật bị biến dạng'], [0, 1, 2], 'Lực làm thay đổi tốc độ, hướng chuyển động, hoặc làm vật biến dạng.'),
    mu('9b', 't40', 'Chọn các **tác dụng của lực**', ['Làm thay đổi tốc độ của vật', 'Làm thay đổi hướng chuyển động của vật', 'Làm vật bị biến dạng'], ['Làm vật nóng chảy ngay lập tức', 'Làm vật biến mất'], 'Ba tác dụng của lực.'),
    mc('9b', 't40', 'Kéo dãn lò xo, lò xo dài ra. Lực đã làm lò xo:', ['Bị biến dạng', 'Đổi hướng chuyển động', 'Chuyển động nhanh hơn', 'Không thay đổi'], 'Lò xo thay đổi hình dạng → biến dạng.'),
    mc('9b', 't40', 'Hãm phanh, xe đạp chạy chậm dần. Lực đã làm xe:', ['Thay đổi tốc độ', 'Biến dạng', 'Đổi hướng', 'Tăng khối lượng'], 'Tốc độ giảm là thay đổi tốc độ.'),
    /* ---- Bài 9c ---- */
    mc('9c', 't40', '**Lực tiếp xúc** là lực xuất hiện khi:', ['Vật gây ra lực có tiếp xúc với vật chịu tác dụng của lực', 'Vật gây ra lực không chạm vào vật chịu lực', 'Hai vật ở rất xa nhau', 'Vật đứng yên'], 'Ví dụ: tay đẩy cửa, chân đá bóng.'),
    mc('9c', 't40', '**Lực không tiếp xúc** là lực xuất hiện khi:', ['Vật gây ra lực không tiếp xúc với vật chịu tác dụng của lực', 'Vật gây ra lực chạm vào vật chịu lực', 'Hai vật dính vào nhau', 'Vật bị biến dạng'], 'Ví dụ: Trái Đất hút quả táo, nam châm hút đinh sắt từ xa.'),
    mt('9c', 't40', 'Xếp mỗi lực vào loại phù hợp.', ['1. Tay đẩy cánh cửa', '2. Nam châm hút đinh sắt từ xa', '3. Chân đá quả bóng', '4. Trái Đất hút quả táo rơi xuống'], ['Lực tiếp xúc', 'Lực không tiếp xúc'], [0, 1, 0, 1], 'Có chạm vào → tiếp xúc; không chạm → không tiếp xúc.'),
    mu('9c', 't40', 'Chọn các **lực không tiếp xúc**', ['Lực hút của Trái Đất lên quả táo', 'Lực nam châm hút đinh sắt đặt gần', 'Lực hút của Trái Đất lên Mặt Trăng'], ['Lực tay kéo dây cao su', 'Lực vợt đánh quả cầu', 'Lực tay đẩy xe'], 'Lực hút Trái Đất, lực nam châm tác dụng mà không cần chạm.'),
    /* ---- Bài 9d ---- */
    mt('9d', 't40', 'Bạn đá vào quả bóng đang nằm yên, bóng bay lên cao rồi rơi xuống. Ghép mỗi lực với loại lực và tác dụng của nó.', ['1. Lực của chân tác dụng lên quả bóng', '2. Lực hút của Trái Đất tác dụng lên quả bóng'], ['Lực tiếp xúc: làm bóng từ đứng yên chuyển sang chuyển động', 'Lực không tiếp xúc: làm bóng bay chậm dần, đổi hướng rồi rơi xuống'], [0, 1], 'Chân chạm vào bóng → tiếp xúc; Trái Đất hút không chạm → không tiếp xúc.'),
    mc('9d', 't40', 'Trong tình huống đá bóng, lực làm quả bóng **rơi xuống đất** là:', ['Lực hút của Trái Đất (lực không tiếp xúc)', 'Lực của chân (lực tiếp xúc)', 'Lực của gió', 'Không có lực nào'], 'Trái Đất hút mọi vật về phía nó.'),
    mc('9d', 't40', 'Lực của chân đá vào quả bóng đang nằm yên là lực gì và có tác dụng gì?', ['Lực tiếp xúc, làm bóng đang đứng yên chuyển động', 'Lực không tiếp xúc, làm bóng rơi xuống', 'Lực tiếp xúc, làm bóng đứng yên', 'Lực không tiếp xúc, làm bóng biến dạng'], 'Chân chạm vào bóng nên là lực tiếp xúc.'),
    tf('9d', 't40', 'Trong tình huống đá bóng, mỗi phát biểu sau đúng hay sai?', [['Lực của chân lên bóng là lực tiếp xúc.', true], ['Lực hút của Trái Đất lên bóng là lực tiếp xúc.', false], ['Lực của chân làm bóng thay đổi tốc độ.', true], ['Lực hút của Trái Đất làm bóng đổi hướng rồi rơi xuống.', true]], 'Lực hút Trái Đất là lực không tiếp xúc.')
  ];

  /* ====================== NGOÀI ĐỀ CƯƠNG (bổ sung) ====================== */
  const X = [
    /* Đo thời gian */
    mu('t7', 't7', 'Chọn các đơn vị đo thời gian', ['Giây', 'Phút', 'Giờ', 'Ngày'], ['Mét', 'Kilôgam'], 'Giây là đơn vị cơ bản; phút, giờ, ngày cũng là đơn vị thời gian.'),
    mc('t7', 't7', '[[2]] phút [[30]] giây bằng bao nhiêu giây?', ['[[150]] s', '[[230]] s', '[[120]] s', '[[90]] s'], '2 × 60 + 30 = 150 s.'),
    mc('t7', 't7', 'Ngày xưa, khi chưa có đồng hồ, người ta có thể dựa vào đâu để ước lượng thời gian trong ngày?', ['Bóng nắng của Mặt Trời', 'Màu của nước', 'Tiếng gió', 'Độ dài của thước'], 'Đồng hồ mặt trời dựa vào bóng nắng.'),
    tf('t7', 't7', 'Mỗi phát biểu về đo thời gian là đúng hay sai?', [['Trước khi đo phải ước lượng khoảng thời gian cần đo.', true], ['Đồng hồ bấm giây phù hợp để đo thời gian một ngày.', false], ['Phải đưa đồng hồ bấm giây về số [[0]] trước khi đo.', true], ['[[1]] giờ = [[3600]] giây.', true]], 'Đồng hồ bấm giây dùng cho khoảng thời gian ngắn.'),
    od('t7', 't7', 'Sắp xếp các khoảng thời gian **từ ngắn đến dài**.', ['[[1]] giây', '[[1]] phút', '[[1]] giờ', '[[1]] ngày', '[[1]] tuần'], '1 phút = 60 s; 1 giờ = 60 phút; 1 ngày = 24 giờ; 1 tuần = 7 ngày.'),
    mt('t7', 't7', 'Ghép mỗi công việc với dụng cụ đo thời gian phù hợp.', ['1. Bấm giờ một bạn bơi [[50 m]]', '2. Đếm ngược [[3]] phút luộc mì', '3. Xem giờ vào lớp'], ['Đồng hồ bấm giây', 'Đồng hồ hẹn giờ', 'Đồng hồ treo tường'], [0, 1, 2], 'Chọn dụng cụ theo độ dài và độ chính xác cần thiết.'),
    { gen: 'schedule', g: 't7', t: 'num', topic: 't7' },
    /* Đo nhiệt độ */
    mu('t8', 't8', 'Chọn các chất lỏng thường dùng trong nhiệt kế', ['Thuỷ ngân', 'Rượu (pha màu)'], ['Nước muối', 'Dầu ăn', 'Sữa'], 'Nhiệt kế thường dùng thuỷ ngân hoặc rượu pha màu.'),
    mc('t8', 't8', 'Nhiệt kế điện tử đo nhiệt độ cơ thể có ưu điểm gì?', ['Đo nhanh, hiển thị số, an toàn vì không chứa thuỷ ngân', 'Đo được nước sôi', 'Không cần pin', 'Dùng để đo thời gian'], 'Nhiệt kế điện tử báo kết quả bằng số.'),
    mc('t8', 't8', 'Tay ta cảm nhận nóng lạnh **không chính xác** nên muốn biết nhiệt độ chính xác cần:', ['Dùng nhiệt kế', 'Dùng thêm tay kia', 'Ngửi', 'Nhìn màu vật'], 'Cảm giác của tay có thể sai, cần nhiệt kế.'),
    tf('t8', 't8', 'Mỗi phát biểu sau là đúng hay sai?', [['Nhiệt độ cơ thể người bình thường khoảng [[37 °C]].', true], ['Người có thân nhiệt [[39 °C]] là đang sốt.', true], ['Có thể dùng nhiệt kế y tế để đo nhiệt độ ngăn đá tủ lạnh.', false], ['Trước khi đo phải ước lượng nhiệt độ cần đo để chọn nhiệt kế.', true]], 'Nhiệt kế y tế chỉ đo 35 °C – 42 °C.'),
    mt('t8', 't8', 'Ghép mỗi vật với nhiệt độ gần đúng nhất.', ['1. Nước đá đang tan', '2. Cơ thể người khoẻ mạnh', '3. Nước đang sôi'], ['[[0 °C]]', '[[37 °C]]', '[[100 °C]]'], [0, 1, 2], 'Ba mốc nhiệt độ quan trọng.'),
    od('t8', 't8', 'Sắp xếp **các bước đo nhiệt độ** nói chung.', ['Ước lượng nhiệt độ của vật cần đo', 'Chọn nhiệt kế phù hợp', 'Thực hiện phép đo', 'Đọc và ghi kết quả'], 'Ước lượng → chọn nhiệt kế → đo → đọc, ghi kết quả.'),
    /* Vật liệu */
    mu('t12', 't12', 'Chọn các vật liệu **dẫn điện** tốt', ['Đồng', 'Nhôm', 'Sắt'], ['Nhựa', 'Gỗ khô', 'Cao su'], 'Kim loại dẫn điện tốt; nhựa, gỗ khô, cao su cách điện.'),
    mt('t12', 't12', 'Ghép mỗi vật liệu với tính chất nổi bật.', ['1. Kim loại', '2. Nhựa', '3. Thuỷ tinh', '4. Cao su'], ['Dẫn điện, dẫn nhiệt tốt', 'Nhẹ, cách điện, dễ tạo hình', 'Trong suốt, dễ vỡ', 'Đàn hồi tốt, không thấm nước'], [0, 1, 2, 3], 'Chọn vật liệu theo tính chất phù hợp với công dụng.'),
    mc('t12', 't12', 'Vì sao vỏ dây điện làm bằng nhựa?', ['Vì nhựa cách điện', 'Vì nhựa dẫn điện tốt', 'Vì nhựa dễ vỡ', 'Vì nhựa dẫn nhiệt tốt'], 'Nhựa cách điện, bảo vệ người dùng.'),
    mu('t12', 't12', 'Chọn các cách **sử dụng vật liệu tiết kiệm, an toàn**', ['Tái sử dụng chai lọ, túi', 'Phân loại rác để tái chế', 'Dùng vật liệu đúng công dụng'], ['Vứt đồ nhựa xuống sông', 'Dùng túi nilon một lần rồi bỏ'], 'Tái sử dụng, tái chế giúp bảo vệ môi trường.'),
    tf('t12', 't12', 'Mỗi phát biểu về vật liệu đúng hay sai?', [['Gỗ dễ bị mối mọt nếu không được bảo quản.', true], ['Kim loại như sắt dễ bị gỉ khi để nơi ẩm.', true], ['Gốm dẫn điện tốt.', false], ['Thuỷ tinh trong suốt nên dùng làm cửa kính.', true]], 'Gốm cách điện, cách nhiệt.'),
    /* Nguyên liệu */
    mt('t13', 't13', 'Ghép mỗi nguyên liệu với sản phẩm được sản xuất từ nó.', ['1. Quặng bô-xít', '2. Quặng sắt', '3. Đá vôi', '4. Cát', '5. Mía'], ['Nhôm', 'Gang, thép', 'Xi măng, vôi sống', 'Thuỷ tinh', 'Đường'], [0, 1, 2, 3, 4], 'Nguyên liệu → qua chế biến → sản phẩm.'),
    mu('t13', 't13', 'Chọn các cách **sử dụng nguyên liệu an toàn, hiệu quả, bền vững**', ['Khai thác hợp lí, tiết kiệm', 'Tái chế phế liệu', 'Bảo đảm an toàn khi khai thác'], ['Khai thác bừa bãi', 'Đổ chất thải ra sông'], 'Nguyên liệu tự nhiên có hạn, cần khai thác hợp lí.'),
    mc('t13', 't13', 'Nguyên liệu nào được dùng để sản xuất **nhôm**?', ['Quặng bô-xít', 'Quặng sắt', 'Đá vôi', 'Cát'], 'Bô-xít → nhôm.'),
    tf('t13', 't13', 'Mỗi phát biểu sau đúng hay sai?', [['Đá vôi có thể dùng để sản xuất vôi sống.', true], ['Quặng là nguyên liệu để sản xuất kim loại.', true], ['Nguyên liệu tự nhiên là vô tận.', false], ['Khai thác quặng bừa bãi gây ô nhiễm môi trường.', true]], 'Cần khai thác hợp lí, bảo vệ môi trường.'),
    fl('t13', 't13', 'Chọn từ thích hợp điền vào chỗ trống (một từ có thể dùng nhiều lần):', ['vật liệu', 'nguyên liệu', 'nhiên liệu', 'lương thực'], 'a. Mía là {0} để sản xuất đường.\nb. Gạch dùng để xây nhà là {1}.\nc. Xăng dùng để chạy xe máy là {2}.\nd. Quặng bô-xít là {3} để sản xuất nhôm. Nhôm là {4} để làm nồi, xoong.\ne. Gạo, ngô, khoai, sắn là {5}. Than củi để nướng thịt là {6}.', ['nguyên liệu', 'vật liệu', 'nhiên liệu', 'nguyên liệu', 'vật liệu', 'lương thực', 'nhiên liệu'], 'Làm ra vật → vật liệu; sản xuất chất khác → nguyên liệu; đốt lấy nhiệt → nhiên liệu.'),
    /* Nhiên liệu */
    mt('t14', 't14', 'Xếp mỗi nhiên liệu theo trạng thái.', ['1. Than củi', '2. Xăng', '3. Khí biogas', '4. Cồn', '5. Than đá'], ['Thể rắn', 'Thể lỏng', 'Thể khí'], [0, 1, 2, 1, 0], 'Than rắn; xăng, cồn lỏng; biogas khí.'),
    mu('t14', 't14', 'Chọn các nguồn năng lượng **tái tạo, thân thiện môi trường** có thể thay thế dần nhiên liệu hoá thạch', ['Năng lượng mặt trời', 'Năng lượng gió', 'Khí biogas'], ['Than đá', 'Dầu mỏ'], 'Than đá, dầu mỏ là nhiên liệu hoá thạch, có hạn.'),
    mc('t14', 't14', 'Đốt than trong phòng kín rất nguy hiểm vì sinh ra:', ['Khí carbon monoxide độc', 'Khí oxygen', 'Hơi nước sạch', 'Khí làm mát'], 'Khí carbon monoxide (CO) gây ngộ độc, có thể tử vong.'),
    mc('t14', 't14', 'Nhiên liệu nào cháy **sạch hơn**, ít khói bụi hơn khi đun nấu?', ['Khí gas', 'Than tổ ong', 'Củi ướt', 'Rơm rạ'], 'Nhiên liệu khí cháy hoàn toàn hơn, ít khói.'),
    od('t14', 't14', 'Sắp xếp các nhiên liệu theo **thời gian hình thành**, từ nhanh nhất đến lâu nhất.', ['Rơm rạ (vài tháng)', 'Củi (vài năm)', 'Than đá (hàng triệu năm)'], 'Nhiên liệu hoá thạch cần hàng triệu năm mới hình thành.'),
    /* Lương thực, thực phẩm */
    mu('t15', 't15', 'Chọn các loại **lương thực**', ['Gạo', 'Ngô', 'Khoai', 'Sắn'], ['Thịt', 'Cá', 'Rau'], 'Lương thực là thức ăn chứa nhiều tinh bột: gạo, ngô, khoai, sắn, lúa mì.'),
    mc('t15', 't15', 'Vai trò chính của **protein** đối với cơ thể là:', ['Cấu tạo, xây dựng cơ thể', 'Chỉ để tạo mùi vị', 'Giúp cơ thể lạnh đi', 'Không có vai trò gì'], 'Protein giúp cơ thể lớn lên, xây dựng tế bào.'),
    mc('t15', 't15', 'Thiếu **vitamin A** có thể gây bệnh gì?', ['Khô mắt, quáng gà', 'Gãy xương', 'Bướu cổ', 'Sâu răng'], 'Vitamin A có nhiều trong cà rốt, gấc.'),
    mc('t15', 't15', 'Thiếu **iod** có thể gây bệnh:', ['Bướu cổ', 'Quáng gà', 'Còi xương', 'Cận thị'], 'Nên dùng muối iod.'),
    tf('t15', 't15', 'Mỗi phát biểu sau đúng hay sai?', [['Cần ăn đa dạng thực phẩm để đủ chất.', true], ['Ăn nhiều đồ ngọt, đồ béo mỗi ngày tốt cho sức khoẻ.', false], ['Nên rửa tay sạch trước khi ăn.', true], ['Lipid là nguồn dự trữ năng lượng của cơ thể.', true]], 'Ăn cân đối, đủ chất, vệ sinh an toàn thực phẩm.'),
    { gen: 'nutrition', g: 't15', t: 'num', topic: 't15' },
    /* Cơ thể sinh vật */
    mt('t22', 't22', 'Xếp mỗi vật vào nhóm phù hợp.', ['1. Con kiến', '2. Ô tô', '3. Cây lúa', '4. Ngọn nến', '5. Nấm rơm'], ['Vật sống', 'Vật không sống'], [0, 1, 0, 1, 0], 'Vật sống: trao đổi chất, lớn lên, sinh sản.'),
    mu('t22', 't22', 'Chọn các sinh vật **đa bào**', ['Cây lúa', 'Con chó', 'Nấm rơm'], ['Trùng biến hình', 'Tảo lục đơn bào', 'Vi khuẩn lactic'], 'Đa bào gồm nhiều tế bào.'),
    mc('t22', 't22', 'Cơ thể sinh vật được cấu tạo từ:', ['Tế bào', 'Đất đá', 'Kim loại', 'Nước'], 'Tế bào là đơn vị cấu tạo của cơ thể sống.'),
    tf('t22', 't22', 'Mỗi phát biểu sau đúng hay sai?', [['Trùng roi là sinh vật đơn bào.', true], ['Cây xanh không phải vật sống vì không di chuyển.', false], ['Vật sống có khả năng sinh sản.', true], ['Ngọn lửa lớn lên nên là vật sống.', false]], 'Cây xanh vẫn là vật sống: trao đổi chất, lớn lên, sinh sản.'),
    /* Tổ chức cơ thể đa bào */
    mt('t23', 't23', 'Ghép mỗi hệ cơ quan ở người với chức năng.', ['1. Hệ tiêu hoá', '2. Hệ hô hấp', '3. Hệ tuần hoàn', '4. Hệ bài tiết'], ['Biến đổi thức ăn, hấp thụ chất dinh dưỡng', 'Trao đổi khí: lấy oxygen, thải carbon dioxide', 'Vận chuyển các chất đi khắp cơ thể', 'Lọc và thải chất thải ra ngoài'], [0, 1, 2, 3], 'Các hệ cơ quan phối hợp với nhau.'),
    mt('t23', 't23', 'Ghép mỗi cơ quan với hệ cơ quan chứa nó.', ['1. Dạ dày', '2. Phổi', '3. Tim', '4. Thận'], ['Hệ tiêu hoá', 'Hệ hô hấp', 'Hệ tuần hoàn', 'Hệ bài tiết'], [0, 1, 2, 3], 'Mỗi cơ quan thuộc một hệ.'),
    mt('t23', 't23', 'Ở thực vật, ghép mỗi cơ quan với hệ cơ quan.', ['1. Rễ', '2. Lá', '3. Hoa', '4. Quả'], ['Hệ rễ', 'Hệ chồi'], [0, 1, 1, 1], 'Thực vật có hai hệ: hệ rễ và hệ chồi (thân, lá, hoa, quả).'),
    od('t23', 't23', 'Sắp xếp các cấp độ tổ chức của **cây cà chua** từ thấp đến cao.', ['Tế bào biểu bì lá', 'Mô biểu bì', 'Lá', 'Hệ chồi', 'Cây cà chua'], 'Tế bào → mô → cơ quan → hệ cơ quan → cơ thể.'),
    mc('t23', 't23', 'Thực vật có những hệ cơ quan nào?', ['Hệ rễ và hệ chồi', 'Hệ tiêu hoá và hệ hô hấp', 'Hệ thần kinh và hệ vận động', 'Chỉ có hệ rễ'], 'Hệ chồi gồm thân, lá, hoa, quả.'),
    /* Phân loại */
    mc('t25', 't25', 'Vì sao cần **phân loại** thế giới sống?', ['Để dễ nhận biết, gọi đúng tên và tìm hiểu sinh vật', 'Để sinh vật lớn nhanh hơn', 'Để sinh vật đổi màu', 'Không cần thiết'], 'Phân loại giúp sắp xếp sinh vật thành các nhóm.'),
    mc('t25', 't25', 'Thế giới sống được chia thành mấy giới?', ['[[5]] giới', '[[3]] giới', '[[7]] giới', '[[2]] giới'], 'Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật.'),
    mt('t25', 't25', 'Xếp mỗi sinh vật vào giới phù hợp.', ['1. Nấm mốc', '2. Cây dương xỉ', '3. Con bướm', '4. Trùng biến hình', '5. Vi khuẩn lao'], ['Giới Nấm', 'Giới Thực vật', 'Giới Động vật', 'Giới Nguyên sinh', 'Giới Khởi sinh'], [0, 1, 2, 3, 4], 'Nhớ đặc điểm từng giới.'),
    tf('t25', 't25', 'Mỗi phát biểu sau đúng hay sai?', [['Các sinh vật cùng loài giống nhau nhiều nhất.', true], ['Bậc phân loại càng lớn thì sinh vật trong đó càng giống nhau.', false], ['Một chi gồm nhiều loài gần giống nhau.', true], ['Tên địa phương của sinh vật ở mọi nơi đều giống nhau.', false]], 'Bậc càng nhỏ, sinh vật càng giống nhau; tên địa phương khác nhau nên cần tên khoa học.'),
    /* Khoá lưỡng phân */
    mt('t26', 't26', 'Dùng khoá lưỡng phân cho 4 con vật: ghép mỗi bước với con vật được tách ra.', ['1a. Có cánh, biết bay', '2a. Sống dưới nước, có vây', '3a. Có mai cứng', '3b. Không có mai, có lông mao'], ['Chim bồ câu', 'Cá chép', 'Con rùa', 'Con thỏ'], [0, 1, 2, 3], 'Mỗi bước chia đôi theo cặp đặc điểm đối lập.'),
    mc('t26', 't26', 'Cặp đặc điểm nào **không** dùng được trong khoá lưỡng phân?', ['To / Màu đỏ', 'Có cánh / Không có cánh', 'Có xương sống / Không có xương sống', 'Có hoa / Không có hoa'], 'Hai đặc điểm phải đối lập (cùng một tiêu chí).'),
    mc('t26', 't26', 'Để phân loại [[4]] sinh vật bằng khoá lưỡng phân, cần bao nhiêu bước?', ['[[3]]', '[[4]]', '[[2]]', '[[5]]'], 'n − 1 = 3.'),
    od('t26', 't26', 'Sắp xếp các bước xây dựng khoá lưỡng phân.', ['Liệt kê đặc điểm hình thái của từng sinh vật', 'Chọn cặp đặc điểm đối lập, chia thành 2 nhóm', 'Lặp lại với từng nhóm đến khi tách riêng từng sinh vật', 'Vẽ sơ đồ khoá lưỡng phân'], 'Quan sát → chia đôi → lặp lại → vẽ sơ đồ.'),
    /* Vi khuẩn */
    mu('t27', 't27', 'Chọn các **vai trò có lợi** của vi khuẩn', ['Làm sữa chua, muối dưa', 'Phân giải xác sinh vật thành chất khoáng', 'Cố định đạm, làm đất màu mỡ'], ['Gây bệnh tả, lao', 'Làm hỏng thức ăn'], 'Vi khuẩn có cả lợi và hại.'),
    mu('t27', 't27', 'Chọn các **bệnh do vi khuẩn** gây ra', ['Bệnh tả', 'Bệnh lao', 'Bệnh uốn ván'], ['Bệnh cúm', 'Bệnh thuỷ đậu'], 'Cúm, thuỷ đậu do virus gây ra.'),
    mu('t27', 't27', 'Chọn các biện pháp **phòng bệnh do vi khuẩn**', ['Rửa tay bằng xà phòng', 'Ăn chín, uống sôi', 'Tiêm vaccine đầy đủ'], ['Ăn thức ăn ôi thiu', 'Uống nước lã'], 'Giữ vệ sinh cá nhân, ăn uống, môi trường.'),
    mc('t27', 't27', 'Vì sao thức ăn để lâu ngoài không khí bị ôi thiu?', ['Vì vi khuẩn phát triển, phân huỷ thức ăn', 'Vì thức ăn bay hơi', 'Vì thức ăn bị lạnh', 'Vì ánh sáng làm đổi màu'], 'Cần bảo quản lạnh hoặc đậy kín.'),
    tf('t27', 't27', 'Mỗi phát biểu sau đúng hay sai?', [['Vi khuẩn có kích thước rất nhỏ, phải dùng kính hiển vi mới quan sát được.', true], ['Vi khuẩn sống ở khắp nơi: đất, nước, không khí, cơ thể sinh vật.', true], ['Thuốc kháng sinh nên tự mua dùng khi bị ốm.', false], ['Vi khuẩn sinh sản bằng cách phân đôi.', true]], 'Chỉ dùng kháng sinh theo chỉ định của bác sĩ.'),
    { gen: 'bacteria', g: 't27', t: 'num', topic: 't27' },
    /* Lực */
    mt('t40', 't40', 'Ghép mỗi tình huống với tác dụng của lực.', ['1. Gió thổi làm cánh buồm căng phồng', '2. Quả bóng lăn chậm dần rồi dừng', '3. Đập vợt, quả cầu bay ngược lại'], ['Làm vật biến dạng', 'Thay đổi tốc độ', 'Thay đổi hướng chuyển động'], [0, 1, 2], 'Lực có thể gây ra nhiều tác dụng cùng lúc.'),
    mt('t40', 't40', 'Xếp mỗi lực vào loại phù hợp.', ['1. Gió thổi vào cánh diều', '2. Trái Đất hút giọt mưa', '3. Tay nặn đất sét', '4. Nam châm hút kẹp giấy từ xa'], ['Lực tiếp xúc', 'Lực không tiếp xúc'], [0, 1, 0, 1], 'Gió chạm vào diều nên là lực tiếp xúc.'),
    mc('t40', 't40', 'Khi nặn đất sét thành con vật, lực của tay đã:', ['Làm đất sét biến dạng', 'Làm đất sét bay lên', 'Làm đất sét nóng chảy', 'Không tác dụng gì'], 'Đất sét thay đổi hình dạng.'),
    mc('t40', 't40', 'Một quả bóng đang lăn trên sân cỏ chậm dần rồi dừng lại là do:', ['Có lực cản của mặt sân tác dụng lên bóng', 'Không có lực nào', 'Bóng tự muốn dừng', 'Lực nam châm'], 'Lực cản làm thay đổi tốc độ của bóng.'),
    od('t40', 't40', 'Sắp xếp diễn biến khi thủ môn bắt bóng: chọn thứ tự đúng.', ['Bóng bay tới phía thủ môn', 'Tay thủ môn tiếp xúc với bóng', 'Bóng chậm dần rồi dừng lại trong tay', 'Bóng đứng yên'], 'Lực của tay làm bóng thay đổi tốc độ đến khi dừng.'),
    tf('t40', 't40', 'Mỗi phát biểu sau đúng hay sai?', [['Một lực có thể vừa làm vật biến dạng vừa làm vật đổi hướng.', true], ['Lực nam châm là lực tiếp xúc.', false], ['Khi ta ngồi lên đệm, đệm bị lún là do lực làm biến dạng.', true], ['Vật đứng yên thì chắc chắn không có lực nào tác dụng.', false]], 'Vật đứng yên vẫn có thể chịu nhiều lực cân bằng nhau.')
  ];
  /* Câu ngoài đề cương có sẵn từ phiên bản trước (các câu không phải câu đầu của mỗi ô) */
  const OLD = [];
  E.parts.forEach(p => p.slots.forEach(sl => sl.items.slice(1).forEach(it => OLD.push(it.gen ? it : Object.assign({ g: it.topic }, it)))));
  OLD.forEach(it => { if (it.gen) { it.g = it.g || { schedule: 't7', nutrition: 't15', bacteria: 't27' }[it.gen]; it.t = 'num'; it.topic = it.g; } });

  /* Cấu trúc đề: Phần I trắc nghiệm (mc, multi, tf), Phần II tự luận (fill, match, order, num) */
  const TN = ['mc', 'multi', 'tf'];
  const BP_DC = [
    { name: 'Phần I. Trắc nghiệm', slots: [['1'], ['2a'], ['2b', '2c'], ['3a'], ['3b', '3c'], ['4a', '4b'], ['4c', '4d'], ['5a', '5b'], ['5c'], ['5d'], ['6a', '6b'], ['7a', '7b', '7c'], ['8a', '8b'], ['8c', '8d'], ['9a', '9b'], ['9c', '9d']].map(g => ({ pts: 1 / 3, g, t: TN })) },
    { name: 'Phần II. Tự luận', slots: [
      { pts: 1, g: ['1'], t: ['fill'] },
      { pts: .5, g: ['7c'], t: ['num'] },
      { pts: .5, g: ['7b', '8c', '2a'], t: ['match'] },
      { pts: .5, g: ['7a', '8d', '4c', '5a', '2c', '5d'], t: ['order'] },
      { pts: .67, g: ['3c'], t: ['num'] },
      { pts: .5, g: ['6a', '6b'], t: ['num', 'match'] },
      { pts: .5, g: ['9a', '9b', '9c', '9d'], t: ['match'] },
      { pts: .5, g: ['3a', '3b', '4b', '4d', '5b', '5c', '5d', '1'], t: ['match'] }] }
  ];
  const BP_X = [
    { name: 'Phần I. Trắc nghiệm', slots: [['t7'], ['t8'], ['t8'], ['t12'], ['t13'], ['t14'], ['t15'], ['t15'], ['t22'], ['t23'], ['t25'], ['t26'], ['t27'], ['t40'], ['t40'], ['t7', 't8', 't12', 't13', 't14', 't15', 't22', 't23', 't25', 't26', 't27', 't40']].map((g, k) => ({ pts: 1 / 3, g, t: k === 15 ? ['tf'] : ['mc', 'multi'] })) },
    { name: 'Phần II. Tự luận', slots: [
      { pts: 1, g: ['t12', 't13'], t: ['fill'] },
      { pts: .5, g: ['t7'], t: ['num'] },
      { pts: .5, g: ['t8', 't7', 't12'], t: ['match'] },
      { pts: .5, g: ['t7', 't8', 't14', 't23', 't25', 't26'], t: ['order'] },
      { pts: .67, g: ['t15'], t: ['num'] },
      { pts: .5, g: ['t27'], t: ['num'] },
      { pts: .5, g: ['t40'], t: ['match'] },
      { pts: .5, g: ['t13', 't14', 't22', 't23', 't25', 't26'], t: ['match'] }] }
  ];

  /* Nhóm để luyện tập ở mục 1 (theo bài đề cương) và mục 3 (theo bài học) */
  const SETS = {
    dc: { title: 'Câu hỏi ôn tập theo đề cương', groups: window.DC_HK1.bai.map(b => ({ key: String(b.n), name: 'Bài ' + b.n + '. ' + b.title, icon: b.icon, test: g => parseInt(g, 10) === b.n, b: b.n })) },
    x: { title: 'Ôn luyện ngoài đề cương', groups: ['t7', 't8', 't12', 't13', 't14', 't15', 't22', 't23', 't25', 't26', 't27', 't40'].map(t => ({ key: t, name: 'Bài ' + window.LESSONS[E.TOPICS[t].lesson].num + '. ' + E.TOPICS[t].name, icon: ((window.CATALOG || []).flatMap(c => c.lessons).find(l => l.id === E.TOPICS[t].lesson) || { icon: '📘' }).icon, test: g => g === t, b: E.TOPICS[t].dcb })) }
  };

  Object.assign(E, { DC, X: X.concat(OLD), BP_DC, BP_X, SETS });
})();
