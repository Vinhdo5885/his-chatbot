# HDSD người mới — Chuyển đối tượng, kho thuốc, kê và cấp thuốc (His 4.0)

Dành cho người thao tác phần mềm lần đầu. Mỗi bước chỉ làm **một thao tác**. Làm xong bước nào, nhìn **Dấu hiệu đúng** của bước đó rồi mới sang bước tiếp. Nhãn nút/trường chưa khảo sát form thật thì đọc đúng chữ đang hiện trên màn hình, không đoán, không bấm nút không rõ. Gặp cảnh báo: dừng, ghi nguyên văn thông báo, không bấm lặp.

## 0. Chuẩn bị trước khi bắt đầu

**Bước 1.** Đăng nhập đúng tài khoản được cấp. Dấu hiệu đúng: vào được trang chủ HIS, thấy tên tài khoản của mình.

**Bước 2.** Kiểm tra khoa/phòng đang thiết lập ở chân trang hoặc đầu màn hình. Dấu hiệu đúng: đúng khoa/phòng mình làm việc. Sai khoa/phòng thì đổi thiết lập trước, vì danh sách bệnh nhân, bác sĩ và kho đều lọc theo khoa/phòng.

**Bước 3.** Chuẩn bị giấy tờ: thẻ BHYT/giấy khai sinh của trẻ (nếu chuyển BHYT trẻ em), mã bệnh án/mã bệnh nhân. Không nhập số thẻ tự bịa.

## 1. Chuyển bệnh nhân Viện phí sang BHYT / Miễn phí (trẻ em thẻ tạm)

**Bước 1.** Kiểm tra bệnh nhân đã thu viện phí, đã khám, đã chỉ định/kê thuốc hay đã duyệt bảo hiểm chưa. Chưa thu phí và chưa khám: chuyển thẳng theo các bước dưới. Đã thu/đã khám: dừng, báo viện phí xử lý hoàn/hủy phiếu, gỡ duyệt hoặc điều chỉnh bảng kê theo quyền; không tự hủy/xóa.

**Bước 2.** Bấm menu **Viện phí và bảo hiểm**. Dấu hiệu đúng: menu con mở ra.

**Bước 3.** Bấm **Chuyển đối tượng**. Dấu hiệu đúng: màn hình có bộ lọc ngày, đối tượng hiện tại, đối tượng chuyển và ô tìm kiếm.

**Bước 4.** Chọn **Ngày tiếp nhận** đúng ngày bệnh nhân tiếp nhận. Dấu hiệu đúng: ô ngày hiện đúng ngày đó.

**Bước 5.** Chọn **Đối tượng hiện tại** là Viện phí.

**Bước 6.** Chọn **Đối tượng chuyển** là BHYT hoặc Miễn phí đúng trường hợp.

**Bước 7.** Gõ mã bệnh án hoặc mã bệnh nhân vào ô tìm kiếm. Người mới nên gõ mã, không gõ tên vì dễ trùng.

**Bước 8.** Bấm **Tìm kiếm (F3)**. Dấu hiệu đúng: bảng hiện dòng bệnh nhân.

**Bước 9.** Đối chiếu từng cột: Mã bệnh án, Mã bệnh nhân, Tên bệnh nhân, Ngày sinh, Đối tượng hiện tại, Khoa/Phòng, Trạng thái. Chưa khớp đủ thì không tích chọn. Không thấy dòng: kiểm tra lại ngày tiếp nhận và đối tượng hiện tại rồi tìm lại.

**Bước 10.** Tích checkbox ở đầu dòng đúng bệnh nhân. Dấu hiệu đúng: nút **Chuyển đối tượng** sáng lên. Nút vẫn mờ/khóa: chưa tích dòng, sai trạng thái lượt khám, hoặc tài khoản không có quyền chức năng này — báo quản trị cấp quyền, không bấm Xuất Excel thay cho chuyển.

**Bước 11.** Bấm **Chuyển đối tượng**. Dấu hiệu đúng: form xác nhận mở, hiện đối tượng cũ và đối tượng mới. Đọc đúng nhãn thật trên form này, không đoán tên nút.

**Bước 12.** Chuyển BHYT thường: nhập/kiểm tra số thẻ, hạn thẻ, đối tượng/mức hưởng theo đúng trường form hiện. Dấu hiệu đúng: thông tin khớp thẻ/giấy tờ.

**Bước 13.** Trẻ em thẻ tạm: chọn đúng lựa chọn thẻ tạm/trẻ em nếu form có nhãn đó.

**Bước 14.** Bấm Kiểm tra: nếu hệ thống tự điền mã/thông tin thẻ tạm thì đối chiếu giấy tờ của trẻ trước khi xác nhận; nếu không tự điền hoặc báo loại thẻ tạm không phù hợp thì kiểm tra lại loại thẻ/giấy tờ và nhập theo đúng nhãn thật trên form, không bịa số thẻ (test thật BN TEST 2 tối 20/12/2026 trên site chạy thử phải bỏ tích thẻ tạm, nhập tay mã). Dấu hiệu đúng: mã/thông tin thẻ khớp giấy tờ của trẻ, dù hệ thống tự điền hay nhập tay theo nhãn thật.

**Bước 15.** Đối chiếu thông tin tự điền với giấy tờ của trẻ: họ tên, ngày sinh, đối tượng, hạn thẻ. Sai/thiếu: sửa theo giấy tờ nếu form cho sửa, hoặc dừng hỏi viện phí. Lưu ý lỗi thường gặp: ngày sinh trên hồ sơ là người lớn thì hệ thống chặn thẻ tạm trẻ em (quá tuổi) — phải sửa đúng ngày sinh trẻ hoặc tiếp nhận lại đúng thông tin, không cố chuyển.

**Bước 16.** Chuyển Miễn phí: nhập lý do/căn cứ miễn nếu form yêu cầu. Không có căn cứ miễn thì không chuyển.

**Bước 17.** Nếu form hiện **Giữ loại TT**: đọc kỹ trước khi tích. Tích = dịch vụ đã chỉ định giữ loại thanh toán cũ; bỏ tích = hệ thống cập nhật loại thanh toán theo đối tượng mới, tiền có thể thay đổi. Chỉ chọn theo quy định viện phí của đơn vị.

**Bước 18.** Bấm nút xác nhận/lưu theo đúng nhãn thật trên form, chờ thông báo kết quả. Dấu hiệu đúng: thông báo thành công, không còn popup cảnh báo.

**Bước 19.** Tìm lại bệnh nhân ở Chuyển đối tượng. Dấu hiệu đúng: Đối tượng hiện tại đã là BHYT/Miễn phí.

**Bước 20.** Vào **Ngoại trú**, bấm **Khám bệnh**, tìm bệnh nhân. Dấu hiệu đúng: bệnh nhân có trong danh sách chờ khám đúng phòng, chi phí BHYT trả/bệnh nhân trả đúng đối tượng mới. Chưa thấy: kiểm tra phòng khám đã chọn khi tiếp nhận và trạng thái chờ khám; còn nợ viện phí cũ thì xử lý viện phí trước.

Lỗi thường gặp: trái tuyến, thẻ hết hạn, không đủ điều kiện BHYT, dịch vụ không có giá BHYT — hệ thống chặn chuyển; ghi nguyên văn cảnh báo và báo viện phí/quản trị, không đổi số thẻ để lách.

## 2. Danh mục thuốc vật tư — chọn Paracetamol theo ID/mã VT

**Bước 1.** Vào **Danh mục**, bấm **Danh mục dược**, rồi bấm **Danh mục thuốc vật tư** (đọc đúng nhãn menu đang hiện). Dấu hiệu đúng: bảng danh mục thuốc vật tư hiện các cột mã/tên.

