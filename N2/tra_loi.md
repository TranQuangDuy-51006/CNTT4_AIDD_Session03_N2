# Giải thích các lệnh kiểm chứng

| `command` | Ý được kiểm và nguồn bằng chứng |
|---|---|
| `npm test >/dev/null 2>&1 \|\| (node test/filters.test.js && node test/report.test.js) && echo LEGACY_TESTS_PASS \|\| echo LEGACY_TESTS_FAIL` | Chạy lệnh test cũ; nếu Node gặp lỗi bộ phân tích TAP khi chạy song song, chạy trực tiếp từng tệp test cũ và chỉ đạt khi các test đó đều qua; nguồn bằng chứng: test. |
| `node src/app.js 2026-12-11` | Kiểm báo cáo chung giữ nguyên các dòng và số liệu cũ, đồng thời phần “Việc chưa giao” nằm cuối với đúng tiêu đề, tên việc và ngày hạn; nguồn bằng chứng: chạy ứng dụng. |
| `node src/app.js 2026-12-11 Nam` | Kiểm báo cáo riêng của Nam vẫn giữ nguyên nội dung và định dạng cũ; nguồn bằng chứng: chạy ứng dụng. |
| `git status --short --untracked-files=all \| grep -v '^ M src/report.js$' \| grep -q . && echo OUT_OF_SCOPE \|\| echo ONLY_SRC_REPORT_CHANGED` | Kiểm không có tệp nào ngoài `src/report.js` bị sửa hoặc thêm, theo ràng buộc chỉ sửa tệp này và không thêm test; nguồn bằng chứng: diff/trạng thái Git. |
