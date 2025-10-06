import { fetchLocation } from './fetch.js';

const processData = async (someObject) => {
    const dataObject = await fetchLocation(someObject);
    const weatherObject = {
        location: dataObject.resolvedAddress,
        current: dataObject.currentConditions,
        description: dataObject.description,
        forecast: [dataObject.days[0], dataObject.days[1], dataObject.days[2], dataObject.days[3], dataObject.days[4]],
    }
    console.log(weatherObject);
    return weatherObject;
}

// const weatherObjectA = await processData(someObject);

export { processData };