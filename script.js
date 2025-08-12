const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');

const weatherResult = document.getElementById('weather-result');
const errorMessage = document.getElementById('error-message');

const cityNameEl = document.getElementById('city-name');
const localTimeEl = document.getElementById('local-time');
const weatherIconEl = document.getElementById('weather-icon');
const temperatureEl = document.getElementById('temperature');
const conditionEl = document.getElementById('condition');
const feelsLikeEl = document.getElementById('feels-like');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('wind-speed');
const pressureEl = document.getElementById('pressure');
const visibilityEl = document.getElementById('visibility');
const uvIndexEl = document.getElementById('uv-index');
 
const apiKey = 'a57b7bb6c959462d82d200623251208'; 

async function fetchWeather(city) {
    const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no&lang=pt`;

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error('Cidade não encontrada.');
        }

        const data = await response.json();
        renderWeatherData(data);

    } catch (error) {
        renderError(error.message); 
    }
}

function renderWeatherData(data) {
    errorMessage.classList.add('hidden');
    weatherResult.classList.remove('hidden');

    cityNameEl.innerText = `${data.location.name}, ${data.location.country}`;
    localTimeEl.innerText = `Horário Local: ${data.location.localtime}`;
    weatherIconEl.src = `https:${data.current.condition.icon}`; 
    temperatureEl.innerText = `${Math.round(data.current.temp_c)}°C`;
    conditionEl.innerText = data.current.condition.text;
    
    feelsLikeEl.innerText = `${Math.round(data.current.feelslike_c)}°C`;
    humidityEl.innerText = `${data.current.humidity}%`;
    windSpeedEl.innerText = `${data.current.wind_kph} km/h`;
    pressureEl.innerText = `${data.current.pressure_mb} mb`;
    visibilityEl.innerText = `${data.current.vis_km} km`;
    uvIndexEl.innerText = data.current.uv;
}

function renderError(message) {
    weatherResult.classList.add('hidden');
    errorMessage.classList.remove('hidden');
    
    errorMessage.querySelector('p').innerText = message;
}

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    } else {
        renderError('Por favor, digite o nome de uma cidade.');
    }
});

cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        searchBtn.click(); 
    }
});