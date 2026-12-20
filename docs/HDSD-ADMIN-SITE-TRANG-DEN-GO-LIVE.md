# HDSD Admin His 4.0 — Từ site trắng đến đưa vào hoạt động

Dành cho Admin mới. Làm đúng thứ tự, mỗi bước một thao tác, nhìn **Dấu hiệu đúng** rồi mới sang bước tiếp. Nhãn nút/trường chưa khảo sát form thật: đọc đúng chữ đang hiện, không đoán. Không xóa cấu hình mặc định. Không nhập mật khẩu/token vào chat/tài liệu; secret chỉ nhập ở màn hình cấu hình chính thức. Site chạy thử dùng bệnh nhân TEST; go-live không dùng dữ liệu TEST lẫn dữ liệu thật.

## Giai đoạn 0 — Chuẩn bị dữ liệu đầu vào
**Bước 1.** Lập danh sách đơn vị, khoa, phòng khám, phòng CLS, kho chẵn, kho lẻ BHYT, kho Dịch vụ. Dấu hiệu đúng: mỗi phòng/kho có tên duy nhất, rõ chức năng.
**Bước 2.** Lập danh sách nhân viên theo vai trò tiếp nhận, bác sĩ, điều dưỡng, dược, viện phí, BHYT, Admin; ghi khoa/phòng, chứng chỉ hành nghề bác sĩ. Không ghi mật khẩu vào danh sách.
**Bước 3.** Chuẩn bị danh mục dịch vụ khám/CLS, giá BHYT, giá viện phí, ngày áp dụng, phòng thực hiện.
**Bước 4.** Chuẩn bị danh mục thuốc/vật tư theo ID/mã VT, hàm lượng, đơn vị, nhà cung cấp, số lô, hạn dùng, đơn giá chứng từ.
**Bước 5.** Chốt quy tắc: BHYT cấp kho lẻ BHYT; Viện phí xác nhận viện phí xong cấp kho Dịch vụ; Miễn phí theo cấu hình đơn vị.

## Giai đoạn 1 — Đơn vị, khoa, phòng
**Bước 1.** Kiểm tra thông tin đơn vị/cơ sở đang hiển thị đúng đơn vị triển khai. Sai đơn vị: dừng, báo nhà cung cấp hệ thống, không cấu hình tiếp.
**Bước 2.** Vào Danh mục → Danh mục hệ thống → Quản lý khoa. Dấu hiệu đúng: danh sách khoa hiện.
**Bước 3.** Tạo/kiểm tra từng khoa theo nhãn nút thật; lưu từng khoa, tìm lại thấy khoa.
**Bước 4.** Tạo/kiểm tra phòng thuộc khoa: phòng khám, phòng CLS, phòng dược/kho nếu form quản lý phòng hiện. Dấu hiệu đúng: phòng gắn đúng khoa.
**Bước 5.** Nếu dùng bệnh án điều trị ngoại trú: chọn khoa, bấm CH Loại Bệnh Án, tích bệnh án cần dùng, bấm Cập Nhật.
**Bước 6.** Đăng nhập tài khoản thử, thiết lập khoa/phòng. Dấu hiệu đúng: chân trang/đầu màn hình hiện đúng khoa/phòng.

