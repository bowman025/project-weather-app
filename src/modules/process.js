import { fetchLocation } from './fetch.js';

const processData = async (location) => {
    const dataObject = await fetchLocation(location);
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
    const weatherObject = {
        location: capitalizeLocation(dataObject.resolvedAddress),
        current: dataObject.currentConditions,
        description: dataObject.description,
        forecast: [dataObject.days[0], dataObject.days[1], dataObject.days[2], dataObject.days[3], dataObject.days[4]],
    }
    console.log(weatherObject);
    return weatherObject;
}

// const weatherObjectA = await processData(location);

export { processData };