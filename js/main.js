// Helper function to format prices to Indian Rupee (Crores/Lakhs)
// Though we have string 'price' in data, formatting numeric can be handy
const formatPrice = (num) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(num);
};

// Favorites Logic
let favorites = JSON.parse(localStorage.getItem('primenest_favorites')) || [];

function updateFavoritesCount() {
  const badge = document.getElementById('fav-count');
  if (badge) {
    badge.textContent = favorites.length;
  }
}

function toggleFavorite(id) {
  const index = favorites.indexOf(id);
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(id);
  }
  localStorage.setItem('primenest_favorites', JSON.stringify(favorites));
  updateFavoritesCount();
}

function isFavorite(id) {
  return favorites.includes(id);
}

// Global UI Initialization
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
  
  // Set active link in nav
  const currentPath = window.location.pathname.split('/').pop();
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach(link => {
    if (link.getAttribute('href') === currentPath || (currentPath === '' && link.getAttribute('href') === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Init favorites count
  updateFavoritesCount();
});

// Reusable Property Card Generator
function createPropertyCard(property) {
  const isFav = isFavorite(property.id);
  
  const card = document.createElement('div');
  card.className = 'property-card';
  card.innerHTML = `
    <div class="property-badge">${property.type}</div>
    <button class="property-fav-btn ${isFav ? 'active' : ''}" data-id="${property.id}" title="${isFav ? 'Remove from Favorites' : 'Save to Favorites'}">
      ♥
    </button>
    <div class="property-img-wrap">
      <a href="property.html?id=${property.id}">
        <img src="${property.images[0]}" alt="${property.title}">
      </a>
    </div>
    <div class="property-content">
      <div class="property-price">${property.price}</div>
      <h3 class="property-title"><a href="property.html?id=${property.id}">${property.title}</a></h3>
      <div class="property-location">
        ${property.location}
      </div>
      <div class="property-features">
        <div class="feature">
          ${property.bedrooms > 0 ? property.bedrooms + ' BHK' : 'N/A'}
        </div>
        <div class="feature">
          ${property.area}
        </div>
      </div>
      <a href="property.html?id=${property.id}" class="btn btn-outline" style="width: 100%; margin-top: auto;">View Details</a>
    </div>
  `;

  // Add listener to the favorite button within this card
  const favBtn = card.querySelector('.property-fav-btn');
  favBtn.addEventListener('click', (e) => {
    e.preventDefault();
    toggleFavorite(property.id);
    favBtn.classList.toggle('active');
    favBtn.title = isFavorite(property.id) ? 'Remove from Favorites' : 'Save to Favorites';
  });

  return card;
}
