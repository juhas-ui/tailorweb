import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, LogOut, Sparkles, Search, Upload, Mic, Paperclip, 
  Cpu, Check, MessageSquare, Flame, Sliders, Layers, Grid, Download, 
  Scissors, X, ChevronRight, GripVertical, Table, Calculator
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

// ========================================================
// FASHION DATA & COST ENGINE (INR VALUES & FABRICS)
// ========================================================

const OUTFIT_DATA = {
  men: {
    title: "Men's Wear",
    categories: {
      "Tops": [
        "T-Shirt", "Oversized T-Shirt", "Polo T-Shirt", "Henley", "Tank Top", 
        "Casual Shirt", "Formal Shirt", "Linen Shirt", "Denim Shirt", "Flannel Shirt", 
        "Hoodie", "Sweatshirt", "Sweater", "Blazer", "Suit Jacket", "Waistcoat"
      ],
      "Bottoms": [
        "Jeans", "Cargo Pants", "", "Formal Pants", "Joggers", "Shorts"
      ],
      "Traditional": [
        "Kurta", "Kurta Pajama", "Sherwani", "Nehru Jacket", "Dhoti", "Pathani Suit"
      ]
    }
  },
  women: {
    title: "Women's Couture",
    categories: {
      "Tops": [
        "Crop Top", "T-Shirt", "Shirt", "Blouse", "Peplum Top", "Tunic", "Blazer"
      ],
      "Bottoms": [
        "Jeans", "Wide Leg Jeans", "Cargo Pants", "Palazzo", "Trousers", "Skirt"
      ],
      "Dresses": [
        "Bodycon Dress", "Maxi Dress", "Midi Dress", "Mini Dress", "Cocktail Dress", "Evening Gown"
      ],
      "Traditional": [
        "Saree", "Silk Saree", "Lehenga", "Salwar Kameez", "Anarkali", "Kurti", "Sharara"
      ]
    }
  },
  kids: {
    title: "Kids Collection",
    categories: {
      "Boys": ["T-Shirt", "Shirt", "Hoodie", "Jacket", "Jeans", "Kurta", "Party Suit"],
      "Girls": ["Frock", "Dress", "Gown", "Top", "Skirt", "Lehenga", "Kurti"],
      "Babies": ["Romper", "Onesie", "Sleepsuit", "Baby Dress", "Baby Suit"]
    }
  }
};

const SLEEVE_TYPES = ["Full Hand", "Half Hand", "Sleeveless"];

const FABRICS = [
  { name: "Cotton", costPerMeterINR: 250 },
  { name: "Linen", costPerMeterINR: 550 },
  { name: "Silk", costPerMeterINR: 1200 },
  { name: "Satin", costPerMeterINR: 350 },
  { name: "Denim", costPerMeterINR: 450 },
  { name: "Wool", costPerMeterINR: 850 },
  { name: "Leather", costPerMeterINR: 1800 },
  { name: "Velvet", costPerMeterINR: 650 },
  { name: "Georgette", costPerMeterINR: 300 },
  { name: "Khadi", costPerMeterINR: 400 }
];

const COLORS = [
  { hex: "#0A0A0A", name: "Black" }, { hex: "#FFFFFF", name: "White" },
  { hex: "#808080", name: "Grey" }, { hex: "#000080", name: "Navy Blue" },
  { hex: "#4169E1", name: "Royal Blue" }, { hex: "#FF0000", name: "Red" },
  { hex: "#800000", name: "Maroon" }, { hex: "#800080", name: "Purple" },
  { hex: "#008000", name: "Green" }, { hex: "#FFA500", name: "Orange" },
  { hex: "#FFD54F", name: "Gold" }, { hex: "#C0C0C0", name: "Silver" }
];

// REAL-TIME PREVIEW IMAGES
const PREVIEW_IMAGES = {
  men: {
    "Full Hand": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
    "Half Hand": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
    "Sleeveless": "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80"
  },
  women: {
    "Full Hand": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&q=80",
    "Half Hand": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    "Sleeveless": "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=600&q=80"
  },
  kids: {
    "Full Hand": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80",
    "Half Hand": "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&q=80",
    "Sleeveless": "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=600&q=80"
  }
};