## Giai đoạn 2 — Nhân viên, bác sĩ, người dùng, phân quyền
**Bước 1.** Vào Quản trị hệ thống → Quản lý quyền → Quản lý quyền. Kiểm tra menu nghiệp vụ đã có quyền Xem/thêm/sửa/xóa/xuất theo nhu cầu; thiếu thì Thêm, nhập Tên quyền, Quyền, Chức năng, Event, Mô tả theo form thật rồi Lưu. Mã quyền tự sinh/khóa thì không sửa.
**Bước 2.** Vào Quản trị hệ thống → Quản lý quyền → Quản lý nhóm người dùng. Tạo/kiểm tra nhóm Tiếp nhận, Bác sĩ, Dược, Viện phí, BHYT, Admin.
**Bước 3.** Ở nhóm, bấm dấu … → Phân quyền chức năng, tích menu đúng vai trò. Dấu hiệu đúng: nhóm chỉ thấy menu được giao.
**Bước 4.** Bấm dấu … → Phân quyền thao tác, kiểm tra quyền thao tác khớp chức năng. Chỉ cấp xóa/duyệt/gỡ duyệt cho vai trò được phép.
**Bước 5.** Vào Quản trị hệ thống → Quản lý nhân viên. Tạo nhân viên ở tab Thông tin; bác sĩ chọn loại Bác sĩ/Y sĩ, nhập chứng chỉ hành nghề còn hiệu lực, trạng thái Đang hoạt động, khoa/phòng đúng.
**Bước 6.** Qua tab Người dùng gắn tài khoản đăng nhập với nhân viên. Bác sĩ hiển thị khi khám/chỉ định phải đủ: loại nhân viên Bác sĩ, có chứng chỉ hành nghề, tài khoản người dùng cũng là Bác sĩ.
**Bước 7.** Phần dưới form nhân viên gắn khoa/phòng khám nơi bác sĩ kê/cấp thuốc, đúng Khoa khám bệnh/Phòng khám bệnh và loại khám BHYT; test thật 20/12/2026 chưa gắn đúng thì BS chỉ định không hiện. Lãnh đạo khoa/viện cấu hình cấp quản lý và khoa quản lý; phải tích **Trưởng khoa** và khai chức danh/cấp quản lý lãnh đạo khoa + lãnh đạo viện. Test thật người dùng chốt lãnh đạo viện là **Khổng Thanh Mai**; chưa tích Trưởng khoa/chức danh trống thì Xử trí kết thúc khám không có danh mục lãnh đạo để chọn.
**Bước 8.** Gán người dùng vào nhóm, cấp quyền dữ liệu khoa/phòng/kho đúng phạm vi. Dấu hiệu đúng: đăng nhập từng vai trò thấy đúng menu, không thấy menu ngoài vai trò.
**Bước 9.** Đăng nhập tài khoản bác sĩ, thiết lập phòng khám, mở màn chỉ định thử. Dấu hiệu đúng: BS chỉ định hiện tên/chọn được. Không có dữ liệu: rà loại nhân viên, chứng chỉ, trạng thái, tab Người dùng, khoa/phòng.

### 2A. Cấu hình tài khoản nhân viên, Trưởng khoa/Trưởng đơn vị, Khoa quản lý để hiện trong Xử trí

Làm đủ ngay khi tạo nhân viên, **trước** khi bác sĩ khám/kết thúc khám. Thiếu một ý là Xử trí không hiện lãnh đạo để chọn, lưu kết thúc báo trường Lãnh đạo khoa bắt buộc. Lãnh đạo **chọn trong danh sách, không nhập tên tay, không tạo nhân viên trùng** chỉ để hiện danh sách.

#### Tài khoản nhân viên (tab Thông tin + tab Người dùng)

**Bước 1.** Vào **Quản trị hệ thống → Quản lý nhân viên**, tạo/mở nhân viên ở **tab Thông tin**: họ tên, loại nhân viên đúng vai trò (bác sĩ chọn Bác sĩ/Y sĩ), trạng thái **Đang hoạt động**. Dấu hiệu đúng: nhân viên hiện trong danh sách, đang hoạt động.

**Bước 2.** Bác sĩ nhập **mã bác sĩ, chứng chỉ hành nghề (CCHN) còn hiệu lực**, hiệu lực đến ngày đúng chứng chỉ. Thiếu CCHN thì lưu kết thúc báo “Tài khoản khám bệnh không phải bác sỹ hoặc không có chứng chỉ hành nghề”.

**Bước 3.** Phần dưới form gắn **khoa/phòng** đúng nơi làm việc, ví dụ Khoa khám bệnh/Phòng khám bệnh, và loại khám BHYT nếu form có. Gắn sai khoa/phòng thì BS chỉ định và lãnh đạo khoa đều không hiện đúng phòng.

**Bước 4.** Qua **tab Người dùng** gắn tài khoản đăng nhập với nhân viên; tài khoản bác sĩ cũng phải là loại Bác sĩ. Dấu hiệu đúng: đăng nhập tài khoản đó, thiết lập khoa/phòng, BS chỉ định hiện tên. Không ghi mật khẩu vào tài liệu/chat; mật khẩu chỉ đặt ở màn hình chính thức.

**Bước 5.** Gán người dùng vào nhóm quyền đúng vai trò, cấp quyền dữ liệu khoa/phòng/kho đúng phạm vi. Đăng nhập thử từng vai trò thấy đúng menu/khoa/phòng.

#### Trưởng khoa (Lãnh đạo khoa) — hiện ở Xử trí

**Bước 1.** Chọn nhân viên làm Trưởng khoa, bấm **Sửa**, chọn **Cấp quản lý = Lãnh đạo khoa**.

**Bước 2.** Tích **Trưởng khoa**, khai chức danh/vị trí Trưởng khoa theo nhãn form thật, hiệu lực còn hạn. Chưa tích Trưởng khoa/chức danh trống là lỗi đã gặp thật làm Xử trí trống lãnh đạo.

**Bước 3.** Bấm **Lưu**. Dấu hiệu đúng: mở lại nhân viên vẫn Cấp quản lý Lãnh đạo khoa, đã tích Trưởng khoa.

