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
// Category filter and live search
const setupGalleryControls = () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('search-input');
  if (filterButtons.length === 0 && !searchInput) return;

  let activeCategory = 'all';

  const applyFilters = () => {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const filtered = allPlants.filter((plant) => {
      const matchesCategory = activeCategory === 'all' || plant.category === activeCategory;
      const matchesSearch = plant.name.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
    renderPlants(filtered);
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.filter;
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  setupGalleryControls();
});
// Mobile hamburger menu toggle
const setupMobileMenu = () => {
  const menuBtn = document.getElementById('menu-toggle');
  const navbar = document.getElementById('navbar');
  if (!menuBtn || !navbar) return;

  menuBtn.addEventListener('click', () => {
    navbar.classList.toggle('open');
  });
};

document.addEventListener('DOMContentLoaded', () => {
  setupMobileMenu();
});
// Dark mode toggle with localStorage persistence
const setupDarkMode = () => {
  const themeBtn = document.getElementById('theme-toggle');
  if (!themeBtn) return;

  const savedTheme = localStorage.getItem('plantify-theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    themeBtn.textContent = 'Light Mode';
  }

  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    localStorage.setItem('plantify-theme', isDark ? 'dark' : 'light');
  });
};

document.addEventListener('DOMContentLoaded', () => {
  setupDarkMode();
});
// Contact form validation (inline messages, no alert)
const setupContactForm = () => {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const topic = document.getElementById('topic').value.trim();
    const message = document.getElementById('message').value.trim();

    feedback.classList.remove('error', 'success');

    if (name === '' || email === '' || topic === '' || message === '') {
      feedback.textContent = 'Please fill out all required fields before submitting.';
      feedback.classList.add('error');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      feedback.textContent = 'Please enter a valid email address (for example: you@example.com).';
      feedback.classList.add('error');
      return;
    }

    feedback.textContent = `Thank you, ${name}! Your message about "${topic}" has been received.`;
    feedback.classList.add('success');
    form.reset();
  });
};

document.addEventListener('DOMContentLoaded', () => {
  setupContactForm();
});
// BOM features: dynamic footer year and Back to Top button
const setupBomFeatures = () => {
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const backTopBtn = document.getElementById('back-to-top');
  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  setupBomFeatures();
});