# Học Khoa học tự nhiên 6 cùng Bông

Ứng dụng học Khoa học tự nhiên lớp 6 (theo SGK *Kết nối tri thức với cuộc sống*) cho iPad và máy tính. Nhân vật dẫn dắt là **Bông**. Ứng dụng chạy hoàn toàn trên trình duyệt, không cần tài khoản, không gửi dữ liệu đi đâu, và học được cả khi không có mạng (sau lần mở đầu tiên).

## Đang có

12 bài, mỗi bài khoảng 20–22 phút, đều có 5 chặng: 📖 Bông kể chuyện → 🔬 Khám phá → 🎨 Vẽ cùng Bông → 🎮 Trò chơi → 🧠 Thẻ ghi nhớ (ôn ngắt quãng 1, 3, 7, 14, 30 ngày).

| Chương | Bài | Hoạt động nổi bật |
|---|---|---|
| I | 7. Đo thời gian | Đồng hồ bấm giây thật, thử thách đếm thầm 5 và 10 giây |
| I | 8. Đo nhiệt độ | Nhiệt kế ảo (chất lỏng nở vì nhiệt, tập đọc nhiệt kế), thứ tự đo thân nhiệt |
| III | 12. Một số vật liệu | Thí nghiệm ảo dẫn điện, dẫn nhiệt; phân loại rác 3R |
| III | 13. Một số nguyên liệu | Thí nghiệm đá vôi, từ quặng sắt đến thép |
| III | 14. Một số nhiên liệu | Quan sát tính chất nhiên liệu, tái tạo hay không tái tạo |
| III | 15. Một số lương thực, thực phẩm | 5 nhóm chất dinh dưỡng, đĩa ăn đủ chất, bảo quản thực phẩm |
| VI | 22. Cơ thể sinh vật | 6 quá trình sống, vật sống và không sống, đơn bào và đa bào |
| VI | 23. Tổ chức cơ thể đa bào | Bậc thang tế bào → mô → cơ quan → hệ cơ quan → cơ thể |
| VII | 25. Hệ thống phân loại sinh vật | 7 đơn vị phân loại, 5 giới, vị trí của loài sư tử |
| VII | 26. Khoá lưỡng phân | Khoá lưỡng phân tương tác cho 6 con vật (Hình 26.2) |
| VII | 27. Vi khuẩn | Cấu tạo vi khuẩn, có lợi hay có hại, cách lây bệnh |
| VIII | 40. Lực là gì? | Phòng thí nghiệm lực: đẩy kéo xe, lò xo, nam châm |

Lưu ý: trong SGK, Bài 22 và 23 thuộc Chương VI (Từ tế bào đến cơ thể).

- Màn hình nhập tên, nhiều bạn trên một máy, mỗi máy lưu tiến độ riêng.
- Bản đồ hành trình (12 bài đã chọn, bài chưa làm hiện “Sắp mở”), sao, huy hiệu, chuỗi ngày học, ôn thẻ hằng ngày.
- **Trang dành cho bố mẹ** (vào bằng một phép tính): sao, chuỗi ngày, thời gian học, chặng đã xong, điểm đố vui, chỗ con hay sai và đã chọn gì, thẻ hay quên, lịch 14 ngày, tranh con vẽ, sao lưu/nhập tiến độ.
- Giọng đọc là **giọng tiếng Việt có sẵn trong máy** (không dùng dịch vụ ngoài).

## Mở thử trên máy tính

Cần một máy chủ tĩnh nhỏ (mở thẳng tệp cũng chạy, nhưng chế độ không cần mạng chỉ hoạt động qua http):

```bash
cd khtn6-bong
python3 -m http.server 8000
```

Rồi mở `http://localhost:8000` bằng Chrome hoặc Safari.

## Đưa lên GitHub Pages để dùng trên iPad

1. Tạo kho mới trên GitHub, ví dụ `khtn6-bong`.
2. Đẩy mã lên:
   ```bash
   cd khtn6-bong
   git remote add origin https://github.com/<tên-của-bạn>/khtn6-bong.git
   git push -u origin main
   ```
3. Vào **Settings → Pages**, chọn *Deploy from a branch*, nhánh `main`, thư mục `/ (root)`, bấm **Save**.
4. Sau 1–2 phút, ứng dụng có ở `https://<tên-của-bạn>.github.io/khtn6-bong/`.

### Cài lên màn hình chính iPad

Mở địa chỉ trên bằng **Safari** → nút Chia sẻ → **Thêm vào MH chính**. Ứng dụng sẽ mở toàn màn hình như ứng dụng thật và học được khi không có mạng.

### Giọng đọc tiếng Việt trên iPad

Nếu Bông không đọc: **Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt**, tải giọng **Linh** (nên chọn bản Nâng cao). Trong ứng dụng, bấm ⚙️ → *Nghe thử*. Lần đầu bạn cần chạm vào màn hình một lần thì Safari mới cho phát tiếng.

## Thêm bài mới

1. Sao chép `lessons/bai12.js` thành `lessons/baiXX.js`, đổi `id`, `num`, `title` và nội dung. Các hoạt động có sẵn để dùng lại: `story`, `pickMaterial`, `circuitLab`, `heatLab`, `flipCards`, `quiz`, `draw`, `memory`, `sortBins`, `flashcards`, `order`, `dichoKey`, `stopwatch`, `thermo`, `labSteps`, `forceLab`. Mẫu vẽ mới khai báo bằng `shapes` (khung, hình tròn, mũi tên, chữ, đường SVG).
2. Thêm `<script src="lessons/baiXX.js"></script>` vào `index.html`.
3. Trong `lessons/catalog.js`, đổi `ready: true` cho bài đó.
4. Thêm tệp mới vào danh sách `FILES` trong `sw.js` và tăng `VERSION` (ví dụ `khtn6-v3`) để iPad nhận bản mới.

Cách viết nội dung: `[[90 °C]]` tô nổi bật con số, `**từ khoá**` tô màu từ quan trọng, `{name}` là tên của bé.

## Cấu trúc

```
index.html            trang chính
css/style.css         giao diện
js/app.js             lưu trữ, giọng đọc, bản đồ, huy hiệu, trang bố mẹ
js/activities.js      trình chạy bài và các loại hoạt động
lessons/catalog.js    danh mục bài trên bản đồ
lessons/baiXX.js      nội dung từng bài
img/bong.png          hình Bông (giữ nguyên, chỉ cắt từ ảnh gốc)
manifest.webmanifest, sw.js   cài lên màn hình chính, học không cần mạng
```

## Lưu ý

- Tiến độ lưu trong trình duyệt của từng máy. Nếu xoá dữ liệu Safari thì tiến độ mất, nên thỉnh thoảng vào trang bố mẹ → **Tải tệp sao lưu**.
- Trong SGK, Bài 22 và 23 thuộc **Chương VI – Từ tế bào đến cơ thể** (không phải Chương VII); bản đồ đã xếp theo đúng sách.
