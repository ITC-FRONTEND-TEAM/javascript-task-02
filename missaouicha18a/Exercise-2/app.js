import { products } from "./data.js";

function calcTotalInventoryValue(items) {
  if (items.length === 0) {
    return 0;
  }

  let grandTotal = 0;

  for (const item of items) {
    grandTotal += item.price * item.stock;
  }

  return Math.round(grandTotal);
}

console.log(calcTotalInventoryValue(products)); // 3290
console.log(calcTotalInventoryValue([]));        // 0

const isAffordable = cost => cost <= 50;
console.log(isAffordable(35));  // true
console.log(isAffordable(120)); // false

for (let day = 1; day <= 3; day++) {
  console.log(`Day ${day} of Flash Sale`);
}

let cartItems = 0;
while (cartItems < 3) {
  cartItems++;
  console.log(`Added item ${cartItems} to cart`);
}