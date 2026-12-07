
import { tool } from "@langchain/core/tools";
import { z } from "zod";

import {
    searchProduct,
    filterProducts,
    checkStock,
    calculateBundle
} from "./products.js";

// Tool 1: Search for an exact product name.
export const searchProductTool = tool(
    async ({ productName }) => {
        console.log(
            `[TOOL EXECUTED] search_product: ${productName}`
        );

        return JSON.stringify(
            searchProduct(productName)
        );
    },
    {
        name: "search_product",
        description:
            "Search the internal store catalogue for one exact product name. Returns its store price, category, specifications and stock information. Use for questions about a specific product's store price or details.",
        schema: z.object({
            productName: z.string()
                .trim()
                .min(1)
                .describe("Exact product name to search for.")
        })
    }
);

// Tool 2: Filter products by category, budget and RAM.
export const filterProductsTool = tool(
    async ({ category, maxPrice, minRamGB }) => {
        console.log(
            "[TOOL EXECUTED] filter_products:",
            { category, maxPrice, minRamGB }
        );

        return JSON.stringify({
            currency: "INR",
            filters: {
                category,
                maxPrice: maxPrice ?? null,
                minRamGB: minRamGB ?? null
            },
            products: filterProducts({
                category,
                maxPrice,
                minRamGB
            })
        });
    },
    {
        name: "filter_products",
        description:
            "Filter the internal store catalogue by product category, optional maximum price and optional minimum RAM. Maximum price is inclusive. Returns matching products including stock information. Use for product recommendations and category-based searches.",
        schema: z.object({
            category: z.string()
                .trim()
                .min(1)
                .describe("Product category, such as laptop or accessories."),
            maxPrice: z.number()
                .nonnegative()
                .finite()
                .optional()
                .describe("Optional maximum price in INR, inclusive."),
            minRamGB: z.number()
                .int()
                .positive()
                .finite()
                .optional()
                .describe("Optional minimum RAM capacity in GB.")
        })
    }
);

// Tool 3: Check stock for a specific product.
export const checkStockTool = tool(
    async ({ productName }) => {
        console.log(
            `[TOOL EXECUTED] check_stock: ${productName}`
        );

        return JSON.stringify(
            checkStock(productName)
        );
    },
    {
        name: "check_stock",
        description:
            "Check the current fictional stock quantity and availability of one product in the internal store. Use when a user asks whether a specific product is available.",
        schema: z.object({
            productName: z.string()
                .trim()
                .min(1)
                .describe("Product name whose stock should be checked.")
        })
    }
);

// Bonus Tool 4: Calculate a bundle price and check the budget.
export const calculateBundleTool = tool(
    async ({ items, budget }) => {
        console.log(
            "[TOOL EXECUTED] calculate_bundle:",
            { items, budget }
        );

        return JSON.stringify(
            calculateBundle(items, budget)
        );
    },
    {
        name: "calculate_bundle",
        description:
            "Calculate the combined internal store price of multiple selected products and quantities. Checks stock availability and optionally compares the total with a user's INR budget. Use for bundle, multiple-product and shopping-list calculations.",
        schema: z.object({
            items: z.array(
                z.object({
                    productId: z.number()
                        .int()
                        .positive(),
                    quantity: z.number()
                        .int()
                        .positive()
                })
            ).min(1),
            budget: z.number()
                .nonnegative()
                .finite()
                .optional()
                .describe("Optional maximum shopping budget in INR.")
        })
    }
);
