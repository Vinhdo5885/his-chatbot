# HDSD Quản lý lịch làm việc / ngày nghỉ

> Nguồn: tài liệu người dùng gửi 20/12/2026 (phiên bản 1.0). Menu: **Quản trị hệ thống → Quản lý lịch** gồm Danh mục loại đăng ký, Danh mục ngày lễ, Đăng ký lịch.

## 1. Danh mục loại đăng ký
Đường dẫn: Quản trị hệ thống → Quản lý lịch → Danh mục loại đăng ký (`/quantri-hethong/quan-ly-lich/loai-ngay-dang-ky`).
Bước 1. Tìm theo Mã, Tên, Loại đăng ký, Trạng thái; danh sách hiện STT/Mã/Tên/Loại đăng ký/Trạng thái.
Bước 2. Bấm **Thêm**, nhập Mã và Tên loại đăng ký.
Bước 3. Chọn Loại đăng ký phù hợp (Nghỉ/Làm thêm/Trực theo nhãn thật).
Bước 4. Tích **Cần duyệt từ lãnh đạo** nếu loại lịch phải phê duyệt trước khi hiệu lực.
Bước 5. Chọn Trạng thái, bấm **Lưu**. Sửa/Hủy/Xóa chọn đúng dòng, theo quyền được cấp.

## 2. Danh mục ngày lễ/ngày đặc biệt
Đường dẫn: Quản trị hệ thống → Quản lý lịch → Danh mục ngày lễ (`/quantri-hethong/quan-ly-lich/ngay-le`).
Bước 1. Lọc theo Ngày, Tên ngày, Trạng thái.
Bước 2. Bấm **Thêm**, chọn Ngày, nhập Tên ngày (ví dụ Quốc Khánh).
Bước 3. Đặt trạng thái **Hoạt động**, bấm **Lưu**.

## 3. Đăng ký lịch cho nhân viên
Đường dẫn: Quản trị hệ thống → Quản lý lịch → Đăng ký lịch (`/quantri-hethong/quan-ly-lich/dang-ky-lich`).
Bước 1. Chọn Khoa, Trạng thái lịch, Từ ngày, Đến ngày, bấm **Lọc** (Xóa lọc về mặc định).
Bước 2. Bấm **Đăng ký lịch**, hoặc chọn ngày trên lịch rồi bấm **Thêm** ở khu vực Chi tiết.
Bước 3. Chọn nhân viên và nhóm/loại đăng ký: Nghỉ, Làm thêm hoặc Trực.
Bước 4. Khai báo ngày và khoảng thời gian, bấm Lưu.
Bước 5. Theo dõi trạng thái Chờ phê duyệt/Đã phê duyệt; loại cần duyệt chỉ hiệu lực sau khi được phê duyệt.
Bước 6. **Xuất Excel** xuất lịch theo điều kiện đang tra cứu.

## 4. Thời gian làm việc cơ sở và nhân viên
- Cơ sở: **Danh mục → Danh mục chung → Danh mục bệnh viện** (`/dm-chung/dm-quan-ly-benh-vien`) khai báo giờ làm việc bệnh viện.
- Nhân viên: **Quản trị hệ thống → Quản lý nhân viên**, chọn nhân viên, bấm **Sửa (F2)**, kiểm tra Khoa/Phòng, khai báo **TG làm việc (tuần)** (ví dụ T2T3T5T6) và **TG làm việc (ngày)** (ví dụ T20700-1130;T21330-1700;...), bấm **Lưu (F4)**.

## 5. Tham số kiểm tra ngày nghỉ (Admin)
- `XUTRI_KHAMBENH.dieuKienCheckNgayNghi`: 0 xét cả TG làm việc đăng ký cổng và Đăng ký lịch; 1 chỉ TG làm việc ở Quản lý nhân viên; 2 chỉ Đăng ký lịch.
- `XUTRI_KHAMBENH.CheckTGLamViec`: 0 xét cả tuần và ngày; 1 chỉ TG làm việc (tuần); 2 chỉ TG làm việc (ngày).
- `XUTRI_KHAMBENH.canhBaoNgayNghi`: 0 không cảnh báo; 1 cảnh báo hỏi Có/Không, chọn Có mới tiếp tục; 2 cảnh báo chặn, không cho tiếp tục.
- Thứ tự ưu tiên xét: ngày làm thêm → ngày lễ → giờ làm việc bệnh viện → tuần/ngày làm việc nhân viên → ngày nghỉ.
- Kiểm tra áp dụng khi Bắt đầu khám, Xử trí (Lưu/Lưu và ký số), chỉ định/cập nhật/sao chép CLS, PTTT, chỉ định thuốc tùy phân hệ; nhân viên và thời điểm kiểm tra lấy theo trường tương ứng (BS chỉ định, Lãnh đạo khoa, Bác sĩ ký...).
- Bị cảnh báo/chặn: kiểm tra đúng nhân viên, ngày/giờ nghiệp vụ, lịch nghỉ/làm thêm đã duyệt chưa, TG làm việc tuần/ngày, giờ bệnh viện, ngày lễ; không sửa lịch giả để vượt chặn, báo quản trị nếu dữ liệu đúng mà vẫn chặn.
