
// Create variables for the API ** wait  yet activate
const apiKey = "cad1f8cabdda95b2ac52a6da219c277a"; // Only key 
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
// for the search variables 
let searchBox = document.querySelector(".search-text input "); // for the input 
let searchBtn = document.querySelector(".search-text button "); // for the input button
// for main icon condition pic 
let weatherIcon = document.querySelector(".weather-icon")

// test 
async function check(city ) {
    const response = await fetch(apiURL + city + `&appid=${apiKey}`);
    var dataToShow = await response.json();
    
	document.querySelector(".city").innerHTML = dataToShow.name; // getting city from api
	document.querySelector(".temp").innerHTML = Math.round(dataToShow.main.temp) + "°c"; // need to show int number not float e 
	document.querySelector(".humidity").innerHTML = dataToShow.main.humidity + "%";
	document.querySelector(".wind").innerHTML = dataToShow.wind.speed + "km/h";


    if (dataToShow.weather[0].main == "Clouds") {
        weatherIcon.src = "/images/clouds.png";
    } else if (dataToShow.weather[0].main == "Clear") {
        weatherIcon.src = "/images/clear.png";
    } else if (dataToShow.weather[0].main == "Rain") {
        weatherIcon.src = "/images/rain.png";
    } else if (dataToShow.weather[0].main == "Drizzle") {
        weatherIcon.src = "/images/drizzle.png";
    } else if (dataToShow.weather[0].main == "Mist") {
        weatherIcon.src = "/images/mist.png";
        
    }


   
    
}
 
searchBtn.addEventListener("click" , ()=>
{
    if (searchBox.value == "undefined") { // Default value
        document.querySelector(".city").innerHTML = dataToShow.name="unknown";
    }
    else
    {
        check(searchBox.value)
    }
    
    
})
searchBtn.addEventListener("click" ,() =>
{
    
     document.getElementById("none1").style.display="block";
     
     
})


// for the serrach variables 
// let searchBox = document.querySelector(".search-text input "); // for the input 
// let searchBtn = document.querySelector(".search-text button "); // for the input button
// // for main icon condition pic 
// let weatherIcon = document.querySelector(".weather-icon")

// async function checkWeather(city)
// {
//      // the parameter is city to add from the user
// 	const response = await fetch(apiURL + `&appid=${apiKey}`); // add the url + key also + city from user
// 	// put the data(json) on variable to deal with
// 	var dataToShow = (await response).json();
 

// 	console.log(response); // still bad request cus the api not yet activated
// 	// we have eto update the temp // city ..etc coming from api 

// 	document.querySelector(".city").innerHTML = dataToShow.name; // getting city from api
// 	document.querySelector(".temp").innerHTML = Math.round(dataToShow.main.temp) + "°c"; // need to show int number not float e 
// 	document.querySelector(".humidity").innerHTML = dataToShow.main.humidity + "%";
// 	document.querySelector(".wind").innerHTML = dataToShow.wind.speed + "km/h";

// 	// update the main image according to the weather condition // check on website 
// 	// in the json its like this / dataToShow > weather > 0 > main 
    
//     if (dataToShow.weather[0].main == "Clouds") {
//         weatherIcon.src = "/images/clouds.png";
//     } else if (dataToShow.weather[0].main == "Clear") {
//         weatherIcon.src = "/images/clear.png";
//     } else if (dataToShow.weather[0].main == "Rain") {
//         weatherIcon.src = "/images/rain.png";
//     } else if (dataToShow.weather[0].main == "Drizzle") {
//         weatherIcon.src = "/images/drizzle.png";
//     } else if (dataToShow.weather[0].main == "Mist") {
//         weatherIcon.src = "/images/mist.png";
        
//     }
//     }
// // search
// searchBtn.addEventListener("click", () => {
// 	checkWeather(searchBox.value); // this to return the information from the api & add city sentax

    

// })





// // the city will come from input field 