import { products } from "../data.js";

// ==========================================
// EXERCISE 1: Variables, Types & Conditions
// ==========================================

const product = products.find((p) => p.id === 103);

const freeShippingThreshold = 50;
let shippingFee = "12";

shippingFee = Number(shippingFee);

const total = product.price + shippingFee;

// Price category
if (product.price >= 100) {
  console.log("Premium Tier");
} else if (product.price >= 50) {
  console.log("Mid-Range Tier");
} else {
  console.log("Budget Friendly");
}

// Product availability
const status =
  product.inStock && product.stock > 0 ? "Available" : "Out of Stock";

// Delivery type
const delivery =
  total >= freeShippingThreshold ? "Free Shipping" : "Standard Delivery";

console.log(
  `${product.title.toUpperCase()}: $${total} total — Status: ${status} (${delivery})`,
);

// ==========================================
// EXERCISE 2: Functions, Scope & Loops
// ==========================================

// 1. Function declaration
function calcTotalInventoryValue(products) {
  let total = 0;

  for (const product of products) {
    total += product.price * product.stock;
  }

  return total;
}

console.log("Total Inventory Value:", calcTotalInventoryValue(products));

// 2. Arrow function with implicit return
const isAffordable = (cost) => cost <= 50;

console.log("Is $35 affordable?", isAffordable(35));
console.log("Is $120 affordable?", isAffordable(120));

// 3. Function scope
function displayProductCount() {
  let count = products.length;
  console.log("Number of products:", count);
}

displayProductCount();

// 4. Counted for loop
for (let i = 1; i <= 3; i++) {
  console.log(`Day ${i} of Flash Sale`);
}

// 5. for...of loop
let itemNumber = 1;

for (const product of products) {
  console.log(`Added item ${itemNumber} to cart`);
  itemNumber++;
}

// 6. while loop
let day = 1;

while (day <= 3) {
  console.log(`Day ${day} of Flash Sale`);
  day++;
}

// ==========================================
// EXERCISE 3: Arrays & Modern ES6+
// ==========================================

// 1. Transform with map()
const productLabels = products.map(
  (product) => `${product.title} ($${product.price})`,
);

console.log("Product Labels:", productLabels);

// 2. Filter with filter()

// Available inventory
const availableInventory = products.filter(
  (product) => product.inStock === true && product.stock > 0,
);

console.log("Available Inventory:", availableInventory);

// Clearance deals
const clearanceDeals = products.filter(
  (product) => product.category === "Peripherals" && product.price <= 50,
);

console.log("Clearance Deals:", clearanceDeals);

// 3. Safe lookup with find(), ?. and ??

// Find product with id 104
const armProduct = products.find((product) => product.id === 104);

console.log("Found Product:", armProduct.title);

// Search for a non-existent product
const missingItem = products.find((product) => product.id === 999);

const rating = missingItem?.specs?.rating ?? "Not Rated";

console.log("Missing Item Rating:", rating);

// 4. Destructuring & Spread

// Object destructuring
const { title, price } = products[0];

console.log("First Product:", title, price);

// Array destructuring + rest
const prices = [120, 45, 35, 85, 150];

const [topPrice, runnerUpPrice, ...otherPrices] = prices;

console.log("Top Price:", topPrice);
console.log("Runner-up Price:", runnerUpPrice);
console.log("Other Prices:", otherPrices);

// Object spread
const updatedArmProduct = {
  ...armProduct,
  price: 79,
  stock: 12,
};

console.log("Updated Arm Product:", updatedArmProduct);

// Verify original is unchanged
console.log("Original Arm Price:", products[3].price);

// ==========================================
// EXERCISE 4: DOM & Events
// ==========================================

// 1. Select HTML elements
const maxPriceInput = document.querySelector("#max-price-input");
const filterButton = document.querySelector("#filter-submit-btn");

const matchingCount = document.querySelector("#matching-count");
const avgPriceDisplay = document.querySelector("#avg-price-display");
const inStockCount = document.querySelector("#in-stock-count");

const catalogResults = document.querySelector("#catalog-results");

// 2. Calculate catalog statistics
function getCatalogStats(list) {
  const totalCount = list.length;

  let totalPrice = 0;
  let inStockTotal = 0;

  for (const product of list) {
    totalPrice += product.price;

    if (product.inStock && product.stock > 0) {
      inStockTotal++;
    }
  }

  const avgPrice = totalCount === 0 ? null : totalPrice / totalCount;

  return {
    totalCount,
    avgPrice,
    inStockTotal,
  };
}

// 3. Display products and statistics
function displayCatalog(list) {
  const stats = getCatalogStats(list);

  matchingCount.textContent = stats.totalCount;

  avgPriceDisplay.textContent =
    stats.avgPrice !== null ? `$${stats.avgPrice}` : "-";

  inStockCount.textContent = stats.inStockTotal;

  catalogResults.textContent = "";

  if (list.length === 0) {
    catalogResults.textContent = "No products found.";
    return;
  }

  for (const product of list) {
    const item = document.createElement("p");

    item.textContent = `${product.title} $${product.price}`;

    catalogResults.appendChild(item);
  }
}

// 4. Filter button event
filterButton.addEventListener("click", () => {
  const budget = Number(maxPriceInput.value);

  // Validate input
  if (
    maxPriceInput.value.trim() === "" ||
    !Number.isFinite(budget) ||
    budget < 0
  ) {
    return;
  }

  const filteredProducts = products.filter(
    (product) => product.price <= budget,
  );

  displayCatalog(filteredProducts);
});

// 5. Display initial catalog (default budget = 100)
const initialBudget = Number(maxPriceInput.value);

const initialProducts = products.filter(
  (product) => product.price <= initialBudget,
);

displayCatalog(initialProducts);
