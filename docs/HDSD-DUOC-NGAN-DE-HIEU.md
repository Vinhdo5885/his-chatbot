# HDSD Dược ngắn, dễ hiểu — His 4.0

Bản này dành cho nhân viên Dược mới đọc lần đầu. Chỉ cần nhớ **5 việc**. Khi cần chi tiết từng nút bấm, tra bản dài `HDSD-NHAN-VIEN-DUOC-MOI.md`.

## Sơ đồ 5 việc

```text
1. KHAI THUỐC
   Thuốc tên gì? Hàm lượng? 1 hộp bao nhiêu viên? Giá BHYT?
        ↓
2. MAP THUỐC VÀO KHO
   Cho phần mềm biết thuốc được để ở kho chẵn và kho lẻ BHYT
        ↓
3. NHẬP KHO CHẴN
   Nhà cung cấp giao bao nhiêu hộp thì nhập bấy nhiêu hộp
        ↓
4. CHUYỂN KHO LẺ
   Chuyển thuốc từ kho chẵn sang kho lẻ BHYT để bác sĩ kê
        ↓
5. CẤP THUỐC
   Bác sĩ kê từ kho lẻ → Dược duyệt phát → phần mềm trừ tồn
```

Nhớ một câu: **Chưa map thì kho không thấy thuốc. Chưa nhập và chuyển kho thì không có tồn để kê.**

---

## Ví dụ xuyên suốt: 1 hộp Vitamin B1 có 100 viên

Giả sử nhà cung cấp giao **1 hộp Vitamin B1**, trên hộp ghi **10 vỉ × 10 viên = 100 viên**.

1. **Khai thuốc:** Vitamin B1, đơn vị lẻ là viên, quy cách 1 hộp = 100 viên, có giá BHYT.
2. **Map thuốc:** đưa Vitamin B1 vào kho chẵn và kho lẻ BHYT. Việc này làm hàng loạt cả nhóm Thuốc thường, không làm riêng từng thuốc.
3. **Nhập kho chẵn:** nhập 1 hộp, ghi số lô và hạn dùng. Phần mềm quy đổi thành 100 viên trong kho chẵn.
4. **Chuyển kho lẻ:** chuyển 100 viên từ kho chẵn sang kho lẻ BHYT, duyệt và xác nhận nhập. Kho lẻ có 100 viên.
5. **Kê và cấp:** bác sĩ kê 1 viên, Dược duyệt phát 1 viên. Kho lẻ còn **99 viên**.

Nếu bác sĩ tìm không thấy Vitamin B1, kiểm tra theo thứ tự: đã khai đúng thuốc chưa → đã map vào kho lẻ chưa → kho lẻ có tồn chưa. Không map lẻ vội trong lúc bác sĩ đang kê; đó là dấu hiệu phần chuẩn bị ban đầu chưa làm đủ.

---

## Phần A. Cấu hình ban đầu — làm một lần, thuốc mới mới làm lại

Phần này thường do Dược trưởng/quản trị phối hợp làm. Nhân viên Dược mới cần hiểu để biết thuốc thiếu ở đâu, không tự sửa tài khoản quản trị.

### A1. Khai thuốc cho đúng

Mỗi thuốc phải rõ:

- Tên thuốc, hoạt chất, hàm lượng, dạng bào chế.
- Đơn vị lẻ để kê/cấp: viên, ống, chai, gói.
- Quy cách nhà sản xuất: ví dụ 1 hộp = 10 vỉ × 10 viên = 100 viên.
- Nhà sản xuất khớp bao bì và chứng từ.
- Giá BHYT còn hiệu lực.
- Nhóm BHXH = Thuốc, DM gửi BH, thuốc được kê lẻ.

Trùng tên nhưng khác hàm lượng, dạng bào chế hoặc nhà sản xuất là thuốc khác. Khi nhập, chuyển và kê phải dùng **cùng một dòng thuốc/mã thuốc**.

### A2. Chuẩn bị kho

