# BỔ SUNG HDSD HIS 4.0 — từ Gemini Notebook (2026-12-22)

> Nguồn: notebook “Tài liệu hướng dẫn sử dụng HIS4.0”, 142 nguồn (130 nguồn trong 13 nhóm + 12 nguồn ngoài nhóm), chế độ chỉ xem — không tải/xuất được file gốc (.md/.docx), nội dung lấy bằng cách mở đọc từng nguồn và trích yếu. File này là bản tổng hợp phần **mới** sau đối chiếu, không phải bản sao nguyên văn tài liệu gốc.
>
> Đối chiếu với HDSD/FAQ hiện có tại `his-ai-support/docs`: HDSD DMS VNPT HIS4.0 UM 1.0.0 (31.974 dòng, 1.634 tiêu đề, 489 mục chức năng: 399 người dùng cuối / 90 Admin), ngân hàng FAQ 946 câu (2.839 cách hỏi), tổng hợp NotebookLM 2026-12-14 (18 phân hệ) và các file chuyên đề khám bệnh, điều trị ngoại trú, CLS/PACS, cấu hình HMIS, XML/BHXH, dược liên thông, bệnh án dài ngày, dashboard.
>
> Quy tắc: không sửa code chatbot, không push Git, không tự gán version. Phân loại bắt buộc: **[Người dùng cuối]** trả lời mặc định; **[Admin-Cấu hình]** chỉ sau Admin Authenticator; **[Tham chiếu]** văn bản/chuẩn, trích dẫn khi cần; **[Nội bộ]** triển khai/vận hành, không đưa cho người dùng cuối.

## 1. Tổng kết số liệu

| Đợt đọc | Phạm vi | Nguồn | Kết quả đối chiếu |
|---|---|---:|---|
| Đợt 1 | 12 nguồn ngoài nhóm (FAQ các bản, HDSD bổ sung lần 6, Cẩm nang HMIS4, Hỏi đáp chi tiết, Quy trình giá chênh lệch) | 12 | **4 nguồn phân biệt** có nội dung mới: bộ FAQ 453 câu (bản 20261218 v3), HDSD bổ sung lần 6, Cẩm nang HMIS4 168 mục (6 nhóm, 20261113), Quy trình giá chênh lệch. Các bản FAQ v1/v2/bản trùng và Hỏi đáp chi tiết chủ yếu trùng bộ FAQ 453. |
| Đợt 2 | Sổ tay hướng dẫn (21), Viện phí BHYT (17), Khám ngoại trú (10), Cận lâm sàng (6), Dược và Vật tư (7) | 61 | **38 cụm chủ đề mới** ngoài HDSD/FAQ hiện có. |
| Đợt 3 + 4 | Điều trị nội trú (9), Danh mục và Báo cáo (3), Miscellaneous (3), Cấu hình hệ thống (12), Chuẩn dữ liệu (15), Triển khai HIS (17), Hệ thống tích hợp (3), Văn bản Bộ Y Tế (7) | 69 | **29 cụm chủ đề mới**, phần lớn thuộc Admin-Cấu hình / Tham chiếu / Nội bộ. |
| **Tổng** |  | **142** | **~67 cụm bổ sung** (38 + 29) **ngoài bộ FAQ 453 câu** của đợt 1. |

Nhận định chung: notebook không thay thế HDSD DMS/FAQ 946 hiện có; giá trị bổ sung nằm ở (a) bộ FAQ 453 câu mới hơn FAQ hiện hành ở một số chủ đề, (b) 67 cụm chủ đề chưa có hoặc mới có dạng tóm tắt trong kho hiện tại, (c) lớp tài liệu cấu hình/chuẩn/triển khai phục vụ Admin. Phần còn lại trùng lặp, không nạp lại (mục 5).

## 2. Đợt 1 — 4 nguồn phân biệt

### 2.1. Bộ FAQ 453 câu (HIS4_HDSD_FAQ_20261218_v3) — [Người dùng cuối] + một phần [Admin-Cấu hình]
- Ưu tiên nạp: **P0**. Đây là nguồn mới nhất, thay thế các bản FAQ v1/v2 và các bản sao trùng tên trong notebook.
- Cách nạp: đối chiếu từng câu với ngân hàng FAQ 946 hiện có; câu trùng giữ bản hiện hành, câu mới/câu sửa đáp án thì bổ sung kèm ngữ cảnh hỏi. Câu thuộc cấu hình/phân quyền/tham số gắn nhãn Admin, người dùng cuối bị từ chối lịch sự.
- Ngữ cảnh hỏi mẫu: “làm sao để…”, “không … được thì sao”, “báo lỗi … xử lý thế nào” / không dấu: “lam sao de…”, “khong … duoc”, “bao loi … xu ly sao” / viết tắt theo chủ đề (BN, CLS, BHYT, BHXH, HĐĐT, KCB, CDHA, TDCN, XN, SA, DV, DS) / dạng lỗi: chép nguyên văn thông báo lỗi trên màn hình.

