import { products } from "./data.js";

function getCatalogStats(list) {
  const totalCount = list.length;
  const inStockTotal = list.filter(p => p.inStock === true).length;

  const avgPrice = totalCount === 0
    ? null
    : Math.round(list.reduce((sum, p) => sum + p.price, 0) / totalCount);

  return { totalCount, avgPrice, inStockTotal };
}

const maxPriceInput = document.querySelector("#max-price-input");
const filterBtn = document.querySelector("#filter-submit-btn");
const matchingCount = document.querySelector("#matching-count");
const avgPriceDisplay = document.querySelector("#avg-price-display");
const inStockCount = document.querySelector("#in-stock-count");
const catalogResults = document.querySelector("#catalog-results");

function renderDashboard() {
  const budget = Number(maxPriceInput.value);
  const filtered = products.filter(p => p.price <= budget);
  const stats = getCatalogStats(filtered);

  matchingCount.textContent = stats.totalCount;
  avgPriceDisplay.textContent = stats.avgPrice !== null ? `$${stats.avgPrice}` : "-";
  inStockCount.textContent = stats.inStockTotal;

  catalogResults.replaceChildren();

  for (const p of filtered) {
    const li = document.createElement("li");

    const name = document.createElement("span");
    name.textContent = p.title;

    const priceTag = document.createElement("span");
    priceTag.textContent = `$${p.price}`;

    li.append(name, priceTag);
    catalogResults.append(li);
  }
}

filterBtn.addEventListener("click", renderDashboard);
renderDashboard();