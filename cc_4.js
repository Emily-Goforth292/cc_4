<!DOCTYPE html>
let inventory = [
    { name: "Laptop", category: "electronics", price: 1000, stock: 10 },
    { name: "T-Shirt", category: "apparel", price: 25, stock: 50 },
    { name: "Bread", category: "groceries", price: 4, stock: 100 },
    { name: "Soap", category: "household", price: 5, stock: 40 },
    { name: "Headphones", category: "electronics", price: 150, stock: 15 }
];
for (let product of inventory) {
    let discountRate = 0;

    switch (product.category) {
        case "electronics":
            discountRate = 0.20;
            break;
        case "apparel":
            discountRate = 0.15;
            break;
        case "groceries":
        case "household":
            discountRate = 0.10;
            break;
        default:
            discountRate = 0;
    }
    product.price -= (product.price * discountRate);
}
let customers = [
    { type: "student", cart: ["Laptop", "Bread"] },
    { type: "senior", cart: ["T-Shirt", "Soap", "Headphones"] },
    { type: "regular", cart: ["Laptop"] }
];

for (let i = 0; i < customers.length; i++) {
    let customer = customers[i];
    let totalCost = 0;
    customer.cart.forEach(itemName => {
        let product = inventory.find(p => p.name === itemName);
        if (product && product.stock > 0) {
            totalCost += product.price;
            product.stock -= 1; // Reduce inventory
        }
    });
    let extraDiscount = 0;
    if (customer.type === "student") {
        extraDiscount = 0.05;
    } else if (customer.type === "senior") {
        extraDiscount = 0.07;
    }

    totalCost -= (totalCost * extraDiscount);
    console.log(`Customer ${i + 1} (${customer.type}): Total Cost: $${totalCost.toFixed(2)}`);
}

console.log("--- Post-Checkout Product Audit ---");
const firstProduct = inventory[0];
console.log(`Detailed View: ${firstProduct.name}`);
for (let key in firstProduct) {
    console.log(`${key}: ${firstProduct[key]}`);
}

console.log("--- Full Inventory Update ---");
for (let product of inventory) {
    for (const [key, value] of Object.entries(product)) {
        console.log(`${key.toUpperCase()}: ${value}`);
    }
    console.log("-----------------------");
}
