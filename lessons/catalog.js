/* Danh mục bài học trên bản đồ hành trình.
   Muốn mở thêm bài: tạo tệp lessons/baiXX.js (theo mẫu bai12.js),
   thêm <script> vào index.html, rồi đổi "ready: true" ở đây. */
window.CATALOG = [
  { chapter: 'Chương I', chapterName: 'Mở đầu về Khoa học tự nhiên', lessons: [
    { id: 'bai07', num: 7, title: 'Đo thời gian', icon: '⏱️', ready: true },
    { id: 'bai08', num: 8, title: 'Đo nhiệt độ', icon: '🌡️', ready: true }
  ]},
  { chapter: 'Chương III', chapterName: 'Một số vật liệu, nguyên liệu, nhiên liệu, lương thực – thực phẩm thông dụng', lessons: [
    { id: 'bai12', num: 12, title: 'Một số vật liệu', icon: '🧱', ready: true },
    { id: 'bai13', num: 13, title: 'Một số nguyên liệu', icon: '⛰️', ready: true },
    { id: 'bai14', num: 14, title: 'Một số nhiên liệu', icon: '🔥', ready: true },
    { id: 'bai15', num: 15, title: 'Một số lương thực, thực phẩm', icon: '🍚', ready: true }
  ]},
  { chapter: 'Chương VI', chapterName: 'Từ tế bào đến cơ thể', lessons: [
    { id: 'bai22', num: 22, title: 'Cơ thể sinh vật', icon: '🌱', ready: true },
    { id: 'bai23', num: 23, title: 'Tổ chức cơ thể đa bào', icon: '🧬', ready: true }
  ]},
  { chapter: 'Chương VII', chapterName: 'Đa dạng thế giới sống', lessons: [
    { id: 'bai25', num: 25, title: 'Hệ thống phân loại sinh vật', icon: '🗂️', ready: true },
    { id: 'bai26', num: 26, title: 'Khoá lưỡng phân', icon: '🔑', ready: true },
    { id: 'bai27', num: 27, title: 'Vi khuẩn', icon: '🦠', ready: true }
  ]},
  { chapter: 'Chương VIII', chapterName: 'Lực trong đời sống', lessons: [
    { id: 'bai40', num: 40, title: 'Lực là gì?', icon: '💪', ready: true }
  ]}
];
window.LESSONS = window.LESSONS || {};
/* Bảng màu vẽ dùng chung cho các bài */
window.PALETTE = [
  { c: '#e74c3c', n: 'Đỏ' }, { c: '#f39c12', n: 'Cam' }, { c: '#f8d27e', n: 'Vàng' }, { c: '#6aaa64', n: 'Xanh lá' },
  { c: '#3498db', n: 'Xanh dương' }, { c: '#9b59b6', n: 'Tím' }, { c: '#eaa5c4', n: 'Hồng Bông' }, { c: '#a0522d', n: 'Nâu' },
  { c: '#9aa3b5', n: 'Xám' }, { c: '#2d2d2d', n: 'Đen' }
];