**Bước 2.** Gõ Paracetamol vào ô tìm kiếm của danh mục, bấm nút tìm kiếm theo nhãn thật nếu có. Dấu hiệu đúng: chỉ còn các dòng Paracetamol.

**Bước 3.** Đọc từng dòng: ID, mã VT/mã thuốc, tên, hàm lượng, dạng bào chế, đơn vị tính. Một tên Paracetamol thường có nhiều dòng khác hàm lượng/đơn vị, mỗi dòng một ID riêng.

**Bước 4.** Chọn đúng một dòng theo ID/mã VT cần dùng, ghi lại ID, mã VT, hàm lượng, đơn vị. Dấu hiệu đúng: đã xác định duy nhất một dòng. Không tự tạo mã thuốc mới, không chọn đại dòng trùng tên khác ID.

**Bước 5.** Không thấy Paracetamol: xóa bộ lọc, tìm theo mã VT nếu đã biết mã; vẫn không có thì báo dược/quản trị bổ sung danh mục và map thuốc vào kho, không nhập kho bằng mã tự bịa.

## 3. Nhập thuốc vào kho chẵn

**Bước 1.** Vào **Dược**, bấm **Nhập kho**, rồi bấm **Nhập xuất thuốc vật tư từ nhà cung cấp**. Dấu hiệu đúng: danh sách phiếu nhập/xuất hiện.

**Bước 2.** Bấm **Tạo phiếu nhập kho**. Dấu hiệu đúng: form phiếu nhập mở, mã phiếu hệ thống tự sinh.

**Bước 3.** Chọn **Kho lập** là kho chẵn. Dấu hiệu đúng: ô kho hiện đúng tên kho chẵn. Không thấy kho chẵn: tài khoản chưa được phân quyền kho hoặc chưa cấu hình phòng ban sử dụng kho — báo quản trị, xem mục 6.

**Bước 4.** Nhập **Ngày lập**, **Số chứng từ**, **Ngày chứng từ** theo chứng từ thật.

**Bước 5.** Chọn **Nhà cung cấp**. Đây là trường bắt buộc; chưa chọn sẽ không lưu được.

**Bước 6.** Tích **Trong thầu** chỉ khi phiếu thuộc hợp đồng/đấu thầu; nhập chiết khấu % nếu chứng từ có.

**Bước 7.** Ở ô **Mã thuốc**, gõ mã VT hoặc tên Paracetamol, chờ danh sách gợi ý hiện.

**Bước 8.** Chọn đúng dòng có ID/mã VT, hàm lượng, đơn vị đã ghi ở mục 2. Dấu hiệu đúng: dòng thuốc xuống lưới phiếu với đúng mã/tên/hàm lượng.

**Bước 9.** Nhập **Số lô** theo bao bì/chứng từ.

**Bước 10.** Nhập **Hạn dùng** theo bao bì. Hạn dùng đã qua: dừng, không nhập.

**Bước 11.** Nhập **Số lượng** nhập kho chẵn.

**Bước 12.** Nhập **Đơn giá** theo chứng từ. Thiếu số lô/hạn dùng/số lượng/đơn giá là lỗi thường gặp khiến không lưu được.

**Bước 13.** Kiểm tra **Thành tiền, Tiền chiết khấu, Tiền VAT, Tổng cộng** hệ thống tự tính có khớp chứng từ không.

**Bước 14.** Bấm **Lưu phiếu (F4)** hoặc **Nhập kho luôn** theo đúng trạng thái phiếu cần. Dấu hiệu đúng: thông báo lưu thành công, phiếu hiện trong danh sách.

**Bước 15.** Tìm lại phiếu, mở chi tiết, kiểm tra kho chẵn đã có dòng Paracetamol đúng ID, số lô, hạn dùng, số lượng. Chưa thấy tồn: phiếu có thể mới lưu nháp chưa nhập kho — đọc trạng thái phiếu, bấm nút nhập kho theo nhãn thật nếu phiếu cho phép.

## 4. Chuyển thuốc kho chẵn sang kho lẻ BHYT

**Bước 1.** Vào **Dược**, bấm **Điều chuyển giữa các kho**, rồi bấm **Nhập xuất từ kho khác**. Dấu hiệu đúng: danh sách phiếu dự trù/hoàn trả hiện.

**Bước 2.** Xác định chiều chuyển trước khi tạo phiếu: kho lẻ BHYT nhận thuốc từ kho chẵn. Đọc đúng nhãn nút tạo phiếu đang hiện; chọn loại phiếu theo quy định đơn vị (dự trù nếu kho nhận lập phiếu xin thuốc, hoàn trả/điều chuyển nếu kho xuất lập phiếu chuyển đi). Không chắc chiều phiếu: hỏi dược, không tạo thử cả hai.

**Bước 3.** Bấm nút tạo phiếu theo nhãn thật. Dấu hiệu đúng: form phiếu mở.

**Bước 4.** Chọn **Kho lập** đúng kho lập phiếu.

**Bước 5.** Chọn kho xuất là kho chẵn và kho nhận là kho lẻ BHYT theo đúng trường form hiện. Dấu hiệu đúng: hai ô kho hiện đúng chiều chẵn sang lẻ BHYT. Không thấy kho xuất/kho nhận: chưa cấu hình kho bù hoặc chưa phân quyền kho — xem mục 6, không chọn kho khác thay thế.

**Bước 6.** Nhập **Ngày lập**.

**Bước 7.** Ở ô **Mã thuốc**, gõ mã VT Paracetamol, chọn đúng dòng đúng ID đã nhập kho chẵn. Dấu hiệu đúng: dòng thuốc hiện số lô, hạn dùng, tồn kho chẵn.

**Bước 8.** Nhập số lượng chuyển, không vượt tồn kho chẵn. Số lượng vượt tồn là lỗi thường gặp bị chặn khi lưu/gửi duyệt.

**Bước 9.** Bấm **Lưu phiếu**, hoặc **Gửi yêu cầu** để gửi duyệt luôn theo quy định đơn vị. Dấu hiệu đúng: phiếu có trạng thái đã lưu/đã gửi duyệt.

**Bước 10.** Kho duyệt vào mục duyệt yêu cầu trong **Dược**, mở đúng phiếu, kiểm tra thuốc/số lượng rồi duyệt theo nút thật. Phiếu chưa duyệt thì kho lẻ chưa có tồn để kê.

**Bước 11.** Kho lẻ BHYT kiểm tra phiếu đã duyệt, xác nhận nhập theo đúng nhãn nút trên phiếu nếu form yêu cầu. Dấu hiệu đúng: trạng thái phiếu hoàn thành/đã nhập.

**Bước 12.** Kiểm tra tồn kho lẻ BHYT: tìm Paracetamol đúng ID/mã VT. Dấu hiệu đúng: tồn kho lẻ tăng đúng số lượng chuyển, đúng số lô/hạn dùng. Chưa tăng: kiểm tra phiếu đã duyệt và đã xác nhận nhập chưa.

## 5. Bác sĩ kê thuốc từ kho lẻ BHYT và cấp thuốc

**Bước 1.** Vào **Ngoại trú**, bấm **Khám bệnh**. Dấu hiệu đúng: danh sách chờ khám/đang khám hiện.

**Bước 2.** Tìm đúng bệnh nhân, đối chiếu họ tên, năm sinh, phòng khám, đối tượng BHYT. Chưa thấy bệnh nhân: quay lại mục 1 bước 20.

**Bước 3.** Mở lượt khám của bệnh nhân. Dấu hiệu đúng: màn hình khám hiện đúng tên bệnh nhân và chẩn đoán.

