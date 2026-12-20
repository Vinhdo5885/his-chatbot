# HDSD nhân viên Dược mới — His 4.0

Dành cho nhân viên Dược mới thao tác lần đầu. Làm **đúng thứ tự từ trên xuống**, mỗi bước chỉ làm một thao tác, thấy **Dấu hiệu đúng** mới sang bước tiếp. Nhãn nút/trường chưa chắc thì đọc đúng chữ đang hiện trên màn hình, không đoán, không bấm nút không rõ. Gặp cảnh báo: dừng, ghi nguyên văn thông báo, không bấm lặp.

Quy trình Dược đúng là **chuẩn bị đầy đủ ngay từ đầu**: khai danh mục/quy cách → **map hàng loạt cả nhóm Thuốc thường** vào kho chẵn và kho lẻ → nhập kho chẵn → chuyển kho lẻ → cấu hình để bác sĩ kê được → dược duyệt phát/xuất, trừ kho. **Không map lẻ từng thuốc khi bác sĩ đang kê, không để bác sĩ kê thuốc nào thiếu mới vào map thuốc đó.** Thiếu là quy trình Dược chưa xong, quay lại bước thiếu bổ sung trước khi kê.

Không tự ý thêm thuốc/dịch vụ ngoài danh mục đã được duyệt/ánh xạ. Không thao tác, sửa hồ sơ hay chuyển khoa/phòng của tài khoản quản trị. Việc cấu hình hệ thống/tham số/phân quyền do quản trị hoặc trưởng khoa Dược thực hiện theo phân công; nhân viên Dược kiểm tra dấu hiệu đúng và báo nguyên văn khi thiếu quyền.

---

## 0. Hiểu 5 khái niệm trước khi bấm

1. **ID/mã VT:** mỗi dòng thuốc trong danh mục là một thuốc riêng. Trùng tên nhưng khác hàm lượng, dạng bào chế, đơn vị hoặc nhà sản xuất là khác ID. Map, nhập, chuyển, kê phải **cùng một ID**.
2. **Quy cách nhà sản xuất:** cách đóng gói trên bao bì, ví dụ 1 hộp = 10 vỉ × 10 viên = 100 viên. Đơn vị lẻ để kê/cấp thường là viên/ống/chai.
3. **Kho chẵn:** kho nhận hàng từ nhà cung cấp, nhập theo hộp/quy cách.
4. **Kho lẻ BHYT:** kho bác sĩ kê thuốc BHYT và dược cấp thuốc BHYT. Thuốc Viện phí/Dịch vụ dùng kho Dịch vụ theo quy định đơn vị.
5. **Map thuốc vào kho:** khai thuốc thuộc kho nào. Chưa map thì kho đó không thấy thuốc khi nhập, chuyển hay kê, dù thuốc đã có trong danh mục.

Thứ tự không được đảo: **danh mục đủ → map đủ → nhập đủ → chuyển đủ → cấu hình đủ → thử khô đủ → mới kê thật → duyệt phát trừ kho**.

---

## 1. Kiểm tra danh mục thuốc, quy cách, nhà sản xuất

Làm cho từng thuốc mới, thuốc đổi nhà sản xuất hoặc đổi quy cách. Thuốc đã có sẵn vẫn phải kiểm tra đủ các ý dưới đây trước khi đưa vào map hàng loạt.

**Bước 1.** Vào **Danh mục → Danh mục dược → Danh mục thuốc vật tư**. Dấu hiệu đúng: bảng danh mục thuốc vật tư hiện. Không thấy menu: thiếu quyền chức năng, báo quản trị/trưởng khoa, không mượn tài khoản quản trị.

**Bước 2.** Tìm thuốc theo mã VT trước, không có mã mới tìm theo tên. Dấu hiệu đúng: thấy các dòng thuốc cùng tên nếu có.

**Bước 3.** Đối chiếu từng dòng: **ID, mã VT, tên thuốc, hoạt chất, hàm lượng, dạng bào chế, đơn vị tính**. Dấu hiệu đúng: xác định duy nhất một dòng cần dùng. Nhiều dòng trùng tên: không chọn đại, hỏi trưởng khoa Dược dòng nào đang dùng.

**Bước 4.** Ghi lại **ID và mã VT** của dòng đã chọn ra giấy/file kiểm tra. Mọi bước sau đối chiếu hai mã này.

**Bước 5.** Mở chi tiết thuốc, kiểm tra **Đơn vị tính** là đơn vị lẻ dùng để kê/cấp (viên, ống, chai, gói...). Sai đơn vị thì dừng, báo trưởng khoa, không nhập kho tiếp.

**Bước 6.** Kiểm tra **Đường dùng** (uống, tiêm, bôi...) khớp thuốc. Trống/sai đường dùng làm dòng kê thiếu thông tin.

**Bước 7.** Kiểm tra **Nhà sản xuất** khớp bao bì và chứng từ nhập. Chưa có nhà sản xuất trong danh mục chọn: báo quản trị/trưởng khoa bổ sung danh mục, không chọn nhà sản xuất gần giống.

