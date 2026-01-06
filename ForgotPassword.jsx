import React, { useState } from "react";
import { Mail, Briefcase, AlertCircle, CheckCircle, Scale } from "lucide-react";
import "../styles/ForgotPassword.css";

export default function ForgotPassword({ onBack }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  if (success) {
    return (
      <div className="fp-container">
        <div className="fp-card text-center">
          <div className="fp-success-icon">
            <CheckCircle size={42} />
          </div>

          <h2>Check Your Email</h2>
          <p className="fp-muted">
            Password reset instructions have been sent to
          </p>
          <p className="fp-email">{email}</p>

          <button className="fp-btn" onClick={onBack}>
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fp-container">
      <div className="fp-card">
        <div className="fp-brand">
          <div className="fp-logo">
            <Scale size={24} />
          </div>
          <div>
            <h1>LawFirm CMS</h1>
            <p>Case Management System</p>
          </div>
        </div>

        <h2>Reset Password</h2>
        <p className="fp-muted">
          Enter your registered email to receive reset instructions
        </p>

        {error && (
          <div className="fp-error">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="fp-field">
            <Mail size={18} />
            <input
              type="email"
              placeholder="sharma@lawfirm.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
          </div>

          <button className="fp-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <button className="fp-back" onClick={onBack}>
          ← Back to Login
        </button>
      </div>
    </div>
  );
}