
import { products } from "./data.js";

// Exercise 1

// 1. Variables
const freeShippingThreshold = 50;
let shippingFee = "12";

// 2. Type Conversion
shippingFee = Number(shippingFee);

const product = products.find(item => item.id === 103);

const totalPrice = product.price + shippingFee;

// 3. Conditions
let priceTier;

if (product.price >= 100) {
    priceTier = "Premium Tier";
} else if (product.price >= 50) {
    priceTier = "Mid-Range Tier";
} else {
    priceTier = "Budget Friendly";
}

// 4. Ternary and Logical Operators
const availability = product.inStock && product.stock > 0
    ? "Available"
    : "Out of Stock";

const delivery = totalPrice >= freeShippingThreshold
    ? "Free Shipping"
    : "Standard Delivery";

const status = `${product.title.toUpperCase()}: $${totalPrice} total — Status: ${availability} (${delivery})`;

console.log(status);
