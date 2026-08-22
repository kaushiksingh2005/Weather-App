const inputBox = document.querySelector(".input-box");
const searchBtn = document.getElementById("searchbtn");
const weather_img = document.querySelector(".weather-img");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");
const humidity = document.querySelector(".humidity");
const location_not_found = document.querySelector('.location-not-found');
const weather_body = document.querySelector(".weather-body");


async function checkWeather(city) {
    const api_key = "c68e503e1b7e729e370d15518e6db0d6"; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;


    const weather_data = await fetch(url)
        .then(response => response.json());

        if (weather_data.cod === "404" || weather_data.cod === 404) {

        location_not_found.style.display = "flex";
        weather_body.style.display = "none";

        console.log("Location not found");

        return;
    }


    // City found
    location_not_found.style.display = "none";
    weather_body.style.display = "flex";
        
    
        temperature.innerHTML = `${Math.round(weather_data.main.temp - 273.15)}°C`;
        description.innerHTML = `${weather_data.weather[0].description}`;
        humidity.innerHTML =    `${weather_data.main.humidity}%`;

        switch(weather_data.weather[0].main) {
            case "Clouds":
                weather_img.src = "/Image/cloudy.png";
                break;
            case "Clear":
                weather_img.src = "/Image/sun.png";
                break;
            case "Rain":
                weather_img.src = "/Image/rain.png";
                break;
}
}
searchBtn.addEventListener('click', () => {
    checkWeather(inputBox.value);
})
