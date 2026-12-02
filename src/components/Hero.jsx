import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-editorial-wrapper">
      {/* 1. Background Video Loop */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="hero-bg-video"
      >
        <source src="../assets/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* 2. Dark Overlay */}
      <div className="hero-overlay"></div>

      {/* 3. Massive Background Watermark Typography */}
      <h1 className="hero-watermark-text">TAILORWEB</h1>

      {/* 4. Foreground Content Grid */}
      <div className="hero-content-grid">
        
        {/* Left Column: Title & Description */}
        <div className="hero-left-col">
          <span className="hero-handwritten font-script">Crafting Precision</span>
          <h2 className="hero-main-title font-display">
            AI TAILORING <br />
            <span className="text-yellow">& WORKSPACE</span>
          </h2>
          <p className="hero-desc">
            Combining smart AI prompting, precise body measurements, and 3D outfit visualizations built for modern creators.
          </p>
        </div>

        {/* Center Column: Cutout Portrait Image */}
        <div className="hero-center-col">
          <img 
            src="../assets/images/tailor.png" 
            alt="Tailor Cutout" 
            className="hero-subject-img"
          />
        </div>

        {/* Right Column: Key Metrics */}
        <div className="hero-right-col">
          <div className="stat-card">
            <span className="stat-num font-display">100%</span>
            <p className="stat-label">AI Accuracy</p>
          </div>
          <div className="stat-card">
            <span className="stat-num font-display">3D</span>
            <p className="stat-label">Outfit Fitting</p>
          </div>
        </div>

      </div>
    </section>
  );
}