### 2.2. HDSD bổ sung lần 6 (HDSD_VNPT_HIS40_bo_sung_lan_6) — [Người dùng cuối] / [Admin-Cấu hình] theo mục
- Ưu tiên nạp: **P0** cho các mục thao tác người dùng cuối; mục cấu hình chuyển nhãn Admin.
- Ngữ cảnh hỏi mẫu: “chức năng … ở đâu”, “các bước …”, “muốn sửa/hủy …” / “chuc nang … o dau”, “cac buoc …” / viết tắt tên phân hệ / dạng lỗi: “không thấy nút …”, “bấm … không có tác dụng”.

### 2.3. Cẩm nang HMIS4 — Kho tri thức cập nhật 6 nhóm, 168 mục (20261113) — [Người dùng cuối] + [Admin-Cấu hình]
- Ưu tiên nạp: **P1**. Dùng làm nguồn đối chiếu chéo cho 6 nhóm nghiệp vụ; mục nào đã có trong DMS/FAQ thì chỉ lấy phần chênh (bước mới, lưu ý mới, lỗi thường gặp mới).
- Ngữ cảnh hỏi mẫu: hỏi theo tình huống nghiệp vụ (“trường hợp … thì làm sao”), hỏi so sánh (“khác nhau giữa … và …”) / không dấu tương ứng / viết tắt nghiệp vụ / dạng lỗi theo thông báo hệ thống.

### 2.4. Quy trình giá chênh lệch — [Người dùng cuối] (viện phí) + [Admin-Cấu hình] (khai báo giá)
- Ưu tiên nạp: **P0** phần thao tác thu/giải thích chênh lệch cho người dùng cuối; phần khai báo danh mục giá gắn Admin.
- Ngữ cảnh hỏi mẫu: “giá chênh lệch là gì”, “thu giá chênh lệch thế nào”, “bệnh nhân hỏi sao phải đóng thêm” / “gia chenh lech la gi”, “thu gia chenh lech sao” / viết tắt: “gia CL”, “chenh gia BHYT” / dạng lỗi: “số tiền chênh lệch không đúng”, “không hiện giá chênh lệch”.

## 3. Đợt 2 — 38 cụm mới (Sổ tay, Viện phí BHYT, Khám ngoại trú, CLS, Dược)

Phân bổ theo nhóm nguồn; mỗi cụm khi nạp phải kèm 4 dạng ngữ cảnh hỏi: có dấu / không dấu / viết tắt / dạng lỗi (nguyên văn thông báo hoặc mô tả hiện tượng). Ưu tiên P0 = nạp trước (người dùng cuối hỏi thường xuyên), P1 = nạp sau, P2 = tham khảo.

### 3.1. Sổ tay hướng dẫn (21 nguồn) — [Người dùng cuối], P0/P1
Cụm bổ sung: quy trình thao tác theo vai trò (tiếp nhận, bác sĩ khám, điều dưỡng, dược, viện phí) dạng sổ tay cầm tay; checklist đầu ca/cuối ca; xử lý tình huống thường gặp tại quầy; tra cứu nhanh phím tắt và thao tác lặp.
- Hỏi mẫu: “quy trình tiếp nhận gồm mấy bước”, “cuối ca cần làm gì”, “phím tắt lưu/tìm bệnh nhân” / “quy trinh tiep nhan may buoc”, “cuoi ca lam gi” / “TNKB”, “F3 tìm BN, F4 lưu, F5 nhập mới” / lỗi: “lưu không được”, “không tìm thấy bệnh nhân”.

### 3.2. Viện phí BHYT (17 nguồn) — [Người dùng cuối], P0
Cụm bổ sung: thanh toán BHYT/dịch vụ, tạm ứng–hoàn ứng, hóa đơn điện tử, duyệt bảo hiểm, xuất XML và sửa lỗi XML sau duyệt, đối soát cuối ngày, giá chênh lệch (nối mục 2.4), chuyển đối tượng thanh toán.
- Hỏi mẫu: “thanh toán BHYT thế nào”, “xuất XML bị lỗi … sửa sao”, “hoàn tạm ứng ở đâu” / “thanh toan BHYT sao”, “xuat XML loi” / “VPI”, “BH”, “HĐĐT”, “XML BHYT” / lỗi: nguyên văn lỗi XML/thanh toán, “đã thanh toán mà vẫn hiện chưa thu”.

