# HDSD ký số bổ sung His 4.0: liên thông KSK 2062, Smart EMR, lỗi ký số, báo cáo TT12, phiếu scan, XML check-in/130, vân tay hàng loạt, ký duyệt nhanh

Nguồn: 8 tài liệu người dùng gửi 21/12/2026 (liên thông cổng KSK toàn dân 2062; Smart EMR; lỗi thường gặp ký số; ký số báo cáo TT12; ký số phiếu scan; ký số XML check-in/XML130; vân tay hàng loạt phiếu ký bệnh nhân; ký duyệt nhanh lãnh đạo đơn vị), đưa vào bot 1.9.50-test sau lọc trùng. Không chép link ngoài, tài khoản/mật khẩu/khóa mẫu trong tài liệu, dữ liệu bệnh nhân hay vân tay thật.

## Lọc trùng

- Phần đầu mỗi tài liệu chỉ dẫn cấu hình SmartCA, cấu hình ký số bệnh nhân, Admin phân quyền vai trò ký số: đã có intent eSeal/SmartCA cơ bản/Mysign, chức danh ký số, phân quyền ký số, giữ nguyên, không lặp.
- Ký số danh mục TT12 mẫu 01–06/DM đã có; tài liệu mới là ký **báo cáo** TT12 PDF 01/BH, 02/BH và XML tổng hợp số liệu, khác nghiệp vụ.
- Bảng kê QĐ 697, vân tay bệnh nhân bảng kê, ZKTeco đã có; tài liệu phiếu scan ghi tiêu đề module 697 nhưng nội dung là phiếu scan EMR, lấy theo nội dung. Vân tay hàng loạt trên form ký số tập trung khác vân tay bảng kê 697.
- Ủy quyền tự động ký gửi check-in/XML4750 đã có; tài liệu mới là ký **thủ công** XML check-in/XML130 tại Gửi bảo hiểm theo danh sách.
- Tiếp nhận/khám KSK toàn dân đã có; tài liệu mới là cấu hình API liên thông, ký tập trung và đẩy cổng 2062.
- Tham số Smart EMR đã có mục clarify; tài liệu mới bổ sung luồng bàn giao → duyệt nhận → duyệt lãnh đạo → duyệt con dấu.

## 1. Lỗi ký số thường gặp

- **65000 / Service pack has expired**, hết lượt ký SmartCA v1/v2: liên hệ SmartCA gia hạn.
- **Sai TOTP SmartCA v2:** lấy đúng mã TOTP trên app/web SmartCA của tài khoản ký, nhập tại chỗ, không gửi qua chat.
- **Chưa xác thực cặp client id/client secret:** cấu hình lại trên app SmartCA.
- **Cấu hình SmartCA sai:** xóa cấu hình, cấu hình lại từ đầu, Ctrl+F5 ký thử; đã Cập nhật mới phát hiện sai vẫn xóa làm lại để không lưu token cũ.
- **Cấu hình đúng HIS không ký được:** kiểm tra đăng nhập trang chủ SmartCA, xóa lịch sử/cache trình duyệt, xóa cấu hình nhập lại từ đầu rồi Cập nhật.
- **ps0 free không ký qua API / chưa ký biên bản nghiệm thu:** nhờ SmartCA kiểm tra, kích hoạt tài khoản.
- **USB token lỗi:** ký thử trên trang chủ ký số VNPT-CA do đơn vị cung cấp; vẫn lỗi kiểm tra/thay token.
- **Ảnh chữ ký không phải png/quá lớn:** png tách nền dưới 2 MB hoặc công cụ tạo chữ ký trên HIS.
- **VNPT-CA plugin license hết hạn:** quản trị/nhà cung cấp kiểm tra hạn và cập nhật license tại chỗ; không dán license lên web lạ, không gửi qua chat (khác cách tài liệu gốc chỉ dẫn trang giải mã ngoài).

## 2. Liên thông cổng KSK toàn dân 2062

**Bước 1.** Chuẩn bị 2 tài khoản do Cổng KSK và Sở Y tế cấp: tài khoản chính và tài khoản API. Đăng nhập cổng thành công chưa đủ, phải thông báo nhờ cổng mở khóa liên thông dữ liệu mới đẩy được.

