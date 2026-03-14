document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('favorites-grid');
  const noFavorites = document.getElementById('no-favorites');

  function renderFavorites() {
    grid.innerHTML = '';
    
    if (favorites.length === 0) {
      grid.style.display = 'none';
      noFavorites.style.display = 'block';
      return;
    }

    grid.style.display = 'grid';
    noFavorites.style.display = 'none';

    const favProperties = propertiesData.filter(p => favorites.includes(p.id));
    
    favProperties.forEach(prop => {
      grid.appendChild(createPropertyCard(prop));
    });
  }

  // Initial render
  renderFavorites();

  // Listen for favorite toggles to re-render dynamically
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('property-fav-btn')) {
      // Re-render after a tiny delay so the toggle can process in main.js
      setTimeout(renderFavorites, 50);
    }
  });
});
