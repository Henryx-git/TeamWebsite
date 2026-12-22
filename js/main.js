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
    const matchesDiscipline = !discipline.value || card.dataset.discipline.includes(discipline.value);
    card.hidden = !(matchesName && matchesDiscipline);
  });
}

// Only the Athletes page has these boxes
if (search) {
  search.addEventListener("input", filterAthletes);
  discipline.addEventListener("change", filterAthletes);
  const watcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("reveal");
      watcher.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".sport, .spotlight img, .spotlight div, .join h2").forEach((item) => watcher.observe(item));
}