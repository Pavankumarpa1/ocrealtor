// ============================================
// Maple Haven Realty — Main Script
// ============================================

// ---------- Sample Property Data ----------
const properties = [
  {
    id: 1,
    title: "Modern Vancouver Condo",
    address: "1238 Burrard St",
    city: "Vancouver, BC",
    price: 879000,
    type: "Condo",
    beds: 2,
    baths: 2,
    sqft: 980,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
    badge: "Featured"
  },
  {
    id: 2,
    title: "Spacious Toronto Family Home",
    address: "45 Maple Leaf Drive",
    city: "Toronto, ON",
    price: 1450000,
    type: "Detached",
    beds: 4,
    baths: 3,
    sqft: 2400,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80",
    badge: "New"
  },
  {
    id: 3,
    title: "Charming Montreal Plateau",
    address: "210 Rue Saint-Denis",
    city: "Montreal, QC",
    price: 695000,
    type: "Duplex",
    beds: 3,
    baths: 1.5,
    sqft: 1500,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    badge: "Reduced"
  },
  {
    id: 4,
    title: "Luxury Calgary Estate",
    address: "892 Aspen Hills Way",
    city: "Calgary, AB",
    price: 2100000,
    type: "Detached",
    beds: 5,
    baths: 4,
    sqft: 3800,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
    badge: "Luxury"
  },
  {
    id: 5,
    title: "Cozy Ottawa Bungalow",
    address: "77 Glebe Ave",
    city: "Ottawa, ON",
    price: 589000,
    type: "Bungalow",
    beds: 3,
    baths: 2,
    sqft: 1200,
    image: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=600&q=80",
    badge: "Sold"
  },
  {
    id: 6,
    title: "Waterfront Victoria Home",
    address: "15 Harbour Rd",
    city: "Victoria, BC",
    price: 1250000,
    type: "Detached",
    beds: 4,
    baths: 3,
    sqft: 2200,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    badge: "Featured"
  }
];

function formatPrice(price) {
  return '$' + price.toLocaleString('en-CA');
}

function renderListings(data) {
  const grid = document.getElementById('listingsGrid');
  grid.innerHTML = data.map(p => `
    <div class="listing-card">
      <div class="listing-card__image" style="background-image: url('${p.image}')">
        <span class="listing-card__badge">${p.badge}</span>
      </div>
      <div class="listing-card__body">
        <div class="listing-card__price">${formatPrice(p.price)}</div>
        <div class="listing-card__address">${p.title}</div>
        <div class="listing-card__city">${p.address}, ${p.city}</div>
        <div class="listing-card__details">
          <span><i class="fas fa-bed"></i> ${p.beds} Beds</span>
          <span><i class="fas fa-bath"></i> ${p.baths} Baths</span>
          <span><i class="fas fa-ruler-combined"></i> ${p.sqft} sqft</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ---------- Search ----------
document.getElementById('searchForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  const priceVal = document.getElementById('priceFilter').value;
  const maxPrice = priceVal ? parseInt(priceVal) : Infinity;

  const filtered = properties.filter(p => {
    const matchQuery = !query ||
      p.title.toLowerCase().includes(query) ||
      p.city.toLowerCase().includes(query) ||
      p.address.toLowerCase().includes(query);
    const matchPrice = p.price <= maxPrice;
    return matchQuery && matchPrice;
  });

  renderListings(filtered);
  document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
});

// ---------- Counter Animation ----------
function animateCounters() {
  const counters = document.querySelectorAll('.stat__num');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.count);
    const increment = Math.ceil(target / 40);
    let current = 0;

    const update = () => {
      current += increment;
      if (current >= target) {
        counter.textContent = target + '+';
        return;
      }
      counter.textContent = current;
      requestAnimationFrame(update);
    };
    update();
  });
}

// ---------- Mobile Menu ----------
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  nav.classList.toggle('open');
});

document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    nav.classList.remove('open');
  });
});

// ---------- Active Nav Link ----------
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

function updateActiveLink() {
  let currentId = '';
  sections.forEach(section => {
    const top = section.offsetTop - 150;
    if (window.scrollY >= top) {
      currentId = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
  });
}

window.addEventListener('scroll', updateActiveLink);

// ---------- Header Shadow ----------
window.addEventListener('scroll', () => {
  document.querySelector('.header').classList.toggle('scrolled', window.scrollY > 50);
});

// ---------- Contact Form ----------
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const btn = this.querySelector('.btn');
  const original = btn.textContent;
  btn.textContent = '✓ Message Sent!';
  btn.style.background = '#27ae60';
  setTimeout(() => {
    btn.textContent = original;
    btn.style.background = '';
    this.reset();
  }, 3000);
});

// ---------- Intersection Observer for counters ----------
const heroStats = document.querySelector('.hero__stats');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      observer.disconnect();
    }
  });
}, { threshold: 0.5 });
observer.observe(heroStats);

// ---------- Init ----------
renderListings(properties);