// SIZE CHARTS FOR ALL GENDERS
const SIZE_CHARTS = {
  men: [
    { size: "S", chest: "36-38", waist: "30-32", shoulder: "17.0" },
    { size: "M", chest: "39-41", waist: "33-35", shoulder: "17.5" },
    { size: "L", chest: "42-44", waist: "36-38", shoulder: "18.0" },
    { size: "XL", chest: "45-47", waist: "39-41", shoulder: "18.5" },
    { size: "XXL", chest: "48-50", waist: "42-44", shoulder: "19.0" }
  ],
  women: [
    { size: "XS", bust: "31-32", waist: "24-25", hip: "34-35" },
    { size: "S", bust: "33-34", waist: "26-27", hip: "36-37" },
    { size: "M", bust: "35-36", waist: "28-29", hip: "38-39" },
    { size: "L", bust: "37-39", waist: "30-32", hip: "40-42" },
    { size: "XL", bust: "40-42", waist: "33-35", hip: "43-45" }
  ],
  kids: [
    { age: "2-3Y", chest: "21", waist: "20.5", height: "35-38" },
    { age: "4-5Y", chest: "23", waist: "21.5", height: "41-44" },
    { age: "6-7Y", chest: "25", waist: "22.5", height: "47-50" },
    { age: "8-9Y", chest: "27", waist: "23.5", height: "52-55" },
    { age: "10-12Y", chest: "30", waist: "25.5", height: "58-62" }
  ]
};

