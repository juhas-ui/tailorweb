import React, { useState } from "react";
import { 
  Download, 
  Scissors, 
  DollarSign, 
  Layers, 
  CheckCircle2, 
  ArrowLeft, 
  Printer, 
  Layers3 
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";


// ============================================================================
// DYNAMIC CAD VECTOR RENDERER (ALL GARMENTS, GENDERS & CATEGORIES)
// ============================================================================
function DynamicGarmentVector({ specs, view = "front" }) {
  const garment = (specs?.garment || "").toLowerCase();
  const category = (specs?.category || "").toLowerCase();
  const sleeve = (specs?.sleeve || "").toLowerCase();
  const primaryColor = specs?.color || "#111827";
  const accentColor = specs?.accentColor || "#D4AF37";

  const renderPaths = () => {
    // 1. TRADITIONAL & ETHNIC WEAR
    if (
      garment.includes("kurta") || 
      garment.includes("sherwani") || 
      garment.includes("pathani") || 
      garment.includes("dhoti")
    ) {
      return (
        <g stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 100,50 Q 150,68 200,50 L 225,80 L 235,270 L 65,270 L 75,80 Z" fill={primaryColor} />
          <path d="M 125,50 L 125,32 L 175,32 L 175,50" fill={primaryColor} />
          <line x1="65" y1="210" x2="65" y2="270" stroke={accentColor} strokeWidth="3" />
          <line x1="235" y1="210" x2="235" y2="270" stroke={accentColor} strokeWidth="3" />
          {view === "front" && (
            <>
              <line x1="150" y1="50" x2="150" y2="170" stroke="#fff" strokeWidth="2" strokeDasharray="4 2" />
              <circle cx="150" cy="75" r="3" fill={accentColor} />
              <circle cx="150" cy="105" r="3" fill={accentColor} />
              <circle cx="150" cy="135" r="3" fill={accentColor} />
            </>
          )}
          {!sleeve.includes("sleeveless") && (
            <>
              <path d="M 75,80 L 30,190 L 60,200 L 92,95" fill={primaryColor} />
              <path d="M 225,80 L 270,190 L 240,200 L 208,95" fill={primaryColor} />
            </>
          )}
        </g>
      );
    }

    if (garment.includes("nehru jacket") || garment.includes("waistcoat")) {
      return (
        <g stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 95,50 Q 150,62 205,50 L 225,80 L 215,240 L 85,240 L 75,80 Z" fill={primaryColor} />
          <path d="M 125,50 L 125,35 L 175,35 L 175,50" fill={primaryColor} />
          {view === "front" && (
            <>
              <line x1="150" y1="50" x2="150" y2="240" stroke="#fff" strokeWidth="2" />
              <rect x="165" y="110" width="30" height="8" rx="2" fill={accentColor} />
              <circle cx="150" cy="80" r="3" fill={accentColor} />
              <circle cx="150" cy="120" r="3" fill={accentColor} />
              <circle cx="150" cy="160" r="3" fill={accentColor} />
              <circle cx="150" cy="200" r="3" fill={accentColor} />
            </>
          )}
        </g>
      );
    }

    // 2. BOTTOMS
    if (
      category.includes("bottom") || 
      garment.includes("trouser") || 
      garment.includes("jean") || 
      garment.includes("pant") || 
      garment.includes("chinos") || 
      garment.includes("cargo") || 
      garment.includes("jogger") || 
      garment.includes("short")
    ) {
      const isShorts = garment.includes("short");
      const bottomY = isShorts ? 170 : 275;

      return (
        <g stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="85" y="40" width="130" height="20" rx="3" fill={primaryColor} />
          <path d={`M 85,60 L 70,${bottomY} L 125,${bottomY} L 150,130 L 175,${bottomY} L 230,${bottomY} L 215,60 Z`} fill={primaryColor} />
          {view === "front" && (
            <>
              <line x1="150" y1="60" x2="150" y2="130" stroke="#fff" strokeWidth="2" strokeDasharray="3 2" />
              <path d="M 85,75 C 105,75 115,95 115,105" stroke="#fff" strokeWidth="1.5" fill="none" />
              <path d="M 215,75 C 195,75 185,95 185,105" stroke="#fff" strokeWidth="1.5" fill="none" />
              {garment.includes("cargo") && (
                <>
                  <rect x="62" y="140" width="22" height="35" rx="3" fill={accentColor} />
                  <rect x="216" y="140" width="22" height="35" rx="3" fill={accentColor} />
                </>
              )}
            </>
          )}
          {garment.includes("jogger") && (
            <>
              <rect x="70" y={bottomY - 15} width="55" height="15" fill={accentColor} />
              <rect x="175" y={bottomY - 15} width="55" height="15" fill={accentColor} />
            </>
          )}
        </g>
      );
    }

    // 3. SUITS & BLAZERS
    if (
      garment.includes("blazer") || 
      garment.includes("suit") || 
      garment.includes("jacket") || 
      garment.includes("coat") || 
      garment.includes("tuxedo")
    ) {
      return (
        <g stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 80,50 L 120,38 L 180,38 L 220,50 L 255,90 L 235,250 L 65,250 L 45,90 Z" fill={primaryColor} />
          {view === "front" ? (
            <>
              <path d="M 120,38 L 150,120 L 85,90 Z" fill={accentColor} />
              <path d="M 180,38 L 150,120 L 215,90 Z" fill={accentColor} />
              <line x1="150" y1="120" x2="150" y2="250" stroke="#fff" strokeWidth="2" />
              <rect x="85" y="170" width="40" height="10" rx="1" fill="#222" />
              <rect x="175" y="170" width="40" height="10" rx="1" fill="#222" />
              <circle cx="150" cy="155" r="3" fill={accentColor} />
            </>
          ) : (
            <line x1="150" y1="38" x2="150" y2="250" stroke="#fff" strokeWidth="1.5" strokeDasharray="4 2" />
          )}
          <path d="M 45,90 L 25,210 L 60,215 L 75,100" fill={primaryColor} />
          <path d="M 255,90 L 275,210 L 240,215 L 225,100" fill={primaryColor} />
        </g>
      );
    }

    // 4. DRESSES & BLOUSES
    if (
      garment.includes("dress") || 
      garment.includes("gown") || 
      garment.includes("frock") || 
      garment.includes("blouse") || 
      garment.includes("crop")
    ) {
      const isFullDress = garment.includes("dress") || garment.includes("gown") || garment.includes("frock");
      return (
        <g stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 105,45 Q 150,65 195,45 L 210,75 L 185,130 L 115,130 L 90,75 Z" fill={primaryColor} />
          <rect x="115" y="130" width="70" height="12" fill={accentColor} />
          {isFullDress ? (
            <path d="M 115,142 L 50,275 Q 150,290 250,275 L 185,142 Z" fill={primaryColor} />
          ) : (
            view === "front" && (
              <>
                <line x1="130" y1="75" x2="130" y2="130" stroke="#fff" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="170" y1="75" x2="170" y2="130" stroke="#fff" strokeWidth="1.5" strokeDasharray="3 2" />
              </>
            )
          )}
        </g>
      );
    }

    // 5. HOODIES & SWEATSHIRTS
    if (garment.includes("hoodie") || garment.includes("sweatshirt") || garment.includes("sweater")) {
      return (
        <g stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 80,70 L 110,50 L 190,50 L 220,70 L 265,130 L 230,150 L 210,120 L 210,240 L 90,240 L 90,120 L 70,150 L 35,130 Z" fill={primaryColor} />
          {garment.includes("hoodie") && (
            <path d="M 110,50 C 110,10 190,10 190,50 C 170,35 130,35 110,50 Z" fill={view === "front" ? "#222" : primaryColor} />
          )}
          {garment.includes("hoodie") && view === "front" && (
            <path d="M 110,175 L 190,175 L 200,230 L 100,230 Z" fill={primaryColor} stroke="#fff" strokeWidth="1.5" />
          )}
          <rect x="90" y="230" width="120" height="15" fill={accentColor} />
          <rect x="245" y="120" width="20" height="15" fill={accentColor} />
          <rect x="35" y="120" width="20" height="15" fill={accentColor} />
        </g>
      );
    }

    // 6. DEFAULT TOPS & TEES
    const isTank = garment.includes("tank");
    const isPolo = garment.includes("polo");
    const isShirt = garment.includes("shirt") && !garment.includes("t-shirt");

    return (
      <g stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {isPolo || isShirt ? (
          <path d="M 120,45 L 110,60 L 150,60 L 190,60 L 180,45 Z" fill={accentColor} />
        ) : (
          <path d="M 115,45 Q 150,65 185,45" fill="none" stroke="#fff" strokeWidth="3" />
        )}

        {isTank ? (
          <path d="M 115,45 L 125,85 L 100,250 L 200,250 L 175,85 L 185,45 Z" fill={primaryColor} />
        ) : (
          <path d="M 80,60 L 115,45 L 185,45 L 220,60 L 265,110 L 235,135 L 210,110 L 210,250 L 90,250 L 90,110 L 65,135 L 35,110 Z" fill={primaryColor} />
        )}

        {view === "front" && (isPolo || isShirt || garment.includes("henley")) && (
          <>
            <line x1="150" y1="60" x2="150" y2={isShirt ? "250" : "130"} stroke="#fff" strokeWidth="2" strokeDasharray="3 2" />
            <circle cx="150" cy="80" r="2.5" fill={accentColor} />
            <circle cx="150" cy="105" r="2.5" fill={accentColor} />
            {isShirt && <circle cx="150" cy="130" r="2.5" fill={accentColor} />}
          </>
        )}
      </g>
    );
  };

  return (
    <svg viewBox="0 0 300 300" style={{ width: "100%", maxHeight: "300px" }}>
      {renderPaths()}
    </svg>
  );
}

// ============================================================================
// MAIN OUTPUT STUDIO COMPONENT
// ============================================================================
export default function OutputStudio({ designData: propData }) {
  const navigate = useNavigate();
  const location = useLocation();

  const specs = propData || location.state?.designData || {
    gender: "Men's Wear",
    garment: "Formal Trousers",
    fit: "Tailored Slim Fit",
    color: "#1e293b",
    accentColor: "#d4af37",
    fabric: "Super 120s Wool",
    pattern: "Solid",
    collar: "N/A",
    sleeve: "N/A",
    length: "Regular",
    closure: "Zip Fly & Hook",
    details: ["Single Pleat", "French Crown Pocket", "Side Adjusters"],
    style: "Quiet Luxury",
    occasion: "Formal",
    budget: "₹4,500",
    prompt: "Tailored quiet luxury trousers in midnight slate wool with custom side adjusters",
    styleNumber: "TH-2026-283"
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadCAD = (format) => {
    const filename = `${specs.styleNumber}-CAD-Pattern.${format.toLowerCase()}`;
    const dummyContent = `ATELIER TAILOR STUDIO - CAD PATTERN (${format})\nStyle: ${specs.styleNumber}\nGarment: ${specs.garment}\nCategory: ${specs.gender}`;
    
    const element = document.createElement("a");
    const file = new Blob([dummyContent], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div style={{ backgroundColor: "#08080c", minHeight: "100vh", color: "#f3f4f6", fontFamily: "'Inter', sans-serif" }}>
      
      {/* PRINT-SPECIFIC CSS RULES */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background-color: #fff !important; color: #000 !important; }
          div { background-color: transparent !important; color: #000 !important; border-color: #ccc !important; boxShadow: none !important; }
        }
      `}</style>

      {/* TOP HEADER */}
      <header className="no-print" style={{ height: "65px", backgroundColor: "#0f0f17", borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button onClick={() => navigate("/designer")} style={{ background: "#181824", border: "1px solid rgba(255,255,255,0.1)", color: "#ccc", padding: "8px 14px", borderRadius: "8px", fontSize: "0.78rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
            <ArrowLeft size={14} /> Back to Spec
          </button>
          <div>
            <h1 style={{ margin: 0, fontSize: "1.1rem", fontWeight: "800", color: "#fff", letterSpacing: "0.05em" }}>
              AI OUTPUT STUDIO & TECH PACK
            </h1>
            <span style={{ fontSize: "0.80rem", color: "#D4AF37" }}>
              STYLE ID : {specs.styleNumber} | {specs.gender} • {specs.garment} ({specs.fit})
            </span>
          </div>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={handlePrint} style={{ backgroundColor: "#1c1c2b", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "8px 16px", borderRadius: "8px", fontSize: "0.78rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
            <Printer size={14} /> Print
          </button>
          <button onClick={handlePrint} style={{ backgroundColor: "#D4AF37", border: "none", color: "#000", fontWeight: "700", padding: "8px 18px", borderRadius: "8px", fontSize: "0.78rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
            <Download size={14} /> Export Full Tech Pack (PDF)
          </button>
        </div>
      </header>

      {/* MAIN STUDIO CONTENT */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "24px", padding: "24px" }}>
        
        {/* LEFT COLUMN: TECH PACK SHEET & MEASUREMENTS */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          
          <div style={{ backgroundColor: "#ffffff", borderRadius: "16px", padding: "32px", color: "#111", boxShadow: "0 20px 40px rgba(0,0,0,0.5)", border: "2px solid #D4AF37", position: "relative" }}>
            
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "2px solid #111", paddingBottom: "12px", marginBottom: "24px" }}>
              <div>
                <span style={{ fontSize: "0.7rem", fontWeight: "900", letterSpacing: "0.15em", color: "#888" }}>ATELIER TAILOR STUDIO</span>
                <h2 style={{ margin: 0, fontSize: "1.3rem", fontWeight: "900", textTransform: "uppercase" }}>{specs.garment} SPECIFICATION SHEET</h2>
              </div>
              <div style={{ textAlign: "right", fontSize: "0.90rem" }}>
                <div><strong>FIT:</strong> {specs.fit}</div>
                <div><strong>FABRIC:</strong> {specs.fabric}</div>
                <div><strong>STYLE:</strong> {specs.style}</div>
              </div>
            </div>

            <div style={{ backgroundColor: "#fafafa", border: "1px dashed #ccc", borderRadius: "12px", padding: "40px 20px", minHeight: "420px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <div style={{ textAlign: "center", position: "relative" }}>
                <span style={{ position: "absolute", top: "-20px", left: "50%", transform: "translateX(-50%)", fontSize: "0.7rem", fontWeight: "800", color: "#666" }}>BACK VIEW</span>
                <DynamicGarmentVector specs={specs} view="back" />
              </div>
              <div style={{ textAlign: "center", position: "relative" }}>
                <span style={{ position: "absolute", top: "-20px", left: "50%", transform: "translateX(-50%)", fontSize: "0.7rem", fontWeight: "800", color: "#666" }}>FRONT VIEW</span>
                <DynamicGarmentVector specs={specs} view="front" />
              </div>
            </div>

            <div style={{ marginTop: "24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", fontSize: "0.75rem", borderTop: "1px solid #e5e7eb", paddingTop: "16px" }}>
              <div>
                <strong style={{ display: "block", marginBottom: "8px", textTransform: "uppercase" }}>Selected Color Palette</strong>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "4px", backgroundColor: specs.color, border: "1px solid #000" }}></span>
                    <span>Primary: <strong>{specs.color}</strong></span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "4px", backgroundColor: specs.accentColor, border: "1px solid #000" }}></span>
                    <span>Accent: <strong>{specs.accentColor}</strong></span>
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor: "#fff9e6", border: "1px dashed #d4af37", padding: "10px", borderRadius: "8px" }}>
                <strong>Production Notes:</strong>
                <p style={{ margin: "4px 0 0 0", color: "#555" }}>
                  {specs.prompt || `Custom ${specs.style} ${specs.garment} crafted in high quality ${specs.fabric}.`}
                </p>
              </div>
            </div>

          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
            <div style={{ backgroundColor: "#0f0f17", borderRadius: "12px", padding: "20px", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                <h3 style={{ margin: 0, fontSize: "0.9rem", color: "#D4AF37", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Scissors size={16} /> TAILOR SPEC SHEET (CM)
                </h3>
              </div>
              <table style={{ width: "100%", fontSize: "0.78rem", borderCollapse: "collapse", color: "#ccc" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", textTransform: "uppercase", fontSize: "0.7rem", color: "#777" }}>
                    <th style={{ textAlign: "left", paddingBottom: "8px" }}>Point of Measure</th>
                    <th style={{ textAlign: "right", paddingBottom: "8px" }}>S</th>
                    <th style={{ textAlign: "right", paddingBottom: "8px" }}>M</th>
                    <th style={{ textAlign: "right", paddingBottom: "8px" }}>L</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <td style={{ padding: "8px 0" }}>Chest / Waist Circumference</td>
                    <td style={{ textAlign: "right" }}>82</td>
                    <td style={{ textAlign: "right", color: "#D4AF37", fontWeight: "700" }}>90</td>
                    <td style={{ textAlign: "right" }}>98</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <td style={{ padding: "8px 0" }}>Garment Outseam / Length</td>
                    <td style={{ textAlign: "right" }}>98</td>
                    <td style={{ textAlign: "right", color: "#D4AF37", fontWeight: "700" }}>102</td>
                    <td style={{ textAlign: "right" }}>106</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <td style={{ padding: "8px 0" }}>Hip / Thigh Width</td>
                    <td style={{ textAlign: "right" }}>54</td>
                    <td style={{ textAlign: "right", color: "#D4AF37", fontWeight: "700" }}>58</td>
                    <td style={{ textAlign: "right" }}>62</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "8px 0" }}>Leg Opening / Hem Circumference</td>
                    <td style={{ textAlign: "right" }}>34</td>
                    <td style={{ textAlign: "right", color: "#D4AF37", fontWeight: "700" }}>36</td>
                    <td style={{ textAlign: "right" }}>38</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ backgroundColor: "#0f0f17", borderRadius: "12px", padding: "20px", border: "1px solid rgba(255,255,255,0.08)" }}>
              <h3 style={{ margin: "0 0 14px 0", fontSize: "0.9rem", color: "#D4AF37", display: "flex", alignItems: "center", gap: "6px" }}>
                <DollarSign size={16} /> PRODUCTION BREAKDOWN
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.8rem", color: "#aaa" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Fabric ({specs.fabric}):</span>
                  <strong style={{ color: "#fff" }}>₹1,800</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Labour & Stitching:</span>
                  <strong style={{ color: "#fff" }}>₹850</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Embroidery & Trims:</span>
                  <strong style={{ color: "#fff" }}>₹350</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "8px", marginTop: "4px" }}>
                  <span>Estimated Total Cost:</span>
                  <strong style={{ color: "#D4AF37", fontSize: "0.95rem" }}>₹3,000</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Rec. Retail Price:</span>
                  <strong style={{ color: "#22c55e", fontSize: "0.95rem" }}>{specs.budget}</strong>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: SPECS & EXPORTS */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          
          <div style={{ backgroundColor: "#0f0f17", borderRadius: "12px", padding: "20px", border: "1px solid rgba(255,255,255,0.08)" }}>
            <h3 style={{ margin: "0 0 16px 0", fontSize: "0.95rem", color: "#fff", display: "flex", alignItems: "center", gap: "8px" }}>
              <Layers size={16} color="#D4AF37" /> SELECTED OUTFIT SPECS
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.8rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "6px" }}>
                <span style={{ color: "#777" }}>Category:</span>
                <span style={{ fontWeight: "700", color: "#fff" }}>{specs.gender} / {specs.garment}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "6px" }}>
                <span style={{ color: "#777" }}>Garment Fit:</span>
                <span style={{ fontWeight: "700", color: "#D4AF37" }}>{specs.fit}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "6px" }}>
                <span style={{ color: "#777" }}>Fabric:</span>
                <span style={{ fontWeight: "700", color: "#fff" }}>{specs.fabric}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "6px" }}>
                <span style={{ color: "#777" }}>Style & Occasion:</span>
                <span style={{ fontWeight: "700", color: "#fff" }}>{specs.style} ({specs.occasion})</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "6px" }}>
                <span style={{ color: "#777" }}>Closure:</span>
                <span style={{ fontWeight: "700", color: "#fff" }}>{specs.closure}</span>
              </div>
              {specs.details && specs.details.length > 0 && (
                <div>
                  <span style={{ color: "#777", display: "block", marginBottom: "4px" }}>Details & Accents:</span>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {specs.details.map((d, i) => (
                      <span key={i} style={{ backgroundColor: "rgba(212, 175, 55, 0.15)", color: "#F3E5AB", padding: "3px 8px", borderRadius: "4px", fontSize: "0.72rem" }}>
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div style={{ backgroundColor: "#0f0f17", borderRadius: "12px", padding: "20px", border: "1px solid rgba(255,255,255,0.08)" }}>
            <h3 style={{ margin: "0 0 12px 0", fontSize: "0.9rem", color: "#fff", display: "flex", alignItems: "center", gap: "8px" }}>
              <Layers3 size={16} color="#D4AF37" /> CAD PATTERN GENERATOR
            </h3>
            <p style={{ fontSize: "0.75rem", color: "#888", marginBottom: "14px" }}>
              Ready 2D CAD cutting pattern pieces (Front, Back, Hood, Sleeve, Cuff) formatted for plotter printing.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              <button onClick={() => handleDownloadCAD("DXF")} style={{ padding: "8px", backgroundColor: "#181824", border: "1px solid rgba(255,255,255,0.1)", color: "#ccc", borderRadius: "6px", fontSize: "0.75rem", cursor: "pointer" }}>
                Download DXF
              </button>
              <button onClick={() => handleDownloadCAD("SVG")} style={{ padding: "8px", backgroundColor: "#181824", border: "1px solid rgba(255,255,255,0.1)", color: "#ccc", borderRadius: "6px", fontSize: "0.75rem", cursor: "pointer" }}>
                Download SVG
              </button>
            </div>
          </div>

          <div style={{ backgroundColor: "rgba(34, 197, 94, 0.05)", borderRadius: "12px", padding: "18px", border: "1px solid rgba(34, 197, 94, 0.2)" }}>
            <h4 style={{ margin: "0 0 10px 0", color: "#22c55e", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "6px" }}>
              <CheckCircle2 size={16} /> MANUFACTURING CHECKLIST
            </h4>
            <div style={{ fontSize: "0.75rem", color: "#aaa", display: "flex", flexDirection: "column", gap: "6px" }}>
              <div>✓ Measurements Specs Validated</div>
              <div>✓ Color Hex Code Matched</div>
              <div>✓ Fabric Consumption Calculated</div>
              <div>✓ Vector Graphics Formatted</div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}