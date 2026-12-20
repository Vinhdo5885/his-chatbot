# HDSD chi tiết Dược và Viện phí — His 4.0 (người mới)

Dành cho dược sĩ, bác sĩ kê đơn và nhân viên viện phí thao tác lần đầu. Mỗi bước chỉ làm **một thao tác**, thấy **Dấu hiệu đúng** mới sang bước tiếp. Nhãn nút/trường chưa khảo sát form thật thì đọc đúng chữ đang hiện trên màn hình, không đoán, không bấm nút không rõ. Gặp cảnh báo: dừng, ghi nguyên văn thông báo, không bấm lặp. HDSD không quyết định liều thay bác sĩ, không tự đặt giá thuốc/giá dịch vụ khi chưa có căn cứ, không tự thêm dịch vụ tại TYT.

Thứ tự toàn trình Dược: **khai danh mục thuốc + quy cách nhà sản xuất → map thuốc vào kho → nhập kho chẵn theo quy cách → chuyển kho lẻ + duyệt + xác nhận nhập → cấu hình phòng ban dùng kho/BS chỉ định/tham số → qua cổng kiểm tra A0 → bác sĩ kê đơn → dược duyệt phát/xuất, trừ kho**. Map/cấu hình làm đầy đủ ngay bước đầu, không để bác sĩ kê thuốc thiếu rồi mới vào map thuốc.

Thứ tự toàn trình Viện phí: **kiểm tra đối tượng/bảng kê → thu/xác nhận viện phí (Viện phí) hoặc duyệt kế toán → in bảng kê chi phí → kiểm tra bảng kê/XML → duyệt bảo hiểm → gửi cổng + Log**.

---

# PHẦN A — DƯỢC

## A0. Cổng kiểm tra đầu vào — map/cấu hình đủ trước, mới được kê thuốc

Nguyên tắc chốt: **không để bác sĩ kê thuốc nào thiếu mới vào map thuốc**. Dược/quản trị làm đủ A1 → A2 → A3 → A4 → A5 và ký checklist dưới đây **trước** khi bác sĩ mở màn kê đơn. Thiếu bất kỳ ý nào: dừng, bổ sung ngay ở bước đó, **không kê thử, không kê tạm kho khác, không chờ lỗi rồi mới map**.

Kiểm tra theo thứ tự, đủ mới qua cổng:

1. **Danh mục đủ:** đúng ID/mã VT/hàm lượng/đơn vị, nhà sản xuất, quy cách hộp/vỉ/viên, giá BHYT > 0, Nhóm BHXH = Thuốc, DM gửi BH, Thuốc được kê lẻ, đang hoạt động/còn hiệu lực (A1).
2. **Map đủ:** cùng ID đã map vào kho chẵn **và** kho lẻ BHYT (Viện phí thêm kho Dịch vụ); kho lẻ có thủ kho; Kho bù kho chẵn đã tích (A2).
3. **Tồn đủ:** nhập kho chẵn theo quy cách đã nhập thật; chuyển chẵn → lẻ đã gửi, duyệt, xác nhận nhập; tồn kho lẻ đúng ID/lô/hạn/SL (A3, A4).
4. **Cấu hình đủ:** Phòng ban sử dụng kho đủ Loại KCB/Loại kê/kho lẻ BHYT/khoa-phòng/đối tượng BHYT; quyền dữ liệu kho đủ; BS chỉ định hiện tên đúng khoa/phòng + loại khám BHYT; `layTTBangMap=1`, `themThuocDmDoiTuong=0`, đã lưu và đăng nhập lại (A5).
5. **Thử khô trước khi kê thật:** mở Chỉ định thuốc, vật tư bằng tài khoản bác sĩ, chọn kho lẻ BHYT, tìm thuốc đúng ID thấy tồn/giá BHYT/hạn dùng, BS chỉ định có tên. Chưa thấy đủ 4 dấu hiệu này: chưa qua cổng, quay lại ý thiếu ở trên, không kê cho bệnh nhân.

Chỉ khi qua đủ 5 ý mới sang A6 kê đơn. Thuốc mới đưa vào dùng lần đầu, thuốc đổi nhà sản xuất/quy cách, đổi kho, đổi phòng khám đều phải qua lại cổng A0.

## A1. Khai danh mục thuốc và quy cách nhà sản xuất

Quy cách nhà sản xuất là cách đóng gói trên bao bì: ví dụ hộp 10 vỉ × 10 viên = 100 viên. Đơn vị lẻ để kê/cấp thường là viên. Khai sai quy cách thì nhập 1 hộp hệ thống quy đổi sai số viên, tồn kho và tiền đều sai.

