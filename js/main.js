const menuButton = document.querySelector(".menu-button");
const menu = document.getElementById("menu");

// Each click opens or closes the menu
menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});
const search = document.getElementById("search");
const discipline = document.getElementById("discipline");

function filterAthletes() {
  document.querySelectorAll(".athlete").forEach((card) => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    const matchesName = name.includes(search.value.toLowerCase());
    const matchesDiscipline = !discipline.value || card.dataset.discipline === discipline.value;
    card.hidden = !(matchesName && matchesDiscipline);
  });
}

// Only the Athletes page has these boxes
if (search) {
  search.addEventListener("input", filterAthletes);
  discipline.addEventListener("change", filterAthletes);
}