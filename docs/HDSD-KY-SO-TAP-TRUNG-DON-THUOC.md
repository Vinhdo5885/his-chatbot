# HDSD ký số tập trung đơn thuốc chưa ký và lỗi không có lượt ký khả dụng — His 4.0

Nguồn: màn hình thật người dùng chỉ ngày 21/12/2026 (Danh sách khám bệnh, biểu tượng/nút Ký số tập trung, danh sách phiếu theo nhóm bên trái, form ĐĂNG NHẬP SMARTCA bên phải) và các tài liệu ký số đã có trong kho (`docs/HDSD-CAU-HINH-KY-SO.md`, `docs/HDSD-ADMIN-PHAN-QUYEN-CHUC-VU-KY-SO-TAI-KHOAN.md`, `docs/HDSD-KY-SO-DANH-MUC-TT12.md` phần tab Chức danh ký số). Không ghi dữ liệu bệnh nhân, tên người, tài khoản hay giá trị nào trong ảnh màn hình vào tài liệu, kho hay test. Mật khẩu, PIN SmartCA chỉ nhập trực tiếp trên form HIS, không gửi qua chat.

Intent: `ky-so-tap-trung-don-thuoc-chua-ky`, `loi-khong-co-luot-ky-kha-dung` (1.9.51-test). Câu mẫu: "tìm bệnh nhân ký phiếu chưa ký", "bn khám rồi ký đơn ở đâu", "ký số tập trung", "không có lượt ký khả dụng" và bản không dấu.

## I. Ký đơn thuốc chưa ký qua Ký số tập trung

**Bước 1.** Vào Ngoại trú → Khám bệnh để mở Danh sách khám bệnh.

**Bước 2.** Tìm bệnh nhân theo tên hoặc mã bệnh nhân, chọn đúng dòng, đúng lượt khám cần ký; đối chiếu họ tên, mã bệnh nhân và lượt khám trên dòng đã chọn.

**Bước 3.** Bấm biểu tượng **Ký số tập trung** ở cuối dòng bệnh nhân; nếu thanh công cụ có nút **Ký số tập trung** thì chọn đúng dòng trước rồi bấm nút đó.

**Bước 4.** Màn hình Ký số tập trung hiện danh sách phiếu bên trái theo nhóm: Giấy nghỉ hưởng BHXH, Bảng kê chi phí, Giấy ra viện, Đơn thuốc, Phiếu chỉ định XN, Phiếu chỉ định công khám, Phiếu khám bệnh. Mỗi phiếu xem trạng thái, ngày tạo, người tạo; đáy màn hình đối chiếu **Phiếu / Đã ký / Đã hoàn tất ký số**.

**Bước 5.** Mở nhóm **Đơn thuốc**, chọn phiếu đơn thuốc chưa ký của đúng lượt khám. Nhiều phiếu chưa ký thì ký từng phiếu một.

**Bước 6.** Xem phiếu trước khi ký: mở xem nội dung phiếu, bấm **In phiếu** khi cần đối chiếu bản in, xem lịch sử ký và cấp ký; kiểm tra đúng bệnh nhân, đúng phiếu, đúng đơn thuốc và nội dung đơn. Sai nội dung thì dừng, không ký, sửa ở chức năng kê đơn theo quy trình đơn vị trước.

**Bước 7.** Bấm **Ký số** trên phiếu đang chọn.

**Bước 8.** Form **ĐĂNG NHẬP SMARTCA** hiện bên phải: bác sĩ tự nhập tài khoản, mật khẩu SmartCA trực tiếp trên form HIS, bấm **Đăng nhập**.

**Bước 9.** Xác nhận ký khi HIS yêu cầu, chờ thông báo kết quả.

**Bước 10.** Kiểm tra phiếu chuyển **Đã ký** và đáy màn hình hiện **Đã hoàn tất ký số**; chưa thấy hai dấu hiệu này thì chưa coi là ký xong. Còn phiếu chưa ký khác thì chọn tiếp từng phiếu trong nhóm Đơn thuốc, lặp lại từ bước xem phiếu.

