import React, { useEffect } from 'react'
import './index.css'

const html = `
<!-- NAV -->
<nav>
  <a href="#" class="nav-logo">Lumière<span> Aesthetics</span></a>
  <ul class="nav-links">
    <li><a href="#services">Services</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#gallery">Gallery</a></li>
    <li><a href="#testimonials">Reviews</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#booking" class="nav-cta">Book Now</a></li>
  </ul>
  <div class="hamburger">
    <span></span><span></span><span></span>
  </div>
</nav>

<!-- HERO -->
<section class="hero" id="home">
  <div class="hero-content">
    <div class="hero-eyebrow animate-on-load delay-1">Award-Winning Aesthetic Clinic</div>
    <h1 class="hero-headline animate-on-load delay-2">
      Enhance Your<br><em>Natural Beauty</em>
    </h1>
    <p class="hero-sub animate-on-load delay-3">
      Science-led treatments tailored to you. Restore confidence and reveal your most radiant self through our bespoke aesthetic therapies.
    </p>
    <div class="hero-actions animate-on-load delay-4">
      <a href="#booking" class="btn-primary"><span>Book Appointment</span></a>
      <a href="#services" class="btn-secondary">
        Explore Treatments
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </a>
    </div>
  </div>

  <div class="hero-image">
    <div class="hero-image-inner">
      <div class="hero-portrait">
        <!-- Elegant face / spa illustration using SVG -->
        <svg width="200" height="280" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg" opacity="0.6">
          <ellipse cx="100" cy="100" rx="62" ry="78" fill="rgba(255,255,255,0.25)"/>
          <path d="M60 160 Q100 220 140 160" stroke="rgba(255,255,255,0.4)" stroke-width="2" fill="none"/>
          <ellipse cx="78" cy="90" rx="8" ry="5" fill="rgba(255,255,255,0.5)"/>
          <ellipse cx="122" cy="90" rx="8" ry="5" fill="rgba(255,255,255,0.5)"/>
          <path d="M88 115 Q100 122 112 115" stroke="rgba(255,255,255,0.5)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          <line x1="100" y1="178" x2="100" y2="270" stroke="rgba(255,255,255,0.2)" stroke-width="24" stroke-linecap="round"/>
          <ellipse cx="100" cy="178" rx="38" ry="24" fill="rgba(255,255,255,0.15)"/>
        </svg>
      </div>
      <div class="hero-deco-ring"></div>
    </div>

    <div class="hero-tag">
      <div class="hero-tag-label">Certified Excellence</div>
      <div class="hero-tag-value">10+ Years of Trust</div>
    </div>

    <div class="hero-stats">
      <div class="hero-stat">
        <span class="hero-stat-num">4.9★</span>
        <span class="hero-stat-label">Client Rating</span>
      </div>
      <div class="hero-stat">
        <span class="hero-stat-num">3,500+</span>
        <span class="hero-stat-label">Treatments Done</span>
      </div>
      <div class="hero-stat">
        <span class="hero-stat-num">98%</span>
        <span class="hero-stat-label">Satisfaction</span>
      </div>
    </div>
  </div>
</section>

<!-- MARQUEE -->
<div class="marquee-bar">
  <div class="marquee-track">
    <div class="marquee-item"><span class="marquee-dot"></span>Botox & Fillers</div>
    <div class="marquee-item"><span class="marquee-dot"></span>Laser Skin Resurfacing</div>
    <div class="marquee-item"><span class="marquee-dot"></span>Body Contouring</div>
    <div class="marquee-item"><span class="marquee-dot"></span>Medical Facials</div>
    <div class="marquee-item"><span class="marquee-dot"></span>Skin Rejuvenation</div>
    <div class="marquee-item"><span class="marquee-dot"></span>PRP Therapy</div>
    <div class="marquee-item"><span class="marquee-dot"></span>IV Drip Therapy</div>
    <div class="marquee-item"><span class="marquee-dot"></span>Thread Lift</div>
    <!-- duplicate for seamless loop -->
    <div class="marquee-item"><span class="marquee-dot"></span>Botox & Fillers</div>
    <div class="marquee-item"><span class="marquee-dot"></span>Laser Skin Resurfacing</div>
    <div class="marquee-item"><span class="marquee-dot"></span>Body Contouring</div>
    <div class="marquee-item"><span class="marquee-dot"></span>Medical Facials</div>
    <div class="marquee-item"><span class="marquee-dot"></span>Skin Rejuvenation</div>
    <div class="marquee-item"><span class="marquee-dot"></span>PRP Therapy</div>
    <div class="marquee-item"><span class="marquee-dot"></span>IV Drip Therapy</div>
    <div class="marquee-item"><span class="marquee-dot"></span>Thread Lift</div>
  </div>
</div>

<!-- SERVICES -->
<section class="services section" id="services">
  <div class="services-header section-header">
    <div>
      <div class="section-eyebrow">Our Expertise</div>
      <h2 class="section-title">Treatments Designed<br>for <em>You</em></h2>
    </div>
    <p class="services-sub fade-up">Each treatment is carefully crafted to honour your natural features while delivering visible, lasting results.</p>
  </div>

  <div class="services-grid">
    <div class="service-card fade-up stagger-1">
      <span class="service-num">01</span>
      <svg class="service-icon" viewBox="0 0 56 56" fill="none">
        <circle cx="28" cy="28" r="22" stroke="currentColor" stroke-width="1.5"/>
        <path d="M20 28 Q24 20 28 24 Q32 28 36 20" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <circle cx="28" cy="34" r="4" stroke="currentColor" stroke-width="1.5"/>
      </svg>
      <h3 class="service-name">Facial Treatments</h3>
      <p class="service-desc">Advanced medical-grade facials targeting hydration, pigmentation, and texture for a luminous complexion.</p>
      <a href="#booking" class="service-link">Learn More →</a>
    </div>

    <div class="service-card fade-up stagger-2">
      <span class="service-num">02</span>
      <svg class="service-icon" viewBox="0 0 56 56" fill="none">
        <path d="M28 12 C16 18 12 28 16 38 C20 48 36 50 42 42 C48 34 44 20 28 12Z" stroke="currentColor" stroke-width="1.5" fill="none"/>
        <path d="M22 30 C22 26 25 24 28 26 C31 28 31 32 28 34" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      </svg>
      <h3 class="service-name">Botox & Toxins</h3>
      <p class="service-desc">Precision-placed botulinum toxin treatments to soften expression lines and restore youthful smoothness.</p>
      <a href="#booking" class="service-link">Learn More →</a>
    </div>

    <div class="service-card fade-up stagger-3">
      <span class="service-num">03</span>
      <svg class="service-icon" viewBox="0 0 56 56" fill="none">
        <path d="M18 38 Q18 22 28 18 Q38 22 38 38" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <path d="M22 38 Q22 28 28 25 Q34 28 34 38" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <line x1="28" y1="18" x2="28" y2="14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="28" cy="12" r="2.5" stroke="currentColor" stroke-width="1.5"/>
      </svg>
      <h3 class="service-name">Dermal Fillers</h3>
      <p class="service-desc">Hyaluronic acid fillers that restore lost volume, define contours, and refresh facial proportions naturally.</p>
      <a href="#booking" class="service-link">Learn More →</a>
    </div>

    <div class="service-card fade-up stagger-4">
      <span class="service-num">04</span>
      <svg class="service-icon" viewBox="0 0 56 56" fill="none">
        <path d="M14 28 L42 28" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M20 20 L36 36" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M20 36 L36 20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="28" cy="28" r="16" stroke="currentColor" stroke-width="1.5"/>
        <circle cx="28" cy="28" r="4" fill="currentColor" opacity="0.3"/>
      </svg>
      <h3 class="service-name">Laser Treatments</h3>
      <p class="service-desc">State-of-the-art laser technology for skin resurfacing, hair removal, pigmentation, and vascular concerns.</p>
      <a href="#booking" class="service-link">Learn More →</a>
    </div>

    <div class="service-card fade-up stagger-5">
      <span class="service-num">05</span>
      <svg class="service-icon" viewBox="0 0 56 56" fill="none">
        <ellipse cx="28" cy="32" rx="16" ry="12" stroke="currentColor" stroke-width="1.5"/>
        <path d="M18 24 Q28 16 38 24" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <path d="M22 36 Q28 40 34 36" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      </svg>
      <h3 class="service-name">Body Contouring</h3>
      <p class="service-desc">Non-surgical fat reduction and skin tightening treatments to sculpt and tone your silhouette.</p>
      <a href="#booking" class="service-link">Learn More →</a>
    </div>

    <div class="service-card fade-up" style="transition-delay:0.55s">
      <span class="service-num">06</span>
      <svg class="service-icon" viewBox="0 0 56 56" fill="none">
        <path d="M28 14 L32 22 L42 24 L35 31 L37 41 L28 36 L19 41 L21 31 L14 24 L24 22 Z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
        <circle cx="28" cy="28" r="5" stroke="currentColor" stroke-width="1.5"/>
      </svg>
      <h3 class="service-name">PRP & Skin Boosters</h3>
      <p class="service-desc">Regenerative platelet-rich plasma and skin booster injections for deep hydration and natural radiance.</p>
      <a href="#booking" class="service-link">Learn More →</a>
    </div>
  </div>
</section>

<div class="divider"><div class="divider-diamond"></div></div>

<!-- ABOUT -->
<section class="about" id="about">
  <div class="about-image">
    <div class="about-image-overlay"></div>

    <!-- Decorative physician illustration -->
    <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;">
      <svg width="300" height="400" viewBox="0 0 300 400" fill="none" opacity="0.35">
        <ellipse cx="150" cy="120" rx="75" ry="90" fill="rgba(255,255,255,0.3)"/>
        <rect x="80" y="200" width="140" height="180" rx="12" fill="rgba(255,255,255,0.2)"/>
        <rect x="100" y="160" width="100" height="60" rx="8" fill="rgba(255,255,255,0.15)"/>
        <path d="M120 240 Q150 260 180 240" stroke="rgba(255,255,255,0.5)" stroke-width="2" fill="none"/>
        <ellipse cx="128" cy="108" rx="10" ry="7" fill="rgba(255,255,255,0.5)"/>
        <ellipse cx="172" cy="108" rx="10" ry="7" fill="rgba(255,255,255,0.5)"/>
        <circle cx="150" cy="280" r="14" stroke="rgba(255,255,255,0.4)" stroke-width="2" fill="none"/>
        <line x1="150" y1="266" x2="150" y2="294" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
        <line x1="136" y1="280" x2="164" y2="280" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
      </svg>
    </div>

    <div class="about-cert-ribbon">
      <div class="cert-item"><div class="cert-dot"></div>Board Certified Dermatologist</div>
      <div class="cert-item"><div class="cert-dot"></div>American Academy of Aesthetics</div>
      <div class="cert-item"><div class="cert-dot"></div>FDA-Approved Procedures</div>
    </div>

    <div class="about-doc-card">
      <div class="about-doc-avatar">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="10" r="6" stroke="white" stroke-width="1.5"/>
          <path d="M4 26 C4 20 8 17 14 17 C20 17 24 20 24 26" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="about-doc-name">Dr. Isabella Chen, MD</div>
      <div class="about-doc-title">Lead Aesthetic Physician</div>
    </div>
  </div>

  <div class="about-content">
    <div class="section-eyebrow fade-up">About Lumière</div>
    <h2 class="section-title fade-up" style="margin-top:20px">Where Medicine<br>Meets <em>Artistry</em></h2>
    <p class="about-text fade-up">
      At Lumière Aesthetics, we believe beauty is deeply personal. Founded by Dr. Isabella Chen with a decade of clinical excellence, our clinic combines evidence-based medicine with a refined aesthetic eye. Every treatment plan is individually designed — never generic, always exceptional.
    </p>

    <div class="about-features fade-up">
      <div class="about-feature">
        <div class="af-icon">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M11 2L13.5 7.5L20 8.3L15.5 12.7L16.7 19L11 16L5.3 19L6.5 12.7L2 8.3L8.5 7.5L11 2Z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="af-title">Premium Injectables</div>
        <div class="af-desc">FDA-approved products from Allergan, Galderma & Merz</div>
      </div>
      <div class="about-feature">
        <div class="af-icon">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <circle cx="11" cy="11" r="9" stroke="currentColor" stroke-width="1.5"/>
            <path d="M7 11 L10 14 L15 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="af-title">Safety First</div>
        <div class="af-desc">Sterile clinical environment with full medical oversight</div>
      </div>
      <div class="about-feature">
        <div class="af-icon">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M11 3 C7 3 4 6 4 10 C4 15 11 20 11 20 C11 20 18 15 18 10 C18 6 15 3 11 3Z" stroke="currentColor" stroke-width="1.5" fill="none"/>
          </svg>
        </div>
        <div class="af-title">Personalised Care</div>
        <div class="af-desc">60-minute consultations, bespoke treatment planning</div>
      </div>
      <div class="about-feature">
        <div class="af-icon">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <rect x="3" y="7" width="16" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/>
            <path d="M7 7 V5 C7 3.9 7.9 3 9 3 H13 C14.1 3 15 3.9 15 5 V7" stroke="currentColor" stroke-width="1.5"/>
            <line x1="11" y1="11" x2="11" y2="15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            <line x1="9" y1="13" x2="13" y2="13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="af-title">10 Years Experience</div>
        <div class="af-desc">Over 3,500 successful treatments performed</div>
      </div>
    </div>

    <a href="#about" class="btn-primary fade-up"><span>Meet Our Team</span></a>
  </div>
</section>

<!-- GALLERY / BEFORE & AFTER -->
<section class="gallery section" id="gallery">
  <div class="section-header">
    <div class="section-eyebrow fade-up">Transformations</div>
    <h2 class="section-title fade-up" style="margin-top:16px">Before &amp; <em>After</em> Gallery</h2>
  </div>

  <div class="gallery-grid">
    <div class="gallery-item fade-up stagger-1">
      <div class="gallery-img gallery-img-1 ba-portrait">
        <svg width="160" height="220" viewBox="0 0 160 220" fill="none" opacity="0.4">
          <ellipse cx="80" cy="70" rx="45" ry="55" fill="rgba(255,255,255,0.3)"/>
          <ellipse cx="63" cy="62" rx="6" ry="4" fill="rgba(255,255,255,0.5)"/>
          <ellipse cx="97" cy="62" rx="6" ry="4" fill="rgba(255,255,255,0.5)"/>
          <path d="M70 88 Q80 95 90 88" stroke="rgba(255,255,255,0.5)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          <rect x="44" y="120" width="72" height="90" rx="8" fill="rgba(255,255,255,0.15)"/>
        </svg>
      </div>
      <div class="gallery-badge">Featured</div>
      <div class="gallery-overlay">
        <span class="gallery-label">Skin Rejuvenation ↗</span>
      </div>
    </div>

    <div class="gallery-item fade-up stagger-2">
      <div class="gallery-img gallery-img-2 ba-portrait" style="height:240px">
        <svg width="100" height="140" viewBox="0 0 100 140" fill="none" opacity="0.4">
          <ellipse cx="50" cy="44" rx="28" ry="34" fill="rgba(255,255,255,0.3)"/>
          <ellipse cx="40" cy="38" rx="4" ry="3" fill="rgba(255,255,255,0.5)"/>
          <ellipse cx="60" cy="38" rx="4" ry="3" fill="rgba(255,255,255,0.5)"/>
          <path d="M43 55 Q50 60 57 55" stroke="rgba(255,255,255,0.5)" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          <rect x="28" y="76" width="44" height="58" rx="6" fill="rgba(255,255,255,0.15)"/>
        </svg>
      </div>
      <div class="gallery-overlay">
        <span class="gallery-label">Lip Filler ↗</span>
      </div>
    </div>

    <div class="gallery-item fade-up stagger-3" style="height:240px">
      <div class="gallery-img gallery-img-3 ba-portrait" style="height:100%">
        <svg width="100" height="140" viewBox="0 0 100 140" fill="none" opacity="0.4">
          <ellipse cx="50" cy="44" rx="28" ry="34" fill="rgba(255,255,255,0.25)"/>
          <path d="M30 80 Q50 100 70 80" stroke="rgba(255,255,255,0.3)" stroke-width="16" stroke-linecap="round" fill="none"/>
        </svg>
      </div>
      <div class="gallery-overlay">
        <span class="gallery-label">Botox Treatment ↗</span>
      </div>
    </div>

    <div class="gallery-item fade-up stagger-4" style="height:240px">
      <div class="gallery-img gallery-img-4 ba-portrait" style="height:100%">
        <svg width="100" height="140" viewBox="0 0 100 140" fill="none" opacity="0.4">
          <ellipse cx="50" cy="50" rx="32" ry="38" fill="rgba(255,255,255,0.25)"/>
          <line x1="30" y1="88" x2="70" y2="88" stroke="rgba(255,255,255,0.3)" stroke-width="18" stroke-linecap="round"/>
          <line x1="35" y1="106" x2="65" y2="106" stroke="rgba(255,255,255,0.2)" stroke-width="14" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="gallery-badge">New</div>
      <div class="gallery-overlay">
        <span class="gallery-label">Laser Resurfacing ↗</span>
      </div>
    </div>

    <div class="gallery-item fade-up stagger-5" style="height:240px">
      <div class="gallery-img gallery-img-5 ba-portrait" style="height:100%">
        <svg width="100" height="140" viewBox="0 0 100 140" fill="none" opacity="0.4">
          <ellipse cx="50" cy="44" rx="28" ry="34" fill="rgba(255,255,255,0.25)"/>
          <ellipse cx="50" cy="100" rx="20" ry="30" fill="rgba(255,255,255,0.15)"/>
        </svg>
      </div>
      <div class="gallery-overlay">
        <span class="gallery-label">Body Contouring ↗</span>
      </div>
    </div>
  </div>
</section>

<div class="divider"><div class="divider-diamond"></div></div>

<!-- TESTIMONIALS -->
<section class="testimonials section" id="testimonials">
  <div class="section-header">
    <div class="section-eyebrow fade-up">Client Stories</div>
    <h2 class="section-title fade-up" style="margin-top:16px">Words from Our<br><em>Clients</em></h2>
  </div>

  <div class="testimonials-grid">
    <div class="testi-card fade-up stagger-1">
      <div class="testi-quote">"</div>
      <div class="testi-stars">★★★★★</div>
      <p class="testi-text">The results were beyond what I expected. Dr. Chen has such a delicate touch — nobody could tell I'd had anything done, just that I looked incredibly refreshed and radiant.</p>
      <div class="testi-author">
        <svg class="testi-avatar" width="46" height="46" viewBox="0 0 46 46" fill="none">
          <circle cx="23" cy="23" r="23" fill="#e8d5c8"/>
          <circle cx="23" cy="18" r="8" fill="#c9a08a"/>
          <path d="M8 42 C8 32 13 28 23 28 C33 28 38 32 38 42" fill="#c9a08a"/>
        </svg>
        <div>
          <div class="testi-name">Sophia Reyes</div>
          <div class="testi-role">Botox & Filler Client</div>
        </div>
      </div>
    </div>

    <div class="testi-card fade-up stagger-2">
      <div class="testi-quote">"</div>
      <div class="testi-stars">★★★★★</div>
      <p class="testi-text">I've tried other clinics before, but Lumière is simply in another league. The level of care and the quality of the environment made me feel genuinely pampered and safe.</p>
      <div class="testi-author">
        <svg class="testi-avatar" width="46" height="46" viewBox="0 0 46 46" fill="none">
          <circle cx="23" cy="23" r="23" fill="#dcc8c0"/>
          <circle cx="23" cy="18" r="8" fill="#b88878"/>
          <path d="M8 42 C8 32 13 28 23 28 C33 28 38 32 38 42" fill="#b88878"/>
        </svg>
        <div>
          <div class="testi-name">Mei Lin Tanaka</div>
          <div class="testi-role">Laser Treatment Client</div>
        </div>
      </div>
    </div>

    <div class="testi-card fade-up stagger-3">
      <div class="testi-quote">"</div>
      <div class="testi-stars">★★★★★</div>
      <p class="testi-text">After my skin booster sessions my colleagues kept asking if I'd just come back from a holiday! My skin has never felt so hydrated and alive. I'm completely converted.</p>
      <div class="testi-author">
        <svg class="testi-avatar" width="46" height="46" viewBox="0 0 46 46" fill="none">
          <circle cx="23" cy="23" r="23" fill="#e0d0c0"/>
          <circle cx="23" cy="18" r="8" fill="#c09878"/>
          <path d="M8 42 C8 32 13 28 23 28 C33 28 38 32 38 42" fill="#c09878"/>
        </svg>
        <div>
          <div class="testi-name">Camille Fontaine</div>
          <div class="testi-role">Skin Booster Client</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- BOOKING -->
<section class="booking" id="booking">
  <div class="booking-intro">
    <div class="section-eyebrow">Reserve Your Visit</div>
    <h2 class="booking-title">Begin Your<br><em>Transformation</em><br>Today</h2>
    <p class="booking-desc">Our team will confirm your appointment within 2 hours and send you a personalised pre-treatment guide.</p>
    <div class="booking-guarantee">
      <div class="bg-icon">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 2L13 7.5L20 8.3L15.5 12.7L16.7 19L11 16L5.3 19L6.5 12.7L2 8.3L9 7.5L11 2Z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="bg-text">
        <strong>Free Consultation Included</strong>
        Every new client receives a complimentary 30-minute assessment with our physician.
      </div>
    </div>
  </div>

  <div class="booking-form fade-up">
    <div class="form-title">Book an Appointment</div>

    <div class="form-row">
      <div class="form-group">
        <label class="form-label">First Name</label>
        <input class="form-input" type="text" placeholder="Isabella">
      </div>
      <div class="form-group">
        <label class="form-label">Last Name</label>
        <input class="form-input" type="text" placeholder="Chen">
      </div>
    </div>

    <div class="form-row full">
      <div class="form-group">
        <label class="form-label">Email Address</label>
        <input class="form-input" type="email" placeholder="hello@example.com">
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Phone Number</label>
        <input class="form-input" type="tel" placeholder="+63 917 000 0000">
      </div>
      <div class="form-group">
        <label class="form-label">Preferred Date</label>
        <input class="form-input" type="date">
      </div>
    </div>

    <div class="form-row full">
      <div class="form-group">
        <label class="form-label">Service of Interest</label>
        <select class="form-select form-input">
          <option value="">Select a treatment…</option>
          <option>Facial Treatments</option>
          <option>Botox & Toxins</option>
          <option>Dermal Fillers</option>
          <option>Laser Treatments</option>
          <option>Body Contouring</option>
          <option>PRP & Skin Boosters</option>
          <option>Free Consultation</option>
        </select>
      </div>
    </div>

    <button class="btn-book">
      Request Appointment
    </button>
    <div class="form-note">🔒 Your information is private and never shared.</div>
  </div>
</section>

<!-- CONTACT -->
<section class="contact" id="contact">
  <div class="contact-info">
    <div class="section-eyebrow fade-up">Find Us</div>
    <h2 class="section-title fade-up" style="margin-top:16px">Visit the<br><em>Clinic</em></h2>

    <div class="contact-items">
      <div class="contact-item fade-up">
        <div class="ci-icon">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9 1C6.2 1 4 3.2 4 6C4 10 9 16 9 16C9 16 14 10 14 6C14 3.2 11.8 1 9 1Z" stroke="currentColor" stroke-width="1.5" fill="none"/>
            <circle cx="9" cy="6" r="2" stroke="currentColor" stroke-width="1.5"/>
          </svg>
        </div>
        <div>
          <div class="ci-label">Address</div>
          <div class="ci-value">3F Prestige Tower, Ayala Avenue<br>Makati City, Metro Manila</div>
        </div>
      </div>

      <div class="contact-item fade-up">
        <div class="ci-icon">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M3 4H15C15.6 4 16 4.4 16 5V13C16 13.6 15.6 14 15 14H3C2.4 14 2 13.6 2 13V5C2 4.4 2.4 4 3 4Z" stroke="currentColor" stroke-width="1.5" fill="none"/>
            <path d="M2 5L9 10L16 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </div>
        <div>
          <div class="ci-label">Email</div>
          <div class="ci-value">hello@lumiereaesthetics.ph</div>
        </div>
      </div>

      <div class="contact-item fade-up">
        <div class="ci-icon">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M5 2H8L9.5 6L7.5 7C8.4 9 10 10.6 12 11.5L13 9.5L17 11V14C17 15.1 16.1 16 15 16C8.4 16 2 9.6 2 3C2 1.9 2.9 1 4 1" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          </svg>
        </div>
        <div>
          <div class="ci-label">Phone</div>
          <div class="ci-value">+63 (2) 8800-GLOW<br>+63 917 LUMIÈRE</div>
        </div>
      </div>
    </div>

    <div class="contact-hours fade-up">
      <div class="ch-title">Clinic Hours</div>
      <div class="ch-row"><span class="ch-day">Monday – Friday</span><span class="ch-time">9:00 AM – 7:00 PM</span></div>
      <div class="ch-row"><span class="ch-day">Saturday</span><span class="ch-time">9:00 AM – 5:00 PM</span></div>
      <div class="ch-row"><span class="ch-day">Sunday</span><span class="ch-time">By Appointment</span></div>
    </div>
  </div>

  <div class="contact-map">
    <div class="map-placeholder">
      <div class="map-grid"></div>
      <!-- Stylized map roads -->
      <svg style="position:absolute;inset:0;width:100%;height:100%" viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice" opacity="0.3">
        <line x1="0" y1="200" x2="600" y2="200" stroke="rgba(255,255,255,0.6)" stroke-width="8"/>
        <line x1="0" y1="320" x2="600" y2="320" stroke="rgba(255,255,255,0.4)" stroke-width="5"/>
        <line x1="200" y1="0" x2="200" y2="500" stroke="rgba(255,255,255,0.5)" stroke-width="6"/>
        <line x1="380" y1="0" x2="380" y2="500" stroke="rgba(255,255,255,0.4)" stroke-width="4"/>
        <rect x="215" y="210" width="160" height="110" rx="4" fill="rgba(255,255,255,0.15)"/>
        <rect x="60" y="215" width="130" height="80" rx="4" fill="rgba(255,255,255,0.1)"/>
        <rect x="390" y="205" width="100" height="90" rx="4" fill="rgba(255,255,255,0.1)"/>
        <rect x="215" y="335" width="160" height="90" rx="4" fill="rgba(255,255,255,0.1)"/>
      </svg>

      <div class="map-pin-wrapper">
        <div class="map-pin"></div>
        <div class="map-pin-shadow"></div>
        <div class="map-label">Lumière Aesthetics — Makati</div>
      </div>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="footer-top">
    <div class="footer-brand">
      <a href="#" class="nav-logo">Lumière<span> Aesthetics</span></a>
      <p class="footer-desc">Where science meets artistry. Delivering bespoke aesthetic treatments with the highest standards of safety, efficacy, and elegance since 2015.</p>
      <div class="footer-social">
        <a href="#" class="social-btn" title="Instagram">
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <rect x="2" y="2" width="11" height="11" rx="3" stroke="currentColor" stroke-width="1.3"/>
            <circle cx="7.5" cy="7.5" r="2.8" stroke="currentColor" stroke-width="1.3"/>
            <circle cx="11.2" cy="3.8" r="0.7" fill="currentColor"/>
          </svg>
        </a>
        <a href="#" class="social-btn" title="Facebook">
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M10 2H8C6.9 2 6 2.9 6 4V6H4V9H6V14H9V9H11L11.5 6H9V4.5C9 4.2 9.2 4 9.5 4H11V2H10Z" stroke="currentColor" stroke-width="1.3" fill="none"/>
          </svg>
        </a>
        <a href="#" class="social-btn" title="TikTok">
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M10 2C10 3.7 11.3 5 13 5V7.5C11.8 7.5 10.7 7.1 9.8 6.4V10.2C9.8 12.3 8.1 14 6 14C3.9 14 2.2 12.3 2.2 10.2C2.2 8.1 3.9 6.4 6 6.4V9C5.3 9 4.7 9.6 4.7 10.2C4.7 10.9 5.3 11.5 6 11.5C6.7 11.5 7.3 10.9 7.3 10.2V2H10Z" stroke="currentColor" stroke-width="1.3" fill="none"/>
          </svg>
        </a>
      </div>
    </div>

    <div>
      <div class="footer-col-title">Treatments</div>
      <div class="footer-links">
        <a href="#services">Facial Treatments</a>
        <a href="#services">Botox & Toxins</a>
        <a href="#services">Dermal Fillers</a>
        <a href="#services">Laser Treatments</a>
        <a href="#services">Body Contouring</a>
        <a href="#services">PRP Therapy</a>
      </div>
    </div>

    <div>
      <div class="footer-col-title">Clinic</div>
      <div class="footer-links">
        <a href="#about">About Us</a>
        <a href="#about">Our Doctor</a>
        <a href="#gallery">Gallery</a>
        <a href="#testimonials">Reviews</a>
        <a href="#booking">Book Now</a>
        <a href="#contact">Contact</a>
      </div>
    </div>

    <div>
      <div class="footer-col-title">Newsletter</div>
      <p style="font-size:0.8rem;color:rgba(255,255,255,0.4);line-height:1.7;margin-bottom:20px;font-weight:300;">Get skincare tips and exclusive offers delivered to your inbox.</p>
      <div style="display:flex;gap:0;">
        <input type="email" placeholder="Your email" style="flex:1;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);border-right:none;color:white;padding:12px 16px;font-family:Jost,sans-serif;font-size:0.82rem;outline:none;">
        <button style="background:var(--gold);border:none;padding:12px 16px;cursor:pointer;color:white;">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  </div>

  <div class="footer-bottom">
    <div class="footer-copy">© 2025 Lumière Aesthetics. All rights reserved.</div>
    <div class="footer-legal">
      <a href="#">Privacy Policy</a>
      <a href="#">Terms of Service</a>
      <a href="#">Cookie Policy</a>
    </div>
  </div>
</footer>

<!-- FLOATING BUTTONS -->
<div class="float-btns">
  <a href="https://wa.me/639170000000" class="float-btn float-wa" title="WhatsApp Us" style="position:relative;">
    <span class="float-tooltip">WhatsApp Us</span>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  </a>
  <a href="#booking" class="float-btn float-msg" style="position:relative;">
    <span class="float-tooltip">Book Now</span>
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M19 4H3C2.4 4 2 4.4 2 5V15C2 15.6 2.4 16 3 16H7V20L13 16H19C19.6 16 20 15.6 20 15V5C20 4.4 19.6 4 19 4Z" stroke="white" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
      <line x1="7" y1="9" x2="15" y2="9" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="7" y1="12" x2="12" y2="12" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  </a>
</div>

`;

