# Quản lý Thông Tin Xuất Hóa Đơn (GitHub Pages + Google Sheets)

Web tĩnh gọn nhẹ giúp bạn lưu thông tin xuất hóa đơn (VAT/HĐĐT) trên **Google Sheets** và xem/copy nhanh trên mọi thiết bị qua **GitHub Pages** (hỗ trợ lưu offline khi quán ăn mất mạng).

---

## 1. Tạo Google Sheet làm trang quản lý (Admin)

1. Tạo một file **Google Sheets** mới.
2. Ở **dòng đầu tiên (dòng 1)**, đặt tên các cột như sau:

| Tên công ty | Mã số thuế | Địa chỉ | Email nhận hóa đơn | Số điện thoại | Ghi chú | Mặc định |
|---|---|---|---|---|---|---|
| CÔNG TY TNHH ABC | 0312345678 | 123 Nguyễn Huệ, Q.1, TP.HCM | ketoan@abc.vn | 0901234567 | Xuất HĐ trong ngày | TRUE |

> **Mẹo:** Cột **Mặc định** điền `TRUE` (hoặc `1`) cho công ty hay dùng nhất để tự động ghim lên đầu trang.

---

## 2. Lấy link CSV từ Google Sheets

1. Trên Google Sheets, chọn menu **Tệp (File)** → **Chia sẻ (Share)** → **Xuất bản lên web (Publish to the web)**.
2. Ở mục đầu tiên chọn trang tính của bạn (ví dụ `Trang tính1` hoặc `Sheet1`).
3. Ở mục thứ hai đổi từ *Trang web* sang **Giá trị được phân tách bằng dấu phẩy (.csv)**.
4. Nhấn **Xuất bản (Publish)** → Copy đường link `.csv` vừa hiện ra.

---

## 3. Gắn link vào `config.js`

Mở file `config.js` và dán link vào:

```js
window.APP_CONFIG = {
  appTitle: "Thông Tin Xuất Hóa Đơn",
  googleSheetCsvUrl: "DÁN_LINK_CSV_VÀO_ĐÂY",
  googleSheetEditUrl: "DÁN_LINK_GOOGLE_SHEET_ĐỂ_MỞ_NHANH_KHI_CẦN_SỬA",
};
```

*(Nếu bạn để trống `googleSheetCsvUrl`, web sẽ hiển thị dữ liệu mẫu để bạn xem thử giao diện.)*

---

## 4. Đưa lên GitHub Pages (Miễn phí)

1. Tạo một repository **Public** mới trên GitHub (ví dụ `company-invoice`).
2. Upload toàn bộ các file trong thư mục này lên repo (hoặc dùng `git push`).
3. Vào **Settings** của repo → **Pages** → mục **Branch** chọn `main` (`/ (root)`) → nhấn **Save**.
4. Đợi ~1 phút, GitHub sẽ cấp cho bạn đường link dạng `https://<tên-github>.github.io/company-invoice/`.

---

## 5. Cài lên màn hình chính điện thoại (Dùng như App + Offline)

- **iPhone (Safari):** Mở link web → bấm nút **Chia sẻ (Share)** → **Thêm vào MH chính (Add to Home Screen)**.
- **Android (Chrome):** Mở link web → bấm menu **⋮** → **Cài đặt ứng dụng / Thêm vào màn hình chính**.

Mỗi khi bạn thêm/sửa công ty trên app **Google Sheets**, chỉ cần mở web bấm nút **Làm mới** (biểu tượng xoay tròn ở góc trên) là mọi thiết bị đều cập nhật ngay!
