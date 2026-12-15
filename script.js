const cards = [...document.querySelectorAll(".project-card")];
const searchInput = document.querySelector("#project-search");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");

let activeFilter = "all";

function updateProjects() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  for (const card of cards) {
    const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesSearch = card.dataset.search.includes(searchTerm);
    const isVisible = matchesFilter && matchesSearch;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  }

  resultsCount.textContent = `${visibleCount} ${visibleCount === 1 ? "project" : "projects"}`;
  emptyState.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", updateProjects);

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    for (const filterButton of filterButtons) {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    }

    updateProjects();
  });
}

document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.altKey
  ) {
    event.preventDefault();
    searchInput.focus();
  }

  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    updateProjects();
    searchInput.blur();
  }
});

updateProjects();
