function changeFact(button) {
  // Find the card that contains this button
  const card = button.parentElement;

  // List of possible facts (students can customize these)
  const facts = [
    "Orcas are god like beings",
    "Orcas are highly intelligent",
    "Orcas are apex predators",
    "Orcas typically live 50 years",
    "Orcas have their own language"
  ];

  // Find the paragraph that displays the current fact
  const factElement = card.querySelector('.fact-text');

  // Find the index of the current fact in the list
  let currentIndex = facts.indexOf(factElement.textContent);

  // Move to the next fact in the list
  // The % operator makes it loop back to the start
  let nextIndex = (currentIndex + 1) % facts.length;

  // Update the text on the page
  factElement.textContent = facts[nextIndex];
}

function changeImage(button) {
  // Find the card that contains this button
  const card = button.parentElement;

  // Find the <img> inside the same card
  const img = card.querySelector('img');

  // List of possible images (students should update this list)
  const images = [
    "images/pet1.webp",
    "images/pet2.jpg",
    "images/pet3.jpg"
  ];

  // Generate a random index from 0 to images.length - 1
  // Math.random() gives a number between 0 and 1
  // Multiply by length → range becomes 0 to length
  // Math.floor() → rounds down to a whole number (valid index)
  const index = Math.floor(Math.random() * images.length);

  // Update the image source to the randomly selected file
  img.src = images[index];
}