**Bước 1.** Vào **Danh mục → Danh mục dược → Danh mục thuốc vật tư**. Dấu hiệu đúng: bảng danh mục thuốc vật tư hiện. Không thấy menu: thiếu quyền chức năng, báo quản trị.

**Bước 2.** Tìm thuốc theo tên/mã VT. Dấu hiệu đúng: thấy các dòng cùng tên. Nhiều dòng trùng tên khác hàm lượng/đơn vị: chưa chọn vội, mỗi dòng một ID riêng.

**Bước 3.** Chọn đúng **một dòng theo ID/mã VT/hàm lượng/dạng bào chế/đơn vị tính** cần dùng, ghi lại ID và mã VT. Dấu hiệu đúng: xác định duy nhất 1 thuốc. Không tự tạo mã thuốc mới, không chọn đại dòng trùng tên khác ID.

**Bước 4.** Mở chi tiết thuốc, kiểm tra **Đơn vị tính** (đơn vị lẻ: viên, ống, chai...) và **Đường dùng**. Dấu hiệu đúng: khớp bao bì/quy định. Trống/sai đơn vị làm dòng kê thiếu thông tin.

**Bước 5.** Kiểm tra trường **Nhà sản xuất** nếu form có: chọn/nhập đúng nhà sản xuất ghi trên bao bì/chứng từ. Dấu hiệu đúng: tên nhà sản xuất khớp bao bì. Không thấy nhà sản xuất trong danh mục chọn: báo dược/quản trị bổ sung danh mục, không ghi tên gần giống.

**Bước 6.** Khai **quy cách đóng gói** theo bao bì nhà sản xuất: đọc đúng nhãn trường quy cách/đơn vị quy đổi trên form. Ví dụ hộp 10 vỉ, mỗi vỉ 10 viên thì quy đổi 1 hộp = 100 viên. Dấu hiệu đúng: hệ thống hiện quan hệ quy đổi hộp → vỉ → viên khớp bao bì. Lỗi thường gặp: khai 1 hộp = 10 viên (thiếu một cấp vỉ) làm tồn lẻ thiếu 10 lần.

**Bước 7.** Kiểm tra **Giá BHYT** lớn hơn 0, đúng quyết định giá/ngày hiệu lực của đơn vị (thuốc BHYT). Dấu hiệu đúng: giá BHYT hiện số. Giá BHYT = 0/trống làm Đơn giá/Loại TT không nạp khi kê.

**Bước 8.** Gán **Nhóm BHXH = Thuốc** (thuốc BHYT). Dấu hiệu đúng: trường Nhóm BHXH hiện “Thuốc”. Lỗi đã gặp thật 20/12/2026: Nhóm BHXH trống thì Loại TT không nạp, Lưu báo “Thông tin kê thuốc bị thiếu!”.

**Bước 9.** Tích **DM gửi BH** nếu thuốc thuộc danh mục gửi bảo hiểm; tích **Thuốc được kê lẻ** nếu bác sĩ kê lẻ theo viên/đơn vị nhỏ. Dấu hiệu đúng: hai ô đã tích theo quy định đơn vị.

**Bước 10.** Kiểm tra trạng thái **Đang hoạt động** và ngày hiệu lực BHYT/danh mục gửi BH nếu form có. Hết hiệu lực/ngừng hoạt động thì không kê được.

**Bước 11.** Bấm **Lưu/Cập nhật** theo nhãn thật, tìm lại đúng ID mở lại. Dấu hiệu đúng: nhà sản xuất, quy cách, Nhóm BHXH, giá BHYT, DM gửi BH, kê lẻ còn nguyên sau khi mở lại.

## A2. Map thuốc vào kho (làm trước khi nhập/chuyển/kê)

Thuốc chưa map vào kho nào thì kho đó không thấy thuốc khi nhập, chuyển hay kê, dù thuốc đã có trong danh mục.

**Bước 1.** Vào **Danh mục → Danh mục dược → Danh mục kho**, mở **kho chẵn**: đúng loại kho, đang hoạt động.

**Bước 2.** Mở **kho lẻ BHYT**, chọn **Thủ kho** là nhân viên dược phụ trách. Thủ kho trống là cấu hình thiếu đã gặp thật, bổ sung trước duyệt phát/xuất thuốc.

**Bước 3.** Ở kho lẻ BHYT, tích **Kho bù** là kho chẵn được phép chuyển/dự trù sang kho lẻ, rồi lưu. Thiếu Kho bù thì chuyển kho không hiện Kho xuất.

**Bước 4.** Vào **Danh mục → Danh mục dược → Map thuốc vật tư vào kho**, chọn **kho chẵn**, chọn nhóm thuốc, tìm thuốc đúng ID đã ghi ở A1, thêm vào kho. Dấu hiệu đúng: thuốc nằm trong danh sách thuốc đã có trong kho chẵn.

