
const freeShippingThreshold = 50;
let shippingFee = "12";
shippingFee = Number(shippingFee);

//exercese 01
const product = products[2];
const total = product.price + shippingFee;
console.log(total);

if (product.price >= 100) {
    console.log(`Primium Tier`);
}
else if (product.price >= 50) {
    console.log(`Mid-Range Tier`);
    }
    else {
        console.log(`Budget Friendly`);
    }

const status = products.inStock && !(products.stock <= 0) ? "available" : "out of stock";
const delivery = total >= freeShippingThreshold ? "free shipping" : "standard delivery";
console.log(`${product.title.toUpperCase()}: ${status} - ${total}(${delivery})`);

//exercise 02
function calcTotalInventoryValue(items) {
    let grandTotal = 0;
    for (let item of items) {
        grandTotal += item.price * item.stock;
    }
    return Math.round(grandTotal);
}

const isAffordable = cost => cost <= 50;

for (let day = 1; day <= 3; day++) {
    console.log(`Day ${day} of Flash Sale`);
}

let cartItems = 0;
while (cartItems < 3) {
    cartItems++;
    console.log(`added item ${cartItems} to cart`);
}
//checking
console.log(calcTotalInventoryValue(products));

//exercise 03
const productLabels = products.map(product => `${product.title} (${product.price})` );
console.log(productLabels);

const availableInventory = products.filter(product => product.inStock === true && product.stock > 0);
console.log(availableInventory);
const clearanceDeals = products.filter(product => product.category === "Peripherals" && product.price <= 50 );
console.log(clearanceDeals);

const armProduct = products.find(product => product.id === 104);
console.log(armProduct.title);
const missingProduct = products.find(product => product.id === 999);
const rating = missingProduct?.specs?.rating ?? "Not Rated";
console.log(rating);

const {title , price} = products[0];
console.log(title);
console.log(price);
const [topPrice, runnerUpPrice, ...otherPrices] = [120, 45, 35, 85, 150];
console.log(topPrice);
console.log(runnerUpPrice);
console.log(otherPrices);

const updateArm = { ...armProduct, price: 79, stock: 12 };
console.log(updateArm);
console.log(products[3].price);

//exercise 04
import { products } from "../data.js";
console.log(products);

function getCatalogStats(list) {
    let avgPrice = null;
    let totalCount = list.length;
    let totalPrice = 0;
    let inStockTotal = 0;

    for (let product of list) {
        totalPrice += product.price;
    }

    if (list.length > 0) {
        avgPrice = Math.round(totalPrice / list.length);
    }

    for ( let product of list) {
        if (product.inStock && product.stock > 0) {
            inStockTotal++;
        }
    }
    return { totalCount, avgPrice, inStockTotal };
}

const maxPriceInput = document.querySelector("#max-price-input");
const filterButton = document.querySelector("#filter-submit-btn");
const matchingCount = document.querySelector("#matching-count");
const avgPriceDisplay = document.querySelector("#avg-price-display");
const inStockCount = document.querySelector("#in-stock-count");
const catalogResults = document.querySelector("#catalog-results");

filterButton.addEventListener("click", () => {

    // Get the budget
    const budget = Number(maxPriceInput.value);

    // Filter products
    const filteredProducts = products.filter(product =>
        product.price <= budget
    );

    // Calculate statistics
    const stats = getCatalogStats(filteredProducts);

    // Update statistics in HTML
    matchingCount.textContent = stats.totalCount;

    avgPriceDisplay.textContent =
        stats.avgPrice !== null ? `$${stats.avgPrice}` : "—";

    inStockCount.textContent = stats.inStockTotal;

    // Display products
    catalogResults.textContent = "";

    filteredProducts.forEach(product => {const item = document.createElement("p");

        item.textContent = `${product.title} - $${product.price}`;

        catalogResults.appendChild(item);

    });

});