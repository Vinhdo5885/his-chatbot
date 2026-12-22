# HDSD xóa/hủy bệnh nhân đã tiếp nhận Chờ khám không khám

Ca kiểm chứng thật tối 21/12/2026: bệnh nhân Viện phí Chờ khám, tiếp nhận xong ra về không khám; một mã BA phát sinh 3 phiếu công khám ở 3 phòng.

## Nguyên tắc

- Bệnh nhân Viện phí chưa thu phí thì chưa vào Khám bệnh được.
- Bệnh nhân không khám thì không thu phí chỉ để vào khám hủy, không khám giả.

## Trường hợp chỉ 1 phòng khám

**Bước 1.** Vào Ngoại trú → Tiếp nhận khám bệnh → tab Danh sách bệnh nhân tiếp nhận.

**Bước 2.** Tìm đúng bệnh nhân/lượt khám, kiểm tra mã BA, đối tượng, phòng khám, trạng thái Chờ khám; kiểm tra đã thu phí, đã khám, đã chỉ định/kê thuốc hay đã duyệt chưa.

**Bước 3.** Nếu chỉ có 1 phòng khám, chưa phát sinh khám thêm phòng, chưa thu phí và chưa khám: chọn đúng dòng, bấm Khác → Xóa bệnh nhân điều trị.

**Bước 4.** Đọc hộp xác nhận, xác nhận xóa, tải lại Danh sách bệnh nhân tiếp nhận kiểm tra dòng đã mất.

## Trường hợp khám thêm nhiều phòng, phiếu trùng phòng khám

Dấu hiệu: cùng một mã BA hiện nhiều dòng/phiếu công khám ở nhiều phòng; bấm Xóa bệnh nhân điều trị báo “BN có phát sinh khám thêm phòng. Không thể xóa!”.

**Bước 1.** Dừng xóa từng dòng ở Danh sách bệnh nhân tiếp nhận.

**Bước 2.** Mở Danh sách phiếu đã chỉ định, kiểm tra các phiếu công khám. Phiếu Đã gửi phiếu thì Xóa phiếu từng phiếu bị mờ.

**Bước 3.** Không dùng Đổi công khám/phòng khám để gỡ phòng; chức năng này chỉ đổi phòng. Thu viện phí khi chưa thu không có nút hủy tiếp nhận.

**Bước 4.** Ghi mã BA, các phòng, số phiếu công khám và nguyên văn thông báo, nhờ quản trị/nhà cung cấp gỡ khám thêm phòng và các phiếu công khám đã gửi bằng công cụ quản trị.

**Bước 5.** Không thu phí, không vào khám giả để hủy.

## Cấu hình xoaChoKham

Danh mục → Cấu hình hệ thống → Cấu hình nghiệp vụ → CHUYENPHONGKHAM → xoaChoKham:

- `0`: hủy khám ở cả Đang khám và Chờ khám.
- `1`: chỉ hủy khám ở Chờ khám.

Đổi cấu hình này, lưu và đăng nhập lại không gỡ được khám thêm phòng hay phiếu công khám Đã gửi phiếu.

## Phòng ngừa ca mới

Công khám thông thường không tích chọn các phòng tại tab Phòng thực hiện (tab này chỉ hỗ trợ công khám Khám sức khỏe), không tích thừa nhiều phòng. Sửa cấu hình Phòng thực hiện chỉ ngăn lượt mới; bệnh án cũ đã sinh nhiều dòng không tự mất. Chi tiết nguyên nhân và cách sửa cấu hình: `HDSD-MOT-TIEP-NHAN-NHIEU-PHONG-KHAM.md`.
