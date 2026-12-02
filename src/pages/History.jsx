import React, { useState, useEffect } from "react";
import { 
  Ruler, 
  Bookmark, 
  Terminal, 
  Palette, 
  Search, 
  Trash2, 
  Clock, 
  Sparkles,
  Inbox
} from "lucide-react";
import "./History.css";

const History = () => {
  const [activeTab, setActiveTab] = useState("savedDesigns");
  const [searchQuery, setSearchQuery] = useState("");

  // Load user history from localStorage (Starts completely EMPTY if new)
  const [historyData, setHistoryData] = useState(() => {
    const saved = localStorage.getItem("ai_tailor_user_history");
    return saved ? JSON.parse(saved) : {
      savedDesigns: [],
      myDesigns: [],
      aiPrompts: [],
      measurements: []
    };
  });

  // Sync to localStorage whenever history updates
  useEffect(() => {
    localStorage.setItem("ai_tailor_user_history", JSON.stringify(historyData));
  }, [historyData]);

  // Delete specific history item
  const handleDelete = (category, id) => {
    setHistoryData((prev) => ({
      ...prev,
      [category]: prev[category].filter((item) => item.id !== id)
    }));
  };

  // Clear all entries in current tab
  const handleClearCategory = (category) => {
    if (window.confirm("Are you sure you want to clear all items in this section?")) {
      setHistoryData((prev) => ({
        ...prev,
        [category]: []
      }));
    }
  };

  const tabs = [
    { id: "savedDesigns", label: "Saved Designs", icon: <Bookmark size={20} /> },
    { id: "myDesigns", label: "My Designs", icon: <Palette size={20} /> },
    { id: "aiPrompts", label: "AI Prompt History", icon: <Terminal size={20} /> },
    { id: "measurements", label: "Measurements", icon: <Ruler size={20} /> }
  ];

  // Helper to filter entries based on search input
  const filterItems = (items, key) => {
    if (!searchQuery.trim()) return items;
    return items.filter(item => 
      (item[key] || item.title || item.prompt || "").toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  return (
    <div className="history-page">
      <div className="history-container">
        {/* Header Section */}
        <div className="history-header">
          <div>
            <h1>Workspace History</h1>
            <p className="subtitle-bold">
              Your saved outfits, customized patterns, AI prompt records, and client body metrics.
            </p>
          </div>

          {/* Search Bar */}
          <div className="search-box">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search history items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Tab Navigation Controls */}
        <div className="history-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span className="tab-label-text">{tab.label}</span>
              <span className="count-badge">
                {historyData[tab.id]?.length || 0}
              </span>
            </button>
          ))}
        </div>

        {/* Content Box */}
        <div className="history-content-box">
          
          {/* Header Action inside Content Box */}
          {historyData[activeTab]?.length > 0 && (
            <div className="category-header-actions">
              <span className="section-title-bold">
                {tabs.find(t => t.id === activeTab)?.label} Log
              </span>
              <button 
                className="clear-all-btn" 
                onClick={() => handleClearCategory(activeTab)}
              >
                Clear All
              </button>
            </div>
          )}

          {/* 1. SAVED DESIGNS TAB */}
          {activeTab === "savedDesigns" && (
            filterItems(historyData.savedDesigns, "title").length === 0 ? (
              <EmptyState message="No Saved Designs Yet. Explore the AI Designer and bookmark designs to view them here!" />
            ) : (
              <div className="cards-grid">
                {filterItems(historyData.savedDesigns, "title").map((item) => (
                  <div className="history-card" key={item.id}>
                    {item.image && (
                      <div className="card-image-wrapper">
                        <img src={item.image} alt={item.title} />
                        {item.tag && <span className="card-tag">{item.tag}</span>}
                      </div>
                    )}
                    <div className="card-body">
                      <h3 className="card-title-bold">{item.title || "Saved Outfit Concept"}</h3>
                      <p className="card-date-bold"><Clock size={16} /> {item.date}</p>
                      <div className="card-actions">
                        <button className="icon-btn danger" onClick={() => handleDelete("savedDesigns", item.id)}>
                          <Trash2 size={18} /> <strong>Delete</strong>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {/* 2. MY DESIGNS TAB */}
          {activeTab === "myDesigns" && (
            filterItems(historyData.myDesigns, "title").length === 0 ? (
              <EmptyState message="No Custom Designs Found. Create your first clothing design in the Workspace!" />
            ) : (
              <div className="cards-grid">
                {filterItems(historyData.myDesigns, "title").map((item) => (
                  <div className="history-card" key={item.id}>
                    {item.image && (
                      <div className="card-image-wrapper">
                        <img src={item.image} alt={item.title} />
                        {item.status && <span className="card-tag status">{item.status}</span>}
                      </div>
                    )}
                    <div className="card-body">
                      <h3 className="card-title-bold">{item.title || "Custom Garment"}</h3>
                      <p className="card-date-bold"><Clock size={16} /> {item.date}</p>
                      <div className="card-actions">
                        <button className="icon-btn danger" onClick={() => handleDelete("myDesigns", item.id)}>
                          <Trash2 size={18} /> <strong>Delete</strong>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {/* 3. AI PROMPT HISTORY TAB */}
          {activeTab === "aiPrompts" && (
            filterItems(historyData.aiPrompts, "prompt").length === 0 ? (
              <EmptyState message="No AI Prompt History Recorded. Ask the AI Floating Assistant questions to save prompt logs!" />
            ) : (
              <div className="prompts-list">
                {filterItems(historyData.aiPrompts, "prompt").map((item) => (
                  <div className="prompt-card" key={item.id}>
                    <div className="prompt-header">
                      <span className="model-badge-bold"><Sparkles size={16} /> {item.model || "AI Assistant"}</span>
                      <span className="card-date-bold"><Clock size={16} /> {item.date}</span>
                    </div>
                    <p className="prompt-text-bold">"{item.prompt}"</p>
                    <div className="prompt-footer">
                      <button className="icon-btn danger" onClick={() => handleDelete("aiPrompts", item.id)}>
                        <Trash2 size={18} /> <strong>Remove Log</strong>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {/* 4. MEASUREMENTS TAB */}
          {activeTab === "measurements" && (
            filterItems(historyData.measurements, "title").length === 0 ? (
              <EmptyState message="No Body Measurements Saved. Add measurements in the Designer studio to store specs here!" />
            ) : (
              <div className="measurements-grid">
                {filterItems(historyData.measurements, "title").map((item) => (
                  <div className="measurement-card" key={item.id}>
                    <div className="measurement-header">
                      <Ruler size={22} className="ruler-icon" />
                      <h3 className="card-title-bold">{item.title || "Body Measurements"}</h3>
                    </div>
                    <p className="card-date-bold"><Clock size={16} /> {item.date}</p>
                    <div className="measurement-details-bold">
                      {item.details}
                    </div>
                    <button className="icon-btn danger" onClick={() => handleDelete("measurements", item.id)}>
                      <Trash2 size={18} /> <strong>Delete Specs</strong>
                    </button>
                  </div>
                ))}
              </div>
            )
          )}

        </div>
      </div>
    </div>
  );
};

// Reusable Empty State Component
const EmptyState = ({ message }) => (
  <div className="empty-history-box">
    <Inbox size={56} className="empty-icon" />
    <h3 className="empty-title">History is Empty</h3>
    <p className="empty-desc">{message}</p>
  </div>
);

export default History;