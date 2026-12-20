# HDSD Quản lý phiếu in / Báo cáo V2 — bản sạch tóm tắt

Nguồn: file HTML hướng dẫn Báo cáo & Phiếu in VNPT HIS 4.0 người dùng gửi 20/12/2026 (58 mục, 7 chương, ảnh staging bằng tài khoản root). Đây là bản tóm tắt thao tác; chưa nghiệm thu trên HIS thật của đơn vị, nút thiếu thường do quyền root/phạm vi. Không ghi đè HDSD Dashboard động, kiểm kê mẫu báo cáo hay template bảng kê đã có.

## 1. Quyền: root và theo phạm vi
- Root: thêm/sửa/xóa mã trong Danh mục phiếu in/báo cáo, tạo mã báo cáo mới, chọn Phạm vi chung/tỉnh, sửa mẫu chung, đánh dấu Mặc định.
- Không root: Tạo báo cáo → Mở báo cáo đã có, tạo/cập nhật biểu mẫu + Form trong phạm vi tỉnh nếu được cấp quyền; thiếu nút Thêm/Tạo báo cáo mới thì nhờ root tạo mã trước.
- Quyền xem = đơn vị đăng nhập + Ẩn/hiện + quyền nhóm + ngoại lệ user. Bàn giao phải thử bằng tài khoản nhóm dùng thật.

## 2. Người dùng thường: xem, xuất, so sánh báo cáo
Bước 1. Chọn nhóm báo cáo hoặc Tất cả, nhập mã/tên rồi Enter; cấu hình vừa đổi thì Làm mới danh sách báo cáo.
Bước 2. Bấm tên báo cáo/mẫu, kiểm tra mẫu + phiên bản, chọn Từ ngày–Đến ngày, điền trường dấu sao và bộ lọc.
Bước 3. Xem báo cáo, đối chiếu tên/kỳ/số liệu; Xem toàn màn hình nếu cần. Dòng Mẫu xem trước = đang xem mẫu minh họa.
Bước 4. Xuất báo cáo: PDF, Excel XLSX, XLSX không phân trang, Word DOCX; in In PDF A3/A4/A5 đúng khổ; có Xuất XML/Ký số báo cáo thì chọn tương ứng, ký xong kiểm tra file.
Bước 5. So sánh báo cáo: báo cáo hiện tại vào khung A, khung B Chọn báo cáo / biểu mẫu, Sao chép điều kiện A sang B nếu khả dụng, Xem cả hai.
Bước 6. Giải thích báo cáo (dấu hỏi): Cách chọn và tính dữ liệu, Bộ lọc được hỗ trợ, ý nghĩa chỉ tiêu.

## 3. Thêm mới báo cáo (trình tạo)
Bước 1. Chuẩn bị mã/tên/nhóm/bước quy trình/đơn vị/bộ lọc, service XML đã triển khai hoặc dataset truy vấn được, cột + cách tính + người kiểm số.
Bước 2. Riêng báo cáo → Tạo báo cáo → Tạo báo cáo mới (root) hoặc Mở báo cáo đã có; nhập Mã/Tên, trùng mã thì mở bản đã có hoặc đổi mã theo quy ước; chọn Loại, Bước quy trình, Phạm vi, Tiếp tục.
Bước 3. Nguồn: Service XML Report / Dataset Report / Dataset Dashboard; chọn service hoặc nguồn + mẫu dataset + phiên bản, kiểm metadata/trường/bộ lọc nguồn.
Bước 4. Biểu mẫu JRXML: rà mã/tên/phiên bản/phạm vi, khổ + hướng giấy, bộ lọc kỳ; Sinh JRXML và mở editor hoặc Upload / thay JRXML; chỉnh nhãn/độ rộng/định dạng/thứ tự cột trước khi sinh.
Bước 5. Editor: Thiết kế chỉnh vị trí/thuộc tính, Mã JRXML chỉnh trực tiếp, Xem trước, Cấu hình trang; Lưu & đồng bộ là lưu nháp, chưa phải lưu báo cáo.
Bước 6. Form tham số: Mã/Tên form, khoảng ngày mặc định, Gợi ý lại form từ nguồn, Thêm field sửa mã/loại/mặc định/bắt buộc/nguồn lựa chọn, Preview.
Bước 7. Tổng kết đối chiếu mã/mẫu/JRXML/nguồn/phạm vi/phiên bản/form, Xem trước biểu mẫu + Xem trước form và báo cáo với bộ lọc kiểm thử, Lưu báo cáo, biểu mẫu và form, chờ Hoàn thành.
Bước 8. Cấu hình sử dụng rà mẫu/form áp dụng; Xem báo cáo bằng tài khoản mục tiêu chạy đúng kỳ kiểm thử mới bàn giao.

