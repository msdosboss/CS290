'use strict';

const priceMap = {
    "Recursive Raviloli": 10.00,
    "Shepherd Pie": 12.00,
    "Chicken Soup": 9.00,
    "Chicken Alfredo": 15.50,
    "Spaghetti" : 15.00,
    "Waffle Dessert" : 7.00,
    "Chocolate Chip Cookies": 2.00,
    "Lemonade": 3.00,
    "Coke": 2.00
};

const order = {
  customer: "Victoria",
  date: "2025-05-01",
  city: "Corvallis",
  delivery: true,
  tipPercent: 15,

  entrees: [
    { name: "Spaghetti", quantity: 1 },
    { name: "Chicken Soup", quantity: 1 }
  ],

  drinks: [
    { name: "Lemonade", quantity: 2 },
    { name: "Coke", quantity: 1 }
  ],

  desserts: [
    { name: "Waffle Dessert", quantity: 1 }
  ],

  addOns: []
};

order.drinks.forEach(function(item) {
    console.log(item.name, item.quantity);
});
