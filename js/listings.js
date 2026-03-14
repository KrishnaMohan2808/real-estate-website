document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('listings-grid');
  const countDisplay = document.getElementById('results-count-number');
  
  // Filter elements
  const filterLocation = document.getElementById('filter-location');
  const filterType = document.getElementById('filter-type');
  const filterBeds = document.getElementById('filter-beds');
  const filterPrice = document.getElementById('filter-price');
  const priceDisplay = document.getElementById('price-value-display');
  const sortSelect = document.getElementById('sort-select');
  const resetBtn = document.getElementById('reset-filters');
  
  if (!grid) return; // Not on listings page

  // Parse URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const urlLocation = urlParams.get('location');
  const urlType = urlParams.get('type');
  const urlPrice = urlParams.get('price');

  // Set initial filter values from URL if they exist
  if (urlLocation) filterLocation.value = urlLocation;
  if (urlType) filterType.value = urlType;
  if (urlPrice) {
    filterPrice.value = urlPrice;
    priceDisplay.textContent = formatPrice(urlPrice);
  } else {
    priceDisplay.textContent = formatPrice(filterPrice.value);
  }

  // Update price display on slider input
  filterPrice.addEventListener('input', (e) => {
    priceDisplay.textContent = formatPrice(e.target.value);
    applyFilters();
  });

  // Listen for changes on other filters
  [filterLocation, filterType, filterBeds, sortSelect].forEach(el => {
    el.addEventListener('change', applyFilters);
  });
  
  // Reset filters
  resetBtn.addEventListener('click', () => {
    filterLocation.value = '';
    filterType.value = '';
    filterBeds.value = '';
    filterPrice.value = filterPrice.max;
    priceDisplay.textContent = formatPrice(filterPrice.max);
    sortSelect.value = 'default';
    
    // Clear URL params without reloading
    window.history.replaceState({}, document.title, window.location.pathname);
    applyFilters();
  });

  function applyFilters() {
    const filters = {
      location: filterLocation.value,
      type: filterType.value,
      beds: filterBeds.value ? parseInt(filterBeds.value) : 0,
      priceConfigured: parseInt(filterPrice.value)
    };
    
    // Default filter price condition max
    const maxPossiblePrice = parseInt(filterPrice.max);
    const isMaxPrice = filters.priceConfigured >= maxPossiblePrice;

    let results = propertiesData.filter(prop => {
      let match = true;
      if (filters.location && prop.location !== filters.location) match = false;
      if (filters.type && prop.type !== filters.type) match = false;
      if (filters.beds && prop.bedrooms < filters.beds) match = false;
      
      // If the slider is at max, don't filter out super expensive properties. Otherwise strictly adhere.
      if (!isMaxPrice && prop.priceNumeric > filters.priceConfigured) match = false;
      
      return match;
    });

    // Handle Sorting
    const sortBy = sortSelect.value;
    if (sortBy === 'price-low') {
      results.sort((a, b) => a.priceNumeric - b.priceNumeric);
    } else if (sortBy === 'price-high') {
      results.sort((a, b) => b.priceNumeric - a.priceNumeric);
    }

    renderGrid(results);
  }

  function renderGrid(properties) {
    grid.innerHTML = '';
    countDisplay.textContent = properties.length;
    
    if (properties.length === 0) {
      grid.innerHTML = `
        <div class="no-results" style="grid-column: 1 / -1;">
          <h3>No properties match your exact criteria.</h3>
          <p>Try adjusting your filters or search location.</p>
        </div>
      `;
      return;
    }
    
    properties.forEach(prop => {
      grid.appendChild(createPropertyCard(prop));
    });
  }

  // Initial render based on URL or defaults
  applyFilters();
});
