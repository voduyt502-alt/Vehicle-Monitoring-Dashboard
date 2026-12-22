// Lấy các phần tử HTML
const speedElement = document.getElementById("speed");
const temperatureElement = document.getElementById("temperature");
const voltageElement = document.getElementById("voltage");
const fuelElement = document.getElementById("fuel");

const statusElement = document.getElementById("vehicle-status");
const warningElement = document.getElementById("warning-message");

const startButton = document.getElementById("start-btn");
const stopButton = document.getElementById("stop-btn");

// Biến điều khiển mô phỏng
let simulation = null;

// Tạo dữ liệu xe ngẫu nhiên
function updateVehicleData() {
  const speed = Math.floor(Math.random() * 121);
  const temperature = Math.floor(Math.random() * 41) + 70;
  const voltage = (Math.random() * 2.5 + 11.5).toFixed(1);
  const fuel = Math.floor(Math.random() * 61) + 40;

  // Hiển thị dữ liệu
  speedElement.textContent = speed + " km/h";
  temperatureElement.textContent = temperature + " °C";
  voltageElement.textContent = voltage + " V";
  fuelElement.textContent = fuel + " %";
  // Cập nhật đồng hồ tốc độ
  const speedometerValue = document.getElementById("speedometer-value");
  const speedometer = document.querySelector(".speedometer");

  speedometerValue.textContent = speed;

  const speedAngle = (speed / 120) * 360;

  speedometer.style.background = `conic-gradient(
    #00d4ff 0deg,
    #00d4ff ${speedAngle}deg,
    #293449 ${speedAngle}deg,
    #293449 360deg
)`;

  // Kiểm tra cảnh báo
  let warnings = [];

  if (temperature > 100) {
    warnings.push("Engine temperature is too high!");
  }

  if (voltage < 12) {
    warnings.push("Battery voltage is low!");
  }

  if (speed > 100) {
    warnings.push("Vehicle speed is too high!");
  }

  if (fuel < 20) {
    warnings.push("Fuel level is low!");
  }

  warningElement.textContent =
    warnings.length > 0 ? warnings.join(" | ") : "No warnings.";
  updateCharts(speed, temperature);
  saveVehicleHistory(speed, temperature, voltage, fuel);

  // Đánh giá tình trạng động cơ
  const engineHealth = document.getElementById("engine-health");
  const batteryHealth = document.getElementById("battery-health");
  const fuelHealth = document.getElementById("fuel-health");

  engineHealth.textContent = temperature > 100 ? "High Temperature" : "Normal";

  batteryHealth.textContent = voltage < 12 ? "Low Voltage" : "Normal";

  fuelHealth.textContent = fuel < 20 ? "Low Fuel" : "Normal";

  // Đổi màu khi có cảnh báo
  engineHealth.classList.toggle("warning-status", temperature > 100);
  batteryHealth.classList.toggle("warning-status", voltage < 12);
  fuelHealth.classList.toggle("warning-status", fuel < 20);
}

// Bắt đầu mô phỏng
startButton.addEventListener("click", function () {
  if (simulation !== null) return;

  statusElement.textContent = "Vehicle simulation is running.";
  const connectionStatus = document.querySelector(".connection-status");
  connectionStatus.innerHTML =
    '<span class="connection-dot"></span><span>SIMULATION RUNNING</span>';
  connectionStatus.style.color = "#00e676";

  updateVehicleData();

  simulation = setInterval(updateVehicleData, 2000);
});

// Dừng mô phỏng
stopButton.addEventListener("click", function () {
  clearInterval(simulation);
  simulation = null;

  statusElement.textContent = "Vehicle simulation stopped.";
  const connectionStatus = document.querySelector(".connection-status");
  connectionStatus.innerHTML =
    '<span class="connection-dot"></span><span>SIMULATION STOPPED</span>';
  connectionStatus.style.color = "#ff5252";
  connectionStatus.querySelector(".connection-dot").style.background =
    "#ff5252";
  connectionStatus.querySelector(".connection-dot").style.boxShadow =
    "0 0 8px #ff5252";
});

// Lưu lịch sử thông số xe
const speedHistory = [];
const temperatureHistory = [];

const maxHistory = 20;