**Bước 2.** Danh mục → Cấu hình hệ thống → Cấu hình nghiệp vụ, tìm `LIEN_THONG_KSK`, nhập địa chỉ API, đường đăng nhập/đẩy dữ liệu, Username/Password API, phiên bản, loại dịch vụ, Username chính ở trường người gửi, đơn vị nhận, loại giao dịch/thông điệp, cờ gửi cổng VNeID mới theo giá trị cổng cấp; dán public key/private key từ trang hồ sơ trên cổng, giữ nguyên dòng BEGIN/END, rồi Lưu. Mật khẩu và khóa chỉ nhập trực tiếp trên HIS, không gửi qua chat.

**Bước 3.** Viện phí và bảo hiểm → Quản lý liên thông dữ liệu khám sức khỏe: chọn bệnh nhân → Ký số tập trung → chọn phiếu KSK trên 18/dưới 18/dưới 6 tuổi → Ký số đủ bác sĩ, bệnh nhân, người kết luận, con dấu.

**Bước 4.** Chọn một/nhiều bệnh nhân đã ký hoàn thành → Đẩy cổng dữ liệu → kiểm tra cảnh báo thành công.

**Bước 5.** Phiếu in: Danh mục phiếu in báo cáo dùng Dreport v2; Quản lý báo cáo v2 cấu hình report KSK trên 18, dưới 18, trẻ 2–6 tuổi theo mã đơn vị được cấp. Ký tùy chọn chức danh: Danh mục phiếu in ký số → chọn phiếu → Chi tiết → tích Ký tùy chọn, bỏ Hiển thị chức danh không muốn hiện → Lưu.

## 3. Smart EMR

Dùng chung ngoại trú/BANT/nội trú; quản trị bật tham số `signEmr = 1` trước.

- **Bàn giao:** Hồ sơ bệnh án → EMR - Bàn giao → chọn bệnh nhân đủ điều kiện → Tổng hợp (đỏ chưa ký đủ, đen ký đủ) → kiểm tra, nhập Phân loại bệnh án/Ghi chú → Bàn giao → ký số bàn giao; xem chi tiết lượt, hủy bàn giao khi chưa duyệt.
- **Duyệt nhận:** EMR - Duyệt nhận → chọn phiếu tổng hợp đã bàn giao → chọn bệnh nhân → kiểm tra → Lưu trữ → nhập thông tin lưu trữ → Cập nhật → chọn hồ sơ đã lưu trữ → Ký nhận. Đã duyệt nhận chỉ bước duyệt lãnh đạo mới từ chối được.
- **Duyệt lãnh đạo:** EMR - Duyệt lãnh đạo → chọn phiếu đã duyệt nhận → kiểm tra lưu trữ/hồ sơ → Duyệt lãnh đạo đơn vị → ký số. Đã duyệt lãnh đạo chỉ bước con dấu mới từ chối được.
- **Duyệt con dấu:** EMR - Duyệt con dấu → chọn phiếu đã duyệt lãnh đạo → kiểm tra → Duyệt đóng dấu. Văn thư Từ chối: bệnh nhân về form Bàn giao trạng thái Từ chối, toàn bộ chữ ký con dấu/lãnh đạo/người nhận/người giao tự hủy.
- Mượn trả, Giám định: tài liệu ghi đang cập nhật tính năng. Sao lưu tại chỗ, nhúng EMR cũ: chuyên gia hạ tầng/quản trị.

## 4. Ký số báo cáo TT12

- **PDF:** Báo cáo và tra cứu → Báo cáo v2 → chọn Báo cáo 01/BH TT12 HHN hoặc 02/BH TT12 HHN → từ ngày đến ngày → Xem báo cáo → Ký số báo cáo → chọn báo cáo tháng/quý/năm → Khởi và ký; vai trò sau vào Báo cáo và tra cứu → Ký số → chọn báo cáo đã khởi tạo → Ký số → chọn vai trò → hoàn tất.
- **XML:** Viện phí và bảo hiểm → Ký số và xuất danh mục BHYT → chọn Loại hồ sơ → Tổng hợp số liệu → chọn thông tin → Tổng hợp số liệu → Tìm kiếm → chọn một hồ sơ TT12 → Ký số.

## 5. Phiếu scan EMR

