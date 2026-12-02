import React, { useState, useEffect, useRef } from "react";
import "./App.css";
import { FaUser } from "react-icons/fa";
import { 
  HiSparkles, 
  HiScissors, 
  HiScale, 
  HiAcademicCap, 
  HiChevronDown, 
  HiCpuChip, 
  HiGlobeAlt, 
  HiSquare3Stack3D, 
  HiPaintBrush, 
  HiAdjustmentsHorizontal, 
  HiArrowUpRight, 
  HiStar,
  HiMagnifyingGlass,
  HiSparkles as HiSparklesIcon,
  HiArrowLeft,
  HiCheckCircle,
  HiSwatch,
  HiLightBulb
} from "react-icons/hi2";
import { Routes, Route, useNavigate, Link, useLocation, useParams } from "react-router-dom";
import { signOut } from "firebase/auth";

// Context & Firebase
import { auth } from "./firebase";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Page Components
import AuthStudio from "./pages/AuthStudio"; 
import History from "./pages/History";   
import Settings from "./pages/Settings"; 
import DesignSearch from "./pages/DesignSearch"; 
import Designer from "./pages/Designer";         
import OutputStudio from "./pages/OutputStudio";

// Custom 3D & AI Components
import GarmentCanvas from "./components/GarmentCanvas";
import AIOutputStudio from "./components/AIOutputStudio";
import AIFloatingAssistant from "./components/AIFloatingAssistant";

// Asset Imports
import heroBg from "./assets/images/hero.jpg";
import tailorImg from "./assets/images/tailor.jpg";

