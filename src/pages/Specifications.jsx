import React from "react";
import { useDesign } from "../context/DesignContext";
import { ArrowLeft, Sparkles, Palette, Scissors, Layers, Tag, DollarSign, CheckCircle2 } from "lucide-react";

export default function Specifications() {
  const { designData, updateDesignData, nextPage, prevPage } = useDesign();

  const fabrics = ["350 GSM Heavyweight Cotton Fleece", "100% Organic Ring-Spun Cotton", "Japanese Raw Denim", "Silk Satin Blend", "Technical Waterproof Nylon", "Merino Wool Knit"];
  const colors = [
    { name: "Emerald Green", hex: "#00a86b" },
    { name: "Carbon Black", hex: "#111827" },
    { name: "Off White", hex: "#f3f4f6" },
    { name: "Navy Blue", hex: "#1e3a8a" },
    { name: "Crimson Red", hex: "#991b1b" },
    { name: "Mustard Gold", hex: "#facc15" }
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", minHeight: "calc(100vh - 70px)", backgroundColor: "#0b0c10" }}>
      
      {/* LEFT SIDE: 18-PART TECHNICAL FORM */}
      <div style={{ padding: "40px", borderRight: "1px solid rgba(255,255,255,0.08)", overflowY: "auto" }}>
        
        <div style={{ marginBottom: "28px" }}>
          <span style={{ fontSize: "0.75rem", color: "#D4AF37", fontWeight: "800", letterSpacing: "0.15em", textTransform: "uppercase" }}>STEP 03 OF 03</span>
          <h2 style={{ fontSize: "1.8rem", color: "#fff", fontWeight: "800", margin: "6px 0 8px 0" }}>18-Part Technical Specifications</h2>
          <p style={{ color: "#9aa0a6", fontSize: "0.88rem" }}>Configure exact manufacturing specifications, fabric swatches, colors, hardware trims, and target pricing.</p>
        </div>

        {/* 1. COLOR SELECTION */}
        <div style={{ marginBottom: "28px" }}>
          <label style={{ color: "#e5e7eb", fontSize: "0.85rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <Palette size={16} color="#D4AF37" /> PRIMARY GARMENT COLOR
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
            {colors.map((c) => (
              <button
                key={c.name}
                onClick={() => updateDesignData({ primaryColor: c.hex })}
                style={{
                  padding: "10px",
                  borderRadius: "8px",
                  backgroundColor: "#161822",
                  color: "#fff",
                  border: designData.primaryColor === c.hex ? "2px solid #D4AF37" : "1px solid rgba(255,255,255,0.1)",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  cursor: "pointer",
                  fontSize: "0.78rem"
                }}
              >
                <span style={{ width: "16px", height: "16px", borderRadius: "50%", backgroundColor: c.hex, border: "1px solid #fff" }}></span>
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* 2. FABRIC COMPOSITION */}
        <div style={{ marginBottom: "28px" }}>
          <label style={{ color: "#e5e7eb", fontSize: "0.85rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <Layers size={16} color="#D4AF37" /> FABRIC & MATERIAL SPECIFICATION
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
            {fabrics.map((f) => (
              <button
                key={f}
                onClick={() => updateDesignData({ fabric: f })}
                style={{
                  padding: "12px",
                  borderRadius: "8px",
                  backgroundColor: designData.fabric === f ? "#D4AF37" : "#161822",
                  color: designData.fabric === f ? "#000" : "#ccc",
                  border: "none",
                  fontWeight: "700",
                  fontSize: "0.78rem",
                  textAlign: "left",
                  cursor: "pointer"
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* 3. CLOSURE & HARDWARE */}
        <div style={{ marginBottom: "28px" }}>
          <label style={{ color: "#e5e7eb", fontSize: "0.85rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <Scissors size={16} color="#D4AF37" /> CLOSURES & HARDWARE TRIMS
          </label>
          <input
            type="text"
            value={designData.closure}
            onChange={(e) => updateDesignData({ closure: e.target.value })}
            style={{
              width: "100%",
              backgroundColor: "#161822",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "8px",
              padding: "12px",
              color: "#fff",
              fontSize: "0.85rem"
            }}
          />
        </div>

        {/* 4. BUDGET TARGET */}
        <div style={{ marginBottom: "32px" }}>
          <label style={{ color: "#e5e7eb", fontSize: "0.85rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <DollarSign size={16} color="#D4AF37" /> TARGET RETAIL PRICE / BUDGET
          </label>
          <input
            type="text"
            value={designData.budget}
            onChange={(e) => updateDesignData({ budget: e.target.value })}
            style={{
              width: "100%",
              backgroundColor: "#161822",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "8px",
              padding: "12px",
              color: "#fff",
              fontSize: "0.85rem"
            }}
          />
        </div>

        {/* BACK BUTTON */}
        <button
          onClick={prevPage}
          style={{
            padding: "14px 24px",
            borderRadius: "8px",
            backgroundColor: "#161822",
            color: "#ccc",
            fontWeight: "700",
            border: "1px solid rgba(255,255,255,0.1)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}
        >
          <ArrowLeft size={16} /> BACK TO VISION STUDIO
        </button>

      </div>

      {/* RIGHT SIDE: STICKY SUMMARY & GENERATE OUTPUT STUDIO CTA */}
      <div style={{ padding: "40px", backgroundColor: "#07080b", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "sticky", top: "70px", height: "calc(100vh - 70px)" }}>
        
        <div>
          <h3 style={{ color: "#fff", margin: "0 0 16px 0", fontSize: "1.1rem", display: "flex", alignItems: "center", gap: "8px" }}>
            <Tag size={18} color="#D4AF37" /> COMPLETE DESIGN SUMMARY
          </h3>

          <div style={{ backgroundColor: "#11131c", borderRadius: "12px", padding: "20px", border: "1px solid rgba(255,255,255,0.08)", fontSize: "0.82rem", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#777" }}>Gender / Fit:</span>
              <strong style={{ color: "#fff" }}>{designData.gender} ({designData.fit})</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#777" }}>Garment Type:</span>
              <strong style={{ color: "#fff" }}>{designData.garment}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#777" }}>Primary Fabric:</span>
              <strong style={{ color: "#D4AF37" }}>{designData.fabric}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#777" }}>Color Hex:</span>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: designData.primaryColor }}></span>
                <strong style={{ color: "#fff" }}>{designData.primaryColor}</strong>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#777" }}>Target Budget:</span>
              <strong style={{ color: "#22c55e" }}>{designData.budget}</strong>
            </div>
          </div>
        </div>

        {/* GENERATE AI OUTPUT STUDIO BUTTON (TRIGGERS FULL SCREEN PAGE 4) */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#22c55e", fontSize: "0.78rem", marginBottom: "12px" }}>
            <CheckCircle2 size={16} /> All 18 Technical Parameters Validated
          </div>
          <button
            onClick={nextPage}
            style={{
              width: "100%",
              padding: "18px",
              borderRadius: "12px",
              backgroundColor: "#D4AF37",
              color: "#000",
              fontWeight: "900",
              fontSize: "1rem",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              boxShadow: "0 10px 30px rgba(212, 175, 55, 0.3)"
            }}
          >
            <Sparkles size={20} /> GENERATE AI OUTPUT STUDIO & TECH PACK
          </button>
        </div>

      </div>

    </div>
  );
}