## 4. Thêm mới phiếu in
Bước 1. Xác định màn nghiệp vụ + nút In gọi phiếu, mã phiếu, bước quy trình, mẫu JRXML/HTML, khổ giấy, nguồn dữ liệu; hỏi nhóm tích hợp mã phiếu nút in truyền.
Bước 2. Danh mục phiếu in/báo cáo → Thêm (root), mã + tên, Loại báo cáo = Nhóm phiếu in, Bước quy trình, Banner Key nếu dùng banner, Hoạt động, Lưu (F4), tìm lại mã.
Bước 3. Service XML: Danh mục service Xml tìm Mã Service XML dùng lại trước; thêm mới chọn Mã Service (Common/Billing/Pharmacy theo thực tế), Mã Service XML, Tên Service, Hoạt động, Lưu (F4). Chưa có service trả dữ liệu thì phối hợp nhóm nguồn, không tự bịa.
Bước 4. Danh mục biểu mẫu tạo mẫu liên kết mã phiếu, chi tiết phiên bản, loại biểu mẫu + nguồn XML, tải tệp Jasper/HTML, kiểm file.
Bước 5. Cấu hình sử dụng tìm mã phiếu → Cấu hình biểu mẫu chọn mẫu/phiên bản, xem trước, lưu. Phiếu in cột Form = Không áp dụng.
Bước 6. Xem trước: Xem PDF rà bố cục, Xem trước với dữ liệu XML đối chiếu trường, In PDF A3/A4/A5; rồi in thử đúng nút In phân hệ với hồ sơ kiểm thử, kiểm trường dữ liệu/tên mẫu/vị trí ký/số trang. Nút in chưa nối mã mới thì chuyển yêu cầu tích hợp.

