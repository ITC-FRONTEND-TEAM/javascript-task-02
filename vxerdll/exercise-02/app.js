
// Exercise 2

// 1. Function Declaration
function calcTotalInventoryValue(items) {
    let grandTotal = 0;

    for (const item of items) {
        grandTotal += item.price * item.stock;
    }

    if (items.length === 0) {
        return 0;
    }

    return Math.round(grandTotal);
}

// 2. Arrow Function
const isAffordable = cost => cost <= 50;

// 3. For Loop
for (let day = 1; day <= 3; day++) {
    console.log(`Day ${day} of Flash Sale`);
}

// 4. While Loop
let cartItems = 0;

while (cartItems < 3) {
    cartItems++;
    console.log(`Added item ${cartItems} to cart`);
}

// Testing
console.log(calcTotalInventoryValue(products));
console.log(calcTotalInventoryValue([]));
console.log(isAffordable(45));