**Bước 4.** Chọn lại nhân viên đó, bấm nút **Khoa quản lý**, tích đúng khoa quản lý, ví dụ **Khoa khám bệnh**, rồi **Lưu**. Đây là bước hay thiếu nhất: khai cấp quản lý/chức danh mà chưa bấm Khoa quản lý tích khoa thì danh sách Lãnh đạo khoa trong Xử trí vẫn “Không có dữ liệu”.

**Bước 5.** Kiểm chứng: mở lượt khám TEST, vào **Xử trí khám bệnh**, mở danh sách **Lãnh đạo khoa**. Dấu hiệu đúng: hiện tên Trưởng khoa để chọn. Vẫn trống: rà lại Cấp quản lý, tích Trưởng khoa, Khoa quản lý đã tích đúng khoa đang thiết lập chưa, trạng thái Đang hoạt động, hiệu lực còn hạn.

#### Trưởng đơn vị (Lãnh đạo viện) — hiện ở Xử trí

**Bước 1.** Chọn nhân viên làm Trưởng đơn vị/lãnh đạo viện, bấm **Sửa**, chọn **Cấp quản lý = Lãnh đạo bệnh viện** (đọc đúng nhãn form thật: Lãnh đạo viện/Lãnh đạo bệnh viện).

**Bước 2.** Tích **Trưởng khoa** nếu form yêu cầu và khai chức danh/vị trí thủ trưởng đơn vị/người chịu trách nhiệm chuyên môn theo nhãn thật, hiệu lực còn hạn. Test thật 20/12/2026 lãnh đạo viện là Khổng Thanh Mai, vị trí Người chịu trách nhiệm chuyên môn kiêm Trưởng khoa.

**Bước 3.** Bấm **Lưu**, mở lại kiểm tra cấp quản lý/chức danh còn nguyên.

**Bước 4.** Một nhân viên chỉ giữ **một cấp quản lý**: chọn Lãnh đạo bệnh viện thì hiện Lãnh đạo viện nhưng không tự hiện Lãnh đạo khoa, và ngược lại. Cần cả hai trường trong Xử trí thì cấu hình hai người có sẵn khác nhau, ví dụ lãnh đạo khoa một người, lãnh đạo viện một người; **không tạo bản ghi nhân viên trùng** cùng một người chỉ để giữ hai cấp, trừ khi đơn vị/quản trị hệ thống xác nhận quy định cho phép.

**Bước 5.** Kiểm chứng trong Xử trí: **Lãnh đạo khoa** và **Lãnh đạo viện** đều chọn được trong danh sách, đối tượng KCB tại TYT mặc định **1.2**, bác sĩ ký chọn được. Đủ mới lưu kết thúc khám; thiếu trường nào quay lại đúng bước của trường đó, không nhập tên tay.

#### Bảng lỗi cấu hình nhân viên/lãnh đạo

| Lỗi gặp | Nguyên nhân | Cách xử lý |
|---|---|---|
| BS chỉ định trống | Sai khoa/phòng, thiếu CCHN, chưa gắn tab Người dùng | 2A Tài khoản nhân viên Bước 2–4 |
| Lãnh đạo khoa Không có dữ liệu | Chưa bấm Khoa quản lý tích khoa | Trưởng khoa Bước 4 |
| Lãnh đạo viện trống | Cấp quản lý chưa là Lãnh đạo bệnh viện, chưa tích Trưởng khoa/chức danh trống | Trưởng đơn vị Bước 1–3 |
| Hiện lãnh đạo viện, trống lãnh đạo khoa | Một người chỉ giữ một cấp quản lý | Cấu hình người có sẵn khác làm Lãnh đạo khoa + Khoa quản lý |
| Lưu kết thúc báo không phải bác sỹ/không CCHN | Tài khoản đăng nhập chưa gắn bác sĩ có CCHN | Cập nhật đúng tài khoản đang dùng, đăng nhập lại |

## Giai đoạn 3 — Cấu hình dịch vụ mới: danh mục, giá, khoa/phòng thực hiện

*Lưu ý:* dịch vụ **có trong danh mục chưa đủ để chỉ định**. Kiểm chứng thật 21/12/2026: X-quang cột sống cổ thẳng nghiêng mã **CDHA332**, giá BHYT **100.000đ** và **Điện châm (Kim ngắn)** mã **TT0741**, giá BHYT **71.400đ** đều có mã DMBYT/ánh xạ BHYT và giá, nhưng chưa gán Khoa thực hiện, chưa gán Phòng thực hiện, chưa tích **DM gửi BH** nên không chỉ định được. Cấu hình dịch vụ mới phải kiểm đủ các bước dưới đây rồi kiểm tra lại màn chỉ định mới coi là xong.