export default function AdvisoryPage() {
  const navigate = useNavigate();
  const authContext = useAuth ? useAuth() : {};
  const currentUser = authContext?.currentUser;

  // Selection Inputs
  const [selectedGender, setSelectedGender] = useState("men");
  const [selectedCategory, setSelectedCategory] = useState("Tops");
  const [selectedOutfit, setSelectedOutfit] = useState("Formal Shirt");
  const [sleeveType, setSleeveType] = useState("Full Hand");
  const [selectedFabric, setSelectedFabric] = useState(FABRICS[0]);
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  // Biometric Measurement Inputs
  const [measurements, setMeasurements] = useState({
    chest: 40,
    waist: 32,
    hip: 38,
    shoulder: 18,
    neck: 15,
    sleeveLength: 25,
    inseam: 32
  });

  const [promptText, setPromptText] = useState("");
  const [showSizeChart, setShowSizeChart] = useState(false);

  // OUTPUT IS HIDDEN INITIALLY UNTIL GENERATE IS CLICKED
  const [isGenerated, setIsGenerated] = useState(false);

  // Floating Chat State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: "ai", text: "SELECT YOUR PARAMETERS AND CLICK GENERATE TO VIEW OUTPUT SPECS AND FABRIC METERS." }
  ]);
  const [chatInput, setChatInput] = useState("");

  const currentCategories = useMemo(() => {
    return Object.keys(OUTFIT_DATA[selectedGender].categories);
  }, [selectedGender]);

  const currentOutfits = useMemo(() => {
    return OUTFIT_DATA[selectedGender].categories[selectedCategory] || [];
  }, [selectedGender, selectedCategory]);

  // CALCULATE REQUIRED FABRIC METERS DYNAMICALLY
  const fabricCalculation = useMemo(() => {
    let baseMeters = 1.5;

    // Adjust based on outfit category
    if (selectedCategory === "Bottoms") baseMeters = 2.2;
    if (selectedCategory === "Dresses") baseMeters = 3.5;
    if (selectedCategory === "Traditional") {
      if (selectedOutfit.includes("Saree")) baseMeters = 5.5;
      else if (selectedOutfit.includes("Sherwani") || selectedOutfit.includes("Lehenga")) baseMeters = 4.5;
      else baseMeters = 3.0;
    }

    // Adjust based on sleeve type
    if (sleeveType === "Full Hand") baseMeters += 0.5;
    if (sleeveType === "Sleeveless") baseMeters -= 0.3;

    // Adjust for kids
    if (selectedGender === "kids") baseMeters = Math.max(1.0, baseMeters * 0.5);

    // Adjust for body sizes
    if (measurements.chest > 44) baseMeters += 0.4;

    const totalCostINR = Math.round(baseMeters * selectedFabric.costPerMeterINR);

    return {
      meters: baseMeters.toFixed(2),
      costPerMeterINR: selectedFabric.costPerMeterINR,
      totalCostINR: totalCostINR
    };
  }, [selectedGender, selectedCategory, selectedOutfit, sleeveType, selectedFabric, measurements]);

  const activeDisplayImage = useMemo(() => {
    const genderSet = PREVIEW_IMAGES[selectedGender] || PREVIEW_IMAGES["men"];
    return genderSet[sleeveType] || genderSet["Full Hand"];
  }, [selectedGender, sleeveType]);

  const handleGenderChange = (genderKey) => {
    setSelectedGender(genderKey);
    const firstCat = Object.keys(OUTFIT_DATA[genderKey].categories)[0];
    setSelectedCategory(firstCat);
    setSelectedOutfit(OUTFIT_DATA[genderKey].categories[firstCat][0]);
    setIsGenerated(false); // Reset output when input changes
  };

  const handleCategoryChange = (catName) => {
    setSelectedCategory(catName);
    setSelectedOutfit(OUTFIT_DATA[selectedGender].categories[catName][0]);
    setIsGenerated(false); // Reset output when input changes
  };

  const handleGenerate = () => {
    setIsGenerated(true);
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      { sender: "user", text: chatInput.toUpperCase() },
      { sender: "ai", text: `ANALYZING PARAMETERS FOR "${chatInput.toUpperCase()}". CLICK GENERATE TO REFRESH.` }
    ]);
    setChatInput("");
  };

  return (
    <div style={pageContainerStyle}>
      {/* 1. EDITORIAL NAV HEADER */}
      <nav style={luxuryNavStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <button style={backBtnStyle} onClick={() => navigate("/")}>
            <ArrowLeft size={16} /> EXIT STUDIO
          </button>
          <div style={brandLogoStyle}>
            <span style={{ color: "#FFD54F" }}>AI</span> TAILOR <span style={studioBadgeStyle}>STUDIO WORKSPACE</span>
          </div>
        </div>

        <div style={searchBarContainerStyle}>
          <Search size={16} color="#FFD54F" />
          <input type="text" placeholder="SEARCH OUTFITS, FABRICS, OR PATTERNS..." style={searchInputStyle} />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <span style={{ color: "#888", fontSize: "13px", fontWeight: "bold" }}>
            CREATOR: <strong style={{ color: "#fff", fontWeight: "bold" }}>{currentUser?.displayName || currentUser?.email?.split("@")[0] || "HARISH JUTSAN V"}</strong>
          </span>
          <button style={logoutBtnStyle} onClick={async () => { if (auth) await signOut(auth); navigate("/"); }}>
            <LogOut size={14} /> LOGOUT
          </button>
        </div>
      </nav>

      {/* 2. DYNAMIC WORKSPACE BODY */}
      <div style={{ padding: "24px 32px" }}>
        
        {/* STEP 1: GENDER SELECTOR */}
        <div style={{ marginBottom: "20px" }}>
          <span style={sectionTagStyle}>STEP 01 / SELECT AUDIENCE</span>
          <div style={{ display: "flex", gap: "12px", marginTop: "10px" }}>
            {Object.keys(OUTFIT_DATA).map((gKey) => (
              <button
                key={gKey}
                onClick={() => handleGenderChange(gKey)}
                style={{
                  ...genderSelectorBtn,
                  backgroundColor: selectedGender === gKey ? "#FFD54F" : "#141414",
                  color: selectedGender === gKey ? "#000" : "#fff",
                  border: selectedGender === gKey ? "2px solid #FFD54F" : "1px solid rgba(255,213,79,0.2)"
                }}
              >
                {OUTFIT_DATA[gKey].title.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* STEP 2: CATEGORY SELECTOR */}
        <div style={{ marginBottom: "20px" }}>
          <span style={sectionTagStyle}>STEP 02 / SELECT CATEGORY</span>
          <div style={{ display: "flex", gap: "10px", marginTop: "10px", flexWrap: "wrap" }}>
            {currentCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                style={{
                  ...chipBtnStyle,
                  backgroundColor: selectedCategory === cat ? "rgba(255,213,79,0.15)" : "#141414",
                  color: selectedCategory === cat ? "#FFD54F" : "#aaa",
                  border: selectedCategory === cat ? "1px solid #FFD54F" : "1px solid rgba(255,255,255,0.1)"
                }}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* STEP 3: OUTFIT & SLEEVE SELECTION */}
        <div style={{ marginBottom: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
            <span style={sectionTagStyle}>STEP 03 / SELECT OUTFIT GARMENT ({currentOutfits.length} OPTIONS)</span>
            
            {/* SLEEVE SELECTOR */}
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <span style={{ fontSize: "11px", color: "#FFD54F", fontWeight: "bold" }}>SLEEVE TYPE:</span>
              {SLEEVE_TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => { setSleeveType(type); setIsGenerated(false); }}
                  style={{
                    ...sleeveOptionBtn,
                    backgroundColor: sleeveType === type ? "#FFD54F" : "#141414",
                    color: sleeveType === type ? "#000" : "#fff",
                    border: sleeveType === type ? "1px solid #FFD54F" : "1px solid rgba(255,255,255,0.2)"
                  }}
                >
                  {type.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px", flexWrap: "wrap", maxHeight: "120px", overflowY: "auto", paddingRight: "8px" }}>
            {currentOutfits.map((outfit) => (
              <button
                key={outfit}
                onClick={() => { setSelectedOutfit(outfit); setIsGenerated(false); }}
                style={{
                  ...outfitChipStyle,
                  backgroundColor: selectedOutfit === outfit ? "#FFD54F" : "#0e0e0e",
                  color: selectedOutfit === outfit ? "#000" : "#e1e1e1",
                  border: selectedOutfit === outfit ? "1px solid #FFD54F" : "1px solid rgba(255,213,79,0.2)"
                }}
              >
                {selectedOutfit === outfit && <Check size={12} style={{ marginRight: "4px" }} />}
                {outfit.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* MAIN CREATIVE CANVAS: 3-COLUMN WORKSPACE */}
        <div style={studioWorkspaceGrid}>
          
          {/* LEFT COLUMN: INPUT CONTROLS */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            
            {/* PROMPT INPUT */}
            <div style={glassCardStyle}>
              <div style={cardHeaderStyle}>
                <Sparkles size={18} color="#FFD54F" />
                <h3 style={cardTitleStyle}>AI PROMPT ENGINE</h3>
              </div>
              <div style={geminiInputContainer}>
                <textarea 
                  style={geminiTextArea}
                  rows={2}
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  placeholder={`SPECIFY DESIGN DETAILS FOR ${selectedOutfit.toUpperCase()} (${sleeveType.toUpperCase()})...`}
                />
                <div style={geminiToolbar}>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button style={promptIconBtn}><Upload size={13} /></button>
                    <button style={promptIconBtn}><Mic size={13} /></button>
                    <button style={promptIconBtn}><Paperclip size={13} /></button>
                  </div>
                </div>
              </div>
            </div>

            {/* FABRIC SELECTION */}
            <div style={glassCardStyle}>
              <div style={cardHeaderStyle}>
                <Layers size={18} color="#FFD54F" />
                <h3 style={cardTitleStyle}>FABRIC MATERIAL ({selectedFabric.name.toUpperCase()})</h3>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", maxHeight: "110px", overflowY: "auto" }}>
                {FABRICS.map((fabric) => (
                  <span
                    key={fabric.name}
                    onClick={() => { setSelectedFabric(fabric); setIsGenerated(false); }}
                    style={{
                      ...styleChipStyle,
                      backgroundColor: selectedFabric.name === fabric.name ? "#FFD54F" : "#141414",
                      color: selectedFabric.name === fabric.name ? "#000" : "#ccc",
                      border: selectedFabric.name === fabric.name ? "1px solid #FFD54F" : "1px solid rgba(255,255,255,0.1)"
                    }}
                  >
                    {fabric.name.toUpperCase()} (₹{fabric.costPerMeterINR}/M)
                  </span>
                ))}
              </div>
            </div>

            {/* COLOR PALETTE */}
            <div style={glassCardStyle}>
              <div style={cardHeaderStyle}>
                <Sliders size={18} color="#FFD54F" />
                <h3 style={cardTitleStyle}>COLOR SWATCH: {selectedColor.name.toUpperCase()}</h3>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {COLORS.map((col, idx) => (
                  <div
                    key={idx}
                    onClick={() => { setSelectedColor(col); setIsGenerated(false); }}
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: col.hex,
                      border: selectedColor.name === col.name ? "3px solid #FFD54F" : "1px solid rgba(255,255,255,0.2)",
                      cursor: "pointer",
                      boxShadow: selectedColor.name === col.name ? "0 0 10px #FFD54F" : "none"
                    }}
                    title={col.name.toUpperCase()}
                  />
                ))}
              </div>
            </div>

            {/* PRIMARY GENERATE BUTTON */}
            <button style={mainGenerateBtn} onClick={handleGenerate}>
              <Cpu size={16} /> GENERATE OUTPUT & FABRIC CALCULATIONS
            </button>

          </div>

          {/* MIDDLE COLUMN: OUTPUT DISPLAY */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ ...glassCardStyle, height: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
              
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <span style={{ fontSize: "12px", fontWeight: "bold", color="#FFD54F" }}>
                  OUTFIT CANVAS OUTPUT
                </span>
                <span style={{ fontSize: "10px", color: isGenerated ? "#50C878" : "#FF6B6B", fontWeight: "bold" }}>
                  {isGenerated ? "GENERATED" : "AWAITING INPUT"}
                </span>
              </div>

              {/* CONDITIONALLY RENDER OUTPUT */}
              {isGenerated ? (
                <>
                  <div style={stage3DContainer}>
                    <div style={glowBackdropStyle} />
                    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}>
                      <img 
                        src={activeDisplayImage} 
                        alt="SELECTED OUTFIT PREVIEW" 
                        style={{ 
                          maxHeight: "360px", 
                          width: "auto",
                          borderRadius: "12px", 
                          filter: `drop-shadow(0 15px 25px ${selectedColor.hex})`
                        }}
                      />
                    </div>
                  </div>

                  {/* FABRIC METERS & COST IN INR DISPLAY */}
                  <div style={calculationCardStyle}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
                      <Calculator size={16} color="#FFD54F" />
                      <span style={{ fontSize: "11px", color: "#FFD54F", fontWeight: "bold" }}>FABRIC & COST METRICS (INDIA)</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", fontSize: "11px", color: "#fff", fontWeight: "bold" }}>
                      <div>REQUIRED METERS: <span style={{ color: "#FFD54F" }}>{fabricCalculation.meters} M</span></div>
                      <div>COST / METER: <span style={{ color: "#FFD54F" }}>₹{fabricCalculation.costPerMeterINR}</span></div>
                      <div>GARMENT: <span style={{ color: "#fff" }}>{selectedOutfit.toUpperCase()}</span></div>
                      <div>TOTAL FABRIC COST: <span style={{ color: "#50C878" }}>₹{fabricCalculation.totalCostINR} INR</span></div>
                    </div>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px" }}>
                    <button style={secondaryGoldBtn}><Download size={14} /> DOWNLOAD SPEC SHEET</button>
                    <button style={primaryGoldBtn} onClick={handleGenerate}>RE-GENERATE</button>
                  </div>
                </>
              ) : (
                /* INITIAL HIDDEN STATE PLACEHOLDER */
                <div style={placeholderStageStyle}>
                  <Sparkles size={32} color="#FFD54F" />
                  <span style={{ color: "#aaa", fontSize: "12px", fontWeight: "bold", textAlign: "center", marginTop: "12px" }}>
                    INPUT PARAMETERS SELECTED ABOVE.<br />CLICK "GENERATE OUTPUT" TO VIEW CREATION & FABRIC METRIC DETAILS.
                  </span>
                </div>
              )}

            </div>
          </div>

          {/* RIGHT COLUMN: BIOMETRICS & SIZE CHARTS */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            
            {/* TOGGLE SIZE CHART / BIOMETRICS */}
            <div style={glassCardStyle}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <div style={cardHeaderStyle}>
                  <Scissors size={18} color="#FFD54F" />
                  <h3 style={cardTitleStyle}>BIOMETRICS & SIZE CHART</h3>
                </div>
                <button 
                  style={toggleChartBtn} 
                  onClick={() => setShowSizeChart(!showSizeChart)}
                >
                  <Table size={12} /> {showSizeChart ? "INPUTS" : "SIZE CHART"}
                </button>
              </div>

              {showSizeChart ? (
                /* SIZE CHART DISPLAY */
                <div style={{ maxHeight: "280px", overflowY: "auto" }}>
                  <span style={{ fontSize: "10px", color: "#FFD54F", fontWeight: "bold", display: "block", marginBottom: "6px" }}>
                    STANDARD SIZE CHART ({selectedGender.toUpperCase()}) - INCHES
                  </span>
                  <table style={sizeTableStyle}>
                    <thead>
                      <tr>
                        <th style={tableThStyle}>SIZE</th>
                        <th style={tableThStyle}>CHEST/BUST</th>
                        <th style={tableThStyle}>WAIST</th>
                        <th style={tableThStyle}>SHOULDER/HIP</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SIZE_CHARTS[selectedGender].map((row, idx) => (
                        <tr key={idx}>
                          <td style={tableTdStyle}>{row.size || row.age}</td>
                          <td style={tableTdStyle}>{row.chest || row.bust}</td>
                          <td style={tableTdStyle}>{row.waist}</td>
                          <td style={tableTdStyle}>{row.shoulder || row.hip || row.height}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                /* BIOMETRIC INPUT SLIDERS */
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "280px", overflowY: "auto", paddingRight: "4px" }}>
                  <MeasurementBar label="CHEST / BUST" value={measurements.chest} min={20} max={52} onChange={(v) => setMeasurements({...measurements, chest: v})} />
                  <MeasurementBar label="WAISTLINE" value={measurements.waist} min={18} max={48} onChange={(v) => setMeasurements({...measurements, waist: v})} />
                  <MeasurementBar label="HIP SIZE" value={measurements.hip} min={22} max={54} onChange={(v) => setMeasurements({...measurements, hip: v})} />
                  <MeasurementBar label="SHOULDER WIDTH" value={measurements.shoulder} min={10} max={26} onChange={(v) => setMeasurements({...measurements, shoulder: v})} />
                  <MeasurementBar label="SLEEVE LENGTH" value={measurements.sleeveLength} min={10} max={36} onChange={(v) => setMeasurements({...measurements, sleeveLength: v})} />
                </div>
              )}
            </div>

            {/* QUICK PREVIEW RUNWAY */}
            <div style={glassCardStyle}>
              <div style={cardHeaderStyle}>
                <Grid size={18} color="#FFD54F" />
                <h3 style={cardTitleStyle}>ESTIMATED FABRIC SUMMARY</h3>
              </div>
              <div style={{ fontSize: "11px", color: "#ccc", fontWeight: "bold", display: "flex", flexDirection: "column", gap: "6px", marginTop: "10px" }}>
                <div>FABRIC REQUIRED: <strong style={{ color: "#FFD54F" }}>{fabricCalculation.meters} METERS</strong></div>
                <div>ESTIMATED COST: <strong style={{ color: "#50C878" }}>₹{fabricCalculation.totalCostINR} INR</strong></div>
                <div>LOCATION RATE: <strong style={{ color: "#fff" }}>INDIA STANDARD TARIFF</strong></div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* 3. DRAGGABLE FLOATING AI ASSISTANT CHAT */}
      <motion.div 
        drag 
        dragMomentum={false} 
        style={floatingMovableContainer}
      >
        <AnimatePresence>
          {chatOpen && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} style={chatWindowStyle}>
              <div style={chatHeaderStyle}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <GripVertical size={14} color="#FFD54F" style={{ cursor: "grab" }} />
                  <Sparkles size={14} color="#FFD54F" />
                  <strong style={{ color: "#fff", fontSize: "11px", fontWeight: "bold" }}>AI ASSISTANT (MOVABLE)</strong>
                </div>
                <X size={14} color="#888" style={{ cursor: "pointer" }} onClick={() => setChatOpen(false)} />
              </div>
              <div style={chatBodyStyle}>
                {chatMessages.map((m, idx) => (
                  <div key={idx} style={{ textAlign: m.sender === "user" ? "right" : "left", marginBottom: "8px" }}>
                    <span style={{ display: "inline-block", padding: "6px 10px", borderRadius: "8px", fontSize: "10px", fontWeight: "bold", backgroundColor: m.sender === "user" ? "#FFD54F" : "#1a1a1a", color: m.sender === "user" ? "#000" : "#ccc" }}>
                      {m.text}
                    </span>
                  </div>
                ))}
              </div>
              <div style={chatFooterStyle}>
                <input type="text" placeholder="ASK AI..." style={chatInputStyle} value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSendChat()} />
                <button style={chatSendBtn} onClick={handleSendChat}><ChevronRight size={14} /></button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button style={chatFabBtn} onClick={() => setChatOpen(!chatOpen)}>
          <GripVertical size={14} color="#000" />
          <MessageSquare size={16} color="#000" />
          <span style={{ fontWeight: "bold", fontSize: "11px", color: "#000" }}>AI ASSISTANT</span>
        </button>
      </motion.div>

    </div>
  );
}

// --- HELPER COMPONENTS & STYLES ---
function MeasurementBar({ label, value, min, max, onChange }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", fontWeight: "bold", marginBottom: "2px" }}>
        <span style={{ color: "#aaa" }}>{label.toUpperCase()}</span>
        <strong style={{ color: "#FFD54F" }}>{value} IN</strong>
      </div>
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ width: "100%", accentColor: "#FFD54F" }} />
    </div>
  );
}

// --- RESTORED INLINE CSS OBJECTS ---
const pageContainerStyle = { backgroundColor: "#080808", minHeight: "100vh", color: "#e1e1e1", fontFamily: "'Inter', sans-serif", fontWeight: "bold" };
const luxuryNavStyle = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 32px", backgroundColor: "#0e0e0e", borderBottom: "1px solid rgba(255, 213, 79, 0.15)", fontWeight: "bold" };
const brandLogoStyle = { fontSize: "1.1rem", fontWeight: "bold", letterSpacing: "2px", color: "#fff" };
const studioBadgeStyle = { fontSize: "9px", fontWeight: "bold", padding: "2px 6px", borderRadius: "4px", backgroundColor: "rgba(255, 213, 79, 0.1)", border: "1px solid rgba(255, 213, 79, 0.3)", color: "#FFD54F", marginLeft: "6px" };
const backBtnStyle = { background: "transparent", border: "1px solid rgba(255, 255, 255, 0.15)", color: "#ccc", padding: "6px 12px", borderRadius: "6px", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: "bold" };
const logoutBtnStyle = { background: "rgba(255, 75, 75, 0.1)", border: "1px solid rgba(255, 75, 75, 0.3)", color: "#ff6b6b", padding: "6px 12px", borderRadius: "6px", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: "bold" };
const searchBarContainerStyle = { display: "flex", alignItems: "center", gap: "8px", backgroundColor: "#141414", border: "1px solid rgba(255, 213, 79, 0.2)", borderRadius: "20px", padding: "6px 14px", width: "300px" };
const searchInputStyle = { background: "transparent", border: "none", color: "#fff", outline: "none", fontSize: "11px", fontWeight: "bold", width: "100%" };
const sectionTagStyle = { fontSize: "10px", fontWeight: "bold", color: "#FFD54F", letterSpacing: "1.5px", display: "block" };
const genderSelectorBtn = { padding: "10px 20px", borderRadius: "10px", fontSize: "12px", fontWeight: "bold", cursor: "pointer" };
const chipBtnStyle = { padding: "6px 14px", borderRadius: "20px", fontSize: "11px", fontWeight: "bold", cursor: "pointer" };
const sleeveOptionBtn = { padding: "4px 10px", borderRadius: "6px", fontSize: "10px", fontWeight: "bold", cursor: "pointer" };
const outfitChipStyle = { padding: "6px 12px", borderRadius: "6px", fontSize: "10px", fontWeight: "bold", cursor: "pointer", display: "flex", alignItems: "center" };
const styleChipStyle = { padding: "4px 8px", borderRadius: "6px", fontSize: "10px", fontWeight: "bold", cursor: "pointer" };
const studioWorkspaceGrid = { display: "grid", gridTemplateColumns: "1.1fr 1.2fr 0.9fr", gap: "16px" };
const glassCardStyle = { backgroundColor: "#0e0e0e", border: "1px solid rgba(255, 213, 79, 0.18)", borderRadius: "12px", padding: "16px", fontWeight: "bold" };
const cardHeaderStyle = { display: "flex", alignItems: "center", gap: "8px" };
const cardTitleStyle = { fontSize: "0.9rem", fontWeight: "bold", color: "#fff", margin: 0 };

const geminiInputContainer = { backgroundColor: "#141414", border: "1px solid rgba(255,213,79,0.2)", borderRadius: "8px", padding: "8px", marginTop: "10px" };
const geminiTextArea = { width: "100%", background: "transparent", border: "none", color: "#fff", outline: "none", fontSize: "11px", resize: "none", fontWeight: "bold" };
const geminiToolbar = { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "6px" };
const promptIconBtn = { background: "transparent", border: "none", color: "#888", cursor: "pointer", padding: "4px" };
const mainGenerateBtn = { width: "100%", padding: "12px", borderRadius: "8px", border: "none", background: "linear-gradient(135deg, #FFD54F 0%, #FFA500 100%)", color: "#000", fontWeight: "bold", fontSize: "12px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" };
const stage3DContainer = { position: "relative", width: "100%", height: "360px", backgroundColor: "#121212", borderRadius: "12px", overflow: "hidden", border: "1px solid rgba(255,213,79,0.1)" };
const glowBackdropStyle = { position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "200px", height: "200px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,213,79,0.15) 0%, rgba(0,0,0,0) 70%)" };
const calculationCardStyle = { marginTop: "12px", padding: "12px", backgroundColor: "#141414", border: "1px solid rgba(255,213,79,0.2)", borderRadius: "8px" };
const secondaryGoldBtn = { padding: "8px 14px", borderRadius: "6px", border: "1px solid #FFD54F", background: "transparent", color: "#FFD54F", fontSize: "11px", fontWeight: "bold", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" };
const primaryGoldBtn = { padding: "8px 14px", borderRadius: "6px", border: "none", background: "#FFD54F", color: "#000", fontSize: "11px", fontWeight: "bold", cursor: "pointer" };
const placeholderStageStyle = { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", minHeight: "380px", border: "2px dashed rgba(255,213,79,0.2)", borderRadius: "12px", padding: "20px" };
const toggleChartBtn = { background: "rgba(255,213,79,0.1)", border: "1px solid rgba(255,213,79,0.3)", color: "#FFD54F", borderRadius: "6px", padding: "4px 8px", fontSize: "10px", fontWeight: "bold", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" };
const sizeTableStyle = { width: "100%", borderCollapse: "collapse", marginTop: "8px", fontSize: "10px" };
const tableThStyle = { borderBottom: "1px solid rgba(255,255,255,0.2)", padding: "6px", textAlign: "left", color: "#FFD54F" };
const tableTdStyle = { borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "6px", color: "#ccc" };
const floatingMovableContainer = { position: "fixed", bottom: "20px", right: "20px", zIndex: 9999, display: "flex", flexDirection: "column", alignItems: "flex-end" };
const chatWindowStyle = { width: "280px", backgroundColor: "#0e0e0e", border: "1px solid #FFD54F", borderRadius: "12px", overflow: "hidden", marginBottom: "10px", boxShadow: "0 10px 30px rgba(0,0,0,0.8)" };
const chatHeaderStyle = { padding: "10px 12px", backgroundColor: "#141414", borderBottom: "1px solid rgba(255,213,79,0.2)", display: "flex", justifyContent: "space-between", alignItems: "center" };
const chatBodyStyle = { padding: "12px", maxHeight: "180px", overflowY: "auto" };
const chatFooterStyle = { padding: "8px", borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", gap: "6px" };
const chatInputStyle = { flex: 1, background: "#141414", border: "1px solid rgba(255,213,79,0.2)", borderRadius: "6px", color: "#fff", padding: "6px 8px", fontSize: "10px", outline: "none", fontWeight: "bold" };
const chatSendBtn = { background: "#FFD54F", border: "none", borderRadius: "6px", cursor: "pointer", padding: "0 8px", color: "#000", display: "flex", alignItems: "center", justifyContent: "center" };
const chatFabBtn = { display: "flex", alignItems: "center", gap: "8px", backgroundColor: "#FFD54F", border: "none", padding: "10px 16px", borderRadius: "30px", cursor: "grab", boxShadow: "0 4px 15px rgba(255,213,79,0.4)" };