async function loadAds() {
  const errorMessage = document.getElementById("error-message");
  try {
    const response = await fetch("internships.json");
  
    if (!response.ok) {
      throw new Error("Kunde inte läsa internships.json");
    }
    const ads = await response.json();
    console.log(`Antal annonser: ${ads.length}`);

    //Annonser filtreras bort efter att deras sista ansökningsdag har passerat
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const activeAds = ads.filter(function(ad) {
      const deadline = new Date(ad.applicationDeadline);
      deadline.setHours(0, 0, 0, 0);
      return deadline >= today;
    });

    const adsContainer = document.getElementById("ads-container");
    ads.forEach(function (ad) {
      const adElement = document.createElement("article");
      const title = document.createElement("h2");
      title.textContent = ad.title;
      const company = document.createElement("p");
      company.textContet = "Företag:" + ad.company;

      const city = document.createElement("p");
      city.textContent = "Ort:" + ad.city;

      const deadline = document.createElement("p");
      deadline.textContent = "Sista ansökningsdag är:" + ad.applicationDeadline;

      adElement.append(title, company, city, deadline);
      adsContainer.appendChild(adElement);
    });

  } catch (error) {
    errorMessage.textContent = "Det gick inte att hämta annonserna. Försök igen senare.";
    console.error("Fel vid hämtning av annonser:", error);
  }
}
loadAds();