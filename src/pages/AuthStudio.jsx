import React, { useState, useEffect } from "react";
import { 
  Sparkles, ArrowRight, Lock, Mail, Globe, 
  Fingerprint, QrCode, Eye, EyeOff, X, Scissors, CheckCircle, User, Phone,
  AlertCircle, CheckCircle2
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  sendPasswordResetEmail,
  updateProfile,
  signInWithPopup
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";

const BRAND_ACCENT = "#20e1b7";

// --- COUNTRY CODES LIST FOR PHONE SELECTION ---
const COUNTRY_CODES = [
  { code: "+65", country: "Singapore (SG)" },
  { code: "+91", country: "India (IN)" },
  { code: "+1", country: "USA / Canada (US/CA)" },
  { code: "+44", country: "UK (GB)" },
  { code: "+971", country: "UAE (AE)" },
  { code: "+61", country: "Australia (AU)" },
  { code: "+49", country: "Germany (DE)" },
  { code: "+33", country: "France (FR)" },
  { code: "+81", country: "Japan (JP)" },
  { code: "+86", country: "China (CN)" },
  { code: "+60", country: "Malaysia (MY)" },
  { code: "+62", country: "Indonesia (ID)" },
  { code: "+63", country: "Philippines (PH)" },
  { code: "+82", country: "South Korea (KR)" },
  { code: "+39", country: "Italy (IT)" },
  { code: "+34", country: "Spain (ES)" },
  { code: "+7", country: "Russia (RU)" },
  { code: "+55", country: "Brazil (BR)" },
  { code: "+27", country: "South Africa (ZA)" },
  { code: "+966", country: "Saudi Arabia (SA)" },
  { code: "+94", country: "Sri Lanka (LK)" },
  { code: "+880", country: "Bangladesh (BD)" },
  { code: "+92", country: "Pakistan (PK)" },
  { code: "+977", country: "Nepal (NP)" },
  { code: "+64", country: "New Zealand (NZ)" },
  { code: "+41", country: "Switzerland (CH)" },
  { code: "+31", country: "Netherlands (NL)" },
  { code: "+46", country: "Sweden (SE)" },
  { code: "+47", country: "Norway (NO)" },
  { code: "+45", country: "Denmark (DK)" },
  { code: "+351", country: "Portugal (PT)" },
  { code: "+30", country: "Greece (GR)" },
  { code: "+353", country: "Ireland (IE)" },
  { code: "+90", country: "Turkey (TR)" },
  { code: "+20", country: "Egypt (EG)" },
  { code: "+234", country: "Nigeria (NG)" },
  { code: "+254", country: "Kenya (KE)" },
  { code: "+52", country: "Mexico (MX)" },
  { code: "+54", country: "Argentina (AR)" },
  { code: "+56", country: "Chile (CL)" },
  { code: "+57", country: "Colombia (CO)" },
  { code: "+84", country: "Vietnam (VN)" },
  { code: "+66", country: "Thailand (TH)" }
];

// --- EDITORIAL CAPTIONS ---
const FASHION_QUOTES = [
  "Creation starts here. Where generative AI meets precision craftsmanship.",
  "Access high-resolution generative fashion tools built for professionals.",
  "Elegance refined through algorithms, patterns, and intelligent draping.",
  "Designing the future of apparel, one pixel and thread at a time.",
  "Translate creative direction into production-ready digital fashion."
];

// --- TRANSLATIONS DICTIONARY ---
const TRANSLATIONS = {
  EN: {
    welcome: "Welcome Back",
    studioAuth: "STUDIO AUTHENTICATION",
    loginDesc: "Sign in to continue accessing your 3D design canvas.",
    email: "EMAIL ADDRESS",
    password: "PASSWORD",
    confirmPass: "CONFIRM PASSWORD",
    forgot: "Forgot?",
    remember: "Remember studio session",
    biometric: "Biometric",
    enterBtn: "ENTER STUDIO",
    orContinue: "OR CONTINUE WITH",
    newToStudio: "New to AI Tailor?",
    createAccount: "Create Account",
    alreadyAccount: "Already have an account?",
    login: "Login",
    persona: "Select Persona",
    personaSub: "Choose your primary profile configuration.",
    personalInfo: "Personal Information",
    personalSub: "Enter your basic details & email address.",
    firstName: "FIRST NAME",
    lastName: "LAST NAME",
    phone: "PHONE NUMBER",
    continue: "CONTINUE →",
    security: "Security Credentials",
    securitySub: "Set a strong password with multi-factor protection.",
    setupComplete: "Setup Complete",
    setupSub: "Your personalized AI Tailor environment is ready.",
    enterCanvas: "CREATE ACCOUNT & ENTER STUDIO",
    resetPass: "Reset Password",
    enterEmailReset: "Enter your registered email to receive a password reset link.",
    sendOtp: "SEND RESET LINK",
    verifyOtp: "Check Email",
    otpSentTo: "We sent a reset link to",
    verifyAndProceed: "PROCEED TO LOGIN",
    scanQr: "SCAN QR TO LOGIN",
    scanSub: "Use your AI Tailor Mobile App to authenticate quickly.",
    qrActive: "● QR SCANNER ACTIVE & READY"
  },
  TA: {
    welcome: "மீண்டும் வருக",
    studioAuth: "ஸ்டுடியோ அங்கீகாரம்",
    loginDesc: "உங்கள் 3D வடிவமைப்பு கேன்வாஸை அணுக உள்நுழைக.",
    email: "மின்னஞ்சல் முகவரி",
    password: "கடவுச்சொல்",
    confirmPass: "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
    forgot: "மறந்துவிட்டதா?",
    remember: "அமர்வை நினைவில் கொள்க",
    biometric: "பயோமெட்ரிக்",
    enterBtn: "ஸ்டுடியோவிற்குள் நுழைக",
    orContinue: "அல்லது தொடரவும்",
    newToStudio: "புதிய பயனரா?",
    createAccount: "கணக்கை உருவாக்கு",
    alreadyAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
    login: "உள்நுழை",
    persona: "சுயவிவரத்தைத் தேர்ந்தெடுக்கவும்",
    personaSub: "முதன்மை சுயவிவரத்தை தேர்வு செய்யவும்.",
    personalInfo: "தனிப்பட்ட விவரங்கள்",
    personalSub: "அடிப்படை விவரங்களை உள்ளிடவும்.",
    firstName: "முதல் பெயர்",
    lastName: "கடைசி பெயர்",
    phone: "தொலைபேசி எண்",
    continue: "தொடரவும் →",
    security: "பாதுகாப்பு சான்றுகள்",
    securitySub: "வலுவான கடவுச்சொல்லை அமைக்கவும்.",
    setupComplete: "அமைவு முடிந்தது",
    setupSub: "உங்கள் AI தையல் சூழல் தயார்.",
    enterCanvas: "கணக்கை உருவாக்கி நுழைக",
    resetPass: "கடவுச்சொல்லை மீட்டமை",
    enterEmailReset: "மீட்டமைப்பு இணைப்பைப் பெற மின்னஞ்சலை உள்ளிடவும்.",
    sendOtp: "இணைப்பை அனுப்பு",
    verifyOtp: "மின்னஞ்சலைச் சரிபார்க்கவும்",
    otpSentTo: "மீட்டமைப்பு இணைப்பு அனுப்பப்பட்டது:",
    verifyAndProceed: "உள்நுழைவுக்குச் செல்லவும்",
    scanQr: "QR குறியீட்டை ஸ்கேன் செய்",
    scanSub: "உள்நுழைய மொபைல் பயன்பாட்டைப் பயன்படுத்தவும்.",
    qrActive: "● QR ஸ்கேனர் தயாராக உள்ளது"
  },
  ML: {
    welcome: "വീണ്ടും സ്വാഗതം",
    studioAuth: "സ്റ്റുഡിയോ പ്രാമാണീകരണം",
    loginDesc: "നിങ്ങളുടെ 3D ഡിസൈൻ ക്യാൻവാസ് ആക്‌സസ് ചെയ്യാൻ ലോഗിൻ ചെയ്യുക.",
    email: "ഇമെയിൽ വിലാസം",
    password: "പാസ്‌വേഡ്",
    confirmPass: "പാസ്‌വേഡ് ഉറപ്പാക്കുക",
    forgot: "മറന്നുപോയോ?",
    remember: "സെഷൻ ഓർമ്മിക്കുക",
    biometric: "ബയോമെട്രിക്",
    enterBtn: "സ്റ്റുഡിയോയിൽ പ്രവേശിക്കുക",
    orContinue: "അല്ലെങ്കിൽ തുടരുക",
    newToStudio: "പുതിയ ആളാണോ?",
    createAccount: "അക്കൗണ്ട് ഉണ്ടാക്കുക",
    alreadyAccount: "ഇനിയും അക്കൗണ്ട് ഉണ്ടോ?",
    login: "ലോഗിൻ",
    persona: "പ്രൊഫൈൽ തിരഞ്ഞെടുക്കുക",
    personaSub: "നിങ്ങളുടെ പ്രധാന പ്രൊഫൈൽ തിരഞ്ഞെടുക്കുക.",
    personalInfo: "വ്യക്തിഗത വിവരങ്ങൾ",
    personalSub: "അടിസ്ഥാന വിവരങ്ങൾ നൽകുക.",
    firstName: "ആദ്യ പേര്",
    lastName: "അവസാന പേര്",
    phone: "ഫോൺ നമ്പർ",
    continue: "തുടരുക →",
    security: "സുരക്ഷാ പാസ്‌വേഡ്",
    securitySub: "ശക്തമായ പാസ്‌വേഡ് സജ്ജമാക്കുക.",
    setupComplete: "സജ്ജീകരണം പൂർത്തിയായി",
    setupSub: "നിങ്ങളുടെ AI തയ്യൽ ക്യാൻവാസ് തയ്യാറാണ്.",
    enterCanvas: "അക്കൗണ്ട് സൃഷ്ടിച്ച് പ്രവേശിക്കുക",
    resetPass: "പാസ്‌വേഡ് റീസെറ്റ് ചെയ്യുക",
    enterEmailReset: "റീസെറ്റ് ലിങ്ക് നേടാൻ ഇമെയിൽ നൽകുക.",
    sendOtp: "ലിങ്ക് അയയ്ക്കുക",
    verifyOtp: "ഇമെയിൽ പരിശോധിക്കുക",
    otpSentTo: "റീസെറ്റ് ലിങ്ക് അയച്ചു:",
    verifyAndProceed: "ലോഗിനിലേക്ക് തുടരുക",
    scanQr: "QR സ്കാൻ ചെയ്ത് ലോഗിൻ ചെയ്യുക",
    scanSub: "ലോഗിൻ ചെയ്യാൻ മൊബൈൽ ആപ്പ് ഉപയോഗിക്കുക.",
    qrActive: "● QR സ്കാനർ സജീവമാണ്"
  },
  HI: {
    welcome: "वापसी पर स्वागत है",
    studioAuth: "स्टूडियो प्रमाणीकरण",
    loginDesc: "अपने 3D डिज़ाइन कैनवास को एक्सेस करने के लिए साइन इन करें।",
    email: "ईमेल पता",
    password: "पासवर्ड",
    confirmPass: "पासवर्ड की पुष्टि करें",
    forgot: "भूल गए?",
    remember: "सत्र याद रखें",
    biometric: "बायोमेट्रिक",
    enterBtn: "स्टूडियो में प्रवेश करें",
    orContinue: "या इसके साथ जारी रखें",
    newToStudio: "नए उपयोगकर्ता हैं?",
    createAccount: "खाता बनाएं",
    alreadyAccount: "क्या आपके पास पहले से एक खाता मौजूद है?",
    login: "लॉग इन करें",
    persona: "प्रोफ़ाइल चुनें",
    personaSub: "अपनी प्राथमिक प्रोफ़ाइल चुनें।",
    personalInfo: "व्यक्तिगत जानकारी",
    personalSub: "अपना विवरण दर्ज करें।",
    firstName: "पहला नाम",
    lastName: "अंतिम नाम",
    phone: "फोन नंबर",
    continue: "जारी रखें →",
    security: "सुरक्षा क्रेडेंशियल",
    securitySub: "एक मजबूत पासवर्ड सेट करें।",
    setupComplete: "सेटअप पूर्ण हुआ",
    setupSub: "आपका AI टेलर वातावरण तैयार है।",
    enterCanvas: "खाता बनाएं और प्रवेश करें",
    resetPass: "पासवर्ड रीसेट करें",
    enterEmailReset: "रीसेट लिंक प्राप्त करने के लिए ईमेल दर्ज करें।",
    sendOtp: "लिंक भेजें",
    verifyOtp: "ईमेल जांचें",
    otpSentTo: "रीसेट लिंक भेजा गया है:",
    verifyAndProceed: "लॉगिन पर आगे बढ़ें",
    scanQr: "लॉगिन करने के लिए QR स्कैन करें",
    scanSub: "लॉगिन करने के लिए मोबाइल ऐप का उपयोग करें।",
    qrActive: "● QR स्कैनर सक्रिय है"
  }
};

// --- BRAND SVG ICONS ---
const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"/>
    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"/>
    <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12s.7 2.3 1.9 4.7l3.7-2.9z"/>
    <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.67-.82 1.13-1.96.99-3.11-.98.04-2.17.66-2.87 1.48-.63.73-1.18 1.89-1.03 3.02 1.1.09 2.22-.56 2.91-1.39"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const MicrosoftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path fill="#F25022" d="M1 1h10v10H1z"/>
    <path fill="#7FBA00" d="M13 1h10v10H1z"/>
    <path fill="#00A4EF" d="M1 13h10v10H1z"/>
    <path fill="#FFB900" d="M13 13h10v10H1z"/>
  </svg>
);

