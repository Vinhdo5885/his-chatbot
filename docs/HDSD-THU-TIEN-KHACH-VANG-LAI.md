# HDSD thu tiền khách vãng lai / Thu tiền tự do — His 4.0

> Căn cứ chính: tài liệu người dùng gửi `Huong_dan_su_dung_Thu_tien_tu_do_VNPT_HIS4.docx.md` phiên bản 1.0 tháng 12/2026. Thu tiền tự do dùng cho khách không phải bệnh nhân, khoản thu không gắn hồ sơ khám chữa bệnh, dùng chung sổ thu/cấu hình HĐĐT với Thu viện phí. Mỗi lần thu tạo 2 dòng Phiếu thu tiền và Hóa đơn.

## Điều kiện
- Đã cấu hình sổ phiếu thu tiền, sổ hóa đơn để chọn Mã số, Sổ HĐ.
- Đơn vị đã cấu hình hóa đơn điện tử.

## Thu khách mới
**Bước 1.** Vào **Viện phí và bảo hiểm → Thu tiền tự do**.
**Bước 2.** Bấm **⊕ Thu KH mới**, rồi bấm **Thêm**.
**Bước 3.** Nhập thông tin khách bên phải: Tên khách hàng bắt buộc; SĐT nếu nhập đủ 10 số; CCCD nếu nhập đủ 12 số; Email đúng định dạng; MST khi lấy hóa đơn công ty dạng 10 số, 12 số hoặc 10 số-3 số, có MST bắt buộc Tên đơn vị.
**Bước 4.** Nhập Danh sách dịch vụ: Tên dịch vụ, Đơn vị tính, Số lượng >0, Đơn giá; Thành tiền tự tính, nhập xong tự thêm dòng trống, bấm biểu tượng Xóa để bỏ dòng.
**Bước 5.** Kiểm tra Ngày, Mã số sổ phiếu thu, Sổ HĐ, HTTT, Ghi chú, Cổng HĐĐT. Số tiền/Thực thu tự tính, không sửa được.
**Bước 6.** Bấm **Lưu**. Dấu hiệu đúng: báo Thu tiền thành công - Mã KH, khách được cấp Mã KH tự động, danh sách có Phiếu thu tiền và Hóa đơn. Ghi Mã KH cho khách tra cứu. Bỏ dữ liệu đang nhập bấm Hủy bỏ.

## Tìm khách, phát hành/in HĐĐT
- Tìm nhanh: quét/gõ Mã KH, Enter. Tìm nâng cao: biểu tượng cuối ô tìm, chọn Khoảng ngày bắt buộc, Trạng thái HĐ, Mã KH/Tên KH nếu có, bấm Tìm kiếm/F3, nhấp đúp dòng để mở.
- Phát hành: dòng Hóa đơn bấm **••• → Gửi và phát hành HĐĐT**. Đúng khi có dấu ✓ xanh, Số HĐĐT, Ngày/Người phát hành. Kiểm tra MST/Tên đơn vị trước phát hành.
- In: **••• → Xem HĐĐT**, nhấn Ctrl+P.
- Nếu cấu hình phát hành ngay khi lưu thì hóa đơn phát hành luôn khi Lưu.

## Duyệt/gỡ duyệt, hủy/thu lại
- Duyệt khóa phiếu: chọn phiếu bấm Duyệt hoặc ••• → Duyệt, xác nhận, phiếu có ổ khóa. Gỡ duyệt bấm Gỡ duyệt, xác nhận. Đã duyệt không hủy được, gỡ duyệt trước.
- Chưa phát hành HĐĐT: ••• → Hủy phiếu thu, nhập Lý do hủy bắt buộc, Lưu. Cả phiếu thu và hóa đơn cùng hủy.
- Đã phát hành HĐĐT: không hủy phiếu thu theo NĐ70; dùng ••• → Hủy điều chỉnh thay thế, thu lại, rồi Điều chỉnh/Thay thế HĐĐT.
- Thu lại: mỗi khách một lần thu còn hiệu lực, hủy cũ trước; tìm khách, bấm Thêm, form tự điền thông tin/dịch vụ lần trước giữ Mã KH, sửa nếu cần, Lưu.
- Giảm toàn bộ không thu lại: sau Hủy điều chỉnh thay thế, ••• → Điều chỉnh/Thay thế giảm toàn bộ HĐĐT.
- Cập nhật thông tin KH: dòng phiếu chưa hủy ••• → Cập nhật thông tin KH, sửa, Lưu; chỉ áp dụng phiếu chưa phát hành, hóa đơn đã phát hành giữ thông tin cũ.

## Lỗi thường gặp
Thiếu tên/Mã số/HTTT, SĐT/CCCD/email/MST sai định dạng, có MST thiếu Tên đơn vị, dịch vụ thiếu/số lượng/đơn giá sai, sổ hết phiếu, khách đang có lượt thu chưa hủy, chưa nhập lý do hủy, đã duyệt kế toán, không cho phép hủy hóa đơn theo NĐ70, chưa cấu hình HĐĐT, ERR:13 chờ vài phút thử lại, lỗi cổng HĐĐT kiểm tra MST/tên đơn vị và báo hỗ trợ kèm mã lỗi.

## Cấu hình quản trị
Nhóm PHIEU_THANHTOAN/VPI_HDDT: dayHDDT, tttdPhatHanhHddtNgay, congHoaDonDienTu, checkND80, checkGuiHDThuLai, cauHinhXmlBuyer, lamTronTongTien, HDDTThueSuat. Đổi xong tải lại màn hình.

## Phân biệt bán thuốc khách lẻ
Khách chỉ mua thuốc không khám vẫn theo luồng nhà thuốc khách lẻ/kho Dịch vụ đã ghi ở kịch bản bán thuốc; Thu tiền tự do là thu khoản không gắn hồ sơ khám và phát hành HĐĐT. Không tự gộp hai luồng nếu đơn vị chưa chốt quy trình.
