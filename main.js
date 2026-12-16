async function loadAds() {
    try {
        const response = await fetch("internships.json");

        if (!response.ok) {
            throw new Error("Kunde inte hämta listan.");
        }

        const ads = await response.json();

        if (!Array.isArray(ads) || ads.length === 0) {
            throw new Error("Listan är tom eller har fel format.");
        }
        return ads;
    } catch (error) {
        console.error("Fel vid hämtning:", error);
        throw error;
    }
}

function render() {
  const container = document.getElementById("ads-container");
  const errorMessage = document.getElementById("error-message");

  container.innerHTML = "";
  errorMessage.textContent = state.error || "";

  state.ads.forEach(function (ad) {
    container.appendChild(createCard(ad));
  });
}

    const ads = await response.json();
    console.log(`Antal annonser: ${ads.length}`);

    const adsContainer = document.getElementById("ads-container");
    ads.forEach(function (ad) {
      const adElement = document.createElement("article");

      const title = document.createElement("h2");
      title.textContent = ad.title;

      const company = document.createElement("p");
      company.textContent = "Företag:" + ad.company;

      const city = document.createElement("p");
      city.textContent = "Ort:" + ad.city;

      const deadline = document.createElement("p");
      deadline.textContent = "Sista ansökningsdag är:" + ad.applicationDeadline;

      adElement.append(title, company, city, deadline);
      adsContainer.appendChild(adElement);
    });

    





