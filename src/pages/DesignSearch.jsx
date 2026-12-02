import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaSearch, FaArrowLeft, FaHeart, FaBookmark, FaTimes, 
  FaCube, FaCut, FaLayerGroup, FaRulerCombined, FaChevronDown, FaChevronRight, FaMagic
} from "react-icons/fa";
import { DESIGN_CATALOG, FALLBACK_IMAGE } from "../data/designData";
import "./DesignSearch.css";

// 1️⃣ Grab the Unsplash API key from your .env file
const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

// Structured Category Data
const CATEGORY_GROUPS = [
  {
    group: "Men's Fashion",
    items: [
      "Formal", "Business Suit", "Three-piece Suit", "Tuxedo", "Blazer", "Waistcoat", "Dress Shirt", "Formal Pants", "Tie & Bow Tie",
      "Casual", "T-Shirt", "Polo Shirt", "Hoodie", "Sweatshirt", "Jeans", "Cargo Pants", "Joggers", "Shorts",
      "Traditional", "Sherwani", "Kurta Pajama", "Dhoti", "Veshti", "Pathani Suit", "Indo-Western",
      "Wedding", "Groom Suit", "Wedding Sherwani", "Reception Suit", "Velvet Blazer",
      "Sports", "Gym Wear", "Running Outfit", "Football Kit", "Cricket Jersey", "Cycling Wear",
      "Winter", "Leather Jacket", "Bomber Jacket", "Overcoat", "Trench Coat", "Sweater"
    ]
  },
  {
    group: "Women's Fashion",
    items: [
      "Western", "Dress", "Bodycon", "Maxi Dress", "Mini Dress", "Skirt", "Crop Top", "Jumpsuit",
      "Traditional Women", "Saree", "Lehenga", "Salwar Kameez", "Anarkali", "Kurti", "Half Saree", "Sharara", "Gharara",
      "Bridal", "Bridal Lehenga", "Reception Gown", "Mehendi Outfit", "Sangeet Dress",
      "Casual Women", "Oversized T-shirt", "Office Wear", "Pencil Skirt", "Trouser",
      "Sports Women", "Yoga Wear", "Tennis Outfit"
    ]
  },
  {
    group: "Kids Fashion",
    items: [
      "Boys", "Girls", "Frock", "Kids Kurta", "Kids Saree", "School Uniform", "Baby", "Romper", "Bodysuit"
    ]
  },
  {
    group: "Styles & Aesthetics",
    items: [
      "Luxury", "Streetwear", "Vintage", "Korean Fashion", "Japanese Style", "Old Money Aesthetic", "Minimalist", 
      "Techwear", "Y2K Aesthetic", "Cottagecore", "Bohemian", "Goth", "Punk", "Smart Casual"
    ]
  },
  {
    group: "Accessories",
    items: [
      "Sneakers", "Boots", "Heels", "Sandals", "Watches", "Belts", "Sunglasses", "Hats", "Bags", "Wallets", "Necklaces", "Earrings", "Bracelets", "Rings"
    ]
  }
];