**Bước 8.** Đọc bao bì thật, ghi quy cách thành phép tính rõ ràng. Ví dụ: hộp 10 vỉ, mỗi vỉ 10 viên → 1 hộp = 100 viên. Thuốc đóng chai/hộp đơn thì ghi 1 hộp = 1 chai.

**Bước 9.** Khai quy cách đóng gói/đơn vị quy đổi trên form đúng phép tính ở Bước 8, đọc đúng nhãn trường đang hiện. Dấu hiệu đúng: hệ thống hiện quan hệ quy đổi hộp → vỉ → viên khớp bao bì. Lỗi hay gặp: khai 1 hộp = 10 viên khi bao bì là 10 vỉ × 10 viên, tồn lẻ sẽ thiếu 10 lần.

**Bước 10.** Kiểm tra **Giá BHYT** lớn hơn 0 và còn ngày hiệu lực (thuốc BHYT). Giá BHYT trống hoặc bằng 0 thì khi kê Đơn giá/Loại TT không nạp.

**Bước 11.** Gán **Nhóm BHXH = Thuốc** cho thuốc BHYT. Nhóm BHXH trống là lỗi đã gặp thật: bác sĩ chọn thuốc nhưng Loại TT trống, lưu báo “Thông tin kê thuốc bị thiếu!”.

**Bước 12.** Tích **DM gửi BH** nếu thuốc thuộc danh mục gửi bảo hiểm theo quy định đơn vị.

**Bước 13.** Tích **Thuốc được kê lẻ** nếu bác sĩ kê theo đơn vị lẻ. Chưa tích thì kê lẻ có thể bị chặn.

**Bước 14.** Kiểm tra trạng thái **Đang hoạt động**, ngày hiệu lực danh mục/BHYT còn hạn. Ngừng hoạt động/hết hiệu lực thì không đưa vào map/kê.

**Bước 15.** Bấm **Lưu/Cập nhật** theo nhãn thật, chờ thông báo thành công.

**Bước 16.** Tìm lại đúng ID, mở lại chi tiết. Dấu hiệu đúng: nhà sản xuất, quy cách, giá BHYT, Nhóm BHXH, DM gửi BH, kê lẻ còn nguyên sau khi mở lại. Chưa còn nguyên là chưa lưu xong, không sang map.

---

## 2. Chuẩn bị kho chẵn, kho lẻ BHYT, kho Dịch vụ

**Bước 1.** Vào **Danh mục → Danh mục dược → Danh mục kho**. Dấu hiệu đúng: danh sách kho hiện.

**Bước 2.** Mở **kho chẵn**, kiểm tra đúng tên kho, đang hoạt động, đúng khoa/phòng quản lý theo quy định đơn vị.

**Bước 3.** Mở **kho lẻ BHYT**, kiểm tra đúng tên kho, đang hoạt động.

**Bước 4.** Chọn **Thủ kho** cho kho lẻ BHYT là nhân viên Dược phụ trách cấp thuốc. Thủ kho trống là cấu hình thiếu, phải bổ sung trước duyệt phát.

**Bước 5.** Ở kho lẻ BHYT, tích **Kho bù** là kho chẵn được phép chuyển/dự trù sang kho lẻ. Thiếu Kho bù thì phiếu chuyển kho không hiện Kho xuất.

**Bước 6.** Nếu đơn vị kê thuốc Viện phí/Dịch vụ, mở **kho Dịch vụ**, kiểm tra thủ kho và Kho bù tương tự. Bệnh nhân BHYT lấy kho lẻ BHYT, bệnh nhân Viện phí xác nhận viện phí xong lấy kho Dịch vụ, không lấy lẫn kho.

**Bước 7.** Bấm **Lưu/Cập nhật**, mở lại từng kho. Dấu hiệu đúng: thủ kho và Kho bù còn nguyên.

---

## 3. Map hàng loạt nhóm Thuốc thường vào kho

Đây là quy trình của Dược: **map cả nhóm Thuốc thường qua hết ngay từ đầu**, không map lẻ từng thuốc khi bác sĩ kê.

**Bước 1.** Vào **Danh mục → Danh mục dược → Map thuốc vật tư vào kho**. Dấu hiệu đúng: màn hình map có ô chọn kho, nhóm thuốc và danh sách thuốc.

**Bước 2.** Chọn **kho chẵn** trước.

**Bước 3.** Chọn nhóm **TH - Thuốc thường** (đọc đúng nhãn nhóm đang hiện). Dấu hiệu đúng: danh sách hiện các thuốc thuộc nhóm Thuốc thường.

**Bước 4.** Tích chọn **toàn bộ thuốc Thuốc thường** trong danh sách theo cách chọn hàng loạt đang hiện trên màn hình (tích ô chọn tất cả nếu có). Không tích từng thuốc một. Chỉ loại ra thuốc đã ngừng hoạt động/hết hiệu lực hoặc trưởng khoa Dược xác nhận không dùng tại đơn vị, ghi lại ID loại ra và lý do.

**Bước 5.** Bấm nút thêm vào kho/lưu theo nhãn thật. Dấu hiệu đúng: thông báo thành công và thuốc nằm trong danh sách **thuốc đã có trong kho chẵn**.