**Bước 4.** Nhập/kiểm tra chẩn đoán bệnh chính trước khi kê. Thiếu chẩn đoán là lỗi thường gặp khiến không lưu được chỉ định.

**Bước 5.** Bấm **Chỉ định thuốc vật tư** (đọc đúng nhãn đang hiện: Chỉ định thuốc, vật tư). Dấu hiệu đúng: form kê thuốc mở.

**Bước 6.** Chọn **Loại kê** đúng loại kê thuốc từ kho.

**Bước 7.** Chọn **Kho thuốc** là kho lẻ BHYT. Dấu hiệu đúng: ô kho hiện đúng tên kho lẻ BHYT. Không thấy kho lẻ BHYT hoặc chỉ thấy Tất cả mà tìm thuốc không có dữ liệu: xem mục 6 cấu hình kho, không kê từ kho chẵn thay kho lẻ.

**Bước 8.** Kiểm tra **BS chỉ định** đã hiện tên bác sĩ. Trống hoặc danh sách Không có dữ liệu: xem mục 6, không lưu khi chưa có BS chỉ định vì đây là trường bắt buộc.

**Bước 9.** Kiểm tra **TG chỉ định** và **TG sử dụng** đã có ngày giờ. Trống thì nhập/chọn lại; hai trường này trống là lỗi thường gặp bị cảnh báo khi lưu.

**Bước 10.** Gõ tên hoặc mã VT Paracetamol ở ô **Tên thuốc**, chờ gợi ý.

**Bước 11.** Chọn đúng dòng đúng ID/mã VT, hàm lượng, đơn vị, số lô/hạn dùng còn tồn kho lẻ. Không thấy thuốc: kiểm tra đã chọn đúng kho lẻ BHYT chưa, thuốc đã chuyển kho và duyệt chưa, thuốc đã map vào kho lẻ chưa.

**Bước 12.** Nhập **Đường dùng**, **Số ngày**, Sáng/Trưa/Chiều/Tối theo chỉ định của bác sĩ. Chatbot/HDSD không quyết định liều thay bác sĩ.

**Bước 13.** Nhập **Số ngày**, **Sáng** rồi bấm **Enter** để hệ thống tự nhảy **SL**; không gõ tay ô SL. Nhập tiếp Trưa/Chiều/Tối và **Cách dùng** theo chỉ định. Dấu hiệu đúng: SL tự tính khớp số ngày và liều bác sĩ chỉ định.

**Bước 14.** Bấm **Thêm dòng** để đưa thuốc xuống lưới. Dấu hiệu đúng: dòng Paracetamol hiện trong lưới thuốc đã kê. **Lưu ý test thật 20/12/2026:** trước **Thêm dòng**, cột **Loại TT** có thể trống/bị khóa; chỉ sau Thêm dòng mới kiểm tra Loại TT. Dấu hiệu đúng sau Thêm dòng: **Loại TT = BHYT**, Đơn giá/Thành tiền có số. Sau Thêm dòng vẫn trống và Lưu báo “Thông tin kê thuốc bị thiếu!” thì xem mục 6.

**Bước 15.** Đọc mọi cảnh báo: hết tồn, trùng thuốc/hoạt chất, hạn dùng, hạn thẻ, tương tác, dị ứng. Bị chặn thì bác sĩ quyết định lại, không tìm cách vượt cảnh báo.

**Bước 16.** Bấm **Lưu** (hoặc Lưu và in/Lưu và ký số nếu đơn vị dùng). Dấu hiệu đúng: thông báo lưu thành công, phiếu thuốc hiện trong danh sách đã chỉ định.

**Bước 17.** Cấp thuốc: vào **Dược**, bấm **Duyệt phát thuốc ngoại trú**. Dấu hiệu đúng: màn hình duyệt phát hiện bộ lọc kho/ngày/trạng thái.

**Bước 18.** Chọn **Tên kho** là kho lẻ BHYT trước. Chưa chọn kho hệ thống sẽ cảnh báo hoặc không hiện phiếu.

**Bước 19.** Chọn khoảng ngày và trạng thái phiếu, bấm **Tìm kiếm (F3)**. Dấu hiệu đúng: phiếu của bệnh nhân hiện trong danh sách.

**Bước 20.** Mở đúng phiếu, đối chiếu bệnh nhân, thuốc đúng ID/mã VT, số lô, số lượng. Nút **Duyệt phát/Hủy duyệt/In phiếu/Ký số/Xem phiếu** mờ/khóa nghĩa là chưa chọn phiếu, phiếu chưa ở trạng thái duyệt được, hoặc tài khoản không có quyền — chọn đúng phiếu trước, vẫn khóa thì báo dược/quản trị.

**Bước 21.** Bấm **Duyệt phát**. Dấu hiệu đúng: trạng thái phiếu đổi sang đã duyệt/đã phát, tồn kho lẻ giảm đúng số lượng.

**Bước 22.** In phiếu/đơn thuốc nếu đơn vị dùng giấy, đối chiếu tên bệnh nhân và thuốc trước khi giao. Sai phiếu thì dừng, không giao thuốc của bệnh nhân khác.

## 6. Cấu hình BS chỉ định và kho thuốc khi không hiện

### BS chỉ định trống / Không có dữ liệu

**Bước 1.** Kiểm tra khoa/phòng đang thiết lập có đúng phòng khám của bác sĩ không. Bác sĩ chỉ định mặc định là user đăng nhập; đổi khoa/phòng thì danh sách bác sĩ lấy theo khoa/phòng đã chọn.

**Bước 2.** Kiểm tra tài khoản đăng nhập đã gắn nhân viên bác sĩ/y sĩ chưa. Tài khoản quản trị chung thường không hiện tên bác sĩ.

**Bước 3.** Quản trị kiểm tra danh mục nhân viên: loại nhân viên là Bác sĩ/Y sĩ, có chứng chỉ hành nghề, trạng thái Đang hoạt động, thuộc đúng khoa/phòng.

**Bước 4.** Quản trị kiểm tra tham số loại bác sĩ chỉ định và cấu hình giao diện trường BS chỉ định (ẩn/hiện, bắt buộc, mặc định) theo tài liệu đơn vị; người dùng thường không tự sửa tham số hệ thống.

**Bước 5.** Quản trị gắn bác sĩ đúng chỗ: mở hồ sơ nhân viên bác sĩ, qua **tab Người dùng** gắn tài khoản đăng nhập của bác sĩ; phần bên dưới form gắn **khoa/phòng** khám đúng phòng bác sĩ kê/cấp thuốc. Kiểm tra đủ: loại nhân viên Bác sĩ/Y sĩ, **chứng chỉ hành nghề** còn hiệu lực, trạng thái **Đang hoạt động**, khoa/phòng đúng phòng khám, tài khoản đăng nhập gắn đúng nhân viên. Thiếu một trong các ý này, danh sách BS chỉ định thường trống/Không có dữ liệu dù đã có tên bác sĩ trong danh mục.

**Bước 6.** Đăng xuất, đăng nhập lại bằng tài khoản bác sĩ vừa gắn, thiết lập đúng khoa/phòng khám, mở lại Chỉ định thuốc vật tư. Dấu hiệu đúng: BS chỉ định tự hiện tên bác sĩ hoặc chọn được trong danh sách, lưu kê thuốc không còn cảnh báo trường BS chỉ định bắt buộc. Vẫn Không có dữ liệu: ghi nguyên văn khoa/phòng đang thiết lập, tài khoản đăng nhập, tên bác sĩ đã gắn và báo quản trị rà tham số loại bác sĩ chỉ định/cấu hình giao diện, không mượn tài khoản bác sĩ khác để kê thay.

### Kho thuốc không hiện / tìm thuốc Không có dữ liệu