- **Kho chẵn:** nơi nhận hàng từ nhà cung cấp.
- **Kho lẻ BHYT:** nơi bác sĩ kê và Dược cấp thuốc BHYT.
- **Kho Dịch vụ:** thuốc cho bệnh nhân Viện phí/Dịch vụ theo quy định đơn vị.

Kho lẻ cần có thủ kho và kho bù là kho chẵn được phép chuyển thuốc sang. Thiếu hai ý này, phiếu chuyển hoặc duyệt phát dễ bị chặn.

### A3. Map hàng loạt cả nhóm Thuốc thường

Map nghĩa là khai thuốc thuộc kho nào.

**Bước 1.** Vào **Danh mục → Danh mục dược → Map thuốc vật tư vào kho**.

**Bước 2.** Chọn **kho chẵn**.

**Bước 3.** Chọn nhóm **TH - Thuốc thường**, tích chọn toàn bộ thuốc đang dùng.

**Bước 4.** Bấm thêm vào kho/lưu theo nhãn thật trên màn hình.

**Bước 5.** Đổi sang **kho lẻ BHYT**, chọn lại nhóm Thuốc thường và map toàn bộ như trên.

**Bước 6.** Thuốc dùng cho Viện phí/Dịch vụ thì map thêm vào kho Dịch vụ theo phạm vi Dược trưởng chốt.

Không map từng thuốc một. Thuốc mới bổ sung vào nhóm Thuốc thường sau này cũng map theo đợt và kiểm tra thuốc còn thiếu.

### A4. Cấu hình để bác sĩ kê được

Bác sĩ kê được khi đủ các ý sau:

- Bác sĩ chỉ định hiện tên, gắn đúng khoa/phòng khám.
- Phòng khám được dùng kho lẻ BHYT.
- Thuốc đã map vào kho lẻ và kho lẻ có tồn.
- Thuốc có giá BHYT, Nhóm BHXH = Thuốc, DM gửi BH, kê lẻ.
- Tham số kê thuốc đã đúng: `layTTBangMap=1`, `themThuocDmDoiTuong=0`, lưu xong đăng nhập lại.

Khi kê, chọn thuốc rồi bấm **Thêm dòng** mới kiểm tra Loại TT. Sau Thêm dòng, Loại TT phải hiện **BHYT**. Trước Thêm dòng trống chưa kết luận lỗi.

---

## Phần B. Việc Dược làm hằng ngày

### B1. Nhập kho chẵn

**Bước 1.** Đối chiếu chứng từ với hàng thật: tên thuốc, hàm lượng, nhà sản xuất, quy cách, số hộp, số lô, hạn dùng, đơn giá.

**Bước 2.** Tạo phiếu nhập vào **kho chẵn** từ nhà cung cấp.

**Bước 3.** Thêm từng thuốc đúng dòng/mã thuốc, nhập số lượng theo quy cách trên chứng từ, số lô, hạn dùng và đơn giá đúng cấp quy cách.

**Bước 4.** Kiểm tra phần mềm quy đổi ra đơn vị lẻ. Ví dụ nhập 1 hộp 100 viên thì tồn lẻ phải là 100 viên, không phải 10 viên.

**Bước 5.** Lưu phiếu, rồi bấm nhập kho/xác nhận theo nhãn thật để hàng vào tồn.

**Bước 6.** Mở tồn kho chẵn kiểm tra lại số lượng, lô và hạn dùng.

*Lưu ý:* chỉ lưu phiếu chưa chắc hàng đã vào tồn. Phải thấy tồn kho chẵn tăng mới xong.

### B2. Chuyển kho chẵn sang kho lẻ BHYT

**Bước 1.** Lập phiếu dự trù/điều chuyển: kho nhận là **kho lẻ BHYT**, kho xuất là **kho chẵn**.

**Bước 2.** Thêm thuốc đúng mã, chọn lô/hạn dùng, nhập số lượng lẻ cần chuyển.

**Bước 3.** Lưu phiếu và gửi yêu cầu.

**Bước 4.** Duyệt phiếu điều chuyển.

