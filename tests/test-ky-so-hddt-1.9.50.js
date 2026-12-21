// Hồi quy 1.9.50: 8 tài liệu ký số + hóa đơn điện tử NĐ70 (dữ liệu giả, harness).
const assert = require('assert');
const { load } = require('./harness.js');
let pass = 0;
for (const admin of [true, false]) {
  const { api } = load({ admin });
  const has = (q, s) => { const r = api.chatbotAnswerDetailed(q); assert(r.text && r.text.includes(s), `${q} (admin=${admin}) -> ${r.text && r.text.slice(0, 120)}`); pass++; };
  // Ký số mới
  has('lỗi ký số SmartCA 65000', 'hết lượt');
  has('smartca het luot ky', '65000');
  has('lấy TOTP SmartCA v2 ở đâu', 'TOTP');
  has('usb token không ký được', 'USB token');
  has('ảnh chữ ký không phải png', '2 MB');
  has('cấu hình liên thông KSK toàn dân 2062', 'LIEN_THONG_KSK');
  has('day cong ksk 2062', 'Đẩy cổng');
  has('smart emr bàn giao hồ sơ bệnh án', 'màu đỏ');
  has('duyet con dau hsba', 'Duyệt đóng dấu');
  has('ký số báo cáo TT12', '01/BH');
  has('ky so xml bao cao tt12', 'Tổng hợp số liệu');
  has('tạo phiếu scan', 'SAO Y BẢN CHÍNH');
  has('ky so phieu scan benh nhan van tay', 'vai trò Bệnh nhân');
  has('huy tat ca chu ky phieu scan', 'phiếu scan');
  has('ký số xml check in', 'Ký checkin');
  has('ky xml 130', 'Ký XML tổng');
  has('ký vân tay hàng loạt', 'Ký số hàng loạt');
  has('ky duyet nhanh', 'Ký duyệt nhanh');
  // Hóa đơn điện tử mới
  has('phát hành hóa đơn điện tử', 'Gửi và phát hành HĐĐT');
  has('phat hanh hddt', 'tích xanh');
  has('phát hành hóa đơn tự động', 'dayHDDTAuto');
  has('gui hoa don theo lo', 'chặn cả lô');
  has('xem hóa đơn điện tử', 'Xem HĐĐT');
  has('chuyen doi hddt nguon goc', 'một lần');
  has('điều chỉnh hóa đơn điện tử', 'Hủy điều chỉnh thay thế');
  has('thay the hddt sai mst', 'Thay thế');
  has('hủy hóa đơn điện tử', 'không được hủy');
  has('điều chỉnh giảm toàn bộ hóa đơn', 'giảm toàn bộ');
  has('hóa đơn gộp', 'Nội dung thu');
  has('hàng đợi phát hành hóa đơn', 'Tra cứu');
  has('nhập thông tin thuế người mua', 'mã đơn vị quan hệ ngân sách');
  has('cấu hình hóa đơn điện tử', 'checkND80');
  has('lỗi phát hành hóa đơn điện tử', 'điều chỉnh');
  has('không thấy hủy điều chỉnh thay thế', 'checkGuiHDThuLai');
  // Hồi quy không giành intent cũ
  has('ký số danh mục TT12', 'danh mục TT12');
  has('import danh mục TT12', 'Import danh mục');
  has('báo cáo 01/BH', 'Xem báo cáo');
  has('ký số bảng kê 697', 'bảng kê');
  has('ky so bang ke benh nhan van tay', 'bảng kê');
  has('hủy tất cả chữ ký bảng kê', 'bảng kê');
  has('cài driver máy quét vân tay ZKTeco', 'ZKTeco');
  has('cấu hình tự động gửi check in khi bắt đầu khám', 'ủy quyền');
  has('ký số toa thuốc', 'toa');
  has('cấu hình ký số eseal vào tk bác sĩ', 'eSeal');
  has('cấu hình mẫu phiếu thu hóa đơn', 'phiếu thu');
  has('thu viện phí', 'viện phí');
}
console.log(`test-ky-so-hddt-1.9.50: ${pass} PASS`);
