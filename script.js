// =========================
// Part 1: Get Elements from the Page
// =========================
let searchBtn = document.getElementById("search-btn");
let countryInp = document.getElementById("country-inp");
let result = document.getElementById("result");

// =========================
// Part 2: Handle Button Click
// =========================
searchBtn.addEventListener("click", () => {
  let countryName = countryInp.value.trim().toLowerCase();

  // Check if input is empty
  if (countryName.length === 0) {
    result.innerHTML = `<h3>The input field cannot be empty</h3>`;
    return;
  }

  // =========================
  // Part 3: Build API URL (Using Stable CDN Mirror) and Fetch Data
  // =========================
  // Using a highly reliable CDN fallback that contains all country data
  let finalURL = `https://cdn.jsdelivr.net/npm/world-countries@4.0.0/dist/countries.json`;

  console.log("Fetching from reliable CDN..."); // Debugging

  fetch(finalURL)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network error occurred");
      }
      return response.json();
    })

    // =========================
    // Part 4: Process, Filter and Organize Country Data
    // =========================
    .then((data) => {
      // Filter the array to find the country by common name, official name, or 3-letter code (like USA, EGY)
      let country = data.find(
        (c) =>
          c.name.common.toLowerCase() === countryName ||
          c.name.official.toLowerCase() === countryName ||
          c.cca3.toLowerCase() === countryName ||
          (c.altSpellings && c.altSpellings.some(alt => alt.toLowerCase() === countryName))
      );

      // If country is not found in the JSON list
      if (!country) {
        throw new Error("Country not found");
      }

      // Extracting data safely and fixing the Flag URL issue
      // The dataset uses cca2 (2-letter code) lowercased for reliable flag CDN links
      let countryCode2 = country.cca2 ? country.cca2.toLowerCase() : "";
      let flag = countryCode2 ? `https://flagcdn.com/w320/${countryCode2}.png` : "";
      
      let name = country.name?.common || "N/A";
      let capital = country.capital?.[0] || "N/A";
      let continent = country.region || "N/A"; 
      let population = country.population?.toLocaleString() || "N/A";

      // Handle Currencies safely
      let currencyKey = Object.keys(country.currencies || {})[0];
      let currency = currencyKey
        ? `${country.currencies[currencyKey].name} - ${currencyKey}`
        : "N/A";

      // Handle Languages safely
      let languages = country.languages
        ? Object.values(country.languages).join(", ")
        : "N/A";

      // =========================
      // Part 5: Display the Result on the Page
      // =========================
      result.innerHTML = `
        <img src="${flag}" class="flag-img" alt="Flag of ${name}" />
        <h2>${name}</h2>

        <div class="wrapper">
          <div class="data-wrapper">
            <h4>Capital:</h4>
            <span>${capital}</span>
          </div>
        </div>

        <div class="wrapper">
          <div class="data-wrapper">
            <h4>Continent:</h4>
            <span>${continent}</span>
          </div>
        </div>

        <div class="wrapper">
          <div class="data-wrapper">
            <h4>Population:</h4>
            <span>${population}</span>
          </div>
        </div>

        <div class="wrapper">
          <div class="data-wrapper">
            <h4>Currency:</h4>
            <span>${currency}</span>
          </div>
        </div>

        <div class="wrapper">
          <div class="data-wrapper">
            <h4>Common Languages:</h4>
            <span>${languages}</span>
          </div>
        </div>
      `;
    })

    // =========================
    // Part 6: Handle Errors Gracefully
    // =========================
    .catch((error) => {
      console.error(error); // Show error in the console for debugging
      
      if (error.message === "Country not found") {
        result.innerHTML = `<h3>Please enter a valid country name or abbreviation (e.g., USA).</h3>`;
      } else {
        result.innerHTML = `<h3>Server error or network issue. Please try again later.</h3>`;
      }
    });
});