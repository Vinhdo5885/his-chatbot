# HDSD Tích hợp LIS / RIS-PACS / DPIS và đẩy đơn thuốc quốc gia

> Nguồn: tài liệu người dùng gửi 20/12/2026. Chỉ ghi tên tham số, không chép tài khoản/mật khẩu/client secret/token/mã cơ sở của đơn vị vào chat hay tài liệu; quản trị/kỹ thuật nhập trên màn hình chính thức. Phần DPIS và đơn thuốc quốc gia nằm cuối file gốc, gom vào đây, không tạo HDSD trùng.

## 1. Chuẩn bị chung LIS/RIS
Bước 1. Trao đổi đội LIS/RIS: khởi tạo site, đồng bộ nhân viên/tài khoản HIS, danh sách khoa phòng thực hiện, danh mục xét nghiệm/CĐHA, danh mục máy, tham số phía LIS/RIS.
Bước 2. HIS chỉ định đúng phòng thực hiện; phiếu hiện bên LIS/RIS để thực hiện. Cập nhật hành chính bên HIS đồng bộ sang LIS/RIS gồm họ tên, giới tính, tuổi, BHYT, địa chỉ, điện thoại, chẩn đoán/bác sĩ/khoa phòng chỉ định, phòng thực hiện, thời gian chỉ định.
Bước 3. Phòng dùng LIS/RIS: bên HIS chỉ xem/in phiếu hoặc xem phiếu đã ký, thao tác sửa dữ liệu bị khóa; sửa kết quả thực hiện bên LIS/RIS rồi duyệt/gửi lại.

## 2. LIS xét nghiệm
- Tham số: `KET_NOI_LIS > lisConnectionType` 0 không kết nối, 4 kết nối bất đồng bộ; `XET_NGHIEM > phongThucHienLIS` danh sách mã phòng LIS, 0 không áp dụng, lấy mã phòng ở Danh mục → Quản lý phòng, cấu hình sai phòng chỉ định không qua LIS; `XET_NGHIEM > hienthiTriSoBT` 0 lấy trị số bình thường danh mục HIS4, 1 lấy từ LIS trả về, LIS trống quay về HIS4.
- Luồng: chỉ định xét nghiệm HIS → phiếu qua LIS → LIS thực hiện, **Duyệt phiếu** gửi kết quả về HIS gồm trạng thái Đã thực hiện, thời gian lấy mẫu/thực hiện/trả kết quả, kết quả, chỉ số bình thường, máy, người thực hiện/trả.
- Điều chỉnh: LIS **Hủy duyệt** đưa HIS về Đang thực hiện, cập nhật kết quả, Duyệt phiếu lại cập nhật HIS.
- Ký số LIS: cấu hình ký bên LIS, Duyệt kết quả → Ký số, phiếu ký đồng bộ HIS, HIS bấm **In ký số**; ký hết hiện Đã ký, ký chưa hết hiện đồng hồ cát. Hủy duyệt bên LIS hủy cả ký và duyệt, HIS về Đang thực hiện.
- Lấy kết quả thủ công: nút **Lấy kết quả VNPT LIS** trong Khác ở trạng thái Đang TH/Đã TH khi lisConnectionType=4. MSG3090 LIS chưa duyệt; MSG3091 đã lấy trước đó hỏi ghi đè; MSG3092 đã ký số phải hủy ký/duyệt lại LIS trước; MSG107 thành công, MSG761 không thành công. Đã duyệt bảo hiểm: `XET_NGHIEM > duyetBHChanSuaThoiGian` 1 chặn MSG493, 0 hỏi xác nhận MSG3096.
- Sửa thời gian HIS đồng bộ LIS khi lisConnectionType=4: MSG2950 thành công, lỗi hiện nguyên văn LIS trả về. Tài liệu lưu ý không hướng dẫn đơn vị tự thao tác tính năng này nếu gặp lỗi, báo tỉnh/kỹ thuật.

