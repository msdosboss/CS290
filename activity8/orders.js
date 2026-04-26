// orders.js – Byte Bistro sample order data

const orders = [
  {
    customer: "Victoria",
    date: "2026-04-11",
	city: "Corvallis",
    delivery: true,
    tipPercent: 20,
    entrees: [
      { name: "Shepherd Pie", quantity: 1 },
      { name: "Recursive Ravioli", quantity: 2 }
    ],
    drinks: [
      { name: "Coffee", quantity: 2 }
    ],
    desserts: [],
    addOns: []
  },
  {
    customer: "Willy",
    date: "2026-04-11",
	city: "Corvallis",
    delivery: false,
    tipPercent: 15,
    entrees: [],
    drinks: [
      { name: "Coke", quantity: 1 }
    ],
    desserts: [
      { name: "Waffle Dessert", quantity: 1 }
    ],
    addOns: []
  },
  {
    customer: "Alex Byte",
    date: "2026-04-12",
	city: "New York City",
    delivery: true,
    tipPercent: 18,
    entrees: [
      { name: "Chicken Soup", quantity: 2 }
    ],
    drinks: [
      { name: "Coffee", quantity: 1 },
      { name: "Soda", quantity: 1 }
    ],
    desserts: [
      { name: "Waffle Dessert", quantity: 1 },
      { name: "Chocolate Chip Cookie", quantity: 1 }
    ],
    addOns: ["Cream"]
  },
  {
    customer: "Riley",
    date: "2026-04-12",
	city: "Dublin",
    delivery: false,
    tipPercent: 10,
    entrees: [
      { name: "Spaghetti", quantity: 1 }
    ],
    drinks: [],
    desserts: [],
    addOns: ["Sugar"]
  },
  {
    customer: "Sammy",
    date: "2026-04-13",
	city: "New York City",
    delivery: true,
    tipPercent: 15,
    entrees: [
      { name: "Recursive Ravioli", quantity: 1 },
      { name: "Chicken Alfredo", quantity: 1 }
    ],
    drinks: [
      { name: "Coke", quantity: 1 }
    ],
    desserts: [
      { name: "Chocolate Chip Cookie", quantity: 1 }
    ],
    addOns: ["Sugar"]
  },
  {
    customer: "Jordan",
    date: "2026-04-13",
	city: "Dublin",
    delivery: false,
    tipPercent: 0,
    entrees: [
      { name: "Chicken Soup", quantity: 1 }
    ],
    drinks: [
      { name: "Coffee", quantity: 1 }
    ],
    desserts: [],
    addOns: []
  },
  {
    customer: "Remy",
    date: "2026-04-15",
	city: "New York City",
    delivery: false,
    tipPercent: 10,
    entrees: [
      { name: "Spaghetti", quantity: 1 },
      { name: "Shepherd Pie", quantity: 2 },
      { name: "Recursive Ravioli", quantity: 1 }
    ],
    drinks: [],
    desserts: [],
    addOns: []
  }
];

module.exports = orders;
