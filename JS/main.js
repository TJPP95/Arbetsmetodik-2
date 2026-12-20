const state = {
  ads: [],
  error: "",
  selectedTechnologies: [],
  selectedWeeks: "",
  position: "",
  maxDistance: 10,
  userLocation: null,
};

function distanceInKm(from, to) {
  const earthRadiusKm = 6371;
  const toRadians = degrees => degrees * Math.PI / 180;

  const deltaLat = toRadians(to.lat - from.lat);
  const deltaLng = toRadians(to.lng - from.lng);

  const a = Math.sin(deltaLat / 2) ** 2
    + Math.cos(toRadians(from.lat)) * Math.cos(toRadians(to.lat)) * Math.sin(deltaLng / 2) ** 2;

  return 2 * earthRadiusKm * Math.asin(Math.sqrt(a));
}

async function loadAds() {
  try {
    const response = await fetch("internships.json");

    if (!response.ok) {
      throw new Error("Kunde inte hämta listan.");
    }

    const ads = await response.json();

    if (!Array.isArray(ads)) {
      throw new Error("Datan har fel format.");
    }
    return ads;
  } catch (error) {
    console.error("Fel vid hämtning:", error);
    throw error;
  }
}

function getAllTechnologies(ads) {
  const technologies = [];
  ads.forEach(function (ad) {
    ad.technologies.forEach(function (technology) {
      if (!technologies.includes(technology)) {
        technologies.push(technology);
      }
    });
  });

  return technologies.sort();
}

function createTechnologyFilter(technologies) {
  const list = document.createElement("div");
  list.id = "technology-list";

  technologies.forEach(function (technology) {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = technology;

    checkbox.addEventListener("change", function () {
      if (checkbox.checked) {
        state.selectedTechnologies.push(technology);
      } else {
        state.selectedTechnologies = state.selectedTechnologies.filter(function (selected) {
          return selected !== technology;
        });
      }

      render();
    });

    label.append(checkbox, technology);
    list.append(label);
  });

  return list;
}

function getAllWeeks(ads) {
  const weeks = [];
  ads.forEach(function (ad) {
    if (!weeks.includes(ad.weeks)) {
      weeks.push(ad.weeks);
    }
  });

  return weeks.sort(function (a, b) {
    return a - b;
  });
}

function createWeeksFilter(weeks) {
  const select = document.createElement("select");
  select.id = "weeks-filter";

  const allOption = document.createElement("option");
  allOption.value = "";
  allOption.textContent = "Alla";
  select.append(allOption);

  weeks.forEach(function (week) {
    const option = document.createElement("option");
    option.value = week;
    option.textContent = week + " veckor";
    select.append(option);
  });

  select.addEventListener("change", function () {
    state.selectedWeeks = select.value;
    render();
  });

  return select;
}

function createFilterDropdown(title, content) {
  const dropdown = document.createElement("details");
  dropdown.className = "filter-dropdown";

  const summary = document.createElement("summary");
  summary.textContent = title;

  const body = document.createElement("div");
  body.className = "filter-body";
  body.append(content);

  dropdown.append(summary, body);
  return dropdown;
}

function getLocationByCity(city) {
  const matchingAd = state.ads.find(function (ad) {
    return ad.city.toLowerCase() === city.toLowerCase() && ad.location;
  });

  return matchingAd ? matchingAd.location : null;
}

function saveFilterSettings() {
  const settings = {
    position: state.position,
    maxDistance: state.maxDistance,
  };
    
  localStorage.setItem("liaFilterSettings", JSON.stringify(settings));
}

function loadFilterSettings() {
  const savedSettings = localStorage.getItem("liaFilterSettings");

  if (savedSettings) {
    const settings = JSON.parse(savedSettings);

    state.position = settings.position || "";
    state.maxDistance = Number(settings.maxDistance) || 10;
    state.userLocation = getLocationByCity(state.position);
  
  }
}


function createPositionInput() {
  const container = document.createElement("div");
  container.id = "position-filter";

 const inputWrapper = document.createElement("div");
inputWrapper.className = "position-input-wrapper";

const icon = document.createElement("span");
icon.className = "location-icon";
icon.textContent = "📍";
  
  const input = document.createElement("input");
  input.type = "text";
  input.id = "position-input";
  input.placeholder = "Skriv eller välj  ort";
  input.value = state.position;
  input.setAttribute("list", "position-suggestions");

  const datalist = document.createElement("datalist");
  datalist.id = "position-suggestions";

  const cities = [
    "Eskilstuna",
    "Västerås",
    "Stockholm",
    "Helsingborg",
    "Lund",
    "Umeå",
    "Jönköping",
    "Karlstad",
    "Malmö",
    "Uppsala",
    "Örebro",
    "Norrköping",
    "Sundsvall",
    "Luleå",
    "Mölndal",
    "Växjö",
    "Göteborg",
    "Halmstad",
    "Gävle",
    "Falun",
    "Skövde",
    "Kalmar",
    "Trollhättan",
    "Nacka",
    "Borås",
    "Södertälje",
    "Lidingö",
    "Ystad",
    "Kristianstad",
    "Östersund",
    "Solna",
    "Visby",
    "Kista",
    "Landskrona",
  ];

  cities.forEach(function (city) {
    const option = document.createElement("option");
    option.value = city;
    datalist.append(option);
  });

  input.addEventListener("input", function () {
    state.position = input.value.trim();
    state.userLocation = getLocationByCity(state.position);

    saveFilterSettings();
    render();
    });
  
  inputWrapper.append(icon, input);
  container.append(inputWrapper, datalist);
  return container;
}

