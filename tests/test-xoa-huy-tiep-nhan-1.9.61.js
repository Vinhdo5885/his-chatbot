// Hồi quy 1.9.61: ca thật tối 21/12/2026 BA00000201 Viện phí Chờ
// khám, tiếp nhận xong ra về không khám, 3 phiếu công khám trùng phòng
// bị chặn "BN có phát sinh khám thêm phòng. Không thể xóa!".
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
const NEED = [/Bước 1\./, /Bước 2\./, /Danh sách bệnh nhân tiếp nhận/,
  /Chờ khám/, /chỉ có 1 phòng khám/, /chưa phát sinh khám thêm phòng/,
  /Khác → Xóa bệnh nhân điều trị/, /xác nhận xóa/,
  /Viện phí chưa thu thì chưa vào Khám bệnh/,
  /không khám thì không thu phí/, /không khám giả/,
  /BN có phát sinh khám thêm phòng\. Không thể xóa!/,
  /Danh sách phiếu đã chỉ định/, /Đã gửi phiếu/, /Xóa phiếu từng phiếu bị mờ/,
  /Đổi công khám\/phòng khám chỉ đổi phòng, không gỡ phòng/,
  /Thu viện phí chưa thu không có nút hủy tiếp nhận/,
  /nhờ quản trị\/nhà cung cấp gỡ khám thêm phòng/,
  /công khám chỉ tích đúng Phòng thực hiện/, /không tích thừa nhiều phòng/,
  /bệnh án cũ đã sinh nhiều dòng không tự mất/,
  /CHUYENPHONGKHAM\.xoaChoKham/, /0 hủy khám ở cả Đang khám và Chờ khám/,
  /1 chỉ hủy khám ở Chờ khám/, /đăng nhập lại không gỡ được khám thêm phòng/];
const QS = ['xóa BN Chờ khám đã tiếp nhận', 'xoa BN cho kham da tiep nhan',
  'xóa bệnh nhân Chờ khám đã tiếp nhận', 'hủy tiếp nhận bệnh nhân Chờ khám',
  'huy tiep nhan cho kham', 'tiếp nhận xong BN ra về',
  'tiep nhan xong bn ra ve', 'tiếp nhận xong bệnh nhân không khám',
  'BN viện phí chờ khám không khám', 'bn vien phi cho kham khong kham',
  'xóa 3 phiếu trùng phòng khám', 'xoa 3 phieu trung phong kham',
  'BN có phát sinh khám thêm phòng. Không thể xóa!',
  'xóa bệnh nhân điều trị không được'];
for (const admin of [false, true]) {
  const { api } = load({ admin });
  for (const q of QS) {
    const r = api.chatbotAnswerDetailed(q);
    t(`xóa/hủy tiếp nhận admin=${admin}: ${q}`,
      r.intent?.id === 'xoa-huy-tiep-nhan-cho-kham' && r.status === 'answered'
      && NEED.every((re) => re.test(r.text)),
      r.intent?.id + ' ' + (r.text || '').slice(0, 200));
  }
  // Không giành nghiệp vụ khác.
  const keep = [
    ['xóa bệnh nhân điều trị', 'xoa-dieu-tri'],
    ['hủy ký số', 'huy-ky-so'],
    ['đổi phòng khám khi chưa khám', 'doi-phong-cong'],
    ['bn đang khám muốn chuyển sang phòng khác', 'h005-chuyen-phong-kham-chinh-them'],
    ['thu viện phí bệnh nhân', null],
    ['tiếp nhận bệnh nhân mới', null],
  ];
  for (const [q, id] of keep) {
    const r = api.chatbotAnswerDetailed(q);
    t(`không giành admin=${admin}: ${q}`,
      id ? r.intent?.id === id : r.intent?.id !== 'xoa-huy-tiep-nhan-cho-kham',
      `${r.intent?.id} != ${id}`);
  }
}
// Hỏi trực tiếp tên tham số cấu hình hệ thống: Admin ra kịch bản,
// người thường vẫn bị khóa Cấu hình hệ thống như quy định His 4.0.
{
  const a = load({ admin: true }).api.chatbotAnswerDetailed('xoaChoKham là gì');
  t('Admin hỏi xoaChoKham ra kịch bản', a.intent?.id === 'xoa-huy-tiep-nhan-cho-kham'
    && NEED.every((re) => re.test(a.text)), a.intent?.id);
  const u = load({ admin: false }).api.chatbotAnswerDetailed('xoaChoKham là gì');
  t('người thường hỏi trực tiếp xoaChoKham vẫn khóa cấu hình hệ thống',
    u.status === 'blocked', u.status + ' ' + (u.text || '').slice(0, 120));
}
// Đồng bộ 3 bản + phiên bản.
for (const f of ['chatbot.js', 'chatbot-intents.js']) {
  const [a, b, c] = ['extension', 'edge', 'coccoc']
    .map((d) => fs.readFileSync(path.join(ROOT, d, f), 'utf8'));
  t(`${f} Chrome/Edge/Cốc Cốc giống hệt`, a === b && b === c);
}
for (const d of ['extension', 'edge', 'coccoc']) {
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, d, 'manifest.json'), 'utf8'));
  t(`${d} manifest 1.9.66-test`, m.version === '1.9.66' && m.version_name === '1.9.66-test', m.version);
}
const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
t('version.json 1.9.66 + zipUrl cố định Chrome + sha256 ZIP Chrome',
  v.version === '1.9.66'
  && v.zipUrl === 'https://github.com/Vinhdo5885/his-chatbot/releases/latest/download/His-4.0-Chatbot-Chrome.zip'
  && /^[0-9a-f]{64}$/.test(v.sha256), v.version + ' ' + v.zipUrl);
console.log(`test-xoa-huy-tiep-nhan-1.9.61: ${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
