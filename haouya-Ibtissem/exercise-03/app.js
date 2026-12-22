import { products } from "./data.js";
//Exo3
//1
const productLabels = products.map(p => `${p.title} ($${p.price})`);
//2
const availableInventory = products.filter(p => p.inStock === true && p.stock > 0);
const clearanceDeals = products.filter(p => p.category === "Peripherals" && p.price <= 50);
//3
const arm = products.find(p => p.id === 104);
console.log(arm?.title);
const noexistent = products.find(p => p.id === 999);
console.log(noexistent?.specs?.rating ?? "Not Rated");
//4
const { title, price } = products[0];
const [topPrice, runnerUpPrice, ...otherPrices] = [120, 45, 35, 85, 150];
const updatedArm ={ ...arm,price:79,stock:12};