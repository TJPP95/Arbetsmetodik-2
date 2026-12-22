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

function getActiveAds() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return state.ads.filter(function (ad) {
    const deadline = new Date(ad.applicationDeadline);
    deadline.setHours(0, 0, 0, 0);

    return deadline >= today;
  });
}

function getTechnologyCounts() {
  const counts = {};

  getActiveAds().forEach(function (ad) {
    ad.technologies.forEach(function (technology) {
      counts[technology] = (counts[technology] || 0) + 1;
    });
  });

  return Object.keys(counts)
    .map(function (name) {
      return { name: name, count: counts[name] };
    })
    .sort(function (a, b) {
      return b.count - a.count || a.name.localeCompare(b.name);
    });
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

  technologies.forEach(function (item) {
    const technology = item.name;
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = technology;
    checkbox.checked = state.selectedTechnologies.includes(technology);

    checkbox.addEventListener("change", function () {
      if (checkbox.checked) {
        state.selectedTechnologies.push(technology);
      } else {
        state.selectedTechnologies = state.selectedTechnologies.filter(function (selected) {
          return selected !== technology;
        });
      }
      saveFilterSettings();
      render();
    });

    label.append(checkbox, technology + " (" + item.count + ")");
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
  select.value = state.selectedWeeks;

  select.addEventListener("change", function () {
    state.selectedWeeks = select.value;
    saveFilterSettings();
    render();
  });
  return select;
}

function createFilterDropdown(title, content, placeholder) {
  const group = document.createElement("div");
  group.className = "filter-group";

  const label = document.createElement("span");
  label.className = "filter-label";
  label.textContent = title;

  const dropdown = document.createElement("details");
  dropdown.className = "filter-dropdown";

  const summary = document.createElement("summary");
  summary.textContent = placeholder;

  const body = document.createElement("div");
  body.className = "filter-body";
  body.append(content);

  dropdown.append(summary, body);
  group.append(label, dropdown);
  return group;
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
    selectedTechnologies: state.selectedTechnologies,
    selectedWeeks: state.selectedWeeks
  };

  localStorage.setItem("liaFilterSettings", JSON.stringify(settings));
}

function loadFilterSettings() {
  try {
    const savedSettings = localStorage.getItem("liaFilterSettings");
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      state.position = settings.position || "";
      state.maxDistance = Number(settings.maxDistance) || 10;
      state.selectedTechnologies = Array.isArray(settings.selectedTechnologies)
        ? settings.selectedTechnologies
        : [];
      state.selectedWeeks = settings.selectedWeeks || "";
      state.userLocation = getLocationByCity(state.position);
    }
  } catch (error) {
    console.error("Kunde inte läsa sparade filter:", error);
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

  const topRow = document.createElement("div");
  topRow.className = "filter-row";
  topRow.append(createDistanceFilter(), createPositionInput(), createClearButton());

  const bottomRow = document.createElement("div");
  bottomRow.className = "filter-row";
  bottomRow.append(
    createFilterDropdown("Tekniker", createTechnologyFilter(getTechnologyCounts()), "Välj tekniker"),
    createFilterDropdown("Längd på LIA", createWeeksFilter(getAllWeeks(state.ads)), "Välj längd"),
    createOwnPlaceForm()
  );

  filters.append(topRow, bottomRow, resultsCount);

  return filters;
}

// Tar bort sparade filter från localStorage
function removeFilterSettings() {
  localStorage.removeItem("liaFilterSettings");
}


// Nollställer alla filter
function resetFilters() {

  // Återställer standardinställningarna
  state.selectedTechnologies = [];
  state.selectedWeeks = "";
  state.position = "";
  state.maxDistance = 10;
  state.userLocation = null;

  // Avmarkerar alla valda tekniker
  document.querySelectorAll("#technology-list input").forEach(function (input) {
    input.checked = false;
  });

  // Återställer värdena i användargränssnittet
  document.getElementById("weeks-filter").value = "";
  document.getElementById("position-input").value = "";
  document.getElementById("max-distance").value = "10";

  // Tar bort sparade filter
  removeFilterSettings();

  // Uppdaterar annonslistan
  render();
}

// Skapar knappen för att rensa filter
function createClearButton() {

  const button = document.createElement("button");

  button.type = "button";
  button.id = "clear-filters";
  button.textContent = "Rensa filter";

  button.addEventListener("click", function () {
    resetFilters();
  });

  return button;
}

function saveOwnAds() {
  const ownAds = state.ads.filter(function (ad) {
    return ad.isOwn;
  });
  localStorage.setItem("ownAds", JSON.stringify(ownAds));
}

function loadOwnAds() {
  try {
    const saved = JSON.parse(localStorage.getItem("ownAds"));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function createOwnPlaceForm() {
  const wrapper = document.createElement("details");
  wrapper.id = "own-place";

  const summary = document.createElement("summary");
  summary.textContent = "Lägg till egen LIA-plats";

  const form = document.createElement("form");
  form.id = "own-place-form";

  const fields = [
    { id: "own-title", label: "Titel", type: "text", required: true },
    { id: "own-company", label: "Företag", type: "text", required: true },
    { id: "own-city", label: "Ort", type: "text", required: true },
    { id: "own-deadline", label: "Sista ansökningsdag", type: "date", required: true },
    { id: "own-technologies", label: "Tekniker (separera med komma)", type: "text" },
    { id: "own-description", label: "Beskrivning", type: "text" },
    { id: "own-start", label: "Startdatum", type: "date" },
    { id: "own-contact-name", label: "Kontaktperson", type: "text" },
    { id: "own-contact-email", label: "Kontakt e-post", type: "email" },
  ];

  const hint = document.createElement("p");
  hint.id = "own-place-hint";
  hint.textContent = "* Obligatoriskt fält";
  form.append(hint);

  fields.forEach(function (field) {
    const label = document.createElement("label");
    label.htmlFor = field.id;
    label.textContent = field.label;

    if (field.required) {
      const star = document.createElement("span");
      star.className = "required-star";
      star.textContent = " *";
      label.append(star);
    }

    const input = document.createElement("input");
    input.id = field.id;
    input.type = field.type;

    if (field.required) {
      input.setAttribute("aria-required", "true");
    }

    const group = document.createElement("div");
    group.className = "own-place-field";
    group.append(label, input);
    form.append(group);
  });

  const weeksLabel = document.createElement("label");
  weeksLabel.htmlFor = "own-weeks";
  weeksLabel.textContent = "Längd på LIA";

  const weeksSelect = document.createElement("select");
  weeksSelect.id = "own-weeks";
  [8, 10, 12].forEach(function (week) {
    const option = document.createElement("option");
    option.value = week;
    option.textContent = week + " veckor";
    weeksSelect.append(option);
  });

  const submit = document.createElement("button");
  submit.type = "submit";
  submit.textContent = "Lägg till";

  const message = document.createElement("p");
  message.id = "own-place-message";

  const weeksGroup = document.createElement("div");
  weeksGroup.className = "own-place-field";
  weeksGroup.append(weeksLabel, weeksSelect);

  form.append(weeksGroup, submit, message);

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = document.getElementById("own-title").value.trim();
    const company = document.getElementById("own-company").value.trim();
    const city = document.getElementById("own-city").value.trim();
    const deadline = document.getElementById("own-deadline").value;
    const weeks = Number(document.getElementById("own-weeks").value);
    const description = document.getElementById("own-description").value.trim();
    const startDate = document.getElementById("own-start").value;
    const contactName = document.getElementById("own-contact-name").value.trim();
    const contactEmail = document.getElementById("own-contact-email").value.trim();
    const knownTechnologies = {};
    state.ads.forEach(function (ad) {
      ad.technologies.forEach(function (technology) {
        knownTechnologies[technology.toLowerCase()] = technology;
      });
    });

    const technologies = document
      .getElementById("own-technologies")
      .value.split(",")
      .map(function (technology) {
        const clean = technology.trim();
        return knownTechnologies[clean.toLowerCase()] || clean;
      })
      .filter(function (technology) {
        return technology !== "";
      });

    if (title === "" || company === "" || city === "" || deadline === "") {
      message.textContent = "Fyll i alla fält som är markerade med *.";
      return;
    }

    const today = new Date().toISOString().slice(0, 10);

    if (deadline < today) {
      message.textContent = "Sista ansökningsdag kan inte vara i det förflutna.";
      return;
    }

    const newAd = {
      id: Date.now(),
      isOwn: true,
      title: title,
      company: company,
      city: city,
      location: getLocationByCity(city),
      remote: false,
      technologies: technologies,
      description: description || "Egen tillagd LIA-plats.",
      weeks: weeks,
      startDate: startDate || "Ej angivet",
      applicationDeadline: deadline,
      postedDate: today,
      contact: {
        name: contactName || "Egen annons",
        email: contactEmail || "ej angiven",
      },
    };

    state.ads.unshift(newAd);
    saveOwnAds();
    form.reset();
    message.textContent = "Din LIA-plats är tillagd.";
    render();
    wrapper.open = false;
  });

  document.addEventListener("click", function (event) {
    if (wrapper.open && !wrapper.contains(event.target)) {
      wrapper.open = false;
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      wrapper.open = false;
    }
  });

  wrapper.addEventListener("toggle", function () {
    if (!wrapper.open) {
      message.textContent = "";
    }
  });
  wrapper.append(summary, form);
  return wrapper;
}

function createCard(ad) {
  const adElement = document.createElement("article");
  adElement.dataset.adId = ad.id;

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
  if (ad.isOwn) {
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-own-ad";
    removeButton.textContent = "Ta bort";

    removeButton.addEventListener("click", function () {
      state.ads = state.ads.filter(function (item) {
        return item.id !== ad.id;
      });
      saveOwnAds();
      favorites = favorites.filter(function (id) {
        return id !== ad.id;
      });
      saveFavorites();
      render();
      renderFavorites();
    });

    adElement.append(removeButton);
  }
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

  const activeAds = getActiveAds();

  const filteredAds = activeAds
    .filter(matchesTechnologies)
    .filter(matchesWeeks)
    .filter(matchesDistance);

  const resultsCount = document.getElementById("results-count");

  if (resultsCount) {
    resultsCount.textContent = filteredAds.length + " matchande annonser";
  }

  // Skapa en nyckel som känner av ändrade filter
  const filterKey = JSON.stringify({
    technologies: state.selectedTechnologies,
    weeks: state.selectedWeeks,
    position: state.position,
    distance: state.maxDistance,
    ads: filteredAds.map(function (ad) {
      return ad.id;
    })
  });

  // Visa annonser med paginering
  renderPaginatedAds(
    filteredAds,
    container,
    createCard,
    filterKey
  );

  addFavoriteButtons();
}

async function start() {
  try {
    state.ads = await loadAds();

    state.ads = loadOwnAds().concat(state.ads);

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
