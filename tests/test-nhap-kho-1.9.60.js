// Hồi quy 1.9.60: ảnh thật đang ở form Nhập kho, hỏi "hướng dẫn nhập
// kho" bị form-guide giành, liệt kê placeholder Tìm chức năng/dd/MM/yyyy/
// Nhập/0 + Nút trên form + ghi chú chatbot chỉ đọc nhãn. Nay câu nhập
// kho trần/vào kho (có/không dấu) ra kịch bản Bước chi tiết kể cả đang ở
// màn Nhập kho; form-guide chỉ khi hỏi rõ điền trường/form nào và chỉ
// liệt kê nhãn trường thật. Dữ liệu giả/DOM stub, không Chrome/HIS thật.
'use strict';
const fs = require('fs');
const path = require('path');
const { load, MANIFEST } = require('./harness.js');
const ROOT = path.resolve(__dirname, '..');
let pass = 0, fail = 0;
const t = (name, ok, extra) => {
  if (ok) { pass++; console.log('PASS', name); }
  else { fail++; console.log('FAIL', name, extra === undefined ? '' : JSON.stringify(extra)?.slice(0, 400)); }
};
const INTERNAL = /ghi chú nội bộ|tệp nguồn|trạng thái phát triển|kiểm chứng thật|bản đồ|khảo sát|HDSD|tài liệu/i;
const NEED = [/Bước 1\./, /Bước 2\./, /Kho lập đúng kho chẵn BHYT/, /Ngày lập/,
  /Nhà cung cấp/, /Số chứng từ/, /Ngày chứng từ/, /nguồn nhập/, /Trong thầu/,
  /Thông tin thuốc/, /Mã thuốc/, /đúng ID/, /Tên thuốc/, /ĐVT/, /Số lô/,
  /Hạn dùng/, /Số lượng theo đúng quy cách/, /Đơn giá đúng cấp quy cách/,
  /VAT/, /Thêm thuốc/, /Danh sách thuốc/, /Lặp lại/, /Thành tiền/, /Tổng cộng/,
  /Lưu phiếu \(F4\)/, /Bấm Nhập kho để nhập thật/, /trạng thái phiếu/,
  /tồn kho tăng đúng/, /không nhập thẳng vào kho lẻ|Không nhập thẳng kho lẻ/,
  /chuyển kho lẻ/, /map thuốc/, /Nhóm BHXH/, /DM gửi BH/,
  /không để tới khi bác sĩ kê mới map lẻ/];

const NHAP_KHO = ['hướng dẫn nhập kho', 'nhập kho', 'nhập thuốc vào kho',
  'huong dan nhap kho', 'nhap kho', 'nhap thuoc vao kho', 'cách nhập kho',
  'nhập kho ntn', 'hướng dẫn nhập kho thuốc', 'nhập thuốc',
  'nhập kho theo quy cách', 'nhap kho theo quy cach', 'nhập hộp vỉ viên'];
for (const admin of [false, true]) {
  const { api } = load({ admin });
  for (const q of NHAP_KHO) {
    const r = api.chatbotAnswerDetailed(q);
    t(`nhập kho admin=${admin}: ${q}`, r.intent?.id === 'duoc-nhap-kho-quy-cach'
      && r.status === 'answered' && NEED.every((re) => re.test(r.text))
      && !/Hướng dẫn nhập liệu|Tìm chức năng|dd\/MM\/yyyy|Nút trên form|chỉ đọc nhãn/.test(r.text)
      && !INTERNAL.test(r.text), r.intent?.id + ' ' + (r.text || '').slice(0, 160));
  }
  // Không giành nghiệp vụ khác.
  const keep = [
    ['báo cáo xuất nhập tồn', 'faq-bao-cao-xuat-nhap-ton'],
    ['bc nhập xuất tồn', 'faq-bao-cao-xuat-nhap-ton'],
    ['chuyển kho nội bộ', 'duoc-chuyen-kho-noi-bo'],
    ['chuyển thuốc kho chẵn sang kho lẻ BHYT', 'chuyen-kho-chan-sang-kho-le-bhyt'],
    ['xuất trả nhà cung cấp', 'duoc-xuat-tra-nha-cung-cap'],
    ['xuất trả lô phiếu nhập kho', 'duoc-ncc-xuat-tra-lo'],
    ['nhập thuốc từ nhà cung cấp', 'duoc-nhap-nha-cung-cap'],
    ['tạo phiếu nhập kho', 'duoc-nhap-nha-cung-cap'],
    ['bổ sung phiếu nhập kho', 'duoc-ncc-bo-sung'],
    ['in phiếu nhập kho', 'duoc-ncc-thao-tac-phieu'],
  ];
  for (const [q, id] of keep) {
    const r = api.chatbotAnswerDetailed(q);
    t(`không giành admin=${admin}: ${q}`, r.intent?.id === id,
      `${r.intent?.id} != ${id}`);
  }
  for (const q of ['báo cáo nhập kho', 'nhập kho nhà thuốc',
      'hướng dẫn nhập kho nhà thuốc', 'xuất trả phiếu nhập kho', 'chuyển kho']) {
    const r = api.chatbotAnswerDetailed(q);
    t(`không rơi nhập kho trần admin=${admin}: ${q}`,
      r.intent?.id !== 'duoc-nhap-kho-quy-cach', r.intent?.id || r.title);
  }
}

