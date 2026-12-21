// Hồi quy 1.9.53: nghiệp vụ tối 20/12/2026, câu ngắn/không dấu/viết tắt,
// nối tiếp và mơ hồ gần nghĩa. Dữ liệu giả, không Chrome/HIS thật.
const assert=require('assert');const {load}=require('./harness.js');let pass=0;
const cases=[
['tiếp nhận bệnh nhân bhyt sao','bot22-tiep-nhan-bhyt'],['tiep nhan bn the bhyt','bot22-tiep-nhan-bhyt'],
['the tam bam kiem tra khong tu dien ma','chuyen-doi-tuong-vien-phi-bhyt-mien-phi'],
['khám bệnh cho bn sao','kham-benh-tong-quat'],['bn vao phong kham lam gi','kham-benh-tong-quat'],
['chỉ định xét nghiệm cho bn','h005-chi-dinh-cls'],['chi dinh cls sao','h005-chi-dinh-cls'],
['không thấy x-quang khi chỉ định','loi-chi-dinh-cls-thuoc-ket-thuc'],
['kê thuốc cho bn','h005-chi-dinh-thuoc-vat-tu'],['ke don thuoc sao','h005-chi-dinh-thuoc-vat-tu'],
['kê thuốc loại tt trống','kho-thuoc-ke-khong-hien-khong-du-lieu'],
['bn đang khám muốn chuyển sang phòng khác','h005-chuyen-phong-kham-chinh-them'],
['chuyen phong cho bn','h005-chuyen-phong-kham-chinh-them'],
['kết thúc khám sao','h005-ket-thuc-kham'],['ket thuc kham khong chon duoc lanh dao','loi-chi-dinh-cls-thuoc-ket-thuc'],
['cấp giấy nghỉ ốm','h005-nghi-bhxh'],['giay nghi om o dau','h005-nghi-bhxh'],
['in bảng kê chi phí','vien-phi-chi-tiet-thu-duyet-bang-ke-xml'],['bang ke sao','vien-phi-chi-tiet-thu-duyet-bang-ke-xml'],
['kiểm tra xml gửi bhxh','xml-truoc-bhxh'],['xml loi sua sao','xml-tong'],
['duyệt bảo hiểm sao','vien-phi-chi-tiet-thu-duyet-bang-ke-xml'],['duyet ke toan sao','vien-phi-chi-tiet-thu-duyet-bang-ke-xml'],
['cấu hình dịch vụ mới','admin-hmis-dich-vu-phong'],
['dich vu co trong danh muc ma chi dinh khong thay','loi-chi-dinh-cls-thuoc-ket-thuc'],
['điện châm kim ngắn không chỉ định được','loi-chi-dinh-cls-thuoc-ket-thuc'],
['map thuốc hàng loạt kho chẵn kho lẻ','admin-hmis-map-thuoc-kho'],
['ký số tập trung đơn thuốc chưa ký','ky-so-tap-trung-don-thuoc-chua-ky'],
['tim bn ky phieu chua ky','ky-so-tap-trung-don-thuoc-chua-ky'],
['không có lượt ký khả dụng','loi-khong-co-luot-ky-kha-dung'],
// mơ hồ gần nghĩa
['thêm danh mục xét nghiệm','195-danh-muc-dich-vu-chung'],['ký số bảng kê 697','ky-so-bang-ke-697-nhan-vien'],
['chuyển viện cho bn','h005-xu-tri-chuyen-vien'],['thu tiền khách vãng lai','thu-tien-khach-vang-lai'],
['thu viện phí bn','bot22-thanh-toan'],['giấy ra viện sao','cv-giay-ra-vien'],['đổi phòng khám','doi-phong-cong'],
];
for(const admin of [false,true]){const {api}=load({admin});
 for(const [q,id] of cases){const r=api.chatbotAnswerDetailed(q);
  assert.strictEqual(r.intent?.id,id,`${q} admin=${admin} -> ${r.intent?.id}: ${r.text.slice(0,120)}`);
  assert(r.text.includes('Bước 1'),`${q} thiếu Bước 1`);pass++;}}
// nối tiếp theo ngữ cảnh
const seqs=[
[['tiếp nhận bệnh nhân bhyt sao','vào rồi','nhập xong'],'kham-benh-tong-quat','Khám bệnh'],
[['chỉ định xét nghiệm cho bn','chỉ định xong sao'],'h005-chi-dinh-cls','phòng thực hiện'],
[['kê thuốc cho bn','kê xong làm gì tiếp'],'h005-ket-thuc-kham','Kết thúc khám'],
[['duyệt bảo hiểm sao','duyệt xong gửi bhxh sao'],'xml-truoc-bhxh','Log'],
[['in bảng kê chi phí','in xong làm gì'],'vien-phi-chi-tiet-thu-duyet-bang-ke-xml','Duyệt bảo hiểm'],
[['ký số tập trung đơn thuốc chưa ký','vào rồi'],'ky-so-tap-trung-don-thuoc-chua-ky','Danh sách khám bệnh'],
[['ký số tập trung đơn thuốc chưa ký','ký xong kiểm tra sao'],'ky-so-tap-trung-don-thuoc-chua-ky','Đã hoàn tất ký số'],
];
for(const [qs,id,needle] of seqs){const {api}=load({});let r;for(const q of qs)r=api.chatbotAnswerDetailed(q);
 assert.strictEqual(r.intent?.id,id,`${qs.join(' -> ')} -> ${r.intent?.id}`);
 assert(r.text.includes(needle),`${qs.join(' -> ')} thiếu ${needle}`);pass++;}
console.log(`test-nghiep-vu-toi-20-12-1.9.53: ${pass} PASS`);
