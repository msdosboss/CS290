var states = [
   { name: 'ALABAMA', abbreviation: 'AL'},
   { name: 'ALASKA', abbreviation: 'AK'},
   { name: 'ARIZONA', abbreviation: 'AZ'},
   { name: 'ARKANSAS', abbreviation: 'AR'},
   { name: 'CALIFORNIA', abbreviation: 'CA'},
   { name: 'COLORADO', abbreviation: 'CO'},
   { name: 'CONNECTICUT', abbreviation: 'CT'},
   { name: 'DELAWARE', abbreviation: 'DE'},
   { name: 'FLORIDA', abbreviation: 'FL'},
   { name: 'GEORGIA', abbreviation: 'GA'},
   { name: 'GUAM', abbreviation: 'GU'},
   { name: 'HAWAII', abbreviation: 'HI'},
   { name: 'IDAHO', abbreviation: 'ID'},
   { name: 'ILLINOIS', abbreviation: 'IL'},
   { name: 'INDIANA', abbreviation: 'IN'},
   { name: 'IOWA', abbreviation: 'IA'},
   { name: 'KANSAS', abbreviation: 'KS'},
   { name: 'KENTUCKY', abbreviation: 'KY'},
   { name: 'LOUISIANA', abbreviation: 'LA'},
   { name: 'MAINE', abbreviation: 'ME'},
   { name: 'MARYLAND', abbreviation: 'MD'},
   { name: 'MASSACHUSETTS', abbreviation: 'MA'},
   { name: 'MICHIGAN', abbreviation: 'MI'},
   { name: 'MINNESOTA', abbreviation: 'MN'},
   { name: 'MISSISSIPPI', abbreviation: 'MS'},
   { name: 'MISSOURI', abbreviation: 'MO'},
   { name: 'MONTANA', abbreviation: 'MT'},
   { name: 'NEBRASKA', abbreviation: 'NE'},
   { name: 'NEVADA', abbreviation: 'NV'},
   { name: 'NEW HAMPSHIRE', abbreviation: 'NH'},
   { name: 'NEW JERSEY', abbreviation: 'NJ'},
   { name: 'NEW MEXICO', abbreviation: 'NM'},
   { name: 'NEW YORK', abbreviation: 'NY'},
   { name: 'NORTH CAROLINA', abbreviation: 'NC'},
   { name: 'NORTH DAKOTA', abbreviation: 'ND'},
   { name: 'OHIO', abbreviation: 'OH'},
   { name: 'OKLAHOMA', abbreviation: 'OK'},
   { name: 'OREGON', abbreviation: 'OR'},
   { name: 'PENNSYLVANIA', abbreviation: 'PA'},
   { name: 'PUERTO RICO', abbreviation: 'PR'},
   { name: 'RHODE ISLAND', abbreviation: 'RI'},
   { name: 'SOUTH CAROLINA', abbreviation: 'SC'},
   { name: 'SOUTH DAKOTA', abbreviation: 'SD'},
   { name: 'TENNESSEE', abbreviation: 'TN'},
   { name: 'TEXAS', abbreviation: 'TX'},
   { name: 'UTAH', abbreviation: 'UT'},
   { name: 'VERMONT', abbreviation: 'VT'},
   { name: 'VIRGIN ISLANDS', abbreviation: 'VI'},
   { name: 'VIRGINIA', abbreviation: 'VA'},
   { name: 'WASHINGTON', abbreviation: 'WA'},
   { name: 'WEST VIRGINIA', abbreviation: 'WV'},
   { name: 'WISCONSIN', abbreviation: 'WI'},
   { name: 'WYOMING', abbreviation: 'WY' }
];





window.addEventListener("DOMContentLoaded", domLoaded);

function domLoaded() {
   document.getElementById("compareBtn").addEventListener("click", compareBtnClick);
   document.getElementById("city1").addEventListener("input", cityInput);
   document.getElementById("city2").addEventListener("input", cityInput);
   
   for ( let i = 0; i <states.length; i++) {
      let select1 = document.getElementById("stateDD1");
      let select2 = document.getElementById("stateDD2");
      let option1 = document.createElement("OPTION");
      let option2 = document.createElement("OPTION");
      option1.text = states[i].name;
      option1.value = states[i].name;
      select1.appendChild(option1);
      option2.text = states[i].name;
      option2.value = states[i].name;
      select2.appendChild(option2);
   }
   

}

