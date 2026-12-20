# HDSD đẩy HOC — XML KCB, KSK, BMTE (His 4.0, cho người mới)

> Nguồn: tài liệu người dùng gửi 20/12/2026 “HIS4.0-TÀI LIỆU HƯỚNG DẪN ĐẨY HOC”.
> **Bảo mật:** tài liệu gốc có chứa thông tin đăng nhập API dạng rõ. HDSD này chỉ ghi **tên** cấu hình, không chép giá trị. Giá trị thật do quản trị/HOC cấp, nhập trực tiếp trên màn hình cấu hình, không gửi qua chat/tài liệu. Nếu giá trị trong tài liệu gốc là thật, cần rà soát đổi/thu hồi.
> Đẩy đơn thuốc lên HOC: tài liệu ghi **đang phát triển** — chưa hướng dẫn thao tác, không tự thử nút gần giống.

## 0. Chuẩn bị trước khi đẩy (mọi loại)

**Bước 1.** Đăng nhập tài khoản có quyền cấu hình nghiệp vụ / duyệt bảo hiểm / gửi bảo hiểm theo phân quyền đơn vị.
**Bước 2.** Xác định đúng loại dữ liệu sắp đẩy: XML khám chữa bệnh (KCB), khám sức khỏe (KSK) hay sức khỏe bà mẹ trẻ em (BMTE). Mỗi loại cấu hình và menu khác nhau, không dùng lẫn.
**Bước 3.** Kiểm tra hồ sơ đã hoàn tất nghiệp vụ trước đó (khám/kết thúc/duyệt bảo hiểm với XML KCB; phiếu KSK/BMTE đã nhập đủ). Hồ sơ chưa duyệt/chưa đủ thông tin thì xử lý nghiệp vụ trước, không đẩy để “thử”.
**Bước 4.** Ghi lại mã hồ sơ/phiếu và khoảng ngày sắp lọc để đối chiếu kết quả gửi và tra cứu lại.

*Dấu hiệu đúng:* vào được menu của đúng loại dữ liệu, lọc thấy đúng hồ sơ cần đẩy.
*Lỗi thường gặp:* không thấy menu = chưa cấp quyền chức năng; lọc không thấy hồ sơ = sai khoảng ngày/trạng thái duyệt/khoa phòng đang thiết lập.

## 1. Cấu hình và đẩy XML khám chữa bệnh lên cổng HOC

### 1.1. Cấu hình (quản trị)

**Bước 1.** Vào màn hình **Cấu hình nghiệp vụ**.
**Bước 2.** Tìm nhóm cấu hình cha **LIEN_THONG_HOC**.
**Bước 3.** Kiểm tra các cấu hình con sau (chỉ tên, giá trị do HOC/quản trị cấp):
- `hocDongBoXml` — bật/tắt đồng bộ XML qua HOC (1 bật, 0 tắt).
- `hocScheduleJob` — bật/tắt đồng bộ bằng lịch tự động (schedule job).
- `hocClientId`, `hocUsername`, `hocPassword` — thông tin đăng nhập API cổng HOC (nhập trực tiếp, không chép ra tài liệu/chat).
- `hocUri4750` — đường API gửi hồ sơ XML sang HOC.
**Bước 4.** Sửa xong bấm **Lưu** theo nhãn thật trên màn hình, rồi đăng nhập lại trước khi đẩy thử.
**Bước 5.** Đẩy thử 1 hồ sơ TEST/đã duyệt trước, kiểm tra kết quả rồi mới đẩy hàng loạt.

*Lưu ý:* bật lịch tự động (`hocScheduleJob`) thì hồ sơ có thể tự đồng bộ theo lịch; vẫn phải kiểm tra log/kết quả, không coi “đã bật lịch” là đã gửi thành công.

### 1.2. Đẩy XML KCB

**Bước 1.** Vào **Viện phí & bảo hiểm → Duyệt bảo hiểm**, kiểm tra hồ sơ đã duyệt bảo hiểm.
**Bước 2.** Vào **Viện phí & bảo hiểm → Gửi bảo hiểm theo danh sách**.
**Bước 3.** Chọn **Từ ngày – Đến ngày**, nhấn **Tìm kiếm**.
**Bước 4.** Tích chọn đúng hồ sơ cần gửi, đối chiếu mã hồ sơ/bệnh nhân/ngày khám trước khi gửi.
**Bước 5.** Nhấn **Gửi HOC** theo nhãn thật trên màn hình.
**Bước 6.** Đọc thông báo kết quả gửi HOC, ghi lại **transactionID** nếu hệ thống hiện.
**Bước 7.** Tra cứu lại hồ sơ tại site HOC theo transactionID (trang tra cứu 4750 của cổng dữ liệu y tế; đăng nhập bằng tài khoản HOC của đơn vị do HOC cấp, không dùng tài khoản HIS).
**Bước 8.** Hồ sơ lỗi: ghi nguyên văn thông báo/mã lỗi, kiểm tra lại cấu hình mục 1.1 và trạng thái duyệt hồ sơ, sửa xong mới gửi lại đúng hồ sơ lỗi, không gửi trùng hồ sơ đã thành công.

## 2. Cấu hình và đẩy dữ liệu KSK lên cổng HOC

### 2.1. Cấu hình (quản trị)

