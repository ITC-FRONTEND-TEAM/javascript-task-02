import { products } from "./data.js";

//exo1
const freeShippingThreshold = 50;
let shippingFee = "12";

const hub = products.find((item) => item.id === 103);
const hubTotal = hub.price + Number(shippingFee);

let priceTier;
if (hub.price >= 100) {
  priceTier = "Premium Tier";
} else if (hub.price >= 50) {
  priceTier = "Mid-Range Tier";
} else {
  priceTier = "Budget Friendly";
}

const availability = hub.inStock && hub.stock > 0 ? "Available" : "Out of Stock";
const shippingLabel = !(hubTotal < freeShippingThreshold)
  ? "Free Shipping"
  : "Standard Delivery";

console.log(
  `${hub.title.toUpperCase()}: $${hubTotal} total Status: ${availability} (${shippingLabel}) [${priceTier}]`
);

//exo2
function calcTotalInventoryValue(items) {
  let grandTotal = 0;
  for (const item of items) {
    grandTotal += item.price * item.stock;
  }
  return Math.round(grandTotal);
}

const isAffordable = (cost) => cost <= 50;

for (let day = 1; day <= 3; day++) {
  console.log(`Day ${day} of Flash Sale`);
}

let cartItems = 0;
while (cartItems < 3) {
  cartItems++;
  console.log(`Added item ${cartItems} to cart`);
}

console.log("Inventory value:", calcTotalInventoryValue(products)); // 3290
console.log("Empty value:", calcTotalInventoryValue([])); // 0
console.log("Affordable check (35):", isAffordable(35)); // true

//exo3
const productLabels = products.map((item) => `${item.title} ($${item.price})`);

const availableInventory = products.filter(
  (item) => item.inStock === true && item.stock > 0
);
const clearanceDeals = products.filter(
  (item) => item.category === "Peripherals" && item.price <= 50
);

const armProduct = products.find((item) => item.id === 104);
const missingItem = products.find((item) => item.id === 999);
const missingRating = missingItem?.specs?.rating ?? "Not Rated";

const { title: firstTitle, price: firstPrice } = products[0];
const prices = [120, 45, 35, 85, 150];
const [topPrice, runnerUpPrice, ...otherPrices] = prices;

const updatedArm = { ...armProduct, price: 79, stock: 12 };

console.log({ productLabels, availableInventory, clearanceDeals, missingRating, firstTitle, firstPrice, topPrice, runnerUpPrice, otherPrices, updatedArm });

//exo4
function getCatalogStats(list) {
  if (list.length === 0) {
    return { totalCount: 0, avgPrice: null, inStockTotal: 0 };
  }

  const totalCount = list.length;
  const sumPrices = list.reduce((sum, item) => sum + item.price, 0);
  const avgPrice = Math.round(sumPrices / totalCount);
  const inStockTotal = list.filter(
    (item) => item.inStock === true && item.stock > 0
  ).length;

  return { totalCount, avgPrice, inStockTotal };
}

const maxPriceInput = document.querySelector("#max-price-input");
const filterBtn = document.querySelector("#filter-submit-btn");
const matchingCountEl = document.querySelector("#matching-count");
const avgPriceEl = document.querySelector("#avg-price-display");
const inStockCountEl = document.querySelector("#in-stock-count");
const resultsListEl = document.querySelector("#catalog-results");

function renderDashboard(maxPrice) {
  const budget = Number(maxPrice);
  const filtered = products.filter((item) => item.price <= budget);
  const stats = getCatalogStats(filtered);

  matchingCountEl.textContent = String(stats.totalCount);
  avgPriceEl.textContent = stats.avgPrice !== null ? `$${stats.avgPrice}` : "-";
  inStockCountEl.textContent = String(stats.inStockTotal);

  resultsListEl.textContent = "";
  for (const item of filtered) {
    const li = document.createElement("li");
    li.textContent = `${item.title} — $${item.price}`;
    resultsListEl.appendChild(li);
  }
}

filterBtn.addEventListener("click", () => {
  renderDashboard(maxPriceInput.value);
});

renderDashboard(maxPriceInput.value);