**Bước 6.** Kiểm tra số lượng thuốc đã map trong kho chẵn, đối chiếu với số thuốc Thuốc thường đã chọn ở Bước 4. Lệch số: ghi ID thiếu, map bổ sung đúng ID thiếu, không map lại toàn bộ gây trùng.

**Bước 7.** Vẫn ở màn hình Map, đổi kho sang **kho lẻ BHYT**.

**Bước 8.** Chọn lại nhóm **TH - Thuốc thường**, tích chọn toàn bộ như Bước 4, cùng phạm vi thuốc đã map kho chẵn.

**Bước 9.** Bấm thêm vào kho/lưu. Dấu hiệu đúng: thuốc nằm trong danh sách thuốc đã có trong **kho lẻ BHYT**, số lượng khớp kho chẵn.

**Bước 10.** Thuốc dùng cho Viện phí/Dịch vụ thì map hàng loạt tương tự vào **kho Dịch vụ** theo phạm vi trưởng khoa Dược chốt.

**Bước 11.** Mở lại Map từng kho kiểm tra lần cuối: kho chẵn có nhóm Thuốc thường, kho lẻ BHYT có cùng nhóm, kho Dịch vụ có phạm vi đã chốt. Dấu hiệu đúng: ba kho đều thấy thuốc theo đúng đối tượng.

*Lưu ý:* map xong mới chỉ là khai thuốc thuộc kho, **chưa có tồn**. Phải nhập kho chẵn rồi chuyển kho lẻ mới kê/cấp được. Thuốc mới bổ sung vào nhóm Thuốc thường sau này cũng map hàng loạt theo đợt, kiểm tra ID thiếu, không chờ bác sĩ kê thiếu mới map.

---

## 4. Nhập kho chẵn từ nhà cung cấp — chi tiết từng bước

Nguyên tắc: nhập vào **kho chẵn**, số lượng và đơn giá theo **đúng quy cách trên chứng từ**, hệ thống quy đổi ra đơn vị lẻ. Không nhập thẳng kho lẻ thay quy trình, không tự nhân tay hai lần.

### 4.1 Chuẩn bị trước khi tạo phiếu

**Bước 1.** Cầm đủ chứng từ: hóa đơn/phiếu xuất kho của nhà cung cấp, biên bản kiểm nhập nếu đơn vị dùng, hợp đồng/thầu nếu nhập trong thầu.

**Bước 2.** Đối chiếu chứng từ với hàng thật từng thuốc: tên, hàm lượng, dạng bào chế, nhà sản xuất, quy cách hộp/vỉ/viên, số lượng, số lô, hạn dùng, đơn giá. Lệch bất kỳ ý nào: dừng, báo trưởng khoa Dược/nhà cung cấp, không nhập phần lệch.

**Bước 3.** Kiểm tra hạn dùng từng lô còn hạn theo quy định đơn vị. Hàng hết hạn/cận hạn không đạt quy định: tách riêng, không nhập vào kho.

**Bước 4.** Kiểm tra thuốc đã qua mục 1 và đã map kho chẵn ở mục 3. Chưa map kho chẵn thì quay lại map hàng loạt, không tạo phiếu nhập trước.

### 4.2 Tạo phiếu và nhập thông tin chung

**Bước 5.** Vào **Dược → Nhập kho → Nhập xuất thuốc vật tư từ nhà cung cấp**. Dấu hiệu đúng: danh sách phiếu nhập/xuất hiện.

**Bước 6.** Bấm **Tạo phiếu nhập kho** theo nhãn thật. Dấu hiệu đúng: form phiếu nhập mở, mã phiếu hệ thống tự sinh. Ghi lại mã phiếu.

**Bước 7.** Chọn **Kho lập = kho chẵn**. Không thấy kho chẵn: thiếu quyền kho/phòng ban sử dụng kho, báo quản trị, không chọn kho khác thay thế.

**Bước 8.** Nhập **Ngày lập** là ngày lập phiếu thực tế.

**Bước 9.** Nhập **Số chứng từ** đúng số trên hóa đơn/phiếu của nhà cung cấp, không tự chế số.

**Bước 10.** Nhập **Ngày chứng từ** đúng ngày trên chứng từ.

**Bước 11.** Chọn **Nhà cung cấp** đúng tên trên chứng từ. Chưa có trong danh mục: báo quản trị/trưởng khoa bổ sung, không chọn nhà cung cấp khác.

**Bước 12.** Tích **Trong thầu** chỉ khi phiếu thuộc hợp đồng/đấu thầu; chọn đúng gói thầu/nhóm thầu nếu form yêu cầu và khớp chứng từ.

**Bước 13.** Nhập chiết khấu % và VAT chỉ khi chứng từ có, đúng tỷ lệ trên chứng từ. Không có thì để trống/0 theo form.

### 4.3 Nhập từng dòng thuốc

Lặp Bước 14–24 cho từng thuốc, từng lô riêng một dòng.

**Bước 14.** Ở ô **Mã thuốc**, gõ **mã VT** của thuốc. Gõ tên chỉ khi không nhớ mã, rồi đối chiếu kỹ dòng gợi ý.

