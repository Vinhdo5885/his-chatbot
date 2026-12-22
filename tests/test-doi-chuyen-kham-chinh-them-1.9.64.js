// 1.9.64: phân biệt Đổi công/phòng (chưa khám), Chuyển phòng
// (đang khám), Khám thêm/Khám chính (chuyển loại khám). Dữ liệu giả.
const assert = require('assert');
const fs = require('fs');
const { load } = require('./harness.js');
let pass = 0;
const cases = [
  ['đổi phòng khám khi chưa khám', 'doi-phong-cong', /chưa khám/],
  ['đổi công khám khi chưa khám', 'doi-phong-cong', /chưa khám/],
  ['bn chưa khám chuyển phòng', 'doi-phong-cong', /Đổi công khám\/phòng khám dùng khi chưa khám/],
  ['chua kham doi phong', 'doi-phong-cong', /chưa khám/],
  ['đổi phòng khám cho bn chưa khám', 'doi-phong-cong', /chưa khám/],
  ['chuyển phòng khám khi đang khám', 'h005-chuyen-phong-kham-chinh-them', /đang khám/],
  ['bn đang khám muốn chuyển sang phòng khác', 'h005-chuyen-phong-kham-chinh-them', /khám tiếp/],
  ['bn đang khám đổi sang phòng khác', 'h005-chuyen-phong-kham-chinh-them', /Chuyển phòng khám/],
  ['đổi công khám khi đang khám', 'h005-chuyen-phong-kham-chinh-them', /đang khám/],
  ['chuyển bệnh nhân đang khám sang phòng khác', 'h005-chuyen-phong-kham-chinh-them', /Chuyển phòng khám/],
  ['khám thêm', 'h005-kham-chinh-them', /Khác → Khám thêm\/Khám chính/],
  ['khám chính', 'h005-kham-chinh-them', /Loại khám là Khám chính hoặc Khám thêm/],
  ['chuyển khám thêm', 'h005-kham-chinh-them', /Phòng khám mới/],
  ['chuyen kham chinh', 'h005-kham-chinh-them', /Lý do chuyển nếu có/],
  ['Khác khám thêm khám chính ở đâu', 'h005-kham-chinh-them', /Danh sách khám bệnh/],
  ['BN có phát sinh khám thêm phòng. Không thể xóa!', 'xoa-huy-tiep-nhan-cho-kham', /phát sinh khám thêm phòng/],
  ['Tôi đổi công khám cho bệnh nhân đã thanh toán được không?', 'bot22-doi-cong-kham-da-thanh-toan', /đã thanh toán/],
];
for (const admin of [false, true]) {
  const { api } = load({ admin });
  for (const [q, id, re] of cases) {
    const r = api.chatbotAnswerDetailed(q);
    assert.strictEqual(r.intent?.id, id, `${q} admin=${admin} -> ${r.intent?.id}`);
    assert(re.test(r.text), `${q} thiếu ${re}: ${r.text.slice(0, 240)}`);
    pass++;
  }
  const them = api.chatbotAnswerDetailed('khám thêm').text;
  for (const part of ['Ngoại trú', 'Khám bệnh', 'Danh sách khám bệnh', 'Chọn đúng bệnh nhân',
    'Khác → Khám thêm/Khám chính', 'Phòng khám mới', 'Khám chính hoặc Khám thêm',
    'Lý do chuyển nếu có', 'Xác nhận', 'sang phòng mới và đúng loại khám']) {
    assert(them.includes(part), `khám thêm thiếu: ${part}`);
    pass++;
  }
}
for (const f of ['chatbot.js', 'chatbot-intents.js']) {
  const a = fs.readFileSync(`extension/${f}`, 'utf8');
  assert.strictEqual(a, fs.readFileSync(`edge/${f}`, 'utf8'), `${f} Edge lệch`);
  assert.strictEqual(a, fs.readFileSync(`coccoc/${f}`, 'utf8'), `${f} Cốc Cốc lệch`);
  pass += 2;
}
for (const d of ['extension', 'edge', 'coccoc']) {
  const m = JSON.parse(fs.readFileSync(`${d}/manifest.json`, 'utf8'));
  assert.strictEqual(m.version_name, '1.9.66-test', `${d} version`);
  pass++;
}
console.log(`test-doi-chuyen-kham-chinh-them-1.9.64: ${pass} PASS`);
