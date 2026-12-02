import React, { useState, useMemo } from "react";
import { 
  ArrowLeft, Download, Share2, Layers, Scissors, 
  Ruler, FileText, CheckCircle2, RefreshCw, Printer, Sparkles, Cpu, ChevronRight
} from "lucide-react";
import "./AIOutputStudio.css";

// ========================================================
// COMPLETE MULTI-CATEGORY TAILORING DATABASE
// ========================================================
export const GARMENT_DATABASE = {
  // ------------------------------------------------------
  // 👨 MEN'S WEAR
  // ------------------------------------------------------
  "T-SHIRT": {
    category: "MEN'S WEAR",
    style: "ESSENTIAL CREW NECK TEE",
    stitchingCost: 200,
    materials: [
      { fabric: "Cotton Jersey", type: "Main Fabric", meters: 1.3, rate: 220 },
      { fabric: "Rib Knit (Neckband)", type: "Rib Fabric", meters: 0.2, rate: 180 }
    ]
  },
  "OVERSIZED T-SHIRT": {
    category: "MEN'S WEAR",
    style: "STREETWEAR OVERSIZED TEE",
    stitchingCost: 250,
    materials: [
      { fabric: "Cotton Jersey (Heavy GSM)", type: "Main Fabric", meters: 1.6, rate: 280 },
      { fabric: "Rib Knit", type: "Rib Fabric", meters: 0.25, rate: 200 }
    ]
  },
  "POLO T-SHIRT": {
    category: "MEN'S WEAR",
    style: "CLASSIC POLO SHIRT",
    stitchingCost: 350,
    materials: [
      { fabric: "Pique Cotton", type: "Main Fabric", meters: 1.4, rate: 300 },
      { fabric: "Rib Collar", type: "Collar", quantity: "1 Piece", cost: 80 },
      { fabric: "Rib Sleeve Cuffs", type: "Cuffs", quantity: "1 Pair", cost: 60 }
    ]
  },
  "HENLEY": {
    category: "MEN'S WEAR",
    style: "CASUAL HENLEY SHIRT",
    stitchingCost: 300,
    materials: [
      { fabric: "Cotton Jersey", type: "Main Fabric", meters: 1.4, rate: 240 },
      { fabric: "Rib Neck Facing", type: "Facing", meters: 0.2, rate: 180 },
      { fabric: "Placket Interfacing", type: "Fusing", meters: 0.2, rate: 90 }
    ]
  },
  "TANK TOP": {
    category: "MEN'S WEAR",
    style: "ATHLETIC TANK TOP",
    stitchingCost: 150,
    materials: [
      { fabric: "Cotton Jersey", type: "Main Fabric", meters: 1.0, rate: 200 },
      { fabric: "Self Binding Tape", type: "Trim", meters: 0.5, rate: 60 }
    ]
  },
  "CASUAL SHIRT": {
    category: "MEN'S WEAR",
    style: "CASUAL BUTTON-DOWN",
    stitchingCost: 450,
    materials: [
      { fabric: "Cotton / Linen Blend", type: "Main Fabric", meters: 1.8, rate: 350 },
      { fabric: "Collar & Cuff Interfacing", type: "Fusing", meters: 0.4, rate: 100 }
    ]
  },
  "FORMAL SHIRT": {
    category: "MEN'S WEAR",
    style: "EXECUTIVE FORMAL SHIRT",
    stitchingCost: 550,
    materials: [
      { fabric: "Cotton Poplin", type: "Main Fabric", meters: 1.8, rate: 420 },
      { fabric: "Collar & Cuff Fusing", type: "Fusing", meters: 0.4, rate: 120 }
    ]
  },
  "LINEN SHIRT": {
    category: "MEN'S WEAR",
    style: "SUMMER LINEN SHIRT",
    stitchingCost: 500,
    materials: [
      { fabric: "Pure Linen", type: "Main Fabric", meters: 1.8, rate: 650 },
      { fabric: "Soft Collar Fusing", type: "Fusing", meters: 0.3, rate: 100 }
    ]
  },
  "DENIM SHIRT": {
    category: "MEN'S WEAR",
    style: "RUGGED DENIM SHIRT",
    stitchingCost: 600,
    materials: [
      { fabric: "Lightweight Denim (6-8 oz)", type: "Main Fabric", meters: 2.0, rate: 380 },
      { fabric: "Cotton Pocket Lining", type: "Pocket Fabric", meters: 0.3, rate: 90 }
    ]
  },
  "FLANNEL SHIRT": {
    category: "MEN'S WEAR",
    style: "CHECKERED FLANNEL SHIRT",
    stitchingCost: 480,
    materials: [
      { fabric: "Cotton Flannel", type: "Main Fabric", meters: 1.9, rate: 320 },
      { fabric: "Collar Interfacing", type: "Fusing", meters: 0.3, rate: 90 }
    ]
  },
  "CUBAN COLLAR SHIRT": {
    category: "MEN'S WEAR",
    style: "RELAXED CUBAN COLLAR SHIRT",
    stitchingCost: 450,
    materials: [
      { fabric: "Rayon / Viscose", type: "Main Fabric", meters: 1.7, rate: 290 },
      { fabric: "Soft Collar Fusing", type: "Fusing", meters: 0.3, rate: 90 }
    ]
  },
  "MANDARIN COLLAR SHIRT": {
    category: "MEN'S WEAR",
    style: "BANDCOLLAR FORMAL SHIRT",
    stitchingCost: 480,
    materials: [
      { fabric: "Cotton Satin", type: "Main Fabric", meters: 1.8, rate: 380 },
      { fabric: "Band Collar Fusing", type: "Fusing", meters: 0.25, rate: 90 }
    ]
  },
  "HOODIE": {
    category: "MEN'S WEAR",
    style: "OVERSIZED FLEECE HOODIE",
    stitchingCost: 650,
    materials: [
      { fabric: "3-Thread Cotton Fleece", type: "Main Fabric", meters: 2.2, rate: 380 },
      { fabric: "2x2 Rib Knit (Cuff & Hem)", type: "Rib Fabric", meters: 0.5, rate: 240 },
      { fabric: "Jersey Hood Lining", type: "Lining", meters: 0.5, rate: 180 }
    ]
  },
  "SWEATSHIRT": {
    category: "MEN'S WEAR",
    style: "CREWNECK SWEATSHIRT",
    stitchingCost: 500,
    materials: [
      { fabric: "Terry Cotton", type: "Main Fabric", meters: 1.8, rate: 340 },
      { fabric: "Rib Knit Cuffs & Collar", type: "Rib Fabric", meters: 0.4, rate: 220 }
    ]
  },
  "SWEATER": {
    category: "MEN'S WEAR",
    style: "KNITTED WINTER SWEATER",
    stitchingCost: 600,
    materials: [
      { fabric: "Knit Wool / Acrylic Blend", type: "Main Fabric", meters: 1.8, rate: 450 },
      { fabric: "Integrated Rib Trim", type: "Trim", meters: 0.3, rate: 200 }
    ]
  },
  "CARDIGAN": {
    category: "MEN'S WEAR",
    style: "BUTTONED CARDIGAN",
    stitchingCost: 650,
    materials: [
      { fabric: "Knit Fabric", type: "Main Fabric", meters: 2.0, rate: 420 },
      { fabric: "Knit Trim & Placket", type: "Trim", meters: 0.3, rate: 180 },
      { fabric: "Front Buttons", type: "Accessories", quantity: "6 Pcs", cost: 60 }
    ]
  },
  "BLAZER": {
    category: "MEN'S WEAR",
    style: "OLD MONEY TAILORED BLAZER",
    stitchingCost: 1800,
    materials: [
      { fabric: "Suiting Wool / Cotton", type: "Outer Fabric", meters: 2.2, rate: 650 },
      { fabric: "Viscose Inner Lining", type: "Lining", meters: 1.8, rate: 180 },
      { fabric: "Half Canvas Interfacing", type: "Canvas", meters: 0.8, rate: 220 },
      { fabric: "Shoulder Pads", type: "Shoulder Pad", quantity: "1 Pair", cost: 120 },
      { fabric: "Sleeve Head Roll", type: "Sleeve Head", meters: 0.4, rate: 100 }
    ]
  },
  "SUIT JACKET": {
    category: "MEN'S WEAR",
    style: "ITALIAN FORMAL SUIT JACKET",
    stitchingCost: 2500,
    materials: [
      { fabric: "Fine Wool Fabric", type: "Wool", meters: 2.4, rate: 950 },
      { fabric: "Satin Silk Lining", type: "Lining", meters: 2.0, rate: 250 },
      { fabric: "Full Canvas Interfacing", type: "Canvas", meters: 1.2, rate: 350 },
      { fabric: "Melton Collar Felt", type: "Collar Felt", meters: 0.2, rate: 150 },
      { fabric: "Cotton Pocket Fabric", type: "Pocket Fabric", meters: 0.5, rate: 90 }
    ]
  },
  "WEDDING SUIT": {
    category: "MEN'S WEAR",
    style: "THREE-PIECE WEDDING SUIT",
    stitchingCost: 3500,
    materials: [
      { fabric: "Fine Wool Suiting", type: "Wool", meters: 3.2, rate: 1100 },
      { fabric: "Satin Jacquard Lining", type: "Satin", meters: 2.5, rate: 300 },
      { fabric: "Full Horsehair Canvas", type: "Canvas", meters: 1.5, rate: 380 },
      { fabric: "Pocket Lining & Trims", type: "Pocket Fabric", meters: 0.6, rate: 120 }
    ]
  },
  "WAISTCOAT": {
    category: "MEN'S WEAR",
    style: "FORMAL WAISTCOAT VEST",
    stitchingCost: 800,
    materials: [
      { fabric: "Suiting Fabric", type: "Main Fabric", meters: 1.0, rate: 600 },
      { fabric: "Satin Backing Panel", type: "Satin Back", meters: 0.8, rate: 220 },
      { fabric: "Inner Lining", type: "Lining", meters: 0.8, rate: 150 }
    ]
  },
  "LEATHER JACKET": {
    category: "MEN'S WEAR",
    style: "LEATHER BIKER JACKET",
    stitchingCost: 3000,
    materials: [
      { fabric: "Genuine / Lambskin Leather", type: "Leather", meters: 2.5, rate: 1500 },
      { fabric: "Polyester Lining", type: "Lining", meters: 1.8, rate: 160 },
      { fabric: "Heavy Duty Zipper Set", type: "Zipper", quantity: "1 Set", cost: 250 },
      { fabric: "Interfacing", type: "Interfacing", meters: 0.8, rate: 180 },
      { fabric: "Pocket Fabric", type: "Pocket Fabric", meters: 0.4, rate: 90 }
    ]
  },
  "BOMBER JACKET": {
    category: "MEN'S WEAR",
    style: "CLASSIC BOMBER JACKET",
    stitchingCost: 1200,
    materials: [
      { fabric: "High-Density Nylon Shell", type: "Nylon", meters: 2.0, rate: 380 },
      { fabric: "Heavy Rib Knit (Collar/Cuff)", type: "Rib", meters: 0.6, rate: 250 },
      { fabric: "Quilted Polyester Lining", type: "Lining", meters: 1.8, rate: 220 },
      { fabric: "Front Zipper & Snaps", type: "Zipper", quantity: "1 Set", cost: 150 }
    ]
  },
  "DENIM JACKET": {
    category: "MEN'S WEAR",
    style: "TRUCKER DENIM JACKET",
    stitchingCost: 1100,
    materials: [
      { fabric: "Heavyweight Denim (12-14 oz)", type: "Main Fabric", meters: 2.2, rate: 420 },
      { fabric: "Cotton Pocket Lining", type: "Pocket Lining", meters: 0.4, rate: 90 }
    ]
  },
  "VARSITY JACKET": {
    category: "MEN'S WEAR",
    style: "HERITAGE VARSITY JACKET",
    stitchingCost: 2200,
    materials: [
      { fabric: "Melton Wool Body", type: "Wool", meters: 1.5, rate: 850 },
      { fabric: "Genuine Leather Sleeves", type: "Leather", meters: 1.2, rate: 1200 },
      { fabric: "Striped Rib Knit Collar/Cuff", type: "Rib", meters: 0.6, rate: 280 },
      { fabric: "Satin Quilted Lining", type: "Lining", meters: 1.8, rate: 220 }
    ]
  },
  "PUFFER JACKET": {
    category: "MEN'S WEAR",
    style: "WINTER PUFFER JACKET",
    stitchingCost: 1800,
    materials: [
      { fabric: "Waterproof Nylon Shell", type: "Nylon", meters: 2.5, rate: 350 },
      { fabric: "Synthetic Polyester Filling", type: "Polyester Filling", meters: 2.5, rate: 200 },
      { fabric: "Taffeta Lining", type: "Lining", meters: 2.2, rate: 160 }
    ]
  },
  "TRENCH COAT": {
    category: "MEN'S WEAR",
    style: "DOUBLE-BREASTED TRENCH COAT",
    stitchingCost: 2800,
    materials: [
      { fabric: "Cotton Gabardine", type: "Main Fabric", meters: 3.5, rate: 650 },
      { fabric: "Plaid Viscose Lining", type: "Lining", meters: 2.8, rate: 220 },
      { fabric: "Full Front Fusing", type: "Fusing", meters: 1.5, rate: 180 }
    ]
  },
  "OVERCOAT": {
    category: "MEN'S WEAR",
    style: "HEAVY WOOL OVERCOAT",
    stitchingCost: 3200,
    materials: [
      { fabric: "Heavy Wool / Cashmere", type: "Wool", meters: 3.5, rate: 1200 },
      { fabric: "Satin Lining", type: "Satin Lining", meters: 3.0, rate: 240 }
    ]
  },
  "SHERWANI": {
    category: "MEN'S WEAR",
    style: "ROYAL EMBROIDERED SHERWANI",
    stitchingCost: 3500,
    materials: [
      { fabric: "Brocade Silk Fabric", type: "Brocade", meters: 4.5, rate: 1100 },
      { fabric: "Satin Inner Lining", type: "Satin", meters: 4.0, rate: 160 },
      { fabric: "Chest Canvas Interfacing", type: "Canvas", meters: 1.0, rate: 280 },
      { fabric: "Shoulder Pads", type: "Shoulder Pad", quantity: "1 Pair", cost: 120 }
    ]
  },

  // ------------------------------------------------------
  // 👩 WOMEN'S WEAR: TOPS
  // ------------------------------------------------------
  "CROP TOP": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "FITTED CROP TOP",
    stitchingCost: 350,
    materials: [
      { fabric: "Cotton Knit / Satin", type: "Cotton", meters: 1.0, rate: 280 },
      { fabric: "Soft Inner Lining", type: "Lining", meters: 0.8, rate: 120 }
    ]
  },
  "WOMENS T-SHIRT": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "CASUAL LADIES TEE",
    stitchingCost: 200,
    materials: [
      { fabric: "Cotton Jersey", type: "Jersey", meters: 1.2, rate: 220 },
      { fabric: "Rib Neckband", type: "Rib", meters: 0.2, rate: 160 }
    ]
  },
  "WOMENS SHIRT": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "TAILORED FORMAL SHIRT",
    stitchingCost: 450,
    materials: [
      { fabric: "Cotton Poplin", type: "Cotton", meters: 1.6, rate: 380 },
      { fabric: "Collar Fusing", type: "Collar Fusing", meters: 0.3, rate: 90 }
    ]
  },
  "BLOUSE": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "DESIGNER SAREE BLOUSE",
    stitchingCost: 650,
    materials: [
      { fabric: "Silk / Brocade Outer", type: "Cotton", meters: 1.0, rate: 450 },
      { fabric: "Pure Cotton Inner Lining", type: "Lining", meters: 1.0, rate: 120 }
    ]
  },
  "WOMENS TANK TOP": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "SUMMER TANK TOP",
    stitchingCost: 180,
    materials: [
      { fabric: "Cotton Jersey", type: "Jersey", meters: 0.9, rate: 200 }
    ]
  },
  "CAMISOLE": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "SILK LACE CAMISOLE",
    stitchingCost: 300,
    materials: [
      { fabric: "Satin Fabric", type: "Satin", meters: 1.0, rate: 320 },
      { fabric: "Lace Trim", type: "Lace", meters: 1.2, rate: 150 }
    ]
  },
  "PEPLUM TOP": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "FLARED PEPLUM TOP",
    stitchingCost: 450,
    materials: [
      { fabric: "Cotton / Rayon", type: "Cotton", meters: 1.8, rate: 280 },
      { fabric: "Soft Cotton Lining", type: "Lining", meters: 1.2, rate: 120 }
    ]
  },
  "TUNIC": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "BOHO RAYON TUNIC",
    stitchingCost: 400,
    materials: [
      { fabric: "Printed Rayon", type: "Rayon", meters: 2.2, rate: 240 },
      { fabric: "Inner Neck Lining", type: "Lining", meters: 0.4, rate: 100 }
    ]
  },
  "WOMENS HOODIE": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "CROPPED FLEECE HOODIE",
    stitchingCost: 550,
    materials: [
      { fabric: "Cotton Fleece", type: "Fleece", meters: 1.8, rate: 360 },
      { fabric: "Rib Cuffs & Hem", type: "Rib", meters: 0.4, rate: 200 }
    ]
  },
  "WOMENS SWEATSHIRT": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "RELAXED SWEATSHIRT",
    stitchingCost: 480,
    materials: [
      { fabric: "Terry Cotton", type: "Terry Cotton", meters: 1.6, rate: 320 },
      { fabric: "Rib Knit Cuffs", type: "Rib", meters: 0.4, rate: 200 }
    ]
  },
  "WOMENS SWEATER": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "KNITTED PULLOVER",
    stitchingCost: 550,
    materials: [
      { fabric: "Soft Knit Fabric", type: "Knit", meters: 1.6, rate: 400 }
    ]
  },
  "WOMENS CARDIGAN": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "OPEN FRONT CARDIGAN",
    stitchingCost: 600,
    materials: [
      { fabric: "Knit Fabric", type: "Knit", meters: 1.8, rate: 420 }
    ]
  },
  "WOMENS BLAZER": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "TAILORED STRUCTURED BLAZER",
    stitchingCost: 1600,
    materials: [
      { fabric: "Suiting Crepe / Wool", type: "Suit Fabric", meters: 2.0, rate: 580 },
      { fabric: "Satin Lining", type: "Lining", meters: 1.6, rate: 180 },
      { fabric: "Chest Canvas Interfacing", type: "Canvas", meters: 0.8, rate: 200 }
    ]
  },
  "WOMENS JACKET": {
    category: "WOMEN'S WEAR (TOPS)",
    style: "DENIM / LEATHER JACKET",
    stitchingCost: 1200,
    materials: [
      { fabric: "Denim or Faux Leather", type: "Denim/Leather", meters: 2.0, rate: 500 },
      { fabric: "Interior Lining", type: "Lining", meters: 1.5, rate: 150 }
    ]
  },

  // ------------------------------------------------------
  // 👩 WOMEN'S WEAR: BOTTOMS
  // ------------------------------------------------------
  "JEANS": {
    category: "WOMEN'S WEAR (BOTTOMS)",
    style: "CLASSIC DENIM JEANS",
    stitchingCost: 600,
    materials: [
      { fabric: "Denim (11-13 oz)", type: "Denim", meters: 1.6, rate: 380 },
      { fabric: "Cotton Pocket Fabric", type: "Pocket Fabric", meters: 0.3, rate: 90 }
    ]
  },
  "WIDE LEG JEANS": {
    category: "WOMEN'S WEAR (BOTTOMS)",
    style: "HIGH-WAIST WIDE LEG JEANS",
    stitchingCost: 650,
    materials: [
      { fabric: "Denim (12 oz)", type: "Denim", meters: 2.0, rate: 380 },
      { fabric: "Cotton Pocket Fabric", type: "Pocket Fabric", meters: 0.3, rate: 90 }
    ]
  },
  "SKINNY JEANS": {
    category: "WOMEN'S WEAR (BOTTOMS)",
    style: "STRETCH SKINNY JEANS",
    stitchingCost: 600,
    materials: [
      { fabric: "Stretch Denim", type: "Stretch Denim", meters: 1.5, rate: 420 },
      { fabric: "Pocket Lining", type: "Pocket Fabric", meters: 0.3, rate: 90 }
    ]
  },
  "CARGO PANTS": {
    category: "WOMEN'S WEAR (BOTTOMS)",
    style: "UTILITY CARGO PANTS",
    stitchingCost: 700,
    materials: [
      { fabric: "Heavy Cotton Twill", type: "Twill", meters: 2.2, rate: 320 },
      { fabric: "Pocket Lining Fabric", type: "Pocket Fabric", meters: 0.5, rate: 90 }
    ]
  },
  "PALAZZO": {
    category: "WOMEN'S WEAR (BOTTOMS)",
    style: "WIDE FLARED PALAZZO",
    stitchingCost: 400,
    materials: [
      { fabric: "Rayon Fabric", type: "Rayon", meters: 2.5, rate: 220 }
    ]
  },
  "TROUSERS": {
    category: "WOMEN'S WEAR (BOTTOMS)",
    style: "HIGH-WAIST TROUSERS",
    stitchingCost: 600,
    materials: [
      { fabric: "Suiting Crepe", type: "Suit Fabric", meters: 1.8, rate: 450 },
      { fabric: "Pocket Fabric", type: "Pocket Fabric", meters: 0.3, rate: 90 }
    ]
  },
  "SHORTS": {
    category: "WOMEN'S WEAR (BOTTOMS)",
    style: "CASUAL COTTON SHORTS",
    stitchingCost: 300,
    materials: [
      { fabric: "Cotton Twill", type: "Cotton", meters: 1.0, rate: 250 }
    ]
  },
  "SKIRT": {
    category: "WOMEN'S WEAR (BOTTOMS)",
    style: "A-LINE COTTON SKIRT",
    stitchingCost: 400,
    materials: [
      { fabric: "Cotton Fabric", type: "Cotton", meters: 1.8, rate: 260 },
      { fabric: "Soft Cotton Lining", type: "Lining", meters: 1.5, rate: 120 }
    ]
  },
  "MINI SKIRT": {
    category: "WOMEN'S WEAR (BOTTOMS)",
    style: "DENIM MINI SKIRT",
    stitchingCost: 350,
    materials: [
      { fabric: "Denim Fabric", type: "Denim", meters: 1.0, rate: 380 },
      { fabric: "Pocket / Inner Lining", type: "Lining", meters: 0.5, rate: 100 }
    ]
  },
  "MIDI SKIRT": {
    category: "WOMEN'S WEAR (BOTTOMS)",
    style: "PLEATED MIDI SKIRT",
    stitchingCost: 450,
    materials: [
      { fabric: "Cotton / Georgette", type: "Cotton", meters: 2.2, rate: 280 },
      { fabric: "Satin Lining", type: "Lining", meters: 1.8, rate: 150 }
    ]
  },
  "MAXI SKIRT": {
    category: "WOMEN'S WEAR (BOTTOMS)",
    style: "BOHO MAXI SKIRT",
    stitchingCost: 500,
    materials: [
      { fabric: "Printed Rayon", type: "Rayon", meters: 3.0, rate: 240 },
      { fabric: "Inner Lining", type: "Lining", meters: 2.5, rate: 120 }
    ]
  },
  "LEGGINGS": {
    category: "WOMEN'S WEAR (BOTTOMS)",
    style: "STRETCH LEGGINGS",
    stitchingCost: 200,
    materials: [
      { fabric: "Cotton Lycra / Spandex", type: "Lycra", meters: 1.2, rate: 280 }
    ]
  },

  // ------------------------------------------------------
  // 👩 WOMEN'S WEAR: DRESSES
  // ------------------------------------------------------
  "BODYCON": {
    category: "WOMEN'S WEAR (DRESSES)",
    style: "FITTED BODYCON DRESS",
    stitchingCost: 650,
    materials: [
      { fabric: "Heavy Stretch Knit", type: "Stretch Knit", meters: 1.8, rate: 380 },
      { fabric: "Inner Lining", type: "Lining", meters: 1.5, rate: 140 }
    ]
  },
  "MAXI DRESS": {
    category: "WOMEN'S WEAR (DRESSES)",
    style: "FLOWING MAXI DRESS",
    stitchingCost: 800,
    materials: [
      { fabric: "Chiffon Outer Fabric", type: "Chiffon", meters: 3.8, rate: 320 },
      { fabric: "Satin Lining", type: "Satin Lining", meters: 3.2, rate: 160 }
    ]
  },
  "MIDI DRESS": {
    category: "WOMEN'S WEAR (DRESSES)",
    style: "CASUAL MIDI DRESS",
    stitchingCost: 600,
    materials: [
      { fabric: "Cotton Fabric", type: "Cotton", meters: 2.5, rate: 280 },
      { fabric: "Inner Lining", type: "Lining", meters: 2.0, rate: 120 }
    ]
  },
  "MINI DRESS": {
    category: "WOMEN'S WEAR (DRESSES)",
    style: "SUMMER MINI DRESS",
    stitchingCost: 500,
    materials: [
      { fabric: "Cotton Fabric", type: "Cotton", meters: 1.8, rate: 280 },
      { fabric: "Inner Lining", type: "Lining", meters: 1.5, rate: 120 }
    ]
  },
  "COCKTAIL DRESS": {
    category: "WOMEN'S WEAR (DRESSES)",
    style: "ELEGANT COCKTAIL DRESS",
    stitchingCost: 1500,
    materials: [
      { fabric: "Satin Fabric", type: "Satin", meters: 2.5, rate: 450 },
      { fabric: "Net Overlay", type: "Net", meters: 2.0, rate: 200 },
      { fabric: "Smooth Lining", type: "Lining", meters: 2.2, rate: 150 }
    ]
  },
  "EVENING GOWN": {
    category: "WOMEN'S WEAR (DRESSES)",
    style: "LUXURY EVENING GOWN",
    stitchingCost: 3500,
    materials: [
      { fabric: "Satin Silk", type: "Satin", meters: 4.5, rate: 650 },
      { fabric: "Soft Tulle Layers", type: "Tulle", meters: 5.0, rate: 220 },
      { fabric: "Organza Trim", type: "Organza", meters: 2.0, rate: 300 },
      { fabric: "Full Inner Lining", type: "Lining", meters: 4.0, rate: 160 }
    ]
  },
  "SLIP DRESS": {
    category: "WOMEN'S WEAR (DRESSES)",
    style: "MINIMALIST SILK SLIP DRESS",
    stitchingCost: 450,
    materials: [
      { fabric: "Satin Silk", type: "Satin", meters: 2.0, rate: 450 }
    ]
  },
  "WRAP DRESS": {
    category: "WOMEN'S WEAR (DRESSES)",
    style: "RELAXED WRAP DRESS",
    stitchingCost: 550,
    materials: [
      { fabric: "Printed Rayon", type: "Rayon", meters: 2.8, rate: 260 }
    ]
  },
  "SHIRT DRESS": {
    category: "WOMEN'S WEAR (DRESSES)",
    style: "BUTTON-DOWN SHIRT DRESS",
    stitchingCost: 600,
    materials: [
      { fabric: "Cotton Fabric", type: "Cotton", meters: 2.5, rate: 320 }
    ]
  },
  "A-LINE DRESS": {
    category: "WOMEN'S WEAR (DRESSES)",
    style: "CLASSIC A-LINE DRESS",
    stitchingCost: 550,
    materials: [
      { fabric: "Cotton Fabric", type: "Cotton", meters: 2.2, rate: 280 },
      { fabric: "Cotton Lining", type: "Lining", meters: 1.8, rate: 120 }
    ]
  },
  "BALL GOWN": {
    category: "WOMEN'S WEAR (DRESSES)",
    style: "ROYAL BALL GOWN",
    stitchingCost: 4200,
    materials: [
      { fabric: "Duchess Satin", type: "Satin", meters: 5.5, rate: 750 },
      { fabric: "Soft Tulle Layers", type: "Tulle", meters: 6.0, rate: 220 },
      { fabric: "Can-Can Mesh", type: "Can Can", meters: 3.5, rate: 120 },
      { fabric: "Organza Trim", type: "Organza", meters: 2.0, rate: 300 },
      { fabric: "Cotton Lining", type: "Lining", meters: 4.5, rate: 140 }
    ]
  },
  "BRIDAL GOWN": {
    category: "WOMEN'S WEAR (DRESSES)",
    style: "HAND-EMBROIDERED BRIDAL GOWN",
    stitchingCost: 5000,
    materials: [
      { fabric: "Bridal Satin", type: "Satin", meters: 5.0, rate: 850 },
      { fabric: "French Lace", type: "Lace", meters: 3.0, rate: 950 },
      { fabric: "Tulle Netting", type: "Tulle", meters: 5.0, rate: 220 },
      { fabric: "Organza Fabric", type: "Organza", meters: 2.5, rate: 300 },
      { fabric: "Cotton Inner Lining", type: "Lining", meters: 4.5, rate: 140 }
    ]
  },

  // ------------------------------------------------------
  // 👩 WOMEN'S WEAR: TRADITIONAL
  // ------------------------------------------------------
  "SAREE": {
    category: "WOMEN'S WEAR (TRADITIONAL)",
    style: "TRADITIONAL SAREE (UNSTITCHED FABRIC)",
    stitchingCost: 250,
    materials: [
      { fabric: "Silk / Cotton Saree Body", type: "Silk/Cotton", meters: 5.5, rate: 450 }
    ]
  },
  "LEHENGA": {
    category: "WOMEN'S WEAR (TRADITIONAL)",
    style: "FESTIVE LEHENGA CHOLI",
    stitchingCost: 2800,
    materials: [
      { fabric: "Silk Fabric", type: "Silk", meters: 4.5, rate: 750 },
      { fabric: "Can-Can Layer", type: "Can Can", meters: 3.0, rate: 120 },
      { fabric: "Satin Lining", type: "Satin Lining", meters: 4.0, rate: 160 },
      { fabric: "Net Dupatta", type: "Net", meters: 2.5, rate: 250 }
    ]
  },
  "BRIDAL LEHENGA": {
    category: "WOMEN'S WEAR (TRADITIONAL)",
    style: "HEAVY EMBROIDERED BRIDAL LEHENGA",
    stitchingCost: 6000,
    materials: [
      { fabric: "Raw Silk Outer", type: "Silk", meters: 5.5, rate: 1200 },
      { fabric: "Satin Inner Lining", type: "Satin", meters: 5.0, rate: 180 },
      { fabric: "Organza Overlay", type: "Organza", meters: 2.5, rate: 350 },
      { fabric: "Hard Can-Can Netting", type: "Can Can", meters: 4.0, rate: 120 },
      { fabric: "Heavy Embroidered Net Dupatta", type: "Net", meters: 2.8, rate: 600 },
      { fabric: "Zardozi & Sequins Handwork", type: "Embroidery", quantity: "1 Set", cost: 5000 }
    ]
  },
  "HALF SAREE": {
    category: "WOMEN'S WEAR (TRADITIONAL)",
    style: "SOUTH INDIAN HALF SAREE",
    stitchingCost: 1800,
    materials: [
      { fabric: "Silk Skirt & Blouse", type: "Silk", meters: 4.0, rate: 650 },
      { fabric: "Inner Satin Lining", type: "Lining", meters: 3.5, rate: 150 }
    ]
  },
  "SALWAR KAMEEZ": {
    category: "WOMEN'S WEAR (TRADITIONAL)",
    style: "CLASSIC SALWAR SUIT",
    stitchingCost: 750,
    materials: [
      { fabric: "Cotton / Silk Suit Fabric", type: "Cotton", meters: 4.0, rate: 280 },
      { fabric: "Chiffon Dupatta", type: "Dupatta", meters: 2.2, rate: 220 }
    ]
  },
  "CHURIDAR": {
    category: "WOMEN'S WEAR (TRADITIONAL)",
    style: "FITTED CHURIDAR BOTTOM",
    stitchingCost: 350,
    materials: [
      { fabric: "Cotton Lycra Fabric", type: "Cotton", meters: 2.2, rate: 220 }
    ]
  },
  "ANARKALI": {
    category: "WOMEN'S WEAR (TRADITIONAL)",
    style: "HEAVY FLARED ANARKALI",
    stitchingCost: 2200,
    materials: [
      { fabric: "Georgette Outer Shell", type: "Georgette", meters: 5.5, rate: 380 },
      { fabric: "Satin Inner Lining", type: "Satin", meters: 4.5, rate: 150 },
      { fabric: "Can-Can Layer", type: "Can Can", meters: 2.0, rate: 120 },
      { fabric: "Net Dupatta", type: "Net", meters: 2.5, rate: 250 }
    ]
  },
  "KURTI": {
    category: "WOMEN'S WEAR (TRADITIONAL)",
    style: "DAILY WEAR KURTI",
    stitchingCost: 350,
    materials: [
      { fabric: "Cotton / Rayon Fabric", type: "Cotton", meters: 2.2, rate: 220 }
    ]
  },
  "PALAZZO SUIT": {
    category: "WOMEN'S WEAR (TRADITIONAL)",
    style: "ETHNIC PALAZZO SUIT SET",
    stitchingCost: 850,
    materials: [
      { fabric: "Rayon Fabric", type: "Rayon", meters: 4.5, rate: 240 },
      { fabric: "Printed Dupatta", type: "Dupatta", meters: 2.2, rate: 200 }
    ]
  },
  "SHARARA": {
    category: "WOMEN'S WEAR (TRADITIONAL)",
    style: "FLARED SHARARA SET",
    stitchingCost: 1400,
    materials: [
      { fabric: "Georgette Outer Fabric", type: "Georgette", meters: 5.0, rate: 350 },
      { fabric: "Satin Inner Lining", type: "Satin", meters: 4.0, rate: 150 }
    ]
  },
  "GHARARA": {
    category: "WOMEN'S WEAR (TRADITIONAL)",
    style: "ROYAL GHARARA SET",
    stitchingCost: 1800,
    materials: [
      { fabric: "Silk / Brocade", type: "Silk", meters: 5.0, rate: 550 },
      { fabric: "Cotton Satin Lining", type: "Lining", meters: 4.0, rate: 160 }
    ]
  },
  "KAFTAN": {
    category: "WOMEN'S WEAR (TRADITIONAL)",
    style: "RELAXED KAFTAN DRESS",
    stitchingCost: 450,
    materials: [
      { fabric: "Printed Rayon", type: "Rayon", meters: 3.0, rate: 240 }
    ]
  },

  // ------------------------------------------------------
  // 🧒 BOYS WEAR
  // ------------------------------------------------------
  "BOYS T-SHIRT": {
    category: "BOYS WEAR",
    style: "KIDS GRAPHIC TEE",
    stitchingCost: 150,
    materials: [
      { fabric: "Cotton Jersey", type: "Jersey", meters: 0.8, rate: 200 },
      { fabric: "Rib Neckband", type: "Rib", meters: 0.15, rate: 150 }
    ]
  },
  "BOYS SHIRT": {
    category: "BOYS WEAR",
    style: "KIDS CASUAL SHIRT",
    stitchingCost: 300,
    materials: [
      { fabric: "Cotton Poplin", type: "Cotton", meters: 1.2, rate: 280 }
    ]
  },
  "BOYS POLO": {
    category: "BOYS WEAR",
    style: "KIDS POLO SHIRT",
    stitchingCost: 250,
    materials: [
      { fabric: "Pique Cotton", type: "Pique Cotton", meters: 1.0, rate: 280 },
      { fabric: "Rib Collar", type: "Rib Collar", quantity: "1 Piece", cost: 50 }
    ]
  },
  "BOYS HOODIE": {
    category: "BOYS WEAR",
    style: "KIDS FLEECE HOODIE",
    stitchingCost: 400,
    materials: [
      { fabric: "Cotton Fleece", type: "Fleece", meters: 1.3, rate: 320 },
      { fabric: "Rib Cuffs & Hem", type: "Rib", meters: 0.3, rate: 180 }
    ]
  },
  "BOYS JACKET": {
    category: "BOYS WEAR",
    style: "KIDS DENIM JACKET",
    stitchingCost: 650,
    materials: [
      { fabric: "Denim Fabric", type: "Denim", meters: 1.2, rate: 350 },
      { fabric: "Inner Pocket Lining", type: "Lining", meters: 0.3, rate: 90 }
    ]
  },
  "BOYS JEANS": {
    category: "BOYS WEAR",
    style: "KIDS DENIM JEANS",
    stitchingCost: 400,
    materials: [
      { fabric: "Stretch Denim", type: "Denim", meters: 1.0, rate: 350 },
      { fabric: "Pocket Fabric", type: "Pocket Fabric", meters: 0.25, rate: 80 }
    ]
  },
  "BOYS SHORTS": {
    category: "BOYS WEAR",
    style: "KIDS CASUAL SHORTS",
    stitchingCost: 220,
    materials: [
      { fabric: "Cotton Twill", type: "Cotton", meters: 0.8, rate: 240 }
    ]
  },
  "BOYS JOGGERS": {
    category: "BOYS WEAR",
    style: "KIDS TERRY JOGGERS",
    stitchingCost: 300,
    materials: [
      { fabric: "Terry Cotton", type: "Terry Cotton", meters: 1.0, rate: 280 },
      { fabric: "Waistband Elastic", type: "Elastic", meters: 0.8, rate: 40 }
    ]
  },
  "BOYS TRACKSUIT": {
    category: "BOYS WEAR",
    style: "KIDS ATHLETIC TRACKSUIT",
    stitchingCost: 600,
    materials: [
      { fabric: "Polyester Tricot", type: "Polyester", meters: 2.0, rate: 250 }
    ]
  },
  "BOYS SCHOOL UNIFORM": {
    category: "BOYS WEAR",
    style: "SCHOOL UNIFORM SET",
    stitchingCost: 450,
    materials: [
      { fabric: "Cotton / Polyester Blend", type: "Cotton", meters: 2.2, rate: 220 }
    ]
  },
  "BOYS KURTA": {
    category: "BOYS WEAR",
    style: "KIDS ETHNIC KURTA",
    stitchingCost: 300,
    materials: [
      { fabric: "Cotton Fabric", type: "Cotton", meters: 1.4, rate: 220 }
    ]
  },
  "BOYS SHERWANI": {
    category: "BOYS WEAR",
    style: "KIDS EMBROIDERED SHERWANI",
    stitchingCost: 1500,
    materials: [
      { fabric: "Brocade Fabric", type: "Brocade", meters: 2.0, rate: 650 },
      { fabric: "Satin Inner Lining", type: "Satin", meters: 1.8, rate: 150 }
    ]
  },
  "BOYS PARTY SUIT": {
    category: "BOYS WEAR",
    style: "KIDS FORMAL SUIT",
    stitchingCost: 1200,
    materials: [
      { fabric: "Suiting Fabric", type: "Suit Fabric", meters: 1.8, rate: 450 },
      { fabric: "Inner Lining", type: "Lining", meters: 1.5, rate: 140 }
    ]
  },

  // ------------------------------------------------------
  // 👧 GIRLS WEAR
  // ------------------------------------------------------
  "GIRLS FROCK": {
    category: "GIRLS WEAR",
    style: "PARTY WEAR FROCK",
    stitchingCost: 550,
    materials: [
      { fabric: "Cotton / Satin Bodice", type: "Cotton", meters: 1.2, rate: 280 },
      { fabric: "100% Pure Cotton Lining", type: "Lining", meters: 1.2, rate: 120 }
    ]
  },
  "GIRLS DRESS": {
    category: "GIRLS WEAR",
    style: "CASUAL GIRLS DRESS",
    stitchingCost: 400,
    materials: [
      { fabric: "Cotton Fabric", type: "Cotton", meters: 1.4, rate: 250 },
      { fabric: "Cotton Lining", type: "Lining", meters: 1.2, rate: 120 }
    ]
  },
  "GIRLS GOWN": {
    category: "GIRLS WEAR",
    style: "PRINCESS PARTY GOWN",
    stitchingCost: 1500,
    materials: [
      { fabric: "Satin Shell", type: "Satin", meters: 2.0, rate: 380 },
      { fabric: "Tulle Net Overlay", type: "Net", meters: 2.5, rate: 180 },
      { fabric: "Cotton Inner Lining", type: "Lining", meters: 2.0, rate: 120 }
    ]
  },
  "GIRLS TOP": {
    category: "GIRLS WEAR",
    style: "CASUAL GIRLS TOP",
    stitchingCost: 200,
    materials: [
      { fabric: "Cotton Fabric", type: "Cotton", meters: 0.9, rate: 220 }
    ]
  },
  "GIRLS SKIRT": {
    category: "GIRLS WEAR",
    style: "FLARED GIRLS SKIRT",
    stitchingCost: 300,
    materials: [
      { fabric: "Cotton Fabric", type: "Cotton", meters: 1.2, rate: 240 },
      { fabric: "Inner Lining", type: "Lining", meters: 1.0, rate: 110 }
    ]
  },
  "GIRLS LEGGINGS": {
    category: "GIRLS WEAR",
    style: "STRETCH GIRLS LEGGINGS",
    stitchingCost: 150,
    materials: [
      { fabric: "Cotton Lycra", type: "Lycra", meters: 0.9, rate: 220 }
    ]
  },
  "GIRLS LEHENGA": {
    category: "GIRLS WEAR",
    style: "KIDS ETHNIC LEHENGA CHOLI",
    stitchingCost: 1200,
    materials: [
      { fabric: "Silk / Brocade", type: "Silk", meters: 2.2, rate: 550 },
      { fabric: "Cotton Lining", type: "Lining", meters: 2.0, rate: 120 },
      { fabric: "Net Dupatta", type: "Net", meters: 1.5, rate: 180 }
    ]
  },
  "GIRLS PAVADAI": {
    category: "GIRLS WEAR",
    style: "TRADITIONAL SOUTH PAVADAI SET",
    stitchingCost: 800,
    materials: [
      { fabric: "Silk Zari Outer", type: "Silk", meters: 2.0, rate: 600 },
      { fabric: "Cotton Soft Lining", type: "Lining", meters: 1.8, rate: 120 }
    ]
  },
  "GIRLS KURTI": {
    category: "GIRLS WEAR",
    style: "KIDS CASUAL KURTI",
    stitchingCost: 280,
    materials: [
      { fabric: "Printed Cotton", type: "Cotton", meters: 1.3, rate: 220 }
    ]
  },
  "GIRLS SCHOOL UNIFORM": {
    category: "GIRLS WEAR",
    style: "GIRLS UNIFORM SHIRT & SKIRT",
    stitchingCost: 450,
    materials: [
      { fabric: "Cotton Poly Fabric", type: "Cotton Poly", meters: 2.0, rate: 220 }
    ]
  },

  // ------------------------------------------------------
  // 👶 BABY WEAR
  // ------------------------------------------------------
  "BABY ONESIE": {
    category: "BABY WEAR",
    style: "ORGANIC COTTON ONESIE",
    stitchingCost: 120,
    materials: [
      { fabric: "100% Organic Jersey Cotton", type: "Cotton", meters: 0.5, rate: 250 },
      { fabric: "Snap Fasteners", type: "Accessories", quantity: "3 Pcs", cost: 30 }
    ]
  },
  "BABY ROMPER": {
    category: "BABY WEAR",
    style: "COMFY BABY ROMPER",
    stitchingCost: 150,
    materials: [
      { fabric: "Soft Cotton Knit", type: "Cotton Knit", meters: 0.6, rate: 240 }
    ]
  },
  "BABY FROCK": {
    category: "BABY WEAR",
    style: "BABY PARTY FROCK",
    stitchingCost: 300,
    materials: [
      { fabric: "Soft Satin Outer", type: "Satin", meters: 0.8, rate: 280 },
      { fabric: "100% Pure Cotton Soft Lining", type: "Lining", meters: 0.8, rate: 120 }
    ]
  },
  "BABY SUIT": {
    category: "BABY WEAR",
    style: "BABY ETHNIC / FORMAL SUIT",
    stitchingCost: 400,
    materials: [
      { fabric: "Soft Silk / Cotton Blend", type: "Silk Blend", meters: 1.0, rate: 350 },
      { fabric: "Cotton Inner Lining", type: "Lining", meters: 0.9, rate: 120 }
    ]
  },
  "BABY NIGHTWEAR": {
    category: "BABY WEAR",
    style: "SOFT COTTON PYJAMA SET",
    stitchingCost: 180,
    materials: [
      { fabric: "100% Cotton Printed Fabric", type: "Cotton", meters: 1.0, rate: 220 }
    ]
  }
};

