import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  User, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft,
  AlertCircle 
} from 'lucide-react';

import { auth, googleProvider } from '../firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithPopup,
  updateProfile,
  sendEmailVerification 
} from 'firebase/auth';

import './login.css';

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [firebaseError, setFirebaseError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (firebaseError) setFirebaseError('');
  };

  const validate = () => {
    const newErrors = {};

    if (formData.name.trim().length < 3) {
      newErrors.name = 'Enter your full name (at least 3 characters).';
    }

    if (!formData.email) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    const cleanPassword = formData.password.trim();
    const strongPassword = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    if (!cleanPassword) {
      newErrors.password = 'Password is required';
    } else if (!strongPassword.test(cleanPassword)) {
      newErrors.password =
        'Password must contain 8+ characters, A-Z, a-z, 0-9, and a symbol.';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (cleanPassword !== formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFirebaseError = (code) => {
    switch (code) {
      case 'auth/email-already-in-use':
        return 'This email is already registered. Try logging in.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/weak-password':
        return 'Password is too weak.';
      case 'auth/popup-closed-by-user':
        return 'Google sign-in was canceled.';
      default:
        return 'Something went wrong. Please try again.';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    setFirebaseError('');

    const cleanPassword = formData.password.trim();

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        formData.email.trim(), 
        cleanPassword
      );

      await updateProfile(userCredential.user, {
        displayName: formData.name.trim(),
      });

      await sendEmailVerification(userCredential.user);

      alert("🎉 Account created successfully!\n\nPlease verify your email before logging in.");
      navigate('/login');
    } catch (error) {
      console.error('Signup Error:', error.code, error.message);
      setFirebaseError(handleFirebaseError(error.code));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setIsGoogleLoading(true);
    setFirebaseError('');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("Welcome", result.user.displayName);
      navigate('/');
    } catch (error) {
      console.error('Google Sign-Up Error:', error.code, error.message);
      setFirebaseError(handleFirebaseError(error.code));
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="bg-glow orb-1"></div>
      <div className="bg-glow orb-2"></div>
      <div className="bg-grid-overlay"></div>

      <div className="login-card">
        <Link to="/" className="back-home-link">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="brand-header">
          <div className="brand-logo">
            <Sparkles className="brand-icon" />
          </div>
          <h1 className="brand-title">AI <span>TAILOR</span></h1>
          <p className="brand-subtitle">Smart Fashion Platform</p>
        </div>

        <div className="login-header">
          <h2>Create an account</h2>
          <p>Join AI Tailor to design custom fashion & generate body fits.</p>
        </div>

        {firebaseError && (
          <div className="error-alert">
            <AlertCircle size={16} />
            <span>{firebaseError}</span>
          </div>
        )}

        <div className="social-buttons">
          <button 
            type="button" 
            className="social-btn google-btn" 
            onClick={handleGoogleSignUp}
            disabled={isLoading || isGoogleLoading}
          >
            <svg className="social-icon" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"/>
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"/>
              <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12s.7 2.3 1.9 4.7l3.7-2.9z"/>
              <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"/>
            </svg>
            <span>{isGoogleLoading ? 'Signing in...' : 'Sign up with Google'}</span>
          </button>
        </div>

        <div className="divider">
          <span>or sign up with email</span>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className={`input-group ${errors.name ? 'has-error' : ''}`}>
            <label htmlFor="name">Full Name</label>
            <div className="input-wrapper">
              <User className="input-icon" />
              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            {errors.name && (
              <span className="error-message"><AlertCircle size={14} /> {errors.name}</span>
            )}
          </div>

          {/* Email Address */}
          <div className={`input-group ${errors.email ? 'has-error' : ''}`}>
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <Mail className="input-icon" />
              <input
                type="email"
                id="email"
                name="email"
                placeholder="name@company.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
              />
            </div>
            {errors.email && (
              <span className="error-message"><AlertCircle size={14} /> {errors.email}</span>
            )}
          </div>

          {/* Password */}
          <div className={`input-group ${errors.password ? 'has-error' : ''}`}>
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                placeholder="8+ chars, A-Z, 0-9 & symbol"
                value={formData.password}
                onChange={handleChange}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <span className="error-message"><AlertCircle size={14} /> {errors.password}</span>
            )}
          </div>

          {/* Confirm Password */}
          <div className={`input-group ${errors.confirmPassword ? 'has-error' : ''}`}>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.confirmPassword && (
              <span className="error-message"><AlertCircle size={14} /> {errors.confirmPassword}</span>
            )}
          </div>

          <button
            type="submit"
            className={`submit-btn ${isLoading ? 'is-loading' : ''}`}
            disabled={isLoading || isGoogleLoading}
          >
            {isLoading ? <span className="spinner"></span> : (
              <>
                <span>Create Account</span>
                <ArrowRight className="btn-icon" />
              </>
            )}
          </button>
        </form>

        <div className="card-footer">
          <p>
            Already have an account?{' '}
            <Link to="/login" className="signup-link">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
