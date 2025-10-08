import { processData } from './process.js';

const content = document.querySelector('.content');
const location = document.querySelector('.location');
const currentWeather = document.querySelector('.current');

const forecastDays = document.createElement('div');
forecastDays.classList.add('forecast');

const forecastHours = document.createElement('div');
forecastHours.classList.add('hours');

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
    const currentFeels = document.querySelector('.current-feels');
    const currentCond = document.querySelector('.current-cond');
    const currentWind = document.querySelector('.current-wind');
    const currentDesc = document.querySelector('.current-desc');
    const current = weather.current;
    currentDesc.textContent = weather.description;
    currentTemp.textContent = current.temp + ' F';
    currentFeels.textContent = `Feels like ${current.feelslike} F`;
    currentCond.textContent = current.conditions;
    const weatherImg = await import(`../assets/imgs/weather/${weather.current.icon}.svg`);
    image.src = weatherImg.default;
    image.alt = 'Weather icon';
    image.style.display = 'block';
    image.style.maxHeight = '96px';
    image.style.maxWidth = '128px';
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
        feelsLike.textContent = `Feels like ${weather.forecast[i].feelslike}`;
        const weatherImg = await import(`../assets/imgs/weather/${weather.forecast[i].icon}.svg`);
        const imageForecast = document.createElement('img');
        imageForecast.src = weatherImg.default;
        imageForecast.alt = 'Weather icon';
        imageForecast.style.display = 'block';
        imageForecast.style.maxHeight = '64px';
        imageForecast.style.maxWidth = '96px';
        day.replaceChildren(dateTime, temp, feelsLike, cond, imageForecast);
        day.addEventListener('click', () => {
            displayHours(weather, i);
        });
        forecastDays.appendChild(day);
    }
    content.appendChild(forecastDays);
}

const displayHours = async (weather, i) => {
    console.log(i);
    forecastHours.replaceChildren();
    const hours = weather.forecast[i].hours;
    for (let i = 0; i < hours.length; i++) {
        const hoursDiv = document.createElement('div');
        hoursDiv.classList.add('hour');
        const dateTime = document.createElement('p');
        dateTime.textContent = hours[i].datetime;
        const cond = document.createElement('p');
        cond.textContent = hours[i].conditions;
        const temp = document.createElement('p');
        temp.textContent = hours[i].temp;
        const hourWeatherImg = await import(`../assets/imgs/weather/${hours[i].icon}.svg`);
        const imageHours = document.createElement('img');
        imageHours.src = hourWeatherImg.default;
        imageHours.alt = 'Weather icon';
        imageHours.style.display = 'block';
        imageHours.style.maxHeight = '24px';
        imageHours.style.maxWidth = '32px';
        hoursDiv.replaceChildren(dateTime, temp, cond, imageHours);
        forecastHours.append(hoursDiv);
    }
    content.appendChild(forecastHours);
}

export { display };