**Bước 15.** Chờ danh sách gợi ý hiện, đọc đủ: mã VT, tên thuốc, hàm lượng, đơn vị, nhà sản xuất nếu hiện. Dấu hiệu đúng: chỉ chọn dòng khớp ID/mã VT đã ghi ở mục 1.

**Bước 16.** Click đúng dòng gợi ý. Dấu hiệu đúng: thuốc xuống lưới đúng mã/tên/hàm lượng/đơn vị. Xuống sai dòng: xóa dòng sai theo nút trên lưới rồi chọn lại, không sửa tên tay.

**Bước 17.** Chọn **quy cách đóng gói** trên dòng nếu màn hình có lựa chọn quy cách (hộp/vỉ/viên), đúng bao bì nhà sản xuất đã khai ở mục 1. Không có lựa chọn quy cách: nhập số lượng theo đơn vị hệ thống đang hiện ở Bước 18 và kiểm tra quy đổi ở Bước 19, không tự nhân thêm.

**Bước 18.** Nhập **Số lượng theo quy cách trên chứng từ**. Ví dụ chứng từ ghi 2 hộp thì nhập 2 kèm quy cách hộp, không nhập 200 rồi lại chọn quy cách hộp.

**Bước 19.** Kiểm tra số lượng quy đổi ra đơn vị lẻ trên dòng. Ví dụ 2 hộp × 10 vỉ × 10 viên = 200 viên. Dấu hiệu đúng: số lẻ khớp phép tính quy cách. Sai quy đổi: dừng, quay lại mục 1 Bước 8–9 sửa khai quy cách, không sửa số lẻ tay cho khớp và không nhập tiếp.

**Bước 20.** Nhập **Số lô** đúng bao bì/chứng từ, chép nguyên ký tự, không thêm/bớt dấu.

**Bước 21.** Nhập **Hạn dùng** đúng bao bì. Hạn đã qua: xóa dòng, tách hàng, báo trưởng khoa, không nhập.

**Bước 22.** Nhập **Đơn giá đúng cấp quy cách đã chọn**: chọn quy cách hộp thì đơn giá theo hộp, chọn viên thì đơn giá theo viên. Đây là lỗi lệch tiền hay gặp nhất.

**Bước 23.** Kiểm tra **Thành tiền** của dòng tự tính bằng số lượng × đơn giá, khớp chứng từ. Lệch: kiểm tra lại Bước 17, 18, 22 trước, không sửa thành tiền tay.

**Bước 24.** Thuốc tiếp theo hoặc lô tiếp theo của cùng thuốc: thêm dòng mới, lặp Bước 14–23. Cùng thuốc khác lô/hạn phải tách dòng riêng.

### 4.4 Kiểm tra, lưu và nhập thật

**Bước 25.** Đọc lại toàn phiếu: kho chẵn, nhà cung cấp, số/ngày chứng từ, từng dòng đúng ID, quy cách, số lượng, lô, hạn, đơn giá, thành tiền.

**Bước 26.** Kiểm tra **Tổng cộng, Tiền chiết khấu, Tiền VAT** khớp chứng từ. Lệch tổng: rà từng dòng Bước 18–23, không lưu khi chưa khớp.

**Bước 27.** Bấm **Lưu phiếu (F4)** theo nhãn thật, chờ thông báo thành công. Mới lưu là phiếu nháp/đã lưu, **kho chẵn chưa chắc đã có tồn**.

**Bước 28.** Mở lại phiếu vừa lưu, đối chiếu lần cuối với chứng từ. Sai dòng nào sửa đúng dòng đó rồi lưu lại, ghi rõ đã sửa gì nếu đơn vị yêu cầu nhật ký.

**Bước 29.** Bấm **Nhập kho/Nhập kho luôn** theo nhãn thật, xác nhận nếu hệ thống hỏi. Dấu hiệu đúng: thông báo thành công, phiếu chuyển trạng thái đã nhập/đã kết thúc.

**Bước 30.** Kiểm tra tồn kho chẵn: tìm thuốc đúng ID. Dấu hiệu đúng: tồn tăng đúng số đơn vị lẻ đã quy đổi, đúng số lô và hạn dùng. Tồn chưa tăng: phiếu mới lưu chưa nhập thật, quay lại Bước 29; đã nhập mà tồn sai: ghi mã phiếu, ID, lô, số đúng/sai báo trưởng khoa, không tạo phiếu nhập bù tùy tiện.

**Bước 31.** Lưu chứng từ giấy theo mã phiếu nhập để đối chiếu kiểm kê/thanh toán nhà cung cấp.

---

## 5. Chuyển kho chẵn sang kho lẻ BHYT — chi tiết từng bước

Nguyên tắc: kho lẻ BHYT nhận thuốc từ kho chẵn. Phải đủ **lưu phiếu → gửi yêu cầu (nếu quy định) → duyệt phiếu → xác nhận nhập → kiểm tra tồn kho lẻ**. Thiếu một khâu là kho lẻ chưa có tồn để bác sĩ kê.

### 5.1 Xác định chiều phiếu và chuẩn bị

**Bước 1.** Xác định chiều chuyển: **kho xuất = kho chẵn, kho nhận = kho lẻ BHYT**. Không tạo phiếu ngược chiều.

