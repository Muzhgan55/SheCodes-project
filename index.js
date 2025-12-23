let apiKey = "bao59c44a03187a19379f00f52aadt46";

function formatDate(date) {
  let minutes = date.getMinutes();
  let hours = date.getHours();
  let day = date.getDay();

  if (minutes < 10) {
    minutes = `0${minutes}`;
  }
  if (hours < 10) {
    hours = `0${hours}`;
  }

  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  return `${days[day]} ${hours}:${minutes}`;
}

function showWeather(response) {
  let temperature = response.data.temperature.current;
  let city = response.data.city;
  let date = new Date(response.data.time * 1000);

  document.querySelector("#current-city").innerHTML = city;
  document.querySelector(".current-temperature-value").innerHTML =
    Math.round(temperature);
  document.querySelector("#current-date").innerHTML = formatDate(date);
}

function searchCity(city) {
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;
  axios.get(apiUrl).then(showWeather);
}

function handleSubmit(event) {
  event.preventDefault();
  let city = document.querySelector("#search-input").value;
  searchCity(city);
}

let form = document.querySelector("#search-form");
form.addEventListener("submit", handleSubmit);

searchCity("Paris");