// Called when city input values change
function cityInput(e) {

   // Extract the text from city input that triggered the callback
   const cityId = e.target.id;
   const city = document.getElementById(cityId).value.trim();
   
   // Only show error message if no city 
   if (city.length === 0) {
      showElement("error-value-" + cityId);
   }
   else {
      hideElement("error-value-" + cityId);
   }
}

// Compare button is clicked
function compareBtnClick() {
   // Get user input
   const city1 = document.getElementById("city1").value.trim();
   const city2 = document.getElementById("city2").value.trim();
   const state1 = document.getElementById("stateDD1").value.trim();
   const state2 = document.getElementById("stateDD2").value.trim();
   
   // Show error messages if city fields left blank
   if (city1.length === 0) {
      showElement("error-value-city1");
   }
   if (city2.length === 0) {
      showElement("error-value-city2");
   }

   // Ensure both city names provided
   if (city1.length > 0 && city2.length > 0) {
      showElement("forecast");
      hideElement("error-loading-city1");
      hideElement("error-loading-city2");
      showElement("loading-city1");
      showMessage("loading-city1", `Loading ${city1}...`);
      showElement("loading-city2");
      showMessage("loading-city2", `Loading ${city2}...`);
      hideElement("results-city1");
      hideElement("results-city2");

      // Fetch forecasts
      getWeatherForecast(city1, state1, "city1");
      getWeatherForecast(city2, state2, "city2");
   }
}

// Request this city's forecast
async function getWeatherForecast(myCity, myState, cityId) {
    // https://open-meteo.com/en/docs
   // Create a URL to access the web API
   //const endpoint = "https://api.openweathermap.org/data/2.5/forecast";
   //const API_Key = "8087a73619d4b9cb964fd062c832da08";
   //const queryString = "q=" + encodeURI(city) + "&units=imperial&appid=" + apiKey;
   //const url = endpoint + "?" + queryString;
   let lat = 50;
   let lon=20;
   let city = encodeURI(myCity);
   let state = encodeURI(myState);
   const unitBtns = document.querySelectorAll('input[name="units"]');
   let unit;
   for (const unitBtn of unitBtns) {
      if (unitBtn.checked) {
        unit = unitBtn.value;
        break;
      }
   }


   //let api_loc_key = 663868b503c51776952585zhuce0d67;
   let url_location = "https://geocode.maps.co/search?q="+city+"/+"+state+"&api_key=663868b503c51776952585zhuce0d67";
   const responseLoc = await fetch(url_location);
   if (responseLoc.ok) {
      const jsonLocResult = await responseLoc.json();
      console.log("city: ",city," ",state)
      console.log("Full Json ::", jsonLocResult);
      if (jsonLocResult.length > 0) {
         console.log("Json Lon ::",jsonLocResult[0].lon);
	      lon = jsonLocResult[0].lon;
	      console.log("Lat :: ",jsonLocResult[0].lat); 
	      lat = jsonLocResult[0].lat;
      
         //let myURL = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,rain_sum,showers_sum,snowfall_sum"
         let url = "https://api.open-meteo.com/v1/forecast?latitude="+lat+"&longitude="+lon+"&daily=weather_code,temperature_2m_max,precipitation_probability_max,temperature_2m_min&temperature_unit=";
         url = url + unit;
         console.log("URL ",url)
         // Send http request to web API
         const response = await fetch(url);

         // No longer loading
         hideElement("loading-" + cityId);

         // See if forecast was successfully received
         if (response.ok) {
            const jsonResult = await response.json();
            console.log("Full Json ::", jsonResult);
	         console.log("Json Daily ::",jsonResult.daily);
	         displayForecast(cityId, city, jsonResult.daily);
         }
         else {
            // Display appropriate error message
            const errorId = "error-loading-" + cityId;
            showElement(errorId);
            showMessage(errorId, `Unable to load city "${city}".`);
         }
      } else {
         console.log("location does not exist");
         const errorId = "error-loading-" + cityId;
         showElement(errorId);
         showMessage(errorId, `Unable to locate ${city}, ${state}.`);
         // No longer loading
         hideElement("loading-" + cityId);
      }
   }  else {
      console.log("There was an error", city, " ", state);
      const errorId = "error-loading-" + cityId;
      showElement(errorId);
      showMessage(errorId, `Unable to load city "${city}".`);
      // No longer loading
      hideElement("loading-" + cityId);
   }
}