function createDistanceFilter() {
  const container = document.createElement("div");
  container.id = "distance-filter";

  const label = document.createElement("label");
  label.textContent = "Max pendlingsavstånd:";
  label.htmlFor = "max-distance";

  const select = document.createElement("select");
  select.id = "max-distance";

  const distances = [10, 25, 50, 100];
  
  distances.forEach(function (distance) {
    const option = document.createElement("option");
    option.value = distance;
    option.textContent = distance + " km";

    if (distance === state.maxDistance) {
      option.selected = true;
    }

    select.append(option);
  });

  select.addEventListener("change", function () {
    state.maxDistance = Number(select.value);

    saveFilterSettings();
    render();
  });

  container.append(label, select);
  return container;
}

function createFilters() {
  const filters = document.createElement("section");
  filters.id = "filters";

  const resultsCount = document.createElement("p");
  resultsCount.id = "results-count";

  filters.append(
    createDistanceFilter(),
    createPositionInput(),
    createFilterDropdown("Tekniker", createTechnologyFilter(getAllTechnologies(state.ads))),
    createFilterDropdown("Längd på LIA", createWeeksFilter(getAllWeeks(state.ads))),
    createClearButton(),
    resultsCount
  );

  return filters;
}

function createClearButton() {
  const button = document.createElement("button");
  button.type = "button";
  button.id = "clear-filters";
  button.textContent = "Rensa filter";

  button.addEventListener("click", function () {
    state.selectedTechnologies = [];
    state.selectedWeeks = "";
    state.position = "";
    state.maxDistance = 10;
    state.userLocation = null;

    document.querySelectorAll("#technology-list input").forEach(function (input) {
      input.checked = false;
    });

    document.getElementById("weeks-filter").value = "";
    document.getElementById("position-input").value = "";
    document.getElementById("max-distance").value = "10";
    saveFilterSettings();
    render();
  });

  return button;
}

function createCard(ad) {
  const adElement = document.createElement("article");

  const title = document.createElement("h2");
  title.textContent = ad.title;

  const company = document.createElement("p");
  company.textContent = "Företag: " + ad.company;

  const city = document.createElement("p");
  city.textContent = "Ort: " + ad.city;

  const deadline = document.createElement("p");
  deadline.textContent = "Sista ansökningsdag är: " + ad.applicationDeadline;

  const technologies = document.createElement("p");
  technologies.textContent = "Tekniker: " + ad.technologies.join(", "); 

  const details = document.createElement("details");

  const summary = document.createElement("summary");
  summary.textContent = "Visa mer";

  const description = document.createElement("p");
  description.textContent = ad.description;

  const weeks = document.createElement("p");
  weeks.textContent = "Antal veckor: " + ad.weeks;

  const startDate = document.createElement("p");
  startDate.textContent = "Startdatum: " + ad.startDate;

  const contact = document.createElement("p");
  contact.textContent = "Kontakt: " + ad.contact.name + ", " + ad.contact.email;

  details.append(summary, description, weeks, startDate, contact); 

  adElement.append(title, company, city, deadline, technologies, details);
  return adElement;
}

function matchesTechnologies(ad) {
  if (state.selectedTechnologies.length === 0) {
    return true;
  }

  return ad.technologies.some(function (technology) {
    return state.selectedTechnologies.includes(technology);
  });
}

function matchesWeeks(ad) {
  if (state.selectedWeeks === "") {
    return true;
  }

  return ad.weeks === Number(state.selectedWeeks);
}

function matchesDistance(ad) {
  if (ad.remote === true) {
    return true;
  }

  if (!state.userLocation) {
    return true;
  }

  if (!ad.location) {
    return false;
  }

  const distance = distanceInKm(state.userLocation, ad.location);

  return distance <= state.maxDistance;
}

function render() {
  const container = document.getElementById("ads-container");
  const errorMessage = document.getElementById("error-message");

  container.innerHTML = "";
  errorMessage.textContent = state.error || "";

  const today = new Date();
  today.setHours(0, 0, 0, 0);
    const activeAds = state.ads.filter(function (ad){
      const deadline = new Date(ad.applicationDeadline)
      deadline.setHours(0, 0, 0, 0); 
      
      return deadline >= today;
  });

  const filteredAds = activeAds
    .filter(matchesTechnologies)
    .filter(matchesWeeks)
    .filter(matchesDistance);
  
  const resultsCount = document.getElementById("results-count");

  if (resultsCount) {
    resultsCount.textContent = filteredAds.length + " matchande annonser";
  }

  filteredAds.forEach(function (ad) {
    container.appendChild(createCard(ad));
  });

  addFavoriteButtons();
}

async function start() {
  try {
    state.ads = await loadAds();

    loadFilterSettings();

    renderFavorites();

    document.getElementById("ads-container").before(createFilters());

  } catch (error) {
    state.error = "Kunde inte visa annonserna just nu.";
  }

  render();
}

function closeFilters(except) {
  document.querySelectorAll(".filter-dropdown").forEach(function (dropdown) {
    if (dropdown !== except) {
      dropdown.open = false;
    }
  });
}

function setupFilterClosing() {
  // Stäng alla filterrutor vid klick utanför
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".filter-dropdown")) {
      closeFilters();
    }
  });

  // Stäng alla filterrutor med Escape
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeFilters();
    }
  });

  // Stäng den andra rutan när en ny öppnas
  document.addEventListener("toggle", function (event) {
    if (event.target.classList.contains("filter-dropdown") && event.target.open) {
      closeFilters(event.target);
    }
  }, true);

  // Stäng Längd på LIA när ett värde valts
  document.addEventListener("change", function (event) {
    if (event.target.id === "weeks-filter") {
      closeFilters();
    }
  });
}

setupFilterClosing();

start();