**Bước 5.** Vẫn ở Map thuốc vật tư vào kho, chọn **kho lẻ BHYT**, thêm **cùng ID thuốc**. Dấu hiệu đúng: thuốc nằm trong kho lẻ BHYT. Map nhầm ID khác thì tồn một thuốc, kê tìm thuốc kia báo Không có dữ liệu.

**Bước 6.** Thuốc dùng cho bệnh nhân Viện phí thì map thêm vào **kho Dịch vụ** theo quy định. Thuốc BHYT lấy kho lẻ BHYT, không lấy kho Dịch vụ thay thế. Mỗi đối tượng đúng kho của đối tượng đó.

## A3. Nhập kho chẵn theo quy cách nhà sản xuất

**Bước 1.** Vào **Dược → Nhập kho → Nhập xuất thuốc vật tư từ nhà cung cấp**. Dấu hiệu đúng: danh sách phiếu nhập/xuất hiện.

**Bước 2.** Bấm **Tạo phiếu nhập kho**. Dấu hiệu đúng: form phiếu nhập mở, mã phiếu hệ thống tự sinh.

**Bước 3.** Chọn **Kho lập = kho chẵn**. Không thấy kho chẵn: thiếu quyền kho/phòng ban sử dụng kho, báo quản trị, xem A5.

**Bước 4.** Nhập **Ngày lập, Số chứng từ, Ngày chứng từ** theo chứng từ thật.

**Bước 5.** Chọn **Nhà cung cấp** (trường bắt buộc). Chưa có nhà cung cấp trong danh mục: báo dược/quản trị bổ sung, không chọn nhà cung cấp khác thay thế.

**Bước 6.** Tích **Trong thầu** chỉ khi phiếu thuộc hợp đồng/đấu thầu; nhập chiết khấu %/VAT nếu chứng từ có.

**Bước 7.** Ở ô **Mã thuốc**, gõ mã VT hoặc tên thuốc, chờ gợi ý, chọn đúng dòng **đúng ID**, hàm lượng, đơn vị đã ghi ở A1. Dấu hiệu đúng: dòng thuốc xuống lưới đúng mã/tên/hàm lượng.

**Bước 8.** Chọn **quy cách đóng gói** trên dòng nếu màn hình có lựa chọn quy cách (hộp/vỉ/viên). Dấu hiệu đúng: quy cách hiện đúng bao bì nhà sản xuất đã khai ở A1 Bước 6. Không có lựa chọn quy cách trên phiếu: nhập số lượng theo đơn vị hệ thống đang hiện và kiểm tra quy đổi ở Bước 9, không tự nhân tay hai lần.

**Bước 9.** Nhập **Số lượng theo quy cách** trên chứng từ (ví dụ 2 hộp), rồi kiểm tra hệ thống quy đổi ra đơn vị lẻ trên dòng (2 hộp × 100 = 200 viên). Quy đổi sai: dừng, quay lại A1 Bước 6 sửa khai quy cách, không nhập tiếp và không sửa số lượng lẻ tay cho khớp.

**Bước 10.** Nhập **Số lô** theo bao bì/chứng từ.

**Bước 11.** Nhập **Hạn dùng** theo bao bì. Hạn đã qua: dừng, không nhập, báo dược xử lý hàng hết hạn theo quy định.

**Bước 12.** Nhập **Đơn giá** đúng quy cách đã chọn: giá theo hộp thì nhập giá hộp, giá theo viên thì nhập giá viên. Kiểm tra **Thành tiền, Tiền chiết khấu, Tiền VAT, Tổng cộng** tự tính khớp chứng từ. Lệch tiền thường do đơn giá sai cấp quy cách.

**Bước 13.** Thêm các dòng thuốc khác lặp lại Bước 7–12, mỗi dòng đúng ID/lô/hạn/quy cách riêng.

**Bước 14.** Bấm **Lưu phiếu (F4)**, kiểm tra lại toàn phiếu, rồi bấm **Nhập kho/Nhập kho luôn** theo nhãn thật đến khi phiếu ở trạng thái đã nhập/đã kết thúc. Dấu hiệu đúng: thông báo thành công.

**Bước 15.** Kiểm tra tồn kho chẵn: tìm thuốc đúng ID. Dấu hiệu đúng: tồn tăng đúng số đơn vị lẻ đã quy đổi, đúng số lô/hạn dùng. Mới lưu nháp thì kho chẵn chưa có tồn để chuyển kho lẻ.

## A4. Chuyển kho chẵn sang kho lẻ BHYT, duyệt và xác nhận nhập

**Bước 1.** Xác định chiều chuyển: kho lẻ BHYT nhận thuốc từ kho chẵn. Kho lẻ lập phiếu dự trù xin thuốc, hoặc kho chẵn lập phiếu điều chuyển theo quy định đơn vị. Không chắc chiều phiếu: hỏi dược, không tạo thử cả hai chiều.

