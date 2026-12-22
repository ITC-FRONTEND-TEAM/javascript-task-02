import { products } from "./data.js";

const productLabels = products.map((p) => `${p.title} ($${p.price})`);
console.log(productLabels);

const availableInventory = products.filter((p) => p.inStock === true && p.stock > 0);
const clearanceDeals = products.filter((p) => p.category === "Peripherals" && p.price <= 50);
console.log(availableInventory.map((p) => p.id)); // [101, 103, 104]
console.log(clearanceDeals.map((p) => p.id)); // [102]

const armProduct = products.find((p) => p.id === 104);
console.log(armProduct.title);

const missingItem = products.find((p) => p.id === 999);
console.log(missingItem?.specs?.rating ?? "Not Rated");

const { title, price } = products[0];
console.log(title, price);

const [topPrice, runnerUpPrice, ...otherPrices] = [120, 45, 35, 85, 150];
console.log(topPrice, runnerUpPrice, otherPrices);

const updatedArm = { ...armProduct, price: 79, stock: 12 };
console.log(updatedArm);
console.log(products[3].price); // still 85