**Bước 1.** Kiểm tra đối tượng bệnh nhân: bệnh nhân Viện phí có thể bị ẩn kho BHYT; chuyển đúng BHYT/Miễn phí trước khi kê.

**Bước 2.** Kiểm tra **Loại kê** đã chọn đúng chưa và khoa/phòng đang thiết lập đúng chưa.

**Bước 3.** Quản trị vào **Danh mục**, bấm **Phòng ban sử dụng kho vật tư**, cấu hình đúng Loại KCB, Loại kê, Kho lẻ BHYT, Khoa/phòng khám, Đối tượng. Thiếu cấu hình này thì kho không hiện khi kê.

**Bước 4.** Quản trị vào **Danh mục**, bấm **Danh mục dược**, bấm **Danh mục kho**, mở kho lẻ/kho chẵn kiểm tra **Kho bù**: kho được phép chuyển/dự trù phải tích chọn thì mới hiện Kho xuất khi chuyển kho.

**Bước 5.** Quản trị vào **Danh mục**, bấm **Danh mục dược**, bấm **Map thuốc vật tư vào kho**, chọn kho lẻ BHYT và thêm Paracetamol đúng ID vào kho. Thuốc chưa map vào kho thì nhập/chuyển/kê đều không thấy.

**Bước 6.** Kiểm tra tham số hệ thống theo tài liệu đơn vị; chỉ quản trị sửa tham số, người dùng thường không tự sửa:
- `keTuNhieuKho`: bật thì ô Kho thuốc có thêm lựa chọn **Tất cả** và tìm thuốc ở mọi kho được phân quyền; tắt thì chỉ tìm theo kho đang chọn. Chỉ thấy **Tất cả** mà tìm thuốc Không có dữ liệu thường nghĩa là chưa cấu hình phòng ban sử dụng kho/kho lẻ BHYT cho phòng khám, thuốc chưa map vào kho lẻ, hoặc phiếu chuyển kho chưa duyệt/xác nhận nhập — không phải do thiếu lựa chọn Tất cả.
- `chanBNVPkeKhoBHYT`: bật thì bệnh nhân Viện phí bị ẩn kho BHYT. Bệnh nhân BHYT mà vẫn không thấy kho lẻ BHYT thì kiểm tra lại đối tượng bệnh nhân đã chuyển BHYT thật chưa, rồi mới kiểm tra tham số.
- `keTuKhoKhamCK`: quyết định khám chuyên khoa hiện kho hay chỉ hiện tủ trực. Phòng khám thường/trạm y tế không thấy kho lẻ thì kiểm tra cấu hình này cùng loại kho trong Danh mục kho (kho lẻ hay tủ trực).

**Bước 7.** Mở lại màn kê thuốc, chọn kho lẻ BHYT, tìm Paracetamol theo mã VT. Dấu hiệu đúng: ô Kho thuốc hiện đúng tên kho lẻ BHYT (không chỉ Tất cả), thuốc hiện đúng ID, tồn, số lô, hạn dùng.

### Đề xuất sửa cấu hình để lấy được thuốc từ kho lẻ BHYT (checklist quản trị, làm theo thứ tự)

1. **Danh mục kho:** Danh mục → Danh mục dược → Danh mục kho: kho lẻ BHYT đúng loại kho lẻ, đang hoạt động; kho chẵn tích **Kho bù** cho kho lẻ BHYT để chuyển/dự trù được.
2. **Phòng ban sử dụng kho vật tư:** cấu hình đủ Loại KCB, Loại kê, Kho lẻ BHYT, Khoa/phòng khám, Đối tượng BHYT. Đây là chỗ quyết định ô Kho thuốc khi kê có hiện kho lẻ BHYT hay chỉ hiện Tất cả.
3. **Map thuốc vật tư vào kho:** map đúng ID thuốc (ví dụ Paracetamol đúng ID/mã VT) vào kho lẻ BHYT; chưa map thì có tồn chuyển kho vẫn không tìm thấy khi kê.
4. **Phân quyền kho:** tài khoản bác sĩ/dược được quyền dữ liệu kho lẻ BHYT và khoa/phòng khám; menu thấy nhưng kho không hiện thường là thiếu quyền dữ liệu kho.
5. **Tham số:** rà `keTuNhieuKho`, `chanBNVPkeKhoBHYT`, `keTuKhoKhamCK` theo quy định đơn vị; ghi lại giá trị cũ trước khi sửa, sửa xong đăng nhập lại kiểm tra.
6. **Tồn kho lẻ:** phiếu nhập kho chẵn đã nhập kho thật, phiếu chuyển kho chẵn→kho lẻ BHYT đã duyệt và xác nhận nhập; kiểm tra tồn kho lẻ đúng ID, số lô, hạn dùng trước khi kê.
7. **Kiểm chứng cuối:** bệnh nhân BHYT, bác sĩ kê chọn kho lẻ BHYT thấy thuốc đúng ID/tồn; cấp thuốc Duyệt phát xong kiểm tra xuất dược và tồn kho lẻ giảm đúng số lượng. Chưa trừ kho thì ghi nguyên văn trạng thái phiếu, báo dược/quản trị, không cấp lại trùng.

### Kết quả test thật 20/12/2026 — cấu hình thiếu đã xác minh

1. **BS chỉ định:** phải gắn bác sĩ vào đúng **Khoa khám bệnh/Phòng khám bệnh** và loại khám BHYT của phòng; chưa gắn/sai khoa phòng thì BS chỉ định trống hoặc danh sách Không có dữ liệu.
2. **Phòng ban sử dụng kho vật tư:** phải cấu hình đủ Loại KCB, Loại kê, **Kho lẻ BHYT**, Khoa/phòng khám, Đối tượng BHYT; thiếu thì ô Kho thuốc không hiện kho lẻ BHYT hoặc chỉ hiện Tất cả.
3. **Danh mục thuốc:** thuốc BHYT phải có **Nhóm BHXH = Thuốc**, giá BHYT, DM gửi BH, Thuốc được kê lẻ theo quy định; thiếu Nhóm BHXH thì Loại TT không nạp.
4. **Danh mục kho:** kho lẻ BHYT phải chọn **Thủ kho**; thủ kho trống là cấu hình thiếu cần bổ sung trước duyệt phát/xuất thuốc.
5. **Tham số KB_CHIDINHTVT:** `layTTBangMap = 1`, `themThuocDmDoiTuong = 0`; ghi giá trị cũ, lưu, **đăng xuất/đăng nhập lại** để nạp cấu hình rồi kê lại.
6. **Loại TT khi kê:** chỉ hiện sau **Thêm dòng**. Trước Thêm dòng trống/bị khóa chưa kết luận lỗi; sau Thêm dòng phải hiện **BHYT** mới bấm Lưu.
7. **Lãnh đạo khoa/viện:** Xử trí kết thúc khám bắt buộc Lãnh đạo khoa + Lãnh đạo viện. Test thật người dùng chốt lãnh đạo viện là **Khổng Thanh Mai**; phải tích **Trưởng khoa**, khai cấp quản lý/chức danh lãnh đạo khoa và lãnh đạo viện, lưu rồi mở lại Xử trí chọn đủ hai trường.
8. **CLS phòng thực hiện:** dịch vụ CLS chưa gắn phòng thực hiện bị chặn “Dịch vụ chưa cấu hình phòng thực hiện. Vui lòng kiểm tra lại!”; gắn đúng phòng, ví dụ xét nghiệm gắn Phòng Xét nghiệm, Cập nhật rồi chỉ định lại.

## 6A. Quy trình cấu hình để 1 thuốc kê thành công (từ danh mục đến trừ kho)

