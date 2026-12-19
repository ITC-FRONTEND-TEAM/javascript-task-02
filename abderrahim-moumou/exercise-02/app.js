
import { products } from "../data.js";

function calcTotalInventoryValue(items) {
    let grandTotal = 0;

    for (const item of items) {
        grandTotal += item.price * item.stock;
    }

    return items.length === 0 ? 0 : Math.round(grandTotal);
}

console.log(calcTotalInventoryValue(products));
console.log(calcTotalInventoryValue([]));

const isAffordable = cost => cost <= 50;

console.log(isAffordable(45));

for (let i = 1; i <= 3; i++) {
    console.log(`Day ${i} of Flash Sale`);
}

let cartItems = 0;

while (cartItems < 3) {
    cartItems++;
    console.log(`Added item ${cartItems} to cart`);
}
