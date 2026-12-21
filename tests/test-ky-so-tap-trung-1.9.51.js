// Hồi quy 1.9.51: Ký số tập trung đơn thuốc chưa ký + lỗi không có lượt
// ký khả dụng + intent mỏng 1.9.50 đã bổ sung (dữ liệu giả, harness).
const assert = require('assert');
const { load } = require('./harness.js');
let pass = 0;
for (const admin of [true, false]) {
  const { api } = load({ admin });
  const has = (q, s) => { const r = api.chatbotAnswerDetailed(q); assert(r.text && r.text.includes(s), `${q} (admin=${admin}) -> ${r.text && r.text.slice(0, 160)}`); pass++; };
  const hasAll = (q, arr) => { const r = api.chatbotAnswerDetailed(q); for (const s of arr) assert(r.text && r.text.includes(s), `${q} thiếu "${s}" (admin=${admin}) -> ${r.text && r.text.slice(0, 200)}`); pass++; };
  // 4 câu yêu cầu + không dấu: đúng luồng màn hình thật
  for (const q of ['tìm bệnh nhân ký phiếu chưa ký', 'bn khám rồi ký đơn ở đâu', 'ký số tập trung',
    'tim benh nhan ky phieu chua ky', 'bn kham roi ky don o dau', 'ky so tap trung']) {
    hasAll(q, ['Bước 1. Bấm Ngoại trú', 'Danh sách khám bệnh', 'tên hoặc mã bệnh nhân',
      'biểu tượng Ký số tập trung ở cuối dòng', 'Giấy nghỉ hưởng BHXH', 'Bảng kê chi phí',
      'Giấy ra viện', 'Đơn thuốc', 'Phiếu chỉ định XN', 'Phiếu chỉ định công khám',
      'Phiếu khám bệnh', 'ngày tạo', 'người tạo', 'Đã hoàn tất ký số', 'In phiếu',
      'lịch sử ký', 'cấp ký', 'ĐĂNG NHẬP SMARTCA', 'Đăng nhập', 'ký từng phiếu']);
  }
  for (const q of ['không có lượt ký khả dụng', 'khong co luot ky kha dung',
    'hiện tại bạn không có lượt ký khả dụng', 'cảnh báo kiểm tra vai trò ký chữ ký']) {
    hasAll(q, ['Hiện tại bạn không có lượt ký khả dụng', 'cấp ký của phiếu',
      'Quản lý nhân viên', 'tab Người dùng', 'Hồ sơ cá nhân', 'tab Chức danh ký số',
      'Cập nhật', 'Lưu cấu hình', 'đăng nhập lại', 'vai trò có thể ký', '65000']);
  }
  // Không giành intent cũ
  has('ký số toa thuốc', 'Lưu và ký số');
  has('cấu hình ký số eseal vào tk bác sĩ', 'eSeal');
  has('ký số danh mục TT12', 'danh mục TT12');
  has('import danh mục TT12', 'Import danh mục');
  has('ký số bảng kê 697', 'bảng kê');
  has('ky so bang ke benh nhan van tay', 'bảng kê');
  has('hủy tất cả chữ ký bảng kê', 'bảng kê');
  has('ký vân tay hàng loạt', 'Ký số hàng loạt');
  has('form ký số tập trung vân tay bệnh nhân', 'vân tay');
  has('đẩy cổng KSK 2062', 'Đẩy cổng');
  has('ký số báo cáo TT12', '01/BH');
  has('lỗi ký số SmartCA 65000', 'hết lượt');
  has('smartca het luot ky', '65000');
  has('phát hành hóa đơn điện tử', 'Gửi và phát hành HĐĐT');
  has('thay thế hóa đơn điện tử', 'Hủy điều chỉnh thay thế');
  has('smart emr duyệt nhận', 'Ký nhận');
  has('ky so xml bao cao tt12', 'Tổng hợp số liệu');
  has('ký số phiếu scan', 'vai trò');
  has('tạo phiếu scan', 'SAO Y BẢN CHÍNH');
  has('cấu hình ký số SmartCA cơ bản', 'Ký Smart CA - 769');
  if (admin) {
    has('cấu hình chức danh ký số', 'tab Chức danh ký số');
    has('phân quyền chức vụ tài khoản được phép ký số', 'không có lượt ký khả dụng');
  }
}
console.log(`test-ky-so-tap-trung-1.9.51: ${pass} PASS`);