**Bước 2.** Vào **Dược → Điều chuyển giữa các kho → Nhập xuất từ kho khác**, bấm nút tạo phiếu dự trù/điều chuyển theo nhãn thật. Dấu hiệu đúng: form phiếu mở.

**Bước 3.** Chọn **Kho lập = kho lẻ BHYT** (nếu kho lẻ lập dự trù) và **Kho xuất = kho chẵn**. Dấu hiệu đúng: chiều phiếu chẵn → lẻ BHYT. Không hiện Kho xuất: thiếu Kho bù (A2 Bước 3) hoặc thiếu quyền kho.

**Bước 4.** Nhập **Ngày lập**.

**Bước 5.** Thêm thuốc đúng ID, chọn đúng số lô/hạn dùng, nhập số lượng chuyển theo đơn vị lẻ, không vượt tồn kho chẵn. Dấu hiệu đúng: dòng phiếu hiện tồn kho chẵn đủ.

**Bước 6.** Bấm **Lưu phiếu**, rồi **Gửi yêu cầu** nếu quy định phải gửi duyệt. Dấu hiệu đúng: phiếu đã lưu/đã gửi duyệt.

**Bước 7.** Kho duyệt vào **Dược → Duyệt yêu cầu → Duyệt yêu cầu (dự trù) thuốc vật tư cho kho khác**, mở đúng phiếu, kiểm tra thuốc/lô/số lượng, bấm **Duyệt phiếu** và chấp nhận theo nhãn thật. Dấu hiệu đúng: phiếu Đã duyệt. Chưa duyệt thì kho lẻ chưa có tồn để kê.

**Bước 8.** Kho lẻ BHYT **xác nhận nhập** theo đúng nhãn nút trên phiếu đã duyệt nếu form yêu cầu. Dấu hiệu đúng: phiếu hoàn thành/đã nhập.

**Bước 9.** Kiểm tra tồn kho lẻ BHYT đúng ID/lô/hạn. Dấu hiệu đúng: tồn kho lẻ tăng đúng số lượng chuyển. Đã duyệt mà tồn chưa tăng: thường chưa xác nhận nhập ở Bước 8.

## A5. Cấu hình để bác sĩ kê được đơn thuốc

Làm đủ 4 nhóm: phòng ban dùng kho, quyền kho, BS chỉ định, tham số Loại TT. Thiếu một nhóm là kê không được dù kho lẻ đã có tồn.

### A5.1 Phòng ban sử dụng kho và quyền kho

**Bước 1.** Vào **Danh mục → Phòng ban sử dụng kho vật tư**, cấu hình đủ: Loại KCB, Loại kê, **Kho lẻ BHYT**, Khoa/phòng khám, Đối tượng BHYT. Thiếu dòng này thì ô Kho thuốc khi kê không hiện kho lẻ BHYT hoặc chỉ hiện Tất cả (lỗi đã gặp thật).

**Bước 2.** Bệnh nhân Viện phí cấu hình thêm dòng kho Dịch vụ cho đúng phòng khám/đối tượng Viện phí theo quy định đơn vị.

**Bước 3.** Cấp quyền dữ liệu kho lẻ BHYT (và kho Dịch vụ nếu kê Viện phí) cho bác sĩ/dược, quyền khoa/phòng khám đúng phạm vi. Thấy menu nhưng không thấy kho thường là thiếu quyền dữ liệu kho.

### A5.2 BS chỉ định hiện tên

**Bước 1.** Quản trị mở hồ sơ nhân viên bác sĩ: loại Bác sĩ/Y sĩ, chứng chỉ hành nghề còn hiệu lực, trạng thái Đang hoạt động.

**Bước 2.** Qua **tab Người dùng** gắn tài khoản đăng nhập của bác sĩ.

**Bước 3.** Phần dưới form gắn đúng **Khoa khám bệnh/Phòng khám bệnh** và loại khám BHYT của phòng bác sĩ kê thuốc. Gắn sai khoa/phòng thì BS chỉ định trống/Không có dữ liệu (lỗi đã gặp thật).

**Bước 4.** Đăng nhập tài khoản bác sĩ, thiết lập đúng khoa/phòng khám, mở thử Chỉ định thuốc vật tư. Dấu hiệu đúng: BS chỉ định hiện tên/chọn được, ô Kho thuốc có kho lẻ BHYT.

### A5.3 Tham số Loại TT

**Bước 1.** Quản trị vào cấu hình nghiệp vụ nhóm **KB_CHIDINHTVT**, ghi lại giá trị cũ trước khi sửa. Người dùng thường không tự sửa tham số hệ thống.

