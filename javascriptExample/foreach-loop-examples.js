
// CS 290 Demo: Looping with Arrays – forEach vs for vs for...of
//************
//  Example 1: Doubling Numbers
//************
const numbers = [2, 4, 6, 8];

console.log("Example 1: Doubling Numbers");

//  Using .forEach() — most readable for doing something with each item
numbers.forEach(function(num) {
  console.log(num * 2);
});
console.log(" ");
//  Using traditional for loop — gives full control with index
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i] * 2);
}
console.log(" ");

// Using for...of — clean way to access values directly
for (let num of numbers) {
  console.log(num * 2);
}
console.log(" ");

console.log(""); // spacer
//************
// Example 2: Greeting Users by Name
//************
const users = ["Victoria", "Willy", "Jordan"];

console.log("Example 2: Greeting Users");

// .forEach() — use this when you want to run a command for each name
users.forEach(function(name) {
  console.log("Hello, " + name + "!");
});
console.log(" ");

//  for loop — if you need index or want to modify
for (let i = 0; i < users.length; i++) {
  console.log("Hello, " + users[i] + "!");
}
console.log(" ");

// for...of — simple and clean
for (let name of users) {
  console.log("Hello, " + name + "!");
}
console.log(" ");

console.log(""); // spacer

//************
// Example 3: Shopping Cart Items
//************
const cart = [
  { item: "Notebook", price: 3.50 },
  { item: "Pen", price: 1.25 },
  { item: "Backpack", price: 25.00 }
];

console.log("Example 3: Shopping Cart");

// .forEach() with arrow function — cleanest modern way
cart.forEach(product => {
  console.log(product.item + " – $" + product.price.toFixed(2));
});
console.log(" ");

// for loop — useful if you need the index
for (let i = 0; i < cart.length; i++) {
  const product = cart[i];
  console.log(product.item + " – $" + product.price.toFixed(2));
}
console.log(" ");

// for...of — preferred if you only need the item
for (let product of cart) {
  console.log(product.item + " – $" + product.price.toFixed(2));
}

// Find the price of the Pen 
let penProduct = cart.find((product) => (product.item == "Pen") );
console.log("The price of the pen is "+ penProduct.price);

// Add a new product to the cart
const newProduct = {item: "Mouse", price: 25.50};
cart.push(newProduct);

// for...of — preferred if you only need the item
for (let product of cart) {
  console.log(product.item + " – $" + product.price.toFixed(2));
}