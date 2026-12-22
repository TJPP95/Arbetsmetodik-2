
// Antal annonser som visas per sida
const adsPerPage = 12;

// Håller reda på aktuell sida
let currentPage = 1;

// Sparar senaste filterinställningarna
let lastFilterKey = "";


// Visa annonser med paginering 

function renderPaginatedAds(ads, container, createCard, filterKey) {

  // Kontrollera om filtren eller annonserna har ändrats 
  if (filterKey !== lastFilterKey) {
    currentPage = 1;
    lastFilterKey = filterKey;
  }

  // Räkna ut antal sidor 
  const totalPages = Math.ceil(ads.length / adsPerPage);

  // Säkerställ att aktuell sida finns 
  if (currentPage > totalPages) {
    currentPage = Math.max(1, totalPages);
  }

  // Töm annonscontainern 
  container.innerHTML = "";

  // Räkna ut vilka annonser som ska visas 
  const startIndex = (currentPage - 1) * adsPerPage;
  const endIndex = startIndex + adsPerPage;

  // Hämta annonserna för aktuell sida 
  const adsToShow = ads.slice(startIndex, endIndex);

  // Skapa annonskorten 
  adsToShow.forEach(function (ad) {
    container.appendChild(createCard(ad));
  });

  // Visa sidknappar 
  createPaginationButtons(totalPages, container);
}


//  Skapa sidknappar 

function createPaginationButtons(totalPages, container) {

  // Hitta eller skapa pagineringsbehållaren 
  let pagination = document.getElementById("pagination");

  if (!pagination) {
    pagination = document.createElement("div");
    pagination.id = "pagination";

    container.insertAdjacentElement("afterend", pagination);
  }

  // Töm gamla knappar 
  pagination.innerHTML = "";

  // Dölj pagineringen om den inte behövs 
  if (totalPages <= 1) {
    return;
  }

  // Föregående-knapp 
  const previousButton = document.createElement("button");

  previousButton.textContent = "Föregående";
  previousButton.disabled = currentPage === 1;

  previousButton.addEventListener("click", function () {
    currentPage--;
    render();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

  pagination.appendChild(previousButton);


  // Skapa sidnummer 
  for (let page = 1; page <= totalPages; page++) {

    const pageButton = document.createElement("button");

    pageButton.textContent = page;

    // Markera aktuell sida  
    if (page === currentPage) {
      pageButton.classList.add("active-page");
    }

    pageButton.addEventListener("click", function () {
      currentPage = page;
      render();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
      });


    pagination.appendChild(pageButton);
  }


  // Nästa-knapp  
  const nextButton = document.createElement("button");

  nextButton.textContent = "Nästa";
  nextButton.disabled = currentPage === totalPages;

  nextButton.addEventListener("click", function () {
    currentPage++;
    render();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  pagination.appendChild(nextButton);
}