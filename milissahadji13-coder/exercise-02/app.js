
import { products } from "./data.js";

// 1. Traditional function
function calcTotalInventoryValue(items) {
    let grandTotal = 0;

    if (items.length === 0) {
        return 0;
    }

    for (const item of items) {
        grandTotal += item.price * item.stock;
    }

    return Math.round(grandTotal);
}

console.log("Total Inventory Value:", calcTotalInventoryValue(products));
console.log("Empty Inventory:", calcTotalInventoryValue([]));

// 2. Arrow function
const isAffordable = cost => cost <= 50;

console.log("Is $45 affordable?", isAffordable(45));

// 3. For loop
for (let day = 1; day <= 3; day++) {
    console.log(`Day ${day} of Flash Sale`);
}

// 4. While loop
let cartItems = 0;

while (cartItems < 3) {
    cartItems++;
    console.log(`Added item ${cartItems} to cart`);
}
