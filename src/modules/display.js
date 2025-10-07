import { processData } from './process.js';

const content = document.querySelector('.content');
const location = document.querySelector('.location');
const currentWeather = document.querySelector('.current');

const forecastDays = document.createElement('div');
forecastDays.classList.add('forecast');

const image = document.createElement('img');
image.style.display = 'none';
currentWeather.appendChild(image);

const display = async (value) => {
    const weather = await processData(value);
    location.textContent = weather.location;
    displayCurrent(weather);
    displayForecast(weather);
}

const displayCurrent = async (weather) => {
    const currentTemp = document.querySelector('.current-temp');
    const currentCond = document.querySelector('.current-cond');
    const currentWind = document.querySelector('.current-wind');
    const currentDesc = document.querySelector('.current-desc');
    const current = weather.current;
    currentDesc.textContent = weather.description;
    currentTemp.textContent = current.temp + ' Fahrenheit';
    currentCond.textContent = current.conditions;
    const weatherImg = await import(`../assets/imgs/weather/${weather.current.icon}.svg`);
    image.src = weatherImg.default;
    image.alt = 'Weather icon';
    image.style.display = 'block';
    image.style.width = '96px';
}

const displayForecast = async (weather) => {
    forecastDays.replaceChildren();
    for(let i = 0; i < weather.forecast.length; i++) {
        const day = document.createElement('div');
        day.classList.add('day');
        const dateTime = document.createElement('p');
        dateTime.textContent = weather.forecast[i].datetime;
        const temp = document.createElement('p');
        temp.textContent = weather.forecast[i].temp;
        const cond = document.createElement('p');
        cond.textContent = weather.forecast[i].conditions;
        const feelsLike = document.createElement('p');
        feelsLike.textContent = weather.forecast[i].feelslike;
        const weatherImg = await import(`../assets/imgs/weather/${weather.forecast[i].icon}.svg`);
        const imageForecast = document.createElement('img');
        imageForecast.src = weatherImg.default;
        imageForecast.alt = 'Weather icon';
        imageForecast.style.display = 'block';
        imageForecast.style.width = '96px';
        day.replaceChildren(dateTime, temp, feelsLike, cond, imageForecast);
        forecastDays.appendChild(day);
    }
    content.appendChild(forecastDays);
}

export { display };