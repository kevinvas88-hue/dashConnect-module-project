// Dog API
async function getDogImage() {
  try {
    const dogImage = document.getElementById("dog-output");
    const response = await fetch("https://dog.ceo/api/breeds/image/random");
    if (!response.ok) throw new Error("Failed to fetch dog image");
    const data = await response.json();
    dogImage.innerHTML = `<img src="${data.message}" alt="Random Dog">`;
  } catch (error) {
    console.error("Error fetching dog image:", error);
    document.getElementById("dog-output").innerHTML =
      "<p>Failed to load dog image</p>";
  }
}

// Cat API
async function getCatImage() {
  try {
    const catImage = document.getElementById("cat-output");
    const response = await fetch("https://api.thecatapi.com/v1/images/search");
    if (!response.ok) throw new Error("Failed to fetch cat image");
    const data = await response.json();
    catImage.innerHTML = `<img src="${data[0].url}" alt="Random Cat">`;
  } catch (error) {
    console.error("Error fetching cat image:", error);
    document.getElementById("cat-output").innerHTML =
      "<p>Failed to load cat image</p>";
  }
}

// Weather API
async function getWeather() {
  try {
    const weatherOutput = document.getElementById("weather-output");
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060&current=temperature_2m,weather_code",
    );
    if (!response.ok) throw new Error("Failed to fetch weather");
    const data = await response.json();
    const { temperature_2m: temp } = data.current;
    weatherOutput.innerHTML = `<p>Temperature: ${temp}°C</p>`;
  } catch (error) {
    console.error("Error fetching weather:", error);
    document.getElementById("weather-output").innerHTML =
      "<p>Failed to load weather</p>";
  }
}

// Currency Exchange Rates
async function getExchangeRates() {
  try {
    const currencyOutput = document.getElementById("currency-output");
    const response = await fetch(
      "https://api.exchangerate-api.com/v4/latest/USD",
    );
    if (!response.ok) throw new Error("Failed to fetch exchange rates");
    const data = await response.json();
    const { EUR, GBP, JPY } = data.rates;
    currencyOutput.innerHTML = `
      <p>USD to EUR: ${EUR.toFixed(2)}</p>
      <p>USD to GBP: ${GBP.toFixed(2)}</p>
      <p>USD to JPY: ${JPY.toFixed(2)}</p>
    `;
  } catch (error) {
    console.error("Error fetching exchange rates:", error);
    document.getElementById("currency-output").innerHTML =
      "<p>Failed to load exchange rates</p>";
  }
}

// Anime Facts API
async function getAnimeFacts() {
  try {
    const animeOutput = document.getElementById("anime-output");
    const response = await fetch(
      "https://anime-facts-rest-api.herokuapp.com/api/v1",
    );
    if (!response.ok) throw new Error("Failed to fetch anime facts");
    const data = await response.json();
    animeOutput.innerHTML = `
      <h3>Anime Fact</h3>
      <p>${data.fact}</p>
    `;
  } catch (error) {
    console.error("Error fetching anime facts:", error);
    document.getElementById("anime-output").innerHTML =
      "<p>Failed to load anime facts</p>";
  }
}

// GitHub User API
async function getGitHubUser() {
  try {
    const githubOutput = document.getElementById("github-output");
    const response = await fetch("https://api.github.com/users/github");
    if (!response.ok) throw new Error("Failed to fetch GitHub user");
    const data = await response.json();
    githubOutput.innerHTML = `
      <img src="${data.avatar_url}" alt="${data.name}" style="width: 80px; border-radius: 50%;">
      <p><strong>${data.name}</strong></p>
      <p>Public repos: ${data.public_repos}</p>
    `;
  } catch (error) {
    console.error("Error fetching GitHub user:", error);
    document.getElementById("github-output").innerHTML =
      "<p>Failed to load GitHub user</p>";
  }
}

// Joke API
async function getJoke() {
  try {
    const jokeOutput = document.getElementById("joke-output");
    const response = await fetch("https://api.api-ninjas.com/v1/jokes");
    if (!response.ok) throw new Error("Failed to fetch joke");
    const data = await response.json();
    jokeOutput.innerHTML = `<p>${data[0].joke}</p>`;
  } catch (error) {
    console.error("Error fetching joke:", error);
    document.getElementById("joke-output").innerHTML =
      "<p>Failed to load joke</p>";
  }
}

// Public APIs
async function getPublicApiInfo() {
  try {
    const publicApiOutput = document.getElementById("publicapi-output");
    const response = await fetch("https://api.publicapis.org/random");
    if (!response.ok) throw new Error("Failed to fetch public API info");
    const data = await response.json();
    publicApiOutput.innerHTML = `
      <h3>${data.API}</h3>
      <p>Description: ${data.Description}</p>
      <p>Category: ${data.Category}</p>
    `;
  } catch (error) {
    console.error("Error fetching public API info:", error);
    document.getElementById("publicapi-output").innerHTML =
      "<p>Failed to load public API info</p>";
  }
}
