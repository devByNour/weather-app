const apiKey = "634bd88b437649b4bf97e27ef2993900";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".searchbox");
const searchBtn = document.querySelector(".searchbtn");
const weatherIcon = document.querySelector(".weather-icon");

function formatTime(unix, timezone) {
    const utcDate = new Date(unix * 1000);
    const localTime = new Date(utcDate.getTime() + timezone * 1000);
    return localTime.toISOString().substr(11, 5); 
}

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + '&appid=' + apiKey);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else {
        const data = await response.json();

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C - " + data.weather[0].main;
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "images/cloudy.png";
        } else if (data.weather[0].main == "Drizzle") {
            weatherIcon.src = "images/drizzle.png";
        } else if (data.weather[0].main == "Mist") {
            weatherIcon.src = "images/mist.png";
        } else if (data.weather[0].main == "Rain") {
            weatherIcon.src = "images/rain.png";
        } else if (data.weather[0].main == "Snow") {
            weatherIcon.src = "images/snow.png";
        } else if (data.weather[0].main == "Clear") {
            weatherIcon.src = "images/sunny.png";
        }

        const timezone = data.timezone;
        const sunrise = formatTime(data.sys.sunrise, timezone);
        const sunset  = formatTime(data.sys.sunset, timezone);

        document.querySelector(".sunrise").innerHTML = sunrise;
        document.querySelector(".sunset").innerHTML  = sunset;

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});
