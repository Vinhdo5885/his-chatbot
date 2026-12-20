# HDSD VNPT HIS Mobile (His 4.0, cho người mới)

> Nguồn: tài liệu người dùng gửi 20/12/2026 “HƯỚNG DẪN SỬ DỤNG VNPT HIS MOBILE”.
> Mobile là ứng dụng web tại đường dẫn **/mobile/** của hệ thống HIS4, cài lên màn hình chính như app (PWA). Dùng **chính tài khoản HIS4** như bản web.
> **Nguyên tắc cấu hình:** mobile không có cấu hình nghiệp vụ riêng. Tài khoản, phân quyền, khoa/phòng, luồng ký số, mẫu phiếu, mẫu báo cáo, danh mục đều dùng chung cấu hình bản web. Muốn đổi hành vi mobile thì cấu hình trên web. Chỉ màn **Cài đặt** là tùy chọn riêng của thiết bị.
> Dashboard và Thông báo hiện là màn hình “đang hoàn thiện”, chưa có dữ liệu.

## 0. Chuẩn bị

**Bước 1.** Thiết bị Android/iOS, trình duyệt Chrome (Android) hoặc Safari (iOS) bản mới, bật JavaScript, cho phép lưu trữ trang web.
**Bước 2.** Mạng truy cập được máy chủ HIS4; chạy thật bắt buộc **HTTPS** (cài PWA và cập nhật tự động chỉ hoạt động trên HTTPS).
**Bước 3.** Tài khoản HIS4 đã phân quyền khoa/phòng làm việc. Muốn ký số: tài khoản đã cấu hình phương thức ký (SmartCA/MySign...) và được gán vai trò trong luồng ký trên web.

## 1. Cài ứng dụng lên màn hình chính

**Android (Chrome):**
**Bước 1.** Mở địa chỉ `https://<tên miền HIS>/mobile/`.
**Bước 2.** Bấm **Cài ứng dụng** khi trình duyệt hiện nút này (hoặc Cài đặt → Cài ứng dụng), rồi xác nhận.
**Bước 3.** Kiểm tra biểu tượng **HIS** trên màn hình chính; trong Cài đặt hiện “Ứng dụng đã được cài đặt”.

**iPhone/iPad (Safari):**
**Bước 1.** Mở địa chỉ `/mobile/` bằng Safari (Safari không hiện nút Cài ứng dụng).
**Bước 2.** Bấm biểu tượng **Chia sẻ → Thêm vào Màn hình chính**.

*Cập nhật:* app tự kiểm tra bản mới khi mở và 30 phút/lần; hiện “Đã có phiên bản mới của ứng dụng” thì bấm **Cập nhật** (hoặc dấu X để sau). Kiểm tra thủ công: Cài đặt → Kiểm tra cập nhật. Mất mạng app vẫn mở được khung ứng dụng nhưng không xem được dữ liệu bệnh nhân.

## 2. Đăng nhập và thiết lập khoa phòng

**Bước 1.** Mở ứng dụng, nhập **Tên đăng nhập** và **Mật khẩu** tài khoản HIS4 như bản web (bấm biểu tượng con mắt để xem lại mật khẩu mình vừa gõ). Không gửi mật khẩu qua chat.
**Bước 2.** Bấm **Đăng nhập**. Sai thông tin sẽ báo “Tên đăng nhập hoặc mật khẩu không chính xác”.
**Bước 3.** Màn **Thiết lập khoa phòng**: tài khoản quản trị vùng chọn thêm **Cơ sở y tế** (đổi cơ sở sẽ cấp lại phiên và xóa khoa/phòng đã chọn).
**Bước 4.** Chọn **Khoa** (có ô tìm kiếm), chạm thẻ **Phòng làm việc** muốn chọn (thẻ có dấu tích). Khoa chưa có phòng sẽ hiện “Khoa chưa có phòng làm việc”.
**Bước 5.** Bấm **Vào hệ thống** để mở màn KCB. Phòng đã chọn là mặc định cho bộ lọc danh sách bệnh nhân và gửi kèm khi duyệt mổ.
**Bước 6.** Đổi vị trí làm việc sau này: **Cài đặt → Khoa làm việc** (hoặc Phòng làm việc).

*Bố cục:* thanh điều hướng dưới có 5 mục Báo cáo, Dashboard, KCB, Thông báo, Cài đặt. Kéo màn hình xuống để tải lại dữ liệu. Mất mạng sẽ hiện dải “Mất kết nối mạng. Dữ liệu bệnh nhân có thể chưa được cập nhật.”

## 3. Khám chữa bệnh (KCB): danh sách và hồ sơ bệnh nhân

Màn KCB có 4 phân hệ: **Khám ngoại trú, Điều trị ngoại trú, Điều trị nội trú, Duyệt mổ**.

### 3.1. Danh sách khám ngoại trú

**Bước 1.** Mở **KCB → Khám ngoại trú**: danh sách tự tải bệnh nhân **hôm nay** tại **phòng đang làm việc**, mới nhất ở trên, mỗi lần 50 bệnh nhân; bấm **Tải thêm bệnh nhân** để xem tiếp.
**Bước 2.** Bấm biểu tượng **phễu lọc** khi cần đổi điều kiện: Từ ngày–đến ngày, Phòng khám, Mã bệnh án/mã bệnh nhân, Trạng thái.
**Bước 3.** Bấm **Tìm kiếm** để áp dụng, **Đặt lại** để về mặc định. Bộ lọc được giữ khi quay lại từ hồ sơ.

### 3.2. Danh sách điều trị ngoại trú / nội trú

**Bước 1.** Mở phân hệ tương ứng: tải hồ sơ thuộc phòng đang làm việc, tối đa **50 hồ sơ mới nhất**, không lọc ngày mặc định.
**Bước 2.** Không thấy người bệnh thì mở bộ lọc: Phòng điều trị, Mã bệnh án/mã bệnh nhân, Loại ngày tìm kiếm (Ngày vào viện/N ra viện + khoảng thời gian), Trạng thái.
**Bước 3.** Đọc thẻ bệnh nhân: họ tên, đối tượng, Mã BA, Mã BN, trạng thái; màu viền trái: đỏ = chờ khám/chờ nhập khoa, vàng = đang khám/điều trị, xanh dương = điều trị kết hợp, xanh lá = kết thúc. Chạm thẻ để mở hồ sơ.

### 3.3. Hồ sơ bệnh nhân, tab HSBA: xem, ký số, scan phiếu

**Bước 1.** Chạm thẻ bệnh nhân; kiểm tra phần đầu: mã bệnh án, họ tên, đối tượng, ngày sinh/tuổi/giới, khoa–phòng, chẩn đoán. Chạm thanh tiêu đề để thu gọn/mở lại.
**Bước 2.** Chọn tab cần xem: **HSBA** luôn có; **Chức năng sống** chỉ bệnh nhân điều trị nội trú/ngoại trú; các tab phiếu chỉ định (Xét nghiệm, CĐHA, PTTT, Công khám, Tờ điều trị, Thuốc, Vật tư...) chỉ hiện khi có ít nhất 1 phiếu.
**Bước 3.** Tab HSBA: phiếu nhóm theo loại, chấm đỏ = chưa ký, vàng = chưa ký đủ, xanh = đã ký đầy đủ.
**Bước 4.** **Xem phiếu:** chạm phiếu hoặc bấm Xem phiếu để mở bản PDF/scan.
**Bước 5.** **Ký số:** chỉ hiện khi phiếu chưa ký đủ; hệ thống lấy vai trò còn thiếu theo luồng ký cấu hình trên web (không xác định được vai trò thì mặc định bác sĩ), xác thực ký giống bản web. Ký xong kéo xuống tải lại kiểm tra trạng thái.
**Bước 6.** **Scan phiếu:** nút ở góc phải tiêu đề tab HSBA, chụp/chọn ảnh phiếu giấy đưa vào HSBA; lưu xong danh sách tự tải lại.
**Bước 7.** Tab phiếu chỉ định: chạm phiếu mở chi tiết (xét nghiệm có kết quả hiện “Đã có KQ”; CĐHA bấm **Xem ảnh** mở DICOM nếu có); biểu tượng bút mở mẫu in để xem/ký số.

### 3.4. Ghi nhận chức năng sống

**Bước 1.** Mở tab **Chức năng sống** (chỉ điều trị nội trú/ngoại trú), bấm **Ghi nhận mới**.
**Bước 2.** Kiểm tra **Thời gian đo**, nhập chỉ số có đo: mạch, nhiệt độ, nhịp thở, HA tâm thu/tâm trương, cân nặng, ghi chú. Không bắt buộc đủ tất cả.
**Bước 3.** Bấm **Ghi nhận chức năng sống**; thành công báo “Đã ghi nhận chức năng sống.”
*Lưu ý:* báo “Không đủ thông tin hành chính để ghi nhận chức năng sống.” là hồ sơ thiếu thông tin tiếp nhận/khám/khoa, kiểm tra lại trên bản web.

## 4. Duyệt mổ

**Bước 1.** Mở **KCB → Duyệt mổ**: danh sách phiếu mổ tất cả khoa, mỗi lần 50 phiếu, nhãn **Chờ duyệt/Đã duyệt**. Lọc bằng phễu: Mã BA/BN/số phiếu, loại ngày, khoa yêu cầu, phòng mổ, trạng thái.
**Bước 2.** Trên thẻ phiếu bấm **Duyệt mổ** (phiếu đã duyệt bấm **Xem chi tiết duyệt mổ**, chỉ xem).
**Bước 3.** Kiểm tra thông tin người bệnh, chẩn đoán, kỹ thuật (lấy từ phiếu chỉ định, không sửa được).
**Bước 4.** Nhập **Thời gian mổ dự kiến**, **Thời gian kết thúc mổ dự kiến** (phải ≥ thời gian mổ dự kiến), **Thời gian khám mê dự kiến**, chọn **Phòng mổ**, nhập **Tóm tắt mổ** (tối đa 2000 ký tự).
**Bước 5.** **Thông tin Ekip mổ:** mỗi nhân sự chọn Vai trò và Nhân sự; **Thêm nhân sự** để thêm dòng, biểu tượng xóa để bỏ dòng.
**Bước 6.** Thông tin liên quan (không bắt buộc): phiếu hội chẩn, bác sĩ hội chẩn, bác sĩ tăng cường.
**Bước 7.** Bấm **Xác nhận duyệt mổ**, đồng ý hộp thoại xác nhận; thành công báo “Đã duyệt mổ thành công.”
*Lưu ý:* mobile chưa có hủy duyệt; cần hủy thực hiện trên bản web.

## 5. Báo cáo

**Bước 1.** Mở **Báo cáo** ở thanh điều hướng: chỉ gồm báo cáo đang hoạt động và được phép hiển thị theo cấu hình Quản lý báo cáo trên web.
**Bước 2.** Tìm bằng ô **Tìm theo mã hoặc tên báo cáo**, chạm báo cáo cần xem, nhập điều kiện theo form động cấu hình trên web.
**Bước 3.** Chọn thao tác: **Xem báo cáo** (PDF trên màn hình), **In báo cáo** (tải PDF/Excel/Word/A3/A4/A5), **Ký số báo cáo** (chọn kỳ Năm/Quý/Tháng), **Xuất data**.
*Lưu ý:* báo “Form báo cáo chưa được cấu hình” hoặc không thấy báo cáo là do cấu hình Quản lý báo cáo trên web (chưa có form/ngừng hoạt động/bị ẩn), không sửa được trên mobile.

## 6. Cài đặt và bảo mật

- Cài đặt gồm: Khoa/Phòng làm việc, Cài ứng dụng, Kiểm tra cập nhật, Trạng thái kết nối, Nhận thông báo/Âm thanh, Chế độ hiển thị, Chữ kích thước lớn, Hỗ trợ kỹ thuật, **Đăng xuất**.
- Thiết bị chỉ lưu phiên đăng nhập, thông tin người dùng, khoa/phòng, bệnh nhân vừa mở, bộ lọc, tùy chọn giao diện; **không lưu mật khẩu**, bộ nhớ đệm không chứa dữ liệu bệnh nhân.
- Dùng chung thiết bị: luôn **Đăng xuất** sau khi dùng (xóa toàn bộ dữ liệu lưu trên thiết bị). Thiết bị cá nhân đặt khóa màn hình. Chỉ triển khai HTTPS.

## 7. Xử lý sự cố thường gặp

| Hiện tượng | Xử lý |
|---|---|
| Không đăng nhập được | Kiểm tra tài khoản trên web + mạng; vẫn lỗi báo kỹ thuật kiểm tra máy chủ |
| “Token đã hết hạn” / “Bạn chưa đăng nhập” | Cài đặt → Đăng xuất, đăng nhập lại |
| “Bạn không có quyền truy cập vào chức năng này” | Phân quyền tài khoản trên bản web |
| Không có khoa/phòng để chọn | Gán khoa/phòng cho tài khoản, kiểm tra danh mục tổ chức trên web |
| Danh sách bệnh nhân trống | Bộ lọc sai phòng/ngày hoặc ngoài 50 hồ sơ mới nhất: Đặt lại bộ lọc / tìm theo mã |
| Không thấy tab Chức năng sống | Bệnh nhân khám ngoại trú thì không có tab này |
| Không thấy nút Ký số | Phiếu đã ký đầy đủ, bấm Xem phiếu |
| Ký số không thành công | Cấu hình phương thức ký + vai trò luồng ký trên web |
| Báo cáo thiếu/form chưa cấu hình | Cấu hình Quản lý báo cáo trên web |
| Không thấy nút Cài ứng dụng | iOS dùng Chia sẻ → Thêm vào Màn hình chính; kiểm tra HTTPS/đã cài |
| Giao diện thiếu phông/biểu tượng | Mở kết nối tới máy chủ tài nguyên dùng chung |

## 8. Tài liệu còn thiếu

1. Ảnh chụp màn hình thật từng màn Mobile (tài liệu gốc còn chỗ “[Chèn ảnh]”).
2. Dashboard/Thông báo khi hết “đang hoàn thiện”.
3. Hướng dẫn cấu hình trên web cho luồng ký số/mẫu báo cáo/scan phiếu chi tiết theo từng đơn vị.
