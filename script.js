const apiKey = "71a772c2e1913b2c9fa2a419157c713e"; // apna OpenWeatherMap API key daalna

async function getWeather() {
  const city = document.getElementById("city").value;
  const resultDiv = document.getElementById("weather-result");

  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    showWeather(data);
    resultDiv.classList.remove("hidden");
  } catch (error) {
    resultDiv.innerHTML = `<p>${error.message}</p>`;
  }
}

function showWeather(data) {
  const icon = getWeatherIcon(data.weather[0].main);
  document.getElementById("weather-result").innerHTML = `
    <div class="weather-icon">${icon}</div>
    <h3>${data.name}, ${data.sys.country}</h3>
    <div class="temp">${Math.round(data.main.temp)}°C</div>
    <div class="details">${data.weather[0].description}</div>
    <div class="details">Humidity: ${data.main.humidity}%</div>
    <div class="details">Wind: ${data.wind.speed} m/s</div>
  `;
}

function getWeatherIcon(condition) {
  switch (condition) {
    case "Clear":
      return '<i class="fa-solid fa-sun"></i>';
    case "Clouds":
      return '<i class="fa-solid fa-cloud"></i>';
    case "Rain":
      return '<i class="fa-solid fa-cloud-showers-heavy"></i>';
    case "Snow":
      return '<i class="fa-solid fa-snowflake"></i>';
    case "Thunderstorm":
      return '<i class="fa-solid fa-bolt"></i>';
    case "Drizzle":
      return '<i class="fa-solid fa-cloud-rain"></i>';
    default:
      return '<i class="fa-solid fa-cloud-sun"></i>';
  }
}

// Auto detect location on load
window.onload = function () {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
      const res = await fetch(url);
      const data = await res.json();
      showWeather(data);
      document.getElementById("weather-result").classList.remove("hidden");
    });
  }
};