**Bước 1.** Đăng nhập tài khoản quản trị/cấu hình nghiệp vụ.
**Bước 2.** Vào **Cấu hình nghiệp vụ**, tìm tham số **LIEN_THONG_KSK_HOC**.
**Bước 3.** Kiểm tra các cấu hình con (chỉ tên): `kskHocUrlDomain`, `kskHocUriPush`, `kskHocLoginUrl`, `kskHocClientId`, `kskHocUsername`, `kskHocPassword`, `kskHocGrantType`, `hocDongBoXml`.
**Bước 4.** Cập nhật nếu cần, **Lưu**, rồi **đăng nhập lại** trước khi đẩy.
**Bước 5.** Nhớ quy tắc cờ `hocDongBoXml`: **= 1 chỉ đẩy cổng HOC; = 0 chỉ đẩy cổng BYT**. Đổi cờ là đổi đích gửi, phải chốt với quản trị trước.

### 2.2. Đẩy phiếu KSK

**Bước 1.** Hoàn tất quy trình khám sức khỏe và nhập phiếu KSK theo HDSD KSK của đơn vị trước.
**Bước 2.** Vào **Viện phí và bảo hiểm → Quản lý kết nối liên thông dữ liệu sức khoẻ**.
**Bước 3.** Tìm phiếu cần đẩy theo bộ lọc hệ thống hỗ trợ (mã phiếu/ngày/tên bệnh nhân).
**Bước 4.** Chọn đúng phiếu khám sức khoẻ, kiểm tra lại thông tin phiếu và bệnh nhân.
**Bước 5.** Nhấn nút đẩy dữ liệu theo nhãn thật trên màn hình.
**Bước 6.** Theo dõi thông báo thành công/thất bại. Lỗi thì kiểm tra lại cấu hình mục 2.1 và thông tin phiếu/bệnh nhân đã chọn, sửa xong đẩy lại.

## 3. Cấu hình và đẩy dữ liệu SK BMTE lên cổng HOC

### 3.1. Cấu hình (quản trị)

**Bước 1.** Vào **Cấu hình hệ thống → Cấu hình nghiệp vụ**.
**Bước 2.** Tìm cấu hình cha **LIEN_THONG_HOC**, kiểm tra:
- `bmteGuiCongHoc`: **0** = không gửi HOC, chỉ gửi cổng BMTE; **1** = chỉ gửi HOC, không gửi cổng BMTE; **2** = gửi đồng thời cả HOC và BMTE.
- `hocUriBmte` — đường API gửi BMTE sang HOC.
**Bước 3.** Chọn đúng giá trị theo quyết định của đơn vị (gửi 1 cổng hay 2 cổng là quyết định nghiệp vụ, không tự đổi), Lưu và đăng nhập lại.

### 3.2. Đẩy BMTE

**Bước 1.** Hoàn tất khám và nhập phiếu thông tin BMTE theo HDSD BMTE của đơn vị.
**Bước 2.** Vào **Viện phí và bản kê → Quản lý liên thông BMTE** (đọc đúng nhãn menu thật trên màn hình, tài liệu gốc ghi kèm “bổ sung các thông tin gửi HOC”).
**Bước 3.** Bổ sung đủ thông tin gửi HOC còn thiếu trên phiếu, lọc/chọn đúng phiếu.
**Bước 4.** Đẩy/gửi theo nhãn nút thật, đọc thông báo kết quả, ghi mã lỗi nguyên văn nếu thất bại.
**Bước 5.** Đối chiếu đích gửi theo `bmteGuiCongHoc` đã cấu hình: chỉ BMTE, chỉ HOC, hay cả hai.

## 4. Đẩy đơn thuốc lên HOC

Tài liệu gốc ghi **đang phát triển**. Chưa có quy trình chính thức trong tài liệu đã nhận: không tự đẩy thử, không bấm nút gần giống. Cần tài liệu/bản cập nhật chính thức khi chức năng sẵn sàng.

## 5. Lỗi thường gặp và cách xử lý

| Hiện tượng | Kiểm tra |
|---|---|
| Không thấy menu Gửi HOC / Quản lý kết nối liên thông | Quyền chức năng của tài khoản; đúng nhóm menu Viện phí & bảo hiểm |
| Lọc không thấy hồ sơ/phiếu | Khoảng ngày, trạng thái duyệt, khoa/phòng đang thiết lập, mã hồ sơ |
| Gửi báo lỗi đăng nhập/token | Cấu hình client/username/password HOC do quản trị nhập lại trực tiếp; không gửi mật khẩu qua chat |
| Đẩy KSK nhưng dữ liệu đi cổng BYT (hoặc ngược lại) | Cờ `hocDongBoXml` (1 = HOC, 0 = BYT) |
| BMTE chỉ tới 1 cổng | `bmteGuiCongHoc` đang 0/1 thay vì 2 |
| Gửi thành công nhưng tra cứu không thấy | Tra đúng transactionID, đúng tài khoản HOC của đơn vị, chờ đồng bộ rồi tra lại |

## 6. Tài liệu còn thiếu

1. Quy trình KSK chi tiết (tài liệu gốc chỉ dẫn link ngoài, chưa nhận file).
2. Quy trình nhập phiếu BMTE chi tiết (tài liệu gốc chỉ dẫn link ngoài, chưa nhận file).
3. Đẩy đơn thuốc HOC khi hết “đang phát triển”.
4. Bảng mã lỗi HOC và cách xử lý từng mã.
5. Ảnh chụp màn hình thật các menu/nút Gửi HOC, Quản lý kết nối liên thông, Quản lý liên thông BMTE để chèn HDSD có hình.
