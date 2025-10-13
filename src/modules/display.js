import { processData } from './process.js';
import { format } from 'date-fns';

const main = document.querySelector('.main');
const location = document.querySelector('.location');
const currentWeather = document.querySelector('.current');
const tempButton = document.querySelector('.temp-button');

const currentImage = document.createElement('img');
currentImage.style.display = 'none';
currentWeather.appendChild(currentImage);
const forecastDays = document.createElement('div');
forecastDays.classList.add('forecast');
const forecastHours = document.createElement('div');
forecastHours.classList.add('hours');

let tempButtonListener = false;
const attachListener = (weather) => {
    if(!tempButtonListener) {
        console.log('listener attached')
        tempButton.addEventListener('click', changeTemp(weather));
        tempButtonListener = true;
    }
    console.log(tempButtonListener);
}

const display = async (value) => {
    document.querySelector('#loading-overlay').classList.add('show');
    const weather = await processData(value);
    document.querySelector('#loading-overlay').classList.remove('show');
    console.log('hello 0', tempButton.getAttribute('temp'));
    if(tempButton.getAttribute('temp') === null) {
        console.log('no temp attribute');
        tempButton.setAttribute('temp', 'celsius');
        weather.changeToCelsius();
    } else if(tempButton.getAttribute('temp') === 'celsius') {
        weather.changeToCelsius();
    }
    if(forecastHours.hasAttribute('dayID')) {
        forecastHours.removeAttribute('dayID');
    }
    location.textContent = weather.location;
    displayCurrent(weather);
    displayForecast(weather);
    displayHours(weather, 0);
    attachListener(weather);
}

const displayCurrent = async (weather) => {
    const currentTemp = document.querySelector('.current-temp');
    const currentFeels = document.querySelector('.current-feels');
    const currentCond = document.querySelector('.current-cond');
    const currentDesc = document.querySelector('.current-desc');
    const current = weather.current;
    currentDesc.textContent =`Forecast: ${weather.description}`;
    if(tempButton.getAttribute('temp') === 'celsius') {
        currentTemp.textContent = 'Temperature: ' + current.temp + ' ℃';
        currentFeels.textContent = `Feels like: ${current.feelslike} ℃`;
    } else if(tempButton.getAttribute('temp') === 'fahrenheit') {
        currentTemp.textContent = 'Temperature: ' + current.temp + ' ℉';
        currentFeels.textContent = `Feels like: ${current.feelslike} ℉`;
    }
    currentCond.textContent = 'Conditions: ' + current.conditions;
    const weatherImg = await import(`../assets/imgs/weather/${weather.current.icon}.svg`);
    currentImage.src = weatherImg.default;
    currentImage.alt = 'Weather icon';
    currentImage.style.display = 'block';
    // currentImage.style.maxHeight = '192px';
    // currentImage.style.maxWidth = '256px';
    // currentImage.style.minWidth = '10%';
    // currentImage.style.maxWidth = '28%';
    currentWeather.style.border = '1px solid rgb(109, 0, 199)';
    currentWeather.style.borderRadius = '10px';
    currentWeather.style.backgroundColor = 'rgb(172, 215, 240)';
}

const displayForecast = async (weather) => {
    forecastDays.replaceChildren();
    forecastHours.remove();
    for(let i = 0; i < weather.forecast.length; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('day');
        const dateTime = document.createElement('p');
        dateTime.classList.add('forecast-datetime');
        dateTime.textContent = format(new Date(weather.forecast[i].datetime), 'do MMMM');
        const temp = document.createElement('p');
        if(tempButton.getAttribute('temp') === 'celsius') {
            temp.textContent = `${weather.forecast[i].temp} ℃`;
        } else if(tempButton.getAttribute('temp') === 'fahrenheit') {
            temp.textContent = `${weather.forecast[i].temp} ℉`;
        }
        const cond = document.createElement('p');
        cond.textContent = weather.forecast[i].conditions;
        const weatherImg = await import(`../assets/imgs/weather/${weather.forecast[i].icon}.svg`);
        const imageForecast = document.createElement('img');
        imageForecast.src = weatherImg.default;
        imageForecast.alt = 'Weather icon';
        imageForecast.style.display = 'block';
        // imageForecast.style.maxHeight = '64px';
        // imageForecast.style.maxWidth = '96px';
        const dayText = document.createElement('div');
        dayText.classList.add('day-text');
        dayText.replaceChildren(dateTime, temp, cond);
        dayDiv.replaceChildren(dayText, imageForecast);
        dayDiv.addEventListener('click', () => {
            displayHours(weather, i);
        });
        forecastDays.appendChild(dayDiv);
    }
    main.appendChild(forecastDays);
}

const displayHours = async (weather, i) => {
    forecastHours.replaceChildren();
    const dayID = weather.forecast.indexOf(weather.forecast[i]);
    const hours = weather.forecast[i].hours;
    for (let i = 0; i < hours.length; i++) {
        const hoursDiv = document.createElement('div');
        hoursDiv.classList.add('hour');
        const dateTime = document.createElement('p');
        dateTime.textContent = hours[i].datetime.slice(0, -3);
        const temp = document.createElement('p');
        if(tempButton.getAttribute('temp') === 'celsius') {
            temp.textContent = `${hours[i].temp} ℃`;
        } else if(tempButton.getAttribute('temp') === 'fahrenheit') {
            temp.textContent = `${hours[i].temp} ℉`;
        }
        const hourWeatherImg = await import(`../assets/imgs/weather/${hours[i].icon}.svg`);
        const imageHours = document.createElement('img');
        imageHours.src = hourWeatherImg.default;
        imageHours.alt = 'Weather icon';
        imageHours.style.display = 'block';
        const hoursText = document.createElement('div');
        hoursText.replaceChildren(dateTime, temp);
        hoursDiv.replaceChildren(hoursText, imageHours);
        forecastHours.append(hoursDiv);
    }
    forecastHours.setAttribute('dayID', `${dayID}`);
    main.appendChild(forecastHours);
}

const changeTemp = (weather) => {
    return () => {
        console.log('hello 1', tempButton.getAttribute('temp'));
        if(tempButton.getAttribute('temp') === 'celsius') {
            console.log('Changed to Fahrenheit');
            tempButton.setAttribute('temp', 'fahrenheit');
            weather.changeToFahrenheit();
            displayCurrent(weather);
            displayForecast(weather);
            if(forecastHours.hasAttribute('dayID')) {
                const dayID = forecastHours.getAttribute('dayID');
                displayHours(weather, dayID);
            }
            console.log('hello 2', tempButton.getAttribute('temp'));
        } else if(tempButton.getAttribute('temp') === 'fahrenheit') {
            console.log('Changed to Celsius');
            tempButton.setAttribute('temp', 'celsius');
            weather.changeToCelsius();
            displayCurrent(weather);
            displayForecast(weather);
            if(forecastHours.hasAttribute('dayID')) {
                const dayID = forecastHours.getAttribute('dayID');
                displayHours(weather, dayID);
            }
            console.log('hello 3', tempButton.getAttribute('temp'));
        }
    }
}

export { display };