// Vẽ biểu đồ
function drawChart(canvasId, data, maxValue, lineColor, unit) {
  const canvas = document.getElementById(canvasId);
  const ctx = canvas.getContext("2d");

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  canvas.width = width;
  canvas.height = height;

  ctx.clearRect(0, 0, width, height);

  const padding = 35;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  // Vẽ các đường lưới
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 1;

  for (let i = 0; i <= 4; i++) {
    const y = padding + (chartHeight * i) / 4;

    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  // Hiển thị giá trị
  ctx.fillStyle = "#94a3b8";
  ctx.font = "11px Arial";

  for (let i = 0; i <= 4; i++) {
    const value = Math.round((maxValue * (4 - i)) / 4);
    const y = padding + (chartHeight * i) / 4;

    ctx.fillText(value, 5, y + 4);
  }

  if (data.length < 2) return;

  // Vẽ đường biểu diễn
  ctx.beginPath();
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 3;

  data.forEach((value, index) => {
    const x = padding + (chartWidth * index) / (maxHistory - 1);
    const y = padding + chartHeight - (value / maxValue) * chartHeight;

    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });

  ctx.stroke();

  // Vẽ các điểm dữ liệu
  data.forEach((value, index) => {
    const x = padding + (chartWidth * index) / (maxHistory - 1);
    const y = padding + chartHeight - (value / maxValue) * chartHeight;

    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = lineColor;
    ctx.fill();
  });
}

// Cập nhật hai biểu đồ
function updateCharts(speed, temperature) {
  speedHistory.push(speed);
  temperatureHistory.push(temperature);

  if (speedHistory.length > maxHistory) {
    speedHistory.shift();
    temperatureHistory.shift();
  }

  drawChart("speedChart", speedHistory, 120, "#38bdf8", "km/h");

  drawChart("temperatureChart", temperatureHistory, 120, "#f97316", "°C");
}

// Vẽ biểu đồ ban đầu
drawChart("speedChart", speedHistory, 120, "#38bdf8", "km/h");
drawChart("temperatureChart", temperatureHistory, 120, "#f97316", "°C");

// Lấy dữ liệu lịch sử từ Local Storage
let vehicleHistory = JSON.parse(localStorage.getItem("vehicleHistory")) || [];

// Lưu dữ liệu xe
function saveVehicleHistory(speed, temperature, voltage, fuel) {
  const record = {
    time: new Date().toLocaleTimeString("vi-VN"),
    speed: speed,
    temperature: temperature,
    voltage: voltage,
    fuel: fuel,
  };

  vehicleHistory.unshift(record);

  // Chỉ lưu tối đa 50 bản ghi
  if (vehicleHistory.length > 50) {
    vehicleHistory.pop();
  }

  localStorage.setItem("vehicleHistory", JSON.stringify(vehicleHistory));

  displayVehicleHistory();
}

// Hiển thị bảng lịch sử
function displayVehicleHistory() {
  const table = document.getElementById("history-table");

  if (vehicleHistory.length === 0) {
    table.innerHTML = `
            <tr>
                <td colspan="5">No data available.</td>
            </tr>
        `;
    return;
  }

  table.innerHTML = vehicleHistory
    .map(
      (record) => `
        <tr>
            <td>${record.time}</td>
            <td>${record.speed} km/h</td>
            <td>${record.temperature} °C</td>
            <td>${record.voltage} V</td>
            <td>${record.fuel} %</td>
        </tr>
    `,
    )
    .join("");
}

// Xóa toàn bộ lịch sử
document.getElementById("clear-history").addEventListener("click", function () {
  vehicleHistory = [];

  localStorage.removeItem("vehicleHistory");

  displayVehicleHistory();
});

// Hiển thị lịch sử khi mở website
displayVehicleHistory();

// Xuất lịch sử xe thành file CSV
document
  .getElementById("export-history")
  .addEventListener("click", function () {
    if (vehicleHistory.length === 0) {
      alert("No vehicle history available!");
      return;
    }

    const headers = [
      "Time",
      "Speed (km/h)",
      "Temperature (°C)",
      "Voltage (V)",
      "Fuel (%)",
    ];

    const rows = vehicleHistory.map((record) => [
      record.time,
      record.speed,
      record.temperature,
      record.voltage,
      record.fuel,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\r\n");

    // BOM giúp Excel hiển thị tiếng Việt đúng
    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "vehicle-history.csv";

    link.click();

    URL.revokeObjectURL(url);
  });