# 🌤️ Weather Forecast App (Dự báo thời tiết)

Một ứng dụng web nhỏ gọn giúp tra cứu dự báo thời tiết theo giờ, được xây dựng bằng HTML, CSS và JavaScript thuần (Vanilla JS). Dự án này là một phần trong portfolio cá nhân của Đặng Thọ Ngọc.

## ✨ Tính năng nổi bật

- 🔍 **Tìm kiếm thông minh:** Hỗ trợ tìm kiếm các địa danh tại Việt Nam (kể cả cấp Huyện/Xã) nhờ tích hợp API Geocoding của OpenStreetMap (Nominatim).
- 📍 **Định vị GPS:** Nút "Vị trí của tôi" cho phép lấy tọa độ hiện tại của thiết bị và trả về kết quả thời tiết ngay lập tức.
- 🕒 **Dự báo theo giờ:** Hiển thị dạng thẻ timeline ngang trực quan, bao gồm nhiệt độ, độ ẩm, tốc độ gió và icon thời tiết (dữ liệu từ OpenWeatherMap API).
- 📱 **Responsive Design:** Giao diện tối ưu hiển thị tốt trên cả máy tính và điện thoại.
- ⚡ **Tối ưu UX:** Tích hợp trạng thái Loading và hỗ trợ tìm kiếm nhanh bằng phím `Enter`.

## 🛠️ Công nghệ sử dụng

- **Frontend:** HTML5, CSS3, Vanilla JavaScript.
- **APIs:** - [Nominatim OpenStreetMap](https://nominatim.org/) (Chuyển đổi tên địa danh thành Tọa độ).
  - [OpenWeatherMap API](https://openweathermap.org/) (Lấy dữ liệu thời tiết).

## 🚀 Hướng dẫn chạy dự án

Dự án không sử dụng thư viện hay framework bên thứ ba, bạn có thể chạy trực tiếp trên trình duyệt:

1. Clone repository này về máy: `git clone https://github.com/Ngocdt3102/weather_chat.git`
2. Mở file `index.html` bằng bất kỳ trình duyệt web nào.

_Lưu ý: Mã nguồn hiện đang sử dụng API Key dạng public cho mục đích demo Portfolio. Nếu bạn muốn phát triển thêm, vui lòng đăng ký và thay thế API Key của bạn tại dòng đầu tiên trong file `script.js`._

---

_Developed by [Đặng Thọ Ngọc](https://github.com/Ngocdt3102)_