**Bước 2.** Đặt `layTTBangMap = 1` (tự lấy loại thanh toán theo bảng map thuốc vật tư).

**Bước 3.** Đặt `themThuocDmDoiTuong = 0` (lấy loại thanh toán trong danh mục).

**Bước 4.** Bấm **Lưu**, mở lại kiểm tra vẫn 1 và 0.

**Bước 5.** **Đăng xuất rồi đăng nhập lại** để nạp cấu hình; chỉ tải lại trang có thể chưa đủ.

## A6. Bác sĩ kê đơn thuốc từ kho lẻ BHYT

**Bước 1.** Bệnh nhân đúng đối tượng BHYT, đang khám đúng phòng, đã có chẩn đoán bệnh chính. Bệnh nhân Viện phí phải xác nhận viện phí xong và kê kho Dịch vụ (xem Phần B).

**Bước 2.** Vào **Ngoại trú → Khám bệnh**, mở đúng bệnh nhân, bấm **Chỉ định thuốc, vật tư**. Dấu hiệu đúng: form kê thuốc mở đúng tên bệnh nhân.

**Bước 3.** Chọn Loại kê thuốc từ kho, **Kho thuốc = kho lẻ BHYT**, kiểm tra **BS chỉ định** có tên. Chỉ có Tất cả là quay lại A5.1; BS trống là quay lại A5.2.

**Bước 4.** Nhập/chọn **TG chỉ định** và **TG sử dụng**, TG chỉ định nhỏ hơn TG sử dụng.

**Bước 5.** Gõ mã VT/tên thuốc, click đúng dòng **đúng ID**, tồn kho lẻ, giá BHYT, hạn dùng. Gõ quá dài không ra gợi ý: gõ mã VT hoặc vài ký tự đầu rồi chọn dòng gợi ý. Không thấy thuốc: kiểm tra đúng kho lẻ chưa, thuốc đã map kho lẻ chưa (A2), phiếu chuyển kho đã duyệt/xác nhận nhập chưa (A4).

**Bước 6.** Nhập Đường dùng, Số ngày, Sáng rồi bấm **Enter** để hệ thống tự nhảy **SL**; không gõ tay ô SL. Nhập tiếp Trưa/Chiều/Tối, Cách dùng theo chỉ định bác sĩ.

**Bước 7.** Bấm **Thêm dòng**. Dấu hiệu đúng: thuốc xuống lưới và **Loại TT hiện BHYT**, Đơn giá/Thành tiền có số, Kho là kho lẻ BHYT. *Lưu ý:* trước Thêm dòng Loại TT có thể trống/bị khóa, chưa kết luận lỗi. Sau Thêm dòng vẫn trống: rà A1 Bước 7–9, A2 Bước 2 và 5, A5.1 Bước 1, A5.3.

**Bước 8.** Đọc cảnh báo trùng thuốc/hoạt chất, hết tồn, hạn dùng, hạn thẻ, tương tác/dị ứng. Bị chặn thì bác sĩ quyết định lại, không tìm cách vượt cảnh báo.

**Bước 9.** Bấm **Lưu**. Dấu hiệu đúng: lưu thành công, phiếu thuốc hiện trong chỉ định, BH trả/bệnh nhân trả đúng đối tượng. Báo “Thông tin kê thuốc bị thiếu!” sau Thêm dòng: ghi nguyên văn, rà bảng lỗi A8, không bấm lưu lặp.

## A7. Dược duyệt phát/xuất thuốc và kiểm tra trừ kho

**Bước 1.** Ghi lại tồn kho lẻ BHYT trước cấp của đúng ID/lô để đối chiếu.

**Bước 2.** Vào **Dược → Duyệt phát thuốc ngoại trú**, chọn **Tên kho = kho lẻ BHYT** trước. Chưa chọn kho thì không hiện phiếu/nút khóa.

**Bước 3.** Chọn khoảng ngày/trạng thái, bấm **Tìm kiếm (F3)**, mở đúng phiếu bệnh nhân. Đối chiếu bệnh nhân, thuốc đúng ID/lô/số lượng đã kê. Không thấy phiếu: sai kho/ngày/trạng thái hoặc đơn chưa lưu.

**Bước 4.** Bấm **Duyệt phát** theo nhãn thật. Dấu hiệu đúng: phiếu đã duyệt/đã phát. Đây là bước dược xuất thuốc.

**Bước 5.** Kiểm tra tồn kho lẻ BHYT sau cấp. Dấu hiệu đúng: **tồn giảm đúng SL đã duyệt phát**. Bác sĩ kê xong chưa trừ kho, dược duyệt phát/xuất mới trừ kho. Chưa giảm: ghi nguyên văn trạng thái phiếu, báo dược/quản trị, không duyệt/cấp trùng.

