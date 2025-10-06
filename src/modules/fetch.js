const fetchLocation = async (location) => {
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=2CAPVWJH8NDD2SMSHUZZU8V4B`);
        const unprocessedData = await response.json();
        console.log(unprocessedData);
        return unprocessedData;
    } catch (error) {
        console.error(`There was an error: ${error}`);
    }
}

export { fetchLocation };