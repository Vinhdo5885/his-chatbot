// 1.9.58: câu quá chung chung chỉ hỏi lại + chip cụ thể; chip bấm gửi
// đúng nhãn và ra Bước; lỗi thật/câu cụ thể giữ đường cũ; scrub ghi chú
// nội bộ/tệp nguồn/trạng thái phát triển. Chỉ dữ liệu giả/stub.
'use strict';
const fs = require('fs'), path = require('path');
const { load, MANIFEST } = require('./harness.js');
const ROOT = path.resolve(__dirname, '..');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) { pass++; console.log('PASS', name); }
  else { fail++; console.log('FAIL', name, extra === undefined ? '' : JSON.stringify(extra)?.slice(0, 300)); } };
const TEXT = 'Anh/chị muốn mình hướng dẫn thao tác gì? Bấm một gợi ý bên dưới hoặc gõ tên thao tác cần làm.';
const GENERAL = ['Tiếp nhận bệnh nhân', 'Khám bệnh', 'Kê thuốc', 'Chỉ định CLS', 'Thu viện phí', 'Duyệt bảo hiểm'];
const DMDV = ['Thêm dịch vụ mới', 'Sửa giá dịch vụ', 'Gán phòng thực hiện', 'Tích DM gửi BH'];
const HIS_TAB = { id: 7, active: true, url: 'https://gia-lap.vnpthis.vn/new/his/trang-chu/' };
const branchBtns = (el) => el.all().filter(e => String(e.className) === 'kind-switch branch-choice');
const allText = (el) => [el.innerHTML, ...el.all().map(e => e.textContent || '')].join(' ');