**Bước 6.** In phiếu/đơn nếu đơn vị dùng giấy, đối chiếu đúng người, đúng thuốc, đúng SL trước khi giao.

## A8. Bảng lỗi Dược thường gặp

| Lỗi gặp | Nguyên nhân | Cách xử lý |
|---|---|---|
| Nhập kho không thấy thuốc | Chưa map thuốc vào kho chẵn, sai ID | A2 Bước 4 map đúng ID vào kho chẵn |
| Nhập 1 hộp tồn lẻ sai | Khai quy cách nhà sản xuất sai cấp hộp/vỉ/viên | Dừng phiếu, sửa quy cách ở A1 Bước 6, nhập lại; không sửa số lẻ tay |
| Thành tiền phiếu nhập lệch chứng từ | Đơn giá nhập sai cấp quy cách (giá hộp nhập như giá viên) | A3 Bước 12 nhập đơn giá đúng quy cách đã chọn |
| Chuyển kho không hiện Kho xuất | Thiếu Kho bù/quyền kho | A2 Bước 3 tích Kho bù, cấp quyền kho |
| Phiếu chuyển đã duyệt, kho lẻ chưa có tồn | Chưa xác nhận nhập | A4 Bước 8 xác nhận nhập |
| Ô Kho thuốc chỉ hiện Tất cả | Thiếu Phòng ban sử dụng kho | A5.1 Bước 1 cấu hình đủ 5 ý |
| Tìm thuốc khi kê Không có dữ liệu | Chưa map kho lẻ, chưa chuyển/duyệt/xác nhận nhập, sai ID | A2 Bước 5, A4 Bước 7–9 |
| BS chỉ định trống/Không có dữ liệu | Bác sĩ chưa gắn đúng khoa/phòng/loại khám BHYT, thiếu CCHN | A5.2 |
| Loại TT trống sau Thêm dòng, Lưu báo thiếu | Nhóm BHXH trống, giá BHYT 0, chưa DM gửi BH/kê lẻ, tham số sai, chưa đăng nhập lại | A1 Bước 7–9, A5.3 |
| Duyệt phát không thấy phiếu/nút khóa | Chưa chọn kho, sai ngày/trạng thái, đơn chưa lưu, thiếu quyền | A7 Bước 2–3 |
| Cấp xong tồn không giảm | Phiếu chưa duyệt phát thật | A7 Bước 4–5, không cấp trùng |

### Checklist chốt Dược (ký qua cổng A0 trước khi kê)

- [ ] Danh mục: đúng ID, nhà sản xuất, quy cách hộp/vỉ/viên, giá BHYT, Nhóm BHXH = Thuốc, DM gửi BH, kê lẻ.
- [ ] Map cùng ID vào kho chẵn + kho lẻ BHYT (+ kho Dịch vụ cho Viện phí); thủ kho, Kho bù đủ.
- [ ] Nhập kho chẵn theo quy cách, quy đổi lẻ đúng, phiếu đã nhập/đã kết thúc.
- [ ] Chuyển chẵn → lẻ: gửi, duyệt, xác nhận nhập, tồn kho lẻ đúng lô/hạn/SL.
- [ ] Phòng ban dùng kho + quyền kho + BS chỉ định + tham số `layTTBangMap=1`, `themThuocDmDoiTuong=0`, đăng nhập lại.
- [ ] Kê: Thêm dòng hiện Loại TT BHYT, Lưu thành công.
- [ ] Dược Duyệt phát xong tồn kho lẻ giảm đúng SL.

---

# PHẦN B — VIỆN PHÍ

## B1. Kiểm tra đối tượng và bảng kê trước khi thu/duyệt

**Bước 1.** Mở đúng bệnh nhân, đối chiếu họ tên, mã bệnh án, đối tượng BHYT/Viện phí/Miễn phí, phòng khám. Sai đối tượng thì chuyển đối tượng trước (Viện phí và bảo hiểm → Chuyển đối tượng), không thu/duyệt trên đối tượng sai.

**Bước 2.** Kiểm tra lượt khám đã kết thúc chưa, CLS đã có kết quả chưa, thuốc đã kê/cấp chưa. Chưa kết thúc/chưa đủ kết quả CLS thì chưa duyệt bảo hiểm.

**Bước 3.** Mở bảng kê, đọc từng dòng: khám, CLS, thuốc, thủ thuật; cột tổng tiền, BH trả, bệnh nhân trả. Dòng sai sửa ở chức năng gốc (khám/CLS/thuốc), không sửa tay bảng kê/bản in.

**Bước 4.** Đối tượng KCB tại TYT mặc định **1.2**; hệ thống tự điền đối tượng không khớp bệnh nhân thì sửa đúng trước duyệt, sai đối tượng làm bảng kê/XML sai.