**Bước 2.** Xác định cách lập phiếu theo quy định đơn vị: kho lẻ lập phiếu dự trù xin thuốc, hoặc kho chẵn lập phiếu điều chuyển. Không chắc: hỏi trưởng khoa Dược, không tạo thử cả hai chiều gây trùng phiếu.

**Bước 3.** Kiểm tra thuốc đã map **cả kho chẵn và kho lẻ BHYT** ở mục 3. Chưa map kho lẻ thì map hàng loạt bổ sung trước, không chuyển trước.

**Bước 4.** Kiểm tra tồn kho chẵn đúng ID, số lô, hạn dùng còn đủ số lượng định chuyển. Tồn kho chẵn chưa có: quay lại mục 4 nhập kho, không chuyển số lượng vượt tồn.

**Bước 5.** Chốt số lượng chuyển theo đơn vị lẻ và nhu cầu kho lẻ, ưu tiên lô hạn gần trước theo quy định xuất kho của đơn vị (FEFO nếu đơn vị áp dụng).

### 5.2 Lập phiếu dự trù/điều chuyển

**Bước 6.** Vào **Dược → Điều chuyển giữa các kho → Nhập xuất từ kho khác**. Dấu hiệu đúng: danh sách phiếu điều chuyển/dự trù hiện.

**Bước 7.** Bấm nút tạo phiếu dự trù/điều chuyển theo nhãn thật. Dấu hiệu đúng: form phiếu mở, mã phiếu hệ thống tự sinh. Ghi lại mã phiếu.

**Bước 8.** Chọn **Kho lập**: kho lẻ BHYT nếu kho lẻ lập dự trù, hoặc kho chẵn nếu kho chẵn lập điều chuyển, đúng quy định đã chốt ở Bước 2.

**Bước 9.** Chọn **Kho xuất = kho chẵn**. Không hiện kho chẵn: thiếu Kho bù ở mục 2 Bước 5 hoặc thiếu quyền kho, báo quản trị/trưởng khoa.

**Bước 10.** Chọn **Kho nhận/kho nhập = kho lẻ BHYT** nếu form có trường này. Đọc lại chiều phiếu trên form: chẵn → lẻ BHYT mới đúng.

**Bước 11.** Nhập **Ngày lập** là ngày lập phiếu thực tế.

**Bước 12.** Thêm thuốc: gõ mã VT, click đúng dòng gợi ý khớp ID/mã VT/hàm lượng. Dấu hiệu đúng: dòng phiếu hiện đúng thuốc và tồn kho chẵn.

**Bước 13.** Chọn đúng **số lô và hạn dùng** định chuyển. Nhiều lô: mỗi lô một dòng riêng.

**Bước 14.** Nhập **số lượng chuyển theo đơn vị lẻ**, không vượt tồn kho chẵn của lô đó. Ví dụ chuyển 50 viên thì nhập 50, không nhập theo hộp trừ khi form ghi rõ quy cách hộp.

**Bước 15.** Kiểm tra dòng phiếu: đúng ID, lô, hạn, số lượng, tồn kho chẵn còn đủ. Sai dòng: sửa/xóa đúng dòng rồi thêm lại.

**Bước 16.** Thuốc/lô tiếp theo lặp Bước 12–15.

**Bước 17.** Đọc lại toàn phiếu: chiều kho, ngày, từng dòng thuốc/lô/số lượng. Dấu hiệu đúng: khớp nhu cầu chuyển đã chốt ở Bước 5.

**Bước 18.** Bấm **Lưu phiếu (F4)** theo nhãn thật, chờ thông báo thành công. Mới lưu thì kho lẻ **chưa có tồn**.

**Bước 19.** Bấm **Gửi yêu cầu** nếu quy định đơn vị phải gửi duyệt. Dấu hiệu đúng: phiếu chuyển trạng thái đã gửi/chờ duyệt. Không có nút Gửi yêu cầu thì đọc trạng thái phiếu, chuyển sang Bước 20 theo quy định đơn vị.

### 5.3 Duyệt phiếu

**Bước 20.** Người duyệt vào **Dược → Duyệt yêu cầu → Duyệt yêu cầu (dự trù) thuốc vật tư cho kho khác** (đọc đúng nhãn menu đang hiện). Dấu hiệu đúng: danh sách phiếu chờ duyệt hiện.

**Bước 21.** Chọn **Tên kho = kho chẵn** (kho xuất) trước, rồi lọc ngày/trạng thái chờ duyệt. Chưa chọn kho thì không thấy phiếu.

**Bước 22.** Tìm đúng mã phiếu đã ghi ở Bước 7, mở phiếu.

**Bước 23.** Đối chiếu từng dòng: thuốc đúng ID, lô, hạn, số lượng, chiều kho chẵn → lẻ BHYT. Sai bất kỳ dòng nào: không duyệt, trả phiếu/sửa theo quy định đơn vị.

**Bước 24.** Bấm **Duyệt phiếu**, chấp nhận/xác nhận theo nhãn thật nếu hệ thống hỏi. Dấu hiệu đúng: phiếu chuyển trạng thái **Đã duyệt**.

