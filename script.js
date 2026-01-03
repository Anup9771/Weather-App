const apikey = "895284fb2d2c50a520ea537456963d9c";

const weatherDataEl = document.getElementById("weather-data");
const cityInputEl = document.getElementById("city-input");
const formEl = document.querySelector("form");

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const cityValue = cityInputEl.value.trim();
  if (cityValue) {
    getWeatherData(cityValue);
  }
});

async function getWeatherData(cityValue) {
  try {
    // First try with original city name
    let response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apikey}&units=metric`
    );

    // If not found, try with India suffix
    if (!response.ok) {
      response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityValue},IN&appid=${apikey}&units=metric`
      );
    }

    const data = await response.json();
    
    if (response.ok) {
      displayWeatherData(data);
    } else {
      displayError(`"${cityValue}" not found. Try nearest big city or district name.`);
    }
  } catch (error) {
    displayError("Network error. Please try again.");
  }
}

function displayWeatherData(data) {
  const temperature = Math.round(data.main.temp);
  const description = data.weather[0].description;
  const icon = data.weather[0].icon;
  
  weatherDataEl.querySelector(".icon").innerHTML = 
    `<img src="https://openweathermap.org/img/wn/${icon}.png" alt="Weather Icon">`;
  weatherDataEl.querySelector(".temperature").textContent = `${temperature}°C`;
  weatherDataEl.querySelector(".description").textContent = description;
  
  const details = [
    `Feels like: ${Math.round(data.main.feels_like)}°C`,
    `Humidity: ${data.main.humidity}%`,
    `Wind speed: ${data.wind.speed} m/s`
  ];
  
  weatherDataEl.querySelector(".details").innerHTML = 
    details.map(detail => `<div>${detail}</div>`).join("");
}

function displayError(message) {
  weatherDataEl.querySelector(".icon").innerHTML = "";
  weatherDataEl.querySelector(".temperature").textContent = "";
  weatherDataEl.querySelector(".description").textContent = message;
  weatherDataEl.querySelector(".details").innerHTML = "";
}