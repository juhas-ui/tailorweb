import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LogOut, LayoutDashboard, Sparkles, AlertTriangle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const authContext = useAuth ? useAuth() : {};
  const currentUser = authContext?.currentUser;

  // MODAL STATES
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const displayName =
  currentUser?.displayName
    ? currentUser.displayName.split(" ")[0]
    : currentUser?.email?.split("@")[0];

  // CONFIRMATION LOGOUT HANDLER
  const handleConfirmLogout = async () => {
    setLoggingOut(true);
    try {
      if (auth) await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("LOGOUT ERROR:", error);
    } finally {
      setLoggingOut(false);
      setShowLogoutModal(false);
    }
  };

  const navLinks = [
    { label: "HOME", path: "/" },
    { label: "DESIGNS", path: "/explore" },
    { label: "SIZE & FABRIC", path: "/studio" },
    { label: "HISTORY", path: "/history" },
    { label: "SETTINGS", path: "/settings" }
  ];

  return (
    <>
      <nav style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "rgba(15, 15, 15, 0.95)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid #222222",
        padding: "10px 20px",
        width: "100%",
        boxSizing: "border-box",
        position: "sticky",
        top: 0,
        zIndex: 100
      }}>
        
        {/* 1. BRAND LOGO */}
        <div 
          onClick={() => navigate("/")} 
          style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "6px", 
            cursor: "pointer", 
            whiteSpace: "nowrap",
            marginRight: "16px" 
          }}
        >
          <span style={{ 
            color: "#bde61a", 
            fontSize: "1.1rem", 
            fontWeight: "900", 
            letterSpacing: "1px" 
          }}>
            AI TAILOR
          </span>
        </div>

        {/* 2. CENTER NAVIGATION LINKS (COMPACT SPACING) */}
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "12px", 
          overflowX: "auto",
          scrollbarWidth: "none",
          whiteSpace: "nowrap"
        }}>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <button
                key={link.label}
                onClick={() => navigate(link.path)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: isActive ? "#facc15" : "#cccccc",
                  fontSize: "0.72rem",
                  fontWeight: "700",
                  letterSpacing: "0.5px",
                  cursor: "pointer",
                  padding: "6px 8px",
                  borderRadius: "4px",
                  transition: "all 0.2s ease",
                  whiteSpace: "nowrap"
                }}
                onMouseEnter={(e) => { if(!isActive) e.target.style.color = "#ffffff"; }}
                onMouseLeave={(e) => { if(!isActive) e.target.style.color = "#cccccc"; }}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* 3. USER PROFILE & ACTION BUTTONS */}
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "10px", 
          whiteSpace: "nowrap",
          marginLeft: "16px" 
        }}>
          
          {/* User Badge */}
          <div style={{
            backgroundColor: "#181818",
            border: "1px solid #2a2a2a",
            padding: "4px 10px",
            borderRadius: "16px",
            fontSize: "0.7rem",
            fontWeight: "700",
            color: "#e5e5e5",
            display: "flex",
            alignItems: "center",
            gap: "6px"
          }}>
            <span style={{ width: "6px", height: "6px", backgroundColor: "#facc15", borderRadius: "50%" }}></span>
            <span style={{ textTransform: "uppercase", maxWidth: "110px", overflow: "hidden", textOverflow: "ellipsis" }}>
              {displayName}
            </span>
          </div>

          {/* Go to Workspace Button */}
          <button
            onClick={() => navigate("/designer")}
            style={{
              backgroundColor: "#facc15",
              color: "#000000",
              border: "none",
              padding: "6px 14px",
              borderRadius: "6px",
              fontSize: "0.72rem",
              fontWeight: "800",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              letterSpacing: "0.5px"
            }}
          >
            <LayoutDashboard size={13} /> WORKSPACE
          </button>

          {/* Logout Button (Triggers Dialog) */}
          <button
            onClick={() => setShowLogoutModal(true)}
            style={{
              backgroundColor: "#1c1818",
              border: "1px solid #451a1a",
              color: "#f87171",
              padding: "6px 12px",
              borderRadius: "6px",
              fontSize: "0.72rem",
              fontWeight: "700",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px"
            }}
          >
            <LogOut size={13} /> LOGOUT
          </button>

        </div>

      </nav>

      {/* ================= PREMIUM LOGOUT DIALOG ================= */}
      {showLogoutModal && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 1000,
          backgroundColor: "rgba(0, 0, 0, 0.75)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px"
        }}>
          <div style={{
            backgroundColor: "#121212",
            border: "1px solid #282828",
            borderRadius: "16px",
            padding: "28px 24px",
            maxWidth: "360px",
            width: "100%",
            textAlign: "center",
            boxShadow: "0 20px 40px rgba(0,0,0,0.8)"
          }}>
            {/* Warning / Logout Icon */}
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              backgroundColor: "rgba(248, 113, 113, 0.1)",
              border: "1px solid rgba(248, 113, 113, 0.25)",
              color: "#f87171",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px auto"
            }}>
              <AlertTriangle size={22} />
            </div>

            {/* Title & Description */}
            <h3 style={{
              fontSize: "1.2rem",
              fontWeight: "900",
              color: "#ffffff",
              margin: "0 0 8px 0"
            }}>
              Logout
            </h3>
            <p style={{
              fontSize: "0.82rem",
              color: "#888888",
              margin: "0 0 24px 0",
              lineHeight: "1.4"
            }}>
              Are you sure you want to leave your workspace? Unsaved changes in your studio canvas may be lost.
            </p>

            {/* Action Buttons */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px"
            }}>
              <button
                onClick={() => setShowLogoutModal(false)}
                disabled={loggingOut}
                style={{
                  padding: "10px",
                  backgroundColor: "#1c1c1c",
                  border: "1px solid #2a2a2a",
                  borderRadius: "8px",
                  color: "#cccccc",
                  fontSize: "0.8rem",
                  fontWeight: "700",
                  cursor: "pointer"
                }}
              >
                Cancel
              </button>

              <button
                onClick={handleConfirmLogout}
                disabled={loggingOut}
                style={{
                  padding: "10px",
                  backgroundColor: "#f87171",
                  border: "none",
                  borderRadius: "8px",
                  color: "#000000",
                  fontSize: "0.8rem",
                  fontWeight: "800",
                  cursor: "pointer",
                  opacity: loggingOut ? 0.6 : 1
                }}
              >
                {loggingOut ? "Leaving..." : "Logout"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}