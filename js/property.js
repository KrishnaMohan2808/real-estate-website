document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const propId = parseInt(urlParams.get('id'));

  const property = propertiesData.find(p => p.id === propId);

  if (!property) {
    document.getElementById('not-found-container').style.display = 'block';
    return;
  }

  // Show wrapper
  document.getElementById('property-content-wrapper').style.display = 'block';

  // Populate basic text
  document.title = `${property.title} - PrimeNest Realty`;
  document.getElementById('breadcrumb-title').textContent = property.title;
  document.getElementById('prop-title').textContent = property.title;
  document.getElementById('prop-type-badge').textContent = property.type;
  document.getElementById('prop-address').textContent = property.address;
  document.getElementById('prop-beds').textContent = property.bedrooms;
  document.getElementById('prop-area').textContent = property.area;
  document.getElementById('prop-price').textContent = property.price;
  document.getElementById('prop-desc').textContent = property.description;

  // Agent Section
  document.getElementById('agent-name').textContent = property.agent.name;
  document.getElementById('agent-role').textContent = property.agent.role;
  document.getElementById('agent-phone').textContent = property.agent.phone;
  document.getElementById('agent-email').textContent = property.agent.email;
  document.getElementById('agent-photo').src = property.agent.photo;
  
  // Set default message in inquiry form
  document.getElementById('inquiry-message').value = `I am interested in ${property.title} listed for ${property.price}. Please contact me with more information.`;

  // Amenities
  const amContainer = document.getElementById('prop-amenities');
  property.amenities.forEach(am => {
    const div = document.createElement('div');
    div.className = 'amenity-item';
    div.innerHTML = `<span class="amenity-icon">✔</span> ${am}`;
    amContainer.appendChild(div);
  });

  // Map Iframe (using generic Google Maps embed URL with the address)
  const mapIframe = document.getElementById('map-iframe');
  const encodedAddress = encodeURIComponent(property.address);
  mapIframe.src = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;

  // Set initial calc price
  const calcPriceInput = document.getElementById('calc-price');
  calcPriceInput.value = property.priceNumeric;

  // Favorites Toggle
  const saveBtn = document.getElementById('save-prop-btn');
  if (isFavorite(property.id)) {
    saveBtn.textContent = '♥ Saved';
    saveBtn.classList.add('btn-dark');
    saveBtn.classList.remove('btn-primary');
  }

  saveBtn.addEventListener('click', () => {
    toggleFavorite(property.id);
    if (isFavorite(property.id)) {
      saveBtn.textContent = '♥ Saved';
      saveBtn.classList.add('btn-dark');
      saveBtn.classList.remove('btn-primary');
    } else {
      saveBtn.textContent = '♡ Save Property';
      saveBtn.classList.add('btn-primary');
      saveBtn.classList.remove('btn-dark');
    }
  });

  // Init Gallery and Calc
  initGallery(property.images);
  initCalculator();

  // Inquiry form submit
  document.getElementById('inquiry-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! Your inquiry has been sent to the agent. They will contact you shortly.');
    e.target.reset();
  });
});

// Image Carousel Logic
function initGallery(images) {
  const slidesContainer = document.getElementById('gallery-slides-container');
  const dotsContainer = document.getElementById('gallery-dots');
  
  if (!images || images.length === 0) return;

  images.forEach((src, idx) => {
    // Slide
    const slide = document.createElement('div');
    slide.className = `gallery-slide ${idx === 0 ? 'active' : ''}`;
    slide.innerHTML = `<img src="${src}" alt="Property Image ${idx + 1}">`;
    slidesContainer.appendChild(slide);

    // Dot
    const dot = document.createElement('div');
    dot.className = `dot ${idx === 0 ? 'active' : ''}`;
    dot.dataset.index = idx;
    dotsContainer.appendChild(dot);
  });

  const slides = document.querySelectorAll('.gallery-slide');
  const dots = document.querySelectorAll('.dot');
  let currentIndex = 0;

  function goToSlide(index) {
    slides[currentIndex].classList.remove('active');
    dots[currentIndex].classList.remove('active');
    
    currentIndex = index;
    if (currentIndex < 0) currentIndex = slides.length - 1;
    if (currentIndex >= slides.length) currentIndex = 0;
    
    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
  }

  document.getElementById('gallery-next').addEventListener('click', () => {
    goToSlide(currentIndex + 1);
  });

  document.getElementById('gallery-prev').addEventListener('click', () => {
    goToSlide(currentIndex - 1);
  });

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      goToSlide(parseInt(e.target.dataset.index));
    });
  });
}

// EMI Calculator Logic
function initCalculator() {
  const priceInput = document.getElementById('calc-price');
  const downInput = document.getElementById('calc-down');
  const rateInput = document.getElementById('calc-rate');
  const yearsInput = document.getElementById('calc-years');
  const resultDisplay = document.getElementById('emi-amount');

  function calculateEMI() {
    const pTotal = parseFloat(priceInput.value) || 0;
    const dpPercent = parseFloat(downInput.value) || 0;
    const rYear = parseFloat(rateInput.value) || 0;
    const y = parseFloat(yearsInput.value) || 0;

    const p = pTotal - (pTotal * dpPercent / 100); // Principal
    const r = rYear / 12 / 100; // Monthly interest rate
    const n = y * 12; // Total months

    let emi = 0;
    if (p > 0 && r > 0 && n > 0) {
      emi = p * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    } else if (p > 0 && n > 0 && r === 0) {
      emi = p / n;
    }

    resultDisplay.textContent = formatPrice(emi) + ' / mo';
  }

  // Calculate initially
  calculateEMI();

  // Add listeners
  [downInput, rateInput, yearsInput].forEach(inp => {
    inp.addEventListener('input', calculateEMI);
  });
}
