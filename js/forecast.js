/* =========================================
   5 DAY FORECAST
========================================= */


async function getForecast() {

    const city =
        document.getElementById(
            "forecastCity"
        ).value.trim();


    if (city === "") {

        alert("Enter a city name.");

        return;

    }


    try {

        const response = await fetch(

            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`

        );


        if (!response.ok) {

            throw new Error("City not found");

        }


        const data =
            await response.json();


        displayForecast(data);


    } catch (error) {

        alert(
            "Unable to find this city."
        );

    }

}


/* ================= DISPLAY ================= */

function displayForecast(data) {

    const container =
        document.getElementById(
            "forecastContainer"
        );


    container.innerHTML = "";


    const dailyData = {};


    data.list.forEach(item => {

        const date =
            item.dt_txt.split(" ")[0];


        if (!dailyData[date]) {

            dailyData[date] = item;

        }

    });


    Object.values(dailyData)
        .slice(0, 5)
        .forEach(item => {


            const date =
                new Date(item.dt * 1000);


            const day =
                date.toLocaleDateString(
                    "en-US",
                    {
                        weekday: "long"
                    }
                );


            const icon =
                getForecastEmoji(
                    item.weather[0].main
                );


            const card = `

                <div class="col-md-4 col-lg">

                    <div class="weather-detail text-center p-4 h-100">

                        <h5>
                            ${day}
                        </h5>

                        <div style="
                            font-size:50px;
                            margin:15px 0;
                        ">

                            ${icon}

                        </div>

                        <h3>

                            ${Math.round(item.main.temp)}°C

                        </h3>

                        <p>

                            ${item.weather[0].description}

                        </p>

                        <small>

                            💧 ${item.main.humidity}%

                        </small>

                    </div>

                </div>

            `;


            container.innerHTML += card;

        });

}


/* ================= EMOJI ================= */

function getForecastEmoji(condition) {

    condition =
        condition.toLowerCase();


    if (condition.includes("clear"))
        return "☀️";


    if (condition.includes("cloud"))
        return "☁️";


    if (condition.includes("rain"))
        return "🌧️";


    if (condition.includes("thunder"))
        return "⛈️";


    if (condition.includes("snow"))
        return "❄️";


    return "🌤️";

}