**Bước 1.** Vào Danh mục → Danh mục dịch vụ → Danh mục dịch vụ. Chọn đúng **Loại dịch vụ** trước khi tìm/tạo: màn hình không có lựa chọn **All/Tất cả** cho loại dịch vụ. Ví dụ X-quang thuộc **Chẩn đoán hình ảnh**; Điện châm (Kim ngắn) thuộc **Phẫu thuật thủ thuật**. Chọn sai loại thì tìm không thấy dịch vụ dù dịch vụ đã có.
**Bước 2.** Tìm theo **tên chính xác, đủ dấu và dấu ngoặc** như trong danh mục. Ví dụ phải tìm “Điện châm (Kim ngắn)”; tìm “điện châm kim ngắn” không ra kết quả. Không thấy thì thử mã dịch vụ/từ ngắn hơn trong đúng loại dịch vụ trước khi kết luận chưa có.
**Bước 3.** Kiểm tra/tạo dịch vụ theo nhãn form thật; lưu, tìm lại thấy đúng dịch vụ. Cùng một tên có thể có **nhiều mã, nhiều mức giá** (ví dụ X-quang cột sống cổ và Điện châm (Kim ngắn) đều có nhiều mã khác giá): chỉ cấu hình đúng mã, đúng mức giá đang áp dụng tại TYT theo quyết định của đơn vị, **không tích/cấu hình hàng loạt mọi mã giá**.
**Bước 4.** Kiểm tra **mã DMBYT/ánh xạ BHYT** và tên BHYT khớp dịch vụ. Thiếu mã ánh xạ thì không chỉ định BHYT, báo quản trị/đầu mối danh mục bổ sung, không tự chế mã.
**Bước 5.** Bấm Sửa giá mới, kiểm tra/nhập giá BHYT/viện phí và **ngày áp dụng** theo quyết định đơn vị. Không tự đặt giá khi chưa có văn bản/quyết định; giá cũ/ngày áp dụng cũ phải đối chiếu quyết định hiện hành trước khi dùng.
**Bước 6.** Kiểm tra trạng thái **Đang sử dụng**, chưa khóa, còn hiệu lực. Dịch vụ đã khóa/ngừng sử dụng thì không đưa vào chỉ định.
**Bước 7.** Tích **DM gửi BH** cho đúng mã dịch vụ đang áp dụng tại TYT. Chưa tích là một trong ba chỗ thiếu đã gặp thật 21/12/2026.
**Bước 8.** Chọn **Khoa thực hiện** trước. Dấu hiệu đúng: khoa được chọn, không còn “0 bản ghi được chọn”; danh sách phòng thực hiện mở theo khoa.
**Bước 9.** Chọn **Phòng thực hiện** cho dịch vụ CLS/thủ thuật; thiếu phòng thực hiện bị chặn nguyên văn “Dịch vụ chưa cấu hình phòng thực hiện. Vui lòng kiểm tra lại!” khi chỉ định. Test thật 20/12/2026 gắn xét nghiệm vào Phòng Xét nghiệm, Cập nhật rồi chỉ định lại mới lưu được. Ví dụ gán X-quang cho Khoa/Phòng Chẩn đoán hình ảnh, Điện châm (Kim ngắn) cho Khoa/Phòng Y học cổ truyền hoặc Phục hồi chức năng theo tổ chức của đơn vị. Công khám thường đối chiếu tài liệu/màn thật trước khi tích phòng thực hiện.
**Bước 10.** Bấm Lưu/Cập nhật, mở lại đúng mã dịch vụ kiểm tra còn nguyên: loại dịch vụ, mã DMBYT, giá BHYT/ngày áp dụng, Đang sử dụng, DM gửi BH, Khoa thực hiện, Phòng thực hiện.
**Bước 11.** Kiểm tra lại ở màn tiếp nhận/chỉ định: dịch vụ hiện đúng đối tượng BHYT/Viện phí, đúng giá, đúng phòng thực hiện và lưu được phiếu. Chưa hiện thì rà theo thứ tự: đúng loại dịch vụ chưa → tên chính xác chưa → Khoa/Phòng thực hiện đã gán chưa → DM gửi BH đã tích chưa → giá/ngày áp dụng đúng chưa → trạng thái Đang sử dụng chưa.

