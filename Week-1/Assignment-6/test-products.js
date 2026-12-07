
import {
    searchProduct,
    filterProducts,
    checkStock,
    calculateBundle
} from "./src/products.js";

console.log("\n1. SEARCH PRODUCT");
console.log(searchProduct("MacBook Air"));

console.log("\n2. UNKNOWN PRODUCT");
console.log(searchProduct("HP Pavilion"));

console.log("\n3. LAPTOPS WITHIN INR 60000");
console.log(filterProducts({
    category: "laptop",
    maxPrice: 60000
}));

console.log("\n4. LAPTOPS WITH 16GB RAM WITHIN INR 60000");
console.log(filterProducts({
    category: "laptop",
    maxPrice: 60000,
    minRamGB: 16
}));

console.log("\n5. CHECK DELL STOCK");
console.log(checkStock("Dell Inspiron"));

console.log("\n6. BUNDLE PRICE");
console.log(calculateBundle(
    [
        { productId: 2, quantity: 1 },
        { productId: 5, quantity: 1 }
    ],
    60000
));

