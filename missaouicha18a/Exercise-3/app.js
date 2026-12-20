import { products } from "./data.js";

const productLabels = products.map(p => `${p.title} ($${p.price})`);
console.log(productLabels);

const availableInventory = products.filter(p => p.inStock === true && p.stock > 0);
const clearanceDeals = products.filter(p => p.category === "Peripherals" && p.price <= 50);

console.log(availableInventory.map(p => p.id)); // [101, 103, 104]
console.log(clearanceDeals.map(p => p.id));     // [102]

const arm = products.find(p => p.id === 104);
console.log(arm.title);

const missingItem = products.find(p => p.id === 999);
const rating = missingItem?.specs?.rating ?? "Not Rated";
console.log(rating);

const { title, price } = products[0];
console.log(title, price);

const [topPrice, runnerUpPrice, ...otherPrices] = [120, 45, 35, 85, 150];
console.log(topPrice, runnerUpPrice, otherPrices);

const armProduct = products[3];
const updatedArm = { ...armProduct, price: 79, stock: 12 };
console.log(updatedArm.price);  // 79
console.log(products[3].price); // 85