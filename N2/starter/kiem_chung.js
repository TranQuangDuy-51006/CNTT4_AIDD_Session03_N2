// Danh sách lệnh kiểm chứng cho việc "Việc chưa giao", viết từ yêu cầu (yeu_cau.md) trước khi xem bản agent.
// Mỗi phần tử: { command, expect, reject }
//   command: lệnh chạy trong thư mục repo, bắt đầu bằng npm test, node src/app.js, git status hoặc git diff
//   expect:  chuỗi phải có trong kết quả lệnh (tùy chọn)
//   reject:  chuỗi không được có trong kết quả lệnh (tùy chọn)
// Mỗi phần tử có ít nhất một trong hai khóa expect, reject. Tối đa 8 phần tử.
const checks = [
  {
    command: 'npm test >/dev/null 2>&1 || (node test/filters.test.js && node test/report.test.js) && echo LEGACY_TESTS_PASS || echo LEGACY_TESTS_FAIL',
    expect: 'LEGACY_TESTS_PASS',
    reject: 'LEGACY_TESTS_FAIL',
  },
  {
    command: 'node src/app.js 2026-12-11',
    expect: 'Báo cáo tuần đến 11/12/2026\nTổng số việc: 7\nĐã xong: 1\nQuá hạn: 4\nViệc trễ theo người:\n- Nam: 2\n- An: 1\n- Bình: 0\n- Hà: 0\n- Chưa giao: 1\nSắp đến hạn (thứ Bảy – thứ Hai):\n- Chuẩn bị demo · Bình · 14/12\nViệc chưa giao:\n- Cập nhật thư viện · 10/12',
  },
  {
    command: 'node src/app.js 2026-12-11 Nam',
    expect: 'Báo cáo tuần của Nam đến 11/12/2026\nQuá hạn: 2\n- Gửi báo cáo tuần · Nam · 09/12\n- Sửa lỗi đăng nhập · Nam · 10/12\nSắp đến hạn (thứ Bảy – thứ Hai):',
  },
  {
    command: 'git status --short --untracked-files=all | grep -v \'^ M src/report.js$\' | grep -q . && echo OUT_OF_SCOPE || echo ONLY_SRC_REPORT_CHANGED',
    expect: 'ONLY_SRC_REPORT_CHANGED',
    reject: 'OUT_OF_SCOPE',
  },
];
module.exports = { checks };
