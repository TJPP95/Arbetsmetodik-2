async function loadAds() {
  const errorMessage = document.getElementById("error-message");
  try {
    const response = await fetch("internships.json");
  
    if (!response.ok) {
      throw new Error("Kunde inte läsa internships.json");
    }
    const ads = await response.json();
    console.log(`Antal annonser: ${ads.length}`);
    return ads;

  } catch (error) {
    errorMessage.textContent = "Det gick inte att hämta annonserna. Försök igen senare.";
    console.error("Fel vid hämtning av annonser:", error);
  }
}
loadAds();