// ========================================================
// AI OUTPUT STUDIO COMPONENT
// ========================================================
export default function AIOutputStudio() {
  const garmentKeys = useMemo(() => Object.keys(GARMENT_DATABASE), []);

  // Control State for Input Design Engine
  const [selectedGarmentKey, setSelectedGarmentKey] = useState("BLAZER");
  const [selectedFabricIndex, setSelectedFabricIndex] = useState(0);
  const [userPrompt, setUserPrompt] = useState(
    "Double-breasted peak lapel structured fit with vintage brass crest buttons"
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(true);

  // Active Output View Tab: 'render' | 'pattern' | 'spec'
  const [activeTab, setActiveTab] = useState("render");

  // Biometric Measurement State (in inches)
  const [measurements, setMeasurements] = useState({
    chest: 40,
    waist: 34,
    shoulder: 18,
    sleeve: 25,
    neck: 15.5,
    hip: 39,
    length: 29
  });

  // Fetch current garment active profile safely
  const currentGarment = GARMENT_DATABASE[selectedGarmentKey] || GARMENT_DATABASE["BLAZER"];

  // Calculated Costs Engine
  const calculationSummary = useMemo(() => {
    let materialTotal = 0;
    const itemizedList = currentGarment.materials.map((mat, idx) => {
      let cost = 0;
      if (mat.meters && mat.rate) {
        // Dynamic rate scaling based on selected fabric index
        const rateToUse = idx === 0 && selectedFabricIndex > 0 
          ? mat.rate * (1 + selectedFabricIndex * 0.15) 
          : mat.rate;
        cost = Math.round(mat.meters * rateToUse);
      } else if (mat.cost) {
        cost = mat.cost;
      }
      materialTotal += cost;
      return {
        ...mat,
        calculatedCost: cost
      };
    });

    const stitching = currentGarment.stitchingCost;
    const grandTotal = materialTotal + stitching;

    return {
      itemizedList,
      materialTotal,
      stitchingCost: stitching,
      grandTotal
    };
  }, [currentGarment, selectedFabricIndex]);

  const handleMeasurementChange = (e) => {
    const { name, value } = e.target;
    setMeasurements((prev) => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const handleGenerateDesign = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setHasGenerated(true);
      // Auto-scroll to Section 4
      const el = document.getElementById("section-4-output-studio");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 1200);
  };

  const handlePrintTechPack = () => {
    window.print();
  };

  return (
    <div className="studio-container">
      {/* HEADER BAR */}
      <header className="studio-header">
        <div className="header-left">
          <div className="brand-badge">PRO</div>
          <h1 className="header-title">
            AI <span>// CAD CUTTING & PRODUCTION STUDIO</span>
          </h1>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <ArrowLeft size={14} /> RE-SPECIFY
          </button>
          <button className="btn btn-primary" onClick={handlePrintTechPack}>
            <Printer size={14} /> EXPORT TECH PACK (PDF)
          </button>
        </div>
      </header>

      {/* DESIGN GENERATOR CONTROLLER (INPUT PANEL) */}
      <section className="designer-input-panel">
        <div className="panel-header">
          <Cpu size={18} className="text-accent" />
          <h2>DESIGN SYNTHESIZER CONTROLLER</h2>
        </div>
        
        <div className="input-grid">
          {/* Garment Selector */}
          <div className="input-group">
            <label className="input-label">SELECT SILHOUETTE CATEGORY</label>
            <select 
              className="studio-select"
              value={selectedGarmentKey}
              onChange={(e) => setSelectedGarmentKey(e.target.value)}
            >
              {garmentKeys.map((key) => (
                <option key={key} value={key}>
                  [{GARMENT_DATABASE[key].category}] {key}
                </option>
              ))}
            </select>
          </div>

          {/* Primary Material Preset */}
          <div className="input-group">
            <label className="input-label">FABRIC GRADE SELECTOR</label>
            <select 
              className="studio-select"
              value={selectedFabricIndex}
              onChange={(e) => setSelectedFabricIndex(parseInt(e.target.value, 10))}
            >
              <option value={0}>Standard Grade - {currentGarment.materials[0]?.fabric || "Default"}</option>
              <option value={1}>Premium Micro-Weave (+15% Rate)</option>
              <option value={2}>Bespoke Luxury Heritage (+30% Rate)</option>
            </select>
          </div>

          {/* AI Style Prompt */}
          <div className="input-group span-full">
            <label className="input-label">AI STYLING & FINISHING PROMPT</label>
            <div className="prompt-input-wrapper">
              <input 
                type="text" 
                className="studio-input"
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                placeholder="Describe fit, lapels, pocket placement, stitching accents..."
              />
              <button 
                className="btn btn-accent"
                onClick={handleGenerateDesign}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <RefreshCw size={14} className="spin" /> SYNTHESIZING...
                  </>
                ) : (
                  <>
                    <Sparkles size={14} /> GENERATE CAD & 3D RENDER
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* SECTION 4: OUTPUT STUDIO & CAD PRODUCTION MATRIX          */}
      {/* ======================================================== */}
      {hasGenerated && (
        <section id="section-4-output-studio" className="section-4-container">
          <div className="section-divider">
            <span className="divider-tag">SECTION 04</span>
            <span className="divider-title">PRODUCTION OUTPUT STUDIO & CAD SPECIFICATIONS</span>
          </div>

          <div className="output-layout-grid">
            
            {/* LEFT MAIN CANVAS VIEWPORT */}
            <div className="output-viewport-card">
              {/* Tab Navigation */}
              <div className="view-tabs">
                <button 
                  className={`tab-btn ${activeTab === "render" ? "active" : ""}`}
                  onClick={() => setActiveTab("render")}
                >
                  <Sparkles size={14} /> 3D HIGH-RES RENDER
                </button>
                <button 
                  className={`tab-btn ${activeTab === "pattern" ? "active" : ""}`}
                  onClick={() => setActiveTab("pattern")}
                >
                  <Scissors size={14} /> CAD CUTTING PANELS
                </button>
                <button 
                  className={`tab-btn ${activeTab === "spec" ? "active" : ""}`}
                  onClick={() => setActiveTab("spec")}
                >
                  <Ruler size={14} /> BIOMETRIC SPEC SHEET
                </button>
              </div>

              {/* VIEW TAB 1: 3D Render */}
              {activeTab === "render" && (
                <div className="canvas-frame">
                  <div className="render-image-container">
                    <img 
                      src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop" 
                      alt="3D Garment Render" 
                      className="render-img"
                    />
                    <div className="render-overlay-tag">
                      <span className="dot-live"></span> AI HIGH-PRECISION RENDER GENERATED
                    </div>
                  </div>
                  <div className="render-meta-bar">
                    <div>
                      <div className="meta-label">STYLE SPECIFICATION</div>
                      <div className="meta-val">{currentGarment.style}</div>
                    </div>
                    <div>
                      <div className="meta-label">AI PROMPT CONFIRMATION</div>
                      <div className="meta-val highlight">"{userPrompt}"</div>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW TAB 2: Pattern Cutting Guide */}
              {activeTab === "pattern" && (
                <div className="canvas-frame pattern-view">
                  <div className="pattern-header">
                    <h3>AUTOMATED CAD PATTERN NESTING & CUT LAYOUT</h3>
                    <p>Optimized for zero-waste marker efficiency across {currentGarment.materials[0]?.meters || 2.0}m fabric roll.</p>
                  </div>
                  
                  <div className="pattern-grid">
                    <div className="pattern-card">
                      <div className="panel-no">PANEL #01</div>
                      <h4>FRONT CHEST & PLACKET PANELS</h4>
                      <ul>
                        <li>Grainline: Straight Parallel to Selvage</li>
                        <li>Seam Allowance: 0.5 in (1.27 cm)</li>
                        <li>Fusing: High-density canvas fusible on lapels</li>
                      </ul>
                    </div>

                    <div className="pattern-card">
                      <div className="panel-no">PANEL #02</div>
                      <h4>BACK SHOULDER & CENTER SEAM</h4>
                      <ul>
                        <li>Grainline: Straight Vertical</li>
                        <li>Seam Allowance: 0.75 in (Center back seam)</li>
                        <li>Vent Allowance: 2.0 in double vent flap</li>
                      </ul>
                    </div>

                    <div className="pattern-card">
                      <div className="panel-no">PANEL #03</div>
                      <h4>TWO-PIECE SLEEVE PANELS</h4>
                      <ul>
                        <li>Grainline: Sleeve Pitch Alignment</li>
                        <li>Seam Allowance: 0.5 in Armhole Pitch</li>
                        <li>Header Roll: Cotton wool sleeve roll insert</li>
                      </ul>
                    </div>

                    <div className="pattern-card">
                      <div className="panel-no">PANEL #04</div>
                      <h4>COLLAR, FACING & POCKET FLAPS</h4>
                      <ul>
                        <li>Grainline: 45° Bias Cut for Collar Unter-facing</li>
                        <li>Interfacing: Fusible interlining pre-shrunk</li>
                        <li>Flap Lining: Self-fabric / Viscose match</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW TAB 3: Biometric Specification Sheet */}
              {activeTab === "spec" && (
                <div className="canvas-frame spec-view">
                  <div className="pattern-header">
                    <h3>CUSTOM BIOMETRIC MEASUREMENT MATRIX</h3>
                    <p>Adjust variables directly in real-time to update pattern cutting calculations.</p>
                  </div>

                  <div className="spec-table-container">
                    <table className="spec-table">
                      <thead>
                        <tr>
                          <th>POINT OF MEASURE (POM)</th>
                          <th>TARGET SIZE (INCHES)</th>
                          <th>TOLERANCE</th>
                          <th>ADJUSTMENT SLIDER</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Chest / Bust Width</td>
                          <td><strong>{measurements.chest}"</strong></td>
                          <td className="text-muted">± 0.25"</td>
                          <td>
                            <input 
                              type="range" 
                              min="30" 
                              max="60" 
                              name="chest"
                              value={measurements.chest} 
                              onChange={handleMeasurementChange}
                            />
                          </td>
                        </tr>
                        <tr>
                          <td>Waistline Circumference</td>
                          <td><strong>{measurements.waist}"</strong></td>
                          <td className="text-muted">± 0.25"</td>
                          <td>
                            <input 
                              type="range" 
                              min="24" 
                              max="54" 
                              name="waist"
                              value={measurements.waist} 
                              onChange={handleMeasurementChange}
                            />
                          </td>
                        </tr>
                        <tr>
                          <td>Shoulder Breadth</td>
                          <td><strong>{measurements.shoulder}"</strong></td>
                          <td className="text-muted">± 0.15"</td>
                          <td>
                            <input 
                              type="range" 
                              min="14" 
                              max="24" 
                              name="shoulder"
                              value={measurements.shoulder} 
                              onChange={handleMeasurementChange}
                            />
                          </td>
                        </tr>
                        <tr>
                          <td>Sleeve Outseam Length</td>
                          <td><strong>{measurements.sleeve}"</strong></td>
                          <td className="text-muted">± 0.20"</td>
                          <td>
                            <input 
                              type="range" 
                              min="18" 
                              max="32" 
                              name="sleeve"
                              value={measurements.sleeve} 
                              onChange={handleMeasurementChange}
                            />
                          </td>
                        </tr>
                        <tr>
                          <td>Neck Collar Circumference</td>
                          <td><strong>{measurements.neck}"</strong></td>
                          <td className="text-muted">± 0.10"</td>
                          <td>
                            <input 
                              type="range" 
                              min="12" 
                              max="22" 
                              step="0.5"
                              name="neck"
                              value={measurements.neck} 
                              onChange={handleMeasurementChange}
                            />
                          </td>
                        </tr>
                        <tr>
                          <td>Garment Back Length</td>
                          <td><strong>{measurements.length}"</strong></td>
                          <td className="text-muted">± 0.25"</td>
                          <td>
                            <input 
                              type="range" 
                              min="20" 
                              max="48" 
                              name="length"
                              value={measurements.length} 
                              onChange={handleMeasurementChange}
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT SIDEBAR: ITEMIZED COST BREAKDOWN & TECH PACK SUMMARY */}
            <div className="output-sidebar">
              
              {/* Garment Details Card */}
              <div className="sidebar-card">
                <div className="card-header">
                  <FileText size={16} className="text-accent" />
                  <h3>GARMENT TECH SUMMARY</h3>
                </div>
                <div className="summary-list">
                  <div className="summary-row">
                    <span>Category</span>
                    <strong>{currentGarment.category}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Model Designation</span>
                    <strong>{selectedGarmentKey}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Cut Silhouette</span>
                    <strong>{currentGarment.style}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Production Status</span>
                    <span className="badge-ready">CAD READY</span>
                  </div>
                </div>
              </div>

              {/* Itemized Fabrication & Stitching Cost Matrix */}
              <div className="sidebar-card">
                <div className="card-header">
                  <Layers size={16} className="text-accent" />
                  <h3>FABRICATION & COST MATRIX</h3>
                </div>

                <div className="cost-breakdown-table">
                  <div className="cost-head">
                    <span>MATERIAL / COMPONENT</span>
                    <span>QTY</span>
                    <span>EST. COST</span>
                  </div>

                  {calculationSummary.itemizedList.map((item, i) => (
                    <div key={i} className="cost-row">
                      <div className="mat-info">
                        <strong>{item.fabric}</strong>
                        <small>{item.type}</small>
                      </div>
                      <div className="mat-qty">
                        {item.meters ? `${item.meters}m` : item.quantity}
                      </div>
                      <div className="mat-cost">
                        ₹{item.calculatedCost}
                      </div>
                    </div>
                  ))}

                  <div className="cost-row stitching-row">
                    <div className="mat-info">
                      <strong>Tailoring & Labor</strong>
                      <small>Master Artisan Craftsmanship</small>
                    </div>
                    <div className="mat-qty">1 Unit</div>
                    <div className="mat-cost">₹{calculationSummary.stitchingCost}</div>
                  </div>
                </div>

                <div className="total-cost-box">
                  <div className="total-label">TOTAL ESTIMATED BOM COST</div>
                  <div className="total-amount">₹{calculationSummary.grandTotal.toLocaleString("en-IN")}</div>
                </div>

                <button 
                  className="btn btn-primary full-width mt-16"
                  onClick={() => alert(`Order placed for ${selectedGarmentKey}! Transmitted to atelier workspace.`)}
                >
                  <CheckCircle2 size={16} /> TRANSMIT TO PRODUCTION
                </button>
              </div>

            </div>

          </div>
        </section>
      )}
    </div>
  );
}