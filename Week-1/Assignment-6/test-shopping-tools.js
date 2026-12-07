
import { webcrypto } from "node:crypto";

// Initialize global crypto before importing LangChain.
if (!globalThis.crypto) {
    globalThis.crypto = webcrypto;
}

// Import tools after the crypto fix.
const {
    searchProductTool,
    filterProductsTool,
    checkStockTool,
    calculateBundleTool
} = await import("./src/shoppingTools.js");

async function runTests() {
    console.log("\n========== TOOL TESTS ==========");

    // TEST 1: Search existing product.
    console.log("\nTEST 1: Search MacBook Air");
    console.log(
        await searchProductTool.invoke({
            productName: "MacBook Air"
        })
    );

    // TEST 2: Search unknown product.
    console.log("\nTEST 2: Search unknown product");
    console.log(
        await searchProductTool.invoke({
            productName: "HP Pavilion"
        })
    );

    // TEST 3: Filter laptops within INR 60000.
    console.log("\nTEST 3: Filter laptops by budget");
    console.log(
        await filterProductsTool.invoke({
            category: "laptop",
            maxPrice: 60000
        })
    );

    // TEST 4: Filter laptops with 16GB RAM.
    console.log("\nTEST 4: Filter laptops with 16GB RAM");
    console.log(
        await filterProductsTool.invoke({
            category: "laptop",
            maxPrice: 60000,
            minRamGB: 16
        })
    );

    // TEST 5: Check Dell stock.
    console.log("\nTEST 5: Check Dell stock");
    console.log(
        await checkStockTool.invoke({
            productName: "Dell Inspiron"
        })
    );

    // TEST 6: Check ASUS stock.
    console.log("\nTEST 6: Check ASUS stock");
    console.log(
        await checkStockTool.invoke({
            productName: "ASUS Vivobook"
        })
    );

    // TEST 7: Calculate bundle price.
    console.log("\nTEST 7: Calculate bundle");
    console.log(
        await calculateBundleTool.invoke({
            items: [
                { productId: 2, quantity: 1 },
                { productId: 5, quantity: 1 }
            ],
            budget: 60000
        })
    );

    // TEST 8: Validate empty product name.
    console.log("\nTEST 8: Invalid product name");

    try {
        await searchProductTool.invoke({
            productName: ""
        });

        console.log("FAIL: Invalid input was accepted.");
    } catch (error) {
        console.log("PASS: Invalid input rejected.");
    }

    // TEST 9: Validate negative budget.
    console.log("\nTEST 9: Negative budget");

    try {
        await filterProductsTool.invoke({
            category: "laptop",
            maxPrice: -1000
        });

        console.log("FAIL: Negative budget was accepted.");
    } catch (error) {
        console.log("PASS: Negative budget rejected.");
    }

    console.log("\n========== ALL TESTS COMPLETED ==========");
}

runTests().catch(error => {
    console.error("TEST ERROR:", error);
});
