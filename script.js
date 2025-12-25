const API_KEY = "77f32e79214fca14b962e8ab0d5f8723";
const BASE_URL = "https://api.openweathermap.org/data/2.5/forecast";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");
const forecast = document.getElementById("forecast");
const errorBox = document.getElementById("error");
const loading = document.getElementById("loading");
const modeBtn = document.getElementById("modeBtn");
const body = document.body;

modeBtn.onclick = () => {
  body.classList.toggle("night");
  body.classList.toggle("day");
  modeBtn.textContent = body.classList.contains("night")
    ? "Day Mode"
    : "Night Mode";
};

searchBtn.onclick = getWeather;
cityInput.onkeyup = e => e.key === "Enter" && getWeather();

async function getWeather() {
  const city = cityInput.value.trim();
  cityInput.classList.remove("error");

  if (!city) {
    errorBox.textContent = "Please enter a city name.";
    cityInput.classList.add("error");
    return;
  }

  loading.style.display = "block";
  errorBox.textContent = "";
  forecast.innerHTML = "";

  try {
    const res = await fetch(`${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`);
    if (!res.ok) throw new Error();
    const data = await res.json();

    showCurrent(data);
    showForecast(data);
  } catch {
    errorBox.textContent = "City not found.";
  } finally {
    loading.style.display = "none";
  }
}

function showCurrent(data) {
  const w = data.list[0];
  const icon = `https://openweathermap.org/img/wn/${w.weather[0].icon}@2x.png`;

  weatherCard.innerHTML = `
    <h2>${data.city.name}, ${data.city.country}</h2>
    <img src="${icon}">
    <div class="weather-item"><span>🌡 Temp</span><span>${w.main.temp}°C</span></div>
    <div class="weather-item"><span>☁ Condition</span><span>${w.weather[0].description}</span></div>
    <div class="weather-item"><span>💧 Humidity</span><span>${w.main.humidity}%</span></div>
    <div class="weather-item"><span>🌬 Wind</span><span>${w.wind.speed} m/s</span></div>
  `;
  weatherCard.style.display = "block";
}

function showForecast(data) {
  const days = {};

  data.list.forEach(item => {
    const date = item.dt_txt.split(" ")[0];
    if (!days[date] && item.dt_txt.includes("12:00:00")) {
      days[date] = item;
    }
  });

  Object.values(days).slice(0, 5).forEach(day => {
    const d = new Date(day.dt_txt);
    const icon = `https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`;

    const card = document.createElement("div");
    card.className = "forecast-card";
    card.innerHTML = `
      <div class="fc-day">${d.toLocaleDateString(undefined,{weekday:"short"})}</div>
      <div class="fc-date">${d.toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})}</div>
      <img src="${icon}" width="70">
      <div class="fc-temp">${day.main.temp.toFixed(0)}°C</div>
      <small>${day.weather[0].description}</small>
    `;
    forecast.appendChild(card);
  });
}
