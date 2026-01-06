import React, { useState } from "react";
import {
  Briefcase,
  Scale,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Shield,
  CheckCircle,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import "../styles/Login.css";

export default function LoginPage({ onLogin, onForgotPassword }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      onLogin({
        name: "Adv. Rajesh Sharma",
        role: "Senior Partner",
        email,
      });
    }, 1500);
  };

  return (
    <div className="login-container">
      {/* Background blobs */}
      <div className="bg-blob amber"></div>
      <div className="bg-blob blue"></div>

      <div className="login-wrapper">
        {/* LEFT SIDE */}
        <div className="login-left">
          <div className="brand">
            <div className="logo">
              <Scale size={32} />
              <span className="sparkle">
                <Sparkles size={12} />
              </span>
            </div>
            <div>
              <h1>LawFirm CMS</h1>
              <p>Case Management + AI</p>
            </div>
          </div>

          <h2>Modern Legal Practice Management</h2>
          <p className="desc">
            Manage cases, hearings, documents and AI drafting in one platform.
          </p>

          <ul className="features">
            <li><CheckCircle /> Centralized case management</li>
            <li><CheckCircle /> AI legal drafting</li>
            <li><CheckCircle /> Hearing reminders</li>
            <li><CheckCircle /> Secure documents</li>
          </ul>

          <div className="security">
            <Shield />
            <span>Enterprise-grade security</span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="login-card">
          <h3>Welcome Back</h3>
          <p className="subtitle">Sign in to your dashboard</p>

          {error && (
            <div className="error-box">
              <AlertCircle />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="field">
              <Mail />
              <input
                type="email"
                placeholder="sharma@lawfirm.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field">
              <Lock />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="eye"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <div className="options">
              <label>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </label>

              <button
                type="button"
                className="link"
                onClick={onForgotPassword}
              >
                Forgot password?
              </button>
            </div>

            <button className="login-btn" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
              <ArrowRight />
            </button>
          </form>

          <p className="footer">
            Need help? <span>Contact Support</span>
          </p>
        </div>
      </div>
    </div>
  );
}