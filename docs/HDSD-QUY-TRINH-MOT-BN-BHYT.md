# HDSD quy trình 1 bệnh nhân BHYT (His 4.0)

Thứ tự chốt: **Tiếp nhận → Khám bệnh → Kê thuốc → Chỉ định và thực hiện CLS → Cấp giấy nghỉ ốm → In bảng kê chi phí → Kiểm tra bảng kê/XML gửi cổng → Duyệt bảo hiểm.**

Mỗi bước chỉ làm một thao tác. Làm xong, nhìn **Dấu hiệu đúng** rồi mới sang bước tiếp. Nhãn nút chưa khảo sát form thật thì đọc đúng chữ trên màn hình. Gặp cảnh báo: dừng, ghi nguyên văn, không bấm lặp. Không nhập số thẻ/CCCD tự bịa; không sửa XML để lách lỗi nghiệp vụ gốc.

## Chặng 1. Tiếp nhận BHYT

**Bước 1.** Vào **Ngoại trú → Tiếp nhận khám bệnh**. Dấu hiệu đúng: form tiếp nhận mở, chọn được đối tượng BHYT.
**Bước 2.** Nhập họ tên, ngày sinh, số CCCD/thẻ BHYT theo giấy tờ rồi nhấn Enter để hệ thống tra cứu cổng BHXH và tự điền. Dấu hiệu đúng: thông tin thẻ, mức hưởng, nơi đăng ký KCB tự hiện và khớp giấy tờ. Lỗi: thẻ hết hạn/sai thông tin/không tra được — đối chiếu giấy tờ, không tự sửa số thẻ.
**Bước 3.** Trẻ em thẻ tạm: tích **Thẻ tạm**, chọn **Trẻ em**, **bấm Kiểm tra: nếu hệ thống tự điền mã/thông tin thẻ tạm thì đối chiếu giấy tờ của trẻ trước khi xác nhận; nếu không tự điền hoặc báo loại thẻ tạm không phù hợp thì kiểm tra lại loại thẻ/giấy tờ và nhập theo đúng nhãn thật trên form, không bịa số thẻ (test thật BN TEST 2 tối 20/12/2026 trên site chạy thử phải bỏ tích thẻ tạm, nhập tay mã)**. Dấu hiệu đúng: mã/thông tin thẻ khớp giấy tờ của trẻ, dù hệ thống tự điền hay nhập tay theo nhãn thật. Lỗi “quá tuổi”: ngày sinh hồ sơ không phải trẻ em, sửa đúng ngày sinh hoặc tiếp nhận lại.
**Bước 4.** Chọn lý do khám, yêu cầu khám và phòng khám. Dấu hiệu đúng: đủ trường bắt buộc, không còn ô viền đỏ.
**Bước 5.** Bấm **Lưu**, chờ thông báo thành công, ghi mã bệnh án/mã bệnh nhân và số thứ tự. Dấu hiệu đúng: bệnh nhân vào danh sách chờ khám đúng phòng. Lỗi thường gặp: trùng tiếp nhận cùng đối tượng — hệ thống hỏi tiếp nhận mới, đọc kỹ trước khi xác nhận.

## Chặng 2. Khám bệnh

**Bước 6.** Vào **Ngoại trú → Khám bệnh**, tìm đúng bệnh nhân theo mã/số thứ tự, đối chiếu họ tên, ngày sinh, đối tượng BHYT, phòng khám. Dấu hiệu đúng: mở đúng lượt khám, trạng thái Đang khám. Không thấy bệnh nhân: kiểm tra phòng khám khi tiếp nhận và khoa/phòng đang thiết lập.
**Bước 7.** Nhập diễn biến, khám lâm sàng. Dấu hiệu đúng: nội dung lưu trong lượt khám.
**Bước 8.** Nhập bệnh chính mã ICD, bệnh kèm theo nếu có. Dấu hiệu đúng: mã ICD hiện kèm tên bệnh. Lỗi: chưa có chẩn đoán thì kê thuốc/CLS/bảng kê/XML đều thiếu căn cứ.
**Bước 9.** Bấm **Lưu** khám. Dấu hiệu đúng: thông báo thành công, tổng chi phí ban đầu hiện đúng đối tượng BHYT.

