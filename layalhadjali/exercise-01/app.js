import { products } from "./data.js";

const freeShippingThreshold = 50;
let shippingFee = "12";

const hubProduct = products[2];
const totalCheckout = hubProduct.price + Number(shippingFee);

let priceTier;
if (hubProduct.price >= 100) {
  priceTier = "Premium Tier";
} else if (hubProduct.price >= 50) {
  priceTier = "Mid-Range Tier";
} else {
  priceTier = "Budget Friendly";
}

const availability = (hubProduct.inStock && hubProduct.stock > 0) ? "Available" : "Out of Stock";
const shippingStatus = (totalCheckout >= freeShippingThreshold) ? "Free Shipping" : "Standard Delivery";

console.log(`${hubProduct.title.toUpperCase()}: $${totalCheckout} total - Status: ${availability} (${shippingStatus})`);