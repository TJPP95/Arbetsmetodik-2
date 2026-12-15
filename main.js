// main.js
let state = {
  internships: []
};

// Fetch internships data from JSON file
fetch("internships.json")
  .then(response => response.json())
  .then(data => {
    state.internships = data;

    console.log("Antal annonser:", state.internships.length);

    render();
    
  });

// State and Render functions for LIA Internship Searcher
function render() {

  const container = document.querySelector("#internship-list");

  container.innerHTML = "";

  state.internships.forEach(internship => {

    const card = document.createElement("article");

    const title = document.createElement("h2");
    title.textContent = internship.title;

    const company = document.createElement("p");
    company.textContent = internship.company;

    const city = document.createElement("p");
    city.textContent = internship.city;

    const deadline = document.createElement("p");
    deadline.textContent = internship.applicationDeadline;

    card.appendChild(title);
    card.appendChild(company);
    card.appendChild(city);
    card.appendChild(deadline);

    container.appendChild(card);
  });
}
