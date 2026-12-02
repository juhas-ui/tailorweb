import React, { createContext, useContext, useState } from "react";

const DesignContext = createContext();

export const DesignProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState(1);
  
  const [designData, setDesignData] = useState({
    // Page 1: Workspace
    gender: "Men",
    category: "Streetwear & Casual",
    garment: "Hoodie & Sweatshirt",
    fit: "Oversized Fit",
    targetAge: "18-30",
    
    // Page 2: Vision Studio
    referenceImage: null,
    aiPrompt: "Oversized emerald green streetwear hoodie with contrast carbon chest print, heavy ribs and kangaroo pocket",
    sketchStyle: "2D Flat Vector Tech",
    voiceActive: false,
    promptHistory: [
      "Oversized emerald green streetwear hoodie with contrast print",
      "Add heavyweight 350 GSM cotton fleece texture"
    ],

    // Page 3: Detailed Specifications
    primaryColor: "#00a86b", // Emerald Green from Dribbble image
    secondaryColor: "#111827",
    accentColor: "#facc15", // Carbon Yellow accent
    fabric: "350 GSM Heavyweight Cotton Fleece",
    lining: "Brushed Microfleece",
    neckline: "Double Layer Hood",
    sleeve: "Drop Shoulder Full Sleeve",
    closure: "Drawstring & Ribbed Hem",
    pockets: "Front Kangaroo Pocket",
    trims: "Custom Woven Tag & Metal Aglets",
    graphicPlacement: "Chest 'CARBON' Print & Lower Patch",
    budget: "₹3,500 ($45)",
    productionUnits: 500,

    // Generated Outputs & Specs
    styleNumber: "TH-2026-CARBON-01",
    techPackReady: true
  });

  const updateDesignData = (fields) => {
    setDesignData((prev) => ({ ...prev, ...fields }));
  };

  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, 4));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  return (
    <DesignContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        nextPage,
        prevPage,
        designData,
        updateDesignData
      }}
    >
      {children}
    </DesignContext.Provider>
  );
};

export const useDesign = () => useContext(DesignContext);