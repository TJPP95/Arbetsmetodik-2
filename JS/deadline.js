// Kontrollerar hur många dagar det är kvar till sista ansökningsdag
function checkDeadlines() {
  const ads = document.querySelectorAll("#ads-container article");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  ads.forEach(function (ad) {

    // Kontrollera att annonsen inte redan har fått en markering
    if (ad.classList.contains("deadline-checked")) {
      return;
    }

    // Hitta texten som innehåller sista ansökningsdatum
    const deadlineElement = Array.from(ad.querySelectorAll("p")).find(
      function (paragraph) {
        return paragraph.textContent.includes("Sista ansökningsdag");
      }
    );

    if (!deadlineElement) {
      return;
    }

    // Hämta datumet från annonstexten
    const dateText = deadlineElement.textContent.split(": ").pop();
    const dateParts = dateText.split("-").map(Number);

    const deadline = new Date(
      dateParts[0],
      dateParts[1] - 1,
      dateParts[2]
    );

    deadline.setHours(0, 0, 0, 0);

    // Räkna ut antal dagar kvar
    const difference = deadline.getTime() - today.getTime();
    const daysLeft = Math.round(difference / (1000 * 60 * 60 * 24));

    ad.classList.add("deadline-checked");

    // Skapa markering om ansökningsdatumet närmar sig
    if (daysLeft === 0) {
      createDeadlineMessage(ad, "Sista ansökningsdagen är idag!", "urgent");

    } else if (daysLeft >= 1 && daysLeft <= 3) {
      createDeadlineMessage(ad, "Stänger snart – " + daysLeft + " dagar kvar", "urgent");

    } else if (daysLeft > 3 && daysLeft <= 7) {
      createDeadlineMessage(ad, "Ansökan stänger inom " + daysLeft + " dagar", "warning");
    }
  });
}


// Skapar en markering på annonskortet
function createDeadlineMessage(ad, message, type) {
  const deadlineMessage = document.createElement("p");

  deadlineMessage.className = "deadline-message " + type;
  deadlineMessage.textContent = message;

  ad.appendChild(deadlineMessage);
}


// Kontrollerar annonserna när de visas
function startDeadlineCheck() {
  checkDeadlines();

  const adsContainer = document.getElementById("ads-container");

  if (adsContainer) {
    const observer = new MutationObserver(function () {
      checkDeadlines();
    });

    observer.observe(adsContainer, {
      childList: true
    });
  }
}

startDeadlineCheck();