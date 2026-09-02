const input = document.getElementById("cityInput");
const button = document.getElementById("searchBtn");
const result = document.getElementById("result");



function getWeatherDescription(code) {

    if (code === 0) {
        return "☀️ Clear Sky";
    }

    if (code === 1) {
        return "🌤️ Mainly Clear";
    }

    if (code === 2) {
        return "⛅ Partly Cloudy";
    }

    if (code === 3) {
        return "☁️ Cloudy";
    }

    if ([45, 48].includes(code)) {
        return "🌫️ Foggy";
    }

    if ([51, 53, 55].includes(code)) {
        return "🌦️ Drizzle";
    }

    if ([61, 63, 65].includes(code)) {
        return "🌧️ Rain";
    }

    if ([71, 73, 75].includes(code)) {
        return "❄️ Snow";
    }

    if ([80, 81, 82].includes(code)) {
        return "🌧️ Rain Showers";
    }

    if ([95, 96, 99].includes(code)) {
        return "⛈️ Thunderstorm";
    }

    return "Unknown Weather";
}


button.addEventListener("click", getWeather);



input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        getWeather();
    }

});


async function getWeather() {

    const city = input.value.trim();


   
    if (city === "") {

        result.innerHTML = `
            <p class="error">
                Please enter a city.
            </p>
        `;

        return;
    }


    try {

  
        result.innerHTML = `
            <p>🔄 Loading...</p>
        `;


   

        const locationResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
        );


        if (!locationResponse.ok) {
            throw new Error("Location service unavailable");
        }


        const locationData =
            await locationResponse.json();


        if (!locationData.results) {

            result.innerHTML = `
                <p class="error">
                    ❌ City not found.
                </p>
            `;

            return;
        }


        const location =
            locationData.results[0];


        const latitude =
            location.latitude;

        const longitude =
            location.longitude;



        const weatherResponse = await fetch(

            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=sunrise,sunset&timezone=auto`

        );


        if (!weatherResponse.ok) {
            throw new Error("Weather service unavailable");
        }


        const weatherData =
            await weatherResponse.json();


      
        const current =
            weatherData.current;


        const temperature =
            current.temperature_2m;


        const feelsLike =
            current.apparent_temperature;


        const humidity =
            current.relative_humidity_2m;


        const windSpeed =
            current.wind_speed_10m;


        const weatherCode =
            current.weather_code;


        const weatherDescription =
            getWeatherDescription(weatherCode);


        const sunrise =
            weatherData.daily.sunrise[0];


        const sunset =
            weatherData.daily.sunset[0];

        result.innerHTML = `

            <div class="card">

                <h2>
                    ${location.name}
                </h2>


                <p>
                    📍 ${location.country}
                </p>


                <p>
                    🌐
                    ${latitude.toFixed(2)},
                    ${longitude.toFixed(2)}
                </p>


                <hr>


                <h3>
                    ${weatherDescription}
                </h3>


                <p class="temperature">
                    🌡️ ${temperature}°C
                </p>


                <p>
                    🌡️ Feels like:
                    ${feelsLike}°C
                </p>


                <p>
                    💧 Humidity:
                    ${humidity}%
                </p>


                <p>
                    💨 Wind:
                    ${windSpeed} km/h
                </p>


                <hr>


                <p>
                    🌅 Sunrise:
                    ${new Date(sunrise).toLocaleTimeString()}
                </p>


                <p>
                    🌇 Sunset:
                    ${new Date(sunset).toLocaleTimeString()}
                </p>

            </div>

        `;


    } catch (error) {

        console.error(error);


        result.innerHTML = `

            <div class="error">

                ❌ ${error.message}

            </div>

        `;

    }

}