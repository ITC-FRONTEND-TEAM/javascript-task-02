const freeShippingThreshold = 50;

let shippingFee = "12";shippingFee = Number(shippingFee);

const hub = products[2];

const total = hub.price + shippingFee;
console.log(total);
//3
let priceTier;

if (hub.price >= 100) {
    priceTier = "Premium Tier";
} else if (hub.price >= 50) {
    priceTier = "Mid-Range Tier";
} else {
    priceTier = "Budget Friendly";
}

console.log(priceTier);
//4
const availability = !(hub.inStock && hub.stock > 0)
    ? "Out of Stock"
    : "Available";

const delivery = total >= freeShippingThreshold
    ? "Free Shipping"
    : "Standard Delivery";

const status = `${hub.title.toUpperCase()}: $${total} total — Status: ${availability} (${delivery})`;

console.log(status);


