# HDSD Ủy quyền tự động ký/gửi check-in XML130 và XML4750

> Nguồn: tài liệu người dùng gửi 20/12/2026. Chỉ áp dụng chữ ký số đơn vị dùng **SmartCA Nâng Cao**. Không chép mật khẩu/tài khoản ký số vào chat hay tài liệu; người có thẩm quyền tự nhập trên màn hình chính thức.

## 1. Admin cấu hình nghiệp vụ
Bước 1. Vào **Danh mục → Cấu hình hệ thống → Cấu hình nghiệp vụ**.
Bước 2. Kiểm tra `VPI_BAOHIEM > checkKySoGuiCheckinBHXH = 1`.
Bước 3. Kiểm tra `PHIEU_THANHTOAN > checkKySoGuiCheckinBHXH = 1`.
Bước 4. Kiểm tra `VPI_BAOHIEM > checkKySoGuiBHXH = 1`.
Bước 5. Kiểm tra `KB_BAT_DAU_KHAM > kyCheckIn = 1`, rồi Lưu theo nhãn thật.

## 2. Admin thêm chức danh ký số
Bước 1. Vào **Quản trị hệ thống → Quản lý nhân viên → tab Người dùng**.
Bước 2. Chọn tài khoản **Ký số đơn vị**, bấm **Sửa**.
Bước 3. Thêm chức danh **Con dấu gửi BHXH**, Lưu và kiểm tra lại dòng tài khoản.

## 3. Ủy quyền bằng tài khoản ký số đơn vị
Bước 1. Đăng nhập bằng tài khoản ký số đơn vị, vào **Hồ sơ cá nhân** (`/new/his/danhmuc/qlhscn/ho-so-ca-nhan`).
Bước 2. Xóa và **Thêm lại chứng thư số** để lấy cấu hình chức danh.
Bước 3. Sang tab **Chức Danh Ký Số**, tại dòng **Con dấu gửi BHXH** bấm **Giao Quyền**.
Bước 4. Chọn **Ủy Quyền**, chọn người tiếp nhận, nhập thông tin bắt buộc (tài khoản/mật khẩu là của ký số đơn vị, tự nhập tại chỗ), bấm **Thêm mới**.
Bước 5. Thoát ra màn hình Chức danh ký số, bấm **Cập nhật**. Thêm/xóa/sửa danh sách ủy quyền đều bắt buộc bấm Cập nhật.
Bước 6. Màn hình Kết nối hiện lên: chọn đúng phương thức **Ký Smart CA**, nhập lại tài khoản ký số đơn vị, bấm **Kết Nối → Lưu Cấu hình**.
Bước 7. Đăng nhập lại tài khoản được ủy quyền để kiểm tra.

## 4. Vận hành tự động
- Phải đăng nhập **SmartCA Cá Nhân** trước mới nhận được cấu hình ủy quyền.
- Check-in: vào Khám bệnh, chọn bệnh nhân, bấm **Bắt đầu khám** → hệ thống tự ký và gửi check-in XML130.
- XML4750: kết thúc khám → **Thu viện phí bệnh nhân → Duyệt kế toán** → hệ thống tự ký và gửi XML4750.
- Không tự gửi: kiểm tra 4 tham số mục 1, chức danh Con dấu gửi BHXH, đã bấm Cập nhật sau ủy quyền, đã Kết Nối/Lưu Cấu hình SmartCA, đã đăng nhập SmartCA cá nhân; ghi nguyên văn thông báo lỗi báo quản trị.