## Giai đoạn 4 — Thuốc, kho chẵn, kho lẻ BHYT, kho Dịch vụ
**Bước 1.** Vào Danh mục → Danh mục dược → Danh mục thuốc vật tư. Tìm thuốc, chọn đúng ID/mã VT/hàm lượng/đơn vị; một tên thuốc nhiều ID, không chọn trùng tên khác ID, không bịa mã. Thuốc BHYT phải gán **Nhóm BHXH = Thuốc**, giá BHYT, DM gửi BH, Thuốc được kê lẻ theo quy định; thiếu Nhóm BHXH thì Loại TT khi kê không nạp.
**Bước 2.** Vào Danh mục → Danh mục dược → Danh mục kho. Tạo/kiểm tra kho chẵn, kho lẻ BHYT, kho Dịch vụ đúng loại, đang hoạt động; kho lẻ BHYT phải chọn **Thủ kho**, thủ kho trống là cấu hình thiếu đã xác minh 20/12/2026.
**Bước 3.** Mở kho lẻ, ở lưới Kho bù tích kho chẵn được phép chuyển/dự trù rồi lưu. Thiếu Kho bù: chuyển kho không hiện Kho xuất.
**Bước 4.** Vào Danh mục → Danh mục dược → Map thuốc vật tư vào kho. Chọn kho lẻ BHYT, thêm thuốc đúng ID; lặp lại kho Dịch vụ/kho chẵn theo quy định. Chưa map: nhập/chuyển/kê không thấy thuốc.
**Bước 5.** Vào Danh mục → Phòng ban sử dụng kho vật tư. Cấu hình Loại KCB, Loại kê, Kho, Khoa, phòng, Đối tượng: khám BHYT → kho lẻ BHYT; viện phí → kho Dịch vụ; dược nhập kho/chuyển kho/duyệt phát đúng loại kê.
**Bước 6.** Cấp quyền dữ liệu kho cho bác sĩ, dược, viện phí đúng kho. Menu thấy nhưng kho không hiện thường thiếu quyền dữ liệu kho.
**Bước 7.** Rà tham số chỉ Admin sửa, ghi giá trị cũ: keTuNhieuKho hiện thêm Tất cả; chanBNVPkeKhoBHYT ẩn kho BHYT với Viện phí; keTuKhoKhamCK quyết định hiện kho/tủ trực khám chuyên khoa. Riêng Loại TT thuốc đặt `KB_CHIDINHTVT.layTTBangMap = 1`, `themThuocDmDoiTuong = 0`, lưu rồi đăng xuất/đăng nhập lại để nạp cấu hình.
**Bước 8.** Nhập kho chẵn: Dược → Nhập kho → Nhập xuất thuốc vật tư từ nhà cung cấp → Tạo phiếu nhập kho; chọn kho chẵn, chứng từ, nhà cung cấp, thuốc đúng ID, số lô, hạn dùng, số lượng, đơn giá; Lưu phiếu/Nhập kho luôn theo nhãn thật. Kiểm tra tồn kho chẵn tăng.
**Bước 9.** Chuyển kho chẵn → kho lẻ BHYT: Dược → Điều chuyển giữa các kho → Nhập xuất từ kho khác; tạo phiếu đúng chiều, thuốc đúng ID/lô/hạn, số lượng không vượt tồn; gửi duyệt, kho duyệt, kho lẻ xác nhận nhập. Kiểm tra tồn kho lẻ tăng đúng.
**Bước 10.** Chuyển/nhập kho Dịch vụ tương tự cho bệnh nhân Viện phí.

### Quy trình cấu hình để 1 thuốc kê thành công (checklist Admin theo thứ tự)