## 5. Quản lý từng chức năng
- Điều hướng: Tìm kiếm danh mục hoặc Ctrl+K; Cấu hình sử dụng mặc định, menu Chung phiếu in/báo cáo, Riêng phiếu in, Riêng báo cáo; Tìm cấu hình theo mã/tên/loại.
- Danh mục biểu mẫu: lọc mã template/mã báo cáo/phạm vi/trạng thái; tạo thông tin biểu mẫu (liên kết mã, Hoạt động, Lưu F4) rồi Chi tiết thêm tệp/phiên bản; quản lý phiên bản, tải Jasper/HTML.
- Cấu hình sử dụng: Cấu hình biểu mẫu đổi mẫu/phiên bản, Cấu hình form áp Form lọc (kiểm trường/mặc định/khoảng ngày ở Xem trước form, Lưu, mở lại báo cáo xác nhận).
- Danh mục Banner: khai banner, đặt thời gian hiệu lực, Hoạt động, Lưu (F4), chọn Banner Key ở danh mục phiếu in/báo cáo.
- Tổng quan theo quy trình: chọn bước, lọc Phiếu in/Báo cáo, tìm mã/tên, Toàn quy trình; Cấu hình nhanh chọn phiếu/báo cáo + mẫu + phiên bản theo quyền, xem trước trước lưu.
- Biểu mẫu dataset, Danh mục API (tạo/sửa/ngừng cần root; người thiết kế Form chọn API đã khai), Danh mục Form (Thêm: Mã Báo Cáo, Mã Form, Tên Form, Phạm Vi, Preview, Lưu F4, chọn trong Cấu hình sử dụng).
- Ẩn hiện báo cáo: tìm mã/tên, đổi ô Hiển thị từng dòng, Lưu cấu hình, kiểm lại Xem báo cáo; chưa có cấu hình riêng thì báo cáo Hoạt động hiện ở lớp chung.
- Phân quyền báo cáo theo nhóm: Phân quyền báo cáo → Theo nhóm người dùng, chọn nhóm, tìm mã, rà Trạng thái chung/Cấp cho nhóm, Cấp/Bỏ kết quả lọc sau khi kiểm phạm vi.
- Ngoại lệ user: chọn tài khoản, đọc Theo nhóm/Ngoại lệ user/Kết quả, chọn Kế thừa nhóm/Cho phép/Ẩn, Lưu ngoại lệ, kiểm đồng thời trạng thái chung + quyền hiệu lực.
- Phân quyền đơn vị: ánh xạ schema–đơn vị, sửa/xóa cần đối chiếu đúng dòng.
- Cài đặt báo cáo: đổi Giá trị của đơn vị từng tham số rồi lưu cùng dòng (vd Kiểu danh sách xem báo cáo). Thống kê lượt in (mỗi render thành công 1 lượt gồm xem + xuất), Thống kê dung lượng lọc cụm/tỉnh/đơn vị/mức dùng/tình trạng.

## 6. Cập nhật mẫu đang dùng, mẫu test, sửa/ngừng
Bước 1. Lấy mã báo cáo/phiếu từ lần in/chạy thật bằng DevTools hoặc Minie BugSnap: mở đúng màn, Clear request cũ, bấm In/Xem báo cáo một lần, tìm request /render hoặc /render-report, chép riêng mã. Không gửi toàn bộ request, token hay hồ sơ.
Bước 2. Quản lý báo cáo → Cấu hình sử dụng dán mã Tìm kiếm, đối chiếu Thông tin phiếu in/báo cáo, ghi Mã template/Phiên bản/Phạm vi/Jasper hay HTML. Tắt quy tắc header test khi đối chiếu mẫu thật.
Bước 3. Danh mục biểu mẫu lọc Mã template + Mã báo cáo/Phạm vi, chọn đúng Báo cáo liên kết, Chi tiết đúng phiên bản/định dạng, thay tệp, xem trước, lưu, in/chạy lại ở phân hệ.
Bước 4. Mẫu test: bật header his4-report-test (mẫu test theo mã + phạm vi tỉnh), Cập nhật biểu mẫu test, in kiểm thử kiểm request có header + bản in đổi đúng, xong tắt/xóa quy tắc, áp bộ tệp đã đạt vào mẫu thật, in lại chế độ thường.
Bước 5. Sửa danh mục/API/service XML/Banner: ghi thông tin trước sửa, kiểm nơi tham chiếu, lưu xong kiểm Cấu hình sử dụng + chạy/in thật + Form/mẫu phụ thuộc.
Bước 6. Ngừng dùng: chỉ đổi ai thấy thì dùng Ẩn hiện/Phân quyền trước khi xóa; bản ghi đang dùng chọn thay thế + kiểm hoạt động trước ngừng; dataset kiểm báo cáo tham chiếu chuyển phiên bản thay thế.

## 7. Không tìm thấy báo cáo/nút
Kiểm theo thứ tự: đúng đơn vị đăng nhập, báo cáo Hoạt động, Ẩn/hiện lớp chung, quyền nhóm, ngoại lệ user, Làm mới danh sách; thiếu Thêm/Tạo mới là thiếu root; thiếu Lưu mẫu/Form là phạm vi tỉnh/quyền cấp. Ghi mã, phiên bản, phạm vi, bộ lọc kiểm thử, kết quả mong đợi, tài khoản/nhóm đã thử khi bàn giao hỗ trợ.