## 3. RIS/PACS chẩn đoán hình ảnh
- Tham số: `CHAN_DOAN_HINH_ANH > risConnectionType` 0 không kết nối, 4 HL7 FHIR; `phongThucHienRIS` danh sách mã phòng RIS, 0 không áp dụng; nhóm `HL7_FHIR_R4` gồm url, username, password, clientId, clientSecret, fhirBaseUrl, authType do kỹ thuật nhập trực tiếp. Test kết nối RIS/LIS sau cấu hình.
- Luồng: chỉ định CĐHA HIS → phiếu qua RIS → RIS **Lưu và Gửi kết quả về HIS** gồm trạng thái, thời gian thực hiện/trả, mô tả/kết luận/ghi chú, máy, người trả/đọc, kỹ thuật viên.
- Điều chỉnh: RIS Hủy gửi kết quả về HIS đưa HIS về Đang thực hiện, cập nhật, Duyệt phiếu/gửi lại.
- Ký số RIS: không tích Không ký, Lưu và Gửi kết quả về HIS ký và đồng bộ phiếu ký, HIS **In ký số**; ký chưa hết đồng hồ cát. Hủy duyệt RIS hủy cả phiếu ký.
- Lấy kết quả thủ công: **Lấy kết quả VNPT RIS** trong Khác khi risConnectionType=4, trạng thái Đang TH/Đã TH, gồm ảnh DICOM. MSG3093 RIS chưa duyệt; MSG3094 đã lấy hỏi ghi đè; MSG3095 đã ký số phải hủy ký/duyệt lại RIS; MSG107/MSG761 thành công/thất bại; duyệt bảo hiểm chặn theo `CHAN_DOAN_HINH_ANH > duyetBHChanSuaThoiGian`.
- Sửa thời gian HIS đồng bộ RIS: MSG2972 thành công, MSG2973 không thành công kèm lỗi RIS; không tự thao tác khi lỗi, báo kỹ thuật.

## 4. DPIS giải phẫu bệnh (kỹ thuật)
- Cấu hình nhóm KET_NOI_LIS: dpisEnabled, dpisBaseUrl, dpisUsername, dpisPassword, phongThucHienDPIS, dpisCaseTypeMapping. Mã dịch vụ không ánh xạ case_type thì không tạo case gửi DPIS. 8 nhóm: FLUORESCENCE, IHC, FISH, FNA, HE_STAINING, HISTOPATHOLOGY, PAP, SPECIAL_STAINING.
- Luồng HIS gửi phiếu DPIS qua hàng đợi Outbox, lỗi 4xx/5xx thử lại tối đa 3 lần, scheduler 5 giây; DPIS callback trạng thái PROCESSING/COMPLETED/CANCELLED và callback kết quả kèm kết luận, bác sĩ duyệt, PDF, viewer slide, ảnh.
- Kiểm tra kết nối bằng API kiểm tra DPIS sau cấu hình; lỗi chưa cấu hình tài khoản/mật khẩu báo kỹ thuật, không gửi secret qua chat. Chi tiết endpoint/trường API dành lập trình viên tích hợp, không hướng dẫn người dùng thường tự gọi.

## 5. Đẩy cổng đơn thuốc quốc gia và gói kê nhanh CLS
- Tham số `KB_CHIDINHTVT > dtdtDayCongDTQG` ngoại trú/BANT: 0 không dùng, 1 đẩy khi lưu đơn, 2 nút đẩy riêng. `dtdtDayCongDTQGNoiTru` nội trú: 0 không dùng, 1 nút đẩy riêng.
- Nhóm `DON_THUOC_DIEN_TU`: dungTkChung 1 tài khoản chung, 0 theo bác sĩ; urlGuiDonThuoc, maCoSoKcbLienThong/maCoSoKCB theo site liên thông của đơn vị; tài khoản chung hoặc từng bác sĩ do quản trị nhập trực tiếp, không chép vào chat. Kiểm tra đẩy trên cổng đơn thuốc quốc gia bằng tài khoản đơn vị.
- Gói kê nhanh CLS: nút dấu + cạnh Gói kê nhanh mở Thêm gói kê nhanh, nhập Mã gói/Tên gói, tích dịch vụ (lọc theo nhóm), Lưu; chọn gói để chỉ định danh sách dịch vụ. Quản lý sửa/xóa ở **Danh mục → Danh mục gói kê nhanh**, Sửa mã/tên, Cấu hình DV sửa danh sách dịch vụ.
