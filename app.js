import  { products } from './data.js';
//exo1

const usb = products.find(product =>product.id===103)

const freeShippingThreshold = 50;
let shippingFee = "12";
shippingFee = Number(shippingFee);
const total = usb.price + shippingFee;
if (usb.price >= 100) {
    console.log("Premium Tier");
} else if (usb.price >= 50) {
    console.log("Mid-Range Tier");
} else {
    console.log("Budget Friendly");
}

const status =usb.inStock && ! (usb.stock === 0)
    ? "Available"
    : "Out of Stock";

const delivery = total >= freeShippingThreshold
    ? "Free Shipping"
    : "Standard Delivery";

console.log(
    `${usb.title.toUpperCase()}: $${total} total — Status: ${status} (${delivery})`
);
//exo2
function calcTotalInventoryValue(items) {
    let grandTotal = 0;
    for (const item of items) {
        grandTotal += item.price * item.stock;
    }
    return items.length === 0 ? 0 : Math.round(grandTotal);
}

console.log(calcTotalInventoryValue(products));
console.log(calcTotalInventoryValue([])); 

const isAffordable = cost => cost <= 50;
console.log(isAffordable(35));

for (let day = 1; day <= 3; day++) {
    console.log(`Day ${day} of Flash Sale`);
}

let cartItems = 0;
while (cartItems < 3) {
    cartItems++;
    console.log(`Added item ${cartItems} to cart`);
}
//exo3
const productLabels = products.map(
    item => `${item.title} ($${item.price})`
);
console.log(productLabels);

const availableInventory = products.filter(
    item => item.inStock === true && item.stock > 0
);
const clearanceDeals = products.filter(
    item => item.category === "Peripherals" && item.price <= 50
);
console.log(availableInventory);
console.log(clearanceDeals);



const armProduct = products.find(item => item.id === 104);
console.log(armProduct.title);
const missingItem = products.find(item => item.id === 999);
console.log(missingItem?.specs?.rating ?? "Not Rated");

const { title, price } = products[0];

console.log(title, price);

const [topPrice, runnerUpPrice, ...otherPrices] =
    [120, 45, 35, 85, 150];
console.log(topPrice);
console.log(runnerUpPrice);
console.log(otherPrices);

const updatedArm = {
    ...armProduct,
    price: 79,
    stock: 12
};

console.log(updatedArm);
console.log(products[3].price);
//exo4

const maxPriceInput = document.querySelector("#max-price-input");
const filterButton = document.querySelector("#filter-submit-btn");
const matchingCount = document.querySelector("#matching-count");
const avgPriceDisplay = document.querySelector("#avg-price-display");
const inStockCount = document.querySelector("#in-stock-count");
const catalogResults = document.querySelector("#catalog-results");

function getCatalogStats(list) {

    const totalCount = list.length;
    const avgPrice = totalCount === 0
        ? null
        : list.reduce((sum, item) => sum + item.price, 0) / totalCount;
    const inStockTotal = list.filter(
        item => item.inStock === true && item.stock > 0
    ).length;
    return {
        totalCount,
        avgPrice,
        inStockTotal
    };
}

filterButton.addEventListener("click", () => {
    const budget = Number(maxPriceInput.value);
    const filteredProducts = products.filter(
        item => item.price <= budget
    );
    const stats = getCatalogStats(filteredProducts);
    matchingCount.textContent = stats.totalCount;

    avgPriceDisplay.textContent =
        stats.avgPrice !== null
            ? `$${stats.avgPrice.toFixed(2)}`
            : "-";

    inStockCount.textContent = stats.inStockTotal;
    catalogResults.textContent = "";
    filteredProducts.forEach(item => {
        const productElement = document.createElement("p");
        productElement.textContent =
            `${item.title} — $${item.price}`;
        catalogResults.appendChild(productElement);
    });

});


//l 
//K 