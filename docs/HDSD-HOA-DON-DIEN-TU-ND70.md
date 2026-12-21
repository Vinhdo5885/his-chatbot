# HDSD hóa đơn điện tử His 4.0 theo NĐ70

Nguồn: tài liệu người dùng gửi `10._Huong_dan_su_dung_Hoa_don_dien_tu_VNPT_HIS4_HMIS4_v1.0` (phiên bản 1.0, tháng 10/2026), đưa vào bot 1.9.50-test sau lọc trùng. Không chép secret, tài khoản/mật khẩu cổng, dữ liệu hóa đơn/người mua thật. Kho thô đã có mục hóa đơn điện tử cũ và intent cấu hình mẫu phiếu thu/hóa đơn, thu viện phí, hủy phiếu thu giữ nguyên; tài liệu này bổ sung vòng đời đầy đủ theo Nghị định 123/2020/NĐ-CP sửa đổi tại Nghị định 70/2025/NĐ-CP.

## 1. Cấu hình (quản trị)

- Điều kiện: hợp đồng + tài khoản cổng HĐĐT, quyền Thu viện phí/Bán thuốc nhà thuốc/Hóa đơn, phiếu thu đã lập, hóa đơn gộp đã mở sổ cấp mẫu số/ký hiệu, thông tin thuế người mua đầy đủ.
- Cổng: VNPT Invoice cổng 1–2, MISA meInvoice cổng 3, Viettel SInvoice cổng 4, CloudInvoice cổng 5; khai tại Quản trị hệ thống → Quản lý cấu hình theo nhóm cổng đang dùng (địa chỉ dịch vụ, tài khoản, mật khẩu, mẫu số, ký hiệu). Cấu hình kỹ thuật kết nối không tự đổi; mật khẩu/khóa API không gửi qua chat.
- `dayHDDT = 1` mới gửi/phát hành thủ công; `loaiHDGui = 0` mọi phiếu thu, `= 1` trừ Thu khác. `dayHDDTAuto` phát hành tự động sau lưu phiếu; `phatHanhHoaDonSau`, `congHoaDonDienTu`, `gopDichVu`, `HDDTThueSuat` theo quyết định đơn vị; bất đồng bộ chỉ bật khi cổng nghẽn.
- **Bộ đôi bắt buộc NĐ70 không đổi:** `checkND80 = 1` chặn hủy phiếu thu khi chuỗi đã có hóa đơn phát hành; `checkGuiHDThuLai = 2` quản lý chuỗi điều chỉnh/thay thế, hiện Hủy điều chỉnh thay thế. Thiếu một trong hai luồng sẽ kẹt/vi phạm.
- Hóa đơn đã gửi cơ quan thuế không được hủy ở mọi cổng; sửa bằng điều chỉnh/thay thế. Chuyển đổi nguồn gốc chỉ VNPT; chuyển đổi lưu trữ VNPT/MISA/Viettel, CloudInvoice không.

## 2. Phát hành

- **Thủ công:** Thu viện phí (hoặc Bán thuốc nhà thuốc) lập và Lưu phiếu thu → ba chấm dòng phiếu → Hóa đơn → Gửi và phát hành HĐĐT → tích xanh + mẫu số/ký hiệu/số hóa đơn là thành công → Xem HĐĐT đối chiếu. VNPT: Gửi chỉ đưa sang cổng chờ phát hành, Phát hành mới phát hành thật (chưa gửi tự gửi trước); cổng khác gửi là phát hành.
- **Tự động:** `dayHDDTAuto = 1` lưu phiếu xong tự gửi; hoặc tích đồng thời Công nợ + Phát hành HĐ sau. Kiểm tra tích xanh.
- **Theo lô:** Danh sách phiếu thu - hóa đơn lẻ của BN tích chọn dòng → Gửi hóa đơn/Phát hành → xử lý tuần tự, cửa sổ tiến trình; lô có hóa đơn đã phát hành bị chặn cả lô, tách lô theo trạng thái.
- Biểu tượng: tích xanh đã phát hành, nhân xanh chờ điều chỉnh/thay thế, cờ xanh đã điều chỉnh/thay thế, X đỏ phiếu hủy, vòng tròn chéo đỏ đã Hủy điều chỉnh thay thế chờ xử lý, mũi tên xuống đỏ đã giảm toàn bộ.

## 3. Xem, chuyển đổi, XML

Xem HĐĐT tại ba chấm phiếu thu, Xem HĐDT tại danh sách lẻ (đúng một dòng), Xem hóa đơn tại danh sách gộp. Chuyển đổi chứng minh nguồn gốc mỗi hóa đơn một lần; chuyển đổi lưu trữ nhiều lần. XML gộp: Xem XML tại màn phát hành gộp; XML lẻ: Xuất file → XML HĐĐT ZIP/FILE, chỉ gỡ lỗi và chỉ cổng VNPT, không gửi file XML qua chat.

## 4. Điều chỉnh / thay thế (NĐ70, đủ 3 bước)

