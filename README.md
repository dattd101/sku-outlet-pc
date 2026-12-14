# SKU OUTLET PC

Website danh mục linh kiện PC, Next.js 15 / React 19 / TypeScript / ExcelJS.

## Chạy local
Node.js 20 hoặc 22. Chạy `npm ci`, `npm run dev`, mở http://localhost:3000. Kiểm tra bằng `npm run typecheck` và `npm run build`.

## Database
Giữ nguyên bộ Excel đợt 08 trong `database/`. Mỗi thư mục quốc gia chứa workbook thương hiệu; mỗi sheet chứa một loại linh kiện. File tiến độ ở thư mục gốc không được đọc như sản phẩm. 131 workbook, 347 dòng có model và 220 dòng chưa có model tại thời điểm chuyển đổi. Các dòng chưa khảo sát được giữ lại, giá trống không được thay bằng 0. Không có ảnh sản phẩm hoặc SKU trong nguồn nên giao diện dùng biểu tượng linh kiện và model gốc. Thay Excel và tải lại trang để cập nhật. Giá và tồn kho chưa được xác minh độc lập.

## Kiểm thử
Đã kiểm tra cấu trúc và số dòng Excel bằng Python. Chưa chạy được build/typecheck vì cache npm thiếu dependency.
