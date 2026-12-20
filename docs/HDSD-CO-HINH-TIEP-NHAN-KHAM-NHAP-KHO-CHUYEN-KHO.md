# HDSD có hình — Tiếp nhận, Khám bệnh, Nhập kho, Chuyển kho (His 4.0)

> Trạng thái: **KHUNG CHỜ ẢNH THẬT**. Chưa có ảnh chụp màn hình thật trong file này. Không dùng ảnh giả, ảnh dựng lại hay ảnh của hệ thống khác. Khi browser chụp xong từng bước, chèn ảnh vào đúng vị trí `ẢNH:` dưới mỗi bước, khoanh/đánh dấu nút cần bấm, che thông tin bệnh nhân thật (chỉ dùng bệnh nhân TEST), rồi đổi trạng thái thành ĐÃ CÓ ẢNH THẬT kèm ngày chụp.
>
> Quy ước tên file ảnh trong `docs/images-hdsd/`: `01-tiep-nhan-buoc-01.png`, `02-kham-benh-buoc-01.png`, `03-nhap-kho-buoc-01.png`, `04-chuyen-kho-buoc-01.png`... Mỗi ảnh một bước, chú thích ghi: nút/trường cần bấm, dấu hiệu đúng sau khi bấm.
>
> Cách đọc cho người mới: mỗi bước chỉ làm một thao tác, nhìn ảnh của bước đó, bấm đúng nút được chú thích, thấy dấu hiệu đúng rồi mới sang bước tiếp.

## Phần 1. Tiếp nhận (gồm chuyển đối tượng hai chiều)

**Bước 1.** Vào Ngoại trú, bấm Tiếp nhận khám bệnh. Dấu hiệu đúng: form tiếp nhận mở.
- ẢNH: `images-hdsd/01-tiep-nhan-buoc-01.png` — CHƯA CÓ ẢNH THẬT. Chú thích cần có: menu Ngoại trú, mục Tiếp nhận khám bệnh.

**Bước 2.** Nhập Họ tên, Ngày sinh, Số CCCD rồi nhấn Enter để hệ thống tra cứu cổng BHXH tự điền. Dấu hiệu đúng: thông tin hành chính/thẻ tự điền.
- ẢNH: `images-hdsd/01-tiep-nhan-buoc-02.png` — CHƯA CÓ ẢNH THẬT. Chú thích: ba trường Họ tên, Ngày sinh, Số CCCD.

**Bước 3.** Kiểm tra thông tin tự điền, nhập Lý do khám, chọn Dịch vụ khám, phòng khám, đối tượng thanh toán. Dấu hiệu đúng: đúng phòng, đúng đối tượng Viện phí/BHYT/Miễn phí.
- ẢNH: `images-hdsd/01-tiep-nhan-buoc-03.png` — CHƯA CÓ ẢNH THẬT. Chú thích: Lý do khám, Dịch vụ khám, Phòng khám, Đối tượng.

**Bước 4.** Bấm Lưu. Dấu hiệu đúng: bệnh nhân vào danh sách chờ khám, có mã bệnh án/mã bệnh nhân.
- ẢNH: `images-hdsd/01-tiep-nhan-buoc-04.png` — CHƯA CÓ ẢNH THẬT. Chú thích: nút Lưu, thông báo thành công.

**Bước 5.** Chuyển Viện phí sang BHYT/Miễn phí: vào Viện phí và bảo hiểm, bấm Chuyển đối tượng, lọc ngày, đối tượng hiện tại Viện phí, đối tượng chuyển BHYT/Miễn phí, tìm đúng bệnh nhân, tích dòng, bấm Chuyển đối tượng. Trẻ em thẻ tạm bấm Kiểm tra: nếu hệ thống tự điền thì đối chiếu giấy tờ; nếu không tự điền/báo loại thẻ tạm không phù hợp thì kiểm tra lại loại thẻ/giấy tờ, nhập theo đúng nhãn thật, không bịa số thẻ.
- ẢNH: `images-hdsd/01-tiep-nhan-buoc-05.png` — CHƯA CÓ ẢNH THẬT. Chú thích: bộ lọc, checkbox dòng, nút Tìm kiếm (F3), nút Chuyển đối tượng, lựa chọn thẻ tạm, nút Kiểm tra.