// --- COMPONENT STYLES ---
const labelStyle = {
  fontSize: "0.72rem",
  fontWeight: "800",
  color: "#aaa",
  letterSpacing: "1px",
  display: "block",
  marginBottom: "6px"
};

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  backgroundColor: "#141414",
  border: "1px solid #2a2a2a",
  borderRadius: "8px",
  color: "#fff",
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

const actionBtnStyle = {
  width: "100%",
  padding: "14px",
  backgroundColor: BRAND_ACCENT,
  color: "#000",
  fontWeight: "900",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "0.85rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  marginTop: "12px",
  letterSpacing: "0.5px"
};

const backBtnStyle = {
  background: "none",
  border: "none",
  color: "#888",
  fontSize: "0.75rem",
  fontWeight: "800",
  cursor: "pointer",
  padding: 0,
  marginBottom: "16px",
  display: "inline-block"
};

const stepTitleStyle = {
  fontSize: "1.8rem",
  fontWeight: "900",
  margin: "0 0 6px 0",
  color: "#fff"
};

const stepSubStyle = {
  fontSize: "0.82rem",
  color: "#888",
  margin: "0 0 20px 0"
};

const socialBtnStyle = {
  backgroundColor: "#141414",
  border: "1px solid #282828",
  borderRadius: "8px",
  padding: "10px",
  color: "#fff",
  fontSize: "0.72rem",
  fontWeight: "700",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "6px"
};