// ========================================================
// COMPREHENSIVE OUTFIT DATABASE ENGINE
// ========================================================
const COMPREHENSIVE_OUTFIT_DATABASE = [
  // --- MEN: SHIRTS ---
  { id: "m_sh_1", name: "Formal Shirt", category: "Shirts", gender: "Men", keywords: ["button down", "office", "workwear", "collar"], fabric: "Poplin Cotton / Oxford Weave", fit: "Tailored Slim Fit", difficulty: "Intermediate" },
  { id: "m_sh_2", name: "Casual Shirt", category: "Shirts", gender: "Men", keywords: ["cotton", "relaxed", "everyday"], fabric: "Washed Cotton Twill", fit: "Regular Relaxed", difficulty: "Beginner" },
  { id: "m_sh_3", name: "Oxford Shirt", category: "Shirts", gender: "Men", keywords: ["oxford cloth", "smart casual", "preppy"], fabric: "Heavy Oxford Cotton", fit: "Classic Fit", difficulty: "Intermediate" },
  { id: "m_sh_4", name: "Linen Shirt", category: "Shirts", gender: "Men", keywords: ["summer", "breathable", "beach"], fabric: "100% Pure French Linen", fit: "Relaxed Summer Fit", difficulty: "Beginner" },
  { id: "m_sh_5", name: "Denim Shirt", category: "Shirts", gender: "Men", keywords: ["jean shirt", "western", "casual"], fabric: "8oz Indigo Denim", fit: "Regular Fit", difficulty: "Intermediate" },
  { id: "m_sh_6", name: "Flannel Shirt", category: "Shirts", gender: "Men", keywords: ["plaid", "winter", "warm", "lumberjack"], fabric: "Brushed Cotton Flannel", fit: "Comfort Fit", difficulty: "Intermediate" },
  { id: "m_sh_7", name: "Cuban Collar Shirt", category: "Shirts", gender: "Men", keywords: ["camp collar", "bowling", "retro", "summer"], fabric: "Viscose Rayon Blend", fit: "Relaxed Camp Fit", difficulty: "Beginner" },
  { id: "m_sh_8", name: "Mandarin Collar Shirt", category: "Shirts", gender: "Men", keywords: ["band collar", "chines collar", "minimal"], fabric: "Linen-Cotton Blend", fit: "Slim Modern Fit", difficulty: "Intermediate" },
  { id: "m_sh_9", name: "Printed Shirt", category: "Shirts", gender: "Men", keywords: ["floral", "hawaiian", "graphic print"], fabric: "Printed Silk Satin / Rayon", fit: "Resort Relaxed", difficulty: "Beginner" },
  { id: "m_sh_10", name: "Checked Shirt", category: "Shirts", gender: "Men", keywords: ["checks", "tartan", "grid"], fabric: "Yarn-Dyed Cotton", fit: "Regular Fit", difficulty: "Intermediate" },
  { id: "m_sh_11", name: "Striped Shirt", category: "Shirts", gender: "Men", keywords: ["pinstripe", "stripes", "vertical"], fabric: "Fine Cotton Broadcloth", fit: "Tailored Fit", difficulty: "Intermediate" },
  { id: "m_sh_12", name: "Chambray Shirt", category: "Shirts", gender: "Men", keywords: ["light denim", "weaving", "workwear"], fabric: "Lightweight Chambray", fit: "Regular Fit", difficulty: "Intermediate" },
  { id: "m_sh_13", name: "Corduroy Shirt", category: "Shirts", gender: "Men", keywords: ["ribbed", "textured", "autumn"], fabric: "Fine Wale Corduroy", fit: "Oversized Fit", difficulty: "Advanced" },
  { id: "m_sh_14", name: "Overshirt (Shacket)", category: "Shirts", gender: "Men", keywords: ["layering", "jacket shirt", "heavyweight"], fabric: "Heavy Wool / Canvas Blend", fit: "Boxy Layering Fit", difficulty: "Advanced" },
  { id: "m_sh_15", name: "Safari Shirt", category: "Shirts", gender: "Men", keywords: ["utility", "pockets", "khaki"], fabric: "Cotton Drill / Khaki", fit: "Utility Fit", difficulty: "Advanced" },
  { id: "m_sh_16", name: "Military Shirt", category: "Shirts", gender: "Men", keywords: ["army", "epaulettes", "tactical"], fabric: "Ripstop Cotton", fit: "Structured Utility", difficulty: "Intermediate" },
  { id: "m_sh_17", name: "Work Shirt", category: "Shirts", gender: "Men", keywords: ["rugged", "durable", "canvas"], fabric: "Heavy Duck Canvas", fit: "Rugged Relaxed", difficulty: "Intermediate" },
  { id: "m_sh_18", name: "Polo Shirt", category: "Shirts", gender: "Men", keywords: ["golf", "tennis", "collared tee"], fabric: "Cotton Piqué Knit", fit: "Athletic Fit", difficulty: "Beginner" },

  // --- MEN: T-SHIRTS ---
  { id: "m_ts_1", name: "Crew Neck T-Shirt", category: "T-Shirts", gender: "Men", keywords: ["round neck", "basic tee", "casual"], fabric: "180 GSM Combed Cotton", fit: "Classic Regular", difficulty: "Beginner" },
  { id: "m_ts_2", name: "V-Neck T-Shirt", category: "T-Shirts", gender: "Men", keywords: ["v shape", "undershirt", "fitted"], fabric: "Cotton Elastane Jersey", fit: "Slim Fit", difficulty: "Beginner" },
  { id: "m_ts_3", name: "Henley T-Shirt", category: "T-Shirts", gender: "Men", keywords: ["button placket", "waffle knit"], fabric: "Waffle Knit Cotton", fit: "Fitted", difficulty: "Intermediate" },
  { id: "m_ts_4", name: "Polo T-Shirt", category: "T-Shirts", gender: "Men", keywords: ["pique", "smart tee", "collar"], fabric: "Mercerized Piqué", fit: "Smart Slim", difficulty: "Intermediate" },
  { id: "m_ts_5", name: "Oversized T-Shirt", category: "T-Shirts", gender: "Men", keywords: ["streetwear", "baggy", "drop shoulder"], fabric: "240 GSM Heavyweight Jersey", fit: "Drop-Shoulder Boxy", difficulty: "Beginner" },
  { id: "m_ts_6", name: "Slim Fit T-Shirt", category: "T-Shirts", gender: "Men", keywords: ["bodycon", "tight", "athletic"], fabric: "Organic Stretch Cotton", fit: "Muscle Contour", difficulty: "Beginner" },
  { id: "m_ts_7", name: "Muscle Fit T-Shirt", category: "T-Shirts", gender: "Men", keywords: ["gym", "biceps", "stretch"], fabric: "Poly-Spandex Athletic Blend", fit: "Compression Fit", difficulty: "Beginner" },
  { id: "m_ts_8", name: "Graphic T-Shirt", category: "T-Shirts", gender: "Men", keywords: ["art", "band tee", "vintage print"], fabric: "Screen-Printed Vintage Jersey", fit: "Relaxed Streetwear", difficulty: "Beginner" },

  // --- MEN: TROUSERS & PANTS ---
  { id: "m_tr_1", name: "Formal Trousers", category: "Trousers", gender: "Men", keywords: ["pant", "slacks", "suit pants", "office"], fabric: "Super 120s Wool Blend", fit: "Tailored Ankle Fit", difficulty: "Advanced" },
  { id: "m_tr_2", name: "Chinos", category: "Trousers", gender: "Men", keywords: ["pant", "khakis", "smart casual"], fabric: "Stretch Cotton Twill", fit: "Slim Tapered", difficulty: "Intermediate" },
  { id: "m_tr_3", name: "Cargo Pants", category: "Trousers", gender: "Men", keywords: ["pant", "multi pocket", "tactical", "combat"], fabric: "Heavy Ripstop Canvas", fit: "Relaxed Utility", difficulty: "Advanced" },
  { id: "m_tr_4", name: "Pleated Trousers", category: "Trousers", gender: "Men", keywords: ["pant", "vintage", "high rise", "italian"], fabric: "Tropical Wool Flannel", fit: "High-Waist Double Pleat", difficulty: "Advanced" },
  { id: "m_tr_11", name: "Linen Trousers", category: "Trousers", gender: "Men", keywords: ["pant", "resort wear", "summer bottom"], fabric: "Pure Linen Drawstring", fit: "Wide Straight", difficulty: "Intermediate" },

  // --- MEN: BLAZERS & SUITS ---
  { id: "m_bz_1", name: "Single Breasted Blazer", category: "Blazers", gender: "Men", keywords: ["suit jacket", "formal jacket"], fabric: "Italian Wool Crepe", fit: "Structured Slim", difficulty: "Master / Expert" },
  { id: "m_bz_2", name: "Double Breasted Blazer", category: "Blazers", gender: "Men", keywords: ["peak lapel", "power suit"], fabric: "Worsted Wool Tweed", fit: "Classic Power Fit", difficulty: "Master / Expert" },
  { id: "m_st_12", name: "Tuxedo", category: "Suits", gender: "Men", keywords: ["black tie", "satin lapel", "gala outfit"], fabric: "Wool & Satin Face Trim", fit: "Bespoke Evening Fit", difficulty: "Master / Expert" },

  // --- MEN: ETHNIC WEAR ---
  { id: "m_et_1", name: "Kurta", category: "Ethnic Wear", gender: "Men", keywords: ["traditional shirt", "indian wear", "tunic"], fabric: "Chanderi Silk / Pure Cotton", fit: "Straight Regular", difficulty: "Intermediate" },
  { id: "m_et_3", name: "Sherwani", category: "Ethnic Wear", gender: "Men", keywords: ["wedding coat", "royal attire", "regal"], fabric: "Brocade / Zardosi Embroidered Silk", fit: "Royal Tailored", difficulty: "Master / Expert" },

  // --- WOMEN: DRESSES & ETHNIC WEAR ---
  { id: "w_dr_1", name: "A-Line Dress", category: "Dresses", gender: "Women", keywords: ["flared dress", "casual dress"], fabric: "Cotton Poplin / Georgette", fit: "Fitted Waist Flared", difficulty: "Intermediate" },
  { id: "w_dr_8", name: "Evening Gown", category: "Dresses", gender: "Women", keywords: ["ball gown", "prom dress", "red carpet"], fabric: "Silk Velvet & Tulle", fit: "Sculpted Floor Length", difficulty: "Master / Expert" },
  { id: "w_et_1", name: "Saree", category: "Ethnic Wear", gender: "Women", keywords: ["traditional drape", "silk saree", "drape"], fabric: "Kanjeevaram / Banarasi Silk", fit: "Unstitched Drape 6 Yards", difficulty: "Expert" },
  { id: "w_et_5", name: "Lehenga", category: "Ethnic Wear", gender: "Women", keywords: ["bridal choli", "skirt top set", "wedding"], fabric: "Raw Silk with Heavy Embroidery", fit: "Voluminous Flared Skirt", difficulty: "Master / Expert" }
];

