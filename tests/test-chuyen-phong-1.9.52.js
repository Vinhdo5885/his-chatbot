// Hồi quy 1.9.52: chuyển phòng khám rõ không bị barcode/In ấn lấn.
// Dữ liệu giả, harness; không Chrome/HIS thật.
const assert = require('assert');
const { load } = require('./harness.js');
let pass = 0;
const questions = [
  'bn đang khám muốn chuyển sang phòng khác',
  'chuyển bệnh nhân đang khám sang phòng khác',
  'bn dang kham muon chuyen sang phong khac',
  'chuyen benh nhan dang kham sang phong khac',
];
for (const admin of [false, true]) {
  const { api } = load({ admin });
  // Ngữ cảnh trước đó là barcode/In ấn: câu chuyển phòng rõ vẫn thắng.
  const before = api.chatbotAnswerDetailed('cấp barcode phiếu xét nghiệm');
  assert.strictEqual(before.intent?.id, 'h013-xn-barcode', `barcode trước đó admin=${admin}`);
  pass++;
  for (const q of questions) {
    const r = api.chatbotAnswerDetailed(q);
    assert.strictEqual(r.intent?.id, 'h005-chuyen-phong-kham-chinh-them',
      `${q} admin=${admin} -> ${r.intent?.id}: ${r.text.slice(0, 160)}`);
    assert(r.text.includes('Chuyển phòng khám'), `${q} thiếu Chuyển phòng khám`);
    assert(!r.text.includes('cấp barcode'), `${q} còn barcode`);
    pass++;
  }
  // 1.9.65/1.9.66: chưa rõ Chờ/Đang khám thì hỏi lại 2 chip.
  for (const q of ['bn khám phòng này chuyển phòng kia', 'bn kham phong nay chuyen phong kia']) {
    const r = api.chatbotAnswerDetailed(q);
    assert(r.roomChangeClarify && r.branches.length === 2, `${q} phải hỏi trạng thái`);
    pass++;
  }
  // Barcode thật vẫn đúng, kể cả nhãn dán/dán ống có ranh giới từ.
  for (const q of ['in barcode phiếu xét nghiệm', 'nhãn dán ống máu', 'dán ống xét nghiệm']) {
    const r = api.chatbotAnswerDetailed(q);
    assert.strictEqual(r.intent?.id, 'h013-xn-barcode', `${q} -> ${r.intent?.id}`);
    pass++;
  }
  // Đổi phòng/PK trần ở Tiếp nhận giữ nguyên intent cũ.
  for (const q of ['đổi phòng khám khi chưa khám', 'đổi PK khi chưa khám']) {
    const r = api.chatbotAnswerDetailed(q);
    assert.strictEqual(r.intent?.id, 'doi-phong-cong', `${q} -> ${r.intent?.id}`);
    pass++;
  }
}
console.log(`test-chuyen-phong-1.9.52: ${pass} PASS`);
