# HDSD Admin phân quyền chức vụ, vai trò, chức năng tài khoản được phép ký số — His 4.0

Nguồn: tài liệu người dùng gửi `HIS4_HDSD_ADMIN_PHANQUYEN_CHUCVU_KYSO_TAIKHOAN_v1.0.docx.md` (MODULE: HDSD ADMIN PHÂN QUYỀN CHỨC VỤ VAI TRÒ TÀI KHOẢN ĐƯỢC PHÉP KÝ SỐ, phiên bản 1.0). Phần chữ của tài liệu ngắn, chi tiết còn lại nằm ở hình minh họa; file này chỉ ghi bước đọc được từ phần chữ và nhãn menu/tab/nút rõ trong hình, không chép tên người, tài khoản hay giá trị trong hình, không bịa tên trường mờ trong hình.

## Lọc trùng với kho His 4.0 hiện có

Đã có, giữ nguyên, không tạo kịch bản trùng:

- Cấu hình chứng thư SmartCA eSeal, SmartCA cơ bản, Mysign Viettel vào Hồ sơ cá nhân tài khoản bác sĩ (`docs/HDSD-CAU-HINH-KY-SO.md`, intent `ky-so-smartca-eseal-tai-khoan`, `ky-so-smartca-co-ban-tai-khoan`, `ky-so-mysign-viettel-tai-khoan`).
- Cấu hình chức danh ký số của nhân viên ở Quản lý nhân viên (intent `admin-hmis-chuc-danh-ky-so`).
- Quản lý nhân viên, tab Thông tin và tab Người dùng (intent `admin-hmis-nhan-vien-nguoi-dung`), cấu hình cấp quản lý Trưởng khoa, Trưởng đơn vị (intent `admin-hmis-cap-quan-ly`).
- Phân quyền chức năng, menu cho nhóm người dùng (intent `admin-hmis-phan-quyen-chuc-nang`).
- Quyền ký số danh mục TT12, chức danh Con dấu gửi BHXH (intent `ky-so-danh-muc-tt12-quyen`).

Phần mới của tài liệu này: Admin phân quyền **phạm vi chức vụ, vai trò, chức năng mà từng tài khoản được phép ký** ngay trên tài khoản ở tab Người dùng của Quản lý nhân viên (form cấu hình ký số SmartCA theo tài liệu). Intent mới: `admin-hmis-phan-quyen-chuc-vu-ky-so`.

## Quy trình

Đường menu: **Quản trị hệ thống → Quản lý nhân viên** (tài liệu ghi đường dẫn dạng `xx.vnpthis.vn/new/his/quantri-hethong/quanly-nhanvien`).

**Bước 1.** Vào Quản trị hệ thống → Quản lý nhân viên.
**Bước 2.** Tìm và chọn đúng nhân viên cần phân quyền ký số.
**Bước 3.** Chọn tab **Người dùng**.
**Bước 4.** Chọn đúng tài khoản của nhân viên, nhấn **Sửa**.
**Bước 5.** Nhập hoặc chọn cấu hình chức năng, chức vụ, vai trò mà tài khoản được phép ký theo phân công của đơn vị; chỉ chọn đúng phạm vi được phép ký, không chọn thừa chức năng ngoài phân công.
**Bước 6.** Nhấn **Lưu**, mở lại tài khoản kiểm tra cấu hình đã lưu đúng nhân viên và đúng tài khoản.
**Bước 7.** Đăng nhập tài khoản đó kiểm tra ký thử biểu mẫu thuộc phạm vi vừa phân quyền; chưa hiện đúng phạm vi thì kiểm tra lại nhân viên, tài khoản ở tab Người dùng và cấu hình vừa lưu.

*Lưu ý: đây là phân quyền phạm vi được phép ký cho từng tài khoản, khác cấu hình chứng thư ký số trong Hồ sơ cá nhân và khác chức danh ký số của nhân viên. Không gửi mật khẩu, PIN hay mã bí mật qua chat; chỉ nhập trực tiếp trên HIS khi form yêu cầu.*

## Phân quyền trong chatbot

Thuộc nhóm Quản trị hệ thống, phân quyền nên giữ khóa Admin như hiện hành: phiên người thường hỏi phân quyền chức vụ, vai trò, chức năng được phép ký số thì bot chuyển liên hệ quản trị viên, phiên Admin mới trả các bước trên. Cấu hình chứng thư ký số vào tài khoản bác sĩ và ký số toa thuốc vẫn trả lời như cũ.

## Lỗi không có lượt ký khả dụng sau khi phân quyền (1.9.51-test)

Phân quyền phạm vi ký ở tab Người dùng chưa đủ nếu nhân viên chưa có chức danh ký đúng vai trò cấp ký hoặc chưa kết nối chứng thư. Ký thử báo "Hiện tại bạn không có lượt ký khả dụng" thì rà thêm: chức danh ký của nhân viên ở Quản lý nhân viên, rồi người ký tự vào Hồ sơ cá nhân → tab Chức danh ký số → Cập nhật → kết nối chứng thư → Lưu cấu hình → đăng nhập lại → Ký số tập trung chọn vai trò có thể ký. Chi tiết `docs/HDSD-KY-SO-TAP-TRUNG-DON-THUOC.md` mục II.