*Lưu ý chuyển phòng khám (test thật BN TEST 2 tối 20/12/2026):* chuyển phòng khám không in viện phí ở phòng chuyển đi; bác sĩ phòng chuyển đến xử lý phần viện phí/bảng kê của lượt khám, không in/chốt viện phí thay phòng đến.

## Chặng 3. Kê thuốc

**Bước 10.** Mở **Chỉ định thuốc, vật tư** trong lượt khám. Dấu hiệu đúng: hiện BS chỉ định, kho thuốc và lưới thuốc.
**Bước 11.** Kiểm tra **BS chỉ định** đã hiện tên bác sĩ. Trống/Không có dữ liệu: bác sĩ chưa gắn đúng khoa/phòng khám + loại khám BHYT, chứng chỉ hoặc tab Người dùng — xem quy trình cấu hình 1 thuốc kê thành công.
**Bước 12.** Chọn **Kho thuốc** là kho lẻ BHYT. Dấu hiệu đúng: ô kho hiện đúng tên kho lẻ BHYT. Chỉ hiện “Tất cả”/không có kho: thiếu phòng ban sử dụng kho hoặc phân quyền kho.
**Bước 13.** Gõ tên/mã thuốc, chọn đúng dòng thuốc theo ID/mã, hàm lượng, đơn vị, tồn, hạn dùng. Dấu hiệu đúng: tên thuốc hiện trên dòng kê.
**Bước 14.** Nhập số ngày, sáng/trưa/chiều/tối rồi nhấn Enter để hệ thống tự nhảy số lượng; không gõ tay ô SL nếu hệ thống tự tính. Dấu hiệu đúng: SL bằng tổng liều các buổi nhân số ngày.
**Bước 15.** Bấm **Thêm dòng**. Dấu hiệu đúng: dòng thuốc xuống lưới, **Loại TT hiện BHYT**, đơn giá/thành tiền/kho hiện đủ. Trước Thêm dòng Loại TT trống/bị khóa chưa kết luận lỗi; sau Thêm dòng vẫn trống: kiểm tra Nhóm BHXH của thuốc, map kho, tham số `layTTBangMap=1`, `themThuocDmDoiTuong=0` rồi đăng nhập lại.
**Bước 16.** Kiểm tra liều, cách dùng, số lượng từng thuốc rồi bấm **Lưu**. Dấu hiệu đúng: phiếu thuốc được lưu, tổng chi phí tăng đúng tiền thuốc. Lỗi “Thông tin kê thuốc bị thiếu”: kiểm tra Loại TT sau Thêm dòng, BS chỉ định, thời gian chỉ định/sử dụng.
**Bước 17.** Dược vào **Dược → Duyệt phát thuốc ngoại trú**, chọn kho lẻ BHYT, tìm đúng bệnh nhân, duyệt phát/xuất thuốc. Dấu hiệu đúng: có phiếu xuất, tồn kho lẻ giảm đúng số lượng. Kê xong chưa trừ kho, dược xuất mới trừ kho. Không có phiếu: đơn chưa lưu hoặc sai kho duyệt phát.

## Chặng 4. Chỉ định và thực hiện CLS

