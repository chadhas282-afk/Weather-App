const apikey = "7fcd1d4518c1f72c33e6710551a489ab";
const apiurl = "https://pro.openweathermap.org/data/2.5/forecast/climate?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

async function checkWeather(city) {
    const response = await fetch(apiurl + city + `&appid=${apikey}`);
    var data = await response.json();
    console.log(data);
    document.querySelector(".city").innerHTML = data.name
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C"
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%"
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h"

    if (data.weather[0].main == "Clouds") {
        document.querySelector(".weather").src = "images/clouds.png"
    }
    else if (data.weather[0].main == "Clear") {
        document.querySelector(".weather").src = "images/clear.png"
    }
    else if (data.weather[0].main == "Rain") {
        document.querySelector(".weather").src = "images/rain.png"
    }
    else if (data.weather[0].main == "Drizzle") {
        document.querySelector(".weather").src = "images/drizzle.png"
    }
    else if (data.weather[0].main == "Mist") {
        document.querySelector(".weather").src = "images/mist.png"
    }
}
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
})
checkWeather();