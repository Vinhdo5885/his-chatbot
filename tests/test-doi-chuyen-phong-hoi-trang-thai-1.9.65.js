// 1.9.65: hỏi chung đổi/chuyển phòng khám và xóa/hủy BN tiếp nhận chưa
// rõ trạng thái thì hỏi lại Chờ khám hay Đang khám, đúng 2 chip.
// Dữ liệu giả/DOM stub, không Chrome/HIS thật.
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { load, MANIFEST } = require('./harness.js');
const ROOT = path.resolve(__dirname, '..');
let pass = 0;
const ok = (cond, msg) => { assert(cond, msg); pass++; };
const TEXT = 'Bệnh nhân đang Chờ khám hay Đang khám?';
const CHIPS = ['BN Chờ khám', 'BN Đang khám'];
const HIS_TAB = { id: 7, active: true, url: 'https://gia-lap.vnpthis.vn/new/his/trang-chu/' };
const branchBtns = (el) => el.all().filter((e) => String(e.className) === 'kind-switch branch-choice');
const allText = (el) => [el.innerHTML, ...el.all().map((e) => e.textContent || '')].join(' ');

(async () => {
  const general = ['đổi phòng khám', 'chuyển phòng khám', 'đổi phòng cho BN',
    'chuyển BN sang phòng khác', 'hướng dẫn chuyển phòng', 'doi phong kham',
    'chuyen phong kham', 'doi phong cho bn', 'chuyen bn sang phong khac',
    'huong dan chuyen phong', 'đổi công khám', 'chuyển bệnh nhân sang phòng khác'];
  for (const admin of [false, true]) {
    const { api } = load({ admin });
    for (const q of general) {
      const r = api.chatbotAnswerDetailed(q);
      ok(r.roomChangeClarify === true && r.genericGuide === true
        && r.status === 'ambiguous' && r.kind === 'guide' && r.text === TEXT
        && r.branches.length === 2
        && r.branches.map((b) => b.label).join('|') === CHIPS.join('|')
        && !/Bước 1\./.test(r.text), `${q} admin=${admin}: ${JSON.stringify(r).slice(0, 240)}`);
    }
    // Trả lời lượt sau: gõ nhãn chip hoặc trạng thái ngắn.
    for (const [ans, id, re] of [
      ['BN Chờ khám', 'doi-phong-cong', /Đổi công khám\/phòng khám dùng khi chưa khám/],
      ['chờ khám', 'doi-phong-cong', /Bước 1\./],
      ['cho kham', 'doi-phong-cong', /Bước 1\./],
      ['BN Đang khám', 'h005-chuyen-phong-kham-chinh-them', /Chuyển phòng khám/],
      ['đang khám', 'h005-chuyen-phong-kham-chinh-them', /khám tiếp/],
      ['dang kham', 'h005-chuyen-phong-kham-chinh-them', /Bước 1\./],
    ]) {
      const x = load({ admin }).api;
      x.chatbotAnswerDetailed('đổi phòng khám');
      const r = x.chatbotAnswerDetailed(ans);
      ok(r.intent?.id === id && re.test(r.text) && /Bước 2\./.test(r.text),
        `${ans} admin=${admin} -> ${r.intent?.id}`);
    }
    // Câu rõ trạng thái/luồng riêng trả thẳng, không hỏi lại.
    for (const [q, id] of [
      ['BN Chờ khám đổi phòng khám', 'doi-phong-cong'],
      ['bn chưa khám chuyển phòng', 'doi-phong-cong'],
      ['BN Đang khám chuyển phòng khám', 'h005-chuyen-phong-kham-chinh-them'],
      ['bn đang khám muốn chuyển sang phòng khác', 'h005-chuyen-phong-kham-chinh-them'],
      ['khám thêm', 'h005-kham-chinh-them'],
      ['chuyển khám chính', 'h005-kham-chinh-them'],
      ['BN có phát sinh khám thêm phòng. Không thể xóa!', 'xoa-huy-tiep-nhan-cho-kham'],
      ['đổi công khám đã thanh toán', 'bot22-doi-cong-kham-da-thanh-toan'],
      ['chuyển phòng điều trị nội trú', '195-nt-chuyen-phong-dieu-tri'],
      ['chuyển đối tượng viện phí sang BHYT', 'chuyen-doi-tuong-vien-phi-bhyt-mien-phi'],
    ]) {
      const r = load({ admin }).api.chatbotAnswerDetailed(q);
      ok(!r.roomChangeClarify && r.intent?.id === id, `${q} admin=${admin} -> ${r.intent?.id}`);
    }
    // Hỏi nghiệp vụ khác xóa ngữ cảnh chờ; xóa hội thoại cũng xóa.
    let x = load({ admin }).api;
    x.chatbotAnswerDetailed('chuyển phòng khám');
    ok(x.chatbotAnswerDetailed('kê thuốc').intent?.id === 'h005-chi-dinh-thuoc-vat-tu', 'nghiệp vụ khác');
    ok(x.chatbotAnswerDetailed('chờ khám').intent?.id !== 'doi-phong-cong', 'ngữ cảnh chờ đã xóa khi hỏi khác');
    x = load({ admin }).api;
    x.chatbotAnswerDetailed('đổi phòng khám');
    x.clearChatContext();
    ok(x.chatbotAnswerDetailed('đang khám').intent?.id !== 'h005-chuyen-phong-kham-chinh-them',
      'xóa hội thoại xóa ngữ cảnh chờ');
  }

  // Xóa/hủy BN tiếp nhận chưa rõ trạng thái: cùng câu hỏi + đúng 2 chip.
  for (const admin of [false, true]) {
    const { api } = load({ admin });
    for (const q of ['muốn xóa BN tiếp nhận', 'xóa bệnh nhân đã tiếp nhận', 'hủy tiếp nhận',
        'muon xoa bn tiep nhan', 'xoa benh nhan da tiep nhan', 'huy tiep nhan']) {
      const r = api.chatbotAnswerDetailed(q);
      ok(r.deleteReceptionClarify === true && r.status === 'ambiguous' && r.text === TEXT
        && r.branches.length === 2
        && r.branches.map((b) => b.label).join('|') === CHIPS.join('|')
        && !/Bước 1\./.test(r.text), `${q} admin=${admin}`);
    }
    for (const [ans, id, re] of [
      ['BN Chờ khám', 'xoa-huy-tiep-nhan-cho-kham', /chỉ có 1 phòng khám/],
      ['chờ khám', 'xoa-huy-tiep-nhan-cho-kham', /khám thêm phòng/],
      ['BN Đang khám', 'h005-tra-bn-khong-kham', /Khác → Trả BN không khám/],
      ['đang khám', 'h005-tra-bn-khong-kham', /Danh sách khám bệnh/],
    ]) {
      const x = load({ admin }).api;
      x.chatbotAnswerDetailed('hủy tiếp nhận');
      const r = x.chatbotAnswerDetailed(ans);
      ok(r.intent?.id === id && re.test(r.text) && /Bước 1\./.test(r.text),
        `xóa tiếp nhận ${ans} admin=${admin} -> ${r.intent?.id}`);
      if (id === 'xoa-huy-tiep-nhan-cho-kham') {
        ok(/Khác → Xóa BN điều trị chỉ khi bệnh nhân đang Chờ khám mới xóa được/.test(r.text),
          `Chờ khám ghi rõ Xóa BN điều trị chỉ Chờ khám admin=${admin}`);
      }
      if (id === 'h005-tra-bn-khong-kham') {
        ok(/BN Đang khám không dùng Khác → Xóa BN điều trị/.test(r.text)
          && /dùng Khác → Trả BN không khám ở Danh sách khám bệnh nếu chưa Kết thúc khám/.test(r.text),
          `Đang khám không hướng dẫn Xóa BN điều trị admin=${admin}`);
        ok(/Ngoại trú/.test(r.text) && /Khám bệnh/.test(r.text)
          && /xác nhận trả bệnh nhân không khám/.test(r.text)
          && /kiểm tra trạng thái\/danh sách/.test(r.text)
          && /đã chỉ định CLS, kê thuốc, thu viện phí hay duyệt bảo hiểm/.test(r.text)
          && /không tự xóa/.test(r.text)
          && /không hiện khi bệnh nhân đã Kết thúc khám/.test(r.text),
          `Đang khám Trả BN không khám đủ bước admin=${admin}`);
      }
    }
    for (const [q, id] of [
      ['xóa BN Chờ khám tiếp nhận', 'xoa-huy-tiep-nhan-cho-kham'],
      ['xóa BN Đang khám tiếp nhận', 'h005-tra-bn-khong-kham'],
      ['trả BN không khám', 'h005-tra-bn-khong-kham'],
      ['tiếp nhận xong BN ra về', 'xoa-huy-tiep-nhan-cho-kham'],
      ['BN có phát sinh khám thêm phòng. Không thể xóa!', 'xoa-huy-tiep-nhan-cho-kham'],
    ]) {
      const r = load({ admin }).api.chatbotAnswerDetailed(q);
      ok(!r.deleteReceptionClarify && r.intent?.id === id, `${q} admin=${admin} -> ${r.intent?.id}`);
    }
  }

  // DOM giả: dưới câu hỏi đúng 2 ô chip, không chip lỗi/Nhờ admin/Đọc lỗi;
  // bấm từng chip ra đúng hướng dẫn Bước.
  for (const [ask, chip, re] of [
    ['đổi phòng khám', 'BN Chờ khám', /Đổi công khám|chưa khám/],
    ['đổi phòng khám', 'BN Đang khám', /Chuyển phòng khám|đang khám/],
    ['hủy tiếp nhận', 'BN Chờ khám', /Xóa bệnh nhân điều trị|Chờ khám/],
    ['hủy tiếp nhận', 'BN Đang khám', /Trả BN không khám/],
  ]) {
    const x = load({ tabs: [HIS_TAB] });
    x.ctx.document.getElementById('chat-log');
    await x.api.askChatbot(ask);
    x.api.finishAllChatTypewriters();
    const bubble = x.log().children.at(-1);
    ok(bubble.innerHTML.includes(TEXT), `DOM hiện câu hỏi trạng thái (${ask} / ${chip})`);
    ok(branchBtns(bubble).length === 2
      && branchBtns(bubble).map((b) => b.textContent).join('|') === CHIPS.join('|'),
      `DOM đúng 2 chip (${ask} / ${chip}): ${branchBtns(bubble).map((b) => b.textContent)}`);
    ok(!/Không phải|Nhờ admin|Đọc lỗi màn hình|Bấm vào nếu màn hình/.test(allText(bubble)),
      `DOM không chip lỗi/Nhờ admin/Đọc lỗi (${ask} / ${chip})`);
    ok(x.state.fetchCalls === 0, `không gọi AI/fetch (${ask} / ${chip})`);
    ok(!Object.keys(x.state.store).some((k) => /unanswered|pending|queue/i.test(k)),
      `không vào hàng chờ (${ask} / ${chip}): ${Object.keys(x.state.store)}`);
    branchBtns(bubble).find((b) => b.textContent === chip).click();
    await new Promise((s) => setTimeout(s, 300));
    x.api.finishAllChatTypewriters();
    const last = x.log().children.at(-1);
    ok(re.test(last.innerHTML) && /Bước 1\./.test(last.innerHTML) && /Bước 2\./.test(last.innerHTML),
      `bấm chip ${ask} / ${chip} ra Bước: ${last.innerHTML.slice(0, 240)}`);
  }

  // Đồng bộ 3 bản + version.
  const chatbots = ['extension', 'edge', 'coccoc'].map((d) =>
    fs.readFileSync(path.join(ROOT, d, 'chatbot.js'), 'utf8'));
  ok(chatbots[0] === chatbots[1] && chatbots[0] === chatbots[2], 'chatbot.js 3 bản giống hệt');
  for (const d of ['extension', 'edge', 'coccoc']) {
    const m = JSON.parse(fs.readFileSync(path.join(ROOT, d, 'manifest.json'), 'utf8'));
    ok(m.version === '1.9.66' && m.version_name === '1.9.66-test', `${d} manifest 1.9.66-test`);
  }
  ok(MANIFEST.version_name === '1.9.66-test', 'harness manifest 1.9.66-test');
  const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
  ok(v.version === '1.9.66' && /^[0-9a-f]{64}$/.test(v.sha256), 'version.json 1.9.66 sha256 ZIP Chrome');
  console.log(`test-doi-chuyen-phong-hoi-trang-thai-1.9.65: ${pass} PASS`);
})().catch((e) => { console.error(e); process.exit(1); });
