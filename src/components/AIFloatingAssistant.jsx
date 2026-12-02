import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, X, Send, Mic, MicOff, Plus, Search, 
  Globe, User, Home, Image, Video, Library, History, Menu
} from 'lucide-react';
import './AIFloatingAssistant.css';


// Importing local hero background image
import heroBg from '../assets/images/her.jpg';

const AI_MODELS = [
  { id: 'pro', name: 'Gemini Fashion Pro 2.5', desc: 'Best for general fashion design & tailoring chat' },
  { id: '3d-render', name: 'Studio Render AI', desc: 'Photorealistic fashion editorial & 360° views' },
  { id: 'techpack', name: 'CAD & TechPack Generator', desc: 'Technical flat sketches & measurement charts' },
  { id: 'sustain', name: 'EcoFabric & Pricing AI', desc: 'Sustainability rating & costing estimations' }
];

const AIFloatingAssistant = () => {
  const [isFullWorkspaceOpen, setIsFullWorkspaceOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedModel, setSelectedModel] = useState('pro');
  const [inputPrompt, setInputPrompt] = useState('');
  const [searchFilter, setSearchFilter] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const fileInputRef = useRef(null);

  const [chatHistory, setChatHistory] = useState([]);
  
  // Recent searches and future history track
  const [recentChats, setRecentChats] = useState([
    'Oversized Hoodie Streetwear CAD',
    'Silk Sarees Color Palette Matching',
    'Menswear Tech Pack Template 2026',
    'Eco Linen Fabric Cost Analysis'
  ]);

  // Voice Input Handler
  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    if (!isListening) {
      setIsListening(true);
      recognition.start();
      recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        setInputPrompt(prev => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
    } else {
      setIsListening(false);
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setAttachedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const createNewChat = () => {
    setChatHistory([]);
    setInputPrompt('');
  };

  // Process and record user searches into history
  const handleSendMessage = (customPrompt = null) => {
    const textToSend = customPrompt || inputPrompt;
    if (!textToSend.trim() && attachedFiles.length === 0) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      attachments: attachedFiles.map(f => f.name)
    };

    setChatHistory(prev => [...prev, userMessage]);

    // Save to history dynamically if it's a new search term
    if (!recentChats.includes(textToSend)) {
      setRecentChats(prev => [textToSend, ...prev]);
    }

    setInputPrompt('');
    setAttachedFiles([]);
    setIsProcessing(true);

    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        sender: 'ai',
        text: textToSend,
        modelUsed: AI_MODELS.find(m => m.id === selectedModel)?.name,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatHistory(prev => [...prev, aiResponse]);
      setIsProcessing(false);
    }, 800);
  };

  // Filtered chats based on search input
  const filteredChats = recentChats.filter(chat => 
    chat.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <>
      {/* FLOATING CORNER TRIGGER */}
      {!isFullWorkspaceOpen && (
        <motion.div className="ai-floating-trigger-container">
          <motion.button 
            className="ai-floating-badge-btn"
            onClick={() => setIsFullWorkspaceOpen(true)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <div className="glow-ring" />
            
            <span className="trigger-label">Fashion Assistant  </span>
          </motion.button>
        </motion.div>
      )}

      {/* FULL WORKSPACE */}
      <AnimatePresence>
        {isFullWorkspaceOpen && (
          <motion.div 
            className="gemini-workspace-container"
            style={{
              backgroundImage: `linear-gradient(rgba(19, 19, 20, 0.88), rgba(19, 19, 20, 0.95)), url(${heroBg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
          >
            {/* SIDEBAR */}
            <aside className={`gemini-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
              <div className="sidebar-top">
                <button className="icon-btn-ghost" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
                  <Menu size={20} />
                </button>
                <button className="new-chat-btn" onClick={createNewChat}>
                  <Plus size={18} />
                  {!sidebarCollapsed && <span>New chat</span>}
                </button>
              </div>

              {!sidebarCollapsed && (
                <div className="sidebar-nav">
                  {/* Search Chats Input */}
                  <div className="sidebar-search-box">
                  
                    <input 
                      type="text" 
                      placeholder="Search chats..." 
                      value={searchFilter}
                      onChange={(e) => setSearchFilter(e.target.value)}
                    />
                  </div>

                  {/* Core Navigation Items */}
                  <div className="nav-group">
                    <button className="nav-item">
                      <Image size={16} />
                      <span>Images</span>
                    </button>
                    <button className="nav-item">
                      <Video size={16} />
                      <span>Videos</span>
                    </button>
                    <button className="nav-item">
                      <Library size={16} />
                      <span>Library</span>
                    </button>
                  </div>

                  {/* Recents & Search History */}
                  <div className="nav-group recent-group">
                    <span className="group-label">Recents & Search History</span>
                    {filteredChats.map((chat, idx) => (
                      <button 
                        key={idx} 
                        className="recent-item"
                        onClick={() => handleSendMessage(chat)}
                      >
                        <History size={14} />
                        <span className="truncate">{chat}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="sidebar-footer">
                <div className="user-profile-tile">
                  <div className="avatar">H</div>
                  {!sidebarCollapsed && (
                    <div className="user-info">
                      <span className="name">HARISH JUTSAN V</span>
                      <span className="role">Pro Fashion Designer</span>
                    </div>
                  )}
                </div>
                <button className="icon-btn-ghost" onClick={() => setIsFullWorkspaceOpen(false)} title="Close Workspace">
                  <X size={18} />
                </button>
              </div>
            </aside>

            {/* MAIN CANVAS */}
            <main className="gemini-main-canvas">
              {/* HEADER */}
              <header className="workspace-header">
                <div className="header-left">
                  <motion.button 
                    className="styled-home-btn"
                    onClick={() => setIsFullWorkspaceOpen(false)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Home size={16} className="home-icon" />
                    <span>Back to Home</span>
                  </motion.button>

                  <div className="model-dropdown-wrapper">
                    <select 
                      value={selectedModel} 
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="gemini-model-select"
                    >
                      {AI_MODELS.map(m => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="header-right-actions">
                  <button className="status-badge"><Globe size={12} /> Multi-language Supported</button>
                </div>
              </header>

              {/* BODY AREA */}
              <div className="workspace-content-body">
                {chatHistory.length === 0 && (
                  <div className="gemini-hero-container">
                    <h1 className="hero-title">
                      <span className="gradient-text">Hello Harish,</span><br />
                      Select a search query or type your prompt below.
                    </h1>

                    <div className="recent-quick-access">
                      <h3>Recent Searches</h3>
                      <div className="recent-pills">
                        {recentChats.slice(0, 4).map((query, index) => (
                          <motion.button 
                            key={index} 
                            className="search-pill-btn"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleSendMessage(query)}
                          >
                            <Search size={14} />
                            <span>{query}</span>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* SEARCH RESULTS DISPLAY */}
                {chatHistory.length > 0 && (
                  <div className="chat-stream-container">
                    {chatHistory.map((msg) => (
                      <div key={msg.id} className={`chat-row ${msg.sender}`}>
                        <div className="msg-avatar">
                          {msg.sender === 'user' ? <User size={16} /> : <Sparkles size={16} />}
                        </div>
                        <div className="msg-content">
                          {msg.sender === 'user' ? (
                            <div className="user-query-card">
                              <span className="query-tag">User Search</span>
                              <p className="query-text">{msg.text}</p>
                              {msg.attachments && msg.attachments.length > 0 && (
                                <div className="attachment-list">
                                  {msg.attachments.map((att, i) => (
                                    <span key={i} className="att-tag">📎 {att}</span>
                                  ))}
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="ai-response-card">
                              <div className="response-header">
                                <span className="model-badge">{msg.modelUsed}</span>
                                <span className="time-badge">{msg.timestamp}</span>
                              </div>
                              <div className="user-query-result">
                                <strong>Search Results For:</strong>
                                <p className="result-text">"{msg.text}"</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    {isProcessing && (
                      <div className="chat-row ai thinking">
                        <div className="msg-avatar"><Sparkles className="spin" size={16} /></div>
                        <p className="text-body shimmer">Executing query across AI Studio Engine...</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* INPUT BAR */}
              <div className="gemini-input-wrapper">
                {attachedFiles.length > 0 && (
                  <div className="file-chip-tray">
                    {attachedFiles.map((f, i) => (
                      <span key={i} className="file-chip">📎 {f.name} <X size={12} onClick={() => removeFile(i)} /></span>
                    ))}
                  </div>
                )}

                <div className="prompt-pill-bar">
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    multiple 
                    style={{ display: 'none' }} 
                    onChange={handleFileUpload} 
                  />
                  <button className="input-icon-btn" onClick={() => fileInputRef.current?.click()} title="Upload Files">
                    <Plus size={20} />
                  </button>

                  <input 
                    type="text" 
                    placeholder="Type your search prompt or request..."
                    value={inputPrompt}
                    onChange={(e) => setInputPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  />

                  <button className={`input-icon-btn ${isListening ? 'mic-active' : ''}`} onClick={handleVoiceInput}>
                    {isListening ? <MicOff size={20} color="#ef4444" /> : <Mic size={20} />}
                  </button>

                  <button className="send-pill-btn" onClick={() => handleSendMessage()} disabled={!inputPrompt.trim() && attachedFiles.length === 0}>
                    <Send size={16} />
                  </button>
                </div>
                <div className="footer-disclaimer">Gemini AI Studio can make mistakes. Double check measurements before fabric cutting.</div>
              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIFloatingAssistant;