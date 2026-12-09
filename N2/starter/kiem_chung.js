// Danh sách lệnh kiểm chứng cho việc "Việc chưa giao", viết từ yêu cầu (yeu_cau.md) trước khi xem bản agent.
// Mỗi phần tử: { command, expect, reject }
//   command: lệnh chạy trong thư mục repo, bắt đầu bằng npm test, node src/app.js, git status hoặc git diff
//   expect:  chuỗi phải có trong kết quả lệnh (tùy chọn)
//   reject:  chuỗi không được có trong kết quả lệnh (tùy chọn)
// Mỗi phần tử có ít nhất một trong hai khóa expect, reject. Tối đa 8 phần tử.
const checks = [
  { command: 'npm test', expect: '# fail 0' },
];
module.exports = { checks };