1. Gỡ duyệt bảo hiểm/kế toán nếu đang duyệt; trên phiếu đã phát hành: ba chấm → Phiếu thu → **Hủy điều chỉnh thay thế**, nhập lý do + hình thức thanh toán hoàn (hóa đơn gốc vòng tròn chéo đỏ, vẫn hiệu lực thuế).
2. Sửa dịch vụ/thuốc tại nghiệp vụ gốc, sửa người mua tại Nhập thông tin BN, thu lại tạo phiếu mới chờ điều chỉnh/thay thế (bị chặn gửi như hóa đơn mới).
3. **Điều chỉnh HĐĐT:** chọn hóa đơn gốc, hệ thống so sánh và tự khóa Loại Đ/C — 2 tăng (dòng dương), 3 giảm (dòng âm), 4 thông tin (gửi dòng gốc, tổng 0 Không đồng), 6 tăng giảm; kiểm tra Chọn HĐ cũ/mới/điều chỉnh rồi bấm Điều chỉnh. **Thay thế HĐĐT:** chọn phiếu thu gốc trong cửa sổ ứng viên → Thay thế, gửi toàn bộ hóa đơn mới, hóa đơn cũ hết hiệu lực.

Điều chỉnh giữ hóa đơn gốc, chỉ gửi chênh lệch; thay thế lập lại đầy đủ khi sai nghiêm trọng người mua/dịch vụ, tách gộp, hoặc quy định đơn vị. Một phiếu chỉ điều chỉnh/thay thế một lần.

## 5. Giảm toàn bộ

Hóa đơn gốc đã Hủy điều chỉnh thay thế: Điều chỉnh giảm toàn bộ HĐĐT (mọi dòng âm) hoặc Thay thế giảm toàn bộ HĐĐT (tiền bằng 0), xác nhận Đồng ý. Không hoàn tác, không làm lại lần nữa.

## 6. Hóa đơn gộp

Phát hành hóa đơn gộp → lọc, Tìm kiếm → tích dòng Chưa gửi → Phát hành → form Gộp hóa đơn, bắt buộc Nội dung thu, mẫu số/ký hiệu theo sổ, thông tin khách hàng/thuế, kiểm tra dịch vụ/tiền/thuế/số tiền bằng chữ → Lưu / Lưu và phát hành. Danh sách hóa đơn gộp: Chưa gửi gửi/phát hành/hủy gộp, Đã gửi phát hành, Đã phát hành xem. Hủy gộp chưa phát hành nhập lý do bắt buộc. Cảnh báo: gộp nhiều bệnh nhân đã phát hành rất khó xử lý khi một người hủy dịch vụ, ưu tiên hóa đơn lẻ; phiếu thuộc gộp đã phát hành chặn hủy, chưa phát hành hủy gộp trước (trừ cấu hình tự hủy gộp).

## 7. Hàng đợi bất đồng bộ

Bật bất đồng bộ thì Gửi và phát hành chỉ trả "Đã gửi yêu cầu phát hành hóa đơn". Màn Hàng đợi phát hành HĐĐT chưa có menu, vào đường dẫn trực tiếp theo quản trị; lọc Ngày thu bắt buộc, trạng thái, tên bệnh nhân/mã hồ sơ → Tra cứu. Thành công không gửi lại; thất bại/đã yêu cầu/đang phát hành/lỗi nghiệp vụ/lỗi hệ thống: sửa nguyên nhân (lỗi nghiệp vụ) rồi Gửi lại (chưa phát hành) hoặc Phát hành lại, Tra cứu lại.

## 8. Thông tin thuế người mua

Bắt buộc tên, địa chỉ, mã số thuế hoặc mã đơn vị quan hệ ngân sách hoặc số định danh cá nhân. Nhập đầy đủ một lần tại Danh sách phiếu thu - hóa đơn lẻ → Nhập thông tin BN (đơn vị, địa chỉ, MST, tài khoản/ngân hàng, email, mã QHNS, hộ chiếu, CCCD; chọn công ty có sẵn tự điền hoặc Thêm công ty mới). Nhập nhanh riêng phiếu: ba chấm → Nhập thông tin thanh toán BN. Thêm riêng MST tại danh sách thanh toán → Thêm thông tin MST. Sửa cho điều chỉnh/thay thế phải sửa trước ở các màn này. Không gửi MST/CCCD/tài khoản người mua qua chat.

## 9. Lỗi thường gặp

- "Chứa dịch vụ đã thuộc hóa đơn khác": phiếu chờ điều chỉnh/thay thế, làm điều chỉnh/thay thế.
- "Đã phát hành, không thể gửi lại": Xem HĐĐT. "Chưa phát hành/chưa gửi trước khi phát hành": Gửi trước rồi Phát hành. "Đã gửi dữ liệu": chỉ Phát hành.
- Không thấy Hủy phiếu thu / "Không cho phép hủy theo NĐ70": đúng NĐ70, đi luồng điều chỉnh/thay thế. Không thấy Hủy điều chỉnh thay thế: chưa phát hành hoặc thiếu `checkGuiHDThuLai = 2`.
- "Đang có phiếu hủy chờ điều chỉnh, thay thế": xử lý phiếu chờ trước. "Đã duyệt kế toán": gỡ duyệt trước.
- Điều chỉnh tăng/giảm sai dấu: kiểm tra hóa đơn cũ/mới. Khác cổng phiếu cũ/mới: dùng cùng cổng.
- Cổng từ chối: đọc nguyên văn lỗi, kiểm tra người mua bắt buộc/định dạng, XML gỡ lỗi, sửa rồi gửi/phát hành lại.
