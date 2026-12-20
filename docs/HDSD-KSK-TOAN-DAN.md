# HDSD Khám sức khỏe toàn dân VNPT HIS 4.0

> Nguồn: tài liệu người dùng gửi 20/12/2026. Không chép tài khoản/mật khẩu/khóa API liên thông KSK vào chat hay tài liệu; quản trị tự nhập trên màn hình cấu hình chính thức. Giá trị tiền miễn giảm theo quyết định đơn vị.

## 1. Cấu hình miễn giảm công khám và dịch vụ đi kèm
Bước 1. Vào **Danh mục → Cấu hình hệ thống → Cấu hình nghiệp vụ**, tìm nhóm `KSK_TOANDAN`.
Bước 2. `gioiHanTienDichVu`: 0 không kiểm tra, 1 kiểm tra (mặc định) tổng tiền dịch vụ chỉ định gồm công khám không vượt số tiền cấu hình cho gói KSK, đối tượng Hưởng theo chính sách.
Bước 3. `soTienGioiHan`: số tiền giới hạn (tài liệu ghi mặc định 350000), đặt theo quyết định đơn vị.
Bước 4. Vào **Danh mục → Danh mục dịch vụ → Danh mục dịch vụ**, chọn Loại dịch vụ **Công khám**, chọn dịch vụ, đặt loại gói **Khám sức khỏe**.
Bước 5. Nhập **Tỷ lệ miễn giảm** (chỉ áp dụng Giá mới của Giá Viện phí), bấm Lưu/F4. Sửa giá: **Sửa giá mới**, nhập giá Mới kèm tỷ lệ miễn giảm, Lưu/F4.
Bước 6. Tab **Dịch vụ đi kèm (gói khám)** bấm **Chỉ định dịch vụ**, tích dịch vụ Xét nghiệm/CĐHA-TDCN/Dịch vụ khác bên trái, kiểm tra danh sách phải: cột Thu phí được tích, nhập Tỷ lệ miễn giảm chung hoặc từng dịch vụ, chọn **phòng thực hiện** bắt buộc, số lượng, bấm **Cập nhật**.
Bước 7. Tổng tiền miễn giảm công khám + dịch vụ vượt số tiền cấu hình sẽ cảnh báo; giảm tỷ lệ hoặc điều chỉnh cấu hình theo quyết định, không tự nâng hạn mức.

## 2. Import danh sách và tiếp nhận
Bước 1. **Ngoại trú → Tiếp nhận khám bệnh → Import bệnh nhân hợp đồng**, tải file Excel mẫu.
Bước 2. Điền sheet DANHSACH, tham chiếu sheet Danh mục giới tính/nghề nghiệp/dân tộc/quốc gia/tỉnh/xã; số điện thoại/CCCD có số 0 đầu đặt dấu nháy đơn phía trước.
Bước 3. Chọn file, chọn loại khám **Import bệnh nhân hẹn khám**, chọn Đối tượng, import và kiểm tra dòng lỗi.
Bước 4. Tab **Danh sách bệnh nhân hẹn khám**, tìm chọn đúng người, kiểm tra hành chính.
Bước 5. Đối tượng tiếp nhận **Hưởng theo chính sách**, chọn công khám KSK toàn dân, phòng khám, điền đủ thông tin, Lưu/F4, kiểm tra danh sách tiếp nhận.

## 3. Khám, chỉ định, ký, thu
Bước 1. **Ngoại trú → Khám bệnh**, tìm chọn bệnh nhân, **Bắt đầu khám**.
Bước 2. Chọn **Khám sức khỏe**, chọn phiếu KSK tương ứng, nhập thông tin phiếu (có thể chọn mẫu), Lưu.
Bước 3. Chỉ định đi kèm đã lưu với tỷ lệ miễn giảm cấu hình; kiểm tra Danh sách đã chỉ định. Chỉ định thêm: chọn phiếu, Hủy yêu cầu/cập nhật phiếu CLS theo nhãn thật, kiểm tra tỷ lệ và tiền miễn giảm.
Bước 4. Thêm dịch vụ làm tổng miễn giảm vượt hạn mức: cảnh báo, bấm Có thì tỷ lệ miễn giảm dịch vụ mới bằng 0 (phải đóng tiền mới làm), Không thì không thêm. Miễn giảm 100% xem như đã thanh toán để thực hiện CLS/LIS/RIS theo tài liệu.
Bước 5. Ký số phiếu KSK: chọn bệnh nhân và phiếu, chọn vai trò ký, hoàn tất ký theo cấu hình SmartCA của đơn vị.
Bước 6. **Viện phí và bảo hiểm → Thu viện phí bệnh nhân**, tìm mã bệnh án, kiểm tra miễn giảm, in bảng kê; miễn giảm 100% không phát sinh chi phí thì không cần thanh toán, còn chi phí thì thu phần còn lại. Phần miễn giảm hiện ở **Nguồn khác** trên bảng kê.

## 4. Liên thông KSK và Dashboard (Admin)
Bước 1. Đẩy dữ liệu: **Viện phí và bảo hiểm → Quản lý kết nối liên thông dữ liệu khám sức khỏe**, tìm chọn đúng bệnh nhân/phiếu, đẩy theo nhãn nút thật, đọc kết quả.
Bước 2. Cấu hình `LIEN_THONG_KSK` ở Cấu hình nghiệp vụ: tên tham số gồm kskUrlDomain, kskLoginUrl, kskPushUrl, kskUsername, kskPassword, kskVersion, kskServiceType, kskSenderId, kskReceiverId, kskTxnType, kskMsgType, kskDataType, kskPublicKey, kskPrivateKey. Giá trị do cổng cấp, quản trị nhập trực tiếp, không gửi qua chat.
Bước 3. Phiếu in: kiểm tra template KSK trẻ dưới 6 tuổi, dưới 18 tuổi, trên 18 tuổi đúng mẫu đẩy cổng; cấu hình ký số đủ 2 chức danh Người kết luận và Con dấu, có vị trí thẻ chữ ký, không tự thêm/sửa chức danh khác.
Bước 4. Cấu hình bệnh án KSK: mã cơ sở KCB và mã giới thiệu phải khớp tài khoản đăng nhập cổng; mẫu thiếu dữ liệu nhờ đội triển khai đồng bộ.
Bước 5. Dashboard: **Báo cáo và tra cứu → Báo cáo V2**, tìm **Dashboard khám sức khỏe trong tỉnh**, chọn Từ ngày/Đến ngày, **Xem dashboard** tạo lại số liệu; **Đồng bộ khám sức khỏe** khi nhúng iframe cho bên thứ ba theo quyết định đơn vị.

## 5. Mặc định kết quả CLS KSK trên 18 tuổi (Admin)
Bước 1. Cấu hình nghiệp vụ tìm nhóm `KSK_TREN_18`.
Bước 2. Gán mã dịch vụ CLS của đơn vị cho soLuongHC, soLuongBachCau, soLuongTieuCau, duongMau, ure, creatinin, asat, alat, duongNuocTieu, proteinNuocTieu, CDHAXquangTimPhoi theo danh mục dịch vụ thực tế, không chép mã mẫu của đơn vị khác.
Bước 3. `clsKhac`: 1 tự lấy XN/CĐHA khác ngoài các mục trên vào Cận lâm sàng khác, 0 không tự lấy.
Bước 4. Bệnh nhân phải có chỉ định đúng dịch vụ đã cấu hình và đã hoàn thành CLS thì kết quả mới map vào cột Giá trị trên form KSK trên 18.