## B2. Thu/xác nhận viện phí (bệnh nhân Viện phí)

Bệnh nhân Viện phí chưa xác nhận viện phí thì chưa khám/kê/cấp thuốc tiếp được.

**Bước 1.** Vào **Viện phí và bảo hiểm → Thu viện phí** (đọc đúng nhãn menu đang hiện: Thu viện phí bệnh nhân). Dấu hiệu đúng: màn thu có bộ lọc ngày, ô tìm bệnh nhân, danh sách dịch vụ cần thu.

**Bước 2.** Tìm đúng bệnh nhân theo mã bệnh án/mã bệnh nhân, đối chiếu họ tên, ngày sinh, phòng khám, dịch vụ và số tiền.

**Bước 3.** Tích dịch vụ cần thu theo quy định đơn vị, kiểm tra tổng tiền, hình thức thanh toán, nội dung thu khớp bảng kê.

**Bước 4.** Bấm nút lưu/thu/xác nhận theo đúng nhãn thật, chờ thông báo thành công và phiếu thu được tạo. Đây là bước xác nhận viện phí. Chưa có phiếu thu là chưa xác nhận.

**Bước 5.** In phiếu thu nếu đơn vị dùng giấy, giao bệnh nhân, hướng dẫn tới phòng khám.

**Bước 6.** Kiểm tra lại Khám bệnh: bệnh nhân hiện chờ khám đúng phòng, còn nợ bằng 0 hoặc đúng phần đã xác nhận. Thuốc/dịch vụ phát sinh thêm tiền thì xác nhận bổ sung trước khi duyệt phát nếu hệ thống chặn.

Khách vãng lai không khám (mua thuốc lẻ/dịch vụ lẻ): dùng **Thu tiền tự do** theo HDSD riêng `HDSD-THU-TIEN-KHACH-VANG-LAI.md`, không lập lượt khám giả.

## B3. Duyệt kế toán

**Bước 1.** Sau kết thúc khám và bảng kê đủ dòng, vào chức năng duyệt kế toán theo đúng nhãn menu Viện phí và bảo hiểm đang hiện. Dấu hiệu đúng: danh sách hồ sơ chờ duyệt kế toán hiện.

**Bước 2.** Lọc đúng ngày/khoa/đối tượng, tìm đúng bệnh nhân, mở bảng kê đối chiếu lại tổng tiền, BH trả, bệnh nhân trả, phiếu thu đã thu phần bệnh nhân trả (nếu có).

**Bước 3.** Tích đúng hồ sơ, bấm nút duyệt kế toán theo nhãn thật. Dấu hiệu đúng: trạng thái hồ sơ đổi sang đã duyệt kế toán.

**Bước 4.** Hồ sơ bị chặn: đọc nguyên văn cảnh báo (còn nợ, chưa kết thúc, thiếu kết quả CLS, sai đối tượng), sửa đúng nguyên nhân ở chức năng gốc rồi duyệt lại. Không gỡ duyệt/duyệt lại tùy tiện khi đã gửi XML.

Thứ tự duyệt kế toán và duyệt bảo hiểm theo quy định đơn vị; test thật 20/12/2026 duyệt kế toán xong mới duyệt bảo hiểm thành công.

## B4. In bảng kê chi phí

**Bước 1.** Mở bảng kê của đúng hồ sơ đã kết thúc/duyệt kế toán.

**Bước 2.** Đối chiếu màn hình: khám, CLS, thuốc, thủ thuật, tổng chi phí, BHYT trả, bệnh nhân trả. Thiếu dòng thuốc/CLS: kiểm tra đơn thuốc đã lưu, phiếu CLS đã trả kết quả chưa.

**Bước 3.** Bấm **In bảng kê** theo nhãn thật, kiểm tra bản in/PDF khớp màn hình từng dòng và tổng tiền.

**Bước 4.** Sai bản in: sửa ở chức năng gốc rồi in lại, không sửa tay bản in/PDF.

## B5. Kiểm tra bảng kê/XML trước gửi cổng

**Bước 1.** Vào **Viện phí và bảo hiểm → Duyệt bảo hiểm**, tìm đúng hồ sơ.

**Bước 2.** Đối chiếu bảng kê màn hình với bản in: đủ dòng khám/thuốc/CLS/thủ thuật, đúng mã, đúng tiền BH trả/bệnh nhân trả.

**Bước 3.** Kiểm tra XML đủ các bảng: tổng hợp, thuốc, dịch vụ/CLS, diễn biến, giấy nghỉ hưởng BHXH nếu có. Dấu hiệu đúng: đủ dòng, không thiếu kết quả CLS, không lỗi quy tắc kiểm tra.