**Bước 25.** Ghi lại mã phiếu và trạng thái đã duyệt để kho lẻ xác nhận nhập. Chưa duyệt thì bác sĩ chưa kê được từ số lượng này.

### 5.4 Xác nhận nhập và kiểm tra tồn kho lẻ

**Bước 26.** Kho lẻ BHYT mở lại phiếu đã duyệt, bấm **xác nhận nhập** theo đúng nhãn nút trên phiếu nếu form yêu cầu. Dấu hiệu đúng: phiếu hoàn thành/đã nhập.

**Bước 27.** Kiểm tra tồn **kho lẻ BHYT**: tìm thuốc đúng ID. Dấu hiệu đúng: tồn tăng đúng số lượng chuyển, đúng số lô và hạn dùng.

**Bước 28.** Kiểm tra tồn **kho chẵn** giảm đúng số lượng đã chuyển của đúng lô. Hai kho lệch nhau: ghi mã phiếu, ID, lô, số lượng hai kho báo trưởng khoa, không tạo phiếu bù tùy tiện.

**Bước 29.** Đã duyệt mà tồn kho lẻ chưa tăng: thường chưa xác nhận nhập ở Bước 26. Đã xác nhận nhập mà vẫn chưa tăng: ghi nguyên văn trạng thái phiếu báo quản trị/trưởng khoa, không lập phiếu chuyển trùng.

**Bước 30.** Chỉ khi tồn kho lẻ đúng mới báo phòng khám/bác sĩ thuốc đã sẵn sàng kê. Chuyển kho Dịch vụ làm tương tự: kho xuất kho chẵn, kho nhận kho Dịch vụ, duyệt và xác nhận nhập đủ khâu.

---

## 6. Cấu hình để bác sĩ kê được đơn thuốc

Kho lẻ có tồn chưa đủ. Phải đủ 4 nhóm: phòng ban dùng kho, quyền kho, BS chỉ định, tham số Loại TT. Nhân viên Dược kiểm tra và báo đúng ý thiếu; phần phân quyền/tham số do quản trị thực hiện, không thao tác vào tài khoản quản trị.

### 6.1 Phòng ban sử dụng kho và quyền kho

**Bước 1.** Quản trị vào **Danh mục → Phòng ban sử dụng kho vật tư**, cấu hình đủ 5 ý: Loại KCB, Loại kê, **Kho lẻ BHYT**, Khoa/phòng khám, Đối tượng BHYT.

**Bước 2.** Phòng khám kê thuốc Viện phí thì cấu hình thêm dòng **kho Dịch vụ** đúng phòng khám và đối tượng Viện phí.

**Bước 3.** Cấp quyền dữ liệu kho lẻ BHYT cho bác sĩ phòng khám và nhân viên Dược cấp thuốc; quyền khoa/phòng đúng phạm vi làm việc.

**Bước 4.** Dấu hiệu đúng: bác sĩ mở Chỉ định thuốc, vật tư thấy ô **Kho thuốc** có kho lẻ BHYT chọn được. Chỉ hiện “Tất cả” hoặc không hiện kho là thiếu Bước 1–3.

### 6.2 BS chỉ định hiện tên

**Bước 1.** Quản trị mở hồ sơ nhân viên bác sĩ: loại Bác sĩ/Y sĩ, chứng chỉ hành nghề còn hiệu lực, trạng thái Đang hoạt động.

**Bước 2.** Qua **tab Người dùng** gắn đúng tài khoản đăng nhập của bác sĩ.

**Bước 3.** Phần dưới form gắn đúng **Khoa khám bệnh/Phòng khám bệnh** nơi bác sĩ kê thuốc và loại khám BHYT.

**Bước 4.** Bác sĩ đăng nhập tài khoản của mình, thiết lập đúng khoa/phòng khám. Dấu hiệu đúng: ô **BS chỉ định** hiện tên bác sĩ hoặc chọn được tên. Trống/Không có dữ liệu là thiếu Bước 1–3.

### 6.3 Tham số Loại TT

**Bước 1.** Quản trị vào cấu hình nghiệp vụ nhóm **KB_CHIDINHTVT**, ghi lại giá trị cũ trước khi sửa.

**Bước 2.** Đặt `layTTBangMap = 1` để hệ thống tự lấy loại thanh toán theo bảng map thuốc vật tư.

**Bước 3.** Đặt `themThuocDmDoiTuong = 0` để lấy loại thanh toán trong danh mục.

**Bước 4.** Bấm **Lưu**, mở lại kiểm tra vẫn đúng 1 và 0.

**Bước 5.** Bác sĩ **đăng xuất rồi đăng nhập lại** để nạp cấu hình. Chỉ tải lại trang có thể chưa đủ.

### 6.4 Thử khô trước khi kê thật

**Bước 1.** Bác sĩ mở **Chỉ định thuốc, vật tư** của bệnh nhân TEST hoặc màn thử theo quy định đơn vị, chọn Kho thuốc = kho lẻ BHYT.

**Bước 2.** Kiểm tra BS chỉ định có tên.

**Bước 3.** Gõ mã VT một thuốc Thuốc thường, kiểm tra gợi ý hiện đúng ID, tồn kho lẻ, giá BHYT, hạn dùng.

