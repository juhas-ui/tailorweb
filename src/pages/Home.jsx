// src/pages/Home.jsx
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { 
  Sparkles, Scissors, Shirt, Ruler, Sparkle, ArrowUpRight, 
  Star, Compass, Cpu, Layers, Palette, Sliders, ChevronDown 
} from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import tailorImg from "../assets/images/tailor.png";
import heroBgImg from "../assets/images/hero.png";
import "./HomePage.css";

const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

export default function Home() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  // 1. REF FOR SCROLL TARGET (Section 02: AI Features)
  const featuresSectionRef = useRef(null);

  const [galleryImages, setGalleryImages] = useState([]);

  useEffect(() => {
    if (!UNSPLASH_ACCESS_KEY) return;

    const fetchRunwayImages = async () => {
      try {
        const response = await fetch(
          `https://api.unsplash.com/search/photos?query=haute+couture+fashion+runway&per_page=4&client_id=${UNSPLASH_ACCESS_KEY}`
        );
        const data = await response.json();
        if (data.results) {
          setGalleryImages(data.results);
        }
      } catch (error) {
        console.error("Error loading gallery images:", error);
      }
    };

    fetchRunwayImages();
  }, []);

  // 2. SMOOTH SCROLL HANDLER
  const scrollToFeatures = () => {
    featuresSectionRef.current?.scrollIntoView({ 
      behavior: "smooth",
      block: "start"
    });
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  function handleGetStarted() {
    if (currentUser) {
      navigate("/designer");
    } else {
      navigate("/signup");
    }
  }

  const defaultCards = [
    { category: "HAUTE COUTURE", title: "Cybernetic Silk Tuxedo", tall: true },
    { category: "AVANT-GARDE", title: "Neoprene Sculpted Dress", tall: false },
    { category: "TRADITIONAL REINVENTED", title: "Neural Embroidered Sherwani", tall: false },
    { category: "STREETWEAR", title: "Modular Outerwear Jacket", tall: true },
  ];

  return (
    <div className="editorial-homepage">
      {/* Background Ambient Visuals */}
      <img src={heroBgImg} alt="Hero Ambient Background" className="editorial-bg-media" />
      <div className="editorial-vignette"></div>

      {/* 1. NAVBAR */}
      <nav className="luxury-nav">
        <div className="brand-logo" onClick={() => navigate("/")}>
          <span className="logo-gold">AI</span> TAILOR
        </div>

        <div className="nav-menu">
          <Link to="/">Home</Link>
          <Link to="/designs">Explore Designs</Link>
          <Link to="/designer">Designer</Link>
          <Link to="/history">History</Link>
          <Link to="/settings">Settings</Link>

          {currentUser ? (
            <div className="user-profile-bar">
              <span className="user-name">
                 {(currentUser.displayName
                   ? currentUser.displayName.split(" ")[0]
                   : currentUser.email?.split("@")[0]
                 )}
              </span>
              <button className="nav-btn btn-gold" onClick={() => navigate("/designer")}>
                Workspace
              </button>
              <button className="nav-btn btn-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <button className="nav-btn btn-gold" onClick={() => navigate("/login")}>
              Login
            </button>
          )}
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="hero-editorial-section" style={{ position: "relative" }}>
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-headline-block"
        >
          <span className="editorial-badge">01 / FASHION INTELLIGENCE PLATFORM</span>
          <h1 className="huge-tailor-text">AI TAILOR</h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hero-3d-stage"
        >
          <div className="subject-glow-backdrop"></div>
          <img src={tailorImg} alt="3D AI Tailor Model" className="subject-3d-model" />
          
          <div className="floating-badge">
            <Sparkles size={16} color="#FFD54F" />
            <span>2026 AI TAILOR VISION</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hero-action-block"
        >
          <p className="hero-subtitle-text">
            Professional AI Fashion Studio
          </p>
          <p className="hero-subline-description">
            Generative CAD patterns, real-time 3D cloth physics, biometric measurements, and neural style synthesis.
          </p>
          
          {/* EXPANDED LUXURY WORKSPACE MODULE */}
          <div className="hero-workspace-card-wrapper" style={{ marginTop: "1.5rem" }}>
            <div 
              onClick={handleGetStarted}
              style={{
                background: "linear-gradient(135deg, rgba(20, 20, 20, 0.85) 0%, rgba(8, 8, 8, 0.95) 100%)",
                border: "1px solid rgba(255, 213, 79, 0.25)",
                borderRadius: "16px",
                padding: "20px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backdropFilter: "blur(12px)",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 12px 35px rgba(0, 0, 0, 0.6)",
                marginBottom: "1.2rem"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div 
                  style={{ 
                    width: "48px", 
                    height: "48px", 
                    borderRadius: "12px", 
                    backgroundColor: "rgba(255, 213, 79, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid rgba(255, 213, 79, 0.3)"
                  }}
                >
                  <Cpu size={24} color="#FFD54F" />
                </div>
                <div style={{ textAlign: "left" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                    <span style={{ fontSize: "11px", letterSpacing: "1.5px", color: "#FFD54F", fontWeight: 700, textTransform: "uppercase" }}>
                      AI STUDIO CANVAS
                    </span>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#FFD54F" }}></span>
                  </div>
                  <h3 style={{ margin: 0, color: "#fff", fontSize: "1.1rem", fontWeight: 600 }}>
                    {currentUser ? "Resume Design Workspace" : "Enter AI Pattern Studio"}
                  </h3>
                  <p style={{ margin: "2px 0 0 0", color: "#888", fontSize: "12px" }}>
                    Vector CAD drafting • Biometric scaling • 3D Avatar Fitting
                  </p>
                </div>
              </div>

              <button 
                className="editorial-cta-btn" 
                style={{ margin: 0, padding: "12px 24px" }}
              >
                {currentUser ? "GO TO WORKSPACE" : "GET STARTED"} <ArrowUpRight size={18} />
              </button>
            </div>

            {/* ACTION BUTTON & EDITORIAL FEATURE CHIPS */}
            <div className="hero-btn-group" style={{ justifyContent: "center", gap: "12px" }}>
              <button className="editorial-secondary-btn" onClick={() => navigate("/designs")}>
                <Compass size={18} /> EXPLORE CATALOG
              </button>

              <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                <span style={chipStyle}><Layers size={13} color="#FFD54F" /> CAD Vectors</span>
                <span style={chipStyle}><Palette size={13} color="#FFD54F" /> Fabric Texture</span>
                <span style={chipStyle}><Sliders size={13} color="#FFD54F" /> 3D Physics</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3. SCROLL DOWN INDICATOR BUTTON */}
        <motion.div 
          onClick={scrollToFeatures}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          style={{
            marginTop: "2.5rem",
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "6px",
            cursor: "pointer",
            color: "#FFD54F",
            fontSize: "10px",
            letterSpacing: "2px",
            fontWeight: 700,
            textTransform: "uppercase"
          }}
        >
          <span>DISCOVER FEATURES</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              backgroundColor: "rgba(255, 213, 79, 0.08)",
              border: "1px solid rgba(255, 213, 79, 0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <ChevronDown size={18} color="#FFD54F" />
          </motion.div>
        </motion.div>
      </section>

      {/* 3. AI FEATURES SECTION */}
      <section ref={featuresSectionRef} className="section-container">
        <div className="section-header">
          <span className="section-num">02</span>
          <h2>AI FEATURES</h2>
        </div>

        <div className="features-grid">
          <motion.div whileHover={{ y: -6 }} className="feature-card">
            <div className="feature-icon"><Scissors color="#FFD54F" size={32} /></div>
            <h3>AI DESIGNER</h3>
            <p>Generative studio canvas that converts high-level prompts into production-grade vector flats and technical garments.</p>
          </motion.div>

          <motion.div whileHover={{ y: -6 }} className="feature-card">
            <div className="feature-icon"><Ruler color="#FFD54F" size={32} /></div>
            <h3>AI MEASUREMENTS</h3>
            <p>Biometric vector scaling with 0.1mm accuracy across shoulder width, chest drop, sleeve pitch, and posture curves.</p>
          </motion.div>

          <motion.div whileHover={{ y: -6 }} className="feature-card">
            <div className="feature-icon"><Shirt color="#FFD54F" size={32} /></div>
            <h3>AI TRY ON</h3>
            <p>Dynamic 3D avatar fitting engine with multi-fabric friction rendering, stretch tension, and lighting preview.</p>
          </motion.div>

          <motion.div whileHover={{ y: -6 }} className="feature-card">
            <div className="feature-icon"><Sparkle color="#FFD54F" size={32} /></div>
            <h3>PROMPT STUDIO</h3>
            <p>Intuitive AI prompting interface for instant fabric texture synthesis, colorways, and haute couture ideation.</p>
          </motion.div>
        </div>
      </section>

      {/* 4. AI GALLERY SECTION */}
      <section className="section-container">
        <div className="section-header">
          <span className="section-num">03</span>
          <h2>AI GALLERY & RUNWAY</h2>
        </div>

        <div className="gallery-masonry">
          {defaultCards.map((item, idx) => {
            const apiImg = galleryImages[idx]?.urls?.regular;
            return (
              <div 
                key={idx} 
                className={`gallery-card ${item.tall ? "card-tall" : ""}`}
                style={{
                  backgroundImage: apiImg ? `url('${apiImg}')` : undefined,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  cursor: "pointer",
                }}
                onClick={() => navigate("/designs")}
              >
                <div className="gallery-overlay">
                  <p className="gallery-category">{item.category}</p>
                  <h4>{galleryImages[idx]?.alt_description || item.title}</h4>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <section className="section-container">
        <div className="section-header">
          <span className="section-num">04</span>
          <h2>VOICES FROM THE INDUSTRY</h2>
        </div>

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">
              <Star size={16} fill="#FFD54F" color="#FFD54F" /> 
              <Star size={16} fill="#FFD54F" color="#FFD54F" /> 
              <Star size={16} fill="#FFD54F" color="#FFD54F" /> 
              <Star size={16} fill="#FFD54F" color="#FFD54F" /> 
              <Star size={16} fill="#FFD54F" color="#FFD54F" />
            </div>
            <p className="testimonial-text">
              "AI Tailor reduced our prototype sampling turnaround time from 3 weeks to under 10 minutes. The CAD export precision is unbelievable."
            </p>
            <div className="testimonial-user">
              <h4>Elena Rostova</h4>
              <p>Lead Creative Director, Atelier Paris</p>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="stars">
              <Star size={16} fill="#FFD54F" color="#FFD54F" /> 
              <Star size={16} fill="#FFD54F" color="#FFD54F" /> 
              <Star size={16} fill="#FFD54F" color="#FFD54F" /> 
              <Star size={16} fill="#FFD54F" color="#FFD54F" /> 
              <Star size={16} fill="#FFD54F" color="#FFD54F" />
            </div>
            <p className="testimonial-text">
              "The biometric measurement engine seamlessly handles complex posture fits that usually take 4 physical fitting sessions."
            </p>
            <div className="testimonial-user">
              <h4>Marcus Vance</h4>
              <p>Bespoke Tailor & Master Patternmaker</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="luxury-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="brand-logo"><span className="logo-gold">AI</span> TAILOR</h3>
            <p>Redefining haute couture with artificial intelligence, dynamic 3D fitting, and generative pattern CAD design.</p>
          </div>

          <div className="footer-links">
            <div>
              <h4>PLATFORM</h4>
              <Link to="/designs">Design Search</Link>
              <Link to="/designer">AI Designer</Link>
              <Link to="/history">Design History</Link>
              <Link to="/settings">Settings</Link>
            </div>
            <div>
              <h4>RESOURCES</h4>
              <a href="#features">Documentation</a>
              <a href="#gallery">Runway Gallery</a>
              <a href="#tutorials">Tailor Academy</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 AI TAILOR PLATFORM. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
}

const chipStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  backgroundColor: "rgba(18, 18, 18, 0.8)",
  border: "1px solid rgba(255, 213, 79, 0.2)",
  padding: "8px 14px",
  borderRadius: "30px",
  color: "#d1d1d1",
  fontSize: "12px",
  backdropFilter: "blur(6px)",
};