export default function App() {
  useEffect(() => {
    const container = document.getElementById('page-root');
    if (!container) return;
    container.innerHTML = html;

    // Intersection Observer for fade-up animations
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    container.querySelectorAll('.fade-up').forEach(el => obs.observe(el));

    // Sticky nav shadow on scroll
    const nav = container.querySelector('nav');
    const onScroll = () => {
      if (!nav) return;
      if (window.scrollY > 60) {
        nav.style.boxShadow = '0 4px 30px rgba(61,43,35,0.08)';
      } else {
        nav.style.boxShadow = 'none';
      }
    };
    window.addEventListener('scroll', onScroll);

    // Mobile hamburger (toggle nav-links visibility)
    const hamb = container.querySelector('.hamburger');
    const links = container.querySelector('.nav-links');
    function toggleNav() {
      if (!links) return;
      if (links.style.display === 'flex') {
        links.style.display = 'none';
      } else {
        Object.assign(links.style, {
          display: 'flex',
          flexDirection: 'column',
          position: 'fixed',
          top: '80px', left: 0, right: 0,
          background: 'rgba(250,247,244,0.98)',
          backdropFilter: 'blur(20px)',
          padding: '24px 40px 32px',
          gap: '20px',
          borderBottom: '1px solid rgba(201,169,110,0.2)',
          zIndex: '99'
        });
      }
    }
    if (hamb) hamb.addEventListener('click', toggleNav);

    // Booking button alert
    const bookBtn = container.querySelector('.btn-book');
    const onBook = () => alert('Thank you! We will confirm your appointment shortly.');
    if (bookBtn) bookBtn.addEventListener('click', onBook);

    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (hamb) hamb.removeEventListener('click', toggleNav);
      if (bookBtn) bookBtn.removeEventListener('click', onBook);
    };
  }, []);

  return <div id="page-root" />;
}
