import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  User, Lock, Palette, Cpu, Ruler, Shirt, Globe, Cloud, Bell,
  HardDrive, BarChart3, CreditCard, Sparkles, Link, Download,
  Shield, HelpCircle, AlertTriangle, Trash2, Edit2, LogOut,
  CheckCircle2, Upload, ArrowLeft
} from "lucide-react";

export default function SettingsPage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [activeTab, setActiveTab] = useState("account");
  const [toastMessage, setToastMessage] = useState("");
  const [modalType, setModalType] = useState(null); // 'password' | 'email' | 'danger'
  const [dangerAction, setDangerAction] = useState(null);

  // Derive default initial names from logged-in user email or display name
  const deriveNameFromEmail = (email) => {
    try {
      if (!email) return { firstName: "User", lastName: "" };
      const emailUsername = email.split("@")[0];
      const parts = emailUsername.split(/[._-]/);
      
      if (parts.length >= 2) {
        return {
          firstName: parts[0].charAt(0).toUpperCase() + parts[0].slice(1),
          lastName: parts[1].charAt(0).toUpperCase() + parts[1].slice(1)
        };
      } else if (parts.length === 1 && parts[0]) {
        return {
          firstName: parts[0].charAt(0).toUpperCase() + parts[0].slice(1),
          lastName: ""
        };
      }
    } catch (e) {
      // Fallback
    }
    return { firstName: "User", lastName: "" };
  };

  const currentEmail = currentUser?.email || "24ada16@karpagamtech.ac.in";
  const initialNames = deriveNameFromEmail(currentEmail);

  // --- PERSISTENT FORM STATES (Per User ID in LocalStorage) ---
  const [profile, setProfile] = useState(() => {
    if (currentUser?.uid) {
      const savedProfile = localStorage.getItem(`userProfile_${currentUser.uid}`);
      if (savedProfile) return JSON.parse(savedProfile);
    }
    return {
      firstName: currentUser?.displayName ? currentUser.displayName.split(" ")[0] : initialNames.firstName,
      lastName: currentUser?.displayName ? currentUser.displayName.split(" ").slice(1).join(" ") : initialNames.lastName,
      username: "",
      email: currentEmail,
      phone: "",
      country: "India",
      language: "English (US)",
      bio: "Fashion designer & AI prompt creator based in India.",
      isEmailVerified: currentUser?.emailVerified || false,
      avatarUrl: currentUser?.photoURL || null
    };
  });

  // Re-sync if user changes or logs back in
  useEffect(() => {
    if (currentUser?.uid) {
      const savedProfile = localStorage.getItem(`userProfile_${currentUser.uid}`);
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile));
      }
    }
  }, [currentUser]);

  const [workspace, setWorkspace] = useState(() => {
    const savedWorkspace = localStorage.getItem("workspacePref");
    return savedWorkspace ? JSON.parse(savedWorkspace) : { theme: "Dark", layout: "Comfortable", animation: true, glassmorphism: true };
  });

  const [secState, setSecState] = useState({
    twoFactor: true,
    lastLogin: "Today at 09:42 AM IST (Madukkarai, IN)",
    activeDevices: [
      { id: 1, name: "Safari / macOS (Current)", ip: "192.168.1.10", active: true },
      { id: 2, name: "Chrome / Windows 11", ip: "103.22.41.12", active: false }
    ]
  });

  const [aiConfig, setAiConfig] = useState({ style: "Minimal", creativity: 50, quality: "HD", resolution: "2048×2048", autoEnhancePrompts: true, aspectRatios: "1:1 Square" });
  const [measurements, setMeasurements] = useState({ unit: "Inches", method: "AI Detection", defaultFitMargin: "0.5 in", standardizeSizing: "US / EU Standard" });
  const [garments, setGarments] = useState({ category: "Men's Wear", fabric: "Cotton", fit: "Regular", defaultColorPalette: "Neutral / Earthy" });
  const [langRegion, setLangRegion] = useState({ language: "English", country: "India", currency: "INR (₹)", timeZone: "Asia/Kolkata (GMT+5:30)", dateFormat: "DD/MM/YYYY" });
  const [cloud, setCloud] = useState({ autoSave: true, cloudSync: true, autoBackupFrequency: "Daily", storageEncryption: true });
  const [notifs, setNotifs] = useState({ emailFeatures: true, securityAlerts: true, desktop: true, projectUpdates: false, marketingEmails: false });
  const [storage] = useState({ spaceUsedGB: 2.6, maxGB: 20 });
  const [personalization, setPersonalization] = useState({ aiTone: "Professional", defaultStartPage: "AI Canvas", shortcutKeys: true });
  const [connected, setConnected] = useState({ google: true, github: false, figma: true, adobe: false });
  const [exportSettings, setExportSettings] = useState({ format: "PNG / Vector SVG", resolution: "300 DPI", includeMetadata: true, colorProfile: "sRGB" });
  const [privacy, setPrivacy] = useState({ privateWorkspace: true, allowAiLearning: false, analyticsOptIn: true, publicProfile: false });

  // Modal Input Handlers
  const [passwordForm, setPasswordForm] = useState({ current: "", newPass: "", confirmPass: "" });
  const [emailForm, setEmailForm] = useState(profile.email);

  useEffect(() => {
    localStorage.setItem("workspacePref", JSON.stringify(workspace));
    window.dispatchEvent(new Event("storage"));
  }, [workspace]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  // PERSIST PROFILE DATA ON SAVE BUTTON CLICK FOR CURRENT USER
  const handleSave = () => {
    if (currentUser?.uid) {
      localStorage.setItem(`userProfile_${currentUser.uid}`, JSON.stringify(profile));
      window.dispatchEvent(new Event("storage"));
    }
    showToast("Settings saved successfully!");
  };

  const tabs = [
    { id: "account", label: "Account Settings", icon: User },
    { id: "security", label: "Security", icon: Lock },
    { id: "workspace", label: "Workspace Preferences", icon: Palette },
    { id: "ai_designer", label: "AI Designer Preferences", icon: Cpu },
    { id: "measurements", label: "Measurement Preferences", icon: Ruler },
    { id: "garments", label: "Default Garments", icon: Shirt },
    { id: "lang_region", label: "Language & Region", icon: Globe },
    { id: "cloud", label: "Cloud & Backup", icon: Cloud },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "storage", label: "History & Storage", icon: HardDrive },
    { id: "analytics", label: "Usage Analytics", icon: BarChart3 },
    { id: "subscription", label: "Subscription & Billing", icon: CreditCard },
    { id: "personalization", label: "Personalization", icon: Sparkles },
    { id: "connected", label: "Connected Accounts", icon: Link },
    { id: "export", label: "Export Settings", icon: Download },
    { id: "privacy", label: "Privacy & GDPR", icon: Shield },
    { id: "help", label: "Help & Support", icon: HelpCircle },
    { id: "danger", label: "Danger Zone", icon: AlertTriangle, isDanger: true }
  ];

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Image = reader.result;
        setProfile((prev) => ({ ...prev, avatarUrl: base64Image }));
        showToast("Profile photo uploaded! Click 'Save Changes' to confirm.");
      };
      reader.readAsDataURL(file);
    }
  };

  const getInitials = () => {
    const f = profile.firstName ? profile.firstName[0] : "";
    const l = profile.lastName ? profile.lastName[0] : "";
    return (f + l).toUpperCase() || "U";
  };

  const isLight = workspace.theme === "Light";
  const currentBg = isLight ? "#f4f5f7" : "#0b0c10";
  const currentHeaderBg = isLight ? "#ffffff" : "#08080a";
  const currentSidebarBg = isLight ? "#ffffff" : "#0d0e12";
  const currentTextColor = isLight ? "#111111" : "#e1e1e1";
  const currentBorder = isLight ? "rgba(0, 0, 0, 0.1)" : "rgba(255, 255, 255, 0.1)";

  return (
    <div style={{ ...pageContainerStyle, backgroundColor: currentBg, color: currentTextColor }}>
      {/* GLOBAL TOAST NOTIFICATION */}
      {toastMessage && (
        <div style={toastStyle}>
          <CheckCircle2 size={16} color="#FFD54F" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MODAL DIALOGS */}
      {modalType === "password" && (
        <Modal title="Change Password" onClose={() => setModalType(null)}>
          <InputField label="Current Password" type="password" value={passwordForm.current} onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })} />
          <InputField label="New Password" type="password" value={passwordForm.newPass} onChange={(e) => setPasswordForm({ ...passwordForm, newPass: e.target.value })} />
          <InputField label="Confirm New Password" type="password" value={passwordForm.confirmPass} onChange={(e) => setPasswordForm({ ...passwordForm, confirmPass: e.target.value })} />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "20px" }}>
            <button style={btnSecondaryStyle} onClick={() => setModalType(null)}>Cancel</button>
            <button style={btnPrimaryStyle} onClick={() => { setModalType(null); showToast("Password updated successfully!"); }}>Update Password</button>
          </div>
        </Modal>
      )}

      {modalType === "email" && (
        <Modal title="Update Email Address" onClose={() => setModalType(null)}>
          <InputField label="New Email Address" value={emailForm} onChange={(e) => setEmailForm(e.target.value)} />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "20px" }}>
            <button style={btnSecondaryStyle} onClick={() => setModalType(null)}>Cancel</button>
            <button style={btnPrimaryStyle} onClick={() => { 
              const newNames = deriveNameFromEmail(emailForm);
              setProfile((prev) => ({
                ...prev, 
                email: emailForm, 
                firstName: newNames.firstName,
                lastName: newNames.lastName,
                isEmailVerified: false
              })); 
              setModalType(null); 
              showToast("Verification email sent to new address!"); 
            }}>Send Verification</button>
          </div>
        </Modal>
      )}

      {modalType === "danger" && (
        <Modal title={`Confirm: ${dangerAction}`} onClose={() => setModalType(null)}>
          <p style={{ fontSize: "13px", color: isLight ? "#333" : "#ccc", margin: "0 0 20px 0" }}>
            Are you sure you want to proceed with <strong>{dangerAction}</strong>? This action is permanent and cannot be reversed.
          </p>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button style={btnSecondaryStyle} onClick={() => setModalType(null)}>Cancel</button>
            <button style={btnDangerStyle} onClick={() => { setModalType(null); showToast(`${dangerAction} executed.`); }}>Confirm Execution</button>
          </div>
        </Modal>
      )}

      {/* HEADER WITH GO BACK TO HOME BUTTON */}
      <header style={{ ...headerStyle, backgroundColor: currentHeaderBg, borderBottom: `1px solid ${currentBorder}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ fontSize: "22px", fontWeight: "700", color: currentTextColor, margin: 0 }}>Account Settings</h1>
        
        <button 
          onClick={() => navigate("/")} 
          style={{ 
            ...btnSecondaryStyle, 
            color: currentTextColor, 
            borderColor: currentBorder, 
            display: "inline-flex", 
            alignItems: "center", 
            gap: "8px", 
            padding: "8px 16px",
            fontSize: "13px",
            fontWeight: "700",
            cursor: "pointer"
          }}
        >
          <ArrowLeft size={16} /> Go Back to Home
        </button>
      </header>

      <div style={layoutGridStyle}>
        {/* LEFT NAVIGATION SIDEBAR */}
        <aside style={{ ...sidebarStyle, backgroundColor: currentSidebarBg, borderRight: `1px solid ${currentBorder}` }}>
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                style={{
                  ...navButtonStyle,
                  backgroundColor: isActive ? "rgba(255, 213, 79, 0.12)" : "transparent",
                  color: isActive ? "#FFD54F" : t.isDanger ? "#FF6B6B" : isLight ? "#555555" : "#aaaaaa",
                  borderLeft: isActive ? "3px solid #FFD54F" : "3px solid transparent",
                  fontWeight: isActive ? "700" : "500"
                }}
              >
                <Icon size={16} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </aside>

        {/* RIGHT PANEL CONTENT */}
        <main style={contentPanelStyle}>
          {/* 1. ACCOUNT SETTINGS */}
          {activeTab === "account" && (
            <SectionWrapper title="Account Settings" description="Manage your personal profile and email address." isLight={isLight}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
                {profile.avatarUrl ? (
                  <img src={profile.avatarUrl} alt="Avatar Profile" style={{ ...avatarStyle, objectFit: "cover" }} />
                ) : (
                  <div style={avatarStyle}>{getInitials()}</div>
                )}
                <div>
                  <label htmlFor="avatar-upload" style={{ ...btnSecondaryStyle, cursor: "pointer", color: currentTextColor, borderColor: currentBorder }}>
                    <Upload size={13} /> Upload Photo
                  </label>
                  <input id="avatar-upload" type="file" accept="image/jpeg,image/png,image/x-adobe-dng,.dng" onChange={handleAvatarChange} style={{ display: "none" }} />
                  <span style={{ fontSize: "11px", color: "#888", display: "block", marginTop: "4px" }}>JPG, PNG or DNG. Max size 20MB.</span>
                </div>
              </div>

              <div style={grid2ColStyle}>
                <InputField label="First Name" value={profile.firstName} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} isLight={isLight} />
                <InputField label="Last Name" value={profile.lastName} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} isLight={isLight} />
                <InputField label="Username" value={profile.username} placeholder="e.g. alex_a" onChange={(e) => setProfile({ ...profile, username: e.target.value })} isLight={isLight} />
                <InputField label="Phone Number" value={profile.phone} placeholder="+91 00000 00000" onChange={(e) => setProfile({ ...profile, phone: e.target.value })} isLight={isLight} />
                <InputField label="Country" value={profile.country} onChange={(e) => setProfile({ ...profile, country: e.target.value })} isLight={isLight} />
                <InputField label="Preferred Language" value={profile.language} onChange={(e) => setProfile({ ...profile, language: e.target.value })} isLight={isLight} />
              </div>

              <div style={{ marginTop: "16px" }}>
                <label style={labelStyle}>Bio / About Me</label>
                <textarea rows={3} style={{ ...textAreaStyle, backgroundColor: isLight ? "#ffffff" : "#121215", color: currentTextColor, borderColor: currentBorder }} value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} />
              </div>

              <div style={{ marginTop: "24px", textAlign: "right" }}>
                <button style={btnPrimaryStyle} onClick={handleSave}>Save Changes</button>
              </div>
            </SectionWrapper>
          )}

          {/* 2. SECURITY */}
          {activeTab === "security" && (
            <SectionWrapper title="Security" description="Protect your account with password and session controls." isLight={isLight}>
              <RowItem title="Email Address" description={profile.email} isLight={isLight}>
                <span style={{ fontSize: "11px", fontWeight: "700", color: profile.isEmailVerified ? "#50C878" : "#FF6B6B", marginRight: "12px" }}>
                  {profile.isEmailVerified ? "Verified" : "Unverified"}
                </span>
                <button style={{ ...btnSecondaryStyle, color: currentTextColor, borderColor: currentBorder }} onClick={() => setModalType("email")}><Edit2 size={12} /> Edit</button>
              </RowItem>

              <RowItem title="Password" description="Set a unique password to protect your account." isLight={isLight}>
                <button style={{ ...btnSecondaryStyle, color: currentTextColor, borderColor: currentBorder }} onClick={() => setModalType("password")}>Change Password</button>
              </RowItem>

              <RowItem title="Two-Factor Authentication (2FA)" description="Make your account extra secure using an authenticator app." isLight={isLight}>
                <Toggle checked={secState.twoFactor} onChange={() => {
                  setSecState({ ...secState, twoFactor: !secState.twoFactor });
                  showToast(`2FA turned ${!secState.twoFactor ? "ON" : "OFF"}`);
                }} />
              </RowItem>

              <div style={{ marginTop: "20px" }}>
                <h4 style={{ fontSize: "13px", color: "#FFD54F", margin: "0 0 8px 0" }}>Login Activity</h4>
                <div style={{ ...infoBoxStyle, backgroundColor: isLight ? "#ffffff" : "#121215", borderColor: currentBorder }}>
                  <div><strong>Last Login:</strong> {secState.lastLogin}</div>
                  <div style={{ marginTop: "8px" }}>
                    <strong>Active Devices:</strong>
                    {secState.activeDevices.map((d) => (
                      <div key={d.id} style={{ fontSize: "12px", color: isLight ? "#666" : "#ccc", marginTop: "4px" }}>
                        • {d.name} ({d.ip}) {d.active && <span style={{ color: "#50C878" }}>[Current]</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "20px" }}>
                <button style={{ ...btnSecondaryStyle, color: currentTextColor, borderColor: currentBorder }} onClick={() => {
                  setSecState({ ...secState, activeDevices: [secState.activeDevices[0]] });
                  showToast("Logged out from all other devices.");
                }}>
                  <LogOut size={13} /> Logout from All Devices
                </button>
              </div>
            </SectionWrapper>
          )}

          {/* 3. WORKSPACE PREFERENCES */}
          {activeTab === "workspace" && (
            <SectionWrapper title="Workspace Preferences" description="Customize how your UI looks and feels." isLight={isLight}>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Default Theme</label>
                <PillSelector options={["Dark", "Light"]} active={workspace.theme} onSelect={(val) => setWorkspace({ ...workspace, theme: val })} isLight={isLight} />
              </div>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Workspace Layout</label>
                <PillSelector options={["Compact", "Comfortable", "Spacious"]} active={workspace.layout} onSelect={(val) => setWorkspace({ ...workspace, layout: val })} isLight={isLight} />
              </div>
              <RowItem title="UI Animations" description="Enable smooth transitional effects across panels." isLight={isLight}>
                <Toggle checked={workspace.animation} onChange={() => setWorkspace({ ...workspace, animation: !workspace.animation })} />
              </RowItem>
              <RowItem title="Glassmorphism Effects" description="Render frosted-glass UI backdrops for design panels." isLight={isLight}>
                <Toggle checked={workspace.glassmorphism} onChange={() => setWorkspace({ ...workspace, glassmorphism: !workspace.glassmorphism })} />
              </RowItem>
            </SectionWrapper>
          )}

          {/* 4. AI DESIGNER PREFERENCES */}
          {activeTab === "ai_designer" && (
            <SectionWrapper title="AI Designer Preferences" description="Choose default behavior for AI generation engines." isLight={isLight}>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Design Style</label>
                <PillSelector options={["Minimal", "Luxury", "Streetwear", "Casual", "Formal", "Ethnic", "Sportswear"]} active={aiConfig.style} onSelect={(val) => setAiConfig({ ...aiConfig, style: val })} isLight={isLight} />
              </div>
              <div style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <label style={labelStyle}>AI Creativity Slider</label>
                  <span style={{ fontSize: "12px", color: "#FFD54F", fontWeight: "700" }}>{aiConfig.creativity}%</span>
                </div>
                <input type="range" min="0" max="100" value={aiConfig.creativity} onChange={(e) => setAiConfig({ ...aiConfig, creativity: Number(e.target.value) })} style={{ width: "100%", accentColor: "#FFD54F" }} />
              </div>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Default Image Resolution</label>
                <PillSelector options={["1024×1024", "2048×2048", "4096×4096 (Ultra HD)"]} active={aiConfig.resolution} onSelect={(val) => setAiConfig({ ...aiConfig, resolution: val })} isLight={isLight} />
              </div>
              <RowItem title="Auto-Enhance Prompts" description="Automatically optimize AI text prompts before submitting." isLight={isLight}>
                <Toggle checked={aiConfig.autoEnhancePrompts} onChange={() => setAiConfig({ ...aiConfig, autoEnhancePrompts: !aiConfig.autoEnhancePrompts })} />
              </RowItem>
            </SectionWrapper>
          )}

          {/* 5. MEASUREMENT PREFERENCES */}
          {activeTab === "measurements" && (
            <SectionWrapper title="Measurement Preferences" description="Define unit standards for tailor measurements and CAD fitting." isLight={isLight}>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Measurement Units</label>
                <PillSelector options={["Inches", "Centimeters (cm)", "Millimeters (mm)"]} active={measurements.unit} onSelect={(val) => setMeasurements({ ...measurements, unit: val })} isLight={isLight} />
              </div>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Detection Method</label>
                <PillSelector options={["AI Detection", "Manual Entry", "3D Camera Scanner"]} active={measurements.method} onSelect={(val) => setMeasurements({ ...measurements, method: val })} isLight={isLight} />
              </div>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Sizing Matrix</label>
                <PillSelector options={["US / EU Standard", "UK Standard", "Asian Fit Standard"]} active={measurements.standardizeSizing} onSelect={(val) => setMeasurements({ ...measurements, standardizeSizing: val })} isLight={isLight} />
              </div>
            </SectionWrapper>
          )}

          {/* 6. DEFAULT GARMENTS */}
          {activeTab === "garments" && (
            <SectionWrapper title="Default Garments" description="Pre-configure your default apparel templates and specs." isLight={isLight}>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Default Apparel Category</label>
                <PillSelector options={["Men's Wear", "Women's Wear", "Unisex", "Kids Wear"]} active={garments.category} onSelect={(val) => setGarments({ ...garments, category: val })} isLight={isLight} />
              </div>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Default Fabric Material</label>
                <PillSelector options={["Cotton", "Silk", "Denim", "Linen", "Polyester Blend", "Leather"]} active={garments.fabric} onSelect={(val) => setGarments({ ...garments, fabric: val })} isLight={isLight} />
              </div>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Default Fit Type</label>
                <PillSelector options={["Slim Fit", "Regular", "Relaxed / Oversized", "Tailored"]} active={garments.fit} onSelect={(val) => setGarments({ ...garments, fit: val })} isLight={isLight} />
              </div>
            </SectionWrapper>
          )}

          {/* 7. LANGUAGE & REGION */}
          {activeTab === "lang_region" && (
            <SectionWrapper title="Language & Region" description="Set localized language, date formatting, and regional currency." isLight={isLight}>
              <div style={grid2ColStyle}>
                <InputField label="Language" value={langRegion.language} onChange={(e) => setLangRegion({ ...langRegion, language: e.target.value })} isLight={isLight} />
                <InputField label="Country / Region" value={langRegion.country} onChange={(e) => setLangRegion({ ...langRegion, country: e.target.value })} isLight={isLight} />
                <InputField label="Currency" value={langRegion.currency} onChange={(e) => setLangRegion({ ...langRegion, currency: e.target.value })} isLight={isLight} />
                <InputField label="Time Zone" value={langRegion.timeZone} onChange={(e) => setLangRegion({ ...langRegion, timeZone: e.target.value })} isLight={isLight} />
              </div>
              <div style={{ marginTop: "20px", textAlign: "right" }}>
                <button style={btnPrimaryStyle} onClick={handleSave}>Update Region</button>
              </div>
            </SectionWrapper>
          )}

          {/* 8. CLOUD & BACKUP */}
          {activeTab === "cloud" && (
            <SectionWrapper title="Cloud & Backup" description="Configure auto-sync settings and off-site cloud storage." isLight={isLight}>
              <RowItem title="Automatic Cloud Sync" description="Seamlessly back up your ongoing designs to cloud servers." isLight={isLight}>
                <Toggle checked={cloud.cloudSync} onChange={() => setCloud({ ...cloud, cloudSync: !cloud.cloudSync })} />
              </RowItem>
              <RowItem title="Auto-Save Canvas" description="Save work in progress automatically every few seconds." isLight={isLight}>
                <Toggle checked={cloud.autoSave} onChange={() => setCloud({ ...cloud, autoSave: !cloud.autoSave })} />
              </RowItem>
              <div style={{ marginTop: "20px" }}>
                <label style={labelStyle}>Backup Frequency</label>
                <PillSelector options={["Hourly", "Daily", "Weekly"]} active={cloud.autoBackupFrequency} onSelect={(val) => setCloud({ ...cloud, autoBackupFrequency: val })} isLight={isLight} />
              </div>
            </SectionWrapper>
          )}

          {/* 9. NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <SectionWrapper title="Notifications" description="Choose what alerts and updates you wish to receive." isLight={isLight}>
              <RowItem title="Security Alerts" description="Get notified about unusual activity and login attempts." isLight={isLight}>
                <Toggle checked={notifs.securityAlerts} onChange={() => setNotifs({ ...notifs, securityAlerts: !notifs.securityAlerts })} />
              </RowItem>
              <RowItem title="New Feature Updates" description="Receive emails about new features and updates." isLight={isLight}>
                <Toggle checked={notifs.emailFeatures} onChange={() => setNotifs({ ...notifs, emailFeatures: !notifs.emailFeatures })} />
              </RowItem>
              <RowItem title="Desktop Push Notifications" description="Allow instant push alerts on your desktop browser." isLight={isLight}>
                <Toggle checked={notifs.desktop} onChange={() => setNotifs({ ...notifs, desktop: !notifs.desktop })} />
              </RowItem>
              <RowItem title="Marketing & Offers" description="Receive news regarding promotional deals and subscriptions." isLight={isLight}>
                <Toggle checked={notifs.marketingEmails} onChange={() => setNotifs({ ...notifs, marketingEmails: !notifs.marketingEmails })} />
              </RowItem>
            </SectionWrapper>
          )}

          {/* 10. HISTORY & STORAGE */}
          {activeTab === "storage" && (
            <SectionWrapper title="History & Storage" description="Manage cached render assets and prompt logs." isLight={isLight}>
              <div style={{ ...infoBoxStyle, backgroundColor: isLight ? "#ffffff" : "#121215", borderColor: currentBorder }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span>Storage Used</span>
                  <strong style={{ color: "#FFD54F" }}>{storage.spaceUsedGB} GB / {storage.maxGB} GB</strong>
                </div>
                <div style={{ width: "100%", height: "6px", backgroundColor: isLight ? "#eee" : "#222", borderRadius: "3px", overflow: "hidden" }}>
                  <div style={{ width: `${(storage.spaceUsedGB / storage.maxGB) * 100}%`, height: "100%", backgroundColor: "#FFD54F" }} />
                </div>
              </div>
              <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
                <button style={{ ...btnSecondaryStyle, color: currentTextColor, borderColor: currentBorder }} onClick={() => showToast("Prompt history cleared!")}><Trash2 size={12} /> Clear Prompt History</button>
                <button style={{ ...btnSecondaryStyle, color: currentTextColor, borderColor: currentBorder }} onClick={() => showToast("AI images cache cleared!")}><Trash2 size={12} /> Clear AI Images</button>
              </div>
            </SectionWrapper>
          )}

          {/* 11. USAGE ANALYTICS */}
          {activeTab === "analytics" && (
            <SectionWrapper title="Usage Analytics" description="Monitor studio activity and credit expenditure." isLight={isLight}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
                <StatCard label="Designs Generated" value="342" isLight={isLight} />
                <StatCard label="AI Credits Used" value="1,420" isLight={isLight} />
                <StatCard label="Hours Saved" value="87 hrs" isLight={isLight} />
                <StatCard label="Storage" value="2.6 GB" isLight={isLight} />
              </div>
            </SectionWrapper>
          )}

          {/* 12. SUBSCRIPTION & BILLING */}
          {activeTab === "subscription" && (
            <SectionWrapper title="Subscription & Billing" description="Manage your studio membership plan and billing details." isLight={isLight}>
              <div style={{ ...infoBoxStyle, backgroundColor: isLight ? "#ffffff" : "#121215", borderColor: currentBorder, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <span style={{ fontSize: "11px", color: "#888" }}>CURRENT PLAN</span>
                  <h3 style={{ margin: 0, color: currentTextColor, fontSize: "18px" }}>FREE TIER</h3>
                </div>
                <button style={btnPrimaryStyle} onClick={() => showToast("Redirecting to upgrade checkout...")}>Upgrade to Pro →</button>
              </div>
              <div style={{ marginTop: "20px" }}>
                <h4 style={{ fontSize: "13px", color: currentTextColor, marginBottom: "8px" }}>Payment Methods</h4>
                <div style={{ ...infoBoxStyle, backgroundColor: isLight ? "#ffffff" : "#121215", borderColor: currentBorder, fontSize: "12px", color: "#888" }}>
                  No payment methods attached yet.
                </div>
              </div>
            </SectionWrapper>
          )}

          {/* 13. PERSONALIZATION */}
          {activeTab === "personalization" && (
            <SectionWrapper title="Personalization" description="Customize assistant interaction styles and workspace shortcuts." isLight={isLight}>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>AI Assistant Interaction Tone</label>
                <PillSelector options={["Professional", "Creative", "Concise", "Technical"]} active={personalization.aiTone} onSelect={(val) => setPersonalization({ ...personalization, aiTone: val })} isLight={isLight} />
              </div>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Default Startup Screen</label>
                <PillSelector options={["AI Canvas", "Recent Projects", "Analytics Dashboard"]} active={personalization.defaultStartPage} onSelect={(val) => setPersonalization({ ...personalization, defaultStartPage: val })} isLight={isLight} />
              </div>
            </SectionWrapper>
          )}

          {/* 14. CONNECTED ACCOUNTS */}
          {activeTab === "connected" && (
            <SectionWrapper title="Connected Accounts" description="Manage linked third-party integrations and accounts." isLight={isLight}>
              <RowItem title="Google Account" description={connected.google ? `Connected as ${profile.email}` : "Not connected"} isLight={isLight}>
                <button style={{ ...btnSecondaryStyle, color: currentTextColor, borderColor: currentBorder }} onClick={() => setConnected({ ...connected, google: !connected.google })}>
                  {connected.google ? "Disconnect" : "Connect"}
                </button>
              </RowItem>
              <RowItem title="Figma Account" description={connected.figma ? "Connected to Figma Cloud" : "Not connected"} isLight={isLight}>
                <button style={{ ...btnSecondaryStyle, color: currentTextColor, borderColor: currentBorder }} onClick={() => setConnected({ ...connected, figma: !connected.figma })}>
                  {connected.figma ? "Disconnect" : "Connect"}
                </button>
              </RowItem>
              <RowItem title="GitHub" description={connected.github ? "Connected" : "Not connected"} isLight={isLight}>
                <button style={{ ...btnSecondaryStyle, color: currentTextColor, borderColor: currentBorder }} onClick={() => setConnected({ ...connected, github: !connected.github })}>
                  {connected.github ? "Disconnect" : "Connect"}
                </button>
              </RowItem>
            </SectionWrapper>
          )}

          {/* 15. EXPORT SETTINGS */}
          {activeTab === "export" && (
            <SectionWrapper title="Export Settings" description="Set default export formats and resolution defaults." isLight={isLight}>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Default Output Format</label>
                <PillSelector options={["PNG / Vector SVG", "PDF CAD Spec Sheet", "JPEG High Res"]} active={exportSettings.format} onSelect={(val) => setExportSettings({ ...exportSettings, format: val })} isLight={isLight} />
              </div>
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Export Quality / DPI</label>
                <PillSelector options={["72 DPI (Web)", "150 DPI (Draft)", "300 DPI (Print)"]} active={exportSettings.resolution} onSelect={(val) => setExportSettings({ ...exportSettings, resolution: val })} isLight={isLight} />
              </div>
            </SectionWrapper>
          )}

          {/* 16. PRIVACY & GDPR */}
          {activeTab === "privacy" && (
            <SectionWrapper title="Privacy & GDPR" description="Control data visibility, telemetry, and GDPR settings." isLight={isLight}>
              <RowItem title="Private Workspace" description="Hide projects from public discovery feeds." isLight={isLight}>
                <Toggle checked={privacy.privateWorkspace} onChange={() => setPrivacy({ ...privacy, privateWorkspace: !privacy.privateWorkspace })} />
              </RowItem>
              <RowItem title="AI Model Training" description="Allow anonymized telemetry to train internal models." isLight={isLight}>
                <Toggle checked={privacy.allowAiLearning} onChange={() => setPrivacy({ ...privacy, allowAiLearning: !privacy.allowAiLearning })} />
              </RowItem>
              <div style={{ marginTop: "20px" }}>
                <button style={{ ...btnSecondaryStyle, color: currentTextColor, borderColor: currentBorder }} onClick={() => showToast("GDPR data archive generated and sent to email.")}>
                  <Download size={13} /> Export My Personal Data
                </button>
              </div>
            </SectionWrapper>
          )}

          {/* 17. HELP & SUPPORT */}
          {activeTab === "help" && (
            <SectionWrapper title="Help & Support" description="Access support documentation or contact customer assistance." isLight={isLight}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div style={{ ...infoBoxStyle, backgroundColor: isLight ? "#ffffff" : "#121215", borderColor: currentBorder }}>
                  <h4 style={{ margin: "0 0 4px 0", color: currentTextColor, fontSize: "14px" }}>Documentation</h4>
                  <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>Read user guides and step-by-step tutorials.</p>
                </div>
                <div style={{ ...infoBoxStyle, backgroundColor: isLight ? "#ffffff" : "#121215", borderColor: currentBorder }}>
                  <h4 style={{ margin: "0 0 4px 0", color: currentTextColor, fontSize: "14px" }}>Contact Support</h4>
                  <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>Get in touch with customer care team.</p>
                </div>
              </div>
            </SectionWrapper>
          )}

          {/* 18. DANGER ZONE */}
          {activeTab === "danger" && (
            <div style={dangerBoxStyle}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#FF4D4D", marginBottom: "12px" }}>
                <AlertTriangle size={20} />
                <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "700" }}>Danger Zone</h3>
              </div>
              <p style={{ fontSize: "12px", color: isLight ? "#555" : "#ccc", marginBottom: "20px" }}>
                Actions here are permanent and cannot be reversed.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <RowDanger
                  title="Delete All Projects"
                  desc="Permanently erase all CAD files."
                  btnText="Delete Projects"
                  onClick={() => { setDangerAction("Delete All Projects"); setModalType("danger"); }}
                />
                <RowDanger
                  title="Delete Account"
                  desc="Permanently remove your account."
                  btnText="Delete Account"
                  onClick={() => { setDangerAction("Delete Account"); setModalType("danger"); }}
                />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// --- HELPER COMPONENTS ---
function SectionWrapper({ title, description, children, isLight }) {
  return (
    <div>
      <div style={{ borderBottom: isLight ? "1px solid rgba(0,0,0,0.1)" : "1px solid rgba(255, 255, 255, 0.1)", paddingBottom: "16px", marginBottom: "24px" }}>
        <h2 style={{ fontSize: "18px", fontWeight: "700", color: isLight ? "#111" : "#ffffff", margin: 0 }}>{title}</h2>
        {description && <p style={{ fontSize: "12px", color: "#888888", marginTop: "4px", margin: 0 }}>{description}</p>}
      </div>
      {children}
    </div>
  );
}

function InputField({ label, value, onChange, placeholder = "", type = "text", isLight }) {
  return (
    <div style={{ marginBottom: "12px" }}>
      <label style={labelStyle}>{label}</label>
      <input 
        type={type} 
        style={{ ...inputStyle, backgroundColor: isLight ? "#ffffff" : "#121215", color: isLight ? "#111" : "#ffffff", borderColor: isLight ? "rgba(0,0,0,0.15)" : "rgba(255, 255, 255, 0.15)" }} 
        value={value} 
        placeholder={placeholder} 
        onChange={onChange} 
      />
    </div>
  );
}

function RowItem({ title, description, children, isLight }) {
  return (
    <div style={{ ...rowItemStyle, borderColor: isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.06)" }}>
      <div>
        <h4 style={{ margin: 0, fontSize: "13px", fontWeight: "600", color: isLight ? "#111" : "#ffffff" }}>{title}</h4>
        {description && <p style={{ margin: 0, fontSize: "11px", color: "#888888", marginTop: "2px" }}>{description}</p>}
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>{children}</div>
    </div>
  );
}

function RowDanger({ title, desc, btnText, onClick }) {
  return (
    <div style={{ ...rowItemStyle, borderColor: "rgba(255, 77, 77, 0.2)" }}>
      <div>
        <h4 style={{ margin: 0, fontSize: "13px", fontWeight: "600", color: "#FF6B6B" }}>{title}</h4>
        <p style={{ margin: 0, fontSize: "11px", color: "#aaaaaa" }}>{desc}</p>
      </div>
      <button style={btnDangerStyle} onClick={onClick}>{btnText}</button>
    </div>
  );
}

function PillSelector({ options, active, onSelect, isLight }) {
  return (
    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
      {options.map((opt) => {
        const isSelected = active === opt;
        return (
          <button
            key={opt}
            onClick={() => onSelect(opt)}
            style={{
              ...pillStyle,
              backgroundColor: isSelected ? "#FFD54F" : isLight ? "#e5e5e5" : "#141414",
              color: isSelected ? "#000000" : isLight ? "#333333" : "#cccccc",
              border: isSelected ? "1px solid #FFD54F" : isLight ? "1px solid rgba(0,0,0,0.1)" : "1px solid rgba(255,255,255,0.1)"
            }}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function Toggle({ checked, onChange }) {
  return (
    <div
      onClick={onChange}
      style={{
        width: "36px", height: "20px", borderRadius: "10px",
        backgroundColor: checked ? "#FFD54F" : "#2A2A2A",
        cursor: "pointer", position: "relative", transition: "all 0.2s ease"
      }}
    >
      <div
        style={{
          width: "16px", height: "16px", borderRadius: "50%",
          backgroundColor: checked ? "#000000" : "#888888",
          position: "absolute", top: "2px", left: checked ? "18px" : "2px",
          transition: "all 0.2s ease"
        }}
      />
    </div>
  );
}

function StatCard({ label, value, isLight }) {
  return (
    <div style={{ backgroundColor: isLight ? "#ffffff" : "#121212", border: "1px solid rgba(255, 213, 79, 0.15)", borderRadius: "10px", padding: "16px" }}>
      <span style={{ fontSize: "11px", color: "#888888", fontWeight: "600" }}>{label.toUpperCase()}</span>
      <h3 style={{ fontSize: "22px", color: "#FFD54F", margin: "4px 0 0 0", fontWeight: "700" }}>{value}</h3>
    </div>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div style={modalOverlayStyle}>
      <div style={modalContentStyle}>
        <h3 style={{ margin: "0 0 16px 0", color: "#fff", fontSize: "16px" }}>{title}</h3>
        {children}
      </div>
    </div>
  );
}

// --- INLINE STYLES ---
const pageContainerStyle = { backgroundColor: "#0b0c10", minHeight: "100vh", color: "#e1e1e1", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", position: "relative" };
const headerStyle = { padding: "20px 32px", borderBottom: "1px solid rgba(255, 255, 255, 0.1)", backgroundColor: "#08080a" };
const layoutGridStyle = { display: "grid", gridTemplateColumns: "240px 1fr", minHeight: "calc(100vh - 65px)" };
const sidebarStyle = { padding: "16px", borderRight: "1px solid rgba(255, 255, 255, 0.1)", display: "flex", flexDirection: "column", gap: "2px", backgroundColor: "#0d0e12" };
const contentPanelStyle = { padding: "32px 48px", maxWidth: "900px" };
const navButtonStyle = { display: "flex", alignItems: "center", gap: "10px", padding: "10px 14px", borderRadius: "6px", fontSize: "12px", border: "none", cursor: "pointer", width: "100%", textAlign: "left" };
const avatarStyle = { width: "52px", height: "52px", borderRadius: "50%", backgroundColor: "#FFD54F", color: "#000", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" };
const labelStyle = { display: "block", fontSize: "11px", fontWeight: "700", color: "#aaaaaa", marginBottom: "6px", textTransform: "uppercase" };
const inputStyle = { width: "100%", backgroundColor: "#121215", border: "1px solid rgba(255, 255, 255, 0.15)", borderRadius: "6px", padding: "10px 12px", color: "#ffffff", fontSize: "12px", outline: "none", boxSizing: "border-box" };
const textAreaStyle = { ...inputStyle, resize: "vertical" };
const grid2ColStyle = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" };
const rowItemStyle = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" };
const btnPrimaryStyle = { backgroundColor: "#FFD54F", color: "#000000", border: "none", padding: "8px 16px", borderRadius: "6px", fontSize: "12px", fontWeight: "700", cursor: "pointer" };
const btnSecondaryStyle = { backgroundColor: "transparent", color: "#ffffff", border: "1px solid rgba(255, 255, 255, 0.2)", padding: "8px 14px", borderRadius: "6px", fontSize: "12px", fontWeight: "600", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px" };
const btnDangerStyle = { backgroundColor: "rgba(255, 77, 77, 0.15)", color: "#FF4D4D", border: "1px solid rgba(255, 77, 77, 0.4)", padding: "6px 12px", borderRadius: "6px", fontSize: "11px", fontWeight: "700", cursor: "pointer" };
const pillStyle = { padding: "6px 14px", borderRadius: "20px", fontSize: "11px", fontWeight: "600", cursor: "pointer" };
const infoBoxStyle = { backgroundColor: "#121215", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: "8px", padding: "16px" };
const dangerBoxStyle = { backgroundColor: "rgba(255, 77, 77, 0.05)", border: "1px solid rgba(255, 77, 77, 0.2)", borderRadius: "12px", padding: "24px" };
const toastStyle = { position: "fixed", top: "20px", right: "20px", backgroundColor: "#1c1d22", border: "1px solid #FFD54F", padding: "12px 18px", borderRadius: "8px", color: "#ffffff", fontSize: "13px", display: "flex", alignItems: "center", gap: "10px", boxShadow: "0 4px 20px rgba(0,0,0,0.5)", zIndex: 1000 };
const modalOverlayStyle = { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999 };
const modalContentStyle = { backgroundColor: "#121215", border: "1px solid rgba(255,255,255,0.15)", padding: "24px", borderRadius: "12px", width: "400px", maxWidth: "90%" };