### 3.3. Khám ngoại trú (10 nguồn) — [Người dùng cuối], P0
Cụm bổ sung: tiếp nhận–khám–chỉ định CLS–kê thuốc–xử trí–kết thúc khám theo luồng đầy đủ; trạng thái bệnh nhân và biểu tượng màu/cờ; chỉ định dịch vụ CLS và lỗi chưa cấu hình phòng thực hiện; kê thuốc khi còn CLS chưa hoàn thành; bệnh án ngoại trú/điều trị ngoại trú.
- Hỏi mẫu: “chỉ định CLS báo chưa cấu hình phòng thực hiện”, “chưa cho thuốc được”, “bệnh nhân đang ở trạng thái nào” / “chi dinh CLS bao chua cau hinh phong”, “chua ke thuoc duoc” / “CLS”, “CDHA”, “TDCN”, “XN” / lỗi: “Dịch vụ chưa cấu hình phòng thực hiện. Vui lòng kiểm tra lại!”, “Tên thuốc không được để trống!”, “BN có dịch vụ CLS chưa hoàn thành!”.

### 3.4. Cận lâm sàng (6 nguồn) — [Người dùng cuối], P1
Cụm bổ sung: chỉ định–thực hiện–trả kết quả xét nghiệm/CDHA/TDCN; liên thông LIS/RIS/PACS ở mức thao tác người dùng; in/trả kết quả; xử lý phiếu CLS chưa hoàn thành, hủy/hoàn phiếu.
- Hỏi mẫu: “trả kết quả xét nghiệm thế nào”, “phiếu CLS chưa hoàn thành xử lý sao” / “tra ket qua XN”, “phieu CLS chua xong” / “XN”, “SA”, “CT”, “MRI”, “PACS” / lỗi: “chưa có kết quả”, “không in được phiếu kết quả”.

### 3.5. Dược và Vật tư (7 nguồn) — [Người dùng cuối], P0/P1
Cụm bổ sung: nhập–xuất–duyệt phát thuốc ngoại trú, tồn kho và cảnh báo hết thuốc, liên thông dược trạm–điểm trạm ở mức thao tác, kiểm kê, xử lý phiếu lĩnh/trả thuốc.
- Hỏi mẫu: “duyệt phát thuốc ngoại trú thế nào”, “xuất dược BHYT”, “thuốc hết tồn thì sao” / “duyet phat thuoc”, “xuat duoc BHYT” / “DS thuốc”, “kho lẻ BHYT” / lỗi: “không đủ tồn”, “phiếu chưa được duyệt”.

## 4. Đợt 3 + 4 — 29 cụm mới (Nội trú, Danh mục/Báo cáo, Cấu hình, Chuẩn, Triển khai, Tích hợp, Văn bản BYT)

### 4.1. Điều trị nội trú (9 nguồn) — [Người dùng cuối], P1
Cụm bổ sung: nhập viện–điều trị–ra viện, giường/phòng, y lệnh, bệnh án dài ngày, suất ăn/dinh dưỡng ở mức thao tác.
- Hỏi mẫu: “nhập viện thế nào”, “cho ra viện ở đâu”, “đổi giường sao” / “nhap vien sao”, “ra vien o dau” / “BA nội trú”, “HSBA” / lỗi: “chưa kết thúc điều trị”, “không chọn được giường”.

### 4.2. Danh mục và Báo cáo (3 nguồn) — [Người dùng cuối] báo cáo / [Admin-Cấu hình] danh mục, P1
Cụm bổ sung: xem/xuất báo cáo thường dùng; khai báo danh mục dịch vụ/thuốc/phòng thực hiện (Admin).
- Hỏi mẫu: “xuất báo cáo … ở đâu” / “xuat bao cao …” / “BC”, “DS” / lỗi: “báo cáo không có số liệu”. Phần danh mục: chỉ Admin.

### 4.3. Miscellaneous (3 nguồn) — phân loại theo từng mục khi nạp, P2
Chỉ nạp mục xác định rõ đối tượng; mục không rõ nguồn gốc/ghi chú cá nhân thì bỏ, không đưa vào kho.

### 4.4. Cấu hình hệ thống (12 nguồn) — [Admin-Cấu hình], P1 (chỉ Admin)
Cụm bổ sung: cấu hình khoa/phòng thực hiện cho dịch vụ (hộp thoại Khoa thực hiện/Phòng thực hiện 16/16, gán hàng loạt theo bộ lọc “Chưa map khoa phòng TH”), tham số hệ thống, phân quyền/nhóm người dùng, danh mục dùng chung.
- Hỏi mẫu (Admin): “gán phòng thực hiện hàng loạt”, “dịch vụ chưa map khoa phòng” / “gan phong thuc hien hang loat”, “chua map khoa phong” / “DM dịch vụ”, “Khoa phòng TH” / lỗi: “Dịch vụ chưa cấu hình phòng thực hiện”.
- Người dùng cuối hỏi các chủ đề này: từ chối lịch sự, hướng tới quản trị đơn vị/IT.

