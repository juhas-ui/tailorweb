import React from "react";
import { useDesign } from "../context/DesignContext";
import { ArrowRight, UserCheck, Layers, Shirt, Sliders, Sparkles } from "lucide-react";

export default function Workspace() {
  const { designData, updateDesignData, nextPage } = useDesign();

  const genders = ["Men", "Women", "Kids", "Unisex", "Plus Size", "Adaptive"];
  const categories = ["Streetwear & Casual", "Formal & Tailored", "Athleisure & Sportswear", "Luxury & Haute Couture", "Outerwear & Jackets", "Ethnic & Traditional"];
  const garments = ["Hoodie & Sweatshirt", "Oversized T-Shirt", "Tailored Blazer", "5-Panel Flat Hat", "Cargo Trousers", "Cycling Jersey", "Denim Jacket", "Evening Gown"];
  const fits = ["Oversized Fit", "Slim Fit", "Regular Fit", "Boxy Crop", "Relaxed Fit", "Custom Tailored"];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "calc(100vh - 70px)", backgroundColor: "#0b0c10" }}>
      {/* LEFT SIDE: INPUT FORM */}
      <div style={{ padding: "40px", borderRight: "1px solid rgba(255,255,255,0.08)", overflowY: "auto" }}>
        <div style={{ marginBottom: "28px" }}>
          <span style={{ fontSize: "0.75rem", color: "#D4AF37", fontWeight: "800", letterSpacing: "0.15em", textTransform: "uppercase" }}>STEP 01 OF 03</span>
          <h2 style={{ fontSize: "1.8rem", color: "#fff", fontWeight: "800", margin: "6px 0 8px 0" }}>Workspace & Garment Setup</h2>
          <p style={{ color: "#9aa0a6", fontSize: "0.88rem" }}>Define the core demographic, category, and structural base for your custom AI fashion piece.</p>
        </div>

        {/* 1. GENDER / DEMOGRAPHIC */}
        <div style={{ marginBottom: "28px" }}>
          <label style={{ color: "#e5e7eb", fontSize: "0.85rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <UserCheck size={16} color="#D4AF37" /> DEMOGRAPHIC & GENDER
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
            {genders.map((g) => (
              <button
                key={g}
                onClick={() => updateDesignData({ gender: g })}
                style={{
                  padding: "12px",
                  borderRadius: "8px",
                  backgroundColor: designData.gender === g ? "#D4AF37" : "#161822",
                  color: designData.gender === g ? "#000" : "#ccc",
                  border: designData.gender === g ? "none" : "1px solid rgba(255,255,255,0.1)",
                  fontWeight: "700",
                  fontSize: "0.82rem",
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* 2. CATEGORY */}
        <div style={{ marginBottom: "28px" }}>
          <label style={{ color: "#e5e7eb", fontSize: "0.85rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <Layers size={16} color="#D4AF37" /> APPAREL CATEGORY
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => updateDesignData({ category: cat })}
                style={{
                  padding: "12px",
                  borderRadius: "8px",
                  backgroundColor: designData.category === cat ? "rgba(212, 175, 55, 0.15)" : "#161822",
                  color: designData.category === cat ? "#D4AF37" : "#ccc",
                  border: designData.category === cat ? "1px solid #D4AF37" : "1px solid rgba(255,255,255,0.1)",
                  fontWeight: "600",
                  fontSize: "0.8rem",
                  cursor: "pointer",
                  textAlign: "left"
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3. GARMENT TYPE */}
        <div style={{ marginBottom: "28px" }}>
          <label style={{ color: "#e5e7eb", fontSize: "0.85rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <Shirt size={16} color="#D4AF37" /> GARMENT ARCHITECTURE
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
            {garments.map((item) => (
              <button
                key={item}
                onClick={() => updateDesignData({ garment: item })}
                style={{
                  padding: "12px",
                  borderRadius: "8px",
                  backgroundColor: designData.garment === item ? "#D4AF37" : "#161822",
                  color: designData.garment === item ? "#000" : "#ccc",
                  border: designData.garment === item ? "none" : "1px solid rgba(255,255,255,0.08)",
                  fontWeight: "700",
                  fontSize: "0.82rem",
                  cursor: "pointer"
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* 4. SILHOUETTE & FIT */}
        <div style={{ marginBottom: "32px" }}>
          <label style={{ color: "#e5e7eb", fontSize: "0.85rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <Sliders size={16} color="#D4AF37" /> FIT & SILHOUETTE
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
            {fits.map((f) => (
              <button
                key={f}
                onClick={() => updateDesignData({ fit: f })}
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  backgroundColor: designData.fit === f ? "rgba(255,255,255,0.15)" : "#161822",
                  color: designData.fit === f ? "#fff" : "#888",
                  border: "1px solid rgba(255,255,255,0.08)",
                  fontSize: "0.78rem",
                  cursor: "pointer"
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* NEXT STEP BUTTON */}
        <button
          onClick={nextPage}
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "10px",
            backgroundColor: "#D4AF37",
            color: "#000",
            fontWeight: "900",
            fontSize: "0.95rem",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            letterSpacing: "0.05em"
          }}
        >
          NEXT: VISION & AI SKETCH STUDIO <ArrowRight size={18} />
        </button>
      </div>

      {/* RIGHT SIDE: ANIMATED VIDEO / VISUALIZER PANEL */}
      <div style={{ padding: "40px", backgroundColor: "#07080b", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
        
        {/* TOP STATUS BADGE */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 10 }}>
          <span style={{ backgroundColor: "rgba(212, 175, 55, 0.2)", color: "#D4AF37", padding: "6px 14px", borderRadius: "20px", fontSize: "0.75rem", fontWeight: "800", border: "1px solid rgba(212, 175, 55, 0.4)", display: "flex", alignItems: "center", gap: "6px" }}>
            <Sparkles size={14} /> LIVE AI STUDIO VISUALIZER
          </span>
          <span style={{ color: "#777", fontSize: "0.78rem" }}>3D RUNWAY RENDER v2.6</span>
        </div>

        {/* CENTER ANIMATED LOOP SIMULATION */}
        <div style={{ position: "relative", flex: 1, margin: "30px 0", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", background: "radial-gradient(circle at center, #1e202e 0%, #08090d 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          
          {/* Animated Glowing Grid lines in background */}
          <div style={{ position: "absolute", width: "100%", height: "100%", opacity: 0.15, backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>

          {/* Dynamic 3D Garment Wireframe / Render Box */}
          <div style={{ textAlign: "center", zIndex: 5, padding: "20px" }}>
            <div style={{ width: "140px", height: "140px", margin: "0 auto 20px auto", borderRadius: "50%", border: "2px dashed #D4AF37", display: "flex", alignItems: "center", justifyContent: "center", animation: "spin 20s linear infinite" }}>
              <Shirt size={64} color="#D4AF37" />
            </div>
            <h3 style={{ color: "#fff", margin: "0 0 6px 0", fontSize: "1.2rem" }}>{designData.garment} ({designData.fit})</h3>
            <p style={{ color: "#888", fontSize: "0.82rem", margin: 0 }}>Target Demographic: <strong style={{ color: "#D4AF37" }}>{designData.gender}</strong></p>
          </div>

        </div>

        {/* BOTTOM SELECTION LIVE MATRIX */}
        <div style={{ backgroundColor: "#12141d", padding: "18px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.08)", zIndex: 10 }}>
          <span style={{ fontSize: "0.7rem", color: "#666", fontWeight: "800", letterSpacing: "0.1em" }}>ACTIVE BLUEPRINT CONFIGURATION</span>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", marginTop: "10px", fontSize: "0.78rem" }}>
            <div><span style={{ color: "#888" }}>Category:</span> <div style={{ color: "#fff", fontWeight: "700" }}>{designData.category}</div></div>
            <div><span style={{ color: "#888" }}>Garment:</span> <div style={{ color: "#fff", fontWeight: "700" }}>{designData.garment}</div></div>
            <div><span style={{ color: "#888" }}>Silhouette:</span> <div style={{ color: "#D4AF37", fontWeight: "700" }}>{designData.fit}</div></div>
          </div>
        </div>

      </div>
    </div>
  );
}