# HDSD cấu hình ký số vào tài khoản bác sĩ — His 4.0

Nguồn: tài liệu người dùng gửi `HIS4_HDSD_CAUHINH_KYSO_v1.0.docx.md` (MODULE: HDSD CẤU HÌNH KÝ SỐ, phiên bản 1.0). Lọc trùng: kho cũ đã có cấu hình chức danh ký số và ủy quyền tự động ký check-in/XML4750, giữ nguyên; tài liệu này bổ sung 3 quy trình cấu hình vào Hồ sơ cá nhân của tài khoản bác sĩ. Không chép giá trị secret thật; SECRET_KEY/TOTP/CCCD/UserID/ProfileID chỉ ghi tên trường, nhập trực tiếp trên form HIS, không gửi qua chat.

Form chung: đăng nhập đúng tài khoản bác sĩ, bấm tên user → Hồ sơ cá nhân (form cấu hình ký số, đường dẫn tài liệu ghi `...vnpthis.vn/new/his/danhmuc/qlhscn/quan-ly-ky-so/1`).

## I. SmartCA nâng cao (SmartCA V2, eSeal)

**Bước 1.** Đăng nhập đúng tài khoản bác sĩ, bấm tên user rồi chọn Hồ sơ cá nhân.
**Bước 2.** Phương thức ký mặc định: chọn **Ký Smart CA 2 - 769 (eSeal)**, nhấn nút check để lưu.
**Bước 3.** Phương thức ký: chọn **Ký smartca**.
**Bước 4.** Nhấn **Thêm chứng thư số**.
**Bước 5.** Nhập Username SmartCA vào ô Sign smartca, bấm **Lấy DS chứng thư số**.
**Bước 6.** Chọn đúng CTS cần ký, nhấn **Chọn**.
**Bước 7.** Chọn thành công, nhấn nút **ESEAL**.
**Bước 8.** Nhập cấu hình eSeal tại chỗ: trường **SECRET_KEY** và trường **Key** là mã TOTP SmartCA, lưu theo nút trên form.

*Lưu ý: SECRET_KEY và mã TOTP không gửi qua chat, không chụp màn hình gửi người khác.*

## II. SmartCA cơ bản (SmartCA V1)

**Bước 1.** Đăng nhập đúng tài khoản bác sĩ, bấm tên user rồi chọn Hồ sơ cá nhân.
**Bước 2.** Phương thức ký mặc định: chọn **Ký Smart CA - 769**, nhấn nút check để lưu.
**Bước 3.** Phương thức ký: chọn **Ký smartca**.
**Bước 4.** Nhấn **Thêm chứng thư số**.
**Bước 5.** Nhập Username SmartCA vào ô Sign smartca, bấm **Lấy DS chứng thư số**.
**Bước 6.** Chọn đúng CTS cần ký, nhấn **Chọn**.

*Lưu ý: bản cơ bản không có bước ESEAL, không nhập SECRET_KEY/TOTP.*

## III. Mysign Viettel

**Bước 1.** Đăng nhập đúng tài khoản bác sĩ, bấm tên user rồi chọn Hồ sơ cá nhân.
**Bước 2.** Phương thức ký mặc định: chọn **MySign Viettel**, nhấn nút check để lưu.
**Bước 3.** Phương thức ký: chọn theo nhãn form thật (tài liệu ghi Ký smartca).
**Bước 4.** Nhấn **Thêm chứng thư số**.
**Bước 5.** Nhập Mã định danh CCCD và Profile, bấm **Lấy DS chứng thư số**.
**Bước 6.** Chọn đúng CTS cần ký, nhấn **Chọn**.
**Bước 7.** Tắt form thêm chứng thư số, chọn lại CTS cần setting.
**Bước 8.** Nhập UserID và ProfileID, bấm **Lưu cấu hình**.
**Bước 9.** Ký lưu phiên Mysign tương tự SmartCA V2: `saveSession` bật/tắt lưu phiên ký cho cơ sở y tế, `sessionDuration` thời gian lưu phiên theo phút (tài liệu ghi 480), `sessionNumSignatures` hạn mức chữ ký của phiên (tài liệu ghi 100); giá trị áp dụng theo quyết định đơn vị.

*Lưu ý: CCCD, UserID, ProfileID chỉ nhập trên form HIS, không gửi qua chat.*

## IV. Tab Chức danh ký số: kết nối chứng thư để có lượt ký (1.9.51-test)

Khác cấu hình phương thức ký eSeal/cơ bản/Mysign ở trên: khi ký báo "Hiện tại bạn không có lượt ký khả dụng" hoặc cảnh báo kiểm tra vai trò ký, chữ ký, người ký vào Hồ sơ cá nhân → tab **Chức danh ký số** → **Cập nhật** → nhập tài khoản chứng thư số trực tiếp trên HIS → **Kết nối chứng thư**/**Kết nối** theo nhãn thật trên form → kiểm tra đúng chức danh, vai trò → **Lưu cấu hình** → đăng nhập lại. Điều kiện trước: Admin đã gán chức danh ký đúng vai trò cấp ký cho nhân viên và phạm vi được phép ký cho tài khoản. Chi tiết `docs/HDSD-KY-SO-TAP-TRUNG-DON-THUOC.md` mục II.
