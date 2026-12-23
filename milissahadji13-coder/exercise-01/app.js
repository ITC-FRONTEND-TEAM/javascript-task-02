
import { products } from "./data.js";

// 1. Variables
const freeShippingThreshold = 50;
let shippingFee = "12";

// 2. Select the USB-C Multiport Hub
const product = products.find(
    item => item.title === "USB-C Multiport Hub"
);

shippingFee = Number(shippingFee);
const total = product.price + shippingFee;

// 3. Price tier
let priceTier;

if (product.price >= 100) {
    priceTier = "Premium Tier";
} else if (product.price >= 50) {
    priceTier = "Mid-Range Tier";
} else {
    priceTier = "Budget Friendly";
}

// 4. Product status
const availability = (product.inStock && product.stock > 0)
    ? "Available"
    : "Out of Stock";

const delivery = (total >= freeShippingThreshold && product.inStock)
    ? "Free Shipping"
    : "Standard Delivery";

const status = `${product.title.toUpperCase()}: $${total} total - Status: ${availability} (${delivery})`;

console.log(status);
console.log("Price Tier:", priceTier);
