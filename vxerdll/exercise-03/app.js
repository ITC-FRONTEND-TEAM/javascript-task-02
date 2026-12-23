
// Exercise 3

// 1. map()
const productLabels = products.map(item => {
    return `${item.title} ($${item.price})`;
});

console.log(productLabels);


// 2. filter()

const availableInventory = products.filter(item => {
    return item.inStock === true && item.stock > 0;
});

console.log(availableInventory);


const clearanceDeals = products.filter(item => {
    return item.category === "Peripherals" && item.price <= 50;
});

console.log(clearanceDeals);


// 3. find(), Optional Chaining and Nullish Coalescing

const foundItem = products.find(item => item.id === 104);

console.log(foundItem.title);


const missingItem = products.find(item => item.id === 999);

console.log(missingItem?.specs?.rating ?? "Not Rated");


// 4. Destructuring

const { title, price } = products[0];

console.log(title);
console.log(price);


// Array Destructuring and Rest

const prices = [120, 45, 35, 85, 150];

const [topPrice, runnerUpPrice, ...otherPrices] = prices;

console.log(topPrice);
console.log(runnerUpPrice);
console.log(otherPrices);


// Object Spread

const armProduct = products.find(item => item.id === 104);

const updatedArm = {
    ...armProduct,
    price: 79,
    stock: 12
};

console.log(updatedArm);

console.log(products[3].price);