**Bước 6.** Chuyển ngược BHYT sang Viện phí/Miễn phí: cùng màn Chuyển đối tượng, đối tượng hiện tại BHYT, đối tượng chuyển Viện phí hoặc Miễn phí, tìm đúng bệnh nhân, tích dòng, bấm Chuyển đối tượng, đọc nhãn form xác nhận. Đã duyệt bảo hiểm/đã gửi XML thì dừng, gỡ duyệt theo quyền trước.
- ẢNH: `images-hdsd/01-tiep-nhan-buoc-06.png` — CHƯA CÓ ẢNH THẬT. Chú thích: đối tượng hiện tại BHYT, đối tượng chuyển Viện phí, nút Chuyển đối tượng.

## Phần 2. Khám bệnh

**Bước 1.** Vào Ngoại trú, bấm Khám bệnh, tìm đúng bệnh nhân chờ khám. Dấu hiệu đúng: dòng bệnh nhân đúng họ tên, phòng, đối tượng.
- ẢNH: `images-hdsd/02-kham-benh-buoc-01.png` — CHƯA CÓ ẢNH THẬT. Chú thích: danh sách chờ khám, ô tìm kiếm.

**Bước 2.** Mở lượt khám, nhập khám lâm sàng và chẩn đoán bệnh chính kèm ICD. Dấu hiệu đúng: chẩn đoán hiện trên màn khám.
- ẢNH: `images-hdsd/02-kham-benh-buoc-02.png` — CHƯA CÓ ẢNH THẬT. Chú thích: trường chẩn đoán, mã ICD.

**Bước 3.** Chỉ định CLS nếu cần: bấm Chỉ định dịch vụ CLS, kiểm tra BS chỉ định, chọn dịch vụ có phòng thực hiện, lưu. Dịch vụ báo chưa cấu hình phòng thực hiện thì dừng, báo quản trị.
- ẢNH: `images-hdsd/02-kham-benh-buoc-03.png` — CHƯA CÓ ẢNH THẬT. Chú thích: nút Chỉ định dịch vụ CLS, BS chỉ định, nút Lưu.

**Bước 4.** Kê thuốc: bấm Chỉ định thuốc vật tư, chọn Loại kê, Kho thuốc là kho lẻ BHYT, kiểm tra BS chỉ định, TG chỉ định, TG sử dụng. Dấu hiệu đúng: kho lẻ BHYT và tên bác sĩ hiện.
- ẢNH: `images-hdsd/02-kham-benh-buoc-04.png` — CHƯA CÓ ẢNH THẬT. Chú thích: Loại kê, Kho thuốc, BS chỉ định, TG chỉ định, TG sử dụng.

**Bước 5.** Chọn thuốc đúng ID/mã VT còn tồn kho lẻ, nhập đường dùng, số ngày, SL, cách dùng, thêm dòng, lưu. Dấu hiệu đúng: dòng thuốc trong lưới và thông báo lưu thành công.
- ẢNH: `images-hdsd/02-kham-benh-buoc-05.png` — CHƯA CÓ ẢNH THẬT. Chú thích: ô Tên thuốc, dòng thuốc gợi ý, SL, Cách dùng, nút Lưu.

**Bước 6.** Cấp thuốc: vào Dược, bấm Duyệt phát thuốc ngoại trú, chọn Tên kho là kho lẻ BHYT, tìm đúng phiếu, bấm Duyệt phát. Nút mờ nghĩa là chưa chọn phiếu/chưa đúng trạng thái/không có quyền.
- ẢNH: `images-hdsd/02-kham-benh-buoc-06.png` — CHƯA CÓ ẢNH THẬT. Chú thích: Tên kho, nút Tìm kiếm (F3), nút Duyệt phát.

## Phần 3. Nhập kho

**Bước 1.** Vào Danh mục, bấm Danh mục dược, bấm Danh mục thuốc vật tư, tìm Paracetamol, chọn đúng dòng theo ID/mã VT, hàm lượng, đơn vị.
- ẢNH: `images-hdsd/03-nhap-kho-buoc-01.png` — CHƯA CÓ ẢNH THẬT. Chú thích: ô tìm kiếm, cột ID, mã VT, hàm lượng, đơn vị.

**Bước 2.** Vào Dược, bấm Nhập kho, bấm Nhập xuất thuốc vật tư từ nhà cung cấp, bấm Tạo phiếu nhập kho.
- ẢNH: `images-hdsd/03-nhap-kho-buoc-02.png` — CHƯA CÓ ẢNH THẬT. Chú thích: menu Dược, nút Tạo phiếu nhập kho.

