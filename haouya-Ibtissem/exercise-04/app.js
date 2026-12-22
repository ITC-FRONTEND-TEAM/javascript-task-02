import { products } from "./data.js";
//Exo4:
//3
function getCatalogStats(list) {
  const totalCount = list.length;
  const sum=list.reduce((acc, p) => acc + p.price, 0);
  const avgPrice=totalCount === 0 ? null : Math.round(sum / totalCount);
  const inStockTotal=list.filter(p => p.inStock === true && p.stock > 0).length;
  return {totalCount,avgPrice,inStockTotal};
}
//4
const maxPriceInput = document.querySelector("#max-price-input");
document.querySelector("#filter-submit-btn").addEventListener("click", () => {
  const budget=Number(maxPriceInput.value);
  const filtered=products.filter(product => product.price <= budget);
  const stats=getCatalogStats(filtered);
  document.querySelector("#matching-count").textContent = stats.totalCount;
  document.querySelector("#avg-price-display").textContent =
    stats.avgPrice !== null ? `$${stats.avgPrice}` : "-";
  document.querySelector("#in-stock-count").textContent = stats.inStockTotal;
  const results = document.querySelector("#catalog-results");
  results.textContent = "";
  filtered.forEach(p => {
    const item = document.createElement("div");
    item.className = "item";
    const name = document.createElement("span");
    name.textContent = p.title;
    const price = document.createElement("span");
    price.textContent = `$${p.price}`;
    item.append(name, price);
    results.append(item);
  });
});