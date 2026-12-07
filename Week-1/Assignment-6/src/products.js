
export const products = [
    {
        id: 1,
        name: "Lenovo IdeaPad",
        category: "laptop",
        price: 45000,
        stock: 8,
        ram: "8GB"
    },
    {
        id: 2,
        name: "ASUS Vivobook",
        category: "laptop",
        price: 55000,
        stock: 5,
        ram: "16GB"
    },
    {
        id: 3,
        name: "MacBook Air",
        category: "laptop",
        price: 90000,
        stock: 3,
        ram: "16GB"
    },
    {
        id: 4,
        name: "Dell Inspiron",
        category: "laptop",
        price: 60000,
        stock: 0,
        ram: "16GB"
    },
    {
        id: 5,
        name: "Logitech Mouse",
        category: "accessories",
        price: 1500,
        stock: 20
    },
    {
        id: 6,
        name: "Mechanical Keyboard",
        category: "accessories",
        price: 3500,
        stock: 12
    }
];

// Normalize product names for reliable searching.
export function normalizeName(name) {
    return name.trim().toLowerCase();
}

// Extract numeric RAM capacity from values such as "8GB" and "16GB".
export function getRamCapacity(ram) {
    if (typeof ram !== "string") {
        return null;
    }

    const match = ram.match(/^(\d+)\s*GB$/i);

    return match ? Number(match[1]) : null;
}

// Tool function 1: Search for one product.
export function searchProduct(productName) {
    const normalizedName = normalizeName(productName);

    const product = products.find(
        item => normalizeName(item.name) === normalizedName
    );

    if (!product) {
        return {
            found: false,
            message: `Product "${productName}" was not found in our store.`
        };
    }

    return {
        found: true,
        ...product,
        available: product.stock > 0,
        currency: "INR"
    };
}

// Tool function 2: Filter products by category, price and RAM.
export function filterProducts({
    category,
    maxPrice,
    minRamGB
}) {
    const normalizedCategory = category.trim().toLowerCase();

    return products.filter(product => {
        // Category must match.
        if (product.category !== normalizedCategory) {
            return false;
        }

        // Maximum price is inclusive.
        if (
            maxPrice !== undefined &&
            product.price > maxPrice
        ) {
            return false;
        }

        // Apply RAM requirement only when supplied.
        if (minRamGB !== undefined) {
            const ramCapacity = getRamCapacity(product.ram);

            // Products without RAM information do not qualify.
            if (ramCapacity === null || ramCapacity < minRamGB) {
                return false;
            }
        }

        return true;
    }).map(product => ({
        ...product,
        available: product.stock > 0,
        currency: "INR"
    }));
}

// Tool function 3: Check product availability.
export function checkStock(productName) {
    const normalizedName = normalizeName(productName);

    const product = products.find(
        item => normalizeName(item.name) === normalizedName
    );

    if (!product) {
        return {
            found: false,
            message: `Product "${productName}" was not found in our store.`
        };
    }

    return {
        found: true,
        productName: product.name,
        stock: product.stock,
        available: product.stock > 0,
        status: product.stock > 0 ? "In stock" : "Out of stock"
    };
}

// Bonus function: Calculate the price of a product bundle.
export function calculateBundle(items, budget) {
    const results = [];
    let total = 0;

    for (const item of items) {
        const product = products.find(
            product => product.id === item.productId
        );

        if (!product) {
            return {
                success: false,
                message: `Product ID ${item.productId} was not found.`
            };
        }

        if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
            return {
                success: false,
                message: "Each quantity must be a positive integer."
            };
        }

        if (product.stock < item.quantity) {
            return {
                success: false,
                message: `Insufficient stock for ${product.name}. Available: ${product.stock}.`
            };
        }

        const subtotal = product.price * item.quantity;
        total += subtotal;

        results.push({
            productName: product.name,
            quantity: item.quantity,
            unitPrice: product.price,
            subtotal
        });
    }

    return {
        success: true,
        currency: "INR",
        items: results,
        totalPrice: total,
        budget,
        withinBudget: budget === undefined ? null : total <= budget,
        remainingBudget: budget === undefined ? null : budget - total
    };
}
