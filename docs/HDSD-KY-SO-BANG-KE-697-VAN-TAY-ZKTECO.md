# HDSD ký số bảng kê QĐ 697 và máy vân tay ZKTeco — His 4.0

Nguồn: tài liệu người dùng gửi 21/12/2026 `HIS4__HDSD_KYSO_BANGKE_QD_697_v1.0.docx.md`, `HIS4_HDSD_KYSO_BENHNHAN_VANTAY_ZKTECO_v1.0.docx.md` và `HIS4_HDSD_C_u_h_nh_t____ng_g_i_check_in_c_ng_BHXH_v1.0.docx.md`. Không chép link tải ngoài, tên người, thông tin bệnh nhân hay dữ liệu vân tay thật; vân tay chỉ quét trực tiếp trên thiết bị tại cơ sở, không chụp và không gửi qua chat.

## Lọc trùng với kho His 4.0 hiện có

- Kho kiến thức đóng gói đã có các mục thô “Ký số bảng kê QĐ 697” và “Ký số vân tay ZKTeco” nhưng câu hỏi ngắn bị intent ký số phiếu khám chung giành; đợt này thêm intent riêng để trả đúng Bước 1, Bước 2: `ky-so-bang-ke-697-nhan-vien`, `ky-so-bang-ke-697-benh-nhan-van-tay`, `huy-ky-so-bang-ke-697`, `zkteco-van-tay-driver`.
- Đổi template bảng kê QĐ 697 (`admin-cv-template-bang-ke-697`), cấu hình SmartCA eSeal, SmartCA cơ bản, Mysign, Admin phân quyền vai trò ký số, chức danh ký số đã có, giữ nguyên.
- Tài liệu cấu hình tự động gửi check-in khi nhấn Bắt đầu khám trùng toàn bộ với `docs/HDSD-UY-QUYEN-KY-GUI-CHECKIN-XML4750.md` và intent `admin-uy-quyen-ky-tu-dong-checkin-xml4750` đã có (4 tham số `checkKySoGuiCheckinBHXH`, `checkKySoGuiBHXH`, `kyCheckIn`, chức danh Con dấu gửi BHXH, ủy quyền, Cập nhật, Kết Nối, Lưu Cấu hình); không tạo kịch bản trùng, chỉ bổ sung mẫu câu “tự động gửi check in khi bắt đầu khám” để định tuyến đúng intent cũ. Chỉ áp dụng chữ ký số đơn vị SmartCA Nâng Cao, không chép mật khẩu ký số.

## I. Ký số bảng kê ngoại trú QĐ 697 — cấp nhân viên

Điều kiện trước: đã cấu hình SmartCA, cấu hình ký số bệnh nhân và Admin phân quyền vai trò ký số cho tài khoản.

**Bước 1.** Vào Ngoại trú → Khám bệnh, chọn đúng bệnh nhân đã kết thúc khám.
**Bước 2.** Mở tab Xử trí khám bệnh, bấm nút Ký số bảng kê.
**Bước 3.** Chọn tên chứng thư số tương ứng với vai trò có thể ký của mình, bấm Xác nhận cấp ký.
**Bước 4.** Bấm Kiểm tra rồi hoàn tất ký số, kiểm tra lại trạng thái chữ ký trên bảng kê.
**Bước 5.** Nếu còn thiếu chữ ký, bấm lại nút Ký số bảng kê, chọn Bổ sung tên chứng thư số tương ứng với vai trò có thể ký, bấm Xác nhận cấp ký bổ sung, Kiểm tra rồi hoàn tất ký số.

## II. Ký số bảng kê cấp bệnh nhân bằng vân tay

**Bước 1.** Chọn đúng bệnh nhân đã kết thúc khám và đã có chữ ký Bác sĩ, Kế toán.
**Bước 2.** Mở tab Xử trí khám bệnh, bấm nút Ký số bảng kê.
**Bước 3.** Chọn tên chứng thư số tương ứng với vai trò bệnh nhân có thể ký, bấm Xác nhận cấp ký bệnh nhân.
**Bước 4.** Hệ thống phát loa mời quét vân tay: bệnh nhân đặt một ngón tay vào thiết bị quét vân tay tại chỗ.
**Bước 5.** Hệ thống phát loa nhận dữ liệu thành công thì bấm Xác nhận, hoàn tất lượt ký cấp bệnh nhân và kiểm tra lại trạng thái chữ ký.

## III. Hủy ký số bảng kê

**Bước 1.** Chọn đúng bệnh nhân đã kết thúc khám, đã có ít nhất một chữ ký Bác sĩ, Kế toán hoặc Bệnh nhân, mở tab Xử trí khám bệnh, bấm nút Ký số bảng kê.
**Bước 2.** Hủy từng cấp: xác định vai trò cần hủy, bấm Hủy ký tại đúng vai trò mình có quyền hủy. Hủy theo trình tự ngược với trình tự đã ký; người nào ký thì người đó mới hủy được, chữ ký ủy quyền thì người ký và người ủy quyền đều có quyền hủy; ký nhiều chữ ký cùng một cấp trong một lượt thì phải hủy hết các chữ ký của mình trong cấp đó.
**Bước 3.** Hủy tổng: chọn Hủy tất cả chữ ký. Chỉ người dùng đã tham gia ký thuộc cấp ký cuối cùng mới thấy và dùng được thao tác này.
**Bước 4.** Kiểm tra lại trạng thái chữ ký sau khi hủy thành công.

*Lưu ý: không phải người ký vai trò đó thì không thấy nút hủy ký của vai trò đó; nhân viên không thuộc cấp ký cuối cùng không thấy Hủy tất cả chữ ký.*

## IV. Máy quét vân tay ZKTeco

**Bước 1.** Máy hỗ trợ theo tài liệu: máy quét vân tay ZKTeco dòng 4500-9500, máy tính hệ điều hành Windows.
**Bước 2.** Tải bộ cài App All in one (kết nối máy in nhanh, máy quét vân tay, scan phiếu qua điện thoại) hoặc driver máy quét vân tay ZKTeco 4500-9500 từ nguồn do đơn vị, quản trị HIS cung cấp; chỉ cài file đúng nguồn.
**Bước 3.** Cài driver trên máy tính sẽ quét vân tay, cắm máy quét vào máy tính đó.
**Bước 4.** Mở HIS, bắt đầu chọn phiếu ký số cần quét vân tay để kiểm tra máy nhận vân tay tại chỗ.
**Bước 5.** Không nhận vân tay: kiểm tra đúng dòng máy 4500-9500, đã cài driver trên đúng máy tính đang dùng, máy quét đã cắm và bệnh nhân đặt đúng một ngón tay lên mặt quét; vẫn không được thì ghi nguyên văn thông báo lỗi báo quản trị.