**Bước 4.** Đủ 4 dấu hiệu: đúng kho, BS có tên, thuốc đúng ID có tồn, giá BHYT có số → thuốc sẵn sàng kê. Thiếu dấu hiệu nào quay lại đúng mục thiếu, không kê cho bệnh nhân thật để thử lỗi.

---

## 7. Bác sĩ kê đơn — Dược cần biết để hỗ trợ

**Bước 1.** Bệnh nhân BHYT đang khám đúng phòng, đã có chẩn đoán. Bệnh nhân Viện phí phải xác nhận viện phí xong và kê kho Dịch vụ.

**Bước 2.** Bác sĩ vào **Ngoại trú → Khám bệnh**, mở đúng bệnh nhân, bấm **Chỉ định thuốc, vật tư**.

**Bước 3.** Chọn Loại kê thuốc từ kho, **Kho thuốc = kho lẻ BHYT**, kiểm tra BS chỉ định có tên.

**Bước 4.** Nhập/chọn **TG chỉ định** nhỏ hơn **TG sử dụng**.

**Bước 5.** Gõ mã VT/tên thuốc, click đúng dòng đúng ID, tồn kho lẻ, giá BHYT, hạn dùng. Không thấy thuốc: kiểm tra đúng kho chưa, đã map kho lẻ chưa (mục 3), phiếu chuyển đã duyệt/xác nhận nhập chưa (mục 5).

**Bước 6.** Nhập Đường dùng, Số ngày, Sáng rồi bấm **Enter** để hệ thống tự nhảy **SL**; không gõ tay ô SL. Nhập tiếp Trưa/Chiều/Tối và Cách dùng theo chỉ định bác sĩ.

**Bước 7.** Bấm **Thêm dòng**. Dấu hiệu đúng: thuốc xuống lưới, **Loại TT hiện BHYT**, Đơn giá/Thành tiền có số, Kho là kho lẻ BHYT. Trước Thêm dòng Loại TT trống/bị khóa chưa kết luận lỗi; sau Thêm dòng vẫn trống mới rà mục 8.

**Bước 8.** Bác sĩ đọc cảnh báo trùng thuốc, hết tồn, hạn dùng, hạn thẻ, tương tác/dị ứng và quyết định lại nếu bị chặn. Dược không quyết định liều thay bác sĩ.

**Bước 9.** Bấm **Lưu**. Dấu hiệu đúng: lưu thành công, phiếu thuốc hiện trong chỉ định. Kê xong **chưa trừ kho**.

---

## 8. Dược duyệt phát/xuất thuốc và kiểm tra trừ kho

**Bước 1.** Ghi lại tồn kho lẻ BHYT trước cấp của đúng ID và số lô trên đơn.

**Bước 2.** Vào **Dược → Duyệt phát thuốc ngoại trú**.

**Bước 3.** Chọn **Tên kho = kho lẻ BHYT** trước. Chưa chọn kho thì không hiện phiếu hoặc nút bị khóa.

**Bước 4.** Chọn khoảng ngày và trạng thái phiếu, bấm **Tìm kiếm (F3)**.

**Bước 5.** Mở đúng phiếu của đúng bệnh nhân. Đối chiếu: họ tên/mã bệnh án, thuốc đúng ID, số lô, hạn dùng, số lượng đã kê, Loại TT BHYT.

**Bước 6.** Kiểm tra tồn kho lẻ còn đủ số lượng cấp. Thiếu tồn: không cấp một phần tùy tiện, báo bác sĩ/trưởng khoa Dược xử lý theo quy định.

**Bước 7.** Lấy thuốc thật đúng lô/hạn, đối chiếu nhãn thuốc với phiếu trước khi duyệt phát.

**Bước 8.** Bấm **Duyệt phát** theo nhãn thật, xác nhận nếu hệ thống hỏi. Dấu hiệu đúng: phiếu chuyển trạng thái đã duyệt/đã phát. Đây là bước dược xuất thuốc.

**Bước 9.** Kiểm tra tồn kho lẻ BHYT sau cấp. Dấu hiệu đúng: **tồn giảm đúng SL đã duyệt phát** của đúng ID/lô. Bác sĩ kê xong chưa trừ kho, dược duyệt phát/xuất mới trừ kho.

**Bước 10.** Tồn chưa giảm: ghi nguyên văn trạng thái phiếu, mã phiếu, ID/lô/SL báo trưởng khoa/quản trị. Không duyệt phát/cấp trùng lần hai.

**Bước 11.** In phiếu/đơn thuốc nếu đơn vị dùng giấy, đối chiếu đúng người, đúng thuốc, đúng số lượng, cách dùng trước khi giao và hướng dẫn bệnh nhân theo đơn bác sĩ.

**Bước 12.** Bệnh nhân Viện phí: chọn Tên kho = kho Dịch vụ, các bước còn lại như trên, chỉ cấp sau khi đã xác nhận viện phí.

---

## 9. Bảng lỗi — nguyên nhân — cách xử lý

