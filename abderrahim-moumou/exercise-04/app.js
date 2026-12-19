
import { products } from "../data.js";

function getCatalogStats(list) {
    const totalCount = list.length;

    const avgPrice = totalCount === 0
        ? null
        : list.reduce((sum, item) => sum + item.price, 0) / totalCount;

    const inStockTotal = list.filter(
        item => item.inStock === true && item.stock > 0
    ).length;

    return {
        totalCount,
        avgPrice,
        inStockTotal
    };
}

const maxPriceInput = document.querySelector("#max-price-input");
const filterButton = document.querySelector("#filter-submit-btn");

const matchingCount = document.querySelector("#matching-count");
const avgPriceDisplay = document.querySelector("#avg-price-display");
const inStockCount = document.querySelector("#in-stock-count");

const catalogResults = document.querySelector("#catalog-results");

function displayCatalog(list) {
    const stats = getCatalogStats(list);

    matchingCount.textContent = stats.totalCount;

    avgPriceDisplay.textContent = stats.avgPrice !== null
        ? `$${stats.avgPrice}`
        : "-";

    inStockCount.textContent = stats.inStockTotal;

    catalogResults.innerHTML = "";

    if (list.length === 0) {
        catalogResults.textContent = "No products found";
        return;
    }

    list.forEach(item => {
        const div = document.createElement("div");

        const name = document.createElement("span");
        const price = document.createElement("span");

        name.textContent = item.title;
        price.textContent = `$${item.price}`;

        div.appendChild(name);
        div.appendChild(price);

        catalogResults.appendChild(div);
    });
}

filterButton.addEventListener("click", () => {
    const budget = Number(maxPriceInput.value);

    const filteredProducts = products.filter(
        product => product.price <= budget
    );

    displayCatalog(filteredProducts);
});

displayCatalog(
    products.filter(product => product.price <= 100)
);
