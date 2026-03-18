import React from 'react';
import './hero.css';

export default function Hero(){
  return (
    <div dangerouslySetInnerHTML={{__html: `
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
`}} />
  );
}
