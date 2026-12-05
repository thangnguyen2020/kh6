/* Danh mục bài học trên bản đồ hành trình.
   Muốn mở thêm bài: tạo tệp lessons/baiXX.js (theo mẫu bai12.js),
   thêm <script> vào index.html, rồi đổi "ready: true" ở đây. */
window.CATALOG = [
  { chapter: 'Chương I', chapterName: 'Mở đầu về Khoa học tự nhiên', lessons: [
    { id: 'bai01', num: 1, title: 'Giới thiệu về Khoa học tự nhiên', icon: '🔭', ready: true },
    { id: 'bai02', num: 2, title: 'An toàn trong phòng thực hành', icon: '🥽', ready: true },
    { id: 'bai03', num: 3, title: 'Sử dụng kính lúp', icon: '🔍', ready: true },
    { id: 'bai04', num: 4, title: 'Sử dụng kính hiển vi quang học', icon: '🔬', ready: true },
    { id: 'bai05', num: 5, title: 'Đo chiều dài', icon: '📏', ready: true },
    { id: 'bai06', num: 6, title: 'Đo khối lượng', icon: '⚖️', ready: true },
    { id: 'bai07', num: 7, title: 'Đo thời gian', icon: '⏱️', ready: true },
    { id: 'bai08', num: 8, title: 'Đo nhiệt độ', icon: '🌡️', ready: true }
  ]},
  { chapter: 'Chương II', chapterName: 'Chất quanh ta', lessons: [
    { id: 'bai09', num: 9, title: 'Sự đa dạng của chất', icon: '🧂', ready: true },
    { id: 'bai10', num: 10, title: 'Các thể của chất và sự chuyển thể', icon: '💧', ready: true },
    { id: 'bai11', num: 11, title: 'Oxygen. Không khí', icon: '🌬️', ready: true }
  ]},
  { chapter: 'Chương III', chapterName: 'Một số vật liệu, nguyên liệu, nhiên liệu, lương thực – thực phẩm thông dụng', lessons: [
    { id: 'bai12', num: 12, title: 'Một số vật liệu', icon: '🧱', ready: true },
    { id: 'bai13', num: 13, title: 'Một số nguyên liệu', icon: '⛰️', ready: true },
    { id: 'bai14', num: 14, title: 'Một số nhiên liệu', icon: '🔥', ready: true },
    { id: 'bai15', num: 15, title: 'Một số lương thực, thực phẩm', icon: '🍚', ready: true }
  ]},
  { chapter: 'Chương IV', chapterName: 'Hỗn hợp. Tách chất ra khỏi hỗn hợp', lessons: [
    { id: 'bai16', num: 16, title: 'Hỗn hợp các chất', icon: '🥤', ready: true },
    { id: 'bai17', num: 17, title: 'Tách chất khỏi hỗn hợp', icon: '🧻', ready: true }
  ]},
  { chapter: 'Chương V', chapterName: 'Tế bào', lessons: [
    { id: 'bai18', num: 18, title: 'Tế bào – Đơn vị cơ bản của sự sống', icon: '🔬', ready: true },
    { id: 'bai19', num: 19, title: 'Cấu tạo và chức năng các thành phần của tế bào', icon: '🧫', ready: true },
    { id: 'bai20', num: 20, title: 'Sự lớn lên và sinh sản của tế bào', icon: '➗', ready: true },
    { id: 'bai21', num: 21, title: 'Thực hành: Quan sát và phân biệt một số loại tế bào', icon: '🧅', ready: true }
  ]},
  { chapter: 'Chương VI', chapterName: 'Từ tế bào đến cơ thể', lessons: [
    { id: 'bai22', num: 22, title: 'Cơ thể sinh vật', icon: '🌱', ready: true },
    { id: 'bai23', num: 23, title: 'Tổ chức cơ thể đa bào', icon: '🧬', ready: true },
    { id: 'bai24', num: 24, title: 'Thực hành: Quan sát và mô tả cơ thể đơn bào, cơ thể đa bào', icon: '💧', ready: true }
  ]},
  { chapter: 'Chương VII', chapterName: 'Đa dạng thế giới sống', lessons: [
    { id: 'bai25', num: 25, title: 'Hệ thống phân loại sinh vật', icon: '🗂️', ready: true },
    { id: 'bai26', num: 26, title: 'Khoá lưỡng phân', icon: '🔑', ready: true },
    { id: 'bai27', num: 27, title: 'Vi khuẩn', icon: '🦠', ready: true },
    { id: 'bai28', num: 28, title: 'Thực hành: Làm sữa chua và quan sát vi khuẩn', icon: '🥛', ready: true },
    { id: 'bai29', num: 29, title: 'Virus', icon: '🦠', ready: true },
    { id: 'bai30', num: 30, title: 'Nguyên sinh vật', icon: '🌊', ready: true },
    { id: 'bai31', num: 31, title: 'Thực hành: Quan sát nguyên sinh vật', icon: '🔬', ready: true },
    { id: 'bai32', num: 32, title: 'Nấm', icon: '🍄', ready: true },
    { id: 'bai33', num: 33, title: 'Thực hành: Quan sát các loại nấm', icon: '🔎', ready: true },
    { id: 'bai34', num: 34, title: 'Thực vật', icon: '🌳', ready: true },
    { id: 'bai35', num: 35, title: 'Thực hành: Quan sát và phân biệt một số nhóm thực vật', icon: '🌲', ready: true },
    { id: 'bai36', num: 36, title: 'Động vật', icon: '🐾', ready: true },
    { id: 'bai37', num: 37, title: 'Thực hành: Quan sát và nhận biết một số nhóm động vật ngoài thiên nhiên', icon: '🔭', ready: true },
    { id: 'bai38', num: 38, title: 'Đa dạng sinh học', icon: '🌐', ready: true },
    { id: 'bai39', num: 39, title: 'Tìm hiểu sinh vật ngoài thiên nhiên', icon: '🏕️', ready: true }
  ]},
  { chapter: 'Chương VIII', chapterName: 'Lực trong đời sống', lessons: [
    { id: 'bai40', num: 40, title: 'Lực là gì?', icon: '💪', ready: true },
    { id: 'bai41', num: 41, title: 'Biểu diễn lực', icon: '➡️', ready: true },
    { id: 'bai42', num: 42, title: 'Biến dạng của lò xo', icon: '🌀', ready: true },
    { id: 'bai43', num: 43, title: 'Trọng lượng, lực hấp dẫn', icon: '🍎', ready: true },
    { id: 'bai44', num: 44, title: 'Lực ma sát', icon: '🛞', ready: true },
    { id: 'bai45', num: 45, title: 'Lực cản của nước', icon: '🌊', ready: true }
  ]},
  { chapter: 'Chương IX', chapterName: 'Năng lượng', lessons: [
    { id: 'bai46', num: 46, title: 'Năng lượng và sự truyền năng lượng', icon: '⚡', ready: true },
    { id: 'bai47', num: 47, title: 'Một số dạng năng lượng', icon: '🔋', ready: true },
    { id: 'bai48', num: 48, title: 'Sự chuyển hoá năng lượng', icon: '🔄', ready: true },
    { id: 'bai49', num: 49, title: 'Năng lượng hao phí', icon: '♨️', ready: true },
    { id: 'bai50', num: 50, title: 'Năng lượng tái tạo', icon: '♻️', ready: true },
    { id: 'bai51', num: 51, title: 'Tiết kiệm năng lượng', icon: '🌱', ready: true }
  ]},
  { chapter: 'Chương X', chapterName: 'Trái Đất và bầu trời', lessons: [
    { id: 'bai52', num: 52, title: 'Chuyển động nhìn thấy của Mặt Trời. Thiên thể', icon: '🌅', ready: true },
    { id: 'bai53', num: 53, title: 'Mặt Trăng', icon: '🌙', ready: true },
    { id: 'bai54', num: 54, title: 'Hệ Mặt Trời', icon: '🪐', ready: true },
    { id: 'bai55', num: 55, title: 'Ngân Hà', icon: '🌌', ready: true }
  ]}
];
window.LESSONS = window.LESSONS || {};
/* Bảng màu vẽ dùng chung cho các bài */
window.PALETTE = [
  { c: '#e74c3c', n: 'Đỏ' }, { c: '#f39c12', n: 'Cam' }, { c: '#f8d27e', n: 'Vàng' }, { c: '#6aaa64', n: 'Xanh lá' },
  { c: '#3498db', n: 'Xanh dương' }, { c: '#9b59b6', n: 'Tím' }, { c: '#eaa5c4', n: 'Hồng Bông' }, { c: '#a0522d', n: 'Nâu' },
  { c: '#9aa3b5', n: 'Xám' }, { c: '#2d2d2d', n: 'Đen' }
];