export default function AuthStudio() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isSignUp, setIsSignUp] = useState(location.pathname === "/signup");
  const [currentStep, setCurrentStep] = useState(1);
  const [lang, setLang] = useState("EN");
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [fadeState, setFadeState] = useState("fade-in");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  
  // REAL FIREBASE LOADING & MESSAGING STATES
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");

  // FORGOT PASSWORD STATES
  const [isForgotPass, setIsForgotPass] = useState(false);
  const [forgotStep, setForgotStep] = useState(1);
  const [resetEmail, setResetEmail] = useState("");

  // FORM STATES
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  // SIGNUP FORM DATA
  const [signupData, setSignupData] = useState({
    accountType: "Fashion Designer",
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "+65",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const txt = TRANSLATIONS[lang] || TRANSLATIONS.EN;

  // ROUTE SYNC
  useEffect(() => {
    setIsSignUp(location.pathname === "/signup");
    setErrorMsg("");
    setInfoMsg("");
    setCurrentStep(1);
  }, [location.pathname]);

  // PASSWORD STRENGTH EVALUATOR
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
    return { label: "Protected", percent: 100, color: BRAND_ACCENT };
  };

  const passStrength = getPasswordStrength(signupData.password);

  // QUOTE TRANSITION EFFECT
  useEffect(() => {
    const quoteInterval = setInterval(() => {
      setFadeState("fade-out");
      setTimeout(() => {
        setQuoteIndex((prev) => (prev + 1) % FASHION_QUOTES.length);
        setFadeState("fade-in");
      }, 600);
    }, 5000);
    return () => clearInterval(quoteInterval);
  }, []);

  // --- FIREBASE GOOGLE LOGIN HANDLER ---
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setErrorMsg("");

      await signInWithPopup(auth, googleProvider);

      navigate("/designer");
    } catch (err) {
      console.error("GOOGLE LOGIN ERROR:", err);
      const cleanError = err.message.replace("Firebase: ", "").replace(/auth\/(.*?)\)/, "$1").replaceAll("-", " ");
      setErrorMsg(cleanError.toUpperCase());
    } finally {
      setLoading(false);
    }
  };

  // --- FIREBASE LOGIN SUBMISSION ---
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setInfoMsg("");

    try {
      await signInWithEmailAndPassword(
        auth,
        loginEmail,
        loginPassword
      );
      navigate("/designer");
    } catch (err) {
      console.error("Login Error:", err);
      const cleanError = err.message.replace("Firebase: ", "").replace(/auth\/(.*?)\)/, "$1").replaceAll("-", " ");
      setErrorMsg(cleanError.toUpperCase());
    } finally {
      setLoading(false);
    }
  };

  // --- FIREBASE SIGNUP SUBMISSION ---
  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");

    if (signupData.password !== signupData.confirmPassword) {
      setErrorMsg("PASSWORDS DO NOT MATCH");
      return;
    }

    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        signupData.email,
        signupData.password
      );

      const fullName = `${signupData.firstName} ${signupData.lastName}`.trim();

      await updateProfile(userCredential.user, {
        displayName: fullName,
      });

      navigate("/designer");
      return;
    } catch (err) {
      console.error("SignUp Error:", err);
      const cleanError = err.message.replace("Firebase: ", "").replace(/auth\/(.*?)\)/, "$1").replaceAll("-", " ");
      setErrorMsg(cleanError.toUpperCase());
    } finally {
      setLoading(false);
    }
  };

  // --- FORGOT PASSWORD RESET LINK ---
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      await sendPasswordResetEmail(auth, resetEmail);
      setForgotStep(2);
    } catch (err) {
      console.error("Reset Error:", err);
      const cleanError = err.message.replace("Firebase: ", "").replace(/auth\/(.*?)\)/, "$1").replaceAll("-", " ");
      setErrorMsg(cleanError.toUpperCase());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: "relative",
      minHeight: "100vh",
      width: "100vw",
      backgroundColor: "#080808",
      color: "#ffffff",
      fontFamily: "system-ui, -apple-system, sans-serif",
      display: "flex",
      overflowX: "hidden"
    }}>

      {/* ================= QR CODE LOGIN MODAL ================= */}
      {showQRModal && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 10000,
          backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(10px)",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <div style={{
            backgroundColor: "#121212", border: `1px solid ${BRAND_ACCENT}`, borderRadius: "20px",
            padding: "36px", width: "340px", position: "relative", color: "#fff", textAlign: "center"
          }}>
            <button 
              onClick={() => setShowQRModal(false)}
              style={{ position: "absolute", top: "16px", right: "16px", background: "none", border: "none", color: "#888", cursor: "pointer" }}
            >
              <X size={20} />
            </button>
            <h3 style={{ margin: "0 0 6px 0", fontSize: "1.2rem", fontWeight: "900", color: BRAND_ACCENT }}>{txt.scanQr}</h3>
            <p style={{ fontSize: "0.75rem", color: "#aaa", marginBottom: "20px" }}>{txt.scanSub}</p>

            <div style={{ position: "relative", width: "180px", height: "180px", margin: "0 auto 20px auto", backgroundColor: "#fff", padding: "12px", borderRadius: "12px", overflow: "hidden" }}>
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=AITAILOR_STUDIO_AUTH_ACTIVE" alt="QR" style={{ width: "100%", height: "100%" }} />
            </div>

            <p style={{ fontSize: "0.7rem", color: BRAND_ACCENT, fontWeight: "700" }}>{txt.qrActive}</p>
          </div>
        </div>
      )}

      {/* ================= LEFT SIDE: HERO BANNER ================= */}
      <div style={{
        width: "50%", minHeight: "100vh", position: "relative",
        backgroundImage: "url('https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&auto=format&fit=crop&q=80')",
        backgroundSize: "cover", backgroundPosition: "center", display: "flex", flexDirection: "column",
        justifyContent: "space-between", padding: "40px", boxSizing: "border-box"
      }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.85) 100%)", zIndex: 1 }} />

        <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }} onClick={() => navigate("/")}>
            <div style={{ width: "38px", height: "38px", borderRadius: "8px", backgroundColor: BRAND_ACCENT, color: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Scissors size={22} />
            </div>
            <span style={{ fontSize: "1.2rem", fontWeight: "900", letterSpacing: "1.5px", color: "#fff" }}>
              AI TAILOR <span style={{ fontSize: "0.65rem", background: BRAND_ACCENT, color: "#000", padding: "2px 6px", borderRadius: "4px", verticalAlign: "middle" }}>STUDIO</span>
            </span>
          </div>

          <button onClick={() => setShowQRModal(true)} style={{ backgroundColor: "rgba(0,0,0,0.6)", border: `1px solid ${BRAND_ACCENT}`, color: "#fff", padding: "8px 14px", borderRadius: "10px", fontSize: "0.75rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", fontWeight: "800", backdropFilter: "blur(6px)" }}>
            <QrCode size={16} color={BRAND_ACCENT} /> {txt.scanQr}
          </button>
        </div>

        <div style={{ position: "relative", zIndex: 2, maxWidth: "520px" }}>
          <span style={{ backgroundColor: "rgba(0,0,0,0.75)", border: `1px solid ${BRAND_ACCENT}`, color: BRAND_ACCENT, padding: "6px 12px", borderRadius: "12px", fontSize: "0.72rem", fontWeight: "800", display: "inline-block", marginBottom: "16px" }}>
            CREATION STARTS HERE
          </span>
          <h1 style={{ 
            fontSize: "2.5rem", fontWeight: "900", lineHeight: "1.25", margin: "0 0 16px 0", color: "#fff", minHeight: "130px",
            opacity: fadeState === "fade-in" ? 1 : 0, transform: fadeState === "fade-in" ? "translateY(0px)" : "translateY(12px)",
            transition: "opacity 600ms ease-in-out, transform 600ms ease-in-out"
          }}>
            {FASHION_QUOTES[quoteIndex]}
          </h1>
        </div>
      </div>

      {/* ================= RIGHT SIDE: AUTH FORM ================= */}
      <div style={{ width: "50%", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "40px 60px", boxSizing: "border-box", backgroundColor: "#0a0a0a" }}>
        
        {/* Language Switcher */}
        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", backgroundColor: "#141414", padding: "6px 12px", borderRadius: "20px", border: `1px solid ${BRAND_ACCENT}` }}>
            <Globe size={14} color={BRAND_ACCENT} />
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value)}
              style={{ background: "transparent", border: "none", color: "#fff", fontSize: "0.78rem", fontWeight: "800", outline: "none", cursor: "pointer" }}
            >
              <option value="EN" style={{ background: "#111" }}>English</option>
              <option value="TA" style={{ background: "#111" }}>தமிழ் (Tamil)</option>
              <option value="ML" style={{ background: "#111" }}>മലയാളം (Malayalam)</option>
              <option value="HI" style={{ background: "#111" }}>हिन्दी (Hindi)</option>
            </select>
          </div>
        </div>

        {/* Form Container */}
        <div style={{ maxWidth: "440px", width: "100%", margin: "0 auto" }}>

          {/* Feedback Messages */}
          {errorMsg && (
            <div style={{ display: "flex", alignItems: "center", gap: "8px", backgroundColor: "rgba(239, 68, 68, 0.1)", border: "1px solid #ef4444", color: "#ef4444", padding: "10px 14px", borderRadius: "8px", fontSize: "0.78rem", fontWeight: "700", marginBottom: "18px" }}>
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {infoMsg && (
            <div style={{ display: "flex", alignItems: "center", gap: "8px", backgroundColor: "rgba(32, 225, 183, 0.1)", border: `1px solid ${BRAND_ACCENT}`, color: BRAND_ACCENT, padding: "10px 14px", borderRadius: "8px", fontSize: "0.78rem", fontWeight: "700", marginBottom: "18px" }}>
              <CheckCircle2 size={16} />
              <span>{infoMsg}</span>
            </div>
          )}
          
          {/* FORGOT PASSWORD FLOW */}
          {isForgotPass ? (
            <div>
              <button onClick={() => setIsForgotPass(false)} style={backBtnStyle}>
                ← BACK TO LOGIN
              </button>

              {forgotStep === 1 && (
                <form onSubmit={handleResetPassword}>
                  <h2 style={stepTitleStyle}>{txt.resetPass}</h2>
                  <p style={stepSubStyle}>{txt.enterEmailReset}</p>
                  <div style={{ marginBottom: "16px" }}>
                    <label style={labelStyle}>{txt.email}</label>
                    <input type="email" required placeholder="designer@gmail.com" value={resetEmail} onChange={(e) => setResetEmail(e.target.value)} style={inputStyle} />
                  </div>
                  <button type="submit" disabled={loading} style={{ ...actionBtnStyle, opacity: loading ? 0.7 : 1 }}>
                    {loading ? "SENDING..." : txt.sendOtp}
                  </button>
                </form>
              )}

              {forgotStep === 2 && (
                <div>
                  <h2 style={stepTitleStyle}>{txt.verifyOtp}</h2>
                  <p style={stepSubStyle}>{txt.otpSentTo} <strong style={{ color: BRAND_ACCENT }}>{resetEmail}</strong></p>
                  <button onClick={() => { setIsForgotPass(false); setForgotStep(1); }} style={actionBtnStyle}>
                    {txt.verifyAndProceed}
                  </button>
                </div>
              )}
            </div>
          ) : !isSignUp ? (
            /* LOGIN FORM */
            <div>
              <div style={{ marginBottom: "28px" }}>
                <span style={{ fontSize: "0.72rem", fontWeight: "800", color: BRAND_ACCENT, letterSpacing: "1px" }}>
                  {txt.studioAuth}
                </span>
                <h2 style={{ fontSize: "2.2rem", fontWeight: "900", margin: "6px 0 8px 0" }}>
                  {txt.welcome}
                </h2>
                <p style={{ fontSize: "0.85rem", color: "#888", margin: 0 }}>
                  {txt.loginDesc}
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <label style={labelStyle}>{txt.email}</label>
                  <div style={{ position: "relative" }}>
                    <Mail size={16} style={iconInInputStyle} />
                    <input type="email" required placeholder="designer@gmail.com" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} style={inputStyleWithIcon} />
                  </div>
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                    <label style={labelStyle}>{txt.password}</label>
                    <button type="button" onClick={() => { setIsForgotPass(true); setForgotStep(1); }} style={{ background: "none", border: "none", fontSize: "0.72rem", color: BRAND_ACCENT, cursor: "pointer", fontWeight: "700" }}>
                      {txt.forgot}
                    </button>
                  </div>
                  <div style={{ position: "relative" }}>
                    <Lock size={16} style={iconInInputStyle} />
                    <input type={showPassword ? "text" : "password"} required placeholder="••••••••••••" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} style={inputStyleWithIcon} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} style={eyeToggleStyle}>
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.78rem", color: "#ccc", cursor: "pointer" }}>
                    <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} style={{ accentColor: BRAND_ACCENT }} />
                    {txt.remember}
                  </label>
                  <button type="button" style={{ background: "transparent", border: "1px solid #282828", color: BRAND_ACCENT, padding: "4px 8px", borderRadius: "6px", fontSize: "0.7rem", fontWeight: "700", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                    <Fingerprint size={14} /> {txt.biometric}
                  </button>
                </div>

                <button type="submit" disabled={loading} style={{ ...actionBtnStyle, opacity: loading ? 0.7 : 1 }}>
                  {loading ? "AUTHENTICATING..." : txt.enterBtn} <ArrowRight size={16} />
                </button>
              </form>

              <div style={{ marginTop: "24px", textAlign: "center" }}>
                <div style={{ position: "relative", marginBottom: "18px" }}>
                  <div style={{ borderBottom: "1px solid #222" }} />
                  <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", backgroundColor: "#0a0a0a", padding: "0 10px", fontSize: "0.68rem", color: "#666", fontWeight: "800" }}>
                    {txt.orContinue}
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "8px" }}>
                  <button onClick={handleGoogleLogin} disabled={loading} style={socialBtnStyle}>
                    <GoogleIcon /> <span>Google</span>
                  </button>
                  <button style={socialBtnStyle}><AppleIcon /> <span>Apple</span></button>
                  <button style={socialBtnStyle}><GitHubIcon /> <span>GitHub</span></button>
                  <button style={socialBtnStyle}><MicrosoftIcon /> <span>MS</span></button>
                </div>

                <p style={{ fontSize: "0.8rem", color: "#888", marginTop: "20px" }}>
                  {txt.newToStudio}{" "}
                  <button onClick={() => navigate("/signup")} style={{ background: "none", border: "none", color: BRAND_ACCENT, fontWeight: "800", cursor: "pointer" }}>
                    {txt.createAccount}
                  </button>
                </p>
              </div>
            </div>
          ) : (
            /* MULTI-STEP SIGNUP FORM */
            <div>
              <div style={{ marginBottom: "20px" }}>
                <button onClick={() => navigate("/login")} style={backBtnStyle}>
                  ← BACK TO LOGIN
                </button>
                <div style={{ display: "flex", gap: "6px", marginTop: "6px" }}>
                  {[1, 2, 3].map((step) => (
                    <div key={step} style={{ flex: 1, height: "4px", borderRadius: "2px", backgroundColor: step <= currentStep ? BRAND_ACCENT : "#222" }} />
                  ))}
                </div>
              </div>

              {/* STEP 1: PERSONA */}
              {currentStep === 1 && (
                <div>
                  <h2 style={stepTitleStyle}>{txt.persona}</h2>
                  <p style={stepSubStyle}>{txt.personaSub}</p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
                    {[
                      { id: "Fashion Designer", title: "Fashion Designer / Atelier", desc: "For independent designers, tailors, and couture houses." },
                      { id: "Apparel Brand", title: "Apparel Brand / Manufacturer", desc: "For scaling clothing lines with automated digital tech packs." },
                      { id: "Student / Educator", title: "Student / Fashion Educator", desc: "For learning 3D garment construction and digital draping." }
                    ].map((persona) => {
                      const isSelected = signupData.accountType === persona.id;
                      return (
                        <div
                          key={persona.id}
                          onClick={() => setSignupData({ ...signupData, accountType: persona.id })}
                          style={{
                            padding: "16px",
                            borderRadius: "10px",
                            backgroundColor: isSelected ? "rgba(32, 225, 183, 0.08)" : "#141414",
                            border: `1px solid ${isSelected ? BRAND_ACCENT : "#222"}`,
                            cursor: "pointer",
                            transition: "all 0.2s ease"
                          }}
                        >
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                            <span style={{ fontSize: "0.9rem", fontWeight: "800", color: isSelected ? BRAND_ACCENT : "#fff" }}>
                              {persona.title}
                            </span>
                            {isSelected && <CheckCircle size={16} color={BRAND_ACCENT} />}
                          </div>
                          <p style={{ fontSize: "0.75rem", color: "#888", margin: 0 }}>{persona.desc}</p>
                        </div>
                      );
                    })}
                  </div>

                  <button type="button" onClick={() => setCurrentStep(2)} style={actionBtnStyle}>
                    {txt.continue}
                  </button>
                </div>
              )}

              {/* STEP 2: PERSONAL INFORMATION */}
              {currentStep === 2 && (
                <div>
                  <h2 style={stepTitleStyle}>{txt.personalInfo}</h2>
                  <p style={stepSubStyle}>{txt.personalSub}</p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "20px" }}>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <div style={{ flex: 1 }}>
                        <label style={labelStyle}>{txt.firstName}</label>
                        <div style={{ position: "relative" }}>
                          <User size={16} style={iconInInputStyle} />
                          <input
                            type="text"
                            required
                            placeholder="John"
                            value={signupData.firstName}
                            onChange={(e) => setSignupData({ ...signupData, firstName: e.target.value })}
                            style={inputStyleWithIcon}
                          />
                        </div>
                      </div>
                      <div style={{ flex: 1 }}>
                        <label style={labelStyle}>{txt.lastName}</label>
                        <input
                          type="text"
                          required
                          placeholder="Doe"
                          value={signupData.lastName}
                          onChange={(e) => setSignupData({ ...signupData, lastName: e.target.value })}
                          style={inputStyle}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={labelStyle}>{txt.email}</label>
                      <div style={{ position: "relative" }}>
                        <Mail size={16} style={iconInInputStyle} />
                        <input
                          type="email"
                          required
                          placeholder="designer@gmail.com"
                          value={signupData.email}
                          onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                          style={inputStyleWithIcon}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={labelStyle}>{txt.phone}</label>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <select
                          value={signupData.countryCode}
                          onChange={(e) => setSignupData({ ...signupData, countryCode: e.target.value })}
                          style={{
                            backgroundColor: "#141414",
                            border: "1px solid #2a2a2a",
                            borderRadius: "8px",
                            color: "#fff",
                            fontSize: "0.8rem",
                            padding: "0 8px",
                            outline: "none",
                            cursor: "pointer",
                            maxWidth: "110px"
                          }}
                        >
                          {COUNTRY_CODES.map((item) => (
                            <option key={item.code + item.country} value={item.code} style={{ background: "#111" }}>
                              {item.code} ({item.country.split(" ")[0]})
                            </option>
                          ))}
                        </select>
                        <div style={{ position: "relative", flex: 1 }}>
                          <Phone size={16} style={iconInInputStyle} />
                          <input
                            type="tel"
                            placeholder="98765 43210"
                            value={signupData.phone}
                            onChange={(e) => setSignupData({ ...signupData, phone: e.target.value })}
                            style={inputStyleWithIcon}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button type="button" onClick={() => setCurrentStep(1)} style={{ ...actionBtnStyle, backgroundColor: "#222", color: "#fff" }}>
                      BACK
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!signupData.firstName || !signupData.email) {
                          setErrorMsg("PLEASE FILL IN ALL REQUIRED FIELDS");
                          return;
                        }
                        setErrorMsg("");
                        setCurrentStep(3);
                      }}
                      style={actionBtnStyle}
                    >
                      {txt.continue}
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: SECURITY CREDENTIALS & SUBMISSION */}
              {currentStep === 3 && (
                <form onSubmit={handleSignUpSubmit}>
                  <h2 style={stepTitleStyle}>{txt.security}</h2>
                  <p style={stepSubStyle}>{txt.securitySub}</p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "20px" }}>
                    <div>
                      <label style={labelStyle}>{txt.password}</label>
                      <div style={{ position: "relative" }}>
                        <Lock size={16} style={iconInInputStyle} />
                        <input
                          type={showPassword ? "text" : "password"}
                          required
                          placeholder="••••••••••••"
                          value={signupData.password}
                          onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                          style={inputStyleWithIcon}
                        />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} style={eyeToggleStyle}>
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>

                      {/* Password Strength Indicator */}
                      {signupData.password && (
                        <div style={{ marginTop: "8px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.68rem", marginBottom: "4px" }}>
                            <span style={{ color: "#888" }}>Password Strength:</span>
                            <span style={{ color: passStrength.color, fontWeight: "800" }}>{passStrength.label}</span>
                          </div>
                          <div style={{ height: "4px", width: "100%", backgroundColor: "#222", borderRadius: "2px", overflow: "hidden" }}>
                            <div style={{ height: "100%", width: `${passStrength.percent}%`, backgroundColor: passStrength.color, transition: "all 0.3s ease" }} />
                          </div>
                        </div>
                      )}
                    </div>

                    <div>
                      <label style={labelStyle}>{txt.confirmPass}</label>
                      <div style={{ position: "relative" }}>
                        <Lock size={16} style={iconInInputStyle} />
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          required
                          placeholder="••••••••••••"
                          value={signupData.confirmPassword}
                          onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                          style={inputStyleWithIcon}
                        />
                        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={eyeToggleStyle}>
                          {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button type="button" onClick={() => setCurrentStep(2)} style={{ ...actionBtnStyle, backgroundColor: "#222", color: "#fff" }}>
                      BACK
                    </button>
                    <button type="submit" disabled={loading} style={{ ...actionBtnStyle, opacity: loading ? 0.7 : 1 }}>
                      {loading ? "CREATING ACCOUNT..." : txt.enterCanvas}
                    </button>
                  </div>
                </form>
              )}

              <div style={{ marginTop: "24px", textAlign: "center" }}>
                <p style={{ fontSize: "0.8rem", color: "#888" }}>
                  {txt.alreadyAccount}{" "}
                  <button onClick={() => navigate("/login")} style={{ background: "none", border: "none", color: BRAND_ACCENT, fontWeight: "800", cursor: "pointer" }}>
                    {txt.login}
                  </button>
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Footer info */}
        <div style={{ fontSize: "0.72rem", color: "#444", textAlign: "center" }}>
          &copy; {new Date().getFullYear()} AI Tailor Studio Inc. All rights reserved. Encrypted 256-bit connection.
        </div>

      </div>
    </div>
  );
}