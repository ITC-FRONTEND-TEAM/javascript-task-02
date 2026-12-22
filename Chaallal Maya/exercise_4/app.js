import { products } from "./data.js";

const maxPriceInput = document.querySelector("#max-price-input");
const filterBtn = document.querySelector("#filter-submit-btn");
const matchingCount = document.querySelector("#matching-count");
const avgPriceDisplay = document.querySelector("#avg-price-display");
const inStockCount = document.querySelector("#in-stock-count");
const catalogResults = document.querySelector("#catalog-results");

function getCatalogStats(list) {
  const totalCount = list.length;
  const inStockTotal = list.filter((p) => p.inStock).length;
  const avgPrice =
    totalCount === 0
      ? null
      : list.reduce((sum, p) => sum + p.price, 0) / totalCount;

  return { totalCount, avgPrice, inStockTotal };
}

function render() {
  const budget = Number(maxPriceInput.value);
  const filtered = products.filter((product) => product.price <= budget);
  const stats = getCatalogStats(filtered);

  matchingCount.textContent = stats.totalCount;
  avgPriceDisplay.textContent =
    stats.avgPrice !== null ? `$${stats.avgPrice.toFixed(2)}` : "-";
  inStockCount.textContent = stats.inStockTotal;

  catalogResults.innerHTML = "";
  filtered.forEach((product) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${product.title}</span>$${product.price}`;
    catalogResults.appendChild(li);
  });
}

filterBtn.addEventListener("click", render);
render();