Dùng cho **một thuốc BHYT mới** hoặc thuốc đã có nhưng kê không được. Làm đúng thứ tự, mỗi bước một thao tác, thấy **Dấu hiệu đúng** mới sang bước tiếp. Ví dụ đã kiểm chứng thật 20/12/2026: PARTAMOL TAB. ID 1148, mã 40.48, giá BHYT 480đ; thuốc khác thay bằng ID/mã/giá của thuốc đó, không chép giá ví dụ.

### A. Danh mục thuốc — đúng ID, giá BHYT, Nhóm BHXH, DM gửi BH, kê lẻ

**Bước 1.** Vào **Danh mục → Danh mục dược → Danh mục thuốc vật tư**. Dấu hiệu đúng: bảng thuốc vật tư hiện. Lỗi thường gặp: không thấy menu là thiếu quyền chức năng, báo quản trị.

**Bước 2.** Tìm thuốc theo tên/mã VT. Dấu hiệu đúng: thấy các dòng cùng tên. Lỗi: nhiều dòng trùng tên khác hàm lượng/đơn vị — chưa chọn vội.

**Bước 3.** Chọn đúng **một dòng theo ID/mã VT/hàm lượng/đơn vị** cần kê, ghi lại ID và mã VT. Dấu hiệu đúng: xác định duy nhất 1 thuốc. Lỗi: chọn đại trùng tên khác ID làm nhập/kê sai thuốc.

**Bước 4.** Mở chi tiết thuốc, kiểm tra **Đơn vị tính** và **Đường dùng**. Dấu hiệu đúng: khớp bao bì/quy định. Lỗi: trống/sai đơn vị làm dòng kê thiếu thông tin.

**Bước 5.** Kiểm tra **Giá BHYT** lớn hơn 0 và đúng quyết định giá/ngày hiệu lực của đơn vị. Dấu hiệu đúng: giá BHYT hiện số. Lỗi: giá BHYT = 0/trống làm Đơn giá/Loại TT không nạp; không tự đặt giá khi chưa có căn cứ.

**Bước 6.** Gán **Nhóm BHXH = Thuốc**. Dấu hiệu đúng: trường Nhóm BHXH hiện “Thuốc”. Lỗi đã gặp thật: Nhóm BHXH trống thì Loại TT không nạp, Lưu báo “Thông tin kê thuốc bị thiếu!”.

**Bước 7.** Tích **DM gửi BH** nếu thuốc thuộc danh mục gửi bảo hiểm theo quy định đơn vị. Dấu hiệu đúng: ô DM gửi BH đã tích. Lỗi: chưa tích có thể làm thuốc không đúng danh mục BHYT/XML.

**Bước 8.** Tích **Thuốc được kê lẻ** nếu bác sĩ kê lẻ theo viên/đơn vị nhỏ. Dấu hiệu đúng: ô kê lẻ đã tích. Lỗi: chưa tích thì kê lẻ từ kho lẻ có thể bị chặn/không hiện đúng.

**Bước 9.** Kiểm tra trạng thái **Đang hoạt động** và ngày hiệu lực BHYT/danh mục gửi BH nếu form có. Dấu hiệu đúng: thuốc còn hiệu lực. Lỗi: hết hiệu lực/ngừng hoạt động thì không kê được.

**Bước 10.** Bấm **Lưu/Cập nhật** theo nhãn thật, tìm lại đúng ID. Dấu hiệu đúng: Nhóm BHXH, giá BHYT, DM gửi BH, kê lẻ còn nguyên sau khi mở lại.

### B. Kho chẵn, kho lẻ BHYT, thủ kho, Kho bù, map thuốc

**Bước 11.** Vào **Danh mục → Danh mục dược → Danh mục kho**, mở **kho chẵn**. Dấu hiệu đúng: kho chẵn đang hoạt động, đúng loại kho. Lỗi: sai loại kho/ngừng hoạt động làm nhập kho không hiện.

**Bước 12.** Mở **kho lẻ BHYT**, chọn **Thủ kho** là nhân viên dược phụ trách. Dấu hiệu đúng: ô Thủ kho có tên. Lỗi đã gặp thật: thủ kho trống là cấu hình thiếu trước duyệt phát/xuất thuốc.

**Bước 13.** Ở kho lẻ BHYT, tích **Kho bù** là kho chẵn được phép chuyển/dự trù sang kho lẻ, rồi lưu. Dấu hiệu đúng: kho chẵn được tích. Lỗi: thiếu Kho bù thì chuyển kho không hiện Kho xuất.

**Bước 14.** Vào **Danh mục → Danh mục dược → Map thuốc vật tư vào kho**, chọn **kho chẵn**, thêm thuốc đúng ID. Dấu hiệu đúng: thuốc nằm trong danh sách đã có trong kho chẵn. Lỗi: chưa map kho chẵn thì nhập kho không thấy thuốc.

**Bước 15.** Vẫn ở Map thuốc vật tư vào kho, chọn **kho lẻ BHYT**, thêm **cùng ID thuốc**. Dấu hiệu đúng: thuốc nằm trong kho lẻ BHYT. Lỗi: map nhầm ID khác thì tồn một thuốc, kê tìm thuốc kia không có dữ liệu.

**Bước 16.** Thuốc dùng cho Viện phí thì map thêm vào **kho Dịch vụ** theo quy định; thuốc BHYT không lấy kho Dịch vụ thay kho lẻ BHYT. Dấu hiệu đúng: mỗi đối tượng đúng kho của đối tượng đó.

### C. Nhập kho chẵn

**Bước 17.** Vào **Dược → Nhập kho → Nhập xuất thuốc vật tư từ nhà cung cấp**, bấm **Tạo phiếu nhập kho**. Dấu hiệu đúng: form phiếu nhập mở.

**Bước 18.** Chọn **Kho lập = kho chẵn**. Dấu hiệu đúng: ô kho hiện đúng kho chẵn. Lỗi: không thấy kho là thiếu quyền kho/phòng ban dùng kho.

**Bước 19.** Nhập ngày lập, số chứng từ, ngày chứng từ và chọn **Nhà cung cấp**. Dấu hiệu đúng: đủ trường bắt buộc. Lỗi: thiếu nhà cung cấp/chứng từ không lưu được.

**Bước 20.** Ở ô Mã thuốc, gõ mã VT/tên, chọn đúng dòng **đúng ID** đã ghi ở Bước 3. Dấu hiệu đúng: dòng thuốc xuống lưới đúng mã/hàm lượng/đơn vị.

**Bước 21.** Nhập **Số lô** theo bao bì/chứng từ. Dấu hiệu đúng: số lô khớp chứng từ.

**Bước 22.** Nhập **Hạn dùng** theo bao bì. Dấu hiệu đúng: hạn còn hiệu lực. Lỗi: hạn đã qua thì dừng, không nhập.

**Bước 23.** Nhập **Số lượng** và **Đơn giá** theo chứng từ; tích **Trong thầu** chỉ khi thuộc thầu. Dấu hiệu đúng: thành tiền tự tính khớp chứng từ.

**Bước 24.** Bấm **Lưu phiếu/Nhập kho** theo nhãn thật đến khi phiếu ở trạng thái đã nhập/đã kết thúc. Dấu hiệu đúng: tồn kho chẵn tăng đúng ID/lô/hạn/số lượng. Lỗi: mới lưu nháp thì kho chẵn chưa có tồn để chuyển.

### D. Chuyển kho chẵn → kho lẻ BHYT, duyệt và xác nhận nhập

**Bước 25.** Vào **Dược → Điều chuyển giữa các kho → Nhập xuất từ kho khác**, tạo phiếu dự trù/điều chuyển theo quy định đơn vị. Dấu hiệu đúng: form phiếu mở. Lỗi: tạo sai chiều phiếu làm kho lẻ không nhận được thuốc; không chắc chiều thì hỏi dược.

