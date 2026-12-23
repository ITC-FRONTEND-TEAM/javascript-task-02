
import { products } from "./data.js";

// 1. Variables
const freeShippingThreshold = 50;
let shippingFee = "12";

// 2. Select the USB-C Multiport Hub
const product = products.find(
    item => item.title === "USB-C Multiport Hub"
);

// Convert shipping fee to number
shippingFee = Number(shippingFee);

// Calculate total price
const total = product.price + shippingFee;

// 3. Price tier
let priceTier;

if (product.price >= 100) {
    priceTier = "Premium Tier";
} else if (product.price >= 50) {
    priceTier = "Mid-Range Tier";
} else {
    priceTier = "Budget Friendly";
}

// 4. Product status
const availability = (product.inStock && product.stock > 0)
    ? "Available"
    : "Out of Stock";

const delivery = (total >= freeShippingThreshold && !product.inStock === false)
    ? "Free Shipping"
    : "Standard Delivery";

const status = `${product.title.toUpperCase()}: $${total} total - Status: ${availability} (${delivery})`;

console.log(status);
console.log("Price Tier:", priceTier);

// Exercise 2 - Functions & Loops

// 1. Traditional function
function calcTotalInventoryValue(items) {
    let grandTotal = 0;

    if (items.length === 0) {
        return 0;
    }

    for (const item of items) {
        grandTotal += item.price * item.stock;
    }

    return Math.round(grandTotal);
}

console.log("Total Inventory Value:", calcTotalInventoryValue(products));
console.log("Empty Inventory:", calcTotalInventoryValue([]));


// 2. Arrow function with implicit return
const isAffordable = cost => cost <= 50;

console.log("Is $45 affordable?", isAffordable(45));


// 3. Classic counted for loop
for (let day = 1; day <= 3; day++) {
    console.log(`Day ${day} of Flash Sale`);
}


// 4. While loop
let cartItems = 0;

while (cartItems < 3) {
    cartItems++;
    console.log(`Added item ${cartItems} to cart`);
}

 // Exercise 3 - Arrays & ES6+

// 1. Transform with map()
const productLabels = products.map(
    item => `${item.title} ($${item.price})`
);

console.log("Product Labels:", productLabels);


// 2. Filter with filter()

const availableInventory = products.filter(
    item => item.inStock === true && item.stock > 0
);

console.log("Available Inventory:", availableInventory);


const clearanceDeals = products.filter(
    item => item.category === "Peripherals" && item.price <= 50
);

console.log("Clearance Deals:", clearanceDeals);


// 3. Safe lookup with find(), optional chaining and nullish coalescing

const arm = products.find(item => item.id === 104);

console.log("Product 104:", arm.title);


const missingItem = products.find(item => item.id === 999);

console.log("Missing Item Rating:", missingItem?.specs?.rating ?? "Not Rated");


// 4. Object destructuring

const { title, price } = products[0];

console.log("First Product:", title, price);


// 5. Array destructuring and rest syntax

const prices = [120, 45, 35, 85, 150];

const [topPrice, runnerUpPrice, ...otherPrices] = prices;

console.log("Top Price:", topPrice);
console.log("Runner-up Price:", runnerUpPrice);
console.log("Other Prices:", otherPrices);


// 6. Object spread

const armProduct = products.find(item => item.id === 104);

const updatedArm = {
    ...armProduct,
    price: 79,
    stock: 12
};

console.log("Updated Arm:", updatedArm);


// Check that original product was not modified
console.log("Original Arm Price:", products[3].price);

// Exercise 4 - DOM & Events

// 1. Select HTML elements
const maxPriceInput = document.querySelector("#max-price-input");
const filterButton = document.querySelector("#filter-submit-btn");

const matchingCount = document.querySelector("#matching-count");
const avgPriceDisplay = document.querySelector("#avg-price-display");
const inStockCount = document.querySelector("#in-stock-count");

const catalogResults = document.querySelector("#catalog-results");


// 2. Helper function: getCatalogStats()
function getCatalogStats(list) {
    const totalCount = list.length;

    if (totalCount === 0) {
        return {
            totalCount: 0,
            avgPrice: null,
            inStockTotal: 0
        };
    }

    const totalPrice = list.reduce(
        (sum, item) => sum + item.price,
        0
    );

    const avgPrice = totalPrice / totalCount;

    const inStockTotal = list.filter(
        item => item.inStock === true && item.stock > 0
    ).length;

    return {
        totalCount,
        avgPrice,
        inStockTotal
    };
}


// 3. Filter and update dashboard
function updateCatalog() {
    const budget = Number(maxPriceInput.value);

    const filteredProducts = products.filter(
        product => product.price <= budget
    );

    const stats = getCatalogStats(filteredProducts);

    // Update metrics
    matchingCount.textContent = stats.totalCount;

    avgPriceDisplay.textContent =
        stats.avgPrice !== null
            ? `$${stats.avgPrice}`
            : "_";

    inStockCount.textContent = stats.inStockTotal;

    // Clear old results
    catalogResults.textContent = "";

    // Display products
    if (filteredProducts.length === 0) {
        catalogResults.textContent = "No products found.";
    } else {
        filteredProducts.forEach(product => {
            const productElement = document.createElement("div");

            productElement.className = "product";

            productElement.textContent =
                `${product.title} - $${product.price}`;

            catalogResults.appendChild(productElement);
        });
    }
}


// 4. Add click event
filterButton.addEventListener("click", updateCatalog);


// 5. Display default results when page loads
updateCatalog();
