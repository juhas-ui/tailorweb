export const GARMENT_DATABASE = [
  {
    id: "formal-shirt",
    name: "Formal Shirt",
    gender: "men",
    category: "Upper Body",
    stitchCharge: 650,
    difficulty: 3,
    estimatedDays: 2,
    patternPieces: ["Front Left", "Front Right", "Back", "Sleeve x2", "Collar", "Cuff x2", "Pocket"],
    
    // Multi-fabric support: primary body + collar interfacing
    requiredFabric: [
      {
        fabricId: "cotton",
        role: "Primary Body",
        // Formula in metric cm output -> meters
        formula: "(shirtLength + sleeveLength + 15) / 100"
      },
      {
        fabricId: "canvas",
        role: "Collar & Cuff Stiffening",
        fixedMeter: 0.25
      }
    ],
    
    accessories: [
      { id: "button", qty: 9 },
      { id: "thread_spool", qty: 1 }
    ]
  },
  {
    id: "bridal-lehenga-set",
    name: "Bridal Lehenga Set (3-Piece)",
    gender: "women",
    category: "Ethnic Wear",
    stitchCharge: 3500,
    difficulty: 5,
    estimatedDays: 6,
    patternPieces: [
      "Lehenga Panels (16 Kali)", 
      "Blouse Front/Back", 
      "Blouse Sleeves", 
      "Dupatta Body", 
      "Waistband", 
      "Inner Lining Skirt"
    ],
    
    // Multi-Fabric Matrix
    requiredFabric: [
      {
        fabricId: "silk",
        role: "Lehenga Skirt & Blouse Main",
        // Formula accounts for height and waist Flare factor
        formula: "((outseam * 2.8) + (chest * 0.8) + 40) / 100" 
      },
      {
        fabricId: "net",
        role: "Dupatta & Layering Overlay",
        formula: "(2.5 + (height > 165 ? 0.3 : 0))" // Dupatta length scaling
      },
      {
        fabricId: "lining",
        role: "Skirt & Blouse Inner Lining",
        formula: "((outseam * 2.0) + (chest * 0.6)) / 100"
      },
      {
        fabricId: "canvas",
        role: "Can-Can & Waist Belt Buckram",
        fixedMeter: 0.8
      }
    ],
    
    accessories: [
      { id: "zipper_heavy", qty: 1 },
      { id: "hook_eye_set", qty: 2 },
      { id: "can_can", qty: 1 },
      { id: "thread_spool", qty: 3 }
    ]
  }
];