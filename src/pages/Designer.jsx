import React, { useState, useRef, useEffect } from "react";
import { 
  ArrowLeft, Search, LogOut, Sparkles, RefreshCw, 
  Download, Scissors, Mic, Upload, Ruler, Eye, X, 
  Compass, ChevronRight, CheckCircle2, Shirt, Layers, 
  FileText, Share2, Box, Maximize2, Palette, Cpu, User
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

// --- DYNAMIC CLOTHING DATABASE BY AUDIENCE & CATEGORY ---
const CLOTHING_DATABASE = {
  "Men's Wear": {
    "Tops": [
      "Crew Neck T-Shirt", "V-Neck T-Shirt", "Henley T-Shirt", "Polo Shirt", "Oversized T-Shirt", 
      "Muscle Fit T-Shirt", "Long Sleeve Tee", "Tank Top", "Sleeveless Vest", "Hoodie", 
      "Zip Hoodie", "Sweatshirt", "Bomber Sweatshirt", "Oxford Shirt", "Formal Shirt", 
      "Casual Shirt", "Linen Shirt", "Denim Shirt", "Chambray Shirt", "Cuban Collar Shirt", 
      "Flannel Shirt", "Mandarin Collar Shirt", "Band Collar Shirt", "Overshirt", "Utility Shirt", 
      "Safari Shirt", "Rugby Shirt", "Baseball Jersey", "Compression Shirt", "Thermal Shirt", 
      "Kurta", "Sherwani", "Nehru Jacket", "Waistcoat", "Blazer", "Suit Jacket", 
      "Double Breasted Blazer", "Leather Jacket", "Denim Jacket", "Varsity Jacket"
    ],
    "Bottoms": [
      "Straight Fit Jeans", "Slim Fit Jeans", "Skinny Jeans", "Relaxed Fit Jeans", "Cargo Pants", 
      "Chinos", "Formal Trousers", "Pleated Trousers", "Joggers", "Track Pants", "Sweatpants", 
      "Shorts", "Cargo Shorts", "Bermuda Shorts", "Linen Pants", "Wide Leg Trousers", 
      "Tapered Pants", "Cropped Pants", "Dhoti Pants", "Kurta Pajama Bottom", "Lungi", 
      "Veshti / Dhoti", "Leather Pants", "Corduroy Pants", "Overalls"
    ],
    "Traditional": ["Kurta", "Sherwani", "Nehru Jacket", "Dhoti Pants", "Kurta Pajama Bottom", "Veshti / Dhoti", "Lungi"],
    "Sports": ["Compression Shirt", "Thermal Shirt", "Joggers", "Track Pants", "Sweatpants"],
    "Occasion": ["Suit Jacket", "Double Breasted Blazer", "Formal Trousers", "Pleated Trousers", "Sherwani"]
  },
  "Women's Wear": {
    "Tops": [
      "Round Neck T-Shirt", "Crop Top", "Tank Top", "Camisole", "Tube Top", "Off-Shoulder Top", 
      "One Shoulder Top", "Cold Shoulder Top", "Peplum Top", "Wrap Top", "Tunic", "Blouse", 
      "Shirt", "Bodysuit", "Corset Top", "Hoodie", "Sweatshirt", "Blazer", "Cardigan", 
      "Shrug", "Denim Jacket", "Leather Jacket", "Bomber Jacket", "Trench Coat", "Kurti"
    ],
    "Bottoms": [
      "Wide Leg Trousers", "Skinny Jeans", "Straight Fit Jeans", "Palazzo Set", "Sharara", 
      "Gharara", "Cargo Pants", "Chinos", "Joggers", "Cropped Pants", "Shorts"
    ],
    "Traditional": ["Saree", "Lehenga", "Salwar Suit", "Churidar Suit", "Anarkali", "Kurti", "Palazzo Set", "Sharara", "Gharara"],
    "Sports": ["Tank Top", "Joggers", "Sweatpants", "Bodysuit"],
    "Occasion": [
      "Maxi Dress", "Midi Dress", "Mini Dress", "Bodycon Dress", "A-Line Dress", "Shift Dress", 
      "Wrap Dress", "Shirt Dress", "Slip Dress", "Empire Dress", "Mermaid Dress", "Ball Gown", 
      "Kaftan", "Jumpsuit", "Romper"
    ]
  },
  "Boys (Kids)": {
    "Tops": ["Crew Neck T-Shirt", "Polo Shirt", "Casual Shirt", "Hoodie", "Sweatshirt", "Denim Jacket"],
    "Bottoms": ["Shorts", "Straight Fit Jeans", "Joggers", "Cargo Shorts"],
    "Traditional": ["Kurta", "Veshti / Dhoti", "Nehru Jacket"],
    "Sports": ["Compression Shirt", "Track Pants"],
    "Occasion": ["Suit Jacket", "Formal Trousers"]
  },
  "Girls (Kids)": {
    "Tops": ["Crop Top", "Round Neck T-Shirt", "Cardigan", "Denim Jacket", "Peplum Top", "Hoodie"],
    "Bottoms": ["Shorts", "Wide Leg Trousers", "Joggers"],
    "Traditional": ["Lehenga", "Anarkali", "Kurti"],
    "Sports": ["Track Pants", "Tank Top"],
    "Occasion": ["Ball Gown", "Maxi Dress", "A-Line Dress"]
  }
};

const COLOR_PALETTES = [
  { name: "Onyx Black", hex: "#0D0D0D" },
  { name: "Ivory Cream", hex: "#F5F2EB" },
  { name: "Midnight Navy", hex: "#1A2332" },
  { name: "Atelier Gold", hex: "#D4AF37" },
  { name: "Forest Emerald", hex: "#0F382C" },
  { name: "Crimson Silk", hex: "#800A1D" },
  { name: "Charcoal Slate", hex: "#2C302E" },
  { name: "Camel Cashmere", hex: "#C19A6B" }
];

export default function Designer() {
  const navigate = useNavigate();
  const authContext = useAuth ? useAuth() : {};
  const currentUser = authContext?.currentUser;
  const fileInputRef = useRef(null);

  // --- PROFILE MODAL & USER SETTINGS STATE ---
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [userProfile, setUserProfile] = useState({ name: "", email: "" });

  useEffect(() => {
    const savedProfile = localStorage.getItem("user_settings_profile");
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setUserProfile(parsed);
      } catch (err) {
        console.error("Error reading saved profile:", err);
      }
    }
  }, [currentUser]);

  const activeName = userProfile.name || currentUser?.displayName || currentUser?.email?.split("@")[0] || "CREATOR";
  const activeEmail = userProfile.email || currentUser?.email || "Not Provided";

  // --- GENERATION & DISPLAY STATE ---
  const [isGenerated, setIsGenerated] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  // --- SELECTION STATES ---
  const [targetAudience, setTargetAudience] = useState("Men's Wear");
  const [category, setCategory] = useState("Tops");
  const [selectedGarment, setSelectedGarment] = useState("Crew Neck T-Shirt");
  const [selectedAesthetic, setSelectedAesthetic] = useState("Quiet Luxury");
  const [selectedFabric, setSelectedFabric] = useState("Cotton");
  const [sleeveType, setSleeveType] = useState("Full Sleeve");
  const [selectedColor, setSelectedColor] = useState(COLOR_PALETTES[0]);

  // --- ATTACHED FILE / IMAGE REFERENCE STATE ---
  const [attachedImage, setAttachedImage] = useState(null);

  // --- BIOMETRIC MEASUREMENTS ---
  const [chestBust, setChestBust] = useState(40);
  const [waistline, setWaistline] = useState(32);
  const [sleeveLength, setSleeveLength] = useState(25);
  const [shoulderWidth, setShoulderWidth] = useState(18);
  const [hipSize, setHipSize] = useState(38);
  const [neckSize, setNeckSize] = useState(15.5);

  // Prompt state
  const [promptText, setPromptText] = useState("");

  // --- DATA LISTS ---
  const audienceOptions = [
    { id: "Men's Wear", label: "MEN'S WEAR" },
    { id: "Women's Wear", label: "WOMEN'S WEAR" },
    { id: "Boys (Kids)", label: "BOYS (KIDS)" },
    { id: "Girls (Kids)", label: "GIRLS (KIDS)" }
  ];

  const categoryOptions = [
    { id: "Tops", label: "TOPS" },
    { id: "Bottoms", label: "BOTTOMS" },
    { id: "Traditional", label: "TRADITIONAL" },
    { id: "Sports", label: "SPORTS" },
    { id: "Occasion", label: "OCCASION" }
  ];

  const activeGarments = CLOTHING_DATABASE[targetAudience]?.[category] || [];

  const aestheticOptions = [
    { name: "Quiet Luxury", desc: "Subtle elegance, unbranded, flawless tailoring" },
    { name: "Old Money", desc: "Heritage tailoring, structured linen & wool cuts" },
    { name: "Minimalist", desc: "Architectural lines, monochromatic purity" },
    { name: "Streetwear", desc: "Dropped shoulders, exaggerated boxy proportions" },
    { name: "Korean Fashion", desc: "Fluid drape, layered soft silhouettes" },
    { name: "Techwear", desc: "Ergonomic seams, water-repellent utility geometry" },
    { name: "Avant-Garde", desc: "Asymmetric paneling, experimental structure" },
    { name: "Vintage Tailored", desc: "1950s lapel cuts with modern drape" }
  ];

  const fabricOptions = [
    { name: "Cotton", pricePerMeter: 350, desc: "Long-staple Egyptian cotton weave" },
    { name: "Linen", pricePerMeter: 650, desc: "Pure French flax, lightweight breathability" },
    { name: "Silk", pricePerMeter: 1200, desc: "Mulberry silk satin drape & luster" },
    { name: "Satin", pricePerMeter: 450, desc: "High-density weave with subtle gloss" },
    { name: "Denim", pricePerMeter: 500, desc: "14oz Raw Selvedge structured weight" },
    { name: "Wool", pricePerMeter: 900, desc: "Super 120s Italian suiting wool" },
    { name: "Leather", pricePerMeter: 1800, desc: "Full-grain supple calfskin grain" },
    { name: "Velvet", pricePerMeter: 750, desc: "Deep pile cotton-silk blend velvet" },
    { name: "Rayon", pricePerMeter: 280, desc: "Fluid viscose weave with high fall" }
  ];

  const setItemVal = (setter, val) => {
    setter(val);
    setIsGenerated(false);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setAttachedImage({ file, preview: previewUrl });
    }
  };

  const handleRemoveFile = () => {
    if (attachedImage?.preview) {
      URL.revokeObjectURL(attachedImage.preview);
    }
    setAttachedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleAudienceChange = (audId) => {
    setTargetAudience(audId);
    const newGarments = CLOTHING_DATABASE[audId]?.[category] || [];
    setSelectedGarment(newGarments[0] || "");
    setIsGenerated(false);
  };

  const handleCategoryChange = (catId) => {
    setCategory(catId);
    const newGarments = CLOTHING_DATABASE[targetAudience]?.[catId] || [];
    setSelectedGarment(newGarments[0] || "");
    setIsGenerated(false);
  };

  // --- MATERIAL REQUIREMENT CALCULATION ---
  const calculateFabricRequired = () => {
    let baseMeters = 1.6;

    if (category === "Bottoms") baseMeters = 1.35;
    if (category === "Occasion" || category === "Traditional") baseMeters = 3.5;

    if (category !== "Bottoms") {
      if (sleeveType === "Full Sleeve") {
        baseMeters += 0.55 + (sleeveLength / 100);
      } else if (sleeveType === "Half Sleeve") {
        baseMeters += 0.25;
      } else if (sleeveType === "Sleeveless") {
        baseMeters += 0.0;
      }
    }

    const bodyScaleFactor = chestBust > 42 ? 1.2 : chestBust > 38 ? 1.0 : 0.9;
    baseMeters *= bodyScaleFactor;

    return Math.max(0.75, parseFloat(baseMeters.toFixed(2)));
  };

  const currentFabricData = fabricOptions.find(f => f.name === selectedFabric) || fabricOptions[0];
  const requiredMeters = calculateFabricRequired();
  const estimatedCostINR = Math.round(requiredMeters * currentFabricData.pricePerMeter);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setIsGenerated(true);
      setTimeout(() => {
        document.getElementById("section-preview")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }, 1200);
  };

  // --- NAVIGATE TO OUTPUT STUDIO WITH COMPLETE PAYLOAD ---
  const handleProceedToStudio = () => {
    const designData = {
      gender: targetAudience,
      category,
      garment: selectedGarment,
      color: selectedColor.name,
      colorHex: selectedColor.hex,
      fabric: selectedFabric,
      sleeve: sleeveType,
      style: selectedAesthetic,
      prompt: promptText,
      measurements: {
        chestBust,
        waistline,
        sleeveLength,
        shoulderWidth,
        hipSize,
        neckSize
      },
      cadData: {
        requiredMeters,
        estimatedCostINR
      },
      attachedImage: attachedImage?.preview || null
    };

    navigate("/output-studio", {
      state: { designData }
    });
  };

  const handleLogout = async () => {
    try {
      if (auth) await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("LOGOUT ERROR:", error);
    }
  };

  // Dynamic SVG CAD Silhouette Generator
  const renderCadSilhouette = () => {
    const activeColor = selectedColor?.hex || "#D4AF37";

    if (category === "Bottoms") {
      return (
        <svg width="200" height="240" viewBox="0 0 100 120" fill="none" stroke={activeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 30,20 L 70,20 L 75,25 L 72,110 L 53,110 L 50,45 L 47,110 L 28,110 L 25,25 Z" fill={`${activeColor}15`} />
          <line x1="30" y1="28" x2="70" y2="28" stroke={activeColor} strokeOpacity="0.4" strokeDasharray="1 1" />
          <line x1="50" y1="20" x2="50" y2="45" stroke={activeColor} strokeOpacity="0.6" />
          <line x1="38" y1="20" x2="38" y2="110" stroke={activeColor} strokeOpacity="0.3" strokeDasharray="2 2" />
          <line x1="62" y1="20" x2="62" y2="110" stroke={activeColor} strokeOpacity="0.3" strokeDasharray="2 2" />
        </svg>
      );
    }

    if (category === "Traditional") {
      return (
        <svg width="200" height="240" viewBox="0 0 100 120" fill="none" stroke={activeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 32,15 L 42,12 L 58,12 L 68,15 L 85,35 L 76,42 L 70,35 L 72,115 L 28,115 L 30,35 L 24,42 L 15,35 Z" fill={`${activeColor}15`} />
          <line x1="50" y1="12" x2="50" y2="70" stroke={activeColor} />
          <path d="M 45,12 L 50,22 L 55,12" stroke={activeColor} strokeOpacity="0.6" />
          <line x1="50" y1="70" x2="50" y2="115" strokeDasharray="2 2" stroke={activeColor} strokeOpacity="0.4" />
        </svg>
      );
    }

    if (category === "Occasion") {
      return (
        <svg width="200" height="240" viewBox="0 0 100 120" fill="none" stroke={activeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 28,18 L 40,12 L 60,12 L 72,18 L 88,38 L 76,46 L 70,36 L 74,110 L 26,110 L 30,36 L 24,46 L 12,38 Z" fill={`${activeColor}15`} />
          <path d="M 40,12 L 50,45 L 60,12" stroke={activeColor} strokeWidth="1.2" />
          <path d="M 32,30 L 48,45 L 68,30" stroke={activeColor} strokeOpacity="0.5" />
          <circle cx="50" cy="55" r="1.5" fill={activeColor} />
          <circle cx="50" cy="68" r="1.5" fill={activeColor} />
        </svg>
      );
    }

    if (category === "Sports") {
      return (
        <svg width="200" height="240" viewBox="0 0 100 120" fill="none" stroke={activeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 32,15 L 42,12 L 58,12 L 68,15 L 82,28 L 74,36 L 68,30 L 68,65 L 32,65 L 32,30 L 26,36 L 18,28 Z" fill={`${activeColor}15`} />
          <path d="M 34,72 L 66,72 L 68,105 L 52,105 L 50,85 L 48,105 L 32,105 Z" strokeDasharray="3 1" fill={`${activeColor}10`} />
          <line x1="50" y1="12" x2="50" y2="65" strokeDasharray="2 2" stroke={activeColor} strokeOpacity="0.4" />
        </svg>
      );
    }

    if (sleeveType === "Sleeveless") {
      return (
        <svg width="200" height="240" viewBox="0 0 100 120" fill="none" stroke={activeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 32,18 L 42,14 L 58,14 L 68,18 L 68,105 L 32,105 Z" fill={`${activeColor}15`} />
          <line x1="50" y1="14" x2="50" y2="105" strokeDasharray="2 2" stroke={activeColor} strokeOpacity="0.4" />
          <circle cx="50" cy="14" r="7" strokeDasharray="1 1" stroke={activeColor} strokeOpacity="0.5" />
        </svg>
      );
    }

    if (sleeveType === "Half Sleeve") {
      return (
        <svg width="200" height="240" viewBox="0 0 100 120" fill="none" stroke={activeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 30,20 L 40,15 L 60,15 L 70,20 L 82,32 L 74,40 L 68,33 L 68,105 L 32,105 L 32,33 L 26,40 L 18,32 Z" fill={`${activeColor}15`} />
          <line x1="50" y1="15" x2="50" y2="105" strokeDasharray="2 2" stroke={activeColor} strokeOpacity="0.4" />
          <circle cx="50" cy="15" r="8" strokeDasharray="1 1" stroke={activeColor} strokeOpacity="0.5" />
        </svg>
      );
    }

    return (
      <svg width="200" height="240" viewBox="0 0 100 120" fill="none" stroke={activeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 30,20 L 40,15 L 60,15 L 70,20 L 85,35 L 75,45 L 70,38 L 70,105 L 30,105 L 30,38 L 25,45 L 15,35 Z" fill={`${activeColor}15`} />
        <line x1="50" y1="15" x2="50" y2="105" strokeDasharray="2 2" stroke={activeColor} strokeOpacity="0.4" />
        <circle cx="50" cy="15" r="8" strokeDasharray="1 1" stroke={activeColor} strokeOpacity="0.5" />
      </svg>
    );
  };

  return (
    <div style={{
      backgroundColor: "#08080a",
      backgroundImage: "radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.05) 0%, transparent 60%)",
      color: "#e5e7eb",
      minHeight: "100vh",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      letterSpacing: "0.02em"
    }}>
      
      <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      <style>{`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #08080a; }
        ::-webkit-scrollbar-thumb { background: #26262a; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #D4AF37; }
        input[type=range] {
          height: 4px;
          border-radius: 2px;
          background: #222228;
          outline: none;
        }
        .section-header-title {
          font-family: 'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif !important;
          letter-spacing: 0.12em !important;
          text-transform: uppercase;
        }
      `}</style>

      {/* ================= TOP NAVIGATION BAR ================= */}
      <nav style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        backgroundColor: "rgba(10, 10, 14, 0.88)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(212, 175, 55, 0.15)",
        padding: "18px 48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <button 
            onClick={() => navigate("/")}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#aaa",
              padding: "9px 18px",
              borderRadius: "30px",
              fontSize: "0.75rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: "600",
              letterSpacing: "0.08em"
            }}
          >
            <ArrowLeft size={14} /> EXIT STUDIO
          </button>
          
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <h1 className="section-header-title" style={{
              margin: 0,
              fontSize: "1.35rem",
              fontWeight: "900",
              background: "linear-gradient(135deg, #FFFFFF 0%, #D4AF37 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>
              DESIGN YOUR OUTFIT
            </h1>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <button 
            onClick={() => navigate("/size-chart")}
            style={{
              background: "transparent",
              border: "1px solid rgba(212, 175, 55, 0.3)",
              color: "#D4AF37",
              padding: "9px 18px",
              borderRadius: "30px",
              fontSize: "0.78rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: "600"
            }}
          >
            <Compass size={15} color="#D4AF37" /> FABRIC ADVISORY
          </button>

          <div style={{ height: "20px", width: "1px", backgroundColor: "rgba(255,255,255,0.1)" }}></div>

          <button 
            onClick={() => setShowProfileModal(true)}
            style={{
              background: "rgba(212, 175, 55, 0.1)",
              border: "1px solid rgba(212, 175, 55, 0.3)",
              color: "#F3E5AB",
              padding: "8px 16px",
              borderRadius: "20px",
              fontSize: "0.75rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: "600",
              letterSpacing: "0.05em"
            }}
          >
            <div style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: "#f43f16"
            }} />
            ACCOUNT DETAILS
          </button>
        </div>
      </nav>

      {/* ================= WORKFLOW TIMELINE PROGRESS ================= */}
      <div style={{
        backgroundColor: "#0c0c10",
        borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
        padding: "16px 48px"
      }}>
        <div style={{ maxWidth: "1250px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {[
            { step: "01", label: "GARMENT ARCHITECTURE", active: true },
            { step: "02", label: "BIOMETRIC FIT & TEXTILES", active: chestBust > 0 },
            { step: "03", label: "AI STYLING ENGINE", active: true },
            { step: "04", label: "DIGITAL STUDIO", active: isGenerated }
          ].map((st, i, arr) => (
            <React.Fragment key={st.step}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ 
                  width: "32px", height: "32px", borderRadius: "50%", 
                  backgroundColor: st.active ? "#D4AF37" : "#141418", 
                  color: st.active ? "#000" : "#555", 
                  display: "flex", alignItems: "center", justifyContent: "center", 
                  fontSize: "0.75rem", fontWeight: "800",
                  fontFamily: "'Cinzel', serif"
                }}>
                  {st.active ? <CheckCircle2 size={16} /> : st.step}
                </div>
                <span className="section-header-title" style={{
                  fontSize: "0.78rem",
                  fontWeight: "700",
                  color: st.active ? "#ffffff" : "#555560"
                }}>
                  {st.label}
                </span>
              </div>
              {i < arr.length - 1 && (
                <div style={{ flex: 1, height: "1px", backgroundColor: st.active ? "rgba(212, 175, 55, 0.3)" : "rgba(255, 255, 255, 0.06)", margin: "0 24px" }}></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: "1350px", margin: "0 auto", padding: "56px 36px", display: "flex", flexDirection: "column", gap: "64px" }}>

        {/* ================= SECTION 01: GARMENT ARCHITECTURE ================= */}
        <section style={{
          backgroundColor: "rgba(15, 15, 20, 0.7)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(212, 175, 55, 0.18)",
          borderRadius: "24px",
          padding: "48px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "36px" }}>
            <div style={{ width: "42px", height: "42px", borderRadius: "12px", backgroundColor: "rgba(212, 175, 55, 0.1)", border: "1px solid rgba(212, 175, 55, 0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Shirt size={22} color="#D4AF37" />
            </div>
            <div>
              <h2 className="section-header-title" style={{ margin: 0, fontSize: "1.3rem", fontWeight: "800", color: "#fff" }}>
                SECTION 01 / GARMENT ARCHITECTURE
              </h2>
              <p style={{ margin: "4px 0 0 0", fontSize: "0.82rem", color: "#888899" }}>
                Select target demographic, garment category, and base pattern cut.
              </p>
            </div>
          </div>

          <div style={{ marginBottom: "36px" }}>
            <label style={{ display: "block", fontSize: "0.9rem", color: "#D4AF37", fontWeight: "800", marginBottom: "14px", textTransform: "uppercase" }}>
              01. TARGET DEMOGRAPHIC
            </label>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {audienceOptions.map(aud => {
                const active = targetAudience === aud.id;
                return (
                  <button
                    key={aud.id}
                    onClick={() => handleAudienceChange(aud.id)}
                    style={{
                      padding: "12px 28px",
                      borderRadius: "30px",
                      fontSize: "0.82rem",
                      fontWeight: "700",
                      border: active ? "1px solid #D4AF37" : "1px solid rgba(255,255,255,0.08)",
                      backgroundColor: active ? "rgba(212, 175, 55, 0.15)" : "#101014",
                      color: active ? "#F3E5AB" : "#888899",
                      cursor: "pointer"
                    }}
                  >
                    {aud.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ marginBottom: "40px" }}>
            <label style={{ display: "block", fontSize: "0.9rem", color: "#D4AF37", fontWeight: "800", marginBottom: "14px", textTransform: "uppercase" }}>
              02. APPAREL CATEGORY
            </label>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {categoryOptions.map(cat => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    style={{
                      padding: "10px 22px",
                      borderRadius: "8px",
                      fontSize: "0.8rem",
                      fontWeight: "700",
                      border: active ? "1px solid #D4AF37" : "1px solid rgba(255, 255, 255, 0.05)",
                      backgroundColor: active ? "rgba(212, 175, 55, 0.08)" : "#101014",
                      color: active ? "#D4AF37" : "#666677",
                      cursor: "pointer"
                    }}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.7rem", color: "#D4AF37", fontWeight: "800", marginBottom: "18px", textTransform: "uppercase" }}>
              03. BASE GARMENT SELECTION ({activeGarments.length} BESPOKE ARCHITECTURES)
            </label>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "18px", maxHeight: "380px", overflowY: "auto", paddingRight: "8px" }}>
              {activeGarments.map(garm => {
                const isSelected = selectedGarment === garm;
                return (
                  <div
                    key={garm}
                    onClick={() => { setSelectedGarment(garm); setIsGenerated(false); }}
                    style={{
                      height: "125px",
                      backgroundColor: isSelected ? "rgba(212, 175, 55, 0.08)" : "#0c0c10",
                      border: isSelected ? "1px solid #D4AF37" : "1px solid rgba(255, 255, 255, 0.06)",
                      borderRadius: "16px",
                      padding: "18px",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <Shirt size={20} color={isSelected ? "#D4AF37" : "#555566"} />
                      {isSelected && <CheckCircle2 size={16} color="#D4AF37" />}
                    </div>

                    <div>
                      <div style={{ fontSize: "0.85rem", fontWeight: "700", color: isSelected ? "#F3E5AB" : "#e5e7eb", textTransform: "uppercase" }}>
                        {garm}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= SECTION 02: BIOMETRIC FIT & TEXTILES ================= */}
        <section style={{
          backgroundColor: "rgba(15, 15, 20, 0.7)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(212, 175, 55, 0.18)",
          borderRadius: "24px",
          padding: "48px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "36px" }}>
            <div style={{ width: "42px", height: "42px", borderRadius: "12px", backgroundColor: "rgba(212, 175, 55, 0.1)", border: "1px solid rgba(212, 175, 55, 0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Ruler size={22} color="#D4AF37" />
            </div>
            <div>
              <h2 className="section-header-title" style={{ margin: 0, fontSize: "1.3rem", fontWeight: "800", color: "#fff" }}>
                SECTION 02 / BIOMETRIC FIT & TEXTILES
              </h2>
              <p style={{ margin: "4px 0 0 0", fontSize: "0.82rem", color: "#888899" }}>
                Calibrate custom anatomic dimensions, sleeve structure, luxury fabric, and palette options.
              </p>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }}>
            
            {/* Biometric Sliders */}
            <div>
              <label style={{ display: "block", fontSize: "0.7rem", color: "#D4AF37", fontWeight: "800", marginBottom: "20px", textTransform: "uppercase" }}>
                ANATOMIC MEASUREMENTS (INCHES)
              </label>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {[
                  { label: "Chest / Bust", val: chestBust, set: setChestBust, min: 28, max: 56 },
                  { label: "Waistline", val: waistline, set: setWaistline, min: 24, max: 50 },
                  { label: "Shoulder Width", val: shoulderWidth, set: setShoulderWidth, min: 14, max: 24 },
                  { label: "Hip Size", val: hipSize, set: setHipSize, min: 28, max: 56 },
                  { label: "Sleeve Length", val: sleeveLength, set: setSleeveLength, min: 18, max: 36 },
                  { label: "Neck Size", val: neckSize, set: setNeckSize, min: 12, max: 22, step: 0.5 }
                ].map((item) => (
                  <div key={item.label} style={{ backgroundColor: "#0c0c10", padding: "14px 18px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "0.8rem" }}>
                      <span style={{ color: "#aaa", fontWeight: "600" }}>{item.label}</span>
                      <strong style={{ color: "#D4AF37", fontFamily: "'Cinzel', serif" }}>{item.val}"</strong>
                    </div>
                    <input 
                      type="range" 
                      min={item.min} 
                      max={item.max} 
                      step={item.step || 1} 
                      value={item.val} 
                      onChange={(e) => setItemVal(item.set, parseFloat(e.target.value))}
                      style={{ width: "100%", accentColor: "#D4AF37", cursor: "pointer" }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Fabric Selection */}
            <div>
              <label style={{ display: "block", fontSize: "0.7rem", color: "#D4AF37", fontWeight: "800", marginBottom: "20px", textTransform: "uppercase" }}>
                TEXTILE & FABRIC MILL SELECTION
              </label>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "28px" }}>
                {fabricOptions.map(fab => {
                  const isSelected = selectedFabric === fab.name;
                  return (
                    <div
                      key={fab.name}
                      onClick={() => setSelectedFabric(fab.name)}
                      style={{
                        backgroundColor: isSelected ? "rgba(212, 175, 55, 0.08)" : "#0c0c10",
                        border: isSelected ? "1px solid #D4AF37" : "1px solid rgba(255, 255, 255, 0.06)",
                        borderRadius: "14px",
                        padding: "16px",
                        cursor: "pointer"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                        <span style={{ fontSize: "0.85rem", fontWeight: "700", color: isSelected ? "#F3E5AB" : "#e5e7eb" }}>
                          {fab.name}
                        </span>
                        <span style={{ fontSize: "0.7rem", color: "#D4AF37", fontFamily: "'Cinzel', serif" }}>
                          ₹{fab.pricePerMeter}/m
                        </span>
                      </div>
                      <p style={{ margin: 0, fontSize: "0.72rem", color: "#666677", lineHeight: "1.3" }}>
                        {fab.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Sleeve Type Selection */}
              {category !== "Bottoms" && (
                <div style={{ marginBottom: "28px" }}>
                  <label style={{ display: "block", fontSize: "0.7rem", color: "#D4AF37", fontWeight: "800", marginBottom: "12px", textTransform: "uppercase" }}>
                    SLEEVE SPECIFICATION
                  </label>
                  <div style={{ display: "flex", gap: "10px" }}>
                    {["Full Sleeve", "Half Sleeve", "Sleeveless"].map(type => {
                      const active = sleeveType === type;
                      return (
                        <button
                          key={type}
                          onClick={() => setSleeveType(type)}
                          style={{
                            flex: 1,
                            padding: "10px",
                            borderRadius: "10px",
                            fontSize: "0.75rem",
                            fontWeight: "700",
                            border: active ? "1px solid #D4AF37" : "1px solid rgba(255,255,255,0.06)",
                            backgroundColor: active ? "rgba(212, 175, 55, 0.12)" : "#0c0c10",
                            color: active ? "#F3E5AB" : "#888",
                            cursor: "pointer"
                          }}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Palette Picker */}
              <div>
                <label style={{ display: "block", fontSize: "0.7rem", color: "#D4AF37", fontWeight: "800", marginBottom: "12px", textTransform: "uppercase" }}>
                  ATELIER COLOR PALETTE
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
                  {COLOR_PALETTES.map(c => {
                    const isSelected = selectedColor.name === c.name;
                    return (
                      <div
                        key={c.name}
                        onClick={() => setSelectedColor(c)}
                        style={{
                          backgroundColor: "#0c0c10",
                          border: isSelected ? "1px solid #D4AF37" : "1px solid rgba(255,255,255,0.06)",
                          borderRadius: "10px",
                          padding: "8px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px"
                        }}
                      >
                        <div style={{ width: "16px", height: "16px", borderRadius: "50%", backgroundColor: c.hex, border: "1px solid rgba(255,255,255,0.2)" }} />
                        <span style={{ fontSize: "0.68rem", fontWeight: "600", color: isSelected ? "#F3E5AB" : "#aaa", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {c.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Material Estimate Banner */}
              <div style={{
                marginTop: "24px",
                backgroundColor: "rgba(212, 175, 55, 0.05)",
                border: "1px dashed rgba(212, 175, 55, 0.25)",
                borderRadius: "14px",
                padding: "16px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}>
                <div>
                  <div style={{ fontSize: "0.7rem", color: "#888899", textTransform: "uppercase", fontWeight: "700" }}>Est. Textile Yardage</div>
                  <div style={{ fontSize: "1rem", fontWeight: "800", color: "#fff", fontFamily: "'Cinzel', serif" }}>{requiredMeters} Meters</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "0.7rem", color: "#888899", textTransform: "uppercase", fontWeight: "700" }}>Fabric Cost</div>
                  <div style={{ fontSize: "1rem", fontWeight: "800", color: "#D4AF37", fontFamily: "'Cinzel', serif" }}>₹{estimatedCostINR.toLocaleString()}</div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ================= SECTION 03: AI STYLING ENGINE ================= */}
        <section style={{
          backgroundColor: "rgba(15, 15, 20, 0.7)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(212, 175, 55, 0.18)",
          borderRadius: "24px",
          padding: "48px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "36px" }}>
            <div style={{ width: "42px", height: "42px", borderRadius: "12px", backgroundColor: "rgba(212, 175, 55, 0.1)", border: "1px solid rgba(212, 175, 55, 0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Cpu size={22} color="#D4AF37" />
            </div>
            <div>
              <h2 className="section-header-title" style={{ margin: 0, fontSize: "1.3rem", fontWeight: "800", color: "#fff" }}>
                SECTION 03 / AI STYLING ENGINE
              </h2>
              <p style={{ margin: "4px 0 0 0", fontSize: "0.82rem", color: "#888899" }}>
                Select design archetype aesthetic, upload reference visuals, and detail creative instructions.
              </p>
            </div>
          </div>

          <div style={{ marginBottom: "36px" }}>
            <label style={{ display: "block", fontSize: "0.7rem", color: "#D4AF37", fontWeight: "800", marginBottom: "16px", textTransform: "uppercase" }}>
              DESIGN ARCHETYPE & FIT SILHOUETTE
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "14px" }}>
              {aestheticOptions.map(aes => {
                const isSelected = selectedAesthetic === aes.name;
                return (
                  <div
                    key={aes.name}
                    onClick={() => setSelectedAesthetic(aes.name)}
                    style={{
                      backgroundColor: isSelected ? "rgba(212, 175, 55, 0.08)" : "#0c0c10",
                      border: isSelected ? "1px solid #D4AF37" : "1px solid rgba(255, 255, 255, 0.06)",
                      borderRadius: "12px",
                      padding: "16px",
                      cursor: "pointer"
                    }}
                  >
                    <div style={{ fontSize: "0.85rem", fontWeight: "700", color: isSelected ? "#F3E5AB" : "#e5e7eb", marginBottom: "4px" }}>
                      {aes.name}
                    </div>
                    <div style={{ fontSize: "0.72rem", color: "#666677", lineHeight: "1.3" }}>
                      {aes.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "24px" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.7rem", color: "#D4AF37", fontWeight: "800", marginBottom: "10px", textTransform: "uppercase" }}>
                BESPOKE PROMPT INSTRUCTIONS
              </label>
              <textarea
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                placeholder="Describe collar lapel details, seam piping, embroidery patterns, hardware buttons, or custom fit requests..."
                rows={4}
                style={{
                  width: "100%",
                  backgroundColor: "#0c0c10",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "14px",
                  padding: "16px",
                  color: "#fff",
                  fontSize: "0.82rem",
                  outline: "none",
                  resize: "vertical",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.7rem", color: "#D4AF37", fontWeight: "800", marginBottom: "10px", textTransform: "uppercase" }}>
                REFERENCE SILHOUETTE / MOODBOARD
              </label>
              
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileSelect} 
                accept="image/*" 
                style={{ display: "none" }} 
              />

              {!attachedImage ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    height: "106px",
                    backgroundColor: "#0c0c10",
                    border: "1px dashed rgba(212, 175, 55, 0.3)",
                    borderRadius: "14px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    gap: "8px"
                  }}
                >
                  <Upload size={20} color="#D4AF37" />
                  <span style={{ fontSize: "0.72rem", color: "#888899", fontWeight: "600" }}>Upload Design Reference</span>
                </div>
              ) : (
                <div style={{
                  height: "106px",
                  backgroundColor: "#0c0c10",
                  border: "1px solid #D4AF37",
                  borderRadius: "14px",
                  padding: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  position: "relative"
                }}>
                  <img src={attachedImage.preview} alt="Reference" style={{ height: "100%", borderRadius: "8px", objectFit: "cover" }} />
                  <span style={{ fontSize: "0.7rem", color: "#aaa", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "120px" }}>
                    {attachedImage.file?.name}
                  </span>
                  <button 
                    onClick={handleRemoveFile}
                    style={{ background: "rgba(239, 68, 68, 0.2)", border: "none", color: "#f87171", borderRadius: "50%", padding: "6px", cursor: "pointer" }}
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div style={{ marginTop: "36px", textAlign: "center" }}>
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              style={{
                background: "linear-gradient(135deg, #D4AF37 0%, #AA7C11 100%)",
                border: "none",
                color: "#000",
                padding: "16px 48px",
                borderRadius: "30px",
                fontSize: "0.9rem",
                fontWeight: "800",
                letterSpacing: "0.1em",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                boxShadow: "0 8px 24px rgba(212, 175, 55, 0.25)"
              }}
            >
              {isGenerating ? (
                <>
                  <RefreshCw size={18} style={{ animation: "spin 1s linear infinite" }} /> COMPILING ATELIER SPECS...
                </>
              ) : (
                <>
                  <Sparkles size={18} /> GENERATE CAD DRAFT & STUDIO RENDERING
                </>
              )}
            </button>
          </div>
        </section>

        {/* ================= SECTION 04: DIGITAL STUDIO & PREVIEW ================= */}
        {isGenerated && (
          <section 
            id="section-preview"
            style={{
              backgroundColor: "rgba(15, 15, 20, 0.8)",
              backdropFilter: "blur(16px)",
              border: "1px solid #D4AF37",
              borderRadius: "24px",
              padding: "48px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "36px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "12px", backgroundColor: "rgba(212, 175, 55, 0.15)", border: "1px solid #D4AF37", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Eye size={22} color="#D4AF37" />
                </div>
                <div>
                  <h2 className="section-header-title" style={{ margin: 0, fontSize: "1.3rem", fontWeight: "800", color: "#fff" }}>
                    SECTION 04 / Bespoke Blueprint & CAD
                  </h2>
                  <p style={{ margin: "4px 0 0 0", fontSize: "0.82rem", color: "#888899" }}>
                    Verified geometric schematic and material specifications ready for workshop output.
                  </p>
                </div>
              </div>

              <button
                onClick={handleProceedToStudio}
                style={{
                  background: "linear-gradient(135deg, #FFFFFF 0%, #D4AF37 100%)",
                  border: "none",
                  color: "#000",
                  padding: "14px 32px",
                  borderRadius: "30px",
                  fontSize: "0.85rem",
                  fontWeight: "800",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px"
                }}
              >
                PROCEED TO OUTPUT STUDIO <ChevronRight size={16} />
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "36px" }}>
              
              {/* CAD Render Panel */}
              <div style={{
                backgroundColor: "#41413e",
                border: "1px solid rgba(0, 0, 0, 0.3)",
                borderRadius: "18px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative"
              }}>
                <div style={{ position: "absolute", top: "16px", left: "16px", fontSize: "0.65rem", color: selectedColor?.hex || "#e6e4de", fontWeight: "800", letterSpacing: "0.1em" }}>
                  CAD ORTHOGRAPHIC v2.6
                </div>
                
                {renderCadSilhouette()}

                <div style={{ marginTop: "20px", textAlign: "center" }}>
                  <div style={{ fontSize: "0.9rem", fontWeight: "800", color: "#fff", textTransform: "uppercase" }}>
                    {selectedGarment}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: selectedColor?.hex || "#D4AF37", marginTop: "2px" }}>
                    {selectedAesthetic} • {selectedFabric}
                  </div>
                </div>
              </div>

              {/* Technical Spec Summary */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div style={{ backgroundColor: "#0c0c10", padding: "16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ fontSize: "0.68rem", color: "#888899", textTransform: "uppercase", fontWeight: "700" }}>Audience / Category</div>
                    <div style={{ fontSize: "0.88rem", color: "#fff", fontWeight: "700", marginTop: "4px" }}>{targetAudience} ({category})</div>
                  </div>

                  <div style={{ backgroundColor: "#0c0c10", padding: "16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ fontSize: "0.68rem", color: "#888899", textTransform: "uppercase", fontWeight: "700" }}>Selected Color</div>
                    <div style={{ fontSize: "0.88rem", color: "#fff", fontWeight: "700", marginTop: "4px", display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: selectedColor.hex, display: "inline-block" }}></span>
                      {selectedColor.name}
                    </div>
                  </div>

                  <div style={{ backgroundColor: "#0c0c10", padding: "16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ fontSize: "0.68rem", color: "#888899", textTransform: "uppercase", fontWeight: "700" }}>Chest / Waist / Sleeve</div>
                    <div style={{ fontSize: "0.88rem", color: "#fff", fontWeight: "700", marginTop: "4px" }}>{chestBust}" / {waistline}" / {sleeveLength}"</div>
                  </div>

                  <div style={{ backgroundColor: "#0c0c10", padding: "16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ fontSize: "0.68rem", color: "#888899", textTransform: "uppercase", fontWeight: "700" }}>Textile Spec</div>
                    <div style={{ fontSize: "0.88rem", color: "#fff", fontWeight: "700", marginTop: "4px" }}>{requiredMeters}m {selectedFabric}</div>
                  </div>
                </div>

                <div style={{ backgroundColor: "#0c0c10", padding: "18px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)", marginTop: "16px" }}>
                  <div style={{ fontSize: "0.68rem", color: "#888899", textTransform: "uppercase", fontWeight: "700", marginBottom: "6px" }}>Compiled Prompt Spec</div>
                  <p style={{ margin: 0, fontSize: "0.78rem", color: "#ccc", lineHeight: "1.4" }}>
                    {promptText || `${selectedAesthetic} ${selectedGarment} constructed using premium ${selectedFabric} in ${selectedColor.name}. Calibrated to custom biometric proportions.`}
                  </p>
                </div>
              </div>

            </div>
          </section>
        )}

      </div>

      {/* ================= ACCOUNT DETAILS MODAL ================= */}
      {showProfileModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          backdropFilter: "blur(8px)",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px"
        }}>
          <div style={{
            backgroundColor: "#0d0d12",
            border: "1px solid #D4AF37",
            borderRadius: "20px",
            width: "100%",
            maxWidth: "420px",
            padding: "32px",
            position: "relative",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.9)"
          }}>
            <button
              onClick={() => setShowProfileModal(false)}
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                background: "transparent",
                border: "none",
                color: "#888",
                cursor: "pointer",
                padding: "4px"
              }}
            >
              <X size={18} />
            </button>

            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <div style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                backgroundColor: "rgba(212, 175, 55, 0.15)",
                border: "1px solid #D4AF37",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px auto"
              }}>
                <User size={28} color="#D4AF37" />
              </div>
              <h3 style={{ margin: 0, fontSize: "1.2rem", fontWeight: "800", color: "#fff", letterSpacing: "0.05em" }}>
                USER
              </h3>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "28px" }}>
              <div style={{ backgroundColor: "#14141c", padding: "14px 18px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ fontSize: "0.68rem", color: "#888899", textTransform: "uppercase", fontWeight: "700" }}>Account Holder / Name</div>
                <div style={{ fontSize: "0.95rem", color: "#f6f6f0", fontWeight: "700", marginTop: "2px" }}>
                  {activeName}
                </div>
              </div>

              <div style={{ backgroundColor: "#14141c", padding: "14px 18px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ fontSize: "0.68rem", color: "#888899", textTransform: "uppercase", fontWeight: "700" }}>Registered Email Address</div>
                <div style={{ fontSize: "0.9rem", color: "#ffffff", fontWeight: "600", marginTop: "2px", wordBreak: "break-all" }}>
                  {activeEmail}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={handleLogout}
                style={{
                  flex: 1,
                  background: "rgba(239, 68, 68, 0.12)",
                  border: "1px solid rgba(239, 68, 68, 0.4)",
                  color: "#f87171",
                  padding: "12px",
                  borderRadius: "24px",
                  fontSize: "0.8rem",
                  fontWeight: "700",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px"
                }}
              >
                <LogOut size={16} /> SIGN OUT
              </button>

              <button
                onClick={() => setShowProfileModal(false)}
                style={{
                  flex: 1,
                  background: "linear-gradient(135deg, #D4AF37 0%, #AA7C11 100%)",
                  border: "none",
                  color: "#000",
                  padding: "12px",
                  borderRadius: "24px",
                  fontSize: "0.8rem",
                  fontWeight: "800",
                  cursor: "pointer"
                }}
              >
                CLOSE
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}