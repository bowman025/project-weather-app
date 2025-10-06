import { processData } from './process.js';

const currentWeather = document.querySelector('.current');
const currentTemp = document.querySelector('.current-temp');
const currentCond = document.querySelector('.current-cond');
const currentWind = document.querySelector('.current-wind');
const currentDesc = document.querySelector('.current-desc');

const displayCurrent = async (value) => {
    const currentData = await processData(value);
    currentTemp.textContent = currentData.current.temp + ' Fahrenheit';
    currentCond.textContent = currentData.current.conditions;
    currentWind.textContent = currentData.current.windspeed;
    currentDesc.textContent = currentData.description;
}

export { displayCurrent };