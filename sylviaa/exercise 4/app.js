function getCatalogStats(list) {

    const totalCount = list.length;

    const avgPrice = totalCount === 0
        ? null
        : list.reduce((sum, product) => sum + product.price, 0) / totalCount;

    const inStockTotal = list.filter(product => {
        return product.inStock === true && product.stock > 0;
    }).length;

    return {
        totalCount,
        avgPrice,
        inStockTotal
    };
}
//3
function getCatalogStats(list) {

    const totalCount = list.length;

    const avgPrice = totalCount === 0
        ? null
        : list.reduce((sum, product) => sum + product.price, 0) / totalCount;

    const inStockTotal = list.filter(product => {
        return product.inStock === true && product.stock > 0;
    }).length;

    return {
        totalCount,
        avgPrice,
        inStockTotal
    };
}
//4
function updateDashboard() {

    const budget = Number(maxPriceInput.value);

    const filteredProducts = products.filter(product => {
        return product.price <= budget;
    });

    const stats = getCatalogStats(filteredProducts);

    matchingCount.textContent = stats.totalCount;

    avgPriceDisplay.textContent =
        stats.avgPrice !== null ? `$${stats.avgPrice}` : "-";

    inStockCount.textContent = stats.inStockTotal;

    catalogResults.replaceChildren();

    filteredProducts.forEach(product => {

        const li = document.createElement("li");

        li.textContent = `${product.title} — $${product.price}`;

        catalogResults.appendChild(li);

    });
}

filterButton.addEventListener("click", updateDashboard);

updateDashboard();