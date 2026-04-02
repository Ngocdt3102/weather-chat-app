// Ghi chú: API_KEY được public cho mục đích demo Portfolio.
// Nếu bạn fork dự án này, vui lòng thay thế bằng API Key của riêng bạn từ OpenWeatherMap.
const API_KEY = "9a5537ec6c68fc41905151a06657bfea";

// Bắt sự kiện nhấn phím Enter ở ô input để tìm kiếm nhanh
document.getElementById("cityInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        getHourlyWeather();
    }
});

function getHourlyWeather(cityValue = null, dateValue = null) {
    const city = cityValue || document.getElementById("cityInput").value.trim();
    const dateInput = dateValue || document.getElementById("dateInput").value;

    const locationInfo = document.getElementById("locationInfo");
    const timeline = document.getElementById("timeline");

    if (!city || !dateInput) {
        alert("Vui lòng nhập đầy đủ tên tỉnh/thành và ngày.");
        return;
    }

    // Hiển thị trạng thái Loading
    locationInfo.innerHTML = "<em>Đang tìm kiếm dữ liệu địa danh...</em>";
    timeline.innerHTML = "";

    // 1. Dùng API Geocoding của Nominatim để lấy tọa độ
    fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}&limit=1`)
        .then(res => res.json())
        .then(locationData => {
            if (!locationData.length) {
                locationInfo.innerHTML = `<p style="color: red;">Không tìm thấy địa danh "${city}". Vui lòng thử nhập tên khác.</p>`;
                return;
            }

            const { lat, lon, display_name } = locationData[0];
            locationInfo.innerHTML = `<strong>Địa điểm:</strong> ${display_name}`;
            
            // 2. Gọi hàm lấy thời tiết
            fetchWeatherData(lat, lon, dateInput);
        })
        .catch(err => {
            console.error(err);
            locationInfo.innerHTML = `<p style="color: red;">Lỗi kết nối khi tra cứu địa danh.</p>`;
        });
}

// Tách hàm fetch API OpenWeatherMap riêng để tái sử dụng
function fetchWeatherData(lat, lon, dateInput) {
    const timeline = document.getElementById("timeline");
    timeline.innerHTML = "<p><em>Đang tải dự báo thời tiết...</em></p>";

    fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=vi`)
        .then(res => res.json())
        .then(data => {
            if (!data.list || data.cod !== "200") {
                timeline.innerHTML = `<p style="color: red;">Không tìm thấy dữ liệu thời tiết cho khu vực này.</p>`;
                return;
            }

            const selectedDate = new Date(dateInput);
            const dayStr = selectedDate.toISOString().split("T")[0];

            const filtered = data.list.filter(item => item.dt_txt.startsWith(dayStr));
            if (!filtered.length) {
                timeline.innerHTML = `<p>Không có dữ liệu thời tiết cho ngày ${dayStr}. (API miễn phí chỉ hỗ trợ dự báo 5 ngày tới).</p>`;
                return;
            }

            let html = "";
            filtered.forEach(item => {
                const hour = new Date(item.dt_txt).getHours();
                html += `
                    <div class="hour-box">
                        <div><strong>${hour}:00</strong></div>
                        <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png" alt="${item.weather[0].description}">
                        <div style="text-transform: capitalize;">${item.weather[0].description}</div>
                        <div style="font-size: 1.1em; font-weight: bold; color: #ff5722;">${Math.round(item.main.temp)}°C</div>
                        <div>Độ ẩm: ${item.main.humidity}%</div>
                        <div>Gió: ${item.wind.speed} m/s</div>
                    </div>
                `;
            });

            timeline.innerHTML = html;
        })
        .catch(err => {
            console.error(err);
            timeline.innerHTML = `<p style="color: red;">Lỗi khi lấy dữ liệu thời tiết. Vui lòng thử lại sau.</p>`;
        });
}

// Tính năng mới: Lấy vị trí hiện tại của thiết bị (Geolocation)
function getCurrentLocationWeather() {
    const locationInfo = document.getElementById("locationInfo");
    const dateInput = document.getElementById("dateInput").value;

    if (navigator.geolocation) {
        locationInfo.innerHTML = "<em>Đang định vị vị trí của bạn... (Vui lòng chọn 'Cho phép' trên trình duyệt)</em>";
        document.getElementById("timeline").innerHTML = "";

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                
                document.getElementById("cityInput").value = "Vị trí hiện tại của tôi";
                locationInfo.innerHTML = `<strong>Địa điểm:</strong> Tọa độ (${lat.toFixed(4)}, ${lon.toFixed(4)})`;
                
                fetchWeatherData(lat, lon, dateInput);
            },
            (error) => {
                locationInfo.innerHTML = `<p style="color: red;">Không thể lấy vị trí. Vui lòng cấp quyền truy cập vị trí cho trình duyệt.</p>`;
            }
        );
    } else {
        alert("Trình duyệt của bạn không hỗ trợ tính năng định vị.");
    }
}

// Hàm cập nhật đồng hồ hiển thị
function updateTimeGrid() {
    const now = new Date();
    const thuVN = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

    document.getElementById("thu").innerText = thuVN[now.getDay()];
    document.getElementById("ngay").innerText = now.getDate();
    document.getElementById("thang").innerText = now.getMonth() + 1;
    document.getElementById("nam").innerText = now.getFullYear();
    document.getElementById("gio").innerText = now.getHours().toString().padStart(2, '0');
    document.getElementById("phut").innerText = now.getMinutes().toString().padStart(2, '0');
    document.getElementById("giay").innerText = now.getSeconds().toString().padStart(2, '0');
}

// Khởi chạy khi DOM đã load xong
window.addEventListener("DOMContentLoaded", () => {
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("dateInput").value = today;
    document.getElementById("cityInput").value = "Nghi Lộc"; // Quê quán mặc định của Ngọc
    getHourlyWeather("Nghi Lộc", today);
    
    updateTimeGrid();
    setInterval(updateTimeGrid, 1000);
});