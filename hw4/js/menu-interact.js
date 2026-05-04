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
    const qtyInput = item.querySelector('.qty-input');
    const qty = qtyInput.value;

    console.log(`Updated quantity: ${name} x ${qty}`);
}

function removeSelectedItem(event) {
    event.stopPropagation();

    const item = event.target.closest('.menu-item');
    const name = item.dataset.name;

    const qtyInput = item.querySelector('.qty-input');
    const confirmBtn = item.querySelector('.confirm-btn');
    const removeBtn = item.querySelector('.remove-btn');

    qtyInput.value = '';
    qtyInput.style.display = 'none';
    confirmBtn.style.display = 'none';
    removeBtn.style.display = 'none';

    item.classList.remove('selected');

    console.log(`Removed item: ${name}`);
}


