const search = document.getElementById("search");
const cards = document.querySelectorAll("[data-nama]");

search?.addEventListener("input", () => {
  const q = search.value.toLowerCase();
  cards.forEach(card => {
    card.style.display =
      card.dataset.nama.includes(q) ? "block" : "none";
  });
});
