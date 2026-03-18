import React from 'react';
import './services.css';

export default function Services(){
  return (
    <div dangerouslySetInnerHTML={{__html: `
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
`}} />
  );
}
