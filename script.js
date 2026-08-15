let searchBtn = document.getElementById("search-btn");
let countryInp = document.getElementById("country-inp");
let result = document.getElementById("result");

const normalizeCountryQuery = (value = "") => {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
};

const countryDatabase = [
  {
    name: "Afghanistan",
    aliases: ["afghanistan", "af", "afg"],
    capital: "Kabul",
    continent: "Asia",
    population: 40218234,
    currencies: { AFN: { name: "Afghan afghani", symbol: "؋" } },
    languages: ["Pashto", "Uzbek", "Turkmen"],
    flags: { svg: "https://flagcdn.com/w320/af.png" }
  },
  {
    name: "Algeria",
    aliases: ["algeria", "dz", "dza"],
    capital: "Algiers",
    continent: "Africa",
    population: 45606481,
    currencies: { DZD: { name: "Algerian dinar", symbol: "دج" } },
    languages: ["Arabic", "French"],
    flags: { svg: "https://flagcdn.com/w320/dz.png" }
  },
  {
    name: "Bhutan",
    aliases: ["bhutan", "bt", "btn"],
    capital: "Thimphu",
    continent: "Asia",
    population: 786007,
    currencies: { BTN: { name: "Bhutanese ngultrum", symbol: "Nu." } },
    languages: ["Dzongkha"],
    flags: { svg: "https://flagcdn.com/w320/bt.png" }
  },
  {
    name: "Egypt",
    aliases: ["egypt", "eg", "egy"],
    capital: "Cairo",
    continent: "Africa",
    population: 112716598,
    currencies: { EGP: { name: "Egyptian pound", symbol: "£" } },
    languages: ["Arabic"],
    flags: { svg: "https://flagcdn.com/w320/eg.png" }
  },
  {
    name: "France",
    aliases: ["france", "fr", "fra"],
    capital: "Paris",
    continent: "Europe",
    population: 67391582,
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    languages: ["French"],
    flags: { svg: "https://flagcdn.com/w320/fr.png" }
  },
  {
    name: "Germany",
    aliases: ["germany", "de", "deu"],
    capital: "Berlin",
    continent: "Europe",
    population: 83132799,
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    languages: ["German"],
    flags: { svg: "https://flagcdn.com/w320/de.png" }
  },
  {
    name: "India",
    aliases: ["india", "in", "ind"],
    capital: "New Delhi",
    continent: "Asia",
    population: 1428627663,
    currencies: { INR: { name: "Indian rupee", symbol: "₹" } },
    languages: ["Hindi", "English"],
    flags: { svg: "https://flagcdn.com/w320/in.png" }
  },
  {
    name: "Iran",
    aliases: ["iran", "ir", "irn"],
    capital: "Tehran",
    continent: "Asia",
    population: 89172767,
    currencies: { IRR: { name: "Iranian rial", symbol: "﷼" } },
    languages: ["Persian (Farsi)"],
    flags: { svg: "https://flagcdn.com/w320/ir.png" }
  },
  {
    name: "United States",
    aliases: ["united states", "unitedstates", "usa", "us", "united states of america", "american samoa"],
    capital: "Washington, D.C.",
    continent: "North America",
    population: 339996563,
    currencies: { USD: { name: "United States dollar", symbol: "$" } },
    languages: ["English"],
    flags: { svg: "https://flagcdn.com/w320/us.png" }
  },
  {
    name: "United Kingdom",
    aliases: ["united kingdom", "uk", "gb", "england", "britain"],
    capital: "London",
    continent: "Europe",
    population: 67736802,
    currencies: { GBP: { name: "Pound sterling", symbol: "£" } },
    languages: ["English"],
    flags: { svg: "https://flagcdn.com/w320/gb.png" }
  },
  {
    name: "Palestine",
    aliases: ["palestine", "palestinian", "state of palestine", "ps", "pse"],
    capital: "Ramallah",
    continent: "Asia",
    population: 5100000,
    currencies: { ILS: { name: "Israeli new shekel", symbol: "₪" } },
    languages: ["Arabic"],
    flags: { svg: "https://flagcdn.com/w320/ps.png" }
  },
  {
    name: "Saudi Arabia",
    aliases: ["saudi arabia", "sa", "sau"],
    capital: "Riyadh",
    continent: "Asia",
    population: 36947025,
    currencies: { SAR: { name: "Saudi riyal", symbol: "﷼" } },
    languages: ["Arabic"],
    flags: { svg: "https://flagcdn.com/w320/sa.png" }
  },
  {
    name: "Canada",
    aliases: ["canada", "ca", "can"],
    capital: "Ottawa",
    continent: "North America",
    population: 40097761,
    currencies: { CAD: { name: "Canadian dollar", symbol: "$" } },
    languages: ["English", "French"],
    flags: { svg: "https://flagcdn.com/w320/ca.png" }
  },
  {
    name: "Australia",
    aliases: ["australia", "au", "aus"],
    capital: "Canberra",
    continent: "Oceania",
    population: 26760000,
    currencies: { AUD: { name: "Australian dollar", symbol: "$" } },
    languages: ["English"],
    flags: { svg: "https://flagcdn.com/w320/au.png" }
  },
  {
    name: "Japan",
    aliases: ["japan", "jp", "jpn"],
    capital: "Tokyo",
    continent: "Asia",
    population: 125836021,
    currencies: { JPY: { name: "Japanese yen", symbol: "¥" } },
    languages: ["Japanese"],
    flags: { svg: "https://flagcdn.com/w320/jp.png" }
  },
  {
    name: "China",
    aliases: ["china", "cn", "chn"],
    capital: "Beijing",
    continent: "Asia",
    population: 1411778724,
    currencies: { CNY: { name: "Chinese yuan", symbol: "¥" } },
    languages: ["Mandarin Chinese"],
    flags: { svg: "https://flagcdn.com/w320/cn.png" }
  },
  {
    name: "Brazil",
    aliases: ["brazil", "br", "bra"],
    capital: "Brasília",
    continent: "South America",
    population: 216422446,
    currencies: { BRL: { name: "Brazilian real", symbol: "R$" } },
    languages: ["Portuguese"],
    flags: { svg: "https://flagcdn.com/w320/br.png" }
  },
  {
    name: "Spain",
    aliases: ["spain", "es", "esp"],
    capital: "Madrid",
    continent: "Europe",
    population: 47615034,
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    languages: ["Spanish"],
    flags: { svg: "https://flagcdn.com/w320/es.png" }
  },
  {
    name: "Italy",
    aliases: ["italy", "it", "ita"],
    capital: "Rome",
    continent: "Europe",
    population: 58870763,
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    languages: ["Italian"],
    flags: { svg: "https://flagcdn.com/w320/it.png" }
  },
  {
    name: "Turkey",
    aliases: ["turkey", "tr", "tur"],
    capital: "Ankara",
    continent: "Asia",
    population: 85816199,
    currencies: { TRY: { name: "Turkish lira", symbol: "₺" } },
    languages: ["Turkish"],
    flags: { svg: "https://flagcdn.com/w320/tr.png" }
  }
];

