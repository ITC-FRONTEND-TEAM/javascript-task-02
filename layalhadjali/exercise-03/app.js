import { products } from "./data.js";

const productLabels = products.map(item => `${item.title} ($${item.price})`);
console.log("Labels:", productLabels);

const availableInventory = products.filter(item => item.inStock === true && item.stock > 0);
const clearanceDeals = products.filter(item => item.category === "Peripherals" && item.price <= 50);
console.log("Available:", availableInventory);
console.log("Clearance:", clearanceDeals);

const item104 = products.find(item => item.id === 104);
console.log("Found 104:", item104?.title);

const missingItem = products.find(item => item.id === 999);
console.log(missingItem?.specs?.rating ?? "Not Rated");

const [{ title, price }] = products;
console.log("First product:", title, price);

const prices = [120, 45, 35, 85, 150];
const [topPrice, runnerUpPrice, ...otherPrices] = prices;
console.log("Prices:", topPrice, runnerUpPrice, otherPrices);

const armProduct = products.find(item => item.id === 104);
const updatedArm = { ...armProduct, price: 79, stock: 12 };
console.log("Updated copy:", updatedArm);
console.log("Original untouched price:", products[3].price);