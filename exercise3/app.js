const productLabels = products.map(
  (item) => `${item.title} ($${item.price})`
);
console.log("productLabels:", productLabels);

const availableInventory = products.filter(
  (item) => item.inStock === true && item.stock > 0
);
const clearanceDeals = products.filter(
  (item) => item.category === "Peripherals" && item.price <= 50
);
console.log("availableInventory:", availableInventory);
console.log("clearanceDeals:", clearanceDeals);

const armProduct = products.find((item) => item.id === 104);
console.log("Found id 104 title:", armProduct?.title);

const missingItem = products.find((item) => item.id === 999);
const missingRating = missingItem?.specs?.rating ?? "Not Rated";
console.log("Missing item rating:", missingRating);

const { title: firstTitle, price: firstPrice } = products[0];
console.log("First product:", firstTitle, firstPrice);

const prices = [120, 45, 35, 85, 150];
const [topPrice, runnerUpPrice, ...otherPrices] = prices;
console.log("Prices:", { topPrice, runnerUpPrice, otherPrices });

const updatedArmProduct = { ...armProduct, price: 79, stock: 12 };
console.log("Updated arm copy:", updatedArmProduct);
console.log("Original products[3].price:", products[3].price);