export default function DesignSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeItem, setActiveItem] = useState(null); // Selected item for Modal
  const [is3DView, setIs3DView] = useState(false);
  
  // Track expanded category accordions in the sidebar
  const [openGroups, setOpenGroups] = useState({ "👔 Men's Fashion": true, "👗 Women's Fashion": true });

  // Dynamic Unsplash API state
  const [unsplashImages, setUnsplashImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const toggleGroup = (groupName) => {
    setOpenGroups((prev) => ({ ...prev, [groupName]: !prev[groupName] }));
  };

  // 2️⃣ Fetch dynamic images from Unsplash API when category or search query changes
  useEffect(() => {
    const searchTerm = query.trim() || (selectedCategory !== "All" ? selectedCategory : "");

    if (searchTerm && UNSPLASH_ACCESS_KEY) {
      const fetchFromUnsplash = async () => {
        setLoading(true);
        try {
          const res = await fetch(
            `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
              searchTerm + " clothing fashion"
            )}&per_page=20&client_id=${UNSPLASH_ACCESS_KEY}`
          );
          const data = await res.json();

          if (data.results && data.results.length > 0) {
            const formatted = data.results.map((img) => ({
              id: img.id,
              name: img.alt_description || searchTerm,
              category: "Unsplash Collection",
              subCategory: searchTerm,
              image: img.urls.regular,
            }));
            setUnsplashImages(formatted);
          } else {
            setUnsplashImages([]);
          }
        } catch (err) {
          console.error("Unsplash Fetch Error:", err);
          setUnsplashImages([]);
        } finally {
          setLoading(false);
        }
      };

      fetchFromUnsplash();
    } else {
      setUnsplashImages([]);
    }
  }, [query, selectedCategory]);

  // 3️⃣ Determine display items
  const displayDesigns =
    unsplashImages.length > 0
      ? unsplashImages
      : DESIGN_CATALOG.filter((item) => {
          const q = query.toLowerCase();
          const matchesQuery =
            item.name.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.subCategory.toLowerCase().includes(q);

          const matchesCategory =
            selectedCategory === "All" ||
            item.name.toLowerCase() === selectedCategory.toLowerCase() ||
            item.subCategory.toLowerCase() === selectedCategory.toLowerCase() ||
            item.category.toLowerCase() === selectedCategory.toLowerCase();

          return matchesQuery && matchesCategory;
        });

  return (
    <div className="design-search-page">
      {/* LEFT SIDEBAR: ATTRACTIVE CATEGORIES */}
      <aside className="category-sidebar">
        <div className="sidebar-top">
          <button className="back-btn" onClick={() => navigate("/")}>
            <FaArrowLeft /> Home
          </button>
          <span className="brand-badge"><FaMagic /> Catalog</span>
        </div>

        <div className="sidebar-search">
        
          <input
            type="text"
            placeholder="Search categories..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button className="clear-search-btn" onClick={() => setQuery("")}>
              <FaTimes />
            </button>
          )}
        </div>

        <div className="category-scroll-container">
          <button 
            className={`all-styles-btn ${selectedCategory === "All" ? "active" : ""}`} 
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
          >
             All Styles
          </button>

          <div className="sidebar-divider">GROUPS</div>

          {CATEGORY_GROUPS.map((group) => {
            const isOpen = openGroups[group.group];
            return (
              <div key={group.group} className="category-accordion">
                <div 
                  className="accordion-header" 
                  onClick={() => toggleGroup(group.group)}
                >
                  <span className="group-title">{group.group}</span>
                  {isOpen ? <FaChevronDown className="chevron" /> : <FaChevronRight className="chevron" />}
                </div>

                {isOpen && (
                  <div className="accordion-content">
                    {group.items.map((cat) => (
                      <button
                        key={cat}
                        className={`sub-category-btn ${selectedCategory === cat ? "active" : ""}`}
                        onClick={() => setSelectedCategory(cat)}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>

      {/* RIGHT SIDE MAIN VIEW: OUTFITS GRID & HEADER */}
      <div className="main-viewport">
        <header className="viewport-header">
          <div className="header-title">
            <h2>{selectedCategory === "All" ? "All Outfits" : selectedCategory}</h2>
            <p>{displayDesigns.length} designs available</p>
          </div>

          <button className="create-design-btn" onClick={() => navigate("/designer")}>
            + Create Custom
          </button>
        </header>

        <main className="masonry-container">
          {loading ? (
            <div className="no-results">
              <h3>Fetching fresh designs from Unsplash... 🎨</h3>
            </div>
          ) : displayDesigns.length > 0 ? (
            <div className="pin-grid">
              {displayDesigns.map((item) => (
                <div 
                  key={item.id} 
                  className="pin-card"
                  onClick={() => { setActiveItem(item); setIs3DView(false); }}
                >
                  <div className="pin-image-wrapper">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      loading="lazy" 
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = FALLBACK_IMAGE;
                      }}
                    />
                    <div className="pin-overlay">
                      <button className="save-pin-btn"><FaBookmark /> Save</button>
                      <div className="pin-bottom-actions">
                        <span className="pin-badge">{item.subCategory || item.category}</span>
                        <button className="like-btn"><FaHeart /></button>
                      </div>
                    </div>
                  </div>
                  <div className="pin-info">
                    <h4 style={{ textTransform: "capitalize" }}>{item.name}</h4>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <h3>No specific design found for "{selectedCategory}"</h3>
              <p>Click below to custom-generate this style in the AI Designer Workspace!</p>
              <button className="create-design-btn" style={{ marginTop: "1rem" }} onClick={() => navigate("/designer")}>
                Launch Designer Workspace
              </button>
            </div>
          )}
        </main>
      </div>

      {/* DETAIL POPUP MODAL */}
      {activeItem && (
        <div className="modal-backdrop" onClick={() => setActiveItem(null)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveItem(null)}>
              <FaTimes />
            </button>

            <div className="modal-grid">
              <div className="modal-media-col">
                <div className="media-view-box">
                  {is3DView ? (
                    <div className="virtual-3d-viewport">
                      <FaCube className="cube-icon spinning" />
                      <p>3D Wireframe Fitting Preview</p>
                      <span className="sub-text">Interactive 360° avatar view enabled</span>
                    </div>
                  ) : (
                    <img 
                      src={activeItem.image} 
                      alt={activeItem.name} 
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = FALLBACK_IMAGE;
                      }}
                    />
                  )}
                </div>

                <button 
                  className="toggle-3d-btn" 
                  onClick={() => setIs3DView(!is3DView)}
                >
                  <FaCube /> {is3DView ? "Show Real Photo View" : "Toggle 3D Fitting View"}
                </button>
              </div>

              <div className="modal-details-col">
                <span className="item-category-tag">{activeItem.category} • {activeItem.subCategory}</span>
                <h2 className="item-title" style={{ textTransform: "capitalize" }}>{activeItem.name}</h2>

                <div className="spec-block">
                  <h3><FaLayerGroup /> Fabric & Material Specs</h3>
                  <p>High-grade organic blend, breathable weave with structural lining tailored for {activeItem.name}.</p>
                </div>

                <div className="spec-block">
                  <h3><FaCut /> How to Cut (Cutting Guide)</h3>
                  <p>Standard vector CAD layout cut path with 0.5-inch seam allowance for optimal movement.</p>
                </div>

                <div className="spec-block">
                  <h3><FaRulerCombined /> Pattern Layout & Drafting</h3>
                  <p>Generative multi-panel drafting template tuned for custom biometric body measurements.</p>
                </div>

                <div className="spec-block">
                  <h3>🧵 Stitching & Construction</h3>
                  <p>Reinforced double-stitching along critical strain points with blind hem finishing.</p>
                </div>

                <div className="modal-actions">
                  <button className="action-btn primary" onClick={() => navigate("/designer")}>
                    Open in AI Pattern Studio
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}