### 4.5. Chuẩn dữ liệu (15 nguồn) — [Tham chiếu] + [Admin-Cấu hình], P2
Cụm bổ sung: chuẩn mã danh mục, chuẩn XML BHYT, quy định trường dữ liệu bắt buộc. Dùng để giải thích lỗi dữ liệu/XML, không trình bày như hướng dẫn thao tác.
- Hỏi mẫu: “mã … theo chuẩn nào”, “trường … bắt buộc không” / “ma … chuan nao” / “XML”, “DMBYT”, “mã BYT mẫu 21” / lỗi: nguyên văn lỗi kiểm tra dữ liệu.

### 4.6. Triển khai HIS (17 nguồn) — [Nội bộ], không nạp cho người dùng cuối
Tài liệu triển khai/cài đặt/đào tạo dự án. Chỉ dùng làm ngữ cảnh nội bộ cho agent/Admin khi cần; không đưa vào kho trả lời người dùng cuối, không trích link nội bộ, tài khoản, thông tin liên hệ dự án.

### 4.7. Hệ thống tích hợp (3 nguồn) — [Admin-Cấu hình]/[Nội bộ], P2
Liên thông HIS L2–HMIS, LIS/RIS/PACS, dược liên thông ở mức cấu hình/kết nối. Phần thao tác người dùng cuối đã tách ở mục 3.4/3.5; phần kết nối chỉ Admin/Nội bộ.
- Hỏi mẫu (Admin): “mất liên thông … kiểm tra đâu” / “mat lien thong” / “LIS”, “RIS”, “PACS”, “EMR” / lỗi: “không nhận được kết quả từ máy xét nghiệm”.

### 4.8. Văn bản Bộ Y Tế (7 nguồn) — [Tham chiếu], P2
Trích dẫn căn cứ quy định khi trả lời nghiệp vụ (BHYT, giá dịch vụ, hồ sơ bệnh án). Không thay thế hướng dẫn thao tác; khi trích phải ghi tên văn bản, không suy diễn ngoài văn bản.

## 5. Phần trùng — không nạp lại

- Các bản FAQ v1/v2 và bản sao trùng tên của bộ FAQ 20261218: trùng bộ FAQ 453 (mục 2.1), chỉ giữ bản v3.
- HIS4_Hoi_dap_chi_tiet: phần lớn trùng bộ FAQ 453/FAQ 946 hiện có; chỉ lấy câu hỏi thật sự mới khi đối chiếu từng câu.
- Nội dung trùng HDSD DMS UM 1.0.0 (489 mục đã nạp, 399 người dùng cuối / 90 Admin): không nạp lại, chỉ lấy phần chênh bước/lưu ý/lỗi.
- Nội dung trùng ngân hàng FAQ 946 câu và tổng hợp NotebookLM 2026-12-14: giữ bản hiện hành.
- Tài liệu triển khai nội bộ, thông tin đăng nhập/liên hệ/link nội bộ nếu xuất hiện trong nguồn: loại bỏ, không ghi vào kho.

## 6. Thứ tự nạp đề xuất

1. **P0:** bộ FAQ 453 (phần mới), HDSD bổ sung lần 6 (mục người dùng cuối), Quy trình giá chênh lệch, cụm Viện phí BHYT, Khám ngoại trú (gồm lỗi phòng thực hiện/kê thuốc khi CLS chưa xong), Dược duyệt phát thuốc.
2. **P1:** Cẩm nang HMIS4 168 mục (phần chênh), Sổ tay theo vai trò, CLS trả kết quả, Nội trú, Báo cáo, cấu hình Admin (khoa/phòng thực hiện hàng loạt).
3. **P2:** Chuẩn dữ liệu, Văn bản BYT (tham chiếu), tích hợp (Admin), Miscellaneous đã lọc.
4. **Không nạp:** phần trùng mục 5 và tài liệu triển khai nội bộ cho người dùng cuối.

Mỗi cụm khi nạp vào kho phải có: tiêu đề, phân loại [Người dùng cuối]/[Admin-Cấu hình]/[Tham chiếu]/[Nội bộ], menu/đường dẫn chức năng nếu xác minh được trên HIS thật (menu không thấy thì ghi “chưa xác minh”, không bịa), các bước dạng `- Bước 1:`, `- Bước 2:`, và ngữ cảnh hỏi 4 dạng (có dấu/không dấu/viết tắt/dạng lỗi). Sau nạp cần chạy kiểm thử câu hỏi có dấu/không dấu/viết tắt và ca Admin bị từ chối ở chế độ người dùng cuối trước khi coi là xong.
