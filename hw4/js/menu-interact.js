let entrees = [];
let beverages = [];
let desserts = [];

document.querySelectorAll('.menu-item').forEach(function(item) {
    item.addEventListener('click', handleItemClick);

    item.querySelector('.confirm-btn').addEventListener('click', confirmSelectedItem);
    item.querySelector('.remove-btn').addEventListener('click', removeSelectedItem);
});

function handleItemClick(event) {
    const item = event.currentTarget;

    const name = item.dataset.name;
    const price = parseFloat(item.dataset.price);
    const category = item.dataset.category;

    console.log(`Clicked: ${name} | Price: ${price} | Category: ${category}`);

    const qtyInput = item.querySelector('.qty-input');
    const confirmBtn = item.querySelector('.confirm-btn');
    const removeBtn = item.querySelector('.remove-btn');

    qtyInput.style.display = 'inline-block';
    confirmBtn.style.display = 'inline-block';
    removeBtn.style.display = 'inline-block';

    item.classList.add('selected');
    qtyInput.focus();
}


function confirmSelectedItem(event) {
  event.stopPropagation();

  const item = event.target.closest('.menu-item');

  const name = item.dataset.name;
  const price = parseFloat(item.dataset.price);
  const category = item.dataset.category;

  const qtyInput = item.querySelector('.qty-input');
  const quantity = parseInt(qtyInput.value);

  if(isNaN(quantity) || quantity < 1){
      console.log("invalid quantity for item: " + name)
      return;
  }

  const selectedItem = {
    name: name,
    price: price,
    quantity: quantity
  };

  updateSelectedArray(category, selectedItem);
  updateLiveOrder();

  console.log(`Confirmed: ${name} x ${quantity}`);
}

function updateLiveOrder() {
  updateList("entree-list", entrees);
  updateList("beverage-list", beverages);
  updateList("dessert-list", desserts);
}

function updateList(listId, items) {
  const list = document.getElementById(listId);
  list.innerHTML = "";

  items.forEach(function(item) {
    const li = document.createElement("li");
    li.textContent = `${item.name} x ${item.quantity}`;
    list.appendChild(li);
  });
}

function removeSelectedItem(event) {
  event.stopPropagation();

  const item = event.target.closest('.menu-item');

  const name = item.dataset.name;
  const category = item.dataset.category;

  removeFromSelectedArray(category, name);

  const qtyInput = item.querySelector('.qty-input');
  const confirmBtn = item.querySelector('.confirm-btn');
  const removeBtn = item.querySelector('.remove-btn');

  qtyInput.value = "";
  qtyInput.style.display = "none";
  confirmBtn.style.display = "none";
  removeBtn.style.display = "none";

  item.classList.remove("selected");

  updateLiveOrder();

  console.log(`Removed item: ${name}`);
}

function removeFromSelectedArray(category, name) {

  if (category === "entree") {
    // Remove the item from the entrees array
    entrees = entrees.filter(function(item) {
      return item.name !== name;
    });

  } 
  else if (category === "beverage") {
    beverages = beverages.filter(function(item) {
      return item.name !== name;
    });


  } 
  else if (category === "dessert") {
    desserts = desserts.filter(function(item) {
      return item.name !== name;
    });
  }
}

function updateSelectedArray(category, selectedItem) {

    if (category === "entree") {

        // Check whether this entrée is already in the entrees array
        const existingItem = entrees.find(function(item) {
            return item.name === selectedItem.name;
        });

        if (existingItem) {
        // If it already exists, update the quantity
            existingItem.quantity = selectedItem.quantity;
        } 
        else {
            // If it does not exist yet, add it to the array
            entrees.push(selectedItem);
        }

    } 
    else if (category === "beverage") {
        // Check whether this entrée is already in the entrees array
        const existingItem = beverages.find(function(item) {
            return item.name === selectedItem.name;
        });

        if (existingItem) {
            // If it already exists, update the quantity
            existingItem.quantity = selectedItem.quantity;
        } 
        else {
            // If it does not exist yet, add it to the array
            beverages.push(selectedItem);
        }

    } 
    else if (category === "dessert") {
        // Check whether this entrée is already in the entrees array
        const existingItem = desserts.find(function(item) {
            return item.name === selectedItem.name;
        });

        if (existingItem) {
            // If it already exists, update the quantity
            existingItem.quantity = selectedItem.quantity;
        } 
        else {
            // If it does not exist yet, add it to the array
            desserts.push(selectedItem);
        }

    }
}
