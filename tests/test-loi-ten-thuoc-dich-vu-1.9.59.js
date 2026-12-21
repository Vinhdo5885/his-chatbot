// Hồi quy 1.9.59: lỗi thật chiều 21/12/2026 — dịch vụ chưa gán phòng
// thực hiện, điện châm 0741 ko cho đc, Tên thuốc không được để trống
// (kèm PARTAMOL, nối tiếp "Thuốc partamol hôm qua á"/"Vẫn lỗi").
// Dữ liệu giả qua harness, không Chrome/HIS thật, không mạng.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { load } = require('./harness.js');
let pass = 0;
const t = (name, ok, extra = '') => {
  assert(ok, `${name} ${extra}`);
  pass++; console.log('PASS', name);
};
const INTERNAL = /ghi chú nội bộ|tệp nguồn|trạng thái phát triển|kiểm chứng thật|kiểm chứng \d|test thật|BS\d|bản đồ|khảo sát|HDSD|tài liệu/i;

const TEN_THUOC = [
  'Tên thuốc không được để trống xl sao',
  'ten thuoc khong duoc de trong xl sao',
  'ten thuoc khong duoc de trong',
  'Tên thuốc không được để trống thuốc PARTAMOL xl sao',
  'ten thuoc de trong partamol xl ntn',
  'kê thuốc báo tên thuốc trống',
];
const DICH_VU = [
  'Lỗi dịch vụ chưa gán phòng thực hiện xl ntn',
  'loi dich vu chua gan phong thuc hien xl ntn',
  'dịch vụ chưa cấu hình phòng thực hiện',
  'điện châm 0741 chưa gán phòng thực hiện xl sao',
  'x-quang cdha332 chưa gán phòng thực hiện',
];
for (const admin of [false, true]) {
  const { api } = load({ admin });
  for (const q of TEN_THUOC) {
    const r = api.chatbotAnswerDetailed(q);
    t(`tên thuốc trống admin=${admin}: ${q}`, r.intent?.id === 'loi-ten-thuoc-de-trong-ke-thuoc'
      && r.kind === 'error' && /Bước 1\./.test(r.text) && /Bước 2\./.test(r.text)
      && /Xóa hết chữ đã gõ tay/.test(r.text) && /bấm chọn đúng dòng/i.test(r.text)
      && /PARTAMOL/.test(r.text) && /Số ngày/.test(r.text) && /Sáng, Trưa, Chiều, Tối/.test(r.text)
      && /Số lượng/.test(r.text) && /Cách dùng/.test(r.text) && /Thêm dòng/.test(r.text)
      && /xuống lưới/.test(r.text) && /Loại TT là BHYT hoặc viện phí/.test(r.text)
      && /Nhóm BHXH là Thuốc/.test(r.text) && /giá BHYT lớn hơn 0 còn hiệu lực/.test(r.text)
      && /DM gửi BH/.test(r.text) && /thuốc được kê lẻ/.test(r.text)
      && /map vào kho lẻ BHYT/.test(r.text) && /map hàng loạt cả nhóm Thuốc thường vào kho chẵn và kho lẻ/.test(r.text)
      && /đăng nhập lại/.test(r.text) && !/MSG1337|Tên mẫu|thầu thuốc/i.test(r.text)
      && !INTERNAL.test(r.text), r.intent?.id + ' ' + r.text.slice(0, 160));
  }
  for (const q of DICH_VU) {
    const r = api.chatbotAnswerDetailed(q);
    t(`dịch vụ chưa gán phòng admin=${admin}: ${q}`, r.intent?.id === 'loi-dich-vu-chua-gan-phong-thuc-hien'
      && r.kind === 'error' && /Bước 1\./.test(r.text) && /Bước 2\./.test(r.text)
      && /Danh mục/.test(r.text) && /đúng dịch vụ đã import/.test(r.text)
      && /không tự tạo dịch vụ mới/.test(r.text) && /Loại dịch vụ/.test(r.text)
      && /Khoa thực hiện trước/.test(r.text) && /Phòng thực hiện thuộc khoa/.test(r.text)
      && /tích DM gửi BH/.test(r.text) && /Cập nhật hoặc Lưu/.test(r.text)
      && /mở lại đúng dịch vụ kiểm tra/.test(r.text) && /còn nguyên/.test(r.text)
      && /Đăng nhập lại rồi chỉ định lại/.test(r.text) && !INTERNAL.test(r.text),
      r.intent?.id + ' ' + r.text.slice(0, 160));
  }
  // Điện châm 0741 không cho được: giữ intent lỗi chỉ định đã có.
  for (const q of ['Nay cũng ko cho đc điện châm 0741', 'nay cung ko cho dc dien cham 0741',
    'điện châm kim ngắn không chỉ định được', 'không thấy điện châm kim ngắn']) {
    const r = api.chatbotAnswerDetailed(q);
    t(`điện châm 0741 admin=${admin}: ${q}`, r.intent?.id === 'loi-chi-dinh-cls-thuoc-ket-thuc'
      && /Bước 1\./.test(r.text) && /TT0741/.test(r.text) && /Điện châm \(Kim ngắn\)/.test(r.text)
      && !INTERNAL.test(r.text), r.intent?.id);
  }
  // Không làm hỏng: MSG1337/tên mẫu thật, thầu thuốc, danh mục, CLS, kê thuốc.
  for (const q of ['MSG1337 Tên mẫu không được để trống', 'Tên mẫu không được để trống xl sao',
    'Tên mẫu không được để trống', 'ten mau khong duoc de trong']) {
    const r = api.chatbotAnswerDetailed(q);
    t(`MSG1337 tên mẫu thật admin=${admin}: ${q}`, r.title === 'MSG1337'
      && /Tên mẫu không được để trống/.test(r.text) && r.intent?.id !== 'loi-ten-thuoc-de-trong-ke-thuoc',
      (r.intent?.id || r.title) + '');
  }
  const keep = [
    ['quản lý thầu thuốc vật tư', '195-duoc-thau-thuoc'],
    ['thầu thuốc', '195-duoc-thau-thuoc'],
    ['thêm danh mục thuốc', '195-quan-ly-danh-muc-thuoc'],
    ['thêm danh mục dịch vụ', '195-danh-muc-dich-vu-chung'],
    ['chỉ định CLS', 'h005-chi-dinh-cls'],
    ['kê thuốc', 'h005-chi-dinh-thuoc-vat-tu'],
    ['Gán phòng thực hiện', 'admin-hmis-dich-vu-phong'],
    ['cấu hình dịch vụ mới', 'admin-hmis-dich-vu-phong'],
  ];
  for (const [q, id] of keep) {
    const r = api.chatbotAnswerDetailed(q);
    t(`giữ nguyên admin=${admin}: ${q}`, r.intent?.id === id && /Bước 1\./.test(r.text),
      `${r.intent?.id} != ${id}`);
  }
}
// Nối tiếp theo ngữ cảnh phiên.
const seqs = [
  [['Tên thuốc không được để trống xl sao', 'Thuốc partamol hôm qua á', 'Vẫn lỗi'],
    'loi-ten-thuoc-de-trong-ke-thuoc', /PARTAMOL/],
  [['ten thuoc khong duoc de trong xl sao', 'thuoc partamol hom qua a', 'van loi'],
    'loi-ten-thuoc-de-trong-ke-thuoc', /Thêm dòng/],
  [['Lỗi dịch vụ chưa gán phòng thực hiện xl ntn', 'Vẫn lỗi'],
    'loi-dich-vu-chua-gan-phong-thuc-hien', /Khoa thực hiện trước/],
  [['Nay cũng ko cho đc điện châm 0741', 'Vẫn lỗi'],
    'loi-chi-dinh-cls-thuoc-ket-thuc', /TT0741/],
];
for (const [qs, id, needle] of seqs) {
  const { api } = load({});
  let r;
  for (const q of qs) r = api.chatbotAnswerDetailed(q);
  t(`nối tiếp: ${qs.join(' -> ')}`, r.intent?.id === id && needle.test(r.text)
    && /Bước 1\./.test(r.text) && !INTERNAL.test(r.text), r.intent?.id);
}
// Không ngữ cảnh thì "Vẫn lỗi"/PARTAMOL trần không đoán bừa.
for (const q of ['Vẫn lỗi', 'Thuốc partamol hôm qua á']) {
  const { api } = load({});
  const r = api.chatbotAnswerDetailed(q);
  t(`không ngữ cảnh không đoán: ${q}`, r.status === 'miss' && !r.intent, r.status);
}
// Đồng bộ 3 bản + phiên bản local.
const ROOT = path.resolve(__dirname, '..');
for (const f of ['chatbot.js', 'chatbot-intents.js']) {
  const [a, b, c] = ['extension', 'edge', 'coccoc']
    .map((d) => fs.readFileSync(path.join(ROOT, d, f), 'utf8'));
  t(`${f} Chrome/Edge/Cốc Cốc giống hệt`, a === b && b === c);
}
for (const d of ['extension', 'edge', 'coccoc']) {
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, d, 'manifest.json'), 'utf8'));
  t(`${d} manifest 1.9.60-test`, m.version === '1.9.60' && m.version_name === '1.9.60-test');
}
const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
t('version.json 1.9.60 + sha256 asset Chrome', v.version === '1.9.60' && /^[0-9a-f]{64}$/.test(v.sha256 || ''));
console.log(`test-loi-ten-thuoc-dich-vu-1.9.59: ${pass} PASS`);
