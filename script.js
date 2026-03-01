const searchInput = document.querySelector(".search input");
const searchButton = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const geoData = await geoResponse.json();
    if (!geoData.results) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
        return;
    }
    const location = geoData.results[0];
    const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`);
    const weatherData = await weatherResponse.json();
    document.querySelector(".city").innerHTML = location.name;
    document.querySelector(".temp").innerHTML = Math.round(weatherData.current.temperature_2m) + "°C";
    document.querySelector(".humidity").innerHTML = weatherData.current.relative_humidity_2m + "%";
    document.querySelector(".wind").innerHTML = Math.round(weatherData.current.wind_speed_10m) + " km/h";
    const code = weatherData.current.weather_code;
    if (code === 0) {
        weatherIcon.src = "clear.png";
    } else if (code <= 3) {
        weatherIcon.src = "clouds.png";}
    else if (code <= 6) {
        weatherIcon.src = "rain.png";
    }
    else {
        weatherIcon.src = "rain.png";
    }
    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
}
searchButton.addEventListener("click", () => {
    checkWeather(searchInput.value);
});