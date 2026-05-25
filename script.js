async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "12744f54d9521d44ca6bec950ec56440";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        if (data.cod == "404") {
            alert("City not found");
            return;
        }

        document.getElementById("cityName").innerText = data.name;

        document.getElementById("temperature").innerText =
            "Temperature: " + data.main.temp + " °C";

        document.getElementById("humidity").innerText =
            "Humidity: " + data.main.humidity + "%";

        document.getElementById("wind").innerText =
            "Wind Speed: " + data.wind.speed + " km/h";

    } catch (error) {

        alert("Error fetching weather data");

    }

}