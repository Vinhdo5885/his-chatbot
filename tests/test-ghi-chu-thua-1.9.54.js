// 1.9.54: quét toàn bộ đáp án mẫu, không còn ghi chú nội bộ/nguồn.
const { load, MANIFEST } = require('./harness.js');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL', name, extra || ''); } };
const bad = /tài liệu|\bHDSD\b|bản đồ|khảo sát|chưa (được )?(xác minh|kiểm chứng)|mô tả này|báo Admin|mâu thuẫn|chưa thống nhất|nhãn thật|màn hình thật|máy thật|form thật|\baddon\b|\bchatbot\b|không bịa|suy diễn|\broute\b|selector|Knowledge Base|kho hiện|kho chưa|theo nguồn|trong nguồn|bài học test|test thật/i;
const api = load({ admin: true }).api;
const items = [];
const add = (src, id, text) => { if (text) items.push({ src, id, text: String(text) }); };
for (const [src, arr] of [['intent', api.STEP_INTENTS], ['admin', api.ADMIN_INTENTS],
  ['scenario', api.SCENARIOS_195], ['scenarioAdmin', api.SCENARIOS_195_ADMIN]])
  for (const x of arr || []) add(src, x.id,
    [x.title, x.task, ...(x.steps || []), x.note, x.text, x.answer].filter(Boolean).join('\n'));
for (const f of api.FAQ_BANK) add('faq', f.id, [f.title, f.a, f.b].filter(Boolean).join('\n'));
for (const m of [...api.MENU_MAP_ENTRIES, ...api.ADMIN_MENU_ENTRIES])
  add('menu', m.title, [m.title, m.answer, m.note].filter(Boolean).join('\n'));
const badItems = items.filter((x) => bad.test(api.scrubAnswerText(x.text)));
t(`quét ${items.length} mục intent/Admin/scenario/FAQ/menu: 0 cụm thừa sau lọc`,
  badItems.length === 0, badItems.slice(0, 5).map((x) => `${x.src}:${x.id}`));
const badKb = api.CHATBOT_DOCS.filter((d) => {
  const p = api.shortKbParts(d);
  return bad.test([api.scrubAnswerText(d.title), p.summary, ...p.steps].join('\n'));
});
t(`quét ${api.CHATBOT_DOCS.length} mục kho tài liệu phần hiển thị: 0 cụm thừa`,
  badKb.length === 0, badKb.slice(0, 5).map((d) => d.title));
const chuyenPhong = api.chatbotAnswerDetailed('bn đang khám muốn chuyển sang phòng khác');
t('chuyển phòng: Lưu ý ngắn, không tài liệu/nhãn thật/mô tả này/báo Admin',
  chuyenPhong.text.includes('Lưu ý: Không in viện phí ở phòng chuyển đi; phòng chuyển đến xử lý viện phí/bảng kê của lượt khám.')
  && !bad.test(chuyenPhong.text), chuyenPhong.text);
t('manifest 1.9.60-test', MANIFEST.version === '1.9.60' && MANIFEST.version_name === '1.9.60-test', MANIFEST);
console.log(`test-ghi-chu-thua-1.9.54: ${pass} PASS, ${fail} FAIL (${items.length + api.CHATBOT_DOCS.length} mục đã quét)`);
process.exit(fail ? 1 : 0);