1. **Danh mục thuốc:** chọn đúng ID/mã VT/hàm lượng/đơn vị; giá BHYT > 0 đúng quyết định/ngày hiệu lực; **Nhóm BHXH = Thuốc**; tích **DM gửi BH**, **Thuốc được kê lẻ** theo quy định; Đang hoạt động. Thiếu Nhóm BHXH/giá BHYT thì Loại TT không nạp.
2. **Kho:** kho chẵn + kho lẻ BHYT đang hoạt động; kho lẻ chọn **Thủ kho**; kho lẻ tích **Kho bù** là kho chẵn. Thiếu thủ kho/Kho bù là cấu hình thiếu đã gặp thật.
3. **Map thuốc:** map **cùng ID** vào kho chẵn và kho lẻ BHYT (Viện phí map kho Dịch vụ). Chưa map hoặc map nhầm ID thì nhập/chuyển/kê không thấy.
4. **Nhập kho chẵn:** phiếu nhập đúng chứng từ/nhà cung cấp/ID/lô/hạn/SL/đơn giá, nhập kho thật đến trạng thái đã nhập/đã kết thúc; tồn kho chẵn tăng.
5. **Chuyển kho:** dự trù/điều chuyển kho chẵn → kho lẻ BHYT, gửi yêu cầu, duyệt phiếu, kho lẻ xác nhận nhập; tồn kho lẻ tăng đúng lô/hạn/SL. Chưa duyệt/xác nhận thì chưa kê được.
6. **Phòng ban dùng kho + quyền:** Phòng ban sử dụng kho vật tư đủ Loại KCB, Loại kê, kho lẻ BHYT, Khoa/phòng khám, Đối tượng BHYT; cấp quyền dữ liệu kho cho bác sĩ/dược. Thiếu thì ô Kho thuốc chỉ hiện Tất cả/không hiện kho lẻ.
7. **BS chỉ định:** nhân viên Bác sĩ/Y sĩ, chứng chỉ còn hiệu lực, Đang hoạt động, tab Người dùng gắn tài khoản, gắn đúng Khoa khám bệnh/Phòng khám bệnh + loại khám BHYT; đăng nhập bác sĩ thấy BS chỉ định hiện tên.
8. **Tham số:** `KB_CHIDINHTVT.layTTBangMap=1`, `themThuocDmDoiTuong=0`; ghi giá trị cũ, lưu, **đăng xuất/đăng nhập lại** để nạp cấu hình.
9. **Kê kiểm chứng:** bệnh nhân BHYT, kho lẻ BHYT, đúng ID/tồn/lô/hạn, Số ngày/Sáng Enter tự nhảy SL không gõ SL, bấm **Thêm dòng** rồi mới kiểm tra **Loại TT = BHYT**/đơn giá/thành tiền; trước Thêm dòng trống/bị khóa chưa kết luận lỗi. Lưu thành công.
10. **Dược xuất/trừ kho:** ghi tồn trước, Duyệt phát thuốc ngoại trú chọn kho lẻ BHYT, tìm đúng phiếu, Duyệt phát; tồn kho lẻ giảm đúng SL. Kê xong chưa trừ kho, dược xuất mới trừ; chưa giảm không cấp trùng.

Chi tiết từng bước cho người mới, dấu hiệu đúng và lỗi thường gặp: `HDSD-NGUOI-MOI-CHUYEN-DOI-TUONG-KHO-THUOC-CAP-THUOC.md` mục 6A.


## Giai đoạn 5 — Viện phí, BHYT, BHXH, phiếu thu
**Bước 1.** Vào Viện phí và bảo hiểm → Quản lý số phiếu thu, hoá đơn. Thêm phiếu thu, phiếu tạm ứng/hoàn ứng, hóa đơn theo nhãn thật nếu đơn vị dùng. Thiếu mẫu/số phiếu: thu viện phí có thể không hiện mã số.
**Bước 2.** Cấu hình cổng BHXH ở Danh mục → Cấu hình hệ thống → Cấu hình nghiệp vụ theo tài liệu nhà cung cấp; tài khoản/mật khẩu đơn vị chỉ nhập tại màn hình chính thức, không chép vào HDSD/chat.
**Bước 3.** Kiểm tra tra cứu thẻ BHYT bằng hồ sơ TEST/được phép; trẻ em thẻ tạm bấm Kiểm tra: nếu hệ thống tự điền thì đối chiếu giấy tờ; nếu không tự điền/báo loại thẻ tạm không phù hợp thì kiểm tra lại loại thẻ/giấy tờ, nhập theo đúng nhãn thật, không bịa số thẻ.
**Bước 4.** Kiểm tra chuyển đối tượng Viện phí↔BHYT/Miễn phí, Giữ loại TT, đã thu/đã khám/đã duyệt/XML xử lý theo quyền, không tự hủy/xóa.

## Giai đoạn 6 — Chạy thử trọn nghiệp vụ bệnh nhân TEST
**Bước 1.** Tiếp nhận TEST đúng phòng khám trạm/phòng khám, đối tượng BHYT, dịch vụ khám hiện đúng giá. Dấu hiệu đúng: chờ khám.
**Bước 2.** Khám bệnh: mở đúng TEST, nhập chẩn đoán bệnh chính, lưu. BS chỉ định hiện tên.
**Bước 3.** Chỉ định CLS: chọn dịch vụ có phòng thực hiện, BS chỉ định, lưu; thực hiện/trả kết quả theo quy trình đơn vị.
**Bước 4.** Kê thuốc: chọn kho lẻ BHYT, thuốc đúng ID/tồn/lô/hạn, đường dùng, số ngày, Sáng rồi Enter để hệ thống tự nhảy SL, không gõ ô SL, nhập cách dùng, bấm **Thêm dòng**. Chỉ sau Thêm dòng mới kiểm tra **Loại TT = BHYT**; trước Thêm dòng trống/bị khóa chưa kết luận lỗi. Lưu thành công.
**Bước 5.** Cấp thuốc: Dược → Duyệt phát thuốc ngoại trú, chọn kho lẻ BHYT, tìm phiếu, Duyệt phát. Kiểm tra xuất dược và tồn kho lẻ giảm đúng SL; chưa trừ kho ghi trạng thái phiếu, không cấp trùng.
**Bước 6.** Kết thúc khám sau khi CLS/thuốc xử lý xong theo quy định.
**Bước 7.** Thu viện phí phần bệnh nhân trả/xác nhận viện phí; bệnh nhân Viện phí phải xác nhận trước khám/kê/cấp và dùng kho Dịch vụ.
**Bước 8.** Duyệt kế toán/duyệt bảo hiểm theo thứ tự đơn vị; kiểm tra BH trả, bệnh nhân trả, bảng kê.
**Bước 9.** Xuất/kiểm tra XML, sửa lỗi dữ liệu, lưu, xem log; chỉ gửi BHXH khi hồ sơ TEST/môi trường thử được phép. Lỗi XML ghi nguyên văn, không sửa số thẻ/dữ liệu để lách.