**Bước 18.** Mở **Chỉ định dịch vụ CLS**, kiểm tra BS chỉ định đã hiện tên. Dấu hiệu đúng: chọn được dịch vụ.
**Bước 19.** Chọn dịch vụ CLS/thủ thuật, loại thanh toán BHYT và phòng thực hiện. Dấu hiệu đúng: dịch vụ, giá BHYT, phòng thực hiện hiện đủ. Không thấy dịch vụ: dịch vụ có trong danh mục chưa đủ để chỉ định; quản trị phải rà đúng loại dịch vụ (không có All/Tất cả), tên chính xác, Khoa/Phòng thực hiện, DM gửi BH, mã DMBYT/giá BHYT/ngày áp dụng và trạng thái Đang sử dụng. Lỗi “Dịch vụ chưa cấu hình phòng thực hiện”: gắn Khoa/Phòng thực hiện trong danh mục dịch vụ rồi Cập nhật, chỉ định lại.
**Bước 20.** Bấm **Lưu** chỉ định. Dấu hiệu đúng: phiếu CLS được tạo, trạng thái đã gửi phiếu, tổng chi phí cộng thêm tiền CLS.
**Bước 21.** Đổi thiết lập khoa/phòng sang đúng khoa/phòng thực hiện CLS nếu cần, mở module CLS tương ứng, tìm phiếu theo mã/barcode. Dấu hiệu đúng: thấy đúng phiếu của bệnh nhân. Không thấy: đang sai khoa/phòng làm việc hoặc sai phòng thực hiện.
**Bước 22.** Thực hiện CLS, nhập kết quả, duyệt/trả kết quả theo đúng nhãn nút trên màn hình. Dấu hiệu đúng: phiếu có kết quả, trạng thái hoàn thành. Lỗi thường gặp: chưa nhập kết quả mà kết thúc khám/duyệt bảo hiểm làm hồ sơ thiếu kết quả CLS.
**Bước 23.** Quay lại lượt khám, đọc kết quả CLS, cập nhật chẩn đoán/xử trí nếu cần rồi lưu. Dấu hiệu đúng: kết quả CLS hiện trong lượt khám.

## Chặng 5. Cấp giấy nghỉ ốm

**Bước 24.** Trong lượt khám, mở **Khác → Nghỉ hưởng BHXH** nếu màn hình có mục này. Dấu hiệu đúng: form giấy nghỉ hưởng mở, thông tin bệnh nhân/thẻ/chẩn đoán tự tải.
**Bước 25.** Kiểm tra mã chứng từ, mã thẻ, mã số BHXH, chẩn đoán, phương pháp điều trị. Dấu hiệu đúng: khớp lượt khám. Sai chẩn đoán: sửa ở lượt khám gốc trước.
**Bước 26.** Nhập tên đơn vị công tác, địa chỉ BHYT, nghỉ từ ngày đến ngày. Dấu hiệu đúng: hệ thống tính số ngày nghỉ. Số ngày nghỉ và chẩn đoán do bác sĩ quyết định.
**Bước 27.** Kiểm tra bác sĩ/lãnh đạo nếu form yêu cầu, chọn trong danh sách, không nhập tên tay. Dấu hiệu đúng: chọn được người trong danh mục. Danh sách trống: cấu hình nhân viên Trưởng khoa/lãnh đạo khoa/lãnh đạo viện chưa đủ.
**Bước 28.** Bấm **Lưu** hoặc **Lưu và in**, đọc thông báo. Dấu hiệu đúng: giấy được lưu, in được phiếu. Lỗi: ngày nghỉ vượt tối đa, mã thẻ bị chặn cấp giấy, đã có giấy cho lần khám — đọc nguyên văn, không tạo giấy trùng. Cấp lại/xóa dùng đúng nút Cấp lại/Xóa và nhập lý do nếu hệ thống yêu cầu; giấy đã gửi cổng thành công có thể bị chặn sửa/xóa.

## Chặng 6. Kết thúc khám và in bảng kê chi phí

**Bước 29.** Mở **Xử trí khám bệnh**, chọn hướng xử trí, đối tượng KCB đúng bệnh nhân, lãnh đạo khoa/lãnh đạo viện chọn trong danh sách. Dấu hiệu đúng: đủ trường bắt buộc. Đối tượng KCB không khớp tuổi/bệnh nhân: sửa đúng trước khi lưu.
**Bước 30.** Bấm **Lưu/Kết thúc khám**, chờ thông báo thành công. Dấu hiệu đúng: lượt khám chuyển trạng thái kết thúc. Lỗi lãnh đạo trống: cấu hình cấp quản lý/chức danh nhân viên, không nhập tên tay.
**Bước 31.** Mở bảng kê chi phí của bệnh nhân, đối chiếu từng dòng: khám, thuốc, CLS, loại thanh toán, BHYT trả, bệnh nhân trả, tổng chi phí. Dấu hiệu đúng: tổng bảng kê bằng tổng các dòng, đúng đối tượng BHYT.
**Bước 32.** Bấm **In bảng kê** theo đúng nhãn nút, kiểm tra bản in/PDF: đúng bệnh nhân, đúng ngày, đủ dòng thuốc/CLS, tổng tiền khớp màn hình. Sai dòng nào quay lại chức năng gốc sửa dòng đó, không sửa tay bản in.