| Lỗi gặp | Nguyên nhân | Cách xử lý |
|---|---|---|
| Map không thấy nhóm Thuốc thường | Sai màn hình, thiếu quyền, nhóm chưa khai | Mục 3 Bước 1–3; báo quản trị nếu thiếu quyền |
| Map xong kho vẫn không thấy thuốc khi nhập | Map nhầm kho hoặc nhầm ID | Mục 3 Bước 2, 6, 11 kiểm tra đúng kho/đúng ID |
| Nhập kho không thấy thuốc | Chưa map kho chẵn | Mục 3 map hàng loạt Thuốc thường vào kho chẵn |
| Nhập 1 hộp tồn lẻ sai | Khai quy cách sai cấp hộp/vỉ/viên | Dừng phiếu, sửa mục 1 Bước 8–9, nhập lại; không sửa số lẻ tay |
| Thành tiền phiếu nhập lệch chứng từ | Đơn giá sai cấp quy cách | Mục 4 Bước 17–18, 22–23 |
| Lưu phiếu nhập xong kho chẵn chưa có tồn | Mới lưu, chưa bấm Nhập kho | Mục 4 Bước 29–30 |
| Chuyển kho không hiện Kho xuất | Thiếu Kho bù hoặc quyền kho | Mục 2 Bước 5, mục 6.1 |
| Phiếu chuyển lưu xong kho lẻ chưa có tồn | Chưa gửi/duyệt/xác nhận nhập | Mục 5 Bước 19, 24, 26–27 |
| Đã duyệt chuyển kho, tồn kho lẻ chưa tăng | Chưa xác nhận nhập | Mục 5 Bước 26 |
| Ô Kho thuốc chỉ hiện Tất cả | Thiếu Phòng ban sử dụng kho | Mục 6.1 Bước 1 |
| BS chỉ định trống/Không có dữ liệu | Bác sĩ chưa gắn khoa/phòng/loại khám BHYT, thiếu CCHN | Mục 6.2 |
| Kê tìm thuốc Không có dữ liệu | Sai kho, chưa map kho lẻ, chưa chuyển/duyệt/xác nhận nhập, sai ID | Mục 3, mục 5, mục 7 Bước 5 |
| Loại TT trống sau Thêm dòng, lưu báo thiếu | Nhóm BHXH trống, giá BHYT 0, chưa DM gửi BH/kê lẻ, tham số sai, chưa đăng nhập lại | Mục 1 Bước 10–13, mục 6.3 |
| Duyệt phát không thấy phiếu/nút khóa | Chưa chọn kho, sai ngày/trạng thái, đơn chưa lưu, thiếu quyền | Mục 8 Bước 3–5 |
| Cấp xong tồn không giảm | Phiếu chưa duyệt phát thật | Mục 8 Bước 8–10, không cấp trùng |
| Tồn hai kho lệch sau chuyển | Sai lô/số lượng, phiếu chưa hoàn thành | Ghi mã phiếu/ID/lô/số hai kho báo trưởng khoa, không tạo phiếu bù tùy tiện |

---

## 10. Checklist chốt cho nhân viên Dược mới

### Trước khi bác sĩ kê

- [ ] Danh mục: đúng ID/mã VT, nhà sản xuất, quy cách hộp/vỉ/viên, giá BHYT, Nhóm BHXH = Thuốc, DM gửi BH, kê lẻ, đang hoạt động.
- [ ] Map hàng loạt Thuốc thường vào kho chẵn và kho lẻ BHYT, số lượng hai kho khớp; kho Dịch vụ theo phạm vi đã chốt.
- [ ] Thủ kho kho lẻ đã chọn, Kho bù là kho chẵn.
- [ ] Nhập kho chẵn: đúng chứng từ/nhà cung cấp/quy cách/lô/hạn/đơn giá, phiếu đã nhập thật, tồn kho chẵn đúng quy đổi lẻ.
- [ ] Chuyển kho: lưu → gửi → duyệt → xác nhận nhập, tồn kho lẻ đúng ID/lô/hạn/SL, tồn kho chẵn giảm đúng.
- [ ] Phòng ban dùng kho + quyền kho + BS chỉ định + tham số `layTTBangMap=1`, `themThuocDmDoiTuong=0`, đăng nhập lại.
- [ ] Thử khô đủ: đúng kho lẻ BHYT, BS có tên, thuốc đúng ID có tồn, giá BHYT có số.

### Khi cấp thuốc

- [ ] Chọn đúng kho trước khi tìm phiếu.
- [ ] Đối chiếu đúng bệnh nhân, ID thuốc, lô, hạn, SL, Loại TT.
- [ ] Duyệt phát xong kiểm tra tồn giảm đúng SL.
- [ ] In/giao thuốc đối chiếu đúng người, đúng thuốc, đúng SL, cách dùng theo đơn.

*Lưu ý:* file này là hướng dẫn thao tác Dược His 4.0 cho nhân viên mới, bổ sung chi tiết nhập kho/chuyển kho cho bản `HDSD-DUOC-VIEN-PHI-CHI-TIET.md`, không thay quy định chuyên môn, giá thuốc, thầu hay quy trình kiểm kê của đơn vị. Nhãn nút/trường trên hệ thống thật khác file thì đọc đúng nhãn thật và báo trưởng khoa cập nhật hướng dẫn.