// Fallback dictionary for unlisted queries
const OUTFIT_SIMILARITY_MAP = {
  kimono: { category: "Ethnic Wear", substitute: "Kaftan / Robe Coat", items: ["Kaftan", "Trench Coat", "Silk Blazer"] },
  cardigan: { category: "Jackets & Sweaters", substitute: "Knit Jacket / Overshirt", items: ["Overshirt (Shacket)", "Casual Blazer", "Fleece Hoodie"] },
  overalls: { category: "Jumpsuits / Utility", substitute: "Cargo Pants / Utility Jacket", items: ["Cargo Pants", "Utility Jacket", "Work Shirt"] },
  dungarees: { category: "Jumpsuits / Denim", substitute: "Cargo Jeans / Denim Jacket", items: ["Cargo Jeans", "Denim Jacket", "Relaxed Fit Jeans"] },
  onesie: { category: "Tracksuits & Loungewear", substitute: "Track Suit / Loungewear", items: ["Track Suit", "Pullover Hoodie", "Sweatpants"] },
  corset: { category: "Tops & Evening", substitute: "Crop Top / Evening Gown", items: ["Crop Top", "Bodycon Dress", "Satin Shirt"] },
  poncho: { category: "Outerwear & Capes", substitute: "Cape Jacket / Oversized Hoodie", items: ["Cape Jacket", "Oversized Hoodie", "Parka"] },
  robe: { category: "Resort & Outerwear", substitute: "Kaftan / Trench Coat", items: ["Kaftan", "Trench Coat", "Linen Shirt"] },
  sweater: { category: "Hoodies & Sweatshirts", substitute: "Pullover Sweatshirt / Hoodie", items: ["Pullover Hoodie", "Fleece Hoodie", "Long Sleeve T-Shirt"] }
};