## Chặng 7. Kiểm tra bảng kê/XML gửi cổng

**Bước 33.** Vào **Viện phí và bảo hiểm → Duyệt bảo hiểm**, tìm đúng hồ sơ theo mã/ngày, đối chiếu bảng kê trên màn hình với bản in. Dấu hiệu đúng: cùng tổng tiền, cùng BHYT trả/bệnh nhân trả.
**Bước 34.** Kiểm tra dữ liệu XML của hồ sơ: bảng tổng hợp, thuốc, dịch vụ/CLS, diễn biến, giấy nghỉ hưởng BHXH nếu có. Dấu hiệu đúng: đủ dòng, đúng mã, đúng tiền, không thiếu kết quả CLS/giấy nghỉ.
**Bước 35.** Có lỗi dữ liệu: sửa ở chức năng nghiệp vụ gốc (tiếp nhận/khám/kê thuốc/CLS/giấy nghỉ) trước; chỉ sửa XML khi gấp/bất khả kháng và đọc cảnh báo đồng bộ xanh/vàng, Hướng dẫn cột trước khi sửa. Dấu hiệu đúng: lưu XML thành công, mở Log cập nhật thấy lịch sử thay đổi.
**Bước 36.** Kiểm tra điều kiện gửi cổng: hồ sơ đủ chẩn đoán, thuốc/CLS đã hoàn thành, bảng kê khớp, không còn cảnh báo chặn. Dấu hiệu đúng: sẵn sàng duyệt/gửi theo quy trình đơn vị.

## Chặng 8. Duyệt bảo hiểm

**Bước 37.** Ở **Duyệt bảo hiểm**, tích đúng hồ sơ bệnh nhân, bấm **Duyệt bảo hiểm** theo đúng nhãn nút. Dấu hiệu đúng: trạng thái hồ sơ chuyển đã duyệt. Lỗi: còn CLS chưa kết quả, thuốc chưa cấp, bảng kê lệch, thiếu lãnh đạo/chẩn đoán — xử lý đúng nguyên nhân rồi duyệt lại.
**Bước 38.** Gửi hồ sơ/XML lên cổng BHXH theo chức năng gửi của đơn vị, chờ kết quả. Dấu hiệu đúng: hệ thống báo gửi thành công.
**Bước 39.** Mở **Log** kết quả gửi, kiểm tra thành công hay lỗi. Hồ sơ lỗi: đọc nguyên văn mã/thông báo lỗi, sửa ở nghiệp vụ gốc hoặc XML theo quy định rồi gửi lại; không gửi trùng khi chưa rõ kết quả lần gửi trước.

## Checklist chốt 1 bệnh nhân BHYT

- [ ] Tiếp nhận đúng đối tượng BHYT, đúng phòng khám, có mã bệnh án/số thứ tự.
- [ ] Khám có chẩn đoán ICD, đã lưu.
- [ ] Thuốc kê từ kho lẻ BHYT, Thêm dòng hiện Loại TT BHYT, đã lưu, dược đã duyệt phát và trừ kho.
- [ ] CLS đã chỉ định, thực hiện, có kết quả trong lượt khám.
- [ ] Giấy nghỉ ốm đã lưu/in nếu bác sĩ chỉ định nghỉ; không tạo giấy trùng.
- [ ] Đã kết thúc khám, bảng kê in khớp màn hình.
- [ ] XML đủ bảng, khớp bảng kê, Log không còn lỗi chưa xử lý.
- [ ] Đã duyệt bảo hiểm, gửi cổng thành công, Log gửi không lỗi.