**Bước 5.** Xác nhận nhập vào kho lẻ.

**Bước 6.** Kiểm tra kho lẻ tăng đúng số lượng và kho chẵn giảm tương ứng.

*Lưu ý:* mới gửi yêu cầu hoặc mới duyệt chưa chắc kho lẻ đã có tồn. Phải xác nhận nhập và kiểm tra tồn kho lẻ.

### B3. Cấp thuốc

**Bước 1.** Bác sĩ kê thuốc từ kho lẻ BHYT cho bệnh nhân BHYT.

**Bước 2.** Dược mở phiếu thuốc, đối chiếu bệnh nhân, thuốc, số lượng, lô/hạn dùng.

**Bước 3.** Bấm **Duyệt phát**/xuất thuốc theo nhãn thật.

**Bước 4.** Kiểm tra tồn kho lẻ giảm đúng số lượng đã cấp.

Bệnh nhân Viện phí phải xác nhận viện phí rồi cấp từ kho Dịch vụ theo quy định đơn vị. Không lấy lẫn kho BHYT và kho Dịch vụ.

---

## Lỗi hay gặp, hiểu nhanh

| Hiện tượng | Thường thiếu gì | Cách xử lý |
|---|---|---|
| Bác sĩ tìm không thấy thuốc | Chưa map vào kho lẻ hoặc kho lẻ hết tồn | Kiểm tra map hàng loạt và tồn kho lẻ |
| Thấy thuốc nhưng tồn bằng 0 | Mới map, chưa nhập/chuyển kho | Nhập kho chẵn rồi chuyển kho lẻ, xác nhận nhập |
| Nhập 1 hộp mà tồn chỉ 10 viên | Khai quy cách sai | Kiểm tra lại 1 hộp = bao nhiêu vỉ × bao nhiêu viên |
| Chọn thuốc xong Loại TT trống | Chưa bấm Thêm dòng, hoặc thiếu Nhóm BHXH/giá BHYT/tham số | Bấm Thêm dòng trước; vẫn trống thì kiểm tra cấu hình ban đầu |
| Lưu kê thuốc báo thiếu thông tin | Thiếu đường dùng, Nhóm BHXH, giá, map kho hoặc tồn | Kiểm tra theo thứ tự khai thuốc → map → tồn → cấu hình |
| Chuyển kho xong kho lẻ vẫn 0 | Chưa duyệt hoặc chưa xác nhận nhập | Đi đủ gửi yêu cầu → duyệt → xác nhận nhập |
| Cấp thuốc xong tồn không giảm | Chưa duyệt phát/xuất thật | Kiểm tra trạng thái phiếu và tồn kho lẻ sau cấp |
| Không thấy kho BHYT khi kê | Phòng khám chưa được dùng kho hoặc sai đối tượng bệnh nhân | Kiểm tra phòng ban sử dụng kho và đối tượng BHYT/Viện phí |

---

## Checklist chốt trước khi cho bác sĩ kê

- [ ] Thuốc đã khai đúng tên, hàm lượng, quy cách, nhà sản xuất.
- [ ] Thuốc có giá BHYT, Nhóm BHXH = Thuốc, DM gửi BH, kê lẻ.
- [ ] Cả nhóm Thuốc thường đã map vào kho chẵn và kho lẻ BHYT.
- [ ] Kho lẻ có thủ kho và kho bù.
- [ ] Đã nhập kho chẵn và thấy tồn tăng.
- [ ] Đã chuyển kho lẻ, duyệt, xác nhận nhập và thấy tồn kho lẻ.
- [ ] Bác sĩ chỉ định hiện tên, phòng khám dùng đúng kho lẻ BHYT.
- [ ] Kê thử: Thêm dòng hiện Loại TT = BHYT.
- [ ] Cấp thử/Duyệt phát xong tồn kho lẻ giảm đúng số lượng.

Đủ checklist này mới coi như Dược chuẩn bị xong. Thiếu ý nào quay lại đúng phần đó, không để bác sĩ kê thiếu mới map lẻ từng thuốc.
