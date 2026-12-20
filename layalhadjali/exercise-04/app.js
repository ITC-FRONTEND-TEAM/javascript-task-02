import { products } from "./data.js";

const maxPriceInput = document.querySelector("#max-price-input");
const filterBtn = document.querySelector("#filter-submit-btn");
const matchingCountEl = document.querySelector("#matching-count");
const avgPriceEl = document.querySelector("#avg-price-display");
const inStockCountEl = document.querySelector("#in-stock-count");
const resultsEl = document.querySelector("#catalog-results");

function getCatalogStats(list) {
  const totalCount = list.length;
  if (totalCount === 0) {
    return { totalCount: 0, avgPrice: null, inStockTotal: 0 };
  }
  const sum = list.reduce((acc, item) => acc + item.price, 0);
  const avgPrice = Math.round(sum / totalCount);
  const inStockTotal = list.filter(item => item.inStock).length;

  return { totalCount, avgPrice, inStockTotal };
}

function updateDashboard() {
  const budget = Number(maxPriceInput.value);
  const filtered = products.filter(product => product.price <= budget);
  const stats = getCatalogStats(filtered);

  matchingCountEl.textContent = stats.totalCount;
  avgPriceEl.textContent = stats.avgPrice !== null ? `$${stats.avgPrice}` : "-";
  inStockCountEl.textContent = stats.inStockTotal;

  resultsEl.innerHTML = filtered.map(item => `
    <div class="item">
      <span>${item.title}</span>
      <strong>$${item.price}</strong>
    </div>
  `).join("");
}

filterBtn.addEventListener("click", updateDashboard);
updateDashboard();