- **Tạo:** EMR - Bàn giao → chọn bệnh nhân → Scan Phiếu → Tải lên từ thiết bị/Kết nối máy scan/Kết nối scan mobile → phân loại phiếu bệnh án điện tử → gán signmark → hoàn tất signmark và SAO Y BẢN CHÍNH → xem danh sách phiếu scan.
- **Ký nhân viên:** chọn phiếu scan → Ký số → chọn vai trò → hoàn tất. **Ký bệnh nhân:** chọn vai trò Bệnh nhân → quét vân tay trực tiếp trên thiết bị → Xác nhận → hoàn tất.
- **Hủy từng cấp:** Hủy ký tại vai trò mình có quyền, ngược trình tự đã ký, cấp cao xuống thấp, tuần tự thời gian; người ký mới hủy được, ủy quyền cả người ký và người ủy quyền hủy được; ký nhiều chữ ký cùng cấp một lượt phải hủy hết của mình trong cấp. **Hủy tổng:** Hủy tất cả chữ ký, chỉ người tham gia ký thuộc cấp ký cuối cùng mới thấy/dùng được.

## 6. Ký thủ công XML check-in, XML130

Viện phí và bảo hiểm → Gửi bảo hiểm theo danh sách → từ ngày đến ngày, tùy chọn khác → Tìm kiếm → chọn bệnh nhân → **Ký checkin** cho XML check-in, **Ký XML tổng** cho XML130 → kiểm tra trạng thái. Khác cấu hình ủy quyền tự động gửi check-in khi Bắt đầu khám.

## 7. Vân tay hàng loạt phiếu ký bệnh nhân

Form ký số tập trung (ngoại trú/nội trú/BANT/form khác) → nút biểu tượng ký số vân tay bệnh nhân → bệnh nhân xem phiếu ký của mình → chọn phiếu → Ký số hàng loạt → quét vân tay trực tiếp trên thiết bị → Xác nhận → nhấn cảnh báo hoàn tất để bệnh nhân xem phiếu đã ký.

## 8. Ký duyệt nhanh lãnh đạo đơn vị

Hồ sơ bệnh án → Ký duyệt nhanh → lọc Khoa, Trạng thái Chưa ký, Mẫu phiếu, Vai trò Lãnh đạo đơn vị, Phân hệ, Từ–Đến ngày, Loại ngày, Bệnh nhân → Tìm kiếm → duyệt xem từng phiếu, tích phiếu đúng vào danh sách chờ ký → Hoàn tất duyệt → kiểm tra số lượng → Ký số hàng loạt → chờ ký lần lượt → nhấn cảnh báo xem phiếu đã ký, duyệt các tab. Hủy: Trạng thái Đã ký → Tìm kiếm → chọn phiếu → Hủy ký hàng loạt, phiếu mất khỏi danh sách đã ký.

## 9. Ký số tập trung đơn thuốc chưa ký và lỗi không có lượt ký khả dụng (1.9.51-test)

Chi tiết tại `docs/HDSD-KY-SO-TAP-TRUNG-DON-THUOC.md`: Danh sách khám bệnh → tìm tên/mã bệnh nhân → đúng dòng/lượt khám → biểu tượng Ký số tập trung cuối dòng hoặc nút Ký số tập trung thanh công cụ → nhóm phiếu bên trái (Giấy nghỉ hưởng BHXH/Bảng kê chi phí/Giấy ra viện/Đơn thuốc/Phiếu chỉ định XN/Phiếu chỉ định công khám/Phiếu khám bệnh, trạng thái/ngày tạo/người tạo, đáy Phiếu/Đã ký/Đã hoàn tất ký số) → nhóm Đơn thuốc chọn phiếu chưa ký → xem phiếu, In phiếu, lịch sử ký/cấp ký → Ký số → form ĐĂNG NHẬP SMARTCA bên phải, bác sĩ nhập tài khoản/mật khẩu trực tiếp trên HIS, Đăng nhập → xác nhận ký → kiểm tra Đã ký/Đã hoàn tất ký số; nhiều phiếu ký từng phiếu. Lỗi Hiện tại bạn không có lượt ký khả dụng: kiểm tra cấp ký phiếu, Admin gán chức danh ký đúng vai trò, Hồ sơ cá nhân tab Chức danh ký số Cập nhật/kết nối chứng thư/Lưu cấu hình, đăng nhập lại, chọn vai trò có thể ký rồi ký; vẫn lỗi báo Admin nguyên văn đã che dữ liệu bệnh nhân. Rà intent 1.9.50 và phần thiếu căn cứ cũng ghi ở file trên, mục III.
