
import { products } from "../data.js";

const freeShippingThreshold = 50;
let shippingFee = "12";

shippingFee = Number(shippingFee);

const product = products.find(item => item.id === 103);

const total = product.price + shippingFee;

let priceTier;

if (product.price >= 100) {
    priceTier = "Premium Tier";
} else if (product.price >= 50) {
    priceTier = "Mid-Range Tier";
} else {
    priceTier = "Budget Friendly";
}

const status = `${product.title.toUpperCase()}: $${total} total — Status: ${
    product.inStock && product.stock > 0 && !(product.stock === 0)
        ? "Available"
        : "Out of Stock"
} (${total >= freeShippingThreshold ? "Free Shipping" : "Standard Delivery"})`;

console.log(status);
console.log(priceTier);
