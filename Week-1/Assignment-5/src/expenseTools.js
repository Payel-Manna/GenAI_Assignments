
import { tool } from "@langchain/core/tools";
import { z } from "zod";

// Starter expense data supplied in the assignment.
export const expenses = [
    { id: 1, category: "food", amount: 450 },
    { id: 2, category: "travel", amount: 1200 },
    { id: 3, category: "shopping", amount: 2500 },
    { id: 4, category: "food", amount: 800 },
    { id: 5, category: "entertainment", amount: 1500 },
    { id: 6, category: "travel", amount: 600 },
    { id: 7, category: "food", amount: 950 },
    { id: 8, category: "shopping", amount: 3000 },
    { id: 9, category: "utilities", amount: 1800 },
    { id: 10, category: "entertainment", amount: 700 }
];

export const monthlyBudget = 20000;

// 1. Calculate total expenditure.
export function calculateTotalExpenses() {
    return expenses.reduce(
        (total, expense) => total + expense.amount,
        0
    );
}

// 2. Calculate expenditure for one category.
export function calculateCategoryExpenses(category) {
    const normalizedCategory = category.trim().toLowerCase();

    const matchingExpenses = expenses.filter(
        expense => expense.category === normalizedCategory
    );

    if (matchingExpenses.length === 0) {
        return {
            found: false,
            category: normalizedCategory,
            message: "No recorded expenses for this category."
        };
    }

    const total = matchingExpenses.reduce(
        (sum, expense) => sum + expense.amount,
        0
    );

    return {
        found: true,
        category: normalizedCategory,
        total
    };
}

// 3. Group expenditure by category.
export function calculateExpenseBreakdown() {
    return expenses.reduce((breakdown, expense) => {
        breakdown[expense.category] =
            (breakdown[expense.category] || 0) + expense.amount;

        return breakdown;
    }, {});
}

// 4. Calculate budget status.
export function calculateBudgetStatus() {
    const total = calculateTotalExpenses();
    const remaining = monthlyBudget - total;

    return {
        monthlyBudget,
        totalExpenses: total,
        remainingBudget: remaining,
        exceeded: remaining < 0
    };
}

// 5. Optional helper: calculate whether a proposed purchase
// fits within the remaining budget.
// All arithmetic is performed by JavaScript.
export function checkProposedExpense(amount) {
    const status = calculateBudgetStatus();
    const remainingAfterPurchase = status.remainingBudget - amount;

    return {
        proposedAmount: amount,
        currentRemainingBudget: status.remainingBudget,
        remainingAfterPurchase,
        exceedsBudget: remainingAfterPurchase < 0,
        excessAmount: remainingAfterPurchase < 0
            ? Math.abs(remainingAfterPurchase)
            : 0
    };
}

// Custom tool 1: total expenses.
export const getTotalExpensesTool = tool(
    async () => {
        console.log("[TOOL EXECUTED] get_total_expenses");

        return JSON.stringify({
            currency: "INR",
            totalExpenses: calculateTotalExpenses()
        });
    },
    {
        name: "get_total_expenses",
        description:
            "Returns the exact total expenditure across all recorded expenses in INR. Use when the user asks how much they have spent in total.",
        schema: z.object({})
    }
);

// Custom tool 2: category expenditure.
export const getCategoryExpensesTool = tool(
    async ({ category }) => {
        console.log(
            `[TOOL EXECUTED] get_category_expenses: ${category}`
        );

        return JSON.stringify({
            currency: "INR",
            ...calculateCategoryExpenses(category)
        });
    },
    {
        name: "get_category_expenses",
        description:
            "Returns the recorded expenditure for one category, such as food, travel, shopping, entertainment or utilities. Reports when no expenses are recorded for that category.",
        schema: z.object({
            category: z.string().min(1).describe(
                "Expense category to look up, for example food, travel, shopping, entertainment or utilities."
            )
        })
    }
);

// Custom tool 3: expense breakdown.
export const getExpenseBreakdownTool = tool(
    async () => {
        console.log("[TOOL EXECUTED] get_expense_breakdown");

        return JSON.stringify({
            currency: "INR",
            breakdown: calculateExpenseBreakdown()
        });
    },
    {
        name: "get_expense_breakdown",
        description:
            "Returns total expenditure grouped by each expense category. Use to identify the highest spending category and support data-grounded budgeting suggestions.",
        schema: z.object({})
    }
);

// Custom tool 4: budget status.
export const getBudgetStatusTool = tool(
    async () => {
        console.log("[TOOL EXECUTED] get_budget_status");

        return JSON.stringify({
            currency: "INR",
            ...calculateBudgetStatus()
        });
    },
    {
        name: "get_budget_status",
        description:
            "Returns the monthly budget, total expenditure, remaining balance and whether the budget is exceeded. Use for budget-related questions.",
        schema: z.object({})
    }
);

// Additional read-only tool for proposed purchases.
// This ensures purchase calculations are also deterministic.
export const checkProposedExpenseTool = tool(
    async ({ amount }) => {
        console.log(
            `[TOOL EXECUTED] check_proposed_expense: INR ${amount}`
        );

        return JSON.stringify({
            currency: "INR",
            ...checkProposedExpense(amount)
        });
    },
    {
        name: "check_proposed_expense",
        description:
            "Checks whether a proposed additional expense fits within the remaining monthly budget. Use when the user asks whether they can afford a specific purchase or additional spending amount.",
        schema: z.object({
            amount: z.number().positive().finite().describe(
                "Proposed additional expense amount in INR. Must be a positive finite number."
            )
        })
    }
);