## Giai đoạn 7 — Menu chặn/khóa và xử lý
- Không thấy menu: thiếu quyền chức năng hoặc sai khoa/phòng; cấp quyền chức năng + quyền dữ liệu.
- Nút mờ/khóa: chưa chọn dòng/phiếu/kho, sai trạng thái, thiếu quyền thao tác; làm đúng thứ tự chọn kho → tìm → tích dòng → bấm nghiệp vụ.
- Không có dữ liệu: rà bộ lọc ngày/kho/khoa/phòng/đối tượng, danh mục, map thuốc, phòng ban dùng kho, BS chỉ định.
- Trường bắt buộc: đọc nguyên văn cảnh báo, điền trường dấu sao, không bấm lưu lặp.
- Dịch vụ chưa cấu hình phòng thực hiện: cấu hình khoa/phòng thực hiện dịch vụ CLS.
- Kho chỉ hiện Tất cả: rà phòng ban sử dụng kho, map thuốc, Kho bù, quyền kho, tham số keTuNhieuKho/chanBNVPkeKhoBHYT/keTuKhoKhamCK.
- Loại TT trống sau Thêm dòng/Lưu báo “Thông tin kê thuốc bị thiếu!”: rà Nhóm BHXH = Thuốc, thủ kho kho lẻ BHYT, phòng ban dùng kho, map thuốc, `layTTBangMap=1`, `themThuocDmDoiTuong=0`, đăng nhập lại.
- BS chỉ định trống: rà nhân viên bác sĩ, chứng chỉ, trạng thái, tab Người dùng, gắn đúng Khoa khám bệnh/Phòng khám bệnh và loại khám BHYT.
- Lãnh đạo khoa/viện trống ở Xử trí: làm đủ mục 2A — tài khoản nhân viên tab Thông tin/tab Người dùng, Trưởng khoa cấp Lãnh đạo khoa + tích Trưởng khoa + nút Khoa quản lý tích đúng khoa, Trưởng đơn vị cấp Lãnh đạo bệnh viện; một người chỉ giữ một cấp quản lý, không tạo nhân viên trùng, không nhập tên tay.

## Checklist go-live
- [ ] Đơn vị/khoa/phòng đúng; tài khoản từng vai trò đăng nhập, thiết lập phòng đúng.
- [ ] Bác sĩ hiện BS chỉ định; phân quyền menu/thao tác/dữ liệu đúng vai trò, không dùng tài khoản quản trị chung để khám/kê.
- [ ] Dịch vụ khám/CLS có giá BHYT/viện phí, ngày áp dụng, khoa/phòng thực hiện.
- [ ] Kho chẵn/kho lẻ BHYT/kho Dịch vụ, Kho bù, thủ kho, Nhóm BHXH = Thuốc, map thuốc, phòng ban dùng kho, quyền kho đủ; `layTTBangMap=1`, `themThuocDmDoiTuong=0`, Thêm dòng hiện Loại TT BHYT.
- [ ] Mục 2A đủ: tài khoản nhân viên gắn tab Người dùng/CCHN/khoa-phòng; Trưởng khoa + Khoa quản lý tích khoa; Trưởng đơn vị cấp Lãnh đạo bệnh viện; Xử trí chọn được Lãnh đạo khoa + Lãnh đạo viện trong danh sách.
- [ ] Nhập kho chẵn, chuyển kho lẻ, kê, cấp, xuất dược, trừ kho kiểm chứng số lượng trước/sau.
- [ ] Tiếp nhận BHYT/Viện phí/Miễn phí, xác nhận viện phí, chuyển đối tượng hai chiều kiểm chứng.
- [ ] Khám, CLS, kết thúc khám, thu, duyệt kế toán/BHYT, XML/log kiểm chứng trên TEST.
- [ ] Phiếu thu/hóa đơn, cổng BHXH, ký số nếu dùng đã cấu hình tại màn hình chính thức.
- [ ] Sao lưu/khôi phục, nhật ký, người phụ trách xử lý lỗi, quy trình báo lỗi nguyên văn đã chốt.
- [ ] Xóa/tách dữ liệu TEST khỏi dữ liệu thật theo quy định; đào tạo người dùng bằng HDSD người mới.

