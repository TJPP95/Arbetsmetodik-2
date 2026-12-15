//State management
const state = {
  internships: []
};

//Load internships from JSON file
async function loadAds() {
  const response = await fetch("internships.json");
  if (!response.ok) {
    throw new Error("Kunde inte läsa internships.json");
  }
  const ads = await response.json();
  console.log(`Antal annonser: ${ads.length}`);
  return ads;
}

loadAds();

//Render internships to the DOM
function render() {
  const container = document.querySelector("#ads-container");

  container.innerHTML = "";

  state.internships.forEach(ad => {
    const article = document.createElement("article");

    article.classList.add("ad-card");

    article.innerHTML = `
      <h2>${ad.title}</h2>
      <p>${ad.company}</p>
      <p>${ad.description}</p>
    `;

    container.appendChild(article);
  });
}

//Initialize the application
async function init() {
  try {
    state.internships = await loadAds();
    render();
  } catch (error) {
    console.error(error);
  }
}

init();