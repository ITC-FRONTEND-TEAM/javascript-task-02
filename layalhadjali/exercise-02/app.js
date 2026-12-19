import { products } from "./data.js";

function calcTotalInventoryValue(items) {
  if (!items || items.length === 0) return 0;
  
  let grandTotal = 0;
  for (const item of items) {
    grandTotal += item.price * item.stock;
  }
  return Math.round(grandTotal);
}

console.log("Total Inventory Value:", calcTotalInventoryValue(products));
console.log("Empty Inventory:", calcTotalInventoryValue([]));

const isAffordable = cost => cost <= 50;

for (let day = 1; day <= 3; day++) {
  console.log(`Day ${day} of Flash Sale`);
}

let cartItems = 0;
while (cartItems < 3) {
  cartItems++;
  console.log(`Added item ${cartItems} to cart`);
}