*Lưu ý: khác ký toa ngay lúc kê bằng **Lưu và ký số** ở Chỉ định thuốc vật tư (intent `h005-ky-so-toa-thuoc`); Ký số tập trung dùng khi bệnh nhân đã khám, đơn đã lưu và cần tìm phiếu chưa ký để ký tiếp. Khác ký vân tay hàng loạt phiếu ký bệnh nhân và khác ký, đẩy cổng KSK 2062.*

## II. Lỗi "Hiện tại bạn không có lượt ký khả dụng"

Kèm cảnh báo kiểm tra vai trò ký, chữ ký. Nguyên nhân thường gặp: tài khoản chưa được gán hoặc chưa kích hoạt chức danh ký phù hợp cấp ký của phiếu, hoặc chức danh ký chưa kết nối chứng thư số. Khác lỗi hết lượt gói SmartCA 65000 (liên hệ SmartCA gia hạn).

**Bước 1.** Dừng ký, đọc nguyên văn thông báo và cảnh báo vai trò ký, chữ ký.

**Bước 2.** Kiểm tra cấp ký của phiếu: ở màn hình Ký số tập trung mở phiếu, xem lịch sử ký, cấp ký để biết phiếu đang chờ vai trò, cấp ký nào; đối chiếu chức danh ký của mình.

**Bước 3.** Nhờ Admin gán chức danh ký đúng vai trò: Quản trị hệ thống → Quản lý nhân viên, chọn đúng nhân viên, bổ sung/gán chức danh ký đúng vai trò cấp ký; tab **Người dùng** chọn đúng tài khoản, **Sửa**, kiểm tra phạm vi chức năng, chức vụ, vai trò được phép ký, **Lưu**.

**Bước 4.** Người ký đăng nhập đúng tài khoản, bấm tên user → **Hồ sơ cá nhân** → tab **Chức danh ký số**, nhấn **Cập nhật**.

**Bước 5.** Nhập tài khoản chứng thư số trực tiếp trên HIS, bấm **Kết nối chứng thư** hoặc nút **Kết nối** theo nhãn thật trên form, kiểm tra đúng chức danh, vai trò, nhấn **Lưu cấu hình**.

**Bước 6.** Đăng xuất, đăng nhập lại tài khoản ký.

**Bước 7.** Vào lại Danh sách khám bệnh → Ký số tập trung đúng bệnh nhân, chọn đúng phiếu chưa ký, chọn vai trò có thể ký đúng cấp ký, bấm **Ký số**, đăng nhập SmartCA trên form HIS, xác nhận ký.

**Bước 8.** Kiểm tra **Đã ký / Đã hoàn tất ký số**. Vẫn lỗi: ghi nguyên văn thông báo đã che dữ liệu bệnh nhân, kèm loại phiếu, cấp ký đang chờ, thời điểm lỗi, báo Admin kiểm tra gán chức danh, kích hoạt và kết nối chứng thư. Chỉ ký bằng đúng vai trò, cấp ký của mình.

## III. Rà intent ký số/Admin/HĐĐT của 1.9.50-test (làm trong 1.9.51-test)

Đã rà các intent mới/thuộc nhóm ký số, Admin, hóa đơn điện tử: phân quyền chức vụ ký số, chức danh ký số, lỗi SmartCA, lỗi USB token, liên thông KSK 2062 (cấu hình, ký/đẩy cổng), Smart EMR (bàn giao, duyệt nhận, duyệt lãnh đạo/con dấu), báo cáo TT12 PDF/XML, phiếu scan (tạo, ký, hủy), XML check-in/XML130 thủ công, vân tay hàng loạt, ký duyệt nhanh, 11 intent `hddt-*`, ủy quyền tự động check-in, SmartCA eSeal/cơ bản, Mysign, danh mục TT12 (quy trình, import, quyền, ký/xuất XML), bảng kê 697 (nhân viên, bệnh nhân vân tay, hủy), ZKTeco, ký số toa thuốc.

