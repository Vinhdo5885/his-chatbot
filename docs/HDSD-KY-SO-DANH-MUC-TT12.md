# HDSD quy trình ký số danh mục TT12 (His 4.0)

Nguồn: tài liệu người dùng gửi `11._H__NG_D_N_QUY_TR_NH_K__S__C_C_DM_THEO_TT12_HIS_HMIS.40_.docx.md`, đưa vào bot 1.9.47-test. Không chép secret/giá trị thật.

## 1. Import danh mục TT12
Viện phí và bảo hiểm → Ký số danh mục (Mẫu TT12 BHXH) → tab Import danh mục TT12. Chọn danh mục cần ký XML → Tải file import mẫu → nhập liệu (giữ nguyên 2 dòng dữ liệu mẫu, thêm tiếp dữ liệu cần import) → Uploadfile → Chọn file → Import danh mục → Tạo hồ sơ ký số. Xóa dữ liệu import chỉ khi phiếu chưa tạo dữ liệu ký số hoặc phiếu ký số tương ứng ở trạng thái xóa.

Mẫu 01/DM khoa, phòng, bàn khám, giường bệnh; 02/DM nhân lực y tế; 03/DM thuốc, máu, chế phẩm máu; 04/DM thiết bị y tế (VTYT); 05/DM dịch vụ kỹ thuật; 06/DM trang thiết bị y tế.

## 2. Cấu hình quyền ký số TT12
Quản lý nhân viên → bổ sung chức danh Con dấu gửi BHXH (CON_DAU_DV) cho tài khoản đơn vị. Hồ sơ cá nhân → tab Chức danh ký số → Cập nhật → nhập tài khoản chứng thư số → Kết nối → Lưu Cấu hình để nhận chức danh con dấu đơn vị.

## 3. Ký số và xuất XML kiểm tra
Ký số danh mục (Mẫu TT12 BHXH) → tab Ký số danh mục thông tư 12 → chọn khoảng ngày và mẫu phiếu → Tìm kiếm → chọn phiếu → Ký số → đăng nhập tài khoản ký số và ký (Smart CA V1, Smart CA V2, Mysign Viettel) → chọn bản ghi đã ký → Xuất XML ký số kiểm tra lại dữ liệu.
