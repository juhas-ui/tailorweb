import React, { useState } from "react";
import { 
  Sparkles, ArrowRight, Lock, Mail, User, ShieldCheck, 
  Eye, EyeOff, AlertCircle 
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile 
} from "firebase/auth";
import { auth } from "../firebase";

const ACCENT_COLOR = "#20e1b7";

export default function Login() {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMsg) setErrorMsg("");
  };

  // Password Strength Evaluator
  const getPasswordStrength = (pass) => {
    if (!pass) return { label: "None", percent: 0, color: "#444" };
    let score = 0;
    if (pass.length >= 6) score += 25;
    if (pass.length >= 10) score += 25;
    if (/[A-Z]/.test(pass)) score += 25;
    if (/[0-9!@#$%^&*]/.test(pass)) score += 25;

    if (score <= 25) return { label: "Weak", percent: 25, color: "#ef4444" };
    if (score <= 50) return { label: "Average", percent: 50, color: "#f59e0b" };
    if (score <= 75) return { label: "Strong", percent: 75, color: "#3b82f6" };
    return { label: "Protected", percent: 100, color: ACCENT_COLOR };
  };

  const passStrength = getPasswordStrength(formData.password);

  // Authentication Submission Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      if (isSignUp) {
        // Firebase Create User
        const userCredential = await createUserWithEmailAndPassword(
          auth, 
          formData.email, 
          formData.password
        );

        // Set Display Name
        const fullName = `${formData.firstName} ${formData.lastName}`.trim() || formData.username;
        await updateProfile(userCredential.user, {
          displayName: fullName
        });

      } else {
        // Firebase Login User
        await signInWithEmailAndPassword(auth, formData.email, formData.password);
      }

      // Direct to Designer Workspace after auth
      navigate("/designer");
    } catch (err) {
      console.error("Authentication Error:", err);
      // Clean up Firebase error codes for users
      const cleanError = err.message
        .replace("Firebase: ", "")
        .replace(/auth\/(.*?)\)/, "$1")
        .replaceAll("-", " ");
      setErrorMsg(cleanError.toUpperCase());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      backgroundColor: "#0a0a0a",
      color: "#ffffff",
      fontFamily: "system-ui, -apple-system, sans-serif"
    }}>
      
      {/* ================= LEFT SIDE: HIGH-FASHION VISUAL ================= */}
      <div style={{
        flex: 1,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "48px",
        overflow: "hidden",
        backgroundImage: `linear-gradient(to bottom, rgba(10, 10, 10, 0.4), rgba(10, 10, 10, 0.85)), url('https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&auto=format&fit=crop&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}>
        
        {/* Top Brand Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", zIndex: 2, cursor: "pointer" }} onClick={() => navigate("/")}>
          <div style={{ width: "32px", height: "32px", borderRadius: "6px", backgroundColor: ACCENT_COLOR, color: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Sparkles size={18} />
          </div>
          <span style={{ fontSize: "1.2rem", fontWeight: "900", letterSpacing: "1.5px", color: "#fff" }}>
            AI TAILOR <span style={{ fontSize: "0.65rem", background: ACCENT_COLOR, color: "#000", padding: "2px 6px", borderRadius: "4px", verticalAlign: "middle" }}>STUDIO</span>
          </span>
        </div>

        {/* Center Hero Captions */}
        <div style={{ zIndex: 2, maxWidth: "520px", marginBottom: "40px" }}>
          <span style={{ backgroundColor: "rgba(0,0,0,0.75)", border: `1px solid ${ACCENT_COLOR}`, color: ACCENT_COLOR, padding: "6px 12px", borderRadius: "12px", fontSize: "0.72rem", fontWeight: "800", display: "inline-block", marginBottom: "16px" }}>
            CREATION STARTS HERE
          </span>
          <h1 style={{ 
            fontSize: "3rem", 
            fontWeight: "900", 
            lineHeight: "1.15", 
            marginBottom: "16px", 
            letterSpacing: "-0.5px" 
          }}>
            Design Clothes With Artificial Intelligence
          </h1>
          <p style={{ 
            fontSize: "1rem", 
            color: "#aaa", 
            lineHeight: "1.6", 
            fontWeight: "500" 
          }}>
            Access next-generation generative AI fashion tools, precision body measurements, and 3D outfit fitting—engineered for visionary designers and creators.
          </p>
        </div>

        {/* Bottom Credits */}
        <div style={{ zIndex: 2, fontSize: "0.75rem", color: "#666666" }}>
          Curated for AI Fashion Creators • 2026 Studio Vision
        </div>

      </div>

      {/* ================= RIGHT SIDE: FORM CONTAINER ================= */}
      <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 60px",
        backgroundColor: "#0d0d0d"
      }}>
        
        <div style={{ width: "100%", maxWidth: "440px" }}>
          
          {/* Header Title */}
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: "900", margin: "0 0 8px 0" }}>
              {isSignUp ? "Create Studio Account" : "Welcome Back"}
            </h2>
            <p style={{ fontSize: "0.85rem", color: "#aaa", margin: 0 }}>
              {isSignUp ? "Already have an account? " : "Don't have an account? "}
              <button
                type="button"
                onClick={() => { setIsSignUp(!isSignUp); setErrorMsg(""); }}
                style={{
                  background: "none",
                  border: "none",
                  color: ACCENT_COLOR,
                  fontWeight: "800",
                  cursor: "pointer",
                  textDecoration: "underline",
                  marginLeft: "4px"
                }}
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </div>

          {/* Error Banner */}
          {errorMsg && (
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "rgba(239, 68, 68, 0.1)",
              border: "1px solid #ef4444",
              color: "#ef4444",
              padding: "10px 14px",
              borderRadius: "8px",
              fontSize: "0.78rem",
              fontWeight: "700",
              marginBottom: "18px"
            }}>
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            
            {/* First & Last Name (Sign Up Only) */}
            {isSignUp && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={labelStyle}>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Alexander"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="McQueen"
                    style={inputStyle}
                  />
                </div>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label style={labelStyle}>Email Address</label>
              <div style={{ position: "relative" }}>
                <Mail size={16} style={iconInInputStyle} />
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="designer@fashion.com"
                  style={inputStyleWithIcon}
                />
              </div>
            </div>

            {/* Username (Sign Up Only) */}
            {isSignUp && (
              <div>
                <label style={labelStyle}>Username</label>
                <div style={{ position: "relative" }}>
                  <User size={16} style={iconInInputStyle} />
                  <input
                    type="text"
                    name="username"
                    required
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="studio_creator"
                    style={inputStyleWithIcon}
                  />
                </div>
              </div>
            )}

            {/* Password Field */}
            <div>
              <label style={labelStyle}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={16} style={iconInInputStyle} />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••••••"
                  style={inputStyleWithIcon}
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)} 
                  style={eyeToggleStyle}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {/* Password Strength Indicator for Signup */}
              {isSignUp && formData.password && (
                <div style={{ marginTop: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.68rem", fontWeight: "800", color: passStrength.color, marginBottom: "4px" }}>
                    <span>PASSWORD STRENGTH</span>
                    <span>{passStrength.label}</span>
                  </div>
                  <div style={{ width: "100%", height: "4px", backgroundColor: "#222", borderRadius: "2px", overflow: "hidden" }}>
                    <div style={{ width: `${passStrength.percent}%`, height: "100%", backgroundColor: passStrength.color, transition: "all 0.3s ease" }} />
                  </div>
                </div>
              )}
            </div>

            {/* Security Shield Callout */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "#141414",
              border: "1px solid #222",
              padding: "10px 14px",
              borderRadius: "8px",
              marginTop: "4px"
            }}>
              <ShieldCheck size={18} color={ACCENT_COLOR} />
              <span style={{ fontSize: "0.75rem", color: "#aaa", fontWeight: "600" }}>
                Protected by Encrypted Firebase Auth
              </span>
            </div>

            {/* Submit Action Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                backgroundColor: ACCENT_COLOR,
                color: "#000000",
                border: "none",
                padding: "12px",
                borderRadius: "8px",
                fontSize: "0.85rem",
                fontWeight: "900",
                cursor: loading ? "wait" : "pointer",
                marginTop: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                letterSpacing: "0.5px",
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? "AUTHENTICATING..." : isSignUp ? "JOIN STUDIO WORKSPACE" : "ENTER CANVAS"} <ArrowRight size={16} />
            </button>

          </form>

          {/* Footer Terms */}
          <p style={{
            fontSize: "0.72rem",
            color: "#555555",
            textAlign: "center",
            marginTop: "24px",
            lineHeight: "1.5"
          }}>
            By proceeding, you agree to our <a href="#" style={{ color: "#888", textDecoration: "underline" }}>Terms of Service</a> and <a href="#" style={{ color: "#888", textDecoration: "underline" }}>Privacy Policy</a>.
          </p>

        </div>

      </div>

    </div>
  );
}

// --- SHARED FORM STYLES ---
const labelStyle = {
  display: "block",
  fontSize: "0.72rem",
  fontWeight: "800",
  marginBottom: "6px",
  color: "#aaa",
  letterSpacing: "0.5px"
};

const inputStyle = {
  width: "100%",
  backgroundColor: "#141414",
  border: "1px solid #2a2a2a",
  color: "#ffffff",
  padding: "12px 14px",
  borderRadius: "8px",
  fontSize: "0.85rem",
  outline: "none",
  boxSizing: "border-box"
};

const inputStyleWithIcon = {
  ...inputStyle,
  paddingLeft: "42px"
};

const iconInInputStyle = {
  position: "absolute",
  left: "14px",
  top: "50%",
  transform: "translateY(-50%)",
  color: "#666"
};

const eyeToggleStyle = {
  position: "absolute",
  right: "14px",
  top: "50%",
  transform: "translateY(-50%)",
  background: "none",
  border: "none",
  color: "#666",
  cursor: "pointer"
};