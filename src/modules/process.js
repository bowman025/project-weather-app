import { fetchData } from './fetch.js';

const processData = async (location) => {
    try {
        const dataObject = await fetchData(location);
        const capitalizeLocation = (location) => {
            const userLocation = location.split(' ');
            const capitalizedLocation = userLocation.map(word => {
                if (word.length === 0) {
                    return '';
                }
                return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
            });
            return capitalizedLocation.join(' ');
        }
        const weatherUnprocessed = {
            location: capitalizeLocation(dataObject.resolvedAddress),
            current: dataObject.currentConditions,
            description: dataObject.description,
            forecast: [dataObject.days[0], dataObject.days[1], dataObject.days[2], dataObject.days[3], dataObject.days[4], dataObject.days[5]]
        }
        const processForecast = () => {
            const keysToKeep = ['conditions', 'datetime', 'feelslike', 'hours', 'humidity', 'icon', 'pressure', 'sunrise', 'sunset', 'temp', 'uvindex', 'windspeed'];
            const weatherForecast = weatherUnprocessed.forecast;
            const processedForecast = [];
            for (let i = 0; i < weatherForecast.length; i++) {  
                processedForecast.push(Object.fromEntries(Object.entries(weatherForecast[i]).filter(([key]) => keysToKeep.includes(key))));
            }
            return processedForecast;
        }
        const forecast = processForecast();
        const current = {
            conditions: weatherUnprocessed.current.conditions,
            datetime: weatherUnprocessed.current.datetime,
            feelslike: weatherUnprocessed.current.feelslike,
            humidity: weatherUnprocessed.current.humidity,
            icon: weatherUnprocessed.current.icon,
            pressure: weatherUnprocessed.current.pressure,
            sunrise: weatherUnprocessed.current.sunrise,
            sunset: weatherUnprocessed.current.sunset,
            temp: weatherUnprocessed.current.temp,
            uvindex: weatherUnprocessed.current.uvindex,
            windspeed: weatherUnprocessed.current.windspeed
        }
        const weatherProcessed = {
            current: current,
            description: weatherUnprocessed.description,
            forecast: forecast,
            location: weatherUnprocessed.location,
            changeToCelsius() {
                weatherProcessed.current.temp = Math.round(((weatherProcessed.current.temp - 32) * 5/9) * 10) / 10;
                weatherProcessed.current.feelslike = Math.round(((weatherProcessed.current.feelslike - 32) * 5/9) * 10) / 10;
                for(let i = 0; i < weatherProcessed.forecast.length; i++) {
                    weatherProcessed.forecast[i].temp = Math.round(((weatherProcessed.forecast[i].temp - 32) * 5/9) * 10) / 10;
                    for (let j = 0; j < weatherProcessed.forecast[i].hours.length; j++) {
                        weatherProcessed.forecast[i].hours[j].temp = Math.round(((weatherProcessed.forecast[i].hours[j].temp - 32) * 5/9) * 10) / 10;
                    }
                }
            },
            changeToFahrenheit() {
                weatherProcessed.current.temp = Math.round(((weatherProcessed.current.temp * 9/5) + 32) * 10) / 10;
                weatherProcessed.current.feelslike = Math.round(((weatherProcessed.current.feelslike * 9/5) + 32) * 10) / 10;
                for(let i = 0; i < weatherProcessed.forecast.length; i++) {
                    weatherProcessed.forecast[i].temp = Math.round(((weatherProcessed.forecast[i].temp * 9/5) + 32) * 10) / 10;
                    for (let j = 0; j < weatherProcessed.forecast[i].hours.length; j++) {
                        weatherProcessed.forecast[i].hours[j].temp = Math.round(((weatherProcessed.forecast[i].hours[j].temp * 9/5) + 32) * 10) / 10;
                    }
                }
            }
        }
        console.log(weatherProcessed);
        return weatherProcessed;
    } catch (error) {
        console.log('process says error');
    }
}

export { processData };