import { products } from "./data.js";

const freeShippingThreshold = 50;
let shippingFee = "12"; // string on purpose

shippingFee = Number(shippingFee);

const hub = products.find((product) => product.id === 103);
const total = hub.price + shippingFee; // 35 + 12 = 47

let priceTier;
if (hub.price >= 100) {
  priceTier = "Premium Tier";
} else if (hub.price >= 50) {
  priceTier = "Mid-Range Tier";
} else {
  priceTier = "Budget Friendly";
}

const availability = hub.inStock && hub.stock > 0 ? "Available" : "Out of Stock";
const delivery = total >= freeShippingThreshold ? "Free Shipping" : "Standard Delivery";
const statusString = `${hub.title.toUpperCase()}: $${total} total — Status: ${availability} (${delivery})`;

console.log(priceTier);
console.log(statusString);