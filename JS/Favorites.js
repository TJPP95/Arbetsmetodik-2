
// Hämtar sparade favoriter från localStorage
let favorites = [];

try {
  const savedFavorites = JSON.parse(localStorage.getItem("favorites"));
  favorites = Array.isArray(savedFavorites) ? savedFavorites : [];
} catch (error) {
  console.error("Kunde inte läsa sparade favoriter:", error);
}


// Sparar favoriter i localStorage
function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}


// Kontrollerar om en annons är favorit
function isFavorite(id) {
  return favorites.includes(id);
}


// Lägger till eller tar bort en favorit
function toggleFavorite(ad) {

  if (isFavorite(ad.id)) {
    favorites = favorites.filter(function (id) {
      return id !== ad.id;
    });
  } else {
    favorites.push(ad.id);
  }

  saveFavorites();
  renderFavorites();
  updateFavoriteButtons();
}


// Hämtar annonser som visas just nu
function getVisibleAds() {

  if (typeof state === "undefined") {
    return [];
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const activeAds = state.ads.filter(function (ad) {
    const deadline = new Date(ad.applicationDeadline);
    deadline.setHours(0, 0, 0, 0);

    return deadline >= today;
  });

  return activeAds.filter(matchesTechnologies).filter(matchesWeeks);
}


// Skapar favoritknappar på annonskorten// 

function addFavoriteButtons() {

  const container = document.getElementById("ads-container");

  if (!container) return;

  const cards = container.querySelectorAll("article");

  cards.forEach(function (card) {

    if (card.querySelector(".favorite-button")) return;

    const adId = card.dataset.adId;

    const ad = state.ads.find(function (item) {
      return String(item.id) === String(adId);
    });

    if (!ad) return;

    const button = document.createElement("button");

    button.className = "favorite-button";
    button.type = "button";

    button.addEventListener("click", function () {
      toggleFavorite(ad);
    });

    card.prepend(button);
  });

  updateFavoriteButtons();
}


// Uppdaterar hjärtknapparna
function updateFavoriteButtons() {

  const container = document.getElementById("ads-container");

  if (!container) return;

  const cards = container.querySelectorAll("article");

  cards.forEach(function (card) {

    const button = card.querySelector(".favorite-button");

    if (!button) return;

    const adId = card.dataset.adId;

    const ad = state.ads.find(function (item) {

      return String(item.id) === String(adId);
    });

    if (!ad) return;

    button.textContent = isFavorite(ad.id) ? "♥" : "♡";

    button.setAttribute(
      "aria-label",
      isFavorite(ad.id)
        ? "Ta bort från favoriter"
        : "Lägg till i favoriter"
    );

    button.setAttribute(
      "aria-pressed",
      isFavorite(ad.id)
    );
  });
}


// Skapar en separat favoritmeny
function createFavoritesSection() {

  const wrapper = document.createElement("div");
  wrapper.id = "favorites-menu";

  // Knappen som öppnar favoritmenyn
  const toggleButton = document.createElement("button");
  toggleButton.id = "favorites-toggle";
  toggleButton.type = "button";

  toggleButton.setAttribute("aria-expanded", "false");
  toggleButton.setAttribute("aria-label", "Öppna favoriter");

  const heart = document.createElement("span");
  heart.textContent = "♡";

  const count = document.createElement("span");
  count.id = "favorites-count";

  toggleButton.append(heart, count);

  // Själva favoritpanelen
  const panel = document.createElement("div");
  panel.id = "favorites-panel";
  panel.hidden = true;

  const heading = document.createElement("h2");
  heading.textContent = "♥ Mina favoriter";

  const list = document.createElement("div");
  list.id = "favorites-list";

  panel.append(heading, list);
  wrapper.append(toggleButton, panel);

  document.body.append(wrapper);

  // Öppnar och stänger menyn
  toggleButton.addEventListener("click", function () {

    panel.hidden = !panel.hidden;

    toggleButton.setAttribute(
      "aria-expanded",
      String(!panel.hidden)
    );
  });

  // Stänger menyn vid klick utanför
  document.addEventListener("click", function (event) {

    if (!wrapper.contains(event.target)) {
      panel.hidden = true;

      toggleButton.setAttribute(
        "aria-expanded",
        "false"
      );
    }
  });

  // Stänger menyn med Escape
  document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
      panel.hidden = true;
      toggleButton.setAttribute(
        "aria-expanded",
        "false"
      );
    }
  });

  updateFavoritesCount();
}