**Bước 26.** Chọn **Kho lập = kho lẻ BHYT** nếu kho lẻ lập dự trù, **Kho xuất = kho chẵn**. Dấu hiệu đúng: chiều phiếu là chẵn → lẻ BHYT. Lỗi: không hiện kho xuất là thiếu Kho bù/quyền kho.

**Bước 27.** Thêm thuốc đúng ID, chọn đúng lô/hạn, nhập số lượng chuyển không vượt tồn kho chẵn. Dấu hiệu đúng: dòng phiếu hiện tồn kho chẵn đủ.

**Bước 28.** Bấm **Lưu phiếu**, rồi **Gửi yêu cầu** nếu quy định phải gửi duyệt. Dấu hiệu đúng: phiếu đã lưu/đã gửi duyệt.

**Bước 29.** Kho duyệt vào mục duyệt điều chuyển, mở đúng phiếu, kiểm tra thuốc/số lượng, bấm **Duyệt phiếu** và chấp nhận theo nhãn thật. Dấu hiệu đúng: phiếu Đã duyệt. Lỗi: chưa duyệt thì kho lẻ chưa có tồn để kê.

**Bước 30.** Kho lẻ BHYT **xác nhận nhập** nếu form yêu cầu. Dấu hiệu đúng: phiếu hoàn thành/đã nhập, tồn kho lẻ BHYT tăng đúng ID/lô/hạn/số lượng. Lỗi: đã duyệt nhưng chưa xác nhận nhập thì tồn kho lẻ chưa tăng.

### E. Phòng ban dùng kho và BS chỉ định

**Bước 31.** Vào **Danh mục → Phòng ban sử dụng kho vật tư**, cấu hình đủ: Loại KCB, Loại kê, **Kho lẻ BHYT**, Khoa/phòng khám, Đối tượng BHYT. Dấu hiệu đúng: có dòng cấu hình cho đúng phòng khám. Lỗi đã gặp thật: thiếu dòng này thì ô Kho thuốc không hiện kho lẻ BHYT hoặc chỉ hiện Tất cả.

**Bước 32.** Cấp quyền dữ liệu kho lẻ BHYT cho bác sĩ/dược và quyền khoa/phòng khám đúng phạm vi. Dấu hiệu đúng: đăng nhập vai trò đó thấy đúng kho. Lỗi: thấy menu nhưng không thấy kho thường là thiếu quyền dữ liệu kho.

**Bước 33.** Quản trị mở hồ sơ nhân viên bác sĩ: loại Bác sĩ/Y sĩ, chứng chỉ hành nghề còn hiệu lực, Đang hoạt động. Dấu hiệu đúng: đủ 3 ý. Lỗi: thiếu chứng chỉ/trạng thái thì BS chỉ định Không có dữ liệu.

**Bước 34.** Qua **tab Người dùng** gắn tài khoản đăng nhập của bác sĩ; phần dưới form gắn đúng **Khoa khám bệnh/Phòng khám bệnh** và loại khám BHYT. Dấu hiệu đúng: bác sĩ thuộc đúng phòng kê thuốc. Lỗi đã gặp thật: gắn sai khoa/phòng thì BS chỉ định trống.

**Bước 35.** Đăng nhập tài khoản bác sĩ, thiết lập đúng khoa/phòng khám, mở thử Chỉ định thuốc vật tư. Dấu hiệu đúng: **BS chỉ định** hiện tên/chọn được và ô Kho thuốc có **kho lẻ BHYT**.

### F. Tham số Loại TT và đăng nhập lại

**Bước 36.** Quản trị vào cấu hình nghiệp vụ nhóm **KB_CHIDINHTVT**, ghi lại giá trị cũ trước khi sửa. Dấu hiệu đúng: thấy tham số kê thuốc. Người dùng thường không tự sửa tham số hệ thống.

**Bước 37.** Đặt `layTTBangMap = 1` để tự lấy loại thanh toán theo bảng map thuốc vật tư. Dấu hiệu đúng: giá trị hiện 1.

**Bước 38.** Đặt `themThuocDmDoiTuong = 0` để lấy loại thanh toán trong danh mục. Dấu hiệu đúng: giá trị hiện 0.

**Bước 39.** Bấm **Lưu** cấu hình. Dấu hiệu đúng: thông báo lưu thành công/mở lại vẫn 1 và 0.

**Bước 40.** **Đăng xuất rồi đăng nhập lại** để nạp cấu hình; chỉ tải lại trang có thể chưa đủ. Dấu hiệu đúng: vào lại đúng khoa/phòng khám.

### G. Kê thuốc — Thêm dòng mới hiện Loại TT

**Bước 41.** Bệnh nhân phải đúng đối tượng **BHYT**, đang khám đúng phòng, đã có chẩn đoán bệnh chính. Dấu hiệu đúng: bảng kê đối tượng BHYT. Lỗi: bệnh nhân Viện phí có thể bị ẩn kho BHYT.

**Bước 42.** Vào **Ngoại trú → Khám bệnh**, mở đúng bệnh nhân, bấm **Chỉ định thuốc, vật tư**. Dấu hiệu đúng: form kê thuốc mở đúng tên bệnh nhân.

**Bước 43.** Chọn Loại kê thuốc từ kho, **Kho thuốc = kho lẻ BHYT**, kiểm tra BS chỉ định có tên. Dấu hiệu đúng: đủ kho và bác sĩ. Lỗi: chỉ có Tất cả là quay lại Bước 31–32.

**Bước 44.** Nhập/chọn **TG chỉ định** và **TG sử dụng**, TG chỉ định nhỏ hơn TG sử dụng. Dấu hiệu đúng: hai ô có ngày giờ. Lỗi: trống/sai thứ tự bị cảnh báo khi lưu.

**Bước 45.** Gõ mã VT/tên thuốc, click đúng dòng **đúng ID**, tồn kho lẻ, giá BHYT, hạn dùng. Dấu hiệu đúng: tên thuốc hiện trên dòng nhập. Lỗi: gõ quá dài không ra thì gõ mã VT hoặc vài ký tự đầu rồi chọn dòng gợi ý.

**Bước 46.** Nhập Đường dùng, Số ngày, Sáng rồi bấm **Enter** để hệ thống tự nhảy **SL**; không gõ tay ô SL. Nhập tiếp Trưa/Chiều/Tối, Cách dùng theo chỉ định bác sĩ. Dấu hiệu đúng: SL tự tính khớp liều. HDSD không quyết định liều thay bác sĩ.

**Bước 47.** Bấm **Thêm dòng**. Dấu hiệu đúng: thuốc xuống lưới và **Loại TT hiện BHYT**, Đơn giá/Thành tiền có số, Kho là kho lẻ BHYT. *Lưu ý:* trước Thêm dòng Loại TT có thể trống/bị khóa — chưa kết luận lỗi. Sau Thêm dòng vẫn trống thì rà lại Bước 5–8, 12, 15, 31, 37–40.

**Bước 48.** Đọc cảnh báo trùng thuốc, hết tồn, hạn dùng, hạn thẻ, tương tác/dị ứng; bác sĩ quyết định lại nếu bị chặn. Dấu hiệu đúng: không còn cảnh báo chặn.

**Bước 49.** Bấm **Lưu**. Dấu hiệu đúng: lưu thành công, phiếu thuốc hiện trong chỉ định, tổng tiền BH trả/bệnh nhân trả đúng đối tượng. Lỗi “Thông tin kê thuốc bị thiếu!” sau Thêm dòng: ghi nguyên văn, rà checklist cuối mục, không bấm lưu lặp.

### H. Dược xuất thuốc và kiểm tra trừ kho

