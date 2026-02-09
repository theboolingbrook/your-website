// Cart State
let cart = JSON.parse(localStorage.getItem('luxeleather_cart')) || [];
let currentView = 'home';
let selectedProduct = null;
let selectedCategory = null;
let currentTestimonial = 0;

// DOM Elements
const app = document.getElementById('app');
const toastContainer = document.createElement('div');
toastContainer.className = 'toast-container';
document.body.appendChild(toastContainer);

// Initialize
function init() {
  renderNavbar();
  renderCurrentView();
  setupScrollListener();
}

// Navbar
function renderNavbar() {
  const navbar = document.createElement('nav');
  navbar.className = 'navbar';
  navbar.innerHTML = `
    <div class="navbar-container">
      <a href="#" class="logo" onclick="navigateTo('home')">LuxeLeather</a>
      <div class="nav-links">
        <a href="#" class="nav-link" onclick="navigateTo('home')">Home</a>
        <a href="#" class="nav-link" onclick="navigateTo('shop')">Shop</a>
        <a href="#about" class="nav-link" onclick="scrollToSection('about')">About</a>
        <a href="#contact" class="nav-link" onclick="scrollToSection('contact')">Contact</a>
      </div>
      <div class="nav-actions">
        <button class="cart-btn" onclick="navigateTo('cart')">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          ${getCartCount() > 0 ? `<span class="cart-count">${getCartCount()}</span>` : ''}
        </button>
        <button class="mobile-menu-btn" onclick="toggleMobileMenu()">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>
    <div class="mobile-menu" id="mobileMenu">
      <div class="navbar-container">
        <a href="#" class="nav-link" onclick="navigateTo('home'); toggleMobileMenu()">Home</a>
        <a href="#" class="nav-link" onclick="navigateTo('shop'); toggleMobileMenu()">Shop</a>
        <a href="#about" class="nav-link" onclick="scrollToSection('about'); toggleMobileMenu()">About</a>
        <a href="#contact" class="nav-link" onclick="scrollToSection('contact'); toggleMobileMenu()">Contact</a>
      </div>
    </div>
  `;
  app.appendChild(navbar);
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

function setupScrollListener() {
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Navigation
function navigateTo(view, params = {}) {
  currentView = view;
  if (params.product) selectedProduct = params.product;
  if (params.category) selectedCategory = params.category;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderCurrentView();
}

function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// Render Current View
function renderCurrentView() {
  // Clear main content except navbar
  const existingMain = document.querySelector('main');
  if (existingMain) existingMain.remove();
  
  const main = document.createElement('main');
  
  switch (currentView) {
    case 'home':
      main.appendChild(renderHero());
      main.appendChild(renderFeatures());
      main.appendChild(renderFeaturedProducts());
      main.appendChild(renderAbout());
      main.appendChild(renderCategories());
      main.appendChild(renderNewArrivals());
      main.appendChild(renderTestimonials());
      main.appendChild(renderNewsletter());
      main.appendChild(renderFooter());
      break;
    case 'shop':
      main.appendChild(renderShop());
      main.appendChild(renderFooter());
      break;
    case 'product':
      main.appendChild(renderProductDetail());
      main.appendChild(renderFooter());
      break;
    case 'cart':
      main.appendChild(renderCart());
      main.appendChild(renderFooter());
      break;
    case 'checkout':
      main.appendChild(renderCheckout());
      main.appendChild(renderFooter());
      break;
  }
  
  app.appendChild(main);
  
  // Setup intersection observers for animations
  setupIntersectionObservers();
}

// Hero Section
function renderHero() {
  const section = document.createElement('section');
  section.className = 'hero';
  section.innerHTML = `
    <div class="hero-bg"></div>
    <div class="hero-blob hero-blob-1"></div>
    <div class="hero-blob hero-blob-2"></div>
    <div class="hero-container">
      <div class="hero-grid">
        <div class="hero-content">
          <span class="hero-badge">Handcrafted Excellence</span>
          <h1 class="hero-title">
            <span>Premium</span>
            <span>Leather</span>
            <span>Craftsmanship</span>
          </h1>
          <p class="hero-description">
            Discover our collection of handcrafted leather goods, made with the finest 
            materials and traditional techniques passed down through generations.
          </p>
          <div class="hero-buttons">
            <button class="btn btn-primary" onclick="navigateTo('shop')">
              Shop Now
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button class="btn btn-secondary" onclick="scrollToSection('about')">
              Our Story
            </button>
          </div>
          <div class="hero-stats">
            <div>
              <div class="hero-stat-value">30+</div>
              <div class="hero-stat-label">Years Experience</div>
            </div>
            <div>
              <div class="hero-stat-value">15K+</div>
              <div class="hero-stat-label">Happy Customers</div>
            </div>
            <div>
              <div class="hero-stat-value">100%</div>
              <div class="hero-stat-label">Handcrafted</div>
            </div>
          </div>
        </div>
        <div class="hero-image-wrapper">
          <div class="hero-image-container">
            <div class="hero-image-frame"></div>
            <div class="hero-image-frame-2"></div>
            <div class="hero-image">
              <img src="assets/images/hero-bags.jpg" alt="Premium Leather Collection">
            </div>
          </div>
          <div class="hero-rating-badge">
            <div class="hero-rating-content">
              <div class="hero-rating-icon">★</div>
              <div>
                <div class="hero-rating-value">4.9/5</div>
                <div class="hero-rating-label">Customer Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  return section;
}

// Features Section
function renderFeatures() {
  const section = document.createElement('section');
  section.className = 'features';
  section.innerHTML = `
    <div class="features-container">
      <div class="features-grid">
        <div class="feature-card" data-animate>
          <div class="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="28" height="28">
              <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
            </svg>
          </div>
          <h3 class="feature-title">Free Shipping</h3>
          <p class="feature-description">On orders over $100</p>
          <div class="feature-accent"></div>
        </div>
        <div class="feature-card" data-animate>
          <div class="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="28" height="28">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 class="feature-title">Money Back Guarantee</h3>
          <p class="feature-description">30-day return policy</p>
          <div class="feature-accent"></div>
        </div>
        <div class="feature-card" data-animate>
          <div class="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="28" height="28">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 class="feature-title">Secure Payment</h3>
          <p class="feature-description">100% secure checkout</p>
          <div class="feature-accent"></div>
        </div>
        <div class="feature-card" data-animate>
          <div class="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="28" height="28">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <h3 class="feature-title">24/7 Support</h3>
          <p class="feature-description">Dedicated support team</p>
          <div class="feature-accent"></div>
        </div>
      </div>
    </div>
  `;
  return section;
}

// Featured Products Section
function renderFeaturedProducts() {
  const section = document.createElement('section');
  section.className = 'products-section';
  const featuredProducts = getFeaturedProducts();
  
  section.innerHTML = `
    <div class="products-container">
      <div class="section-header section-header-row">
        <div>
          <span class="section-label">Our Collection</span>
          <h2 class="section-title">Featured Products</h2>
        </div>
        <button class="view-all-btn" onclick="navigateTo('shop')">
          View All
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
      <div class="products-grid">
        ${featuredProducts.map((product, index) => renderProductCard(product, index)).join('')}
      </div>
    </div>
  `;
  return section;
}

// About Section
function renderAbout() {
  const section = document.createElement('section');
  section.className = 'about-section';
  section.id = 'about';
  section.innerHTML = `
    <div class="about-container">
      <div class="about-grid">
        <div class="about-image-wrapper" data-animate>
          <div class="about-image">
            <img src="assets/images/about-craftsman.jpg" alt="Master Craftsman at Work">
            <div class="about-experience-badge">
              <div class="about-experience-value">30+</div>
              <div class="about-experience-label">Years of Excellence</div>
            </div>
          </div>
          <div class="about-image-decor"></div>
        </div>
        <div class="about-content">
          <div class="about-title-wrapper" data-animate>
            <span class="section-label">Our Story</span>
            <h2 class="section-title">Crafted with Passion</h2>
          </div>
          <p class="about-description" data-animate>
            For over three decades, we've been creating leather goods that stand the 
            test of time. Our artisans combine traditional techniques with modern design, 
            using only the finest full-grain leather from ethical sources.
          </p>
          <p class="about-text" data-animate>
            Every piece we create tells a story of dedication, precision, and an 
            unwavering commitment to quality. From the initial cut to the final stitch, 
            our master craftsmen pour their expertise into each product.
          </p>
          <div class="about-values" data-animate>
            <div class="about-value">
              <div class="about-value-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h4 class="about-value-title">Premium Quality</h4>
              <p class="about-value-desc">Only the finest full-grain leather</p>
            </div>
            <div class="about-value">
              <div class="about-value-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h4 class="about-value-title">Expert Craftsmen</h4>
              <p class="about-value-desc">Decades of experience</p>
            </div>
            <div class="about-value">
              <div class="about-value-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h4 class="about-value-title">Timeless Design</h4>
              <p class="about-value-desc">Classic styles that last</p>
            </div>
          </div>
          <a href="#" class="about-link" data-animate>
            Learn More About Us
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  `;
  return section;
}

// Categories Section
function renderCategories() {
  const section = document.createElement('section');
  section.className = 'categories-section';
  section.innerHTML = `
    <div class="categories-container">
      <div class="categories-header">
        <span class="section-label">Browse By</span>
        <h2 class="section-title">Shop Categories</h2>
      </div>
      <div class="categories-grid">
        ${categories.map((category, index) => `
          <div class="category-card" data-animate onclick="navigateTo('shop', {category: '${category.slug}'})" style="transition-delay: ${index * 100}ms">
            <img src="${category.image}" alt="${category.name}">
            <div class="category-overlay"></div>
            <div class="category-content">
              <h3 class="category-name">${category.name}</h3>
              <p class="category-count">${category.productCount} Products</p>
              <div class="category-explore">
                <span>Explore</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
            <div class="category-border"></div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  return section;
}

// New Arrivals Section
function renderNewArrivals() {
  const section = document.createElement('section');
  section.className = 'new-arrivals-section';
  const newProducts = getNewArrivals();
  
  section.innerHTML = `
    <div class="new-arrivals-container">
      <div class="section-header section-header-row">
        <div>
          <span class="section-label">Just Arrived</span>
          <h2 class="section-title">New Arrivals</h2>
        </div>
        <button class="view-all-btn" onclick="navigateTo('shop')">
          View All
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
      <div class="products-grid">
        ${newProducts.map((product, index) => renderProductCard(product, index)).join('')}
      </div>
    </div>
  `;
  return section;
}

// Testimonials Section
function renderTestimonials() {
  const section = document.createElement('section');
  section.className = 'testimonials-section';
  section.innerHTML = `
    <div class="testimonials-container">
      <div class="testimonials-header">
        <span class="section-label">Testimonials</span>
        <h2 class="section-title">What Our Customers Say</h2>
      </div>
      <div class="testimonials-carousel">
        <div class="testimonials-quote-icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="32" height="32">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
        </div>
        <div class="testimonial-card" id="testimonialCard">
          ${renderTestimonialContent(0)}
        </div>
        <div class="testimonials-nav">
          <button class="testimonials-nav-btn" onclick="prevTestimonial()">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div class="testimonials-dots">
            ${testimonials.map((_, i) => `
              <button class="testimonials-dot ${i === 0 ? 'active' : ''}" onclick="goToTestimonial(${i})"></button>
            `).join('')}
          </div>
          <button class="testimonials-nav-btn" onclick="nextTestimonial()">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;
  return section;
}

function renderTestimonialContent(index) {
  const t = testimonials[index];
  return `
    <div class="testimonial-stars">
      ${Array(5).fill().map((_, i) => `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      `).join('')}
    </div>
    <p class="testimonial-text">"${t.text}"</p>
    <div class="testimonial-author">
      <img src="${t.avatar}" alt="${t.name}" class="testimonial-avatar">
      <div class="testimonial-author-info">
        <div class="testimonial-author-name">${t.name}</div>
        <div class="testimonial-author-role">Verified Customer</div>
      </div>
    </div>
  `;
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  updateTestimonial();
}

function prevTestimonial() {
  currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
  updateTestimonial();
}

function goToTestimonial(index) {
  currentTestimonial = index;
  updateTestimonial();
}

function updateTestimonial() {
  const card = document.getElementById('testimonialCard');
  if (card) {
    card.innerHTML = renderTestimonialContent(currentTestimonial);
  }
  document.querySelectorAll('.testimonials-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentTestimonial);
  });
}

// Newsletter Section
function renderNewsletter() {
  const section = document.createElement('section');
  section.className = 'newsletter-section';
  section.id = 'contact';
  section.innerHTML = `
    <div class="newsletter-container">
      <div class="newsletter-card">
        <div class="newsletter-blob newsletter-blob-1"></div>
        <div class="newsletter-blob newsletter-blob-2"></div>
        <div class="newsletter-content">
          <h2 class="newsletter-title">Join Our Newsletter</h2>
          <p class="newsletter-description">
            Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
          </p>
          <form class="newsletter-form" onsubmit="handleNewsletterSubmit(event)">
            <div class="newsletter-input-wrapper">
              <input type="email" class="newsletter-input" placeholder="Enter your email" required>
            </div>
            <button type="submit" class="newsletter-btn" id="newsletterBtn">
              Subscribe
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
          <p class="newsletter-note">No spam, unsubscribe at any time.</p>
        </div>
      </div>
    </div>
  `;
  return section;
}

function handleNewsletterSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('newsletterBtn');
  btn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
    </svg>
    Subscribed!
  `;
  btn.classList.add('success');
  setTimeout(() => {
    btn.innerHTML = `
      Subscribe
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    `;
    btn.classList.remove('success');
    e.target.reset();
  }, 3000);
}

// Footer
function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="footer-container">
      <div class="footer-grid">
        <div class="footer-brand">
          <h3 class="footer-logo">LuxeLeather</h3>
          <p class="footer-description">
            Crafting luxury leather goods since 1990. Every piece tells a story of 
            heritage, quality, and timeless style.
          </p>
          <div class="footer-social">
            <a href="#" class="footer-social-link" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="#" class="footer-social-link" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" class="footer-social-link" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </a>
          </div>
        </div>
        <div>
          <h4 class="footer-title">Quick Links</h4>
          <ul class="footer-links">
            <li><a href="#" onclick="navigateTo('home')">Home</a></li>
            <li><a href="#" onclick="navigateTo('shop')">Shop</a></li>
            <li><a href="#about" onclick="scrollToSection('about')">About Us</a></li>
            <li><a href="#contact" onclick="scrollToSection('contact')">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-title">Customer Service</h4>
          <ul class="footer-links">
            <li><a href="#">Shipping Info</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Size Guide</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-title">Contact Us</h4>
          <div class="footer-contact-item">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>123 Leather Lane, Craftsville, CA 90210</span>
          </div>
          <div class="footer-contact-item">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <a href="tel:+15551234567">+1 (555) 123-4567</a>
          </div>
          <div class="footer-contact-item">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <a href="mailto:hello@luxeleather.com">hello@luxeleather.com</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p class="footer-copyright">© ${new Date().getFullYear()} LuxeLeather. All rights reserved.</p>
        <div class="footer-payment">
          <span class="footer-payment-label">We accept:</span>
          <div class="footer-payment-methods">
            <span class="footer-payment-method">Visa</span>
            <span class="footer-payment-method">MC</span>
            <span class="footer-payment-method">Amex</span>
            <span class="footer-payment-method">PayPal</span>
          </div>
        </div>
      </div>
    </div>
  `;
  return footer;
}

// Product Card
function renderProductCard(product, index) {
  return `
    <div class="product-card" data-animate style="transition-delay: ${index * 100}ms">
      <div class="product-image-wrapper" onclick="navigateTo('product', {product: products.find(p => p.id === '${product.id}')})">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-image-overlay"></div>
        <button class="product-quick-add" onclick="event.stopPropagation(); addToCart('${product.id}')">
          Add to Cart
        </button>
        <div class="product-badges">
          ${product.isNew ? '<span class="product-badge product-badge-new">New</span>' : ''}
          ${product.featured ? '<span class="product-badge product-badge-featured">Featured</span>' : ''}
        </div>
      </div>
      <div class="product-content">
        <div class="product-rating">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          <span>${product.rating} (${product.reviews})</span>
        </div>
        <h3 class="product-name" onclick="navigateTo('product', {product: products.find(p => p.id === '${product.id}')})">${product.name}</h3>
        <div class="product-price-row">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          ${product.originalPrice ? `<span class="product-original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
        </div>
      </div>
    </div>
  `;
}

// Shop Page
function renderShop() {
  const section = document.createElement('section');
  section.className = 'shop-page';
  
  const searchQuery = window.shopSearchQuery || '';
  const activeCategory = selectedCategory;
  const priceRange = window.shopPriceRange || [0, 1000];
  const sortBy = window.shopSortBy || 'newest';
  
  let filteredProducts = [...products];
  
  if (activeCategory) {
    filteredProducts = filteredProducts.filter(p => p.category === activeCategory);
  }
  
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );
  }
  
  filteredProducts = filteredProducts.filter(p => 
    p.price >= priceRange[0] && p.price <= priceRange[1]
  );
  
  switch (sortBy) {
    case 'price-low':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      filteredProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      break;
  }
  
  section.innerHTML = `
    <div class="shop-container">
      <div class="shop-header">
        <h1 class="shop-title">Shop All Products</h1>
        <div class="shop-toolbar">
          <div class="shop-search">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text" placeholder="Search products..." value="${searchQuery}" oninput="updateShopSearch(this.value)">
          </div>
          <select class="shop-select" onchange="updateShopSort(this.value)">
            <option value="newest" ${sortBy === 'newest' ? 'selected' : ''}>Newest First</option>
            <option value="price-low" ${sortBy === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
            <option value="price-high" ${sortBy === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
            <option value="rating" ${sortBy === 'rating' ? 'selected' : ''}>Highest Rated</option>
          </select>
          <button class="shop-filter-btn ${window.showFilters ? 'active' : ''}" onclick="toggleShopFilters()">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters
          </button>
        </div>
      </div>
      <div class="shop-layout">
        <div class="shop-sidebar ${window.showFilters ? '' : 'hidden'}">
          <div class="shop-sidebar-section">
            <h3 class="shop-sidebar-title">Categories</h3>
            <ul class="shop-category-list">
              <li>
                <button class="shop-category-item ${!activeCategory ? 'active' : ''}" onclick="selectShopCategory(null)">
                  All Products
                </button>
              </li>
              ${categories.map(cat => `
                <li>
                  <button class="shop-category-item ${activeCategory === cat.slug ? 'active' : ''}" onclick="selectShopCategory('${cat.slug}')">
                    ${cat.name}
                  </button>
                </li>
              `).join('')}
            </ul>
          </div>
          <div class="shop-sidebar-section">
            <h3 class="shop-sidebar-title">Price Range</h3>
            <div class="shop-price-inputs">
              <span>$</span>
              <input type="number" value="${priceRange[0]}" onchange="updatePriceRange(0, this.value)">
              <span>-</span>
              <input type="number" value="${priceRange[1]}" onchange="updatePriceRange(1, this.value)">
            </div>
            <input type="range" class="shop-price-range" min="0" max="1000" value="${priceRange[1]}" oninput="updatePriceRange(1, this.value)">
          </div>
        </div>
        <div class="shop-products">
          ${filteredProducts.length === 0 ? `
            <div class="shop-empty">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="64" height="64">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <h3 class="shop-empty-title">No products found</h3>
              <p class="shop-empty-text">Try adjusting your filters or search query</p>
            </div>
          ` : `
            <p class="shop-products-count">Showing ${filteredProducts.length} products</p>
            <div class="shop-products-grid">
              ${filteredProducts.map((product, index) => renderProductCard(product, index)).join('')}
            </div>
          `}
        </div>
      </div>
    </div>
  `;
  return section;
}

function updateShopSearch(value) {
  window.shopSearchQuery = value;
  renderCurrentView();
}

function updateShopSort(value) {
  window.shopSortBy = value;
  renderCurrentView();
}

function toggleShopFilters() {
  window.showFilters = !window.showFilters;
  renderCurrentView();
}

function selectShopCategory(category) {
  selectedCategory = category;
  renderCurrentView();
}

function updatePriceRange(index, value) {
  if (!window.shopPriceRange) window.shopPriceRange = [0, 1000];
  window.shopPriceRange[index] = parseInt(value) || 0;
  renderCurrentView();
}

// Product Detail Page
function renderProductDetail() {
  const section = document.createElement('section');
  section.className = 'product-detail-page';
  
  if (!selectedProduct) {
    navigateTo('shop');
    return section;
  }
  
  const product = selectedProduct;
  const quantity = window.productQuantity || 1;
  
  section.innerHTML = `
    <div class="product-detail-container">
      <button class="product-detail-back" onclick="navigateTo('shop')">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Shop
      </button>
      <div class="product-detail-grid">
        <div class="product-detail-image-wrapper">
          <img src="${product.image}" alt="${product.name}">
          <div class="product-detail-badges">
            ${product.isNew ? '<span class="product-detail-badge product-detail-badge-new">New Arrival</span>' : ''}
            ${product.featured ? '<span class="product-detail-badge product-detail-badge-featured">Featured</span>' : ''}
          </div>
        </div>
        <div class="product-detail-content">
          <span class="product-detail-category">${product.category}</span>
          <h1 class="product-detail-name">${product.name}</h1>
          <div class="product-detail-rating">
            <div class="product-detail-stars">
              ${Array(5).fill().map((_, i) => `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="${i < Math.floor(product.rating) ? 'filled' : 'empty'}" width="20" height="20">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              `).join('')}
            </div>
            <span>${product.rating} (${product.reviews} reviews)</span>
          </div>
          <div class="product-detail-price-row">
            <span class="product-detail-price">$${product.price.toFixed(2)}</span>
            ${product.originalPrice ? `<span class="product-detail-original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
          </div>
          <p class="product-detail-description">${product.description}</p>
          <div class="product-detail-meta">
            <div class="product-detail-meta-item">
              <span>SKU:</span>
              <span>${product.sku}</span>
            </div>
            <div class="product-detail-meta-item">
              <span>Availability:</span>
              <span class="${product.inStock ? 'product-detail-instock' : 'product-detail-outstock'}">
                ${product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
          </div>
          <div class="product-detail-quantity">
            <span class="product-detail-quantity-label">Quantity:</span>
            <div class="product-detail-quantity-control">
              <button class="product-detail-quantity-btn" onclick="updateProductQuantity(-1)">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
                </svg>
              </button>
              <span class="product-detail-quantity-value">${quantity}</span>
              <button class="product-detail-quantity-btn" onclick="updateProductQuantity(1)">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>
          <div class="product-detail-actions">
            <button class="btn btn-primary" onclick="addToCart('${product.id}', ${quantity})" ${!product.inStock ? 'disabled' : ''}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Add to Cart
            </button>
            <button class="btn" style="background: #22c55e; color: white;" onclick="openWhatsAppModal()" ${!product.inStock ? 'disabled' : ''}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order on WhatsApp
            </button>
          </div>
          <div class="product-detail-features">
            <div class="product-detail-feature">
              <div class="product-detail-feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="product-detail-feature-text">Premium Quality</span>
            </div>
            <div class="product-detail-feature">
              <div class="product-detail-feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="product-detail-feature-text">Free Shipping</span>
            </div>
            <div class="product-detail-feature">
              <div class="product-detail-feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="product-detail-feature-text">30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  return section;
}

function updateProductQuantity(change) {
  window.productQuantity = (window.productQuantity || 1) + change;
  if (window.productQuantity < 1) window.productQuantity = 1;
  renderCurrentView();
}

function openWhatsAppModal() {
  const product = selectedProduct;
  const quantity = window.productQuantity || 1;
  const message = `Hi! I'm interested in ordering:\n\n*${product.name}*\nPrice: $${product.price.toFixed(2)}\nQuantity: ${quantity}\nSKU: ${product.sku}\n\nPlease confirm availability.`;
  const encodedMessage = encodeURIComponent(message);
  
  const modal = document.createElement('div');
  modal.className = 'modal-overlay active';
  modal.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <h3 class="modal-title">Order on WhatsApp</h3>
        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div class="modal-product">
        <img src="${product.image}" alt="${product.name}">
        <div class="modal-product-info">
          <h4>${product.name}</h4>
          <p style="color: var(--leather-tan); font-weight: 600;">$${product.price.toFixed(2)}</p>
          <p style="font-size: 14px; color: var(--leather-brown);">Qty: ${quantity}</p>
        </div>
      </div>
      <p class="modal-text">
        Click below to open WhatsApp with your order details pre-filled. 
        You can review and send the message to complete your order.
      </p>
      <button class="btn" style="background: #22c55e; color: white; width: 100%; justify-content: center;" onclick="window.open('https://wa.me/?text=${encodedMessage}', '_blank'); this.closest('.modal-overlay').remove();">
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Open WhatsApp
      </button>
    </div>
  `;
  document.body.appendChild(modal);
}

// Cart Page
function renderCart() {
  const section = document.createElement('section');
  section.className = 'cart-page';
  
  if (cart.length === 0) {
    section.innerHTML = `
      <div class="cart-container">
        <div class="cart-empty">
          <div class="cart-empty-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="48" height="48">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h2 class="cart-empty-title">Your cart is empty</h2>
          <p class="cart-empty-text">Looks like you haven't added anything to your cart yet.</p>
          <button class="btn btn-primary" onclick="navigateTo('shop')">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Continue Shopping
          </button>
        </div>
      </div>
    `;
    return section;
  }
  
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;
  
  section.innerHTML = `
    <div class="cart-container">
      <h1 class="cart-title">Shopping Cart</h1>
      <div class="cart-layout">
        <div class="cart-items">
          ${cart.map(item => `
            <div class="cart-item">
              <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
              </div>
              <div class="cart-item-details">
                <div class="cart-item-header">
                  <div>
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-sku">${item.sku}</p>
                  </div>
                  <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
                <div class="cart-item-footer">
                  <div class="cart-item-quantity">
                    <button onclick="updateCartQuantity('${item.id}', -1)">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
                      </svg>
                    </button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity('${item.id}', 1)">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                  <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </div>
          `).join('')}
          <button class="cart-continue" onclick="navigateTo('shop')">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Continue Shopping
          </button>
        </div>
        <div class="cart-summary">
          <div class="cart-summary-card">
            <h2 class="cart-summary-title">Order Summary</h2>
            <div class="cart-summary-row">
              <span>Subtotal</span>
              <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="cart-summary-row">
              <span>Shipping</span>
              <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
            </div>
            ${shipping > 0 ? '<p style="font-size: 14px; color: var(--leather-tan);">Free shipping on orders over $100!</p>' : ''}
            <div class="cart-summary-total">
              <span>Total</span>
              <span>$${total.toFixed(2)}</span>
            </div>
            <button class="btn btn-primary" style="width: 100%; margin-top: 24px; justify-content: center;" onclick="navigateTo('checkout')">
              Proceed to Checkout
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <p class="cart-summary-note">Secure checkout powered by industry-leading encryption</p>
          </div>
        </div>
      </div>
    </div>
  `;
  return section;
}

// Checkout Page
function renderCheckout() {
  const section = document.createElement('section');
  section.className = 'checkout-page';
  
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;
  
  section.innerHTML = `
    <div class="checkout-container">
      <button class="checkout-back" onclick="navigateTo('cart')">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Cart
      </button>
      <div class="checkout-progress">
        <div class="checkout-step active">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
            <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
          </svg>
          <span class="checkout-step-label">Shipping</span>
        </div>
        <div class="checkout-step-line"></div>
        <div class="checkout-step pending">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
          <span class="checkout-step-label">Payment</span>
        </div>
        <div class="checkout-step-line"></div>
        <div class="checkout-step pending">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <span class="checkout-step-label">Confirmation</span>
        </div>
      </div>
      <div class="checkout-layout">
        <div class="checkout-form">
          <h2 class="checkout-form-title">Shipping Information</h2>
          <div class="checkout-form-grid">
            <div class="checkout-form-group">
              <label class="checkout-form-label">First Name <span>*</span></label>
              <input type="text" class="checkout-form-input" id="firstName" placeholder="John">
            </div>
            <div class="checkout-form-group">
              <label class="checkout-form-label">Last Name <span>*</span></label>
              <input type="text" class="checkout-form-input" id="lastName" placeholder="Doe">
            </div>
            <div class="checkout-form-group">
              <label class="checkout-form-label">Email <span>*</span></label>
              <input type="email" class="checkout-form-input" id="email" placeholder="john@example.com">
            </div>
            <div class="checkout-form-group">
              <label class="checkout-form-label">Phone <span>*</span></label>
              <input type="tel" class="checkout-form-input" id="phone" placeholder="+1 234 567 890">
            </div>
            <div class="checkout-form-group full-width">
              <label class="checkout-form-label">Address <span>*</span></label>
              <input type="text" class="checkout-form-input" id="address" placeholder="123 Main Street">
            </div>
            <div class="checkout-form-group">
              <label class="checkout-form-label">City <span>*</span></label>
              <input type="text" class="checkout-form-input" id="city" placeholder="New York">
            </div>
            <div class="checkout-form-group">
              <label class="checkout-form-label">Postal Code <span>*</span></label>
              <input type="text" class="checkout-form-input" id="postalCode" placeholder="10001">
            </div>
            <div class="checkout-form-group full-width">
              <label class="checkout-form-label">Country</label>
              <input type="text" class="checkout-form-input" id="country" placeholder="United States">
            </div>
            <div class="checkout-form-group full-width">
              <label class="checkout-form-label">Order Notes (Optional)</label>
              <textarea class="checkout-form-input checkout-form-textarea" id="notes" placeholder="Special instructions for delivery..."></textarea>
            </div>
          </div>
          <button class="btn btn-primary" style="width: 100%; margin-top: 24px;" onclick="goToPayment()">
            Continue to Payment
          </button>
        </div>
        <div class="checkout-summary">
          <div class="checkout-summary-card">
            <h2 class="checkout-summary-title">Order Summary</h2>
            <div class="checkout-summary-items">
              ${cart.map(item => `
                <div class="checkout-summary-item">
                  <img src="${item.image}" alt="${item.name}">
                  <div class="checkout-summary-item-info">
                    <h4 class="checkout-summary-item-name">${item.name}</h4>
                    <p class="checkout-summary-item-qty">Qty: ${item.quantity}</p>
                    <p class="checkout-summary-item-price">$${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              `).join('')}
            </div>
            <div style="border-top: 1px solid rgba(45, 31, 22, 0.1); padding-top: 16px;">
              <div class="cart-summary-row">
                <span>Subtotal</span>
                <span>$${subtotal.toFixed(2)}</span>
              </div>
              <div class="cart-summary-row">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
              </div>
              <div class="cart-summary-total">
                <span>Total</span>
                <span>$${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  return section;
}

function goToPayment() {
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const address = document.getElementById('address').value;
  const city = document.getElementById('city').value;
  const postalCode = document.getElementById('postalCode').value;
  
  if (!firstName || !lastName || !email || !phone || !address || !city || !postalCode) {
    showToast('Please fill in all required fields', 'error');
    return;
  }
  
  window.checkoutData = { firstName, lastName, email, phone, address, city, postalCode, country: document.getElementById('country').value, notes: document.getElementById('notes').value };
  renderPaymentStep();
}

function renderPaymentStep() {
  const section = document.createElement('section');
  section.className = 'checkout-page';
  
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;
  
  section.innerHTML = `
    <div class="checkout-container">
      <button class="checkout-back" onclick="navigateTo('checkout')">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Shipping
      </button>
      <div class="checkout-progress">
        <div class="checkout-step completed">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
            <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
          </svg>
          <span class="checkout-step-label">Shipping</span>
        </div>
        <div class="checkout-step-line completed"></div>
        <div class="checkout-step active">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
          <span class="checkout-step-label">Payment</span>
        </div>
        <div class="checkout-step-line"></div>
        <div class="checkout-step pending">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <span class="checkout-step-label">Confirmation</span>
        </div>
      </div>
      <div class="checkout-layout">
        <div class="checkout-form">
          <h2 class="checkout-form-title">Payment Method</h2>
          <div class="checkout-payment-option" onclick="openCheckoutWhatsAppModal()">
            <div class="checkout-payment-content">
              <div class="checkout-payment-icon whatsapp">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="24" height="24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div class="checkout-payment-info">
                <h3 class="checkout-payment-title">Order via WhatsApp</h3>
                <p class="checkout-payment-desc">Complete your order through WhatsApp for a personalized experience</p>
              </div>
              <div class="checkout-payment-check">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>
          <div class="checkout-payment-option disabled">
            <div class="checkout-payment-content">
              <div class="checkout-payment-icon card">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <div class="checkout-payment-info">
                <h3 class="checkout-payment-title">Credit Card</h3>
                <p class="checkout-payment-desc">Coming soon</p>
              </div>
            </div>
          </div>
          <button class="btn btn-secondary" style="width: 100%; margin-top: 24px;" onclick="navigateTo('checkout')">
            Back to Shipping
          </button>
        </div>
        <div class="checkout-summary">
          <div class="checkout-summary-card">
            <h2 class="checkout-summary-title">Order Summary</h2>
            <div class="checkout-summary-items">
              ${cart.map(item => `
                <div class="checkout-summary-item">
                  <img src="${item.image}" alt="${item.name}">
                  <div class="checkout-summary-item-info">
                    <h4 class="checkout-summary-item-name">${item.name}</h4>
                    <p class="checkout-summary-item-qty">Qty: ${item.quantity}</p>
                    <p class="checkout-summary-item-price">$${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              `).join('')}
            </div>
            <div style="border-top: 1px solid rgba(45, 31, 22, 0.1); padding-top: 16px;">
              <div class="cart-summary-row">
                <span>Subtotal</span>
                <span>$${subtotal.toFixed(2)}</span>
              </div>
              <div class="cart-summary-row">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
              </div>
              <div class="cart-summary-total">
                <span>Total</span>
                <span>$${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  const main = document.querySelector('main');
  main.innerHTML = '';
  main.appendChild(section);
  main.appendChild(renderFooter());
}

function openCheckoutWhatsAppModal() {
  const data = window.checkoutData;
  const itemsList = cart.map(item => `• ${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`).join('\n');
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;
  
  const message = `*New Order from LuxeLeather*\n\n` +
    `*Customer Details:*\n` +
    `Name: ${data.firstName} ${data.lastName}\n` +
    `Email: ${data.email}\n` +
    `Phone: ${data.phone}\n\n` +
    `*Shipping Address:*\n` +
    `${data.address}\n` +
    `${data.city}, ${data.postalCode}\n` +
    `${data.country}\n\n` +
    `*Order Items:*\n${itemsList}\n\n` +
    `*Order Summary:*\n` +
    `Subtotal: $${subtotal.toFixed(2)}\n` +
    `Shipping: ${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}\n` +
    `*Total: $${total.toFixed(2)}*\n\n` +
    `${data.notes ? `*Notes:* ${data.notes}\n\n` : ''}` +
    `Please confirm this order.`;
  
  const encodedMessage = encodeURIComponent(message);
  
  const modal = document.createElement('div');
  modal.className = 'modal-overlay active';
  modal.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <h3 class="modal-title">Complete Order via WhatsApp</h3>
        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div style="background: var(--leather-cream); padding: 16px; border-radius: 12px; margin-bottom: 24px;">
        <h4 style="font-weight: 600; color: var(--leather-dark); margin-bottom: 8px;">Order Summary</h4>
        <div style="font-size: 14px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span style="color: var(--leather-brown);">Items:</span>
            <span style="color: var(--leather-dark);">${cart.length}</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--leather-brown);">Total:</span>
            <span style="color: var(--leather-tan); font-weight: 700;">$${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      <p class="modal-text">
        Click below to open WhatsApp with your complete order details. 
        Review and send the message to confirm your order.
      </p>
      <button class="btn" style="background: #22c55e; color: white; width: 100%; justify-content: center;" onclick="window.open('https://wa.me/?text=${encodedMessage}', '_blank'); clearCart(); this.closest('.modal-overlay').remove(); navigateTo('home'); showToast('Order placed successfully! We will contact you soon.', 'success');">
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Open WhatsApp
      </button>
    </div>
  `;
  document.body.appendChild(modal);
}

// Cart Functions
function addToCart(productId, quantity = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  
  saveCart();
  updateCartCount();
  showToast(`${product.name} added to cart!`, 'success', 'View Cart', () => navigateTo('cart'));
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartCount();
  renderCurrentView();
}

function updateCartQuantity(productId, change) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    saveCart();
    renderCurrentView();
  }
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartCount();
}

function saveCart() {
  localStorage.setItem('luxeleather_cart', JSON.stringify(cart));
}

function getCartCount() {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

function updateCartCount() {
  const cartBtn = document.querySelector('.cart-btn');
  if (cartBtn) {
    const existingCount = cartBtn.querySelector('.cart-count');
    if (existingCount) existingCount.remove();
    
    const count = getCartCount();
    if (count > 0) {
      const countSpan = document.createElement('span');
      countSpan.className = 'cart-count';
      countSpan.textContent = count;
      cartBtn.appendChild(countSpan);
    }
  }
}

// Toast
function showToast(message, type = 'success', actionText = null, actionCallback = null) {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div class="toast-icon">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
        ${type === 'success' 
          ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />'
          : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />'
        }
      </svg>
    </div>
    <div class="toast-content">
      <div class="toast-title">${type === 'success' ? 'Success' : 'Error'}</div>
      <div class="toast-message">${message}</div>
    </div>
    ${actionText ? `<button class="toast-action" onclick="this.parentElement.remove(); (${actionCallback})();">${actionText}</button>` : ''}
  `;
  
  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s var(--ease-out-expo) reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 5000);
}

// Intersection Observer for animations
function setupIntersectionObservers() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, rootMargin: '0px' });
  
  document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
  });
}

// Initialize
init();
