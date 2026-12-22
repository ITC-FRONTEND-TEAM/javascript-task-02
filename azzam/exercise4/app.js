import { products } from "./data.js";

const maxPriceInput = document.querySelector("#max-price-input");
const filterBtn = document.querySelector("#filter-submit-btn");
const matchingCountEl = document.querySelector("#matching-count");
const avgPriceDisplayEl = document.querySelector("#avg-price-display");
const inStockCountEl = document.querySelector("#in-stock-count");
const catalogResultsEl = document.querySelector("#catalog-results");

function getCatalogStats(list) {
  const totalCount = list.length;
  if (totalCount === 0) {
    return { totalCount: 0, avgPrice: null, inStockTotal: 0 };
  }

  const priceSum = list.reduce((sum, item) => sum + item.price, 0);
  const avgPrice = Math.round(priceSum / totalCount);
  const inStockTotal = list.filter(
    (item) => item.inStock && item.stock > 0
  ).length;

  return { totalCount, avgPrice, inStockTotal };
}

function renderCatalog(budget) {
  const filtered = products.filter((product) => product.price <= budget);
  const stats = getCatalogStats(filtered);

  matchingCountEl.textContent = String(stats.totalCount);
  avgPriceDisplayEl.textContent =
    stats.avgPrice !== null ? `$${stats.avgPrice}` : "-";
  inStockCountEl.textContent = String(stats.inStockTotal);

  catalogResultsEl.innerHTML = "";
  if (filtered.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "No products match this budget.";
    catalogResultsEl.appendChild(emptyMsg);
    return;
  }

  for (const item of filtered) {
    const row = document.createElement("div");
    row.className = "catalog-row";

    const titleSpan = document.createElement("span");
    titleSpan.textContent = item.title;

    const priceSpan = document.createElement("span");
    priceSpan.textContent = `$${item.price}`;

    row.append(titleSpan, priceSpan);
    catalogResultsEl.appendChild(row);
  }
}

filterBtn.addEventListener("click", () => {
  const budget = Number(maxPriceInput.value);
  renderCatalog(Number.isFinite(budget) ? budget : 0);
});

// default budget (100)
renderCatalog(100);