**Bước 4.** Lỗi dữ liệu: ưu tiên sửa ở nghiệp vụ gốc (tiếp nhận/khám/CLS/thuốc/kết thúc) rồi kiểm tra lại XML. Chỉ sửa XML trước khi gửi BHXH khi gấp/bất khả kháng, đọc cảnh báo đồng bộ và Log cập nhật sau lưu.

**Bước 5.** Dịch vụ CLS/thủ thuật tại TYT chỉ dùng dịch vụ đã import, được phép tại TYT và đã ánh xạ cổng BHYT; dịch vụ chưa ánh xạ thì không duyệt BHYT dòng đó, báo quản trị import/ánh xạ đúng danh mục, không tự thêm dịch vụ.

## B6. Duyệt bảo hiểm, gửi cổng và Log

**Bước 1.** Tích đúng hồ sơ đã duyệt kế toán, bảng kê/XML đã kiểm tra ở B5.

**Bước 2.** Bấm **Duyệt bảo hiểm** theo nhãn thật. Dấu hiệu đúng: trạng thái hồ sơ đã duyệt bảo hiểm.

**Bước 3.** Gửi hồ sơ/XML lên cổng BHXH theo chức năng gửi của đơn vị (Gửi bảo hiểm theo danh sách/Gửi HOC tùy cấu hình đơn vị).

**Bước 4.** Mở **Log** kiểm tra kết quả gửi: thành công hay lỗi, ghi mã giao dịch/thông báo nguyên văn nếu có.

**Bước 5.** Hồ sơ lỗi: đọc nguyên văn thông báo cổng, sửa đúng nguyên nhân ở nghiệp vụ gốc hoặc XML theo B5 Bước 4, rồi gửi lại. Không gửi trùng khi chưa rõ kết quả lần trước; chưa gửi cổng thì trạng thái vẫn Chưa đẩy BH, chưa coi là đã gửi BHXH.

**Bước 6.** Cần sửa sau duyệt: gỡ duyệt theo quyền trước khi sửa nghiệp vụ, duyệt lại và kiểm tra XML lại từ B5. Đã gửi BHXH thì xử lý theo quy trình BHXH của đơn vị, không tự gỡ/sửa.

## B7. Bảng lỗi Viện phí thường gặp

| Lỗi gặp | Nguyên nhân | Cách xử lý |
|---|---|---|
| BN Viện phí không hiện Khám bệnh/bị chặn kê cấp | Chưa xác nhận viện phí | B2 thu/xác nhận, kiểm tra phiếu thu và còn nợ |
| Đã thu vẫn bị chặn | Thu sai bệnh nhân/dịch vụ/ngày, phiếu thu chưa lưu | B2 Bước 2–4 đối chiếu lại, báo viện phí/quản trị |
| Bảng kê thiếu thuốc/CLS | Đơn chưa lưu, CLS chưa trả kết quả, sai kho/loại TT | Kiểm tra A6/A7 và phiếu CLS, sửa ở gốc |
| BH trả/bệnh nhân trả sai | Sai đối tượng, sai loại TT, dịch vụ chưa ánh xạ BHYT | B1, A6 Bước 7, B5 Bước 5 |
| Duyệt kế toán/bảo hiểm bị chặn | Chưa kết thúc, còn nợ, thiếu kết quả CLS, sai đối tượng KCB | Đọc nguyên văn, sửa gốc, TYT đối tượng 1.2 |
| XML lỗi quy tắc | Thiếu dòng, sai mã/tiền, thiếu giấy nghỉ hưởng, đối tượng sai | B5 kiểm tra từng bảng, sửa gốc trước |
| Gửi cổng lỗi/chưa rõ kết quả | Cổng trả lỗi, mất kết nối, gửi trùng | B6 Bước 4–5 xem Log trước khi gửi lại |
| In bảng kê lệch màn hình | In trước khi duyệt/sửa, in nhầm hồ sơ | B4 đối chiếu rồi in lại đúng hồ sơ |

### Checklist chốt Viện phí

- [ ] Đúng bệnh nhân, đúng đối tượng, TYT đối tượng KCB 1.2, lượt khám đã kết thúc, CLS đủ kết quả.
- [ ] Viện phí: đã thu/xác nhận, có phiếu thu, còn nợ đúng.
- [ ] Duyệt kế toán xong, bảng kê đủ dòng, BH trả/bệnh nhân trả đúng.
- [ ] In bảng kê khớp màn hình.
- [ ] XML đủ bảng, không lỗi quy tắc, dịch vụ đã ánh xạ BHYT/được phép tại TYT.
- [ ] Duyệt bảo hiểm xong, gửi cổng xong, Log thành công; chưa gửi thì ghi rõ Chưa đẩy BH.