// ========================================================
// REUSABLE NAVIGATION BAR
// ========================================================
function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser } = useAuth();

  const [localProfile, setLocalProfile] = useState(null);

  useEffect(() => {
    if (currentUser?.uid) {
      const saved = localStorage.getItem(`userProfile_${currentUser.uid}`);
      if (saved) setLocalProfile(JSON.parse(saved));
    } else {
      setLocalProfile(null);
    }
  }, [currentUser]);

  const handleLogout = async () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) return;

    try {
      await signOut(auth);
      setLocalProfile(null);
      navigate("/");
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  const isActive = (path) => location.pathname === path ? "active" : "";

  const getDisplayName = () => {
    if (localProfile?.firstName || localProfile?.lastName) {
      return `${localProfile.firstName || ""} ${localProfile.lastName || ""}`.trim();
    }
    return currentUser?.displayName || currentUser?.email?.split("@")[0] || "User";
  };

  return (
    <nav className="editorial-nav">
      <div className="brand-logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
        <span className="logo-accent">AI</span> TAILOR
      </div>

      <div className="nav-menu">
        <Link to="/" className={isActive("/")}>Home</Link>
        <Link to="/designs" className={isActive("/designs")}>Designs</Link>
        <Link to="/size-chart" className={isActive("/size-chart")}>Size & Fabric</Link>
        <Link to="/history" className={isActive("/history")}>History</Link>
        <Link to="/settings" className={isActive("/settings")}>Settings</Link>

        {currentUser ? (
          <div className="user-profile-bar" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span className="user-name" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              {localProfile?.avatarUrl ? (
                <img 
                  src={localProfile.avatarUrl} 
                  alt="Profile" 
                  style={{ width: "35px", height: "35px", borderRadius: "50%", objectFit: "cover", border: "0.8px solid #f6f5f4" }} 
                />
              ) : (
                <FaUser size={12} />
              )} 
              {getDisplayName()}
            </span>
            <button className="nav-btn primary-nav-btn" onClick={() => navigate("/designer")}>
              Workspace
            </button>
            <button className="nav-btn logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <button className="nav-btn primary-nav-btn" onClick={() => navigate("/login")}>
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

// ========================================================
// SINGLE OUTFIT DEDICATED DETAIL PAGE COMPONENT
// ========================================================
function OutfitDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find item by ID or create fallback details
  let outfit = COMPREHENSIVE_OUTFIT_DATABASE.find(item => item.id === id);

  if (!outfit) {
    const cleanName = id ? id.replace(/_/g, " ").toUpperCase() : "CUSTOM OUTFIT";
    outfit = {
      id: id || "custom_outfit",
      name: cleanName,
      category: "Bespoke Couture",
      gender: "Unisex",
      fabric: "Silk-Wool Blend / High-Grade Cotton Twill",
      fit: "Tailored Custom Fit",
      difficulty: "Intermediate",
      keywords: ["custom design", "cad pattern", "bespoke"]
    };
  }

  return (
    <div className="editorial-app" style={{ minHeight: "100vh", backgroundColor: "#08080c", paddingBottom: "100px" }}>
      <Navbar />

      <main style={{ maxWidth: "1200px", margin: "40px auto 0 auto", padding: "0 24px" }}>
        {/* BACK NAVIGATION BUTTON */}
        <button 
          onClick={() => navigate(-1)}
          style={{
            backgroundColor: "transparent",
            border: "1px solid rgba(59, 214, 228, 0.4)",
            color: "#3bd6e4",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.9rem",
            fontWeight: 600,
            marginBottom: "30px"
          }}
        >
          <HiArrowLeft size={18} /> Back to Catalog
        </button>

        {/* HERO SECTION FOR OUTFIT */}
        <div style={{
          backgroundColor: "#12131a",
          border: "1px solid rgba(59, 214, 228, 0.3)",
          borderRadius: "20px",
          padding: "40px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
          alignItems: "center",
          boxShadow: "0 20px 50px rgba(0,0,0,0.8)"
        }}>
          <div>
            <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
              <span style={{ backgroundColor: "rgba(59,214,228,0.15)", color: "#3bd6e4", padding: "6px 14px", borderRadius: "20px", fontSize: "12px", fontWeight: 700, letterSpacing: "1px" }}>
                {outfit.gender}'s Fashion
              </span>
              <span style={{ backgroundColor: "rgba(242, 169, 0, 0.15)", color: "#f2a900", padding: "6px 14px", borderRadius: "20px", fontSize: "12px", fontWeight: 700, letterSpacing: "1px" }}>
                {outfit.category}
              </span>
            </div>

            <h1 style={{ fontSize: "3rem", color: "#ffffff", fontWeight: 700, marginBottom: "18px", lineHeight: 1.1 }}>
              {outfit.name}
            </h1>

            <p style={{ color: "#cccccc", fontSize: "1.05rem", lineHeight: "1.7", marginBottom: "30px" }}>
              Comprehensive structural blueprint, seam assembly guidelines, vector pattern CAD files, and material specification sheet for master tailors and AI studio rendering.
            </p>

            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <button 
                onClick={() => navigate(`/designer?prompt=${encodeURIComponent(outfit.name)}`)}
                style={{
                  backgroundColor: "#3bd6e4",
                  color: "#080808",
                  padding: "14px 28px",
                  borderRadius: "10px",
                  fontWeight: 700,
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "0.95rem"
                }}
              >
                <HiSparkles size={20} /> Launch in AI Designer
              </button>

              <button 
                onClick={() => navigate("/garment-canvas")}
                style={{
                  backgroundColor: "transparent",
                  color: "#ffffff",
                  padding: "14px 28px",
                  borderRadius: "10px",
                  fontWeight: 700,
                  border: "1px solid rgba(255,255,255,0.2)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "0.95rem"
                }}
              >
                <HiSquare3Stack3D size={20} color="#3bd6e4" /> View 3D Fitting Simulation
              </button>
            </div>
          </div>

          {/* OUTFIT SPECIFICATIONS CARD */}
          <div style={{
            backgroundColor: "#181a24",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "16px",
            padding: "30px"
          }}>
            <h3 style={{ color: "#3bd6e4", fontSize: "1.1rem", marginBottom: "20px", letterSpacing: "1px" }}>
              TECHNICAL BLUEPRINT SPECIFICATIONS
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "10px" }}>
                <span style={{ color: "#aaa", fontSize: "0.9rem" }}>Recommended Material:</span>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: "0.9rem" }}>{outfit.fabric || "Premium Cotton / Wool Blend"}</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "10px" }}>
                <span style={{ color: "#aaa", fontSize: "0.9rem" }}>Garment Fit Profile:</span>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: "0.9rem" }}>{outfit.fit || "Tailored Custom Fit"}</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "10px" }}>
                <span style={{ color: "#aaa", fontSize: "0.9rem" }}>Stitching Difficulty:</span>
                <span style={{ color: "#f2a900", fontWeight: 600, fontSize: "0.9rem" }}>{outfit.difficulty || "Intermediate"}</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "10px" }}>
                <span style={{ color: "#aaa", fontSize: "0.9rem" }}>Pattern Seam Allowance:</span>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: "0.9rem" }}>1.25 cm Standard Seams</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#aaa", fontSize: "0.9rem" }}>CAD Export Format:</span>
                <span style={{ color: "#3bd6e4", fontWeight: 600, fontSize: "0.9rem" }}>DXF / OBJ / SVG Pattern</span>
              </div>
            </div>
          </div>
        </div>

        {/* DETAILS GRID */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "30px", marginTop: "40px" }}>
          {/* FABRIC & TEXTURE GUIDE */}
          <div style={{ backgroundColor: "#12131a", padding: "30px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
              <HiSwatch size={24} color="#3bd6e4" />
              <h3 style={{ color: "#ffffff", fontSize: "1.2rem", fontWeight: 600 }}>Fabric & Material Selection</h3>
            </div>
            <p style={{ color: "#cccccc", fontSize: "0.9rem", lineHeight: "1.6" }}>
              Optimal drape and durability require high thread count woven weaves. Pair with medium-weight fusible interfacing for lapels, cuffs, and plackets to retain structural tension.
            </p>
          </div>

          {/* MEASUREMENT & SIZING */}
          <div style={{ backgroundColor: "#12131a", padding: "30px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
              <HiScale size={24} color="#3bd6e4" />
              <h3 style={{ color: "#ffffff", fontSize: "1.2rem", fontWeight: 600 }}>Biometric Measurement Points</h3>
            </div>
            <ul style={{ color: "#cccccc", fontSize: "0.9rem", lineHeight: "1.8", paddingLeft: "20px" }}>
              <li>Chest / Bust Circumference at apex</li>
              <li>Shoulder seam to cuff edge sleeve length</li>
              <li>Natural waist to ankle drop distance</li>
              <li>Armhole curvature clearance ratio</li>
            </ul>
          </div>

          {/* TAILORING TIPS */}
          <div style={{ backgroundColor: "#12131a", padding: "30px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
              <HiLightBulb size={24} color="#f2a900" />
              <h3 style={{ color: "#ffffff", fontSize: "1.2rem", fontWeight: 600 }}>Stitching & Construction Tips</h3>
            </div>
            <p style={{ color: "#cccccc", fontSize: "0.9rem", lineHeight: "1.6" }}>
              Pre-shrink all natural fibers prior to cutting. Use double-needle flat-felled seams on high-stress side seams and French seams on transparent sheer textiles.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

// ========================================================
// 1. EDITORIAL HOMEPAGE COMPONENT
// ========================================================
function HomePage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const categoriesSectionRef = useRef(null);
  const featuresSectionRef = useRef(null);

  const [localProfile, setLocalProfile] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeCategoryTitle, setActiveCategoryTitle] = useState("OUTFIT CATEGORIES");
  const [suggestedFallback, setSuggestedFallback] = useState(null);

  useEffect(() => {
    if (currentUser?.uid) {
      const saved = localStorage.getItem(`userProfile_${currentUser.uid}`);
      if (saved) setLocalProfile(JSON.parse(saved));
    } else {
      setLocalProfile(null);
    }
  }, [currentUser]);

  const scrollToCategories = () => {
    if (categoriesSectionRef.current) {
      const yOffset = categoriesSectionRef.current.getBoundingClientRect().top + window.pageYOffset - 40;
      window.scrollTo({ top: yOffset, behavior: "smooth" });
    }
  };

  function handleGetStarted() {
    if (currentUser) {
      navigate("/designer");
    } else {
      navigate("/signup");
    }
  }

  // AUTOCOMPLETE SEARCH ENGINE
  const getSuggestions = () => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase().trim();

    const matches = COMPREHENSIVE_OUTFIT_DATABASE.filter(item => {
      const nameMatch = item.name.toLowerCase().includes(query);
      const catMatch = item.category.toLowerCase().includes(query);
      const genderMatch = item.gender.toLowerCase().includes(query);
      const kwMatch = item.keywords.some(kw => kw.toLowerCase().includes(query));
      return nameMatch || catMatch || genderMatch || kwMatch;
    }).slice(0, 7);

    if (matches.length > 0) {
      return matches.map(m => ({
        label: `${m.gender}'s ${m.name}`,
        category: m.category,
        fullObj: m
      }));
    }

    const matchedKey = Object.keys(OUTFIT_SIMILARITY_MAP).find(k => query.includes(k));
    if (matchedKey) {
      const simData = OUTFIT_SIMILARITY_MAP[matchedKey];
      return simData.items.map(itemName => ({
        label: `${itemName} (Similar to ${matchedKey.toUpperCase()})`,
        category: simData.category,
        fullObj: COMPREHENSIVE_OUTFIT_DATABASE.find(d => d.name.toLowerCase().includes(itemName.toLowerCase())) || { id: itemName.toLowerCase().replace(/ /g, "_"), name: itemName, category: simData.category, gender: "Unisex" }
      }));
    }

    return [
      { label: `Custom ${query} Design`, category: "AI Fashion Studio", fullObj: { id: query.toLowerCase().replace(/ /g, "_"), name: query, category: "Custom", gender: "Unisex" } }
    ];
  };

  // REDIRECT DIRECTLY TO OUTFIT DETAIL PAGE ON SELECT
  const handleSelectSuggestion = (suggestion) => {
    setSearchQuery(suggestion.fullObj.name || suggestion.label);
    setIsDropdownOpen(false);

    // OPEN SINGLE OUTFIT DEDICATED DETAIL PAGE
    navigate(`/outfit/${suggestion.fullObj.id}`);
  };

  // CARDS LIST FOR DISPLAY
  const getActiveCards = () => {
    if (!searchQuery.trim()) {
      return [
        { id: "m_bz_1", title: "Suits & Tuxedos", desc: "Bespoke double-breasted suits, tailored tuxedos & formal blazers", count: "120+ CAD Patterns" },
        { id: "w_dr_8", title: "Haute Couture & Dresses", desc: "Avant-garde gowns, draped corsets & sculptured dress silhouettes", count: "85+ CAD Patterns" },
        { id: "m_et_3", title: "Ethnic & Cultural Wear", desc: "Sherwanis, Sarees, Bandhgalas, Kurtas & regal ethnic silhouettes", count: "110+ CAD Patterns" },
        { id: "m_sh_14", title: "Outerwear & Jackets", desc: "Modular trench coats, structured leather jackets & technical parkas", count: "95+ CAD Patterns" },
        { id: "m_ts_5", title: "Streetwear & Activewear", desc: "Oversized hoodies, distressed denim sets & performance activewear", count: "140+ CAD Patterns" },
        { id: "m_sh_1", title: "Shirts & Blouses", desc: "Linen shirts, Oxford button-downs, silk blouses & tie tops", count: "160+ CAD Patterns" }
      ];
    }

    const query = searchQuery.toLowerCase().trim();

    const matchingItems = COMPREHENSIVE_OUTFIT_DATABASE.filter(item => 
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.gender.toLowerCase().includes(query) ||
      item.keywords.some(kw => kw.toLowerCase().includes(query))
    );

    if (matchingItems.length > 0) {
      return matchingItems.map(item => ({
        id: item.id,
        title: `${item.gender}'s ${item.name}`,
        desc: `Custom tailored ${item.name.toLowerCase()} design blueprint, vector flat patterns, and fabric CAD presets.`,
        count: `${item.category} Pattern`
      }));
    }

    return [
      {
        id: searchQuery.toLowerCase().replace(/ /g, "_"),
        title: searchQuery.toUpperCase(),
        desc: `Tailored structural pattern generation and technical CAD specifications for ${searchQuery}.`,
        count: "AI Pattern"
      }
    ];
  };

  return (
    <div className="editorial-app" style={{ overflowY: "auto" }}>
      <div className="hero-bg-image" style={{ backgroundImage: `url(${heroBg})` }}></div>
      <div className="hero-overlay" style={{ pointerEvents: "none" }}></div>

      <Navbar />

      <main className="editorial-hero" style={{ paddingBottom: "140px", paddingTop: "50px" }}>
        <h1 className="hero-watermark">TAILORWEB</h1>

        <div className="hero-content-grid">
          <div className="hero-text-col">
            <span className="handwritten-badge">Creativity in every frame</span>
            <h1 className="hero-title">
              DESIGN CLOTHES <br />
              WITH <span className="highlight-text">ARTIFICIAL</span> <br />
              INTELLIGENCE
            </h1>
            <p className="hero-description">
              Combining smart AI prompting, precise body measurements, stitching tutorials, and 3D outfit fitting built for high-end fashion creators.
            </p>

            <div className="hero-btn-group">
              <button className="editorial-cta-btn" onClick={() => navigate("/designs")}>DESIGN</button>
              <button className="editorial-cta-btn" onClick={handleGetStarted}>
                {currentUser ? "GO TO WORKSPACE" : "GET STARTED"}
              </button>
            </div>

            <div 
              onClick={scrollToCategories}
              style={{ marginTop: "60px", display: "inline-flex", alignItems: "center", gap: "12px", cursor: "pointer", color: "#3bd6e4", fontSize: "11px", letterSpacing: "2px", fontWeight: 700 }}
            >
              <span>EXPLORE OUTFIT CATEGORIES</span>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "rgba(59, 214, 228, 0.1)", border: "1px solid rgba(59, 214, 228, 0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <HiChevronDown size={18} color="#3bd6e4" />
              </div>
            </div>
          </div>

          <div className="hero-subject-col">
            <div className="subject-frame">
    <img
        src={tailorImg}
        alt="AI Tailor"
        className="subject-img"
    />

    <div className="floating-tag">
        <HiSparkles color="#3bd6e4" />
        <span>2026 AI VISION</span>
    </div>

</div>
          </div>

          <div className="hero-stats-col">
            <div className="stat-block"><h2 className="stat-number">10K+</h2><p className="stat-title">DESIGNS GENERATED</p></div>
            <div className="stat-block"><h2 className="stat-number">10K+</h2><p className="stat-title">CREATORS & STUDENTS</p></div>
            <div className="stat-block"><h2 className="stat-number">500+</h2><p className="stat-title">AI TAILOR COURSES</p></div>
          </div>
        </div>
      </main>

      {/* OUTFIT CATEGORIES ARCHIVE SECTION */}
      <section ref={categoriesSectionRef} style={{ maxWidth: "1240px", margin: "100px auto 140px auto", padding: "0 24px", position: "relative", zIndex: 5 }}>
        <div style={{ marginBottom: "50px", textAlign: "center" }}>
          <span style={{ color: "#3bd6e4", fontSize: "12px", letterSpacing: "3px", fontWeight: 700, textTransform: "uppercase" }}>
            02 / EXPLORE ARCHIVE
          </span>
          <h2 style={{ fontSize: "2.6rem", marginTop: "10px", letterSpacing: "1.5px", fontWeight: 700, color: "#ffffff" }}>
            {activeCategoryTitle}
          </h2>
        </div>

        {/* SEARCH & AUTOCOMPLETE */}
        <div style={{ position: "relative", maxWidth: "800px", margin: "0 auto 70px auto", zIndex: 20 }}>
          <div style={{ display: "flex", alignItems: "center", backgroundColor: "#12131a", border: "1.5px solid #3bd6e4", borderRadius: "14px", padding: "12px 20px", boxShadow: "0 10px 30px rgba(0, 0, 0, 0.8)", gap: "14px" }}>
            <HiMagnifyingGlass size={24} color="#3bd6e4" />
            <input 
              type="text"
              placeholder="Search all outfits (e.g., Kurta, Saree, Hoodie, Blazer, Kimono)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsDropdownOpen(true);
                if (!e.target.value.trim()) {
                  setActiveCategoryTitle("OUTFIT CATEGORIES");
                  setSuggestedFallback(null);
                }
              }}
              onFocus={() => setIsDropdownOpen(true)}
              style={{
                width: "100%",
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#ffffff",
                fontSize: "1.1rem",
                letterSpacing: "0.5px",
                cursor: "text"
              }}
            />
            {searchQuery && (
              <button 
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategoryTitle("OUTFIT CATEGORIES");
                  setIsDropdownOpen(false);
                  setSuggestedFallback(null);
                }}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#aaa",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: 600
                }}
              >
                CLEAR
              </button>
            )}
            <button 
              onClick={() => {
                if (searchQuery.trim()) {
                  const firstMatch = getSuggestions()[0];
                  if (firstMatch) {
                    navigate(`/outfit/${firstMatch.fullObj.id}`);
                  }
                }
              }}
              style={{
                backgroundColor: "#3bd6e4",
                color: "#080808",
                border: "none",
                padding: "12px 28px",
                borderRadius: "10px",
                fontWeight: 700,
                fontSize: "0.9rem",
                letterSpacing: "1px",
                cursor: "pointer",
                whiteSpace: "nowrap"
              }}
            >
              Search
            </button>
          </div>

          {/* DYNAMIC AUTOCOMPLETE DROPDOWN */}
          {isDropdownOpen && getSuggestions().length > 0 && (
            <div 
              style={{
                position: "absolute",
                top: "108%",
                left: 0,
                right: 0,
                backgroundColor: "#161822",
                border: "1px solid rgba(59, 214, 228, 0.5)",
                borderRadius: "14px",
                padding: "12px 0",
                zIndex: 100,
                boxShadow: "0 20px 40px rgba(0,0,0,0.9)",
                backdropFilter: "blur(16px)"
              }}
            >
              {getSuggestions().map((item, index) => (
                <div 
                  key={index}
                  onClick={() => handleSelectSuggestion(item)}
                  style={{
                    padding: "14px 24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    cursor: "pointer",
                    borderBottom: index !== getSuggestions().length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
                    transition: "background-color 0.2s ease"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "rgba(59, 214, 228, 0.18)"}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                >
                  <span style={{ color: "#3bd6e4", fontSize: "14px" }}>🔍</span>
                  <span style={{ color: "#ffffff", fontSize: "1.05rem", fontWeight: 500 }}>
                    {index + 1}. {item.label}
                  </span>
                  <span style={{ marginLeft: "auto", color: "#f2a900", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>
                    {item.category}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SUBCATEGORY CARDS GRID */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "30px" }}>
          {getActiveCards().map((item, idx) => (
            <div 
              key={idx}
              /* OPENS DEDICATED OUTFIT PAGE ON CLICK INSTEAD OF GENERIC DESIGN PAGE */
              onClick={() => navigate(`/outfit/${item.id}`)}
              style={{
                backgroundColor: "#12131a",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                borderRadius: "16px",
                padding: "36px 30px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "190px",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 8px 24px rgba(0,0,0,0.5)"
              }}
              className="category-card-hover"
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <span style={{ fontSize: "11px", color: "#f2a900", letterSpacing: "1.5px", fontWeight: 700, textTransform: "uppercase" }}>
                    {item.count}
                  </span>
                  <HiArrowUpRight color="#3bd6e4" size={20} />
                </div>
                <h3 style={{ fontSize: "1.4rem", color: "#ffffff", marginBottom: "12px", fontWeight: 600 }}>
                  {item.title}
                </h3>
                <p style={{ color: "#cccccc", fontSize: "0.9rem", lineHeight: "1.6" }}>
                  {item.desc}
                </p>
              </div>

              <div style={{ marginTop: "24px", paddingTop: "16px", borderTop: "1px solid rgba(255, 255, 255, 0.1)", display: "flex", alignItems: "center", gap: "8px" }}>
                <HiSparklesIcon size={16} color="#3bd6e4" />
                <span style={{ fontSize: "12px", color: "#3bd6e4", letterSpacing: "1px", fontWeight: 700 }}>
                  VIEW OUTFIT DETAILS & SPECIFICATIONS
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PLATFORM CAPABILITIES */}
      <section 
        ref={featuresSectionRef} 
        style={{ 
          maxWidth: "1240px", 
          margin: "140px auto 160px auto", 
          padding: "0 24px",
          position: "relative",
          zIndex: 5 
        }}
      >
        <div style={{ marginBottom: "50px", borderBottom: "1px solid rgba(255,255,255,0.15)", paddingBottom: "20px" }}>
          <span style={{ color: "#3bd6e4", fontSize: "12px", letterSpacing: "3px", fontWeight: 700 }}>
            03 / PLATFORM CAPABILITIES
          </span>
          <h2 style={{ fontSize: "2.3rem", marginTop: "8px", textTransform: "uppercase", letterSpacing: "1.2px", fontWeight: 700, color: "#ffffff" }}>
            AI STUDIO FEATURES
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "30px" }}>
          <div style={{ backgroundColor: "#12131a", padding: "34px 28px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.12)", boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "12px", backgroundColor: "rgba(59,214,228,0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "22px" }}>
              <HiScissors color="#3bd6e4" size={26} />
            </div>
            <h3 style={{ fontSize: "1.2rem", marginBottom: "12px", fontWeight: 600, color: "#ffffff" }}>AI DESIGN CANVAS</h3>
            <p style={{ color: "#cccccc", fontSize: "0.9rem", lineHeight: "1.6" }}>
              Generative studio canvas converting text prompts into vector flats and CAD technical garments.
            </p>
          </div>

          <div style={{ backgroundColor: "#12131a", padding: "34px 28px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.12)", boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "12px", backgroundColor: "rgba(59,214,228,0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "22px" }}>
              <HiScale color="#3bd6e4" size={26} />
            </div>
            <h3 style={{ fontSize: "1.2rem", marginBottom: "12px", fontWeight: 600, color: "#ffffff" }}>BIOMETRIC MEASUREMENTS</h3>
            <p style={{ color: "#cccccc", fontSize: "0.9rem", lineHeight: "1.6" }}>
              Vector scaling engine predicting precise shoulder, chest, waist, and sleeve drop dimensions.
            </p>
          </div>

          <div style={{ backgroundColor: "#12131a", padding: "34px 28px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.12)", boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "12px", backgroundColor: "rgba(59,214,228,0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "22px" }}>
              <HiCpuChip color="#3bd6e4" size={26} />
            </div>
            <h3 style={{ fontSize: "1.2rem", marginBottom: "12px", fontWeight: 600, color: "#ffffff" }}>3D CLOTH PHYSICS</h3>
            <p style={{ color: "#cccccc", fontSize: "0.9rem", lineHeight: "1.6" }}>
              Dynamic avatar fitting studio featuring tension maps, cloth drape preview, and multi-fabric texture preview.
            </p>
          </div>

          <div style={{ backgroundColor: "#12131a", padding: "34px 28px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.12)", boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "12px", backgroundColor: "rgba(59,214,228,0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "22px" }}>
              <HiAcademicCap color="#3bd6e4" size={26} />
            </div>
            <h3 style={{ fontSize: "1.2rem", marginBottom: "12px", fontWeight: 600, color: "#ffffff" }}>STITCHING TUTORIALS</h3>
            <p style={{ color: "#cccccc", fontSize: "0.9rem", lineHeight: "1.6" }}>
              Automated step-by-step garment assembly guides and tailoring courses for apparel manufacturing.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

// ========================================================
// 2. FABRIC & SIZE CHART PAGE WRAPPER
// ========================================================
function SizeChartPage() {
  return (
    <div className="editorial-app" style={{ minHeight: "100vh", backgroundColor: "var(--app-bg, #080808)", paddingBottom: "60px" }}>
      <Navbar />

      <main style={{ maxWidth: "1100px", margin: "40px auto 0 auto", padding: "0 20px" }}>
        <OutputStudio />
      </main>
    </div>
  );
}

// ========================================================
// 3. 3D GARMENT CANVAS PAGE WRAPPER
// ========================================================
function GarmentCanvasPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#08080c" }}>
      <Navbar />
      <div style={{ padding: "30px 20px" }}>
        <GarmentCanvas />
      </div>
    </div>
  );
}

// ========================================================
// 4. MAIN APP ROUTER COMPONENT
// ========================================================
export default function App() {
  const [theme, setTheme] = useState(() => {
    const savedWorkspace = localStorage.getItem("workspacePref");
    return savedWorkspace ? JSON.parse(savedWorkspace).theme : "Dark";
  });

  useEffect(() => {
    const handleStorage = () => {
      const savedWorkspace = localStorage.getItem("workspacePref");
      if (savedWorkspace) {
        setTheme(JSON.parse(savedWorkspace).theme);
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const isLight = theme === "Light";

  return (
    <AuthProvider>
      <div 
        style={{ 
          position: "relative", 
          minHeight: "100vh", 
          backgroundColor: isLight ? "#f4f5f7" : "#080808",
          color: isLight ? "#111111" : "#ffffff",
          transition: "background-color 0.3s ease, color 0.3s ease"
        }}
      >
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<HomePage />} />
          
          {/* DEDICATED INDIVIDUAL OUTFIT DETAIL ROUTE */}
          <Route path="/outfit/:id" element={<OutfitDetailPage />} />

          <Route path="/designs" element={<DesignSearch />} />
          
          {/* AUTHENTICATION ROUTES */}
          <Route path="/login" element={<AuthStudio />} />
          <Route path="/signup" element={<AuthStudio />} />

          {/* 3D GARMENT CANVAS ROUTE */}
          <Route 
            path="/garment-canvas" 
            element={
              <ProtectedRoute>
                <GarmentCanvasPage />
              </ProtectedRoute>
            } 
          />

          {/* AI OUTPUT STUDIO COMPONENT ROUTE */}
          <Route 
            path="/ai-output" 
            element={
              <ProtectedRoute>
                <div style={{ minHeight: "100vh" }}>
                  <Navbar />
                  <div style={{ padding: "20px" }}>
                    <AIOutputStudio />
                  </div>
                </div>
              </ProtectedRoute>
            } 
          />

          {/* SIZE CHART & MULTI-FABRIC SPECIFICATION PAGE */}
          <Route path="/size-chart" element={<SizeChartPage />} />

          {/* DEDICATED TECH PACK / OUTPUT STUDIO ROUTE */}
          <Route 
            path="/output-studio" 
            element={
              <ProtectedRoute>
                <OutputStudio />
              </ProtectedRoute>
            } 
          />

          {/* PROTECTED AI FASHION STUDIO WORKSPACE */}
          <Route
            path="/designer"
            element={
              <ProtectedRoute>
                <Designer />
              </ProtectedRoute>
            }
          />
          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
        </Routes>

        {/* GLOBAL AI FLOATING ASSISTANT */}
        <AIFloatingAssistant />
      </div>
    </AuthProvider>
  );
}