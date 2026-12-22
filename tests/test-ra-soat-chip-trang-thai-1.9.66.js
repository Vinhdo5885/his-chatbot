// 1.9.66 rà độc lập: câu tự nhiên/viết tắt/sai nhẹ đổi-chuyển phòng
// và xóa BN tiếp nhận chưa rõ trạng thái phải hỏi lại đúng 2 chip;
// đổi ý sau khi chọn chip; luồng riêng không bị giành. DOM giả.
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { load, MANIFEST } = require('./harness.js');
const ROOT = path.resolve(__dirname, '..');
let pass = 0;
const ok = (c, m) => { assert(c, m); pass++; };
const TEXT = 'Bệnh nhân đang Chờ khám hay Đang khám?';
const CHIPS = ['BN Chờ khám', 'BN Đang khám'];
const HIS_TAB = { id: 7, active: true, url: 'https://gia-lap.vnpthis.vn/new/his/trang-chu/' };
const branchBtns = (el) => el.all().filter((e) => String(e.className) === 'kind-switch branch-choice');

(async () => {
  for (const admin of [false, true]) {
    for (const q of ['đổi phòng', 'chuyển phòng', 'doi phong', 'chuyen phong',
      'hướng dẫn đổi phòng khám với', 'cho tôi hỏi đổi phòng khám',
      'BN muốn đổi phòng', 'bn muon chuyen phong', 'đổi phòg khám',
      'chuyển phog khám', 'chuyển phòng khám ntn', 'đổi phòng khám sao vậy',
      'chuyển BN qua phòng khác', 'đổi công khám', 'chuyển công khám']) {
      const r = load({ admin }).api.chatbotAnswerDetailed(q);
      ok(r.roomChangeClarify && r.text === TEXT
        && r.branches.map((b) => b.label).join('|') === CHIPS.join('|'),
        `${q} admin=${admin} -> ${r.intent?.id || r.status}`);
    }
    for (const q of ['muốn xoá BN tiếp nhận', 'xóa BN tiếp nhận đi',
      'xoa bn tiep nhan di', 'hủy tiếp nhận cho BN này', 'xóa tiếp nhận BN này',
      'muốn xóa bệnh nhân đã tiếp nhận rồi', 'xóa BN đã tiếp nhận ntn',
      'huy tiep nhan ntn', 'hủy tiếp nhậ', 'bỏ tiếp nhận BN',
      'hủy đăng ký khám cho BN']) {
      const r = load({ admin }).api.chatbotAnswerDetailed(q);
      ok(r.deleteReceptionClarify && r.text === TEXT
        && r.branches.map((b) => b.label).join('|') === CHIPS.join('|'),
        `${q} admin=${admin} -> ${r.intent?.id || r.status}`);
    }
    // Đổi ý ở lượt ngay sau khi chọn.
    for (const [seq, id] of [
      [['đổi phòng khám', 'chờ khám', 'không, đang khám'], 'h005-chuyen-phong-kham-chinh-them'],
      [['đổi phòng khám', 'BN Đang khám', 'đổi ý, chờ khám'], 'doi-phong-cong'],
      [['hủy tiếp nhận', 'đang khám', 'không phải, chờ khám'], 'xoa-huy-tiep-nhan-cho-kham'],
      [['hủy tiếp nhận', 'chờ khám', 'nhầm, đang khám'], 'h005-tra-bn-khong-kham'],
    ]) {
      const x = load({ admin }).api;
      let r;
      for (const q of seq) r = x.chatbotAnswerDetailed(q);
      ok(r.intent?.id === id, `${seq.join(' > ')} admin=${admin} -> ${r.intent?.id}`);
    }
    // Hỏi nghiệp vụ khác đóng ngữ cảnh; xóa hội thoại đóng ngữ cảnh.
    let x = load({ admin }).api;
    x.chatbotAnswerDetailed('đổi phòng khám');
    x.chatbotAnswerDetailed('kê thuốc');
    ok(x.chatbotAnswerDetailed('BN Chờ khám').intent?.id !== 'doi-phong-cong',
      `hỏi khác đóng pending admin=${admin}`);
    x = load({ admin }).api;
    x.chatbotAnswerDetailed('hủy tiếp nhận');
    x.clearChatContext();
    ok(x.chatbotAnswerDetailed('chờ khám').intent?.id !== 'xoa-huy-tiep-nhan-cho-kham',
      `xóa hội thoại đóng pending admin=${admin}`);
    // Luồng riêng trả thẳng.
    for (const [q, id] of [
      ['BN Chờ khám đổi phòng khám', 'doi-phong-cong'],
      ['BN Đang khám chuyển phòng khám', 'h005-chuyen-phong-kham-chinh-them'],
      ['khám thêm', 'h005-kham-chinh-them'],
      ['chuyển khám chính', 'h005-kham-chinh-them'],
      ['BN có phát sinh khám thêm phòng. Không thể xóa!', 'xoa-huy-tiep-nhan-cho-kham'],
      ['đổi công khám đã thanh toán', 'bot22-doi-cong-kham-da-thanh-toan'],
      ['chuyển phòng điều trị nội trú', '195-nt-chuyen-phong-dieu-tri'],
      ['chuyển đối tượng viện phí sang BHYT', 'chuyen-doi-tuong-vien-phi-bhyt-mien-phi'],
      ['tiếp nhận xong BN ra về', 'xoa-huy-tiep-nhan-cho-kham'],
      ['xóa BN Đang khám tiếp nhận', 'h005-tra-bn-khong-kham'],
      ['xóa 3 phiếu trùng phòng khám', 'xoa-huy-tiep-nhan-cho-kham'],
    ]) {
      const r = load({ admin }).api.chatbotAnswerDetailed(q);
      ok(!r.roomChangeClarify && !r.deleteReceptionClarify && r.intent?.id === id,
        `${q} admin=${admin} -> ${r.intent?.id}`);
    }
    // Nội dung hai trạng thái xóa tiếp nhận.
    x = load({ admin }).api;
    x.chatbotAnswerDetailed('xóa BN tiếp nhận đi');
    let r = x.chatbotAnswerDetailed('BN Chờ khám');
    ok(/Khác → Xóa BN điều trị chỉ khi bệnh nhân đang Chờ khám mới xóa được/.test(r.text),
      `Chờ khám nội dung admin=${admin}`);
    x = load({ admin }).api;
    x.chatbotAnswerDetailed('xóa BN tiếp nhận đi');
    r = x.chatbotAnswerDetailed('BN Đang khám');
    ok(/BN Đang khám không dùng Khác → Xóa BN điều trị/.test(r.text)
      && /Khác → Trả BN không khám/.test(r.text)
      && /đã chỉ định CLS, kê thuốc, thu viện phí hay duyệt bảo hiểm/.test(r.text),
      `Đang khám nội dung admin=${admin}`);
  }

  // DOM giả: câu tự nhiên mới cũng đúng 2 chip và bấm được.
  for (const [ask, chip, re] of [
    ['BN muốn đổi phòng', 'BN Chờ khám', /Đổi công khám|chưa khám/],
    ['xóa BN tiếp nhận đi', 'BN Đang khám', /Trả BN không khám/],
  ]) {
    const x = load({ tabs: [HIS_TAB] });
    await x.api.askChatbot(ask);
    x.api.finishAllChatTypewriters();
    const bubble = x.log().children.at(-1);
    ok(bubble.innerHTML.includes(TEXT), `DOM câu hỏi ${ask}`);
    ok(branchBtns(bubble).length === 2
      && branchBtns(bubble).map((b) => b.textContent).join('|') === CHIPS.join('|'),
      `DOM đúng 2 chip ${ask}`);
    ok(x.state.fetchCalls === 0, `không AI/fetch ${ask}`);
    branchBtns(bubble).find((b) => b.textContent === chip).click();
    await new Promise((s) => setTimeout(s, 300));
    x.api.finishAllChatTypewriters();
    ok(re.test(x.log().children.at(-1).innerHTML), `bấm chip ${ask}/${chip}`);
  }

  const chatbots = ['extension', 'edge', 'coccoc'].map((d) =>
    fs.readFileSync(path.join(ROOT, d, 'chatbot.js'), 'utf8'));
  ok(chatbots[0] === chatbots[1] && chatbots[0] === chatbots[2], 'chatbot.js 3 bản giống hệt');
  for (const d of ['extension', 'edge', 'coccoc']) {
    const m = JSON.parse(fs.readFileSync(path.join(ROOT, d, 'manifest.json'), 'utf8'));
    ok(m.version === '1.9.66' && m.version_name === '1.9.66-test', `${d} manifest 1.9.66-test`);
  }
  ok(MANIFEST.version_name === '1.9.66-test', 'harness manifest 1.9.66-test');
  console.log(`test-ra-soat-chip-trang-thai-1.9.66: ${pass} PASS`);
})().catch((e) => { console.error(e); process.exit(1); });
