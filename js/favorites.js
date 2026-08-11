/* =========================================
   FAVORITE CITIES
========================================= */


/*
    Example favorite cities.

    Later you can connect these
    with localStorage.
*/


const favorites = [

    "Pune",

    "Mumbai",

    "Delhi",

    "Bangalore"

];


const container =
    document.getElementById(
        "favoriteList"
    );


favorites.forEach(city => {


    const card = `

        <div class="col-md-6 col-lg-3">

            <div class="weather-detail
                        text-center
                        p-4">

                <div style="font-size:45px">

                    🌤️

                </div>

                <h4 class="mt-3">

                    ${city}

                </h4>

                <a
                    href="index.html"
                    class="btn btn-warning mt-3">

                    Check Weather

                </a>

            </div>

        </div>

    `;


    container.innerHTML += card;

});