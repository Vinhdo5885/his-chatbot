# HDSD Màn LCD gọi tiếp nhận và KIOSK tự phục vụ

> Nguồn: 2 tài liệu người dùng gửi 20/12/2026. Không phổ biến thao tác vận hành ẩn cho người bệnh; tài khoản Kiosk dùng riêng, quyền tối thiểu, không chép mật khẩu vào chat/tài liệu.

## A. Màn LCD gọi tiếp nhận
Bước 1. Tạo quầy: vào `new/his/danhmuc/dm-chung/dm-quay`, thêm danh sách quầy.
Bước 2. LCD đơn: **Quản trị hệ thống → Cấu hình menu**, tìm Nhóm gọi button tiếp nhận, chọn `/new/his/lcd/tiepnhan`, chuyển trạng thái **Hoạt động**.
Bước 3. LCD tổng: cùng chỗ chọn `/new/his/lcd/tiepnhan-tong`, chuyển **Hoạt động**.
Bước 4. Cấp số: có tích hợp KIOSK thì số lấy từ KIOSK; không thì bấm **Cấp số** sinh dãy thường theo `GOI_BN_DANGKY.tienToSTTThuong` và `sinhSTTThuong`; số ưu tiên tích **Ưu tiên** rồi Cấp số, theo `tienToSTTUuTien` và `sinhSTTUuTien`.
Bước 5. Gọi số: chọn Quầy, bấm icon màn LCD, **Gọi tiếp** gọi số tiếp theo, **Gọi lại** gọi lại số.
Lưu ý phân biệt LCD chờ khám trong Khám bệnh (đang phục vụ/tiếp theo/danh sách chờ) với LCD gọi tiếp nhận theo quầy ở tài liệu này.

## B. KIOSK cho người bệnh
- Trang chủ: **Đăng ký khám tại Kiosk** và **Lấy số thứ tự**; Tra cứu dịch vụ/Lịch sử khám/Thanh toán tài liệu ghi Sắp ra mắt.
- Đăng ký khám Bước 1 chọn Khám BHYT hoặc Khám tự chi trả (máy chỉ một đối tượng thì bỏ qua).
- Bước 2 chọn lý do khám hoặc công khám tùy cấu hình, tìm kiếm/cuộn tải thêm; Lý do khác ghi chú tối đa 200 ký tự, không cần chọn phòng. Dịch vụ chưa có phòng viền cam, bấm Chọn phòng/Đổi phòng; đủ phòng nút Tiếp tục mới bật.
- Bước 3 quét QR CCCD gắn chip/VNeID, khám BHYT dùng QR thẻ BHYT; giữ mã cách đầu đọc 10–15 cm; hệ thống tra cứu, kiểm tra thẻ cổng BHYT, tự sang xác nhận. Tự chi trả bắt buộc QR CCCD, quét thẻ BHYT báo lỗi; không đọc được bấm Quét lại.
- Bước 4 kiểm tra bệnh nhân/thẻ BHYT/thông tin khám, bổ sung dân tộc, nghề nghiệp, số điện thoại, địa chỉ, CCCD, giờ sinh trẻ sơ sinh nếu thiếu; sai thông tin khám bấm Thay đổi. Trường đỏ sửa xong bấm Đăng ký khám.
- Hộp Cần hỗ trợ tại quầy tiếp đón: Xác nhận lấy số lấy số tiếp đón ưu tiên vào danh sách hẹn khám, hoặc Quay lại kiểm tra. Đang khám/điều trị nơi khác liên hệ quầy.
- Hoàn tất hiện số thứ tự, bấm In phiếu khám, Về trang chủ xóa thông tin cá nhân khỏi máy. Đăng ký thành công nhưng chưa cấp số/không tạo phiếu in thì đến quầy tiếp đón.
- Lấy số thứ tự: chọn Lấy số thứ tự → Lấy số tiếp đón, máy cấp số tự in phiếu; In phiếu in lại, Về trang chủ kết thúc, theo dõi màn hình gọi số.

## C. Vận hành và cấu hình KIOSK (nhân viên/kỹ thuật)
- Thiết bị: màn cảm ứng ngang/dọc, Chrome/Edge mới toàn màn hình, đầu đọc QR USB HID kèm Enter xuất Unicode, máy in nhiệt 80mm mặc định, Kiosk Agent khuyến nghị in PDF thẳng không hộp thoại, mạng tới API HIS4 ổn định.
- KioskAgent: cài file do dự án cấp, chọn máy in, nhập domain, in thử, Lưu; mở toàn màn hình khóa thoát thường, Alt+F4 để thoát; tự mở khi khởi động Windows nếu bật.
- Cấu hình HIS nhóm KIOSK: thoiGianKhongHoatDong mặc định 60 giây; dangKyKhamKiosk 1 đăng ký trực tiếp in phiếu khi BHYT đạt kiểm tra, 0 vào hẹn khám cấp số ưu tiên; sinhSTTUuTien; urlLocal địa chỉ Agent; loadDichVuTheoLyDoKham 1 theo lý do khám, 0 chọn công khám; batBuocNhapSDT.
- Nhóm DANGKY_KHAM: soTuoiUT ngưỡng ưu tiên, checkThuocConSD, checkLamDungThe, khongInPhieuDKK.
- Cấu hình riêng máy `/device-settings`: đối tượng tiếp nhận, mục hiển thị trang chủ, xuất/nhập JSON cấu hình, Dùng lại cấu hình hệ thống. Cách mở ẩn chỉ dành nhân viên theo tài liệu gốc.
- Máy in: có Agent in thẳng 80mm; không Agent dùng in trình duyệt, cờ --kiosk-printing và máy in mặc định; không in được mở tab mới hoặc báo Không thể in phiếu.
- Hằng ngày: kiểm tra giấy/nắp máy in, đèn đầu đọc QR, đã đăng nhập trang chủ toàn màn hình, thử lấy một số thứ tự.
- Phiên: không thao tác quá thời gian cấu hình hiện hỏi Bạn vẫn đang sử dụng Kiosk đếm ngược 15 giây; Kết thúc/hết giờ xóa thông tin người bệnh về trang chủ. Đang gửi đăng ký/lấy số/in không ngắt giữa chừng. Dữ liệu người bệnh chỉ trong bộ nhớ.
- Sự cố: không đăng nhập kiểm tra tài khoản/mạng/cấu hình môi trường; tự về đăng nhập do hết phiên đăng nhập lại; QR không phản ứng kiểm tra đầu đọc gửi Enter/Unicode; lỗi dấu do đầu đọc không Unicode; QR không hợp lệ quét CCCD/VNeID; không tải danh mục bấm Thử lại kiểm tra mạng/quyền; không in kiểm tra Agent/giấy/máy in mặc định; in trùng bị Agent chặn cùng mã phiếu 10 phút; thiếu ô trang chủ kiểm tra cấu hình riêng máy.
