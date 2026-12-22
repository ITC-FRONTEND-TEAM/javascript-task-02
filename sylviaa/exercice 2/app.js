// exo 2
//q1/2
function calctotalinventoryvalue(items) {
    let grandtotal = 0;
    for (const item of items) {
        grandtotal += item.price * item.stock;
    }
    return items.length === 0 ? 0 : Math.round(grandtotal);
}
//q3
for (let day = 1; day <= 3; day++) {
    console.log(`Day ${day} of Flash Sale`);
}
let cartItems = 0;
//q4
while (cartItems < 3) {
    cartItems++;
    console.log(`Added item ${cartItems} to cart`)
    
;}