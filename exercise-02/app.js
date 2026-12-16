import { products } from "./data.js";
//Exo2
//1
function calcTotalInventoryValue(items) {
  let grandTotal = 0;
  for (const item of items) {
    grandTotal += item.price * item.stock;
  }
  return Math.round(grandTotal);
}
console.log(calcTotalInventoryValue(products));
console.log(calcTotalInventoryValue([]));   
//2    
const isAffordable = cost => cost <= 50;
//3
for (let day = 1; day <= 3; day++) {
  console.log(`Day ${day} of Flash Sale`);
}
//4
let cartItems = 0;
while (cartItems < 3) {
  cartItems++;
  console.log(`Added item ${cartItems} to cart`);
}