document.addEventListener('DOMContentLoaded', () => {
  const featuredGrid = document.getElementById('featured-grid');
  const latestGrid = document.getElementById('latest-grid');

  if (featuredGrid) {
    const featuredProperties = propertiesData.filter(p => p.featured).slice(0, 3);
    featuredProperties.forEach(prop => {
      featuredGrid.appendChild(createPropertyCard(prop));
    });
  }

  if (latestGrid) {
    const latestProperties = propertiesData.filter(p => p.latest).slice(0, 3);
    latestProperties.forEach(prop => {
      latestGrid.appendChild(createPropertyCard(prop));
    });
  }
});
