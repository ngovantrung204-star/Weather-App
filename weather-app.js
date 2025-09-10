const apiKey = '901ba4b9bb371199b960f551653d9ef4'; // Thay bằng API key của bạn từ OpenWeatherMap

async function getWeather() {
  const city = document.getElementById('cityInput').value;
  const resultDiv = document.getElementById('weatherResult');

  if (!city) {
    resultDiv.innerHTML = 'Vui lòng nhập tên thành phố.';
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=vi`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === 200) {
      const { name, main, weather } = data;
      resultDiv.innerHTML = `
        <h2>${name}</h2>
        <p>Nhiệt độ: ${main.temp}°C</p>
        <p>Độ ẩm: ${main.humidity}%</p>
        <p>Thời tiết: ${weather[0].description}</p>
      `;
    } else {
      resultDiv.innerHTML = 'Không tìm thấy thành phố.';
    }
  } catch (error) {
    resultDiv.innerHTML = 'Lỗi khi lấy dữ liệu thời tiết.';
  }
}
