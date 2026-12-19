
import { products } from "../data.js";



const productLabels = products.map(
    item => `${item.title} ($${item.price})`
);

console.log(productLabels);



const availableInventory = products.filter(
    item => item.inStock === true && item.stock > 0
);

console.log(availableInventory);

const clearanceDeals = products.filter(
    item => item.category === "Peripherals" && item.price <= 50
);

console.log(clearanceDeals);



const foundItem = products.find(item => item.id === 104);

console.log(foundItem.title);

const missingItem = products.find(item => item.id === 999);

console.log(missingItem?.specs?.rating ?? "Not Rated");




const { title, price } = products[0];

console.log(title);
console.log(price);




const prices = [120, 45, 35, 85, 150];

const [topPrice, runnerUpPrice, ...otherPrices] = prices;

console.log(topPrice);
console.log(runnerUpPrice);
console.log(otherPrices);




const armProduct = products.find(item => item.id === 104);

const updatedArm = {
    ...armProduct,
    price: 79,
    stock: 12
};

console.log(updatedArm);

console.log(products[3].price);