## Ghi nhớ lỗi chỉ định CLS/thuốc/kết thúc và cách xử lý

| Lỗi gặp | Nguyên nhân | Cách xử lý | Dấu hiệu đúng |
|---|---|---|---|
| Dịch vụ chưa cấu hình phòng thực hiện | Dịch vụ CLS chưa gắn phòng thực hiện | Danh mục dịch vụ → mở đúng dịch vụ đã import → gắn Phòng thực hiện → Cập nhật → chỉ định lại | Chọn dịch vụ hiện phòng thực hiện, lưu được phiếu CLS |
| Không thấy dịch vụ xét nghiệm/X-quang/điện châm khi chỉ định | Có thể dịch vụ đã có trong danh mục nhưng sai loại dịch vụ khi tìm, tên tìm chưa chính xác, chưa gán Khoa/Phòng thực hiện, chưa tích DM gửi BH, giá/ngày áp dụng chưa đúng, đã khóa, chưa import/chưa được phép tại TYT hoặc chưa ánh xạ cổng BHYT | Không tự ý thêm dịch vụ tại TYT. Rà theo thứ tự: đúng Loại dịch vụ (không có All/Tất cả; X-quang ở Chẩn đoán hình ảnh, Điện châm (Kim ngắn) ở Phẫu thuật thủ thuật) → tên chính xác có ngoặc/dấu → Khoa thực hiện + Phòng thực hiện → DM gửi BH → mã DMBYT/giá BHYT/ngày áp dụng → trạng thái Đang sử dụng. Chỉ cấu hình đúng mã giá áp dụng tại TYT, không tích hàng loạt mọi mã giá; thiếu import/ánh xạ thì báo quản trị | Dịch vụ hiện khi chỉ định, đúng giá BHYT, đúng phòng thực hiện, lưu được phiếu |
| Lưu CLS nhưng không thấy phiếu thực hiện | Sai khoa/phòng làm việc | Đổi Thiết lập khoa/phòng sang đúng phòng thực hiện, tìm mã phiếu/barcode, thực hiện/trả kết quả | Có kết quả CLS trong lượt khám |
| Không kê được thuốc, Loại TT trống sau Thêm dòng | Thiếu Nhóm BHXH, map kho, thủ kho, phòng ban dùng kho hoặc tham số | Thuốc đúng ID, Nhóm BHXH = Thuốc, DM gửi BH, kê lẻ; map kho chẵn/kho lẻ BHYT; nhập/chuyển/duyệt/xác nhận nhập; chọn Thủ kho; Phòng ban sử dụng kho đủ; `layTTBangMap=1`, `themThuocDmDoiTuong=0`, đăng nhập lại | Thêm dòng hiện Loại TT BHYT, lưu phiếu, dược duyệt phát trừ kho |
| Lãnh đạo khoa Không có dữ liệu | Chưa bấm Khoa quản lý tích khoa, dù đã khai cấp quản lý/chức danh | Nhân viên → Cấp quản lý Lãnh đạo khoa → tích Trưởng khoa → nút **Khoa quản lý** → tích Khoa khám bệnh → Lưu; lãnh đạo viện cấp Lãnh đạo bệnh viện; chọn trong danh sách, không nhập tên, không tạo nhân viên trùng | Lãnh đạo khoa/viện chọn được khi kết thúc |
| Tài khoản khám bệnh không phải bác sỹ/không CCHN | Tài khoản đăng nhập chưa gắn bác sĩ/y sĩ có chứng chỉ hành nghề | Cập nhật đúng tài khoản đang dùng: loại Bác sỹ, mã bác sĩ/CCHN còn hiệu lực, Khoa/Phòng khám bệnh, loại khám BHYT, DM gửi BH, tab Người dùng; đăng nhập lại | Lưu kết thúc khám được |
| Đối tượng KCB sai tại TYT | Hệ thống tự điền 1.7 hoặc đối tượng không khớp | Tại trạm y tế mặc định đối tượng **1.2**, sửa trước lưu kết thúc, đối chiếu thẻ/mức hưởng | Bảng kê/XML đúng đối tượng 1.2 |