// Visar sparade favoriter
function renderFavorites() {

  const list = document.getElementById("favorites-list");

  if (!list) return;

  list.replaceChildren();

  const savedAds = state.ads.filter(function (ad) {
    return isFavorite(ad.id);
  });

  if (savedAds.length === 0) {

    const message = document.createElement("p");
    message.textContent = "Du har inga sparade favoriter ännu.";

    list.append(message);

    updateFavoritesCount();
    return;
  }

  savedAds.forEach(function (ad) {

    const item = document.createElement("div");
    item.className = "favorite-item";

    const title = document.createElement("h3");
    title.textContent = ad.title;

    const company = document.createElement("p");
    company.textContent = "Företag: " + ad.company;

    const city = document.createElement("p");
    city.textContent = "Ort: " + ad.city;

    // Knapp för att komma till annonsen
    const showButton = document.createElement("button");

    showButton.textContent = "Visa annons";
    showButton.type = "button";

    showButton.addEventListener("click", function () {

      // Hämtar annonser som matchar filtren
      const visibleAds = getVisibleAds().filter(matchesDistance);

      // Hittar annonsens plats i listan
      const adIndex = visibleAds.findIndex(function (item) {
        return String(item.id) === String(ad.id);
      });

      // Kontrollerar att annonsen finns
      if (adIndex === -1) {
        alert("Annonsen visas inte just nu. Kontrollera dina filter.");
        return;
      }

      // Räknar ut vilken sida annonsen finns på
      currentPage = Math.floor(adIndex / adsPerPage) + 1;

      // Uppdaterar annonslistan
      render();

      // Väntar tills annonskorten har uppdaterats
      requestAnimationFrame(function () {

        const matchingCard = document.querySelector(
          '#ads-container article[data-ad-id="' + ad.id + '"]'
        );

        if (matchingCard) {

          // Öppnar annonsens information
          const details = matchingCard.querySelector("details");

          if (details) {
            details.open = true;
          }

          // Rullar till annonsen
          matchingCard.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        }

      });

      // Stänger favoritmenyn
      const panel = document.getElementById("favorites-panel");
      const toggleButton = document.getElementById("favorites-toggle");

      if (panel && toggleButton) {
        panel.hidden = true;
        toggleButton.setAttribute("aria-expanded", "false");
      }
    });

    // Knapp för att ta bort favorit
    const removeButton = document.createElement("button");
    removeButton.textContent = "Ta bort";
    removeButton.type = "button";

    removeButton.addEventListener("click", function () {
      toggleFavorite(ad);
    });

    item.append(title, company, city, showButton, removeButton);

    list.append(item);

  });

  updateFavoritesCount();
}


// Uppdaterar antalet sparade favoriter
function updateFavoritesCount() {

  const count = document.getElementById("favorites-count");
  const toggleButton = document.getElementById("favorites-toggle");

  if (!count || !toggleButton) return;

  count.textContent = favorites.length;

  const heart = toggleButton.querySelector("span");

  heart.textContent = favorites.length > 0 ? "♥" : "♡";

  toggleButton.setAttribute(
    "aria-label",
    "Mina favoriter, " + favorites.length + " sparade annonser"
  );
}


// Startar favoritfunktionen
function startFavorites() {

  createFavoritesSection();

  renderFavorites();

  addFavoriteButtons();
}


// Startar funktionen
startFavorites();