**Bước 3.** Chọn Kho lập là kho chẵn, nhập ngày lập, số chứng từ, ngày chứng từ, chọn Nhà cung cấp.
- ẢNH: `images-hdsd/03-nhap-kho-buoc-03.png` — CHƯA CÓ ẢNH THẬT. Chú thích: Kho lập, Nhà cung cấp, Số chứng từ.

**Bước 4.** Ở ô Mã thuốc chọn Paracetamol đúng ID, nhập số lô, hạn dùng, số lượng, đơn giá.
- ẢNH: `images-hdsd/03-nhap-kho-buoc-04.png` — CHƯA CÓ ẢNH THẬT. Chú thích: ô Mã thuốc, Số lô, Hạn dùng, Số lượng, Đơn giá.

**Bước 5.** Kiểm tra tổng tiền, bấm Lưu phiếu (F4) hoặc Nhập kho luôn. Dấu hiệu đúng: phiếu thành công, kho chẵn có tồn đúng ID.
- ẢNH: `images-hdsd/03-nhap-kho-buoc-05.png` — CHƯA CÓ ẢNH THẬT. Chú thích: Tổng cộng, nút Lưu phiếu, nút Nhập kho luôn.

## Phần 4. Chuyển kho

**Bước 1.** Vào Dược, bấm Điều chuyển giữa các kho, bấm Nhập xuất từ kho khác.
- ẢNH: `images-hdsd/04-chuyen-kho-buoc-01.png` — CHƯA CÓ ẢNH THẬT. Chú thích: menu Điều chuyển giữa các kho, mục Nhập xuất từ kho khác.

**Bước 2.** Tạo phiếu theo chiều kho lẻ BHYT nhận từ kho chẵn, đọc đúng nhãn nút tạo phiếu thật.
- ẢNH: `images-hdsd/04-chuyen-kho-buoc-02.png` — CHƯA CÓ ẢNH THẬT. Chú thích: nút tạo phiếu dự trù/hoàn trả theo nhãn thật.

**Bước 3.** Chọn Kho lập, kho xuất là kho chẵn, kho nhận là kho lẻ BHYT, nhập ngày lập.
- ẢNH: `images-hdsd/04-chuyen-kho-buoc-03.png` — CHƯA CÓ ẢNH THẬT. Chú thích: Kho lập, kho xuất, kho nhận.

**Bước 4.** Chọn Paracetamol đúng ID, nhập số lượng chuyển không vượt tồn kho chẵn.
- ẢNH: `images-hdsd/04-chuyen-kho-buoc-04.png` — CHƯA CÓ ẢNH THẬT. Chú thích: ô Mã thuốc, tồn kho chẵn, số lượng chuyển.

**Bước 5.** Bấm Lưu phiếu hoặc Gửi yêu cầu, kho duyệt duyệt phiếu, kho lẻ xác nhận nhập theo nhãn nút thật.
- ẢNH: `images-hdsd/04-chuyen-kho-buoc-05.png` — CHƯA CÓ ẢNH THẬT. Chú thích: nút Lưu phiếu, Gửi yêu cầu, nút duyệt, nút xác nhận nhập.

**Bước 6.** Kiểm tra tồn kho lẻ BHYT đúng ID, số lô, hạn dùng, số lượng. Dấu hiệu đúng: bác sĩ kê được từ kho lẻ.
- ẢNH: `images-hdsd/04-chuyen-kho-buoc-06.png` — CHƯA CÓ ẢNH THẬT. Chú thích: tồn kho lẻ BHYT của thuốc.

## Checklist khi chèn ảnh thật

1. Chỉ chụp bệnh nhân TEST, che họ tên/mã/số thẻ nếu không phải dữ liệu giả.
2. Mỗi ảnh khoanh đúng một nút/trường của bước đó, chú thích dưới ảnh ghi tên nút nguyên văn.
3. Ảnh mờ, cắt mất nút, hoặc khác nhãn trong chữ: chụp lại, sửa chữ theo nhãn thật.
4. Chèn xong đổi dòng ẢNH thành cú pháp ảnh Markdown trỏ tới file trong `images-hdsd/`, giữ chú thích.
5. Đếm đủ 23 ảnh (6 Tiếp nhận + 6 Khám bệnh + 5 Nhập kho + 6 Chuyển kho) mới báo HDSD có hình hoàn chỉnh.
