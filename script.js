const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');

const weatherResultContainer = document.getElementById('weather-result');
const errorMessageContainer = document.getElementById('error-message');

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
            throw new Error(`Cidade '${city}' não encontrada.`);
        }
        const data = await response.json();
        renderWeatherData(data);
    } catch (error) {
        renderError(error.message);
    }
}

function renderWeatherData(data) {
    errorMessageContainer.classList.add('hidden');
    weatherResultContainer.classList.remove('hidden');

    const { location, current } = data;
    const localTime = new Date(location.localtime).toLocaleTimeString('pt-BR', {
        hour: '2-digit', minute: '2-digit'
    });
    const localDate = new Date(location.localtime).toLocaleDateString('pt-BR');

    cityNameEl.innerText = `${location.name}, ${location.country}`;
    localTimeEl.innerText = `Horário Local: ${localTime} - ${localDate}`;
    weatherIconEl.src = `https:${current.condition.icon}`;
    weatherIconEl.alt = current.condition.text;
    temperatureEl.innerText = `${Math.round(current.temp_c)}°C`;
    conditionEl.innerText = current.condition.text;
    feelsLikeEl.innerText = `${Math.round(current.feelslike_c)}°C`;
    humidityEl.innerText = `${current.humidity}%`;
    windSpeedEl.innerText = `${current.wind_kph} km/h`;
    pressureEl.innerText = `${current.pressure_mb} mb`;
    visibilityEl.innerText = `${current.vis_km} km`;
    uvIndexEl.innerText = current.uv;
}

function renderError(message) {
    weatherResultContainer.classList.add('hidden');
    errorMessageContainer.classList.remove('hidden');
    errorMessageContainer.querySelector('p').innerText = 'Cidade não encontrada. Verifique se você digitou corretamente e tente novamente.';
    console.error(message);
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
