const url = 'https://meteostat.p.rapidapi.com/point/monthly?lat=52.5244&lon=13.4105&alt=43&start=2020-01-01&end=2020-12-31';
const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': 'a0675e82b9msh6aaffc7b5d8c4b3p140cfcjsn2afe5341d380',
        'x-rapidapi-host': 'meteostat.p.rapidapi.com',
        'Content-Type': 'application/json'
    }
};

async function getWeatherData() {
    try {
        const response = await fetch(url, options);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        console.log(result);
    } catch (error) {
        console.error('Fetch error:', error);
    }
}

getWeatherData();