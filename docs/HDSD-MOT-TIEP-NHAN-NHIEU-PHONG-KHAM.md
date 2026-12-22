# HDSD một lần tiếp nhận hiện nhiều phòng khám

Ca kiểm chứng thật tối 21/12/2026: tiếp nhận 1 lần nhưng Danh sách tiếp nhận hiện 3 dòng Chờ khám ở Phòng khám bệnh, Y học cổ truyền và Nội tổng hợp. Người dùng duyệt đưa kịch bản này vào kho His 4.0 ngày 21/12/2026, bản 1.9.62-test.

## Dấu hiệu nhận biết

- Các dòng trùng Mã BA, trùng thời gian tiếp nhận, chỉ khác cột Phòng, cùng trạng thái Chờ khám.
- Đây là nhiều phiếu công khám của cùng một lượt, không phải nhiều bệnh án hay nhiều lượt điều trị.
- Ví dụ đã gặp: BA00000201 tiếp nhận 21/12/2026 18:50:44 hiện 3 dòng, 1 mã điều trị nhưng 3 phiếu công khám.

## Nguyên nhân

Hệ thống sinh phiếu công khám cho phòng khám đã chọn lúc tiếp nhận cộng các Phòng thực hiện đã tích trong cấu hình công khám. Ca TYT.1899: chọn phòng Nội tổng hợp, công khám lại tích thêm Phòng khám bệnh và Y học cổ truyền nên sinh 3 phiếu, hiện 3 dòng.

Lưu ý: công khám thông thường không tích chọn các phòng tại tab Phòng thực hiện; tab này chỉ hỗ trợ cho công khám Khám sức khỏe. Dịch vụ CLS vẫn phải gán Khoa thực hiện và Phòng thực hiện mới chỉ định được, không bỏ tích phòng của dịch vụ CLS theo ca công khám này.

## Cách xử lý

**Bước 1.** Vào Danh mục → Danh mục dịch vụ → Danh mục dịch vụ, lọc Loại dịch vụ là Công khám, mở đúng công khám đang dùng lúc tiếp nhận, ví dụ TYT.1899 - Khám bệnh tại Trạm Y tế xã và đơn vị tương đương.

**Bước 2.** Mở tab Phòng thực hiện, bỏ tích các phòng thừa; muốn 1 lần tiếp nhận chỉ hiện 1 phòng thì công khám thông thường không để tích phòng thừa tại tab này.

**Bước 3.** Bấm Cập nhật, chờ hệ thống báo cập nhật thành công.

**Bước 4.** Mở lại đúng công khám, kiểm tra tab Phòng thực hiện cả các trang phân trang, không còn phòng nào bị tích thừa.

**Bước 5.** Tiếp nhận thử một bệnh nhân TEST mới, chọn 1 phòng khám, lưu rồi kiểm tra Danh sách tiếp nhận chỉ hiện 1 dòng đúng phòng đó và chỉ sinh 1 phiếu công khám. Ca kiểm chứng BA00000202 chọn Nội tổng hợp đã đạt 1 dòng, 1 phiếu.

## Bệnh án cũ đã sinh nhiều dòng

- Sửa cấu hình chỉ ngăn ca mới; bệnh án cũ BA00000201 không tự mất 3 dòng đã sinh.
- Xóa bệnh án cũ bị chặn nguyên văn: “BN có phát sinh khám thêm phòng. Không thể xóa!”.
- Xóa phiếu từng phiếu bị mờ vì phiếu Đã gửi phiếu.
- Đổi CHUYENPHONGKHAM.xoaChoKham 0→1, lưu và đăng nhập lại vẫn không gỡ được khám thêm phòng hay phiếu đã gửi.
- Ghi mã BA, các phòng, số phiếu và nguyên văn thông báo, nhờ quản trị/nhà cung cấp gỡ khám thêm phòng và các phiếu công khám đã gửi bằng công cụ quản trị. Không thu phí, không vào khám giả để hủy.

Xem thêm phần xóa/hủy lượt tiếp nhận Chờ khám không khám tại `HDSD-XOA-HUY-TIEP-NHAN-CHO-KHAM.md`.