**Bước 50.** Ghi lại **tồn kho lẻ BHYT trước cấp** của đúng ID/lô. Dấu hiệu đúng: có số tồn trước để đối chiếu.

**Bước 51.** Vào **Dược → Duyệt phát thuốc ngoại trú**, chọn **Tên kho = kho lẻ BHYT** trước. Dấu hiệu đúng: bộ lọc kho đúng. Lỗi: chưa chọn kho thì không hiện phiếu/nút khóa.

**Bước 52.** Chọn ngày/trạng thái, bấm **Tìm kiếm (F3)**, mở đúng phiếu bệnh nhân. Dấu hiệu đúng: phiếu hiện thuốc đúng ID/lô/SL đã kê. Lỗi: không thấy phiếu là sai kho/ngày/trạng thái hoặc đơn chưa lưu.

**Bước 53.** Bấm **Duyệt phát** theo nhãn thật. Dấu hiệu đúng: phiếu đã duyệt/đã phát. Đây là bước dược xuất thuốc.

**Bước 54.** Kiểm tra tồn kho lẻ BHYT sau cấp. Dấu hiệu đúng: **tồn giảm đúng SL đã duyệt phát**; bác sĩ kê xong chưa trừ kho, dược xuất/Duyệt phát mới trừ kho. Lỗi: chưa giảm thì ghi nguyên văn trạng thái phiếu, báo dược/quản trị, không duyệt/cấp trùng.

**Bước 55.** In phiếu/đơn nếu đơn vị dùng giấy, đối chiếu bệnh nhân/thuốc trước khi giao. Dấu hiệu đúng: đúng người, đúng thuốc, đúng SL.

### Checklist chốt 1 thuốc kê thành công

- [ ] Đúng ID/mã VT/hàm lượng/đơn vị; giá BHYT > 0; Nhóm BHXH = Thuốc; DM gửi BH; kê lẻ; đang hoạt động/còn hiệu lực.
- [ ] Map cùng ID vào kho chẵn và kho lẻ BHYT; kho lẻ có thủ kho; Kho bù kho chẵn đã tích.
- [ ] Nhập kho chẵn đã nhập thật; chuyển chẵn → lẻ đã gửi, duyệt, xác nhận nhập; tồn kho lẻ đúng lô/hạn/SL.
- [ ] Phòng ban dùng kho đủ Loại KCB/Loại kê/kho lẻ BHYT/khoa-phòng/đối tượng BHYT; quyền dữ liệu kho đủ.
- [ ] BS chỉ định hiện tên đúng Khoa khám bệnh/Phòng khám bệnh + loại khám BHYT.
- [ ] `layTTBangMap=1`, `themThuocDmDoiTuong=0`, đã lưu và đăng nhập lại.
- [ ] Kê: Thêm dòng xong Loại TT = BHYT, đơn giá/thành tiền có số, Lưu thành công.
- [ ] Dược Duyệt phát xong tồn kho lẻ giảm đúng SL.


## 7. Menu chặn/khóa — nhận biết và xử lý

- **Menu không thấy:** tài khoản chưa được cấp quyền chức năng, hoặc đang sai khoa/phòng thiết lập. Ghi nguyên văn tên menu cần vào, báo quản trị cấp quyền chức năng và quyền dữ liệu khoa/phòng/kho. Không mượn tài khoản người khác.
- **Menu thấy nhưng bấm không mở / bị che:** rê giữ menu cha cho menu con hiện, thu phóng trình duyệt hoặc phóng to cửa sổ, bấm đúng nhãn menu con. Vẫn không mở: chụp màn hình, ghi nguyên văn nhãn menu, nhờ admin.
- **Nút mờ/khóa:** thường do chưa tích chọn dòng/phiếu, chưa chọn kho, phiếu chưa đúng trạng thái, hoặc không có quyền. Làm đúng thứ tự: chọn kho, tìm kiếm, tích đúng dòng/phiếu, rồi mới bấm nút nghiệp vụ.
- **Trường mờ/khóa:** thường là trường hệ thống tự suy ra (ví dụ đối tượng thẻ tự suy từ mã thẻ). Không cố sửa; kiểm tra trường nguồn phía trên đã đúng chưa.
- **Danh sách Không có dữ liệu:** kiểm tra bộ lọc ngày/kho/khoa/phòng/đối tượng trước; sau đó mới kết luận chưa cấu hình danh mục/kho/bác sĩ.
- **Cảnh báo trường bắt buộc:** đọc nguyên văn tên trường trong cảnh báo, quay lại điền đúng trường có dấu sao, không bấm lưu lặp.
- **Không đủ quyền truy cập:** dừng thao tác, ghi nguyên văn thông báo và đường menu, báo quản trị. Bot không cấp quyền thay và không hướng dẫn vượt quyền.

## 8. Chuyển ngược BHYT sang Viện phí / Miễn phí

Áp dụng khi bệnh nhân đang đối tượng BHYT nhưng cần chuyển sang Viện phí (thẻ không hợp lệ, trái tuyến không được hưởng, bệnh nhân tự nguyện trả viện phí) hoặc sang Miễn phí (có căn cứ miễn). Cùng màn **Viện phí và bảo hiểm → Chuyển đối tượng**, chỉ đổi chiều lọc.

**Bước 1.** Kiểm tra trạng thái trước: đã thu tiền chưa, đã khám/chỉ định/kê thuốc chưa, đã duyệt bảo hiểm hay đã gửi XML BHXH chưa. Chưa duyệt và chưa gửi XML: chuyển theo các bước dưới. Đã duyệt bảo hiểm: dừng, gỡ duyệt theo quyền trước. Đã gửi XML: dừng, xử lý theo quy trình BHXH của đơn vị, không tự chuyển. Đã thu tiền phần bệnh nhân trả: đối chiếu hoàn/thu bổ sung theo viện phí sau khi chuyển.

**Bước 2.** Bấm menu **Viện phí và bảo hiểm**, rồi bấm **Chuyển đối tượng**. Dấu hiệu đúng: màn hình có bộ lọc ngày, đối tượng hiện tại, đối tượng chuyển, ô tìm kiếm.

**Bước 3.** Chọn **Ngày tiếp nhận** đúng ngày, **Đối tượng hiện tại** là BHYT, **Đối tượng chuyển** là Viện phí hoặc Miễn phí đúng trường hợp.

**Bước 4.** Gõ mã bệnh án/mã bệnh nhân, bấm **Tìm kiếm (F3)**, đối chiếu đúng dòng: mã bệnh án, mã bệnh nhân, tên, ngày sinh, đối tượng hiện tại BHYT, khoa/phòng, trạng thái. Không thấy dòng: kiểm tra ngày và đối tượng hiện tại; bệnh nhân đã đóng bệnh án/đã duyệt có thể không còn trong danh sách chuyển.

**Bước 5.** Tích checkbox đầu dòng đúng bệnh nhân. Dấu hiệu đúng: nút **Chuyển đối tượng** sáng. Nút vẫn khóa: chưa tích dòng, trạng thái lượt khám không cho chuyển, hoặc không có quyền — ghi nguyên văn, báo quản trị.

**Bước 6.** Bấm **Chuyển đối tượng**, đọc đúng nhãn form xác nhận thật. Kiểm tra đối tượng cũ BHYT, đối tượng mới Viện phí/Miễn phí, thông tin bệnh nhân. Chuyển Miễn phí thì nhập lý do/căn cứ miễn nếu form yêu cầu.

**Bước 7.** Nếu form hiện **Giữ loại TT**: tích thì dịch vụ đã chỉ định giữ loại thanh toán BHYT cũ; bỏ tích thì hệ thống cập nhật loại thanh toán sang Viện phí/Miễn phí, tiền bệnh nhân trả có thể tăng. Chỉ chọn theo quy định viện phí, và báo rõ cho bệnh nhân nếu tiền thay đổi.