(async () => {
  const a = load().api;
  // Câu chung có dấu/không dấu/gần nghĩa: đúng một câu hỏi + 6 chip chung.
  for (const q of ['hướng dẫn thao tác', 'huong dan thao tac', 'hướng dẫn', 'huong dan',
      'chỉ tôi thao tác', 'chi toi thao tac', 'làm sao thao tác', 'lam sao thao tac',
      'hd thao tac', 'chỉ giúp', 'thao tác thế nào', 'hướng dẫn giúp tôi', 'cách thao tác',
      'hướng dẫn thao tác nhé', 'xin hướng dẫn thao tác']) {
    const r = a.chatbotAnswerDetailed(q);
    t(`câu chung "${q}": hỏi lại + 6 chip, không BS1/ghi chú`,
      r.genericGuide === true && r.status === 'ambiguous' && r.kind === 'guide'
      && r.text === TEXT && r.branches.map(b => b.label).join('|') === GENERAL.join('|')
      && r.branches.every(b => b.question === b.label)
      && !/BS1|trạng thái phát triển|tệp nguồn|Đường dẫn menu/.test(r.text), r);
  }
  // Mỗi chip (chung + Danh mục dịch vụ) gửi đúng nhãn ra Bước 1, Bước 2.
  for (const label of [...GENERAL, ...DMDV]) {
    const r = a.chatbotAnswerDetailed(label);
    t(`chip "${label}": answered + Bước 1/Bước 2`,
      r.status === 'answered' && /Bước 1\./.test(r.text) && /Bước 2\./.test(r.text), r.text?.slice(0, 200));
  }
  t('chip Sửa giá/Gán phòng/Tích DM: đáp án nêu Sửa giá mới + Phòng thực hiện + DM gửi BH',
    ['Sửa giá dịch vụ', 'Gán phòng thực hiện', 'Tích DM gửi BH'].every(q => {
      const x = a.chatbotAnswerDetailed(q).text;
      return /Sửa giá mới/.test(x) && /Phòng thực hiện/.test(x) && /DM gửi BH/.test(x)
        && !/Kiểm chứng thật|màn thật|CDHA332|TT0741/.test(x);
    }));
  // Câu cụ thể/lỗi thật không bị nuốt thành câu chung.
  for (const q of ['hướng dẫn tiếp nhận bệnh nhân', 'làm sao kê thuốc', 'hướng dẫn thu viện phí']) {
    const r = a.chatbotAnswerDetailed(q);
    t(`câu cụ thể "${q}": không generic, có Bước`,
      !r.genericGuide && r.status === 'answered' && /Bước 1\./.test(r.text), r.text?.slice(0, 160));
  }
  const err = a.chatbotAnswerDetailed('lỗi không lưu được phiếu xyzabc');
  t('lỗi cụ thể chưa có hướng dẫn: miss error, không generic',
    !err.genericGuide && err.status === 'miss' && err.kind === 'error', err);
  const specificMiss = a.chatbotAnswerDetailed('hướng dẫn thao tác xyzabc chưa từng có');
  t('câu cụ thể chưa có hướng dẫn: không generic',
    !specificMiss.genericGuide, specificMiss.text?.slice(0, 160));
  // Scrub ghi chú nội bộ/tệp nguồn/trạng thái phát triển (text + HTML kho).
  t('scrub BS1/trạng thái phát triển/tệp nguồn/bản hợp nhất/component',
    a.scrubAnswerText('Đường dẫn menu và thao tác — theo danh sách chức năng\n'
      + 'Trạng thái phát triển và mức đáp ứng dưới đây giữ theo tệp nguồn BS1 Chỉ hiển thị đường dẫn tại bản ghi có cung cấp đường dẫn.\n'
      + 'Bản hợp nhất 19/07/2026 · Nguồn và phạm vi\n'
      + 'Gộp mô hình màn hình với vòng đời component để một label có thể lần theo control.') === '');
  const html = a.formatKbAnswer({ title: 'Đường dẫn menu và thao tác — theo danh sách chức năng',
    answer: 'Trạng thái phát triển giữ theo tệp nguồn BS1.\nBước 1. Bấm Danh mục.\nBước 2. Bấm Lưu.' });
  t('formatKbAnswer HTML không lọt BS1/trạng thái phát triển, giữ Bước',
    !/BS1|trạng thái phát triển|tệp nguồn|theo danh sách chức năng/.test(html)
    && /Bước 1/.test(html), html);

  // DOM giả: màn chưa chắc -> chip chung, bỏ chip lỗi/ghi chú dài; bấm
  // chip Kê thuốc gửi đúng câu và ra Bước.
  let x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
  await x.api.askChatbot('hướng dẫn thao tác'); x.api.finishAllChatTypewriters();
  let bubble = x.log().children.at(-1);
  t('DOM câu chung: đúng câu hỏi + 6 chip, không Không phải/Nhờ admin/Đọc lỗi/ghi chú',
    bubble.innerHTML.includes(TEXT)
    && branchBtns(bubble).map(b => b.textContent).join('|') === GENERAL.join('|')
    && !/Không phải|Nhờ admin|Đọc lỗi màn hình|Bấm vào nếu màn hình|BS1/.test(allText(bubble)),
    allText(bubble).slice(0, 300));
  branchBtns(bubble).find(b => b.textContent === 'Kê thuốc').click();
  await new Promise(s => setTimeout(s, 1700)); x.api.finishAllChatTypewriters();
  t('bấm chip Kê thuốc: gửi đúng "Kê thuốc" + đáp án Bước',
    x.log().children.some(c => /Kê thuốc/.test(c.innerHTML) && String(c.className).includes('user'))
    && /Bước 1\./.test(x.log().children.at(-1).innerHTML),
    x.log().children.at(-1).innerHTML.slice(0, 240));

  // DOM giả: màn Danh mục dịch vụ nhận diện chắc -> 4 chip đúng màn.
  x = load({ tabs: [{ ...HIS_TAB, url: 'https://gia-lap.vnpthis.vn/new/his/danhmuc/dm-chung/dich-vu' }],
    screenRoute: '/new/his/danhmuc/dm-chung/dich-vu' });
  x.ctx.document.getElementById('chat-log');
  await x.api.askChatbot('huong dan thao tac'); x.api.finishAllChatTypewriters();
  bubble = x.log().children.at(-1);
  t('DOM Danh mục dịch vụ: 4 chip đúng màn, không chip lỗi/ghi chú',
    branchBtns(bubble).map(b => b.textContent).join('|') === DMDV.join('|')
    && !/Không phải|Nhờ admin|Đọc lỗi màn hình|Bấm vào nếu màn hình/.test(allText(bubble)),
    allText(bubble).slice(0, 300));
  branchBtns(bubble).find(b => b.textContent === 'Sửa giá dịch vụ').click();
  await new Promise(s => setTimeout(s, 1700)); x.api.finishAllChatTypewriters();
  t('bấm chip Sửa giá dịch vụ: gửi đúng câu + Bước + Sửa giá mới',
    x.log().children.some(c => /Sửa giá dịch vụ/.test(c.innerHTML) && String(c.className).includes('user'))
    && /Bước 1\./.test(x.log().children.at(-1).innerHTML)
    && /Sửa giá mới/.test(x.log().children.at(-1).innerHTML),
    x.log().children.at(-1).innerHTML.slice(0, 240));

  // Lỗi thật chưa có hướng dẫn vẫn chip Nhờ admin/Không phải đúng như cũ.
  x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
  await x.api.askChatbot('lỗi không lưu được phiếu xyzabc'); x.api.finishAllChatTypewriters();
  bubble = x.log().children.at(-1);
  t('DOM lỗi thật miss: vẫn chip Không phải + Nhờ admin hỗ trợ',
    /Không phải, tôi cần cách thao tác/.test(allText(bubble))
    && /Nhờ admin hỗ trợ/.test(allText(bubble)), allText(bubble).slice(0, 300));

  // Đồng bộ 3 bản + version.
  const chatbots = ['extension', 'edge', 'coccoc'].map(d =>
    fs.readFileSync(path.join(ROOT, d, 'chatbot.js'), 'utf8'));
  t('chatbot.js Chrome/Edge/Cốc Cốc giống hệt', chatbots[0] === chatbots[1] && chatbots[0] === chatbots[2]);
  for (const d of ['extension', 'edge', 'coccoc']) {
    const m = JSON.parse(fs.readFileSync(path.join(ROOT, d, 'manifest.json'), 'utf8'));
    t(d + ' manifest 1.9.58-test', m.version === '1.9.58' && m.version_name === '1.9.58-test', m.version);
  }
  t('manifest harness 1.9.58-test', MANIFEST.version === '1.9.58' && MANIFEST.version_name === '1.9.58-test');
  const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
  t('version.json 1.9.58', v.version === '1.9.58', v.version);

  console.log(`test-cau-chung-chung-1.9.58: ${pass} PASS, ${fail} FAIL`);
  process.exit(fail ? 1 : 0);
})();
