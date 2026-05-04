/*
  Name: Jacob Todd
  Date: 04/26/2026
  Class: CS 290 – Web Development
  WebSite URL: __________________
  Instructions:
  - Add your name, date, and class above.
  - Provide a detailed comment header before each function describing what it does.
  - Leave all TODO comments in place while working. Remove them only after completing each function.
  - Use clear variable names and add inline comments to explain your logic.
*/

const deliveryFee = 5.00;

// Byte Bistro Menu – price map (remove)
// Add the items and prices for your restrauant 
const taxRates = {
    "Corvallis": 0,
    "New York City": 0.05,
    "Dublin": 0.07,
    "DUMMYCITY1": 0.05,
    "DUMMYCITY2": 0.00
}

const priceMap = {
    "Recursive Ravioli": 10.00,
    "Shepherd Pie": 12.00,
    "Chicken Soup": 9.00,
    "Chicken Alfredo": 15.50,
    "Spaghetti": 15.00,
    "Waffle Dessert": 7.00,
    "Chocolate Chip Cookie": 2.00,
    "Lemondae": 3.00,
    "Coke": 1.00,
    "Coffee": 2.00,
    //"Sugar": 0.00,
    //"Cream": 0.00,
    "Sugar": 1.00,
    "Cream": 1.00,
    "DUMMY_ENTREE1": 10.00,
    "DUMMY_ENTREE2": 12.00,
    "DUMMY_DRINK": 2.00,
    "DUMMY_DESSERT": 4.00,
    "DUMMY_ADDON1": 1.00,
    "DUMMY_ADDON2": 2.00
};

function findOrderByCustomer(orders, name) {
    let order = orders.find(order => order.customer == name);
    if(order){
        return order
    }
    else{
        console.log(name + ": not in odders")
        return null;
    }
}

function calculateSubtotal(order, prices) {
    let subtotal = 0;
    order.entrees.forEach(entree => {
        if(prices[entree.name] !== undefined){
            subtotal += prices[entree.name] * entree.quantity;
        }
        else{
            console.log("Invalid entree: " + entree.name);
        }
    })
    order.drinks.forEach(drink => {
        if(prices[drink.name] !== undefined){
            subtotal += prices[drink.name] * drink.quantity;
        }
        else{
            console.log("Invalid drink: " + drink.name);
        }
    })
    order.desserts.forEach(dessert => {
        if(prices[dessert.name] !== undefined){
            subtotal += prices[dessert.name] * dessert.quantity;
        }
        else{
            console.log("Invalid dessert: " + derssert.name);
        }
    })
    order.addOns.forEach(addOn => {
        if(prices[addOn] !== undefined){
            subtotal += prices[addOn];
        }
        else{
            console.log("Invalid add-on: " + addOn);
        }
    })

    return subtotal;
    
    //Repeat for drinks, desserts, and addOns (no quantity for addOns)
}

function calculateTip(subtotal, percent) {
    if(percent === 0){
        return 0;
    }
    return subtotal * (percent / 100);
}



function printReceipt(order, prices, taxRates) {
    const subtotal = calculateSubtotal(order, prices);
    const tip = calculateTip(subtotal, order.tipPercent);
    const tax = calculateTax(subtotal, order.city, taxRates);
    const deliveryCost = (subtotal > 0 && order.delivery) ? deliveryFee : 0;
    const total = subtotal + tip + tax + deliveryCost;

    console.log("BYTE BISTRO RECEIPT – " + order.customer);
    console.log("Date: " + order.date);
    console.log("----------------------------------------");

    if (Array.isArray(order.entrees)) {
    order.entrees.forEach(function(item) {
      const cost = prices[item.name] * item.quantity;
      console.log("Entree: " + item.name + " x" + item.quantity + " – $" + cost.toFixed(2));
    });
    }

    if (Array.isArray(order.drinks)) {
    order.drinks.forEach(function(item) {
      const cost = prices[item.name] * item.quantity;
      console.log("Drink: " + item.name + " x" + item.quantity + " – $" + cost.toFixed(2));
    });
    }
    if (Array.isArray(order.desserts)) {
    order.desserts.forEach(function(item) {
      const cost = prices[item.name] * item.quantity;
      console.log("Dessert: " + item.name + " x" + item.quantity + " – $" + cost.toFixed(2));
    });
    }
    order.addOns.forEach( function(item){
            console.log("Addon: " + item + " - $" + prices[item]);
        }

    )

    console.log("SUBTOTAL: $" + subtotal.toFixed(2));
    console.log("TIP: $" + tip.toFixed(2));
    console.log("TAX: $" + tax.toFixed(2));
    console.log("DELIVERY: $" + deliveryCost.toFixed(2));
    console.log("TOTAL: $" + total.toFixed(2));
}


function validateOrder(order) {
    if(order.customer === undefined){
        return false;
    }
    if(order.date === undefined){
        return false;
    }
    if(order.entrees.length === 0 && order.drinks.length === 0 && order.desserts.length === 0 && order.addOns.length === 0){
        return false;
    }
    return true;
}

function addOrder(orders, newOrder) {
    if(validateOrder(newOrder) === true){
        orders.push(newOrder);
    }
}


// --- HW 3 ONLY ---
// These functions will be completed later.
// Ignore for Activity 8.
function calculateTax(subtotal, city, taxRates) {
    return subtotal * taxRates[city];

}
function calculateTotal(order, prices, taxRates) {
    const subtotal = calculateSubtotal(order, prices);
    const tip = calculateTip(subtotal, order.tipPercent);
    const tax = calculateTax(subtotal, order.city, taxRates);
    const deliveryCost = (subtotal > 0 && order.delivery) ? deliveryFee : 0;

    return subtotal + tip + tax + deliveryCost;
}


// --- TESTING SECTION (Call Your Functions Below) ---
/*
const orders = require('./orders.js');
// Find a customer's order and print it
const order = findOrderByCustomer(orders, "Willy");
if (order) printReceipt(order, priceMap, taxRates);

// Add a new order
const newOrder = {
  customer: "Test Customer",
  date: "2025-04-23",
  city: "Corvallis",
  delivery: true,
  tipPercent: 12,
  entrees: [{ name: "Spaghetti", quantity: 1 }],
  drinks: [{ name: "Coffee", quantity: 1 }],
  desserts: [{ name: "Waffle Dessert", quantity: 1 }],
  addOns: ["Sugar"]
};
addOrder(orders, newOrder);

// Invalid order (should fail validation)
const badOrder = {
  customer: "Bad Customer",
  date: "2025-04-24",
  city: "Corvallis",
  delivery: false,
  tipPercent: 15,
  entrees: [],
  drinks: [],
  desserts: [],
  addOns: []
};
addOrder(orders, badOrder);

// Print all receipts and daily summary
orders.forEach(function(order) {
  printReceipt(order, priceMap, taxRates);
});
*/
