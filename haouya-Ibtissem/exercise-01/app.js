import { products } from "./data.js";
//Exo1
//1
const freeShippingThreshold = 50;
let shippingFee = "12";
//2
shippingFee = Number(shippingFee);
const hub = products.find(p => p.id === 103);
const total = hub.price + shippingFee;
//3
let tier;
if (hub.price >= 100) {
  tier = "Premium Tier";
} 
else if (hub.price >= 50) {
  tier = "Mid-Range Tier";
} 
else {
  tier = "Budget Friendly";
}
console.log(tier);
//4
const availability = hub.inStock && hub.stock > 0 ? "Available" : "Out of Stock";
const delivery = !(total >= freeShippingThreshold) ? "Standard Delivery" : "Free Shipping";
console.log(`${hub.title.toUpperCase()}: $${total} total — Status: ${availability} (${delivery})`);