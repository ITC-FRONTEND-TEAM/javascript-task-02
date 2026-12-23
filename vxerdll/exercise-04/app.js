
// Exercise 4

// 1. Select HTML Elements

const maxPriceInput = document.querySelector("#max-price-input");
const filterButton = document.querySelector("#filter-submit-btn");

const matchingCount = document.querySelector("#matching-count");
const avgPriceDisplay = document.querySelector("#avg-price-display");
const inStockCount = document.querySelector("#in-stock-count");

const catalogResults = document.querySelector("#catalog-results");


// 2. Function: getCatalogStats()

function getCatalogStats(list) {

    let totalCount = list.length;
    let totalPrice = 0;
    let inStockTotal = 0;

    for (const item of list) {
        totalPrice += item.price;

        if (item.inStock === true && item.stock > 0) {
            inStockTotal++;
        }
    }

    let avgPrice = null;

    if (totalCount > 0) {
        avgPrice = totalPrice / totalCount;
    }

    return {
        totalCount,
        avgPrice,
        inStockTotal
    };
}


// 3. Filter Button Event

filterButton.addEventListener("click", () => {

    const budget = Number(maxPriceInput.value);

    const filteredProducts = products.filter(item => {
        return item.price <= budget;
    });


    // Calculate Statistics

    const stats = getCatalogStats(filteredProducts);


    // Update HTML

    matchingCount.textContent = stats.totalCount;

    avgPriceDisplay.textContent = stats.avgPrice !== null
        ? `$${stats.avgPrice}`
        : "-";

    inStockCount.textContent = stats.inStockTotal;


    // Display Products

    catalogResults.textContent = "";

    for (const item of filteredProducts) {

        const productElement = document.createElement("p");

        productElement.textContent =
            `${item.title} - $${item.price}`;

        catalogResults.appendChild(productElement);
    }

});
