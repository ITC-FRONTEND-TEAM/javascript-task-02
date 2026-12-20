
import { products } from "./data.js";

// =====================================
// EXERCISE 1 - Variables & Conditions
// =====================================

// 1. Variables
const freeShippingThreshold = 50;
let shippingFee = "12";

// 2. Convert shipping fee to number
shippingFee = Number(shippingFee);

const hubProduct = products.find(product => product.id === 103);

const totalPrice = hubProduct.price + shippingFee;

console.log("Total checkout price:", totalPrice);

// 3. Price tier
let priceTier;

if (hubProduct.price >= 100) {
    priceTier = "Premium Tier";
} else if (hubProduct.price >= 50) {
    priceTier = "Mid-Range Tier";
} else {
    priceTier = "Budget Friendly";
}

console.log(priceTier);

// 4. Product status using ternary
const availability =
    hubProduct.inStock && hubProduct.stock > 0
        ? "Available"
        : "Out of Stock";

const delivery =
    totalPrice >= freeShippingThreshold
        ? "Free Shipping"
        : "Standard Delivery";

const productStatus = `${hubProduct.title.toUpperCase()}: $${totalPrice} total — Status: ${availability} (${delivery})`;

console.log(productStatus);


// =====================================
// EXERCISE 2 - Functions & Loops
// =====================================

// 1. Calculate total inventory value
function calcTotalInventoryValue(items) {
    let grandTotal = 0;

    for (const item of items) {
        grandTotal += item.price * item.stock;
    }

    return items.length === 0 ? 0 : Math.round(grandTotal);
}

console.log(calcTotalInventoryValue(products));
console.log(calcTotalInventoryValue([]));

// 2. Arrow function
const isAffordable = cost => cost <= 50;

console.log(isAffordable(45));
console.log(isAffordable(120));

// 3. Flash sale countdown
for (let day = 1; day <= 3; day++) {
    console.log(`Day ${day} of Flash Sale`);
}

// 4. Cart simulation
let cartItems = 0;

while (cartItems < 3) {
    cartItems++;
    console.log(`Added item ${cartItems} to cart`);
}


// =====================================
// EXERCISE 3 - Arrays & ES6+
// =====================================

// 1. map()
const productLabels = products.map(
    product => `${product.title} ($${product.price})`
);

console.log(productLabels);

// 2. filter()

const availableInventory = products.filter(
    product => product.inStock === true && product.stock > 0
);

console.log(availableInventory);

const clearanceDeals = products.filter(
    product => product.category === "Peripherals" && product.price <= 50
);

console.log(clearanceDeals);

// 3. find(), optional chaining and nullish coalescing

const monitorArm = products.find(product => product.id === 104);

console.log(monitorArm.title);

const missingItem = products.find(product => product.id === 999);

console.log(missingItem?.specs?.rating ?? "Not Rated");

// 4. Destructuring

const { title, price } = products[0];

console.log(title, price);

// Array destructuring and rest

const prices = [120, 45, 35, 85, 150];

const [topPrice, runnerUpPrice, ...otherPrices] = prices;

console.log(topPrice);
console.log(runnerUpPrice);
console.log(otherPrices);

// Object spread

const armProduct = products.find(product => product.id === 104);

const updatedArm = {
    ...armProduct,
    price: 79,
    stock: 12
};

console.log(updatedArm);

// Verify original object remains unchanged
console.log(products[3].price);


// =====================================
// EXERCISE 4 - Interactive Dashboard
// =====================================

// 1. Select HTML elements

const maxPriceInput = document.querySelector("#max-price-input");
const filterSubmitBtn = document.querySelector("#filter-submit-btn");

const matchingCount = document.querySelector("#matching-count");
const avgPriceDisplay = document.querySelector("#avg-price-display");
const inStockCount = document.querySelector("#in-stock-count");

const catalogResults = document.querySelector("#catalog-results");

// 2. Statistics helper function

function getCatalogStats(list) {

    const totalCount = list.length;

    let avgPrice = null;

    if (totalCount > 0) {
        const totalPrice = list.reduce(
            (sum, product) => sum + product.price,
            0
        );

        avgPrice = totalPrice / totalCount;
    }

    const inStockTotal = list.filter(
        product => product.inStock === true && product.stock > 0
    ).length;

    return {
        totalCount,
        avgPrice,
        inStockTotal
    };
}

// 3. Display filtered products

function displayCatalog(list) {

    catalogResults.textContent = "";

    for (const product of list) {

        const productElement = document.createElement("p");

        productElement.textContent =
            `${product.title} — $${product.price}`;

        catalogResults.appendChild(productElement);
    }
}

// 4. Filter button event

filterSubmitBtn.addEventListener("click", () => {

    const budget = Number(maxPriceInput.value);

    const filteredProducts = products.filter(
        product => product.price <= budget
    );

    const stats = getCatalogStats(filteredProducts);

    matchingCount.textContent = stats.totalCount;

    avgPriceDisplay.textContent =
        stats.avgPrice !== null
            ? `$${stats.avgPrice}`
            : "-";

    inStockCount.textContent = stats.inStockTotal;

    displayCatalog(filteredProducts);

});

// Initial dashboard display

filterSubmitBtn.click();