**Bước 8.** Xác nhận theo nút thật, chờ thông báo thành công. Lỗi thì ghi nguyên văn, không bấm lặp.

**Bước 9.** Kiểm tra lại: tìm lại ở Chuyển đối tượng thấy Đối tượng hiện tại đã là Viện phí/Miễn phí; mở bảng kê kiểm tra BH trả giảm về 0 hoặc theo mức mới, bệnh nhân trả đúng số mới; vào Khám bệnh kiểm tra bệnh nhân còn đúng phòng chờ khám. Thu bổ sung/hoàn tiền chênh lệch theo phiếu thu của viện phí, không sửa tay bảng kê.

Lưu ý trẻ em thẻ tạm chuyển ngược: sau khi chuyển sang Viện phí, thẻ tạm không còn dùng cho lượt này; muốn quay lại BHYT thẻ tạm phải chuyển lại đúng chiều ở mục 1 và **bấm Kiểm tra: nếu hệ thống tự điền mã/thông tin thẻ tạm thì đối chiếu giấy tờ của trẻ trước khi xác nhận; nếu không tự điền hoặc báo loại thẻ tạm không phù hợp thì kiểm tra lại loại thẻ/giấy tờ và nhập theo đúng nhãn thật trên form, không bịa số thẻ (test thật BN TEST 2 tối 20/12/2026 trên site chạy thử phải bỏ tích thẻ tạm, nhập tay mã)**.

## 9. Bệnh nhân Viện phí: phải xác nhận viện phí mới khám, kê, cấp thuốc

Nguyên tắc: bệnh nhân đối tượng Viện phí chưa được xác nhận viện phí thì chưa tiếp tục khám/kê/cấp thuốc được; danh sách Khám bệnh có thể không hiện bệnh nhân hoặc hiện nhưng bị chặn chỉ định. Không tự ý chuyển đối tượng để lách xác nhận viện phí.

**Bước 1.** Sau tiếp nhận Viện phí, kiểm tra trạng thái lượt khám và số tiền cần thanh toán. Dấu hiệu chưa xác nhận: còn số tiền cần thanh toán, chưa có phiếu thu/xác nhận, bệnh nhân chưa vào danh sách Khám bệnh đúng phòng.

**Bước 2.** Vào **Viện phí và bảo hiểm**, bấm **Thu viện phí** (đọc đúng nhãn menu đang hiện). Dấu hiệu đúng: màn thu viện phí có bộ lọc ngày, ô tìm bệnh nhân, danh sách dịch vụ cần thu.

**Bước 3.** Tìm đúng bệnh nhân theo mã bệnh án/mã bệnh nhân, đối chiếu họ tên, ngày sinh, phòng khám, dịch vụ khám và số tiền. Sai người hoặc sai dịch vụ thì dừng, không thu.

**Bước 4.** Tích chọn dịch vụ cần thu theo quy định đơn vị, kiểm tra tổng tiền, hình thức thanh toán và nội dung thu. Dấu hiệu đúng: tổng tiền khớp bảng kê.

**Bước 5.** Bấm nút lưu/thu/xác nhận theo đúng nhãn thật trên màn hình, chờ thông báo thành công và phiếu thu được tạo. Đây là bước xác nhận viện phí. Chưa thấy thông báo thành công hoặc chưa có phiếu thu thì coi như chưa xác nhận, không sang khám.

**Bước 6.** In phiếu thu nếu đơn vị dùng giấy, giao bệnh nhân và hướng dẫn tới phòng khám.

**Bước 7.** Vào **Ngoại trú**, bấm **Khám bệnh**, tìm bệnh nhân. Dấu hiệu đúng sau xác nhận: bệnh nhân hiện trong danh sách chờ khám đúng phòng, trạng thái chờ khám, số còn nợ bằng 0 hoặc đúng phần đã xác nhận theo quy định đơn vị.

**Bước 8.** Bác sĩ mở lượt khám, chẩn đoán, chỉ định CLS/kê thuốc từ kho lẻ, lưu chỉ định. Dấu hiệu đúng: lưu được chỉ định, không còn cảnh báo chưa xác nhận viện phí/chưa thanh toán.

**Bước 9.** Cấp thuốc ở **Dược → Duyệt phát thuốc ngoại trú** như mục 5. Thuốc/dịch vụ phát sinh thêm tiền viện phí thì quay lại Thu viện phí xác nhận bổ sung trước khi duyệt phát nếu hệ thống chặn.

Lỗi chưa xác nhận viện phí thường gặp: Khám bệnh không thấy bệnh nhân; mở khám được nhưng lưu chỉ định bị cảnh báo chưa thanh toán/chưa xác nhận; duyệt phát thuốc bị khóa vì phiếu còn nợ. Cách xử lý: ghi nguyên văn cảnh báo, quay lại Thu viện phí kiểm tra phiếu thu và số còn nợ, xác nhận đủ rồi mới khám/kê/cấp tiếp. Đã thu mà vẫn bị chặn: kiểm tra thu đúng bệnh nhân, đúng dịch vụ, đúng ngày, phiếu thu đã lưu thành công chưa; vẫn lỗi thì báo viện phí/quản trị, không hủy phiếu thu và không chuyển đối tượng tùy tiện.

## 10. Bảng phân biệt kho cấp thuốc theo đối tượng (quy tắc chốt)

| Đối tượng bệnh nhân | Điều kiện trước khi khám/kê/cấp | Kho bác sĩ kê và cấp thuốc | Lỗi chọn sai kho |
|---|---|---|---|
| BHYT (kể cả trẻ em thẻ tạm) | Đúng đối tượng BHYT, thẻ còn hạn/đúng tuyến theo quy định | **Kho lẻ BHYT** | Kê kho Dịch vụ làm sai loại thanh toán BHYT, bảng kê/XML có thể bị xuất toán |
| Viện phí | **Xác nhận viện phí xong** (có phiếu thu/xác nhận, còn nợ đúng phần đã xác nhận) mới khám/kê/cấp | **Kho Dịch vụ** | Kê kho lẻ BHYT làm sai tồn và sai thanh toán; chưa xác nhận viện phí thì bị chặn khám/kê/cấp |
| Miễn phí | Có căn cứ miễn, đúng đối tượng Miễn phí | Kho theo cấu hình loại kê/đối tượng của đơn vị, đọc đúng tên kho form hiện | Chọn kho theo thói quen BHYT/Viện phí khi chưa kiểm tra cấu hình |

Cách kiểm tra nhanh trước khi kê: nhìn đối tượng bệnh nhân trên màn khám, rồi nhìn ô **Kho thuốc**. BHYT phải là kho lẻ BHYT. Viện phí phải đã xác nhận viện phí và kho là kho Dịch vụ. Không thấy đúng kho: dừng, kiểm tra cấu hình phòng ban sử dụng kho, map thuốc vào kho và phân quyền kho ở mục 6; không kê tạm kho khác rồi sửa sau.

## 11. Quy trình 1 bệnh nhân BHYT từ tiếp nhận đến duyệt bảo hiểm

Thứ tự: **Tiếp nhận → Khám bệnh → Kê thuốc → Chỉ định và thực hiện CLS → Cấp giấy nghỉ ốm → In bảng kê chi phí → Kiểm tra bảng kê/XML gửi cổng → Duyệt bảo hiểm.** Chi tiết từng bước, dấu hiệu đúng và lỗi thường gặp: xem `HDSD-QUY-TRINH-MOT-BN-BHYT.md` cùng thư mục docs.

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
