const apikey = "7fcd1d4518c1f72c33e6710551a489ab";
const apiurl = "https://pro.openweathermap.org/data/2.5/forecast/climate?units=metric&q=banglore";


async function checkWeather() {
    const response = await fetch(apiurl + `&appid=${apikey}`);
    var data = await response.json();
    console.log(data);
    document.querySelector(".city").innerHTML = data.name
}
checkWeather();