import React from 'react';
import './nav.css';

export default function Nav(){
  return (
    <div dangerouslySetInnerHTML={{__html: `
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
`}} />
  );
}
