import { products } from "./data.js";

const freeShippingThreshold = 50;
let shippingFee = "12";
shippingFee = Number(shippingFee);

const hub = products.find((p) => p.id === 103);
const total = hub.price + shippingFee;
let priceTier;
if (hub.price >= 100) {
  priceTier = "Premium Tier";
} else if (hub.price >= 50) {
  priceTier = "Mid-Range Tier";
} else {
  priceTier = "Budget Friendly";
}
console.log("Price tier:", priceTier);

const availability =
  hub.inStock && hub.stock > 0 ? "Available" : "Out of Stock";
const delivery =
  total >= freeShippingThreshold ? "Free Shipping" : "Standard Delivery";
const statusString = `${hub.title.toUpperCase()}: $${total} total — Status: ${availability} (${delivery})`;
console.log(statusString);
