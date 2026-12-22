const freeShippingThreshold = 50;
let shippingFee = "12";

shippingFee = Number(shippingFee);
const total = product.unitPrice + shippingFee;

let priceTier;
if (product.unitPrice >= 100) {
  priceTier = "Premium Tier";
} else if (product.unitPrice >= 50) {
  priceTier = "Mid-Range Tier";
} else {
  priceTier = "Budget Friendly";
}

const availability =
  product.inStock && product.stock > 0 ? "Available" : "Out of Stock";
const shippingStatus = !(total < freeShippingThreshold)
  ? "Free Shipping"
  : "Standard Delivery";

const statusString = `${product.title.toUpperCase()}: $${total} total — Status: ${availability} (${shippingStatus})`;

console.log(statusString);
console.log("Price Tier:", priceTier);