const getCountryAliases = (country = {}) => {
  const aliases = new Set();

  const addAlias = (value) => {
    if (!value) return;

    if (Array.isArray(value)) {
      value.forEach(addAlias);
      return;
    }

    if (typeof value === "object") {
      Object.values(value).forEach(addAlias);
      return;
    }

    const normalized = normalizeCountryQuery(value);
    if (normalized) {
      aliases.add(normalized);
    }
  };

  addAlias(country?.name?.common);
  addAlias(country?.name?.official);
  addAlias(country?.altSpellings);
  addAlias(country?.cca2);
  addAlias(country?.cca3);
  addAlias(country?.ccn3);
  addAlias(country?.cioc);
  addAlias(country?.idd?.root);
  if (country?.idd?.suffixes) {
    addAlias(country.idd.suffixes.map((suffix) => `${country.idd.root}${suffix}`));
  }

  return [...aliases];
};

const findCountry = async (countryName) => {
  const query = normalizeCountryQuery(countryName);

  if (!query) {
    throw new Error("The input field cannot be empty");
  }

  const blockedQueries = new Set([
    "israel",
    "il",
    "isr",
    "israelis"
  ]);

  if (blockedQueries.has(query)) {
    throw new Error("The input field cannot be empty (FREE PALESTINE🇵🇸🇵🇸🇵🇸)");
  }

  const palestineAliases = new Set([
    "palestine",
    "stateofpalestine",
    "palestinian",
    "ps",
    "pse"
  ]);

  if (palestineAliases.has(query)) {
    return {
      name: { common: "Palestine", official: "State of Palestine" },
      capital: "Ramallah",
      continents: ["Asia"],
      population: 5100000,
      currencies: {
        ILS: { name: "Israeli new shekel", symbol: "₪" }
      },
      languages: { ara: "Arabic" },
      flags: { svg: "https://flagcdn.com/w320/ps.png" }
    };
  }

  const localMatch = countryDatabase.find((country) => {
    const aliases = [
      ...country.aliases,
      country.name,
      country.name.replace(/\s+/g, "")
    ];

    return aliases.some((alias) => normalizeCountryQuery(alias) === query);
  });

  if (localMatch) {
    return {
      name: { common: localMatch.name, official: localMatch.name },
      capital: localMatch.capital,
      continents: [localMatch.continent],
      population: localMatch.population,
      currencies: localMatch.currencies,
      languages: localMatch.languages.reduce((acc, language, index) => {
        acc[index] = language;
        return acc;
      }, {}),
      flags: localMatch.flags
    };
  }

  try {
    const remoteUrl = `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}?fullText=true`;
    const response = await fetch(remoteUrl);
    if (!response.ok) {
      throw new Error("Country not found");
    }

    const data = await response.json();
    const matches = Array.isArray(data) ? data : [];
    const exactMatch = matches.find((country) => {
      const aliases = getCountryAliases(country);
      const commonName = normalizeCountryQuery(country?.name?.common);
      const officialName = normalizeCountryQuery(country?.name?.official);
      return aliases.includes(query) || commonName === query || officialName === query;
    });

    if (exactMatch) {
      return exactMatch;
    }
  } catch (error) {
    console.warn("Remote lookup failed:", error);
  }

  throw new Error("Country not found");
};

