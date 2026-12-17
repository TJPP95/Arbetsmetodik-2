const state = {
  ads: [],
  error: ""
};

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

  adElement.append(title, company, city, deadline, technologies);
  return adElement;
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

  activeAds.forEach(function (ad) {
    container.appendChild(createCard(ad));
  });
}

async function start() {
  try {
    state.ads = await loadAds();
  } catch (error) {
    state.error = "Kunde inte visa annonserna just nu.";
  }
  render();
}

start();