Kết quả: phần lớn đã đủ Bước 1, 2... gồm menu, nút, trường, kiểm tra kết quả và lỗi thường gặp. Chỗ còn mỏng đã bổ sung trong 1.9.51-test:

- `admin-hmis-chuc-danh-ky-so`: từ 3 bước cụt thành tìm nhân viên, thêm chức danh khớp biểu mẫu, Lưu/mở lại, tab Người dùng, Hồ sơ cá nhân tab Chức danh ký số kết nối chứng thư, ký thử, rà lỗi không hiện chức danh/không có lượt ký.
- `smart-emr-duyet-nhan-luu-tru`: điều kiện đã bàn giao, chọn phiếu tổng hợp, bệnh nhân, Lưu trữ, Cập nhật, chỉ Ký nhận khi lưu trữ thành công, lỗi không thấy phiếu.
- `ky-so-bao-cao-tt12-xml`: tách Tổng hợp số liệu, Tìm kiếm, kiểm tra loại hồ sơ/kỳ, trạng thái ký, lỗi không thấy hồ sơ/vai trò.
- `ky-so-phieu-scan`, `tao-phieu-scan-emr`: xem phiếu/signmark trước ký, kiểm tra đủ chữ ký từng vai trò, phân loại sai, sai bệnh nhân thì dừng.
- `ky-so-smartca-co-ban-tai-khoan`: mở lại kiểm tra cấu hình, ký thử, lỗi không lấy được danh sách chứng thư.
- `ky-so-danh-muc-tt12-ky-xuat-xml`: điều kiện import + Tạo hồ sơ ký số, đối chiếu mẫu/kỳ, kiểm tra XML, sai dữ liệu không gửi.
- `hddt-thay-the`: tách bước gỡ duyệt/Hủy điều chỉnh thay thế và bước sửa, thu lại phiếu chờ thành hai bước riêng.
- `loi-ky-so-usb-token-anh-chu-ky`: thêm ký thử lại một phiếu, kiểm tra Đã ký, ghi nguyên văn lỗi khi báo hỗ trợ.
- `admin-hmis-phan-quyen-chuc-vu-ky-so`: thêm nhánh ký thử báo không có lượt ký khả dụng, rà chức danh và kết nối chứng thư.
- `h005-ky-so-toa-thuoc`: thêm đường Ký số tập trung khi đơn đã lưu, khám xong mới ký phiếu chưa ký.

### Thiếu căn cứ, ghi nội bộ, không bịa vào kho

- Tên trường, nút thêm chức danh trong form Quản lý nhân viên: tài liệu chỉ ghi nguyên tắc thêm chức danh đúng chức danh được phân ở biểu mẫu; kho chỉ dẫn đọc nhãn thật trên form.
- Tên từng trường thông tin lưu trữ Smart EMR và từng tùy chọn thông tin tổng hợp XML TT12: tài liệu không liệt kê; kho chỉ dẫn nhập/chọn theo nhãn thật trên form.
- Chi tiết trường form thêm phiếu thu, hóa đơn (`admin-hmis-phieu-thu-hoa-don`): chỉ có trong hình minh họa, đã ghi thiếu từ trước, giữ nguyên.
- Nhãn nút kết nối chứng thư ở tab Chức danh ký số: tài liệu TT12 ghi **Kết nối**, màn hình người dùng chỉ ghi kết nối chứng thư; kho viết cả hai cách gọi kèm "theo nhãn thật trên form", chờ nghiệm thu HIS thật xác nhận nhãn chính xác.
- Intent chung cũ `ky-so`, `huy-ky-so` (ký, hủy ký phiếu khám ở Tiếp nhận) vẫn ngắn; không thuộc đợt 1.9.50 nên không sửa trong đợt này, câu ký phiếu chưa ký sau khám đã có intent Ký số tập trung riêng ở trên.