## Ghi nhớ lỗi chỉ định CLS/thuốc/kết thúc và cách xử lý

| Lỗi gặp | Nguyên nhân | Cách xử lý | Dấu hiệu đúng |
|---|---|---|---|
| Dịch vụ chưa cấu hình phòng thực hiện | Dịch vụ CLS chưa gắn phòng thực hiện | Danh mục dịch vụ → mở đúng dịch vụ đã import → gắn Phòng thực hiện → Cập nhật → chỉ định lại | Chọn dịch vụ hiện phòng thực hiện, lưu được phiếu CLS |
| Không thấy dịch vụ xét nghiệm/X-quang/điện châm khi chỉ định | Dịch vụ có thể đã có trong danh mục nhưng chưa cấu hình đủ: sai loại dịch vụ khi tìm, tên chưa chính xác, chưa gán Khoa/Phòng thực hiện, chưa tích DM gửi BH, giá/ngày áp dụng chưa đúng hoặc đã khóa | Không tự ý thêm dịch vụ tại TYT; báo quản trị rà: đúng Loại dịch vụ (không có All/Tất cả; X-quang ở Chẩn đoán hình ảnh, Điện châm (Kim ngắn) ở Phẫu thuật thủ thuật), tên chính xác có ngoặc, Khoa/Phòng thực hiện, DM gửi BH, mã DMBYT/giá BHYT, trạng thái Đang sử dụng; chỉ cấu hình đúng mã giá áp dụng tại TYT | Dịch vụ hiện khi chỉ định, đúng giá BHYT và phòng thực hiện, lưu được phiếu |
| Lưu CLS nhưng không thấy phiếu thực hiện | Sai khoa/phòng làm việc | Đổi Thiết lập khoa/phòng sang đúng phòng thực hiện, tìm mã phiếu/barcode, thực hiện/trả kết quả | Có kết quả CLS trong lượt khám |
| Không kê được thuốc, Loại TT trống sau Thêm dòng | Thiếu Nhóm BHXH, map kho, thủ kho, phòng ban dùng kho hoặc tham số | Thuốc đúng ID, Nhóm BHXH = Thuốc, DM gửi BH, kê lẻ; map kho chẵn/kho lẻ BHYT; nhập/chuyển/duyệt/xác nhận nhập; chọn Thủ kho; Phòng ban sử dụng kho đủ; `layTTBangMap=1`, `themThuocDmDoiTuong=0`, đăng nhập lại | Thêm dòng hiện Loại TT BHYT, lưu phiếu, dược duyệt phát trừ kho |
| Lãnh đạo khoa Không có dữ liệu | Chưa bấm Khoa quản lý tích khoa, dù đã khai cấp quản lý/chức danh | Nhân viên → Cấp quản lý Lãnh đạo khoa → tích Trưởng khoa → nút **Khoa quản lý** → tích Khoa khám bệnh → Lưu; lãnh đạo viện cấp Lãnh đạo bệnh viện; chọn trong danh sách, không nhập tên, không tạo nhân viên trùng | Lãnh đạo khoa/viện chọn được khi kết thúc |
| Tài khoản khám bệnh không phải bác sỹ/không CCHN | Tài khoản đăng nhập chưa gắn bác sĩ/y sĩ có chứng chỉ hành nghề | Cập nhật đúng tài khoản đang dùng: loại Bác sỹ, mã bác sĩ/CCHN còn hiệu lực, Khoa/Phòng khám bệnh, loại khám BHYT, DM gửi BH, tab Người dùng; đăng nhập lại | Lưu kết thúc khám được |
| Đối tượng KCB sai tại TYT | Hệ thống tự điền 1.7 hoặc đối tượng không khớp | Tại trạm y tế mặc định đối tượng **1.2**, sửa trước lưu kết thúc, đối chiếu thẻ/mức hưởng | Bảng kê/XML đúng đối tượng 1.2 |
