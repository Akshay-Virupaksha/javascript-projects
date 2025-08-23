const apiKey = "8af3a6d94086fb5ea588dd912cbed873";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const card = document.querySelector(".card");


async function fetchWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if(response.status == 404){     
        document.querySelector(".error").style.visibility = "visible";
        document.querySelector(".weather-result").style.display = "none";
    }
    else{

        var data = await response.json();
        console.log(response);
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";
        
        if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "../weather_images/clouds.png";
        card.style.background = "linear-gradient(135deg, #2e2f30ff, #9da4a7ff)";
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "../weather_images/clear.png";
        card.style.background = "linear-gradient(135deg, #2586ccff, #2874aeff)";
        
    }
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "../weather_images/rain.png";
        card.style.background = "linear-gradient(135deg, #090a0cff, #202023ff)";
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "../weather_images/drizzle.png";
        card.style.background = "linear-gradient(135deg, #7e7e7fff, #777777ff)";
    }
    else if(data.weather[0].main == "Mist"){
        weatherIcon.src = "../weather_images/mist.png";
        card.style.background = "linear-gradient(135deg, #3a3b3cff, #5c5d5eff)";
    }
    else if(data.weather[0].main == "Snow"){
        weatherIcon.src = "../weather_images/snow.png";
        card.style.background = "linear-gradient(135deg, #a1b4d0ff, #7b9697ff)";
    }
     document.querySelector(".weather-result").style.display = "block";
    document.querySelector(".error").style.visibility = "hidden";
    }
   
}
searchBtn.addEventListener("click", () => {
    fetchWeather(searchBox.value);
})

searchBox.addEventListener("keydown", (event) => {
    if(event.key === "Enter"){
        fetchWeather(searchBox.value);
    }
})




