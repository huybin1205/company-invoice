/**
 * CẤU HÌNH ỨNG DỤNG QUẢN LÝ THÔNG TIN XUẤT HÓA ĐƠN
 * ------------------------------------------------
 * Sau khi tạo Google Sheet và "Xuất bản lên web" (Publish to the web) dưới dạng CSV,
 * bạn dán 2 đường link bên dưới vào đây.
 */
window.APP_CONFIG = {
  // Tiêu đề hiển thị trên đầu trang
  appTitle: "Thông Tin Xuất Hóa Đơn",

  // 1. Link CSV xuất bản từ Google Sheets (BẮT BUỘC để đồng bộ mọi thiết bị)
  // Ví dụ: "https://docs.google.com/spreadsheets/d/e/2PACX-1v.../pub?gid=0&single=true&output=csv"
  // Để trống ("") nếu bạn muốn dùng thử dữ liệu mẫu có sẵn.
  googleSheetCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTFPRbOOr4agg7CR8EZZYms82XOHpbn5RoOJ61sKzQTnxg1WeFb_buF_V-9WOuwRDXSYxhjn7l0-B05/pub?output=csv",

  // 2. Link Google Sheet gốc để mở nhanh khi cần thêm/sửa công ty (TÙY CHỌN)
  // Ví dụ: "https://docs.google.com/spreadsheets/d/1AbC.../edit"
  googleSheetEditUrl: "https://docs.google.com/spreadsheets/d/1sJecg9C0nyZhOCSbgdGaqAds74ArY4MQv05t492_fgY/edit?gid=0#gid=0",
};
