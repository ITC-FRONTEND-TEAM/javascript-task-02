import { products } from "./data.js";

const maxPriceInput = document.querySelector("#max-price-input");
const filterBtn = document.querySelector("#filter-submit-btn");
const matchingCount = document.querySelector("#matching-count");
const avgPriceDisplay = document.querySelector("#avg-price-display");
const inStockCount = document.querySelector("#in-stock-count");
const catalogResults = document.querySelector("#catalog-results");

function getCatalogStats(list) {
  const totalCount = list.length;

  let avgPrice = null;
  if (totalCount > 0) {
    let sum = 0;
    for (const item of list) {
      sum += item.price;
    }
    avgPrice = Math.round(sum / totalCount);
  }

  const inStockTotal = list.filter(
    (item) => item.inStock === true && item.stock > 0,
  ).length;

  return { totalCount, avgPrice, inStockTotal };
}

function updateDashboard() {
  const budget = Number(maxPriceInput.value);
  const filtered = products.filter((product) => product.price <= budget);
  const stats = getCatalogStats(filtered);

  matchingCount.textContent = stats.totalCount;
  avgPriceDisplay.textContent =
    stats.avgPrice !== null ? `$${stats.avgPrice}` : "-";
  inStockCount.textContent = stats.inStockTotal;

  catalogResults.textContent = "";
  if (filtered.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No products match your budget.";
    catalogResults.appendChild(empty);
    return;
  }
  for (const product of filtered) {
    const li = document.createElement("li");
    li.textContent = `${product.title} $${product.price}`;
    catalogResults.appendChild(li);
  }
}

filterBtn.addEventListener("click", updateDashboard);

updateDashboard();
