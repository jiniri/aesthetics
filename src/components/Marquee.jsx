import React from 'react';
import './marquee.css';

export default function Marquee(){
  return (
    <div dangerouslySetInnerHTML={{__html: `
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
`}} />
  );
}
