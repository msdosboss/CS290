

// Add this to your weather-time.js

function updateCityInfo() {
    // The id of the radio button is the city name
    const selectedCity = document.querySelector('input[name="city"]:checked').id;

    // TODO: Call the function to update the map image and address based on the selected city
    updateMap(selectedCity);

    // TODO: Call the function to update business hours for the selected city
    updateHours(selectedCity);

    // TODO: This function will be completed in Activity 14.
    fetchWeatherAndTime(selectedCity);
}

function updateMap(city) {
    const mapImages = {
        "city-city1": "images/map-city1.png",
        "city-city2": "images/map-city2.png",
        "city-city3": "images/map-city3.png"
    };

    const mapLinks = {
        "city-city1": "https://www.google.com/maps/d/u/1/edit?mid=14BTJkRmjqRpR0ZCnt5M0801G_dNsZ9I&usp=sharing",
        "city-city2": "https://www.google.com/maps/d/u/1/edit?mid=1vY0fASoZAUlQidHLbk4lyezLAoOCXEw&usp=sharing",
        "city-city3": "https://www.google.com/maps/d/u/1/edit?mid=1NavMbSEWviNd51UCgGXdp5cxTmjLfcQ&usp=sharing"
    };

    const addresses = {
        "city-city1": "987 Easy Street, Corvallis",
        "city-city2": "123 Aungier st, Dublin",
        "city-city3": "123 Time Square New York, New York"
    };

    document.getElementById("map-image").src = mapImages[city];
    document.getElementById("map-image").alt = `Map of ${city}`;
    document.getElementById("map-link").href = mapLinks[city];
    document.getElementById("map-address").innerText = addresses[city];
}

function updateHours(city){
    const mapHours = {
        "city-city1": ["Monday-Thursday 10am-5pm", "Friday-Saturday 10am-4pm", "Sunday 11am-3pm"],
        "city-city2": ["Monday-Thursday 11am-6pm", "Friday-Saturday 9am-5pm", "Sunday 1pm-3pm"],
        "city-city3": ["Monday-Thursday 8am-8pm", "Friday-Saturday 8am-6pm", "Sunday 10am-3pm"]
    };
    let hoursList = document.getElementById("hours-list").children;
    let locationHours = mapHours[city];
    
    hoursList[0].innerText = locationHours[0];
    hoursList[1].innerText = locationHours[1];
    hoursList[2].innerText = locationHours[2];
}

const weatherApiUrls = {
    "city-city1": "https://api.open-meteo.com/v1/forecast?latitude=44.5485&longitude=-123.31048&hourly=temperature_2m&current=temperature_2m,weather_code,rain&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch&timezone=auto",
    "city-city2": "https://api.open-meteo.com/v1/forecast?latitude=53.34083&longitude=-6.26583&hourly=temperature_2m&current=temperature_2m,weather_code,rain&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch&timezone=auto",
    "city-city3": "https://api.open-meteo.com/v1/forecast?latitude=40.75651&longitude=-73.99106&hourly=temperature_2m&current=temperature_2m,weather_code,rain&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch&timezone=auto"
};
// Fetch and Display Weather and Time
function fetchWeatherAndTime(city) {
    const apiUrl = weatherApiUrls[city];
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const current = data.current;
            const temp = Math.round(current.temperature_2m);
            const weatherCode = current.weather_code;

            // Open-Meteo gives local time for the requested latitude/longitude
            const apiTime = current.time;
            const localDate = new Date(apiTime);

            // Display time for the user
            const localTime = localDate.toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
            });

            // Use 24-hour time for logic
            const localHour = localDate.getHours();
            userDate = new Date()
            const localMinutes = userDate.getMinutes();
            const dayOfWeek = localDate.getDay();
            let bistroStatus = "Bistro is Open";
            let hourCutOff;

            if(dayOfWeek === 0) {
                const hoursCutOff = {
                    "city-city1" : {earlyCutoff : 11, lateCutoff: 15},
                    "city-city2" : {earlyCutoff : 13, lateCutoff: 15},
                    "city-city3" : {earlyCutoff : 10, lateCutoff: 15}
                };
                hourCutOff = hoursCutOff[city];
            }
            else if(dayOfWeek > 0 && dayOfWeek < 5) {
                const hoursCutOff = {
                    "city-city1" : {earlyCutoff : 10, lateCutoff: 17},
                    "city-city2" : {earlyCutoff : 11, lateCutoff: 18},
                    "city-city3" : {earlyCutoff : 8, lateCutoff: 20}
                };
                hourCutOff = hoursCutOff[city];
            }
            else {
                const hoursCutOff = {
                    "city-city1" : {earlyCutoff : 10, lateCutoff: 16},
                    "city-city2" : {earlyCutoff : 9, lateCutoff: 17},
                    "city-city3" : {earlyCutoff : 8, lateCutoff: 18}
                };
                hourCutOff = hoursCutOff[city];
            }

            if(localHour < hourCutOff.earlyCutoff || localHour >= hourCutOff.lateCutoff){
                bistroStatus = "Bistro is Closed"
            }

            let ampm = " am"
            let displayHour = localHour;
            if(displayHour > 12){
                ampm = " pm"
                displayHour -= 12;
            }
            

            document.getElementById("temperature").innerText = temp + "°F";
            document.getElementById("current-time").innerText = "Current Time " + displayHour.toString().padStart(2, '0') + ":" + localMinutes.toString().padStart(2, '0') + ampm + " - " + bistroStatus;
            showImage("weather-icon", weatherCode, localHour);
            updatePatioStatus(temp, weatherCode, bistroStatus);
        })
        .catch(err => {
            console.log(err);
        }
        );
}

// Determine Patio Status
function updatePatioStatus(temp, weatherCode, bistroStatus) {
    const patioElement = document.getElementById("patio-status");
    if (bistroStatus === "Bistro is Closed"){
        patioElement.textContent = "Patio is CLOSED!";
        patioElement.style.color = "#FF0000";
    }
    else if (weatherCode >= 55 || temp < 55 || temp > 95) {
        patioElement.textContent = "Patio is CLOSED!";
        patioElement.style.color = "#FF0000";
    } else {
        patioElement.textContent = "Patio is OPEN!";
        patioElement.style.color = "#00FF00";
    }
}

// Determine Day/Night Icon
function showImage(elementId, weatherCode, localHour) {

    const isDayTime = (localHour < 6 || localHour > 20) ? false : true;

    const weatherImages = {
        clear: isDayTime ? "images/clear-day.svg" : "images/clear-night.svg",
        rain: isDayTime ? "images/rainy-1-day.svg" : "images/rainy-1-night.svg",
        snow: isDayTime ? "images/snowy-1-day.svg" : "images/snowy-1-night.svg",
        fog : isDayTime ? "images/fog-day.svg" : "images/fog-night.svg",
        cloud : isDayTime ? "images/cloudy-1-day.svg" : "images/cloudy-1-night.svg"
    };

    const img = document.getElementById("weather-icon")
    if(weatherCode > 50 && weatherCode < 68){
        img.src = weatherImages.rain;
    }
    else if(weatherCode > 44 && weatherCode < 49){
        img.src = weatherImages.fog;
    }
    else if(weatherCode > 70 && weatherCode < 86){
        img.src = weatherImages.snow;
    }
    else if(weatherCode == 2 || weatherCode == 3){
        img.src = weatherImages.cloud;
    }
    else{
        img.src = weatherImages.clear;
    }

}

updateCityInfo();

// Add this in weather-time.js to handle location changes
document.querySelectorAll('input[name="city"]').forEach(radio => {
radio.addEventListener("change", updateCityInfo);
});
