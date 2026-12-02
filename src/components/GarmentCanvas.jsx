import React, { useState, useRef } from "react";
import { 
  ArrowLeft, Search, LogOut, Sparkles, RefreshCw, 
  Download, Scissors, Mic, Upload, Ruler, Eye, X, 
  Compass, ChevronRight, CheckCircle2, Shirt, Layers, 
  FileText, Share2, Box, Maximize2, Palette, Cpu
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

  // --- GENERATION & DISPLAY STATE ---
  const [isGenerated, setIsGenerated] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSizeChart, setShowSizeChart] = useState(false);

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
      document.getElementById("section-preview")?.scrollIntoView({ behavior: "smooth" });
    }, 1200);
  };

  const handleProceedToStudio = () => {
    navigate("/output-studio", {
      state: {
        designData: {
          gender: targetAudience,
          garment: selectedGarment,
          fit: selectedAesthetic,
          fabric: selectedFabric,
          sleeve: sleeveType,
          color: selectedColor.name,
          colorHex: selectedColor.hex,
          style: selectedAesthetic,
          chestBust,
          waistline,
          shoulderWidth,
          hipSize,
          sleeveLength,
          neckSize,
          prompt: promptText || `${selectedAesthetic} ${selectedGarment} crafted in high quality ${selectedFabric}`,
          requiredMeters,
          estimatedCostINR,
          pricePerMeter: currentFabricData.pricePerMeter,
          styleNumber: "TH-2026-" + Math.floor(100 + Math.random() * 900)
        }
      }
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

  const displayName = currentUser?.displayName
    ? currentUser.displayName.split(" ")[0]
    : currentUser?.email?.split("@")[0] || "CREATOR";

  // --- ENHANCED DYNAMIC VECTOR SILHOUETTE GENERATOR ENGINE ---
  const renderCadSilhouette = () => {
    const strokeColor = "#D4AF37";
    const subStroke = "rgba(212,175,55,0.4)";
    const fillShade = selectedColor.hex !== "#0D0D0D" ? selectedColor.hex : "rgba(212,175,55,0.08)";
    const g = selectedGarment.toLowerCase();

    // -------------------------------------------------------------
    // 1. BOTTOMS ARCHITECTURE ENGINE
    // -------------------------------------------------------------
    if (category === "Bottoms" || g.includes("jeans") || g.includes("pants") || g.includes("trousers") || g.includes("shorts") || g.includes("lungi") || g.includes("veshti") || g.includes("dhoti") || g.includes("overalls")) {
      
      // A. SHORTS / BERMUDA / CARGO SHORTS
      if (g.includes("shorts") || g.includes("bermuda")) {
        const isCargo = g.includes("cargo");
        return (
          <svg width="220" height="260" viewBox="0 0 100 120" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 28,20 L 72,20 L 76,24 L 72,70 L 53,70 L 50,42 L 47,70 L 28,70 L 24,24 Z" fill={fillShade} />
            <line x1="28" y1="28" x2="72" y2="28" stroke={subStroke} strokeDasharray="1 1" />
            <line x1="50" y1="20" x2="50" y2="42" stroke={strokeColor} />
            {isCargo && (
              <>
                <rect x="25" y="45" width="10" height="14" rx="2" stroke={strokeColor} strokeWidth="1" />
                <rect x="65" y="45" width="10" height="14" rx="2" stroke={strokeColor} strokeWidth="1" />
              </>
            )}
          </svg>
        );
      }

      // B. WIDE LEG / PALAZZO / SHARARA
      if (g.includes("wide leg") || g.includes("palazzo") || g.includes("sharara")|| g.includes("baggy")) {
        return (
          <svg width="220" height="260" viewBox="0 0 100 120" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 32,20 L 68,20 L 70,24 L 88,110 L 52,110 L 50,45 L 48,110 L 12,110 L 30,24 Z" fill={fillShade} />
            <line x1="32" y1="28" x2="68" y2="28" stroke={subStroke} strokeDasharray="1 1" />
            <line x1="50" y1="20" x2="50" y2="45" stroke={strokeColor} />
          </svg>
        );
      }

      // C. BAGGY / RELAXED FIT / SWEATPANTS / OVERALLS
      if (g.includes("baggy") || g.includes("relaxed") || g.includes("sweatpants") || g.includes("overalls")) {
        return (
          <svg width="220" height="260" viewBox="0 0 100 120" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {g.includes("overalls") && (
              <>
                <path d="M 36,10 L 40,30 L 60,30 L 64,10" stroke={strokeColor} />
                <rect x="36" y="30" width="28" height="20" fill={fillShade} stroke={strokeColor} />
              </>
            )}
            <path d="M 28,20 L 72,20 L 78,25 L 78,110 L 53,110 L 50,45 L 47,110 L 22,110 L 22,25 Z" fill={fillShade} />
            <line x1="28" y1="28" x2="72" y2="28" stroke={subStroke} strokeDasharray="1 1" />
            <line x1="50" y1="20" x2="50" y2="45" stroke={strokeColor} />
          </svg>
        );
      }

      // D. SKINNY JEANS / LEGGINGS
      if (g.includes("skinny") || g.includes("churidar")) {
        return (
          <svg width="220" height="260" viewBox="0 0 100 120" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 32,20 L 68,20 L 70,24 L 62,112 L 52,112 L 50,45 L 48,112 L 38,112 L 30,24 Z" fill={fillShade} />
            <line x1="32" y1="27" x2="68" y2="27" stroke={subStroke} strokeDasharray="1 1" />
            <line x1="50" y1="20" x2="50" y2="45" stroke={strokeColor} />
          </svg>
        );
      }

      // E. CARGO PANTS
      if (g.includes("cargo")) {
        return (
          <svg width="220" height="260" viewBox="0 0 100 120" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 30,20 L 70,20 L 75,25 L 74,110 L 53,110 L 50,45 L 47,110 L 26,110 L 25,25 Z" fill={fillShade} />
            <line x1="30" y1="28" x2="70" y2="28" stroke={subStroke} strokeDasharray="1 1" />
            <line x1="50" y1="20" x2="50" y2="45" stroke={strokeColor} />
            <rect x="21" y="60" width="10" height="16" rx="2" stroke={strokeColor} strokeWidth="1.2" />
            <rect x="69" y="60" width="10" height="16" rx="2" stroke={strokeColor} strokeWidth="1.2" />
          </svg>
        );
      }

      // F. TRADITIONAL BOTTOMS: LUNGI / VESHTI / DHOTI
      if (g.includes("lungi") || g.includes("veshti") || g.includes("dhoti")) {
        return (
          <svg width="220" height="260" viewBox="0 0 100 120" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 28,20 L 72,20 L 76,115 L 24,115 Z" fill={fillShade} />
            <line x1="28" y1="25" x2="72" y2="25" stroke={subStroke} />
            <path d="M 40,25 Q 50,70 60,115" stroke={subStroke} strokeDasharray="2 2" />
          </svg>
        );
      }

      // G. DEFAULT: STRAIGHT FIT / SLIM FIT / REGULAR / CHINOS / FORMAL TROUSERS
      return (
        <svg width="220" height="260" viewBox="0 0 100 120" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 30,20 L 70,20 L 74,25 L 70,110 L 53,110 L 50,45 L 47,110 L 30,110 L 26,25 Z" fill={fillShade} />
          <line x1="30" y1="28" x2="70" y2="28" stroke={subStroke} strokeDasharray="1 1" />
          <line x1="50" y1="20" x2="50" y2="45" stroke={strokeColor} />
          <line x1="39" y1="28" x2="39" y2="110" stroke={subStroke} strokeDasharray="2 2" />
          <line x1="61" y1="28" x2="61" y2="110" stroke={subStroke} strokeDasharray="2 2" />
        </svg>
      );
    }

    // -------------------------------------------------------------
    // 2. ETHNIC & DRESS SILHOUETTES ENGINE
    // -------------------------------------------------------------
    if (g.includes("saree") || g.includes("lehenga") || g.includes("gown") || g.includes("anarkali") || g.includes("dress") || g.includes("kaftan")) {
      return (
        <svg width="220" height="260" viewBox="0 0 100 120" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 36,15 L 42,12 L 58,12 L 64,15 L 68,32 L 85,115 L 15,115 L 32,32 Z" fill={fillShade} />
          <path d="M 42,12 L 50,25 L 58,12" stroke={strokeColor} />
          <line x1="32" y1="32" x2="68" y2="32" stroke={strokeColor} />
        </svg>
      );
    }

    // -------------------------------------------------------------
    // 3. TOPS ARCHITECTURE ENGINE (FULL SLEEVE, HALF SLEEVE, SLEEVELESS)
    // -------------------------------------------------------------
    const isSleeveless = sleeveType === "Sleeveless" || g.includes("tank") || g.includes("vest") || g.includes("camisole") || g.includes("tube") || g.includes("corset") || g.includes("crop top");
    const isHalfSleeve = sleeveType === "Half Sleeve" || g.includes("polo") || g.includes("crew neck") || g.includes("v-neck") || g.includes("t-shirt") || g.includes("short sleeve");

    // Collars & Necklines logic
    const hasHood = g.includes("hoodie");
    const hasCollar = g.includes("polo") || g.includes("shirt") || g.includes("blazer") || g.includes("jacket") || g.includes("trench");
    const isVNeck = g.includes("v-neck");

    if (isSleeveless) {
      return (
        <svg width="220" height="260" viewBox="0 0 100 120" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 35,18 L 42,14 L 58,14 L 65,18 L 65,105 L 35,105 Z" fill={fillShade} />
          <line x1="50" y1="14" x2="50" y2="105" strokeDasharray="2 2" stroke={subStroke} />
          {isVNeck ? (
            <path d="M 42,14 L 50,26 L 58,14" stroke={strokeColor} />
          ) : (
            <circle cx="50" cy="14" r="7" strokeDasharray="1 1" stroke={subStroke} />
          )}
        </svg>
      );
    }

    if (isHalfSleeve) {
      return (
        <svg width="220" height="260" viewBox="0 0 100 120" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 30,20 L 40,15 L 60,15 L 70,20 L 82,34 L 74,42 L 68,34 L 68,105 L 32,105 L 32,34 L 26,42 L 18,34 Z" fill={fillShade} />
          <line x1="50" y1="15" x2="50" y2="105" strokeDasharray="2 2" stroke={subStroke} />
          {hasCollar ? (
            <path d="M 40,15 L 50,25 L 60,15 L 50,20 Z" stroke={strokeColor} fill="rgba(212,175,55,0.2)" />
          ) : isVNeck ? (
            <path d="M 40,15 L 50,28 L 60,15" stroke={strokeColor} />
          ) : (
            <path d="M 40,15 Q 50,24 60,15" stroke={strokeColor} />
          )}
        </svg>
      );
    }

    // Default: Full Sleeve Tops (Shirts, Jackets, Kurta, Sweaters, Hoodies, etc.)
    return (
      <svg width="220" height="260" viewBox="0 0 100 120" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 30,20 L 40,15 L 60,15 L 70,20 L 86,38 L 76,46 L 70,38 L 70,105 L 30,105 L 30,38 L 24,46 L 14,38 Z" fill={fillShade} />
        <line x1="50" y1="15" x2="50" y2="105" strokeDasharray="2 2" stroke={subStroke} />
        {hasHood && (
          <path d="M 40,15 C 40,2 60,2 60,15 Z" stroke={strokeColor} fill="rgba(212,175,55,0.15)" />
        )}
        {hasCollar && (
          <path d="M 40,15 L 50,28 L 60,15 L 50,20 Z" stroke={strokeColor} fill="rgba(212,175,55,0.2)" />
        )}
        {!hasCollar && !hasHood && isVNeck && (
          <path d="M 40,15 L 50,28 L 60,15" stroke={strokeColor} />
        )}
        {!hasCollar && !hasHood && !isVNeck && (
          <path d="M 40,15 Q 50,24 60,15" stroke={strokeColor} />
        )}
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
      
      {/* Luxury Typography Fonts */}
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
          font-family: 'Cinzel', serif !important;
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
            onClick={() => setShowSizeChart(true)}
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
            <Ruler size={15} color="#D4AF37" /> SIZE MATRIX
          </button>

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

          <span style={{ fontSize: "0.78rem", color: "#888" }}>
            TAILOR: <strong style={{ color: "#fff", fontFamily: "'Cinzel', serif" }}>{displayName}</strong>
          </span>

          <button 
            onClick={handleLogout}
            style={{
              background: "rgba(239, 68, 68, 0.08)",
              border: "1px solid rgba(239, 68, 68, 0.2)",
              color: "#f87171",
              padding: "8px 14px",
              borderRadius: "20px",
              fontSize: "0.75rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontWeight: "600"
            }}
          >
            <LogOut size={14} /> EXIT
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

          {/* Demographic Tabs */}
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

          {/* Category Tabs */}
          <div style={{ marginBottom: "40px" }}>
            <label style={{ display: "block", fontSize: "0.7rem", color: "#D4AF37", fontWeight: "800", marginBottom: "14px", textTransform: "uppercase" }}>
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

          {/* Base Garment Grid */}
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
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: "0.82rem", fontWeight: "700", color: isSelected ? "#F3E5AB" : "#fff" }}>
                          {fab.name}
                        </span>
                        <span style={{ fontSize: "0.7rem", color: "#D4AF37" }}>₹{fab.pricePerMeter}/m</span>
                      </div>
                      <p style={{ margin: "6px 0 0 0", fontSize: "0.68rem", color: isSelected ? "#D4AF37" : "#666677" }}>
                        {fab.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Sleeve Type Toggle */}
              <div style={{ backgroundColor: "#0c0c10", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "18px", marginBottom: "20px" }}>
                <label style={{ display: "block", fontSize: "0.7rem", color: "#aaa", fontWeight: "700", marginBottom: "12px", textTransform: "uppercase" }}>
                  SLEEVE CUT & CONSTRUCTION
                </label>
                <div style={{ display: "flex", gap: "12px" }}>
                  {["Full Sleeve", "Half Sleeve", "Sleeveless"].map(slv => (
                    <button
                      key={slv}
                      onClick={() => setSleeveType(slv)}
                      style={{
                        flex: 1,
                        padding: "10px",
                        borderRadius: "8px",
                        fontSize: "0.78rem",
                        fontWeight: "700",
                        border: sleeveType === slv ? "1px solid #D4AF37" : "1px solid rgba(255,255,255,0.08)",
                        backgroundColor: sleeveType === slv ? "rgba(212, 175, 55, 0.15)" : "#141418",
                        color: sleeveType === slv ? "#F3E5AB" : "#777",
                        cursor: "pointer"
                      }}
                    >
                      {slv}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Swatches */}
              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", fontSize: "0.7rem", color: "#D4AF37", fontWeight: "800", marginBottom: "12px", textTransform: "uppercase" }}>
                  ATELIER PALETTE & COLOURS
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
                  {COLOR_PALETTES.map(col => {
                    const isSelected = selectedColor.name === col.name;
                    return (
                      <div
                        key={col.name}
                        onClick={() => setSelectedColor(col)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "8px 12px",
                          borderRadius: "10px",
                          backgroundColor: "#0c0c10",
                          border: isSelected ? "1px solid #D4AF37" : "1px solid rgba(255,255,255,0.06)",
                          cursor: "pointer"
                        }}
                      >
                        <div style={{ width: "16px", height: "16px", borderRadius: "50%", backgroundColor: col.hex, border: "1px solid rgba(255,255,255,0.2)" }} />
                        <span style={{ fontSize: "0.7rem", color: isSelected ? "#F3E5AB" : "#aaa", fontWeight: "600" }}>{col.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Estimate Breakdown Card */}
              <div style={{ backgroundColor: "rgba(212, 175, 55, 0.05)", border: "1px solid rgba(212, 175, 55, 0.2)", borderRadius: "14px", padding: "18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: "0.7rem", color: "#888", textTransform: "uppercase" }}>Estimated Material Required</div>
                  <div style={{ fontSize: "1.1rem", fontWeight: "800", color: "#fff", fontFamily: "'Cinzel', serif" }}>
                    {requiredMeters} Meters <span style={{ fontSize: "0.75rem", color: "#D4AF37" }}>({selectedFabric})</span>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "0.7rem", color: "#888", textTransform: "uppercase" }}>Estimated Fabric Cost</div>
                  <div style={{ fontSize: "1.2rem", fontWeight: "900", color: "#D4AF37", fontFamily: "'Cinzel', serif" }}>
                    ₹{estimatedCostINR.toLocaleString()}
                  </div>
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
              <Sparkles size={22} color="#D4AF37" />
            </div>
            <div>
              <h2 className="section-header-title" style={{ margin: 0, fontSize: "1.3rem", fontWeight: "800", color: "#fff" }}>
                SECTION 03 / AI STYLING ENGINE
              </h2>
              <p style={{ margin: "4px 0 0 0", fontSize: "0.82rem", color: "#888899" }}>
                Synthesize luxury aesthetics with custom directives, reference uploads, and render generation.
              </p>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "36px" }}>
            <div style={{
              backgroundColor: "#0d0d12",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "20px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}>
              <div>
                <label style={{ display: "block", fontSize: "0.7rem", color: "#D4AF37", fontWeight: "800", marginBottom: "14px", textTransform: "uppercase" }}>
                  HIGH-FASHION PROMPT DIRECTIVE
                </label>
                
                <textarea
                  rows={5}
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  placeholder={`Describe specific tailormade nuances for your ${selectedAesthetic.toUpperCase()} ${selectedGarment.toUpperCase()} in ${selectedColor.name}...`}
                  style={{
                    width: "100%",
                    backgroundColor: "#070709",
                    border: "1px solid rgba(212, 175, 55, 0.2)",
                    color: "#fff",
                    borderRadius: "14px",
                    padding: "18px",
                    fontSize: "0.88rem",
                    resize: "none",
                    outline: "none",
                    boxSizing: "border-box",
                    fontFamily: "inherit"
                  }}
                />

                <input type="file" ref={fileInputRef} onChange={handleFileSelect} accept="image/*" style={{ display: "none" }} />

                {attachedImage && (
                  <div style={{ marginTop: "14px", backgroundColor: "rgba(212, 175, 55, 0.08)", border: "1px solid #D4AF37", borderRadius: "12px", padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <img src={attachedImage.preview} alt="Reference" style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "8px" }} />
                      <span style={{ fontSize: "0.8rem", color: "#eee", fontWeight: "600" }}>{attachedImage.file.name}</span>
                    </div>
                    <button onClick={handleRemoveFile} style={{ background: "transparent", border: "none", color: "#f87171", cursor: "pointer" }}>
                      <X size={18} />
                    </button>
                  </div>
                )}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "24px" }}>
                <div style={{ display: "flex", gap: "12px" }}>
                  <button 
                    onClick={() => fileInputRef.current?.click()} 
                    style={{
                      background: "#14141a",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: attachedImage ? "#D4AF37" : "#aaa",
                      padding: "10px 18px",
                      borderRadius: "30px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "0.75rem",
                      fontWeight: "700"
                    }}
                  >
                    <Upload size={14} /> ATTACH MOODBOARD
                  </button>
                </div>

                <button 
                  onClick={handleGenerate}
                  style={{
                    backgroundColor: "#D4AF37",
                    color: "#000",
                    border: "none",
                    padding: "12px 28px",
                    borderRadius: "30px",
                    fontSize: "0.82rem",
                    fontWeight: "800",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px"
                  }}
                >
                  <Sparkles size={15} /> {isGenerating ? "SYNTHESIZING..." : "SYNTHESIZE DESIGN"}
                </button>
              </div>
            </div>

            {/* Aesthetic Selector */}
            <div>
              <label style={{ display: "block", fontSize: "0.7rem", color: "#D4AF37", fontWeight: "800", marginBottom: "14px", textTransform: "uppercase" }}>
                CURATED AESTHETIC MOOD ({selectedAesthetic.toUpperCase()})
              </label>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", maxHeight: "310px", overflowY: "auto", paddingRight: "6px" }}>
                {aestheticOptions.map(aes => {
                  const isSelected = selectedAesthetic === aes.name;
                  return (
                    <div
                      key={aes.name}
                      onClick={() => setSelectedAesthetic(aes.name)}
                      style={{
                        backgroundColor: isSelected ? "rgba(212, 175, 55, 0.08)" : "#0c0c10",
                        border: isSelected ? "1px solid #D4AF37" : "1px solid rgba(255, 255, 255, 0.06)",
                        borderRadius: "14px",
                        padding: "16px",
                        cursor: "pointer"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                        <span style={{ fontSize: "0.82rem", fontWeight: "700", color: isSelected ? "#F3E5AB" : "#fff" }}>
                          {aes.name}
                        </span>
                        {isSelected && <CheckCircle2 size={14} color="#D4AF37" />}
                      </div>
                      <p style={{ margin: 0, fontSize: "0.68rem", color: isSelected ? "#D4AF37" : "#777788", lineHeight: "1.4" }}>
                        {aes.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 04: REAL-TIME RENDER & TECH PACK PREVIEW ================= */}
        <section id="section-preview" style={{
          backgroundColor: "rgba(15, 15, 20, 0.7)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(212, 175, 55, 0.18)",
          borderRadius: "24px",
          padding: "48px"
        }}>
          
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "36px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{ width: "42px", height: "42px", borderRadius: "12px", backgroundColor: "rgba(212, 175, 55, 0.1)", border: "1px solid rgba(212, 175, 55, 0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Layers size={22} color="#D4AF37" />
              </div>
              <div>
                <h2 style={{ margin: 0, fontSize: "1.35rem", fontFamily: "'Cinzel', serif", fontWeight: "700", color: "#fff" }}>
                  SECTION 04 / DIGITAL STUDIO 
                </h2>
                <p style={{ margin: "4px 0 0 0", fontSize: "0.82rem", color: "#888899" }}>
                  High-fidelity CAD pattern preview and atelier manufacturing specs.
                </p>
              </div>
            </div>

            {isGenerated && (
              <button
                onClick={handleProceedToStudio}
                style={{
                  backgroundColor: "#D4AF37",
                  color: "#000",
                  border: "none",
                  padding: "12px 28px",
                  borderRadius: "30px",
                  fontSize: "0.85rem",
                  fontWeight: "800",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  boxShadow: "0 4px 20px rgba(212, 175, 55, 0.3)"
                }}
              >
                PROCEED TO PRODUCTION STUDIO <ChevronRight size={16} />
              </button>
            )}
          </div>

          {/* Render State Handlers */}
          {isGenerating ? (
            <div style={{ height: "350px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "20px" }}>
              <RefreshCw size={36} color="#D4AF37" style={{ animation: "spin 1s linear infinite" }} />
              <div style={{ fontSize: "0.9rem", color: "#D4AF37", letterSpacing: "0.1em", fontWeight: "700" }}>
                SYNTHESIZING BESPOKE VECTOR CAD PATTERNS...
              </div>
            </div>
          ) : !isGenerated ? (
            <div style={{ height: "260px", border: "2px dashed rgba(255,255,255,0.08)", borderRadius: "18px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "14px" }}>
              <Box size={40} color="#444" />
              <p style={{ color: "#666", fontSize: "0.85rem", margin: 0 }}>
                Click "Synthesize Design" in Section 03 to generate your haute couture render.
              </p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "36px" }}>
              
              {/* CAD Render Dynamic View */}
              <div style={{
                backgroundColor: "#070709",
                border: "1px solid rgba(212, 175, 55, 0.3)",
                borderRadius: "20px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                minHeight: "380px"
              }}>
                <div style={{ position: "absolute", top: "20px", left: "20px", fontSize: "0.68rem", color: "#D4AF37", fontWeight: "800", letterSpacing: "0.1em" }}>
                  AI TAILOR CAD // VECTOR PATTERN ({category.toUpperCase()})
                </div>

                {/* Dynamic SVG Vector Path Call */}
                {renderCadSilhouette()}

                <div style={{ marginTop: "20px", textAlign: "center" }}>
                  <div style={{ fontSize: "1rem", fontWeight: "800", color: "#fff", fontFamily: "'Cinzel', serif" }}>
                    {selectedAesthetic} {selectedGarment}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "#888", marginTop: "4px" }}>
                    {targetAudience} • {selectedFabric} • {sleeveType} • <span style={{ color: selectedColor.hex }}>{selectedColor.name}</span>
                  </div>
                </div>
              </div>

              {/* Tech Pack Specifications Card */}
              <div style={{
                backgroundColor: "#0d0d12",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "20px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
              }}>
                <div>
                  <div style={{ fontSize: "0.7rem", color: "#D4AF37", fontWeight: "800", marginBottom: "16px", textTransform: "uppercase" }}>
                    MANUFACTURING TECH PACK SPECS
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "0.82rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "8px" }}>
                      <span style={{ color: "#888" }}>Chest / Bust Circumference:</span>
                      <strong style={{ color: "#fff" }}>{chestBust}"</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "8px" }}>
                      <span style={{ color: "#888" }}>Waistline Fit:</span>
                      <strong style={{ color: "#fff" }}>{waistline}"</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "8px" }}>
                      <span style={{ color: "#888" }}>Shoulder Span:</span>
                      <strong style={{ color: "#fff" }}>{shoulderWidth}"</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "8px" }}>
                      <span style={{ color: "#888" }}>Selected Mill Fabric:</span>
                      <strong style={{ color: "#D4AF37" }}>{selectedFabric}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "8px" }}>
                      <span style={{ color: "#888" }}>Fabric Cut Yield:</span>
                      <strong style={{ color: "#fff" }}>{requiredMeters} Meters</strong>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "14px", marginTop: "24px" }}>
                  <button 
                    onClick={handleProceedToStudio}
                    style={{
                      flex: 1,
                      backgroundColor: "#D4AF37",
                      color: "#000",
                      border: "none",
                      padding: "14px",
                      borderRadius: "10px",
                      fontSize: "0.82rem",
                      fontWeight: "800",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px"
                    }}
                  >
                    <Scissors size={15} /> OPEN IN OUTPUT STUDIO
                  </button>
                </div>
              </div>

            </div>
          )}

        </section>

      </div>

      {/* ================= SIZE GUIDE MODAL ================= */}
      {showSizeChart && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 200,
          backgroundColor: "rgba(0,0,0,0.85)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px"
        }}>
          <div style={{
            backgroundColor: "#0d0d12",
            border: "1px solid #D4AF37",
            borderRadius: "20px",
            padding: "36px",
            maxWidth: "600px",
            width: "100%",
            position: "relative"
          }}>
            <button 
              onClick={() => setShowSizeChart(false)}
              style={{ position: "absolute", top: "20px", right: "20px", background: "transparent", border: "none", color: "#aaa", cursor: "pointer" }}
            >
              <X size={20} />
            </button>

            <h3 style={{ margin: "0 0 16px 0", fontFamily: "'Cinzel', serif", color: "#D4AF37", fontSize: "1.3rem" }}>
              STANDARD SIZE MATRIX
            </h3>

            <table style={{ width: "100%", borderCollapse: "collapse", color: "#ccc", fontSize: "0.82rem", textTransform: "uppercase" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(212,175,55,0.3)", color: "#D4AF37" }}>
                  <th style={{ padding: "10px", textAlign: "left" }}>Size</th>
                  <th style={{ padding: "10px", textAlign: "left" }}>Chest</th>
                  <th style={{ padding: "10px", textAlign: "left" }}>Waist</th>
                  <th style={{ padding: "10px", textAlign: "left" }}>Shoulder</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { sz: "S", ch: "36 - 38\"", ws: "30 - 32\"", sh: "16.5\"" },
                  { sz: "M", ch: "39 - 41\"", ws: "33 - 35\"", sh: "17.5\"" },
                  { sz: "L", ch: "42 - 44\"", ws: "36 - 38\"", sh: "18.5\"" },
                  { sz: "XL", ch: "45 - 47\"", ws: "39 - 41\"", sh: "19.5\"" }
                ].map((row) => (
                  <tr key={row.sz} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <td style={{ padding: "10px", fontWeight: "700", color: "#fff" }}>{row.sz}</td>
                    <td style={{ padding: "10px" }}>{row.ch}</td>
                    <td style={{ padding: "10px" }}>{row.ws}</td>
                    <td style={{ padding: "10px" }}>{row.sh}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}