
import { products } from "./data.js";

// 1. map()
const productLabels = products.map(
    item => `${item.title} ($${item.price})`
);
console.log("Product Labels:", productLabels);

// 2. filter()
const availableInventory = products.filter(
    item => item.inStock === true && item.stock > 0
);
console.log("Available Inventory:", availableInventory);

const clearanceDeals = products.filter(
    item => item.category === "Peripherals" && item.price <= 50
);
console.log("Clearance Deals:", clearanceDeals);

// 3. find(), optional chaining and nullish coalescing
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
console.log("Original Arm Price:", products[3].price);
