import { products } from "./data.js";

const freeShippingThreshold = 50;
let shippingFee = "12";

shippingFee = Number(shippingFee);
const product = products[2];
const total = product.price + shippingFee;

let priceTier;
if (product.price >= 100) {
  priceTier = "Premium Tier";
} else if (product.price >= 50) {
  priceTier = "Mid-Range Tier";
} else {
  priceTier = "Budget Friendly";
}
console.log(priceTier);

const isAvailable = product.inStock === true && product.stock > 0;
const status = !isAvailable ? "Out of Stock" : "Available";
const delivery = total >= freeShippingThreshold ? "Free Shipping" : "Standard Delivery";

console.log(
  `${product.title.toUpperCase()}: $${total} total — Status: ${status} (${delivery})`
);