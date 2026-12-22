// Hồi quy 1.9.62: kịch bản "Một lần tiếp nhận hiện nhiều phòng khám"
// từ ca thật tối 21/12/2026 (TYT.1899 tích thừa Phòng thực hiện,
// BA00000201 hiện 3 dòng, sửa cấu hình xong BA00000202 chỉ 1 dòng).
// Dữ liệu giả/DOM stub, không Chrome/HIS thật.
'use strict';
const fs = require('fs');
const path = require('path');
const { load } = require('./harness.js');
const ROOT = path.resolve(__dirname, '..');
let pass = 0, fail = 0;
const t = (name, ok, extra) => {
  if (ok) { pass++; console.log('PASS', name); }
  else { fail++; console.log('FAIL', name, extra === undefined ? '' : JSON.stringify(extra)?.slice(0, 400)); }
};
const NEED = [/Bước 1\./, /Bước 2\./, /trùng Mã BA/, /trùng thời gian tiếp nhận/,
  /chỉ khác cột Phòng/, /nhiều phiếu công khám của cùng một lượt/,
  /không phải nhiều bệnh án/,
  /phòng khám đã chọn lúc tiếp nhận cộng các Phòng thực hiện đã tích/,
  /TYT\.1899/, /Nội tổng hợp/, /Phòng khám bệnh và Y học cổ truyền/,
  /Bấm Danh mục/, /Danh mục dịch vụ/, /Loại dịch vụ là Công khám/,
  /tab Phòng thực hiện, bỏ tích các phòng thừa/,
  /1 lần tiếp nhận chỉ hiện 1 phòng/,
  /Bấm Cập nhật/, /cập nhật thành công/, /cả các trang phân trang/,
  /bệnh nhân TEST mới/, /chỉ hiện 1 dòng đúng phòng/,
  /chỉ sinh 1 phiếu công khám/, /BA00000202/,
  /Bệnh án cũ đã sinh nhiều dòng không tự mất/,
  /sửa cấu hình chỉ ngăn ca mới/,
  /BN có phát sinh khám thêm phòng\. Không thể xóa!/,
  /Xóa phiếu bị mờ vì phiếu Đã gửi phiếu/,
  /xoaChoKham 0→1/, /đăng nhập lại vẫn không gỡ được/,
  /nhờ quản trị\/nhà cung cấp gỡ khám thêm phòng/,
  /Công khám thông thường không tích chọn các phòng tại tab Phòng thực hiện/,
  /chỉ hỗ trợ cho công khám Khám sức khỏe/,
  /Dịch vụ CLS vẫn phải gán Khoa thực hiện và Phòng thực hiện/];
const QS = ['tiếp nhận 1 lần sao hiện 3 phòng khám',
  'tiep nhan 1 lan sao hien 3 phong kham',
  'một bệnh nhân hiện nhiều dòng chờ khám',
  'mot benh nhan hien nhieu dong cho kham',
  'tiếp nhận xong bị trùng phòng khám',
  'tiep nhan xong bi trung phong kham',
  'công khám sinh nhiều phiếu',
  'cong kham sinh nhieu phieu'];
for (const admin of [false, true]) {
  const { api } = load({ admin });
  for (const q of QS) {
    const r = api.chatbotAnswerDetailed(q);
    t(`nhiều phòng admin=${admin}: ${q}`,
      r.intent?.id === 'mot-tiep-nhan-nhieu-phong-kham' && r.status === 'answered'
      && NEED.every((re) => re.test(r.text)),
      r.intent?.id + ' ' + (r.text || '').slice(0, 200));
  }
  // Không giành nghiệp vụ khác, nhất là xóa/hủy 1 phòng đã có.
  const keep = [
    ['xóa BN đã tiếp nhận', 'xoa-huy-tiep-nhan-cho-kham'],
    ['tiếp nhận xong BN ra về', 'xoa-huy-tiep-nhan-cho-kham'],
    ['xóa 3 phiếu trùng phòng khám', 'xoa-huy-tiep-nhan-cho-kham'],
    ['BN có phát sinh khám thêm phòng. Không thể xóa!', 'xoa-huy-tiep-nhan-cho-kham'],
    ['bn đang khám muốn chuyển sang phòng khác', 'h005-chuyen-phong-kham-chinh-them'],
    ['đổi phòng khám', 'doi-phong-cong'],
    ['tiếp nhận bệnh nhân mới', null],
    ['lỗi dịch vụ chưa gán phòng thực hiện', 'loi-dich-vu-chua-gan-phong-thuc-hien'],
    ['cấu hình dịch vụ mới', 'admin-hmis-dich-vu-phong'],
  ];
  for (const [q, id] of keep) {
    const r = api.chatbotAnswerDetailed(q);
    t(`không giành admin=${admin}: ${q}`,
      id ? r.intent?.id === id : r.intent?.id !== 'mot-tiep-nhan-nhieu-phong-kham',
      `${r.intent?.id} != ${id}`);
  }
}
// Đồng bộ 3 bản + phiên bản.
for (const f of ['chatbot.js', 'chatbot-intents.js']) {
  const [a, b, c] = ['extension', 'edge', 'coccoc']
    .map((d) => fs.readFileSync(path.join(ROOT, d, f), 'utf8'));
  t(`${f} Chrome/Edge/Cốc Cốc giống hệt`, a === b && b === c);
}
for (const d of ['extension', 'edge', 'coccoc']) {
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, d, 'manifest.json'), 'utf8'));
  t(`${d} manifest 1.9.65-test`, m.version === '1.9.65' && m.version_name === '1.9.65-test', m.version);
}
const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
t('version.json 1.9.63 + zipUrl cố định Chrome + sha256 trống (chưa ZIP)',
  v.version === '1.9.65'
  && v.zipUrl === 'https://github.com/Vinhdo5885/his-chatbot/releases/latest/download/His-4.0-Chatbot-Chrome.zip'
  && v.sha256 === '', v.version + ' ' + v.zipUrl);
console.log(`test-mot-tiep-nhan-nhieu-phong-1.9.62: ${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
