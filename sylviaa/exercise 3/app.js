// exo 3
const productLabels = products.map(product =>
    `${product.title} ($${product.price})`
);

console.log(productLabels);
[
  "Mechanical Keyboard ($120)",
  "Wireless Ergonomic Mouse ($45)",
  "USB-C Multiport Hub ($35)",
  "Adjustable Monitor Arm ($85)",
  "4K Ultra-HD Webcam ($150)"
]
const availableInventory = products.filter(product =>
    product.inStock === true && product.stock > 0
);
const clearanceDeals = products.filter(product =>
    product.category === "Peripherals" && product.price <= 50
);
const armProduct = products.find(product =>
    product.id === 104
);

console.log(armProduct.title);

const missingItem = products.find(product =>
    product.id === 999
);
console.log(missingItem?.specs?.rating ?? "Not Rated");
const { title, price } = products[0];

console.log(title);
console.log(price);
const prices = [120, 45, 35, 85, 150];
const [topPrice, runnerUpPrice, ...otherPrices] = prices;

console.log(topPrice);
console.log(runnerUpPrice);
console.log(otherPrices);

const updatedArm = {
    ...armProduct,
    price: 79,
    stock: 12
};

console.log(updatedArm);
console.log(products[3].price);

