const apikey="e80c8201da7fcf00d60d3bf0dae00778"
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric";

async function getWeather(){

  const button = document.querySelector(".searchbutton");
  const input = document.querySelector(".search input");

  button.addEventListener("click", async function(e){

    const cityName = input.value;

    const response = await fetch(
      apiUrl + `&q=${cityName}` + `&appid=${apikey}`
    );

    var data = await response.json();
    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = data.main.temp;
    document.querySelector(".humidity").innerHTML = data.main.humidity;
    document.querySelector(".wind-speed").innerHTML = data.wind.speed;

  });
}

getWeather();
