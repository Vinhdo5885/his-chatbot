// 1.9.63: câu giới thiệu đúng sản phẩm His 4.0 Chatbot. Chỉ dữ liệu giả.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { load, MANIFEST } = require('./harness.js');
const ROOT = path.resolve(__dirname, '..');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) { pass++; console.log('PASS', name); }
  else { fail++; console.log('FAIL', name, extra === undefined ? '' : JSON.stringify(extra)?.slice(0, 300)); } };
const TEXT = 'Mình là His 4.0 Chatbot, được phát triển bởi VINHDH - VNPT HCM, hỗ trợ hướng dẫn thao tác và xử lý lỗi trên VNPT HIS 4.0. Anh/chị cần hướng dẫn thao tác nào, hay đang gặp lỗi gì?';
const a = load().api;
for (const q of ['bạn là ai', 'mày là ai', 'bot là ai', 'giới thiệu bản thân',
    'ban la ai', 'may la ai', 'bot la ai', 'gioi thieu ban than',
    'Bạn là ai?', 'mày là ai vậy'.replace(' vậy', ''), 'xin giới thiệu bản thân']) {
  const r = a.chatbotAnswerDetailed(q);
  t(`"${q}": giới thiệu His 4.0, không mày/tao/Admin`,
    r.status === 'answered' && r.smalltalk === true && r.identity === true && r.text === TEXT
    && !/\b(mày|tao|Admin|Authenticator|kỹ thuật)\b/i.test(r.text), r);
}
// Câu kèm nghiệp vụ thật không bị nuốt thành giới thiệu.
const CAP = 'Mình là His 4.0 Chatbot, được phát triển bởi VINHDH - VNPT HCM. Mình có thể hướng dẫn thao tác từng bước trên VNPT HIS 4.0, hỗ trợ xử lý lỗi, chỉ/highlight menu cần bấm, đọc lỗi màn hình khi anh/chị bấm chip “Đọc lỗi màn hình”, và nhờ admin hỗ trợ khi chưa có hướng dẫn.';
for (const q of ['mày làm được gì', 'bạn làm được gì', 'bot làm được gì', 'có chức năng gì',
    'may lam duoc gi', 'ban lam duoc gi', 'bot lam duoc gi', 'co chuc nang gi']) {
  const r = a.chatbotAnswerDetailed(q);
  t(`"${q}": khả năng đúng sản phẩm + VINHDH - VNPT HCM`,
    r.status === 'answered' && r.smalltalk === true && r.capability === true && r.text === CAP
    && !/\b(mày|tao|Authenticator)\b/i.test(r.text), r);
}
const real = a.chatbotAnswerDetailed('bạn là ai, hướng dẫn tiếp nhận bệnh nhân');
t('câu kèm nghiệp vụ: không identity', !real.identity, real.text?.slice(0, 160));
// Chào hỏi cũ giữ nguyên.
const hi = a.chatbotAnswerDetailed('xin chào');
t('xin chào giữ nguyên', hi.smalltalk === true && !hi.identity && /Xin chào anh\/chị/.test(hi.text), hi);
// Đồng bộ 3 bản + manifest/version.
const md5 = f => crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex');
const hashes = ['extension', 'edge', 'coccoc'].map(d => md5(path.join(ROOT, d, 'chatbot.js')));
t('chatbot.js khớp md5 Chrome/Edge/Cốc Cốc', new Set(hashes).size === 1, hashes);
for (const d of ['extension', 'edge', 'coccoc']) {
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, d, 'manifest.json'), 'utf8'));
  t(`manifest ${d} 1.9.65-test`, m.version === '1.9.65' && m.version_name === '1.9.65-test', m.version_name);
}
t('MANIFEST harness 1.9.65-test', MANIFEST.version_name === '1.9.65-test', MANIFEST.version_name);
const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
t('version.json 1.9.63, sha256 trống (chưa ZIP)', v.version === '1.9.65' && v.sha256 === '', v.version);
console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