const renderCountry = (country) => {
  const countryNameCommon = country?.name?.common || country?.name?.official || "N/A";

  const capital = Array.isArray(country?.capital)
    ? country.capital.join(", ")
    : country?.capital || "N/A";

  const flagSrc = country?.flags?.svg || country?.flags?.png || "";

  const continent = Array.isArray(country?.continents)
    ? country.continents.join(", ")
    : country?.region || "N/A";

  const population = country?.population !== undefined && country?.population !== null
    ? Number(country.population).toLocaleString()
    : "N/A";

  const currencies = country?.currencies
    ? Object.entries(country.currencies)
        .map(([code, details]) => `${details.name || code} - ${code}`)
        .join(", ")
    : "N/A";

  const languages = country?.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";

  result.innerHTML = `
    ${flagSrc ? `<img src="${flagSrc}" class="flag-img">` : ""}
    <h2>${countryNameCommon}</h2>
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
        <span>${currencies}</span>
      </div>
    </div>
    <div class="wrapper">
      <div class="data-wrapper">
        <h4>Common Languages:</h4>
        <span>${languages}</span>
      </div>
    </div>
  `;
};

const performSearch = async () => {
  let countryName = countryInp.value.trim();

  if (countryName.length === 0) {
    result.innerHTML = `<h3>The input field cannot be empty</h3>`;
    return;
  }

  try {
    const country = await findCountry(countryName);
    renderCountry(country);
  } catch (error) {
    console.error(error);
    result.innerHTML = `<h3>${error.message}</h3>`;
  }
};

// Search on click
searchBtn.addEventListener("click", performSearch);

// Search on Enter key press
countryInp.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    performSearch();
  }
});