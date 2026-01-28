const searchInput = document.getElementById("search");
const sizeFilter = document.getElementById("filter-ukuran");
const typeFilter = document.getElementById("filter-tipe");

function filterProduk() {
  const search = searchInput.value.toLowerCase();
  const size = sizeFilter.value;
  const type = typeFilter.value;

  document.querySelectorAll("[data-produk]").forEach(card => {
    const nama = card.dataset.nama;
    const ukuran = card.dataset.ukuran;
    const tipe = card.dataset.tipe;

    const matchSearch = nama.includes(search);
    const matchSize = size === "all" || ukuran === size;
    const matchType = type === "all" || tipe === type;

    card.style.display =
      matchSearch && matchSize && matchType ? "block" : "none";
  });
}

searchInput.addEventListener("input", filterProduk);
sizeFilter.addEventListener("change", filterProduk);
typeFilter.addEventListener("change", filterProduk);
