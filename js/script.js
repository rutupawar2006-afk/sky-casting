/* =========================================
   SKYCAST WEATHER APPLICATION
========================================= */


/* ================= SEARCH WEATHER ================= */
async function getWeather() {

    const cityInput = document.getElementById("cityInput");
    const city = cityInput.value.trim();

    if (city === "") {

        alert("Please enter a city name.");
        return;

    }

    try {

        const response = await fetch(
            `${WEATHER_API}?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {

            throw new Error("City not found");

        }

        const data = await response.json();

        displayWeather(data);

    }

    catch (error) {

        alert(
            "City not found. Please check the city name."
        );

        console.error(error);

    }
}


/* ================= DISPLAY WEATHER ================= */

function displayWeather(data) {

    document.getElementById("cityName").innerText =
        `${data.name}, ${data.sys.country}`;


    document.getElementById("temperature").innerText =
        `${Math.round(data.main.temp)}°C`;


    document.getElementById("feelsLike").innerText =
        `${Math.round(data.main.feels_like)}°C`;


    document.getElementById("humidity").innerText =
        `${data.main.humidity}%`;


    document.getElementById("wind").innerText =
        `${Math.round(data.wind.speed * 3.6)} km/h`;


    document.getElementById("visibility").innerText =
        `${(data.visibility / 1000).toFixed(1)} km`;


    document.getElementById("pressure").innerText =
        `${data.main.pressure} hPa`;


    document.getElementById("condition").innerText =
        data.weather[0].description;


    document.getElementById("weatherIcon").innerText =
        getWeatherEmoji(data.weather[0].main);


    /* Change background according to weather */

    changeWeatherBackground(
        data.weather[0].main,
        data.sys.sunrise,
        data.sys.sunset
    );


    document.getElementById("sunrise").innerText =
        formatTime(data.sys.sunrise);


    document.getElementById("sunset").innerText =
        formatTime(data.sys.sunset);


    document.getElementById("date").innerText =
        new Date().toDateString();


    generateWeatherTip(data);

}


/* ================= WEATHER EMOJI ================= */

function getWeatherEmoji(condition) {

    const weather = condition.toLowerCase();


    if (weather.includes("clear")) {

        return "☀️";

    }


    if (weather.includes("cloud")) {

        return "☁️";

    }


    if (weather.includes("rain")) {

        return "🌧️";

    }


    if (weather.includes("thunder")) {

        return "⛈️";

    }


    if (weather.includes("snow")) {

        return "❄️";

    }


    if (
        weather.includes("mist") ||
        weather.includes("fog") ||
        weather.includes("haze")
    ) {

        return "🌫️";

    }


    return "🌤️";

}


/* ================= WEATHER BACKGROUND ================= */

function changeWeatherBackground(
    condition,
    sunrise,
    sunset
) {

    const hero =
        document.querySelector(".hero");


    if (!hero) {
        return;
    }


    const weather =
        condition.toLowerCase();


    /* Current time */

    const currentTime =
        Math.floor(Date.now() / 1000);


    let image =
        "weather.jpg";


    /* ================= NIGHT ================= */

    if (
        currentTime < sunrise ||
        currentTime > sunset
    ) {

        image = "night.jpg";

    }


    /* ================= DAY WEATHER ================= */

    else if (
        weather.includes("thunder")
    ) {

        image = "storm.jpg";

    }


    else if (
        weather.includes("rain")
    ) {

        image = "rainy.jpg";

    }


    else if (
        weather.includes("cloud")
    ) {

        image = "cloudy.jpg";

    }


    else if (
        weather.includes("clear")
    ) {

        image = "sunny.jpg";

    }


    else if (
        weather.includes("mist") ||
        weather.includes("fog") ||
        weather.includes("haze")
    ) {

        image = "cloudy.jpg";

    }


    /* ================= APPLY IMAGE ================= */

    hero.style.backgroundImage = `
        linear-gradient(
            rgba(5, 30, 55, 0.60),
            rgba(8, 54, 90, 0.60)
        ),
        url("images/${image}")
    `;

}


/* ================= TIME FORMAT ================= */

function formatTime(timestamp) {

    const date =
        new Date(timestamp * 1000);


    return date.toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit"

    });

}


/* ================= SMART WEATHER TIP ================= */

function generateWeatherTip(data) {

    const tip =
        document.getElementById("weatherTip");


    if (!tip) {
        return;
    }


    const temperature =
        data.main.temp;


    const humidity =
        data.main.humidity;


    const condition =
        data.weather[0].main;


    let message = "";


    /* Rain */

    if (
        condition === "Rain" ||
        condition === "Drizzle"
    ) {

        message =
            "☔ Rain is expected. Don't forget your umbrella.";

    }


    /* Thunderstorm */

    else if (
        condition === "Thunderstorm"
    ) {

        message =
            "⛈️ Thunderstorms are possible. Stay indoors and travel carefully.";

    }


    /* Very hot */

    else if (
        temperature >= 35
    ) {

        message =
            "🔥 It's quite hot today. Stay hydrated and avoid long exposure to the sun.";

    }


    /* Cold */

    else if (
        temperature <= 15
    ) {

        message =
            "🧥 It's chilly outside. A light jacket may be useful.";

    }


    /* High humidity */

    else if (
        humidity >= 80
    ) {

        message =
            "💧 Humidity is high today. Stay hydrated and choose breathable clothing.";

    }


    /* Clear weather */

    else if (
        condition === "Clear"
    ) {

        message =
            "☀️ It's a clear day. Great time for outdoor activities!";

    }


    /* Cloudy */

    else if (
        condition === "Clouds"
    ) {

        message =
            "☁️ Expect cloudy skies today. Keep an eye on changing conditions.";

    }


    /* Default */

    else {

        message =
            "🌤️ The weather looks comfortable. Have a great day!";

    }


    tip.innerText = message;

}


/* ================= LOCATION WEATHER ================= */

function getLocationWeather() {

    if (!navigator.geolocation) {

        alert(
            "Geolocation is not supported by your browser."
        );

        return;

    }


    navigator.geolocation.getCurrentPosition(

        async function(position) {

            const latitude =
                position.coords.latitude;


            const longitude =
                position.coords.longitude;


            try {

                const response = await fetch(

                    `${WEATHER_API}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`

                );


                if (!response.ok) {

                    throw new Error(
                        "Unable to get weather"
                    );

                }


                const data =
                    await response.json();


                displayWeather(data);

            }


            catch (error) {

                alert(
                    "Unable to retrieve weather."
                );

                console.error(error);

            }

        },


        function(error) {

            if (
                error.code ===
                error.PERMISSION_DENIED
            ) {

                alert(
                    "Location permission was denied. Please allow location access."
                );

            }

            else {

                alert(
                    "Unable to determine your location."
                );

            }

        }

    );

}


/* ================= DARK MODE ================= */

const themeToggle =
    document.getElementById("themeToggle");


if (themeToggle) {

    themeToggle.addEventListener(
        "click",

        function() {

            document.body.classList.toggle(
                "dark-mode"
            );


            if (
                document.body.classList.contains(
                    "dark-mode"
                )
            ) {

                themeToggle.innerText = "☀️";

                localStorage.setItem(
                    "skycastTheme",
                    "dark"
                );

            }

            else {

                themeToggle.innerText = "🌙";

                localStorage.setItem(
                    "skycastTheme",
                    "light"
                );

            }

        }

    );

}


/* ================= LOAD SAVED THEME ================= */

const savedTheme =
    localStorage.getItem("skycastTheme");


if (savedTheme === "dark") {

    document.body.classList.add(
        "dark-mode"
    );


    if (themeToggle) {

        themeToggle.innerText = "☀️";

    }

}


/* ================= ENTER KEY SEARCH ================= */

const cityInput =
    document.getElementById("cityInput");


if (cityInput) {

    cityInput.addEventListener(
        "keypress",

        function(event) {

            if (event.key === "Enter") {

                getWeather();

            }

        }

    );

}