// Global state for loaded plants
let allPlants = [];

// Render plant cards using DOM methods (no innerHTML)
const renderPlants = (plants) => {
  const grid = document.getElementById('plant-grid');
  if (!grid) return;

  grid.textContent = '';

  if (plants.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.textContent = 'No plants match your search or filter.';
    grid.append(emptyMsg);
    return;
  }

  plants.forEach((plant) => {
    const card = document.createElement('article');
    card.className = 'plant-card';

    const img = document.createElement('img');
    img.src = plant.image;
    img.alt = `${plant.name} - ${plant.category} plant`;

    const body = document.createElement('div');
    body.className = 'plant-card-body';

    const badge = document.createElement('span');
    badge.className = 'plant-badge';
    badge.textContent = plant.category;

    const title = document.createElement('h3');
    title.textContent = plant.name;

    const sun = document.createElement('p');
    sun.textContent = `Sunlight: ${plant.sunlight}`;

    const water = document.createElement('p');
    water.textContent = `Water: ${plant.water}`;

    const price = document.createElement('p');
    price.className = 'plant-price';
    price.textContent = plant.price;

    body.append(badge, title, sun, water, price);
    card.append(img, body);
    grid.append(card);
  });
};

// Fetch plant data from data/items.json
const loadPlants = async () => {
  const grid = document.getElementById('plant-grid');
  if (!grid) return;

  try {
    const response = await fetch('data/items.json');
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    allPlants = await response.json();
    renderPlants(allPlants);
  } catch (error) {
    const errorMsg = document.createElement('p');
    errorMsg.textContent = 'Could not load plant data. Please open this site with Live Server.';
    grid.append(errorMsg);
    console.error('Error loading plants:', error);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  loadPlants();
});