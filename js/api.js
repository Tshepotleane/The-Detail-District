
/* =========================================
   THE DETAIL DISTRICT
   Open-Meteo Weather API
   Developer: Tshepo Tleane
   ========================================= */


// Soweto, Gauteng coordinates

const SOWETO_LATITUDE = -26.2485;
const SOWETO_LONGITUDE = 27.8585;


// Select weather elements

const weatherStatus = document.getElementById("weather-status");
const weatherData = document.getElementById("weather-data");


// Convert weather codes into readable descriptions

function getWeatherDescription(code) {

    const weatherConditions = {

        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",

        45: "Fog",
        48: "Depositing rime fog",

        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",

        61: "Slight rain",
        63: "Moderate rain",
        65: "Heavy rain",

        71: "Slight snowfall",
        73: "Moderate snowfall",
        75: "Heavy snowfall",

        80: "Slight rain showers",
        81: "Moderate rain showers",
        82: "Violent rain showers",

        95: "Thunderstorm",
        96: "Thunderstorm with hail",
        99: "Thunderstorm with heavy hail"

    };

    return weatherConditions[code] || "Weather conditions unavailable";

}


// Fetch current weather information

async function fetchWeather() {

    if (!weatherStatus || !weatherData) {
        return;
    }

    weatherStatus.textContent = "Loading live weather information...";

    weatherData.hidden = true;

    const weatherURL =
        `https://api.open-meteo.com/v1/forecast?latitude=${SOWETO_LATITUDE}&longitude=${SOWETO_LONGITUDE}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Africa%2FJohannesburg`;


    try {

        const response = await fetch(weatherURL);

        if (!response.ok) {
            throw new Error("Weather service is unavailable.");
        }

        const data = await response.json();

        if (!data.current) {
            throw new Error("Weather information is unavailable.");
        }


        // Extract weather information

        const temperature = data.current.temperature_2m;

        const windSpeed = data.current.wind_speed_10m;

        const weatherCode = data.current.weather_code;


        // Display weather information

        document.getElementById("temperature").textContent =
            Math.round(temperature);

        document.getElementById("wind-speed").textContent =
            Math.round(windSpeed);

        document.getElementById("weather-description").textContent =
            getWeatherDescription(weatherCode);


        weatherStatus.textContent =
            `Current weather in Soweto · Updated ${data.current.time.replace("T", " ")}`;

        weatherData.hidden = false;


    } catch (error) {

        console.error("Weather API error:", error);

        weatherStatus.textContent =
            "We couldn't load the weather right now. Please try again later.";

    }

}


// Run only on pages containing the weather feature

if (weatherStatus && weatherData) {

    fetchWeather();

}
