// src/data/outfitDatabase.js

export const OUTFIT_DATABASE = {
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

// Helper: Determine structural 3D shape style from outfit title
export function getOutfitMeshType(name = "") {
  const n = name.toLowerCase();
  if (n.includes("jeans") || n.includes("pant") || n.includes("trouser") || n.includes("chino") || n.includes("jogger") || n.includes("shorts") || n.includes("bottom") || n.includes("dhoti") || n.includes("lungi")) {
    return "bottom";
  }
  if (n.includes("dress") || n.includes("gown") || n.includes("lehenga") || n.includes("anarkali") || n.includes("saree") || n.includes("jumpsuit")) {
    return "dress";
  }
  if (n.includes("jacket") || n.includes("blazer") || n.includes("coat") || n.includes("sherwani")) {
    return "outerwear";
  }
  return "top"; // Default top silhouette
}