// DOM stub: đang ở màn Nhập kho, form scan trả placeholder như ảnh thật.
const ROUTE = '/new/his/duoc/nhap-xuat-nha-cung-cap';
const HIS_TAB = { id: 7, active: true, url: `https://gia-lap.vnpthis.vn${ROUTE}` };
function stubFormScan(x) {
  const sent = [];
  x.ctx.chrome.tabs.sendMessage = async (id, m) => {
    sent.push(m.type);
    if (m.type === 'his-chatbot-ping') return { ok: true, version: MANIFEST.version_name };
    if (m.type === 'his-chatbot-analyze-screen') return { ok: true, data: { route: ROUTE, module: 'duoc' } };
    if (m.type === 'his-chatbot-scan-form') return { ok: true, data: {
      route: ROUTE, title: '',
      fields: [
        { label: 'Tìm chức năng...', required: false },
        { label: 'dd/MM/yyyy', required: false },
        { label: 'Nhập', required: false },
        { label: '0', required: false },
        { label: 'Kho lập', required: true },
        { label: 'Ngày lập', required: true },
        { label: 'Nhà cung cấp', required: true },
        { label: 'Số chứng từ', required: false },
        { label: 'Mã thuốc', required: false },
        { label: 'Số lô', required: false },
        { label: 'Hạn dùng', required: false },
        { label: 'Số lượng', required: false },
        { label: 'Đơn giá', required: false },
      ],
      buttons: ['Lưu phiếu', 'Nhập kho', 'Thêm thuốc'],
    } };
    return { ok: true, found: true };
  };
  return sent;
}
const bubbleText = (el) => [el.innerHTML || '', ...el.all().map((e) => e.textContent || '')].join(' ');

(async () => {
  for (const q of ['hướng dẫn nhập kho', 'huong dan nhap kho', 'nhập kho',
      'nhập thuốc vào kho']) {
    const x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
    const sent = stubFormScan(x);
    await x.api.askChatbot(q); x.api.finishAllChatTypewriters();
    const html = bubbleText(x.log().children.at(-1));
    t(`đang màn Nhập kho: ${q} ra Bước, không form-guide/placeholder/nút/ghi chú`,
      /Bước 1\./.test(html) && /Kho lập/.test(html) && /Thêm thuốc/.test(html)
      && /Lưu phiếu \(F4\)/.test(html) && /Nhập kho để nhập thật/.test(html)
      && !/Hướng dẫn nhập liệu|Tìm chức năng|dd\/MM\/yyyy|Nút trên form|chỉ đọc nhãn|<li>Nhập<\/li>|<li>0<\/li>/.test(html)
      && !sent.includes('his-chatbot-scan-form'),
      html.slice(0, 300) + ' sent=' + sent.join(','));
  }
  // Hỏi rõ điền trường/form nào: vẫn form-guide, chỉ nhãn trường thật.
  for (const q of ['form này điền trường nào', 'form này nhập gì',
      'hướng dẫn nhập liệu', 'điền form này thế nào', 'nhập liệu form này',
      'form nay dien truong nao']) {
    const x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
    const sent = stubFormScan(x);
    await x.api.askChatbot(q); x.api.finishAllChatTypewriters();
    const html = bubbleText(x.log().children.at(-1));
    t(`form-guide nhãn thật: ${q}`,
      /Hướng dẫn nhập liệu/.test(html) && /Kho lập/.test(html)
      && /Nhà cung cấp/.test(html) && /Mã thuốc/.test(html)
      && !/Tìm chức năng|dd\/MM\/yyyy|Nút trên form|chỉ đọc nhãn|<li>Nhập<\/li>|<li>0<\/li>/.test(html)
      && sent.includes('his-chatbot-scan-form'),
      html.slice(0, 300) + ' sent=' + sent.join(','));
  }
  // highlight.js không lấy placeholder làm nhãn, không thu nút.
  const hl = fs.readFileSync(path.join(ROOT, 'extension', 'highlight.js'), 'utf8');
  t('highlight fieldLabel không dùng placeholder, lọc nhãn rác, không thu nút',
    !hl.includes("getAttribute('placeholder')")
    && /junkLabel/.test(hl) && /const buttons = \[\];/.test(hl));
  const cb = fs.readFileSync(path.join(ROOT, 'extension', 'chatbot.js'), 'utf8');
  t('chatbot form-guide bỏ huong dan nhap trần, bỏ Nút trên form/ghi chú chỉ đọc nhãn',
    !cb.includes('huong dan nhap|') && !cb.includes('Nút trên form')
    && !cb.includes('Chatbot chỉ đọc nhãn'));

  // Đồng bộ 3 bản + phiên bản.
  for (const f of ['chatbot.js', 'chatbot-intents.js', 'highlight.js']) {
    const [a, b, c] = ['extension', 'edge', 'coccoc']
      .map((d) => fs.readFileSync(path.join(ROOT, d, f), 'utf8'));
    t(`${f} Chrome/Edge/Cốc Cốc giống hệt`, a === b && b === c);
  }
  for (const d of ['extension', 'edge', 'coccoc']) {
    const m = JSON.parse(fs.readFileSync(path.join(ROOT, d, 'manifest.json'), 'utf8'));
    t(`${d} manifest 1.9.60-test`, m.version === '1.9.60' && m.version_name === '1.9.60-test', m.version);
  }
  const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
  t('version.json 1.9.60 + zipUrl cố định Chrome + sha256 asset Chrome',
    v.version === '1.9.60'
    && v.zipUrl === 'https://github.com/Vinhdo5885/his-chatbot/releases/latest/download/His-4.0-Chatbot-Chrome.zip'
    && /^[0-9a-f]{64}$/.test(v.sha256 || ''), v.version + ' ' + v.zipUrl);

  console.log(`test-nhap-kho-1.9.60: ${pass} PASS, ${fail} FAIL`);
  process.exit(fail ? 1 : 0);
})();
