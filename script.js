const apiKey = "ca2b412d9e28d228b6b34e620d5a91dc";

const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");
const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const errorText = document.getElementById("error");
const forecastContainer = document.getElementById("forecastContainer");
const modeToggle = document.getElementById("mode-toggle");

searchButton.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city === "") {
    errorText.textContent = "Please enter a city name.";
    return;
  }
  getWeather(city);
});

async function getWeather(city) {
  try {
    const weatherResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const weatherData = await weatherResponse.json();

    if (weatherData.cod !== 200) {
      errorText.textContent = "City not found.";
      cityName.textContent = "";
      weatherIcon.src = "";
      humidity.textContent = "";
      windSpeed.textContent = "";
      forecastContainer.innerHTML = "";
      return;
    }

    errorText.textContent = "";
    cityName.textContent = weatherData.name;
    humidity.textContent = `Humidity: ${weatherData.main.humidity}%`;
    windSpeed.textContent = `Wind Speed: ${weatherData.wind.speed} km/h`;
    const iconCode = weatherData.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    getForecast(city);
  } catch (error) {
    errorText.textContent = "Error fetching data.";
  }
}

async function getForecast(city) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
  );
  const data = await response.json();

  forecastContainer.innerHTML = "";

  const dailyForecast = {};
  data.list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];
    if (!dailyForecast[date]) {
      dailyForecast[date] = item;
    }
  });

  const days = Object.keys(dailyForecast).slice(0, 5);
  days.forEach((day) => {
    const weather = dailyForecast[day];
    const div = document.createElement("div");
    div.classList.add("forecast-day");
    div.innerHTML = `
      <p>${new Date(day).toLocaleDateString("en-US", { weekday: "short" })}</p>
      <p>${weather.weather[0].main}</p>
      <p>${Math.round(weather.main.temp)}°C</p>
    `;
    forecastContainer.appendChild(div);
  });
}

// 🌙 Dark Mode Toggle
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
