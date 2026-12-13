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