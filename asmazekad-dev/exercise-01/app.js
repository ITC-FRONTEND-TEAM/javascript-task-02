import { products } from "./data.js";

const freeShippingThreshold = 50;
let shippingFee = "12";

shippingFee = Number(shippingFee);
const FoundProduct = products[2];
const total = FoundProduct.price + shippingFee;

if (FoundProduct.price >= 100) {
    console.log("Premium Tier");
} else if (FoundProduct.price >= 50) {
    console.log("Mid-Range Tier");
} else {
    console.log("Budget Friendly");
}
const status = !(FoundProduct.inStock === true && FoundProduct.stock > 0) ? "Out of Stock":"Available";

const shippingStatus = total >= freeShippingThreshold ? "Free Shipping": "Standard Delivery";

const productTitle = FoundProduct.title.toUpperCase();

console.log(`${productTitle}: $${total} total — Status: ${status} (${shippingStatus})`);