// Display forecast received from JSON  
function displayForecast(cityId, cityName, forecastList) {
   showElement("results-" + cityId);

   //cityName = jsonResult.city.name;
   showMessage(cityId + "-name", cityName);

   // Get 5 day forecast map
   const forecastMap = getSummaryForecast(forecastList);

   // Put forecast into the city's table
   let day = 1;
   for (const date in forecastMap) {
      // Only process the first 5 days
      if (day <= 5) {
         const dayForecast = forecastMap[date];
         showMessage(`${cityId}-day${day}-name`, getDayName(dayForecast.timeDate));
         showMessage(`${cityId}-day${day}-high`, Math.round(dayForecast.highTemp) + "&deg;");
         showMessage(`${cityId}-day${day}-low`, Math.round(dayForecast.lowTemp) + "&deg;");
         showImage(`${cityId}-day${day}-image`, dayForecast.weatherCode);
         showMessage(`${cityId}-day${day}-precip`, (dayForecast.precip) + "%");
      }
      day++;
   }
}

// Return a map of objects with high, low, weather properties
function getSummaryForecast(forecastList) {

   // Map for storing high, low, weather
   let forecastArray = new Array();

	// Determine high and low for each day
	let highTemps = forecastList.temperature_2m_max;
	console.log("Highs : ",highTemps);
	let lowTemps = forecastList.temperature_2m_min;
	console.log("Lows : ",lowTemps);
	let weatherCode = forecastList.weather_code;
	console.log("Codes : ",weatherCode);
	let timeDate = forecastList.time;
	console.log("Dates : ",timeDate);
   let precip = forecastList.precipitation_probability_max;
	console.log("Dates : ",precip);
	
	   
   for (let i = 0; i <7; i++) {
	   let forecast = {};
	   forecast.highTemp = highTemps[i];
	   forecast.lowTemp = lowTemps[i];
	   forecast.weatherCode = weatherCode[i];
	   forecast.timeDate = timeDate[i];
      forecast.precip = precip[i];
	   console.log("forecast : ",i," index ",forecast);
	   forecastArray.push(forecast);
	   console.log(" array ",forecastArray);
   }
   
   forecastArray.forEach(res => console.log(res));
   
   
   return forecastArray;
}

// Convert date string into Mon, Tue, etc.
function getDayName(dateStr) {
   const date = new Date(dateStr);
   return date.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
}

// Show the element
function showElement(elementId) {
   document.getElementById(elementId).classList.remove("hidden");
}

// Hide the element
function hideElement(elementId) {
   document.getElementById(elementId).classList.add("hidden");
}

// Display the message in the element
function showMessage(elementId, message) {
   document.getElementById(elementId).innerHTML = message;
}

// Show the weather image that matches the weatherType
function showImage(elementId, weatherCode) {   
   // Images for various weather types
   const weatherImages = {
      Clear: "clear-day.svg",
      Clouds: "cloudy-1-day.svg",
      Drizzle: "rainy-2-day.svg",
      Fog: "fog-day.svg",
      Rain: "rainy-1.svg",
      HeavyRain: "rainy-3.svg",
      Snow: "snowy-3.svg",
      Showers: "rainy-2.svg",
	  Unknown: "question.svg",
	  Thunder: "thunderstorms.svg"
   };
   let weatherType = 0;
   
   switch (weatherCode) {
		case 0:
		case 1:
      case 2:
			weatherType="Clear";
			break;
		case 3:
			weatherType="Clouds";
			break;
			
		case 51:
		case 53:
		case 55:
			weatherType="Drizzle";
			break;
		case 61:
         weatherType="Rain";
			break;
		case 63:
		case 65:
			weatherType="HeavyRain";
			break;	
      case 80:
      case 81:
      case 82:
         weatherType="Showers";
         break;	
      case 85:
		case 71:
		case 73:
		case 75:
			weatherType="Snow";
			break;	
		case 45:
		case 48:
			weatherType="Fog";
			break;	
		case 91:
		case 96:
		case 97:
			weatherType="Thunder";
			break;
		Default:
			weatherType = "Unknown";	
   }

   const imgUrl = "images/";
   const img = document.getElementById(elementId);
   img.src = imgUrl + weatherImages[weatherType];
   img.alt = weatherType;
}
