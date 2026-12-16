import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import {
  ShieldCheck,
  ArrowRight,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  QrCode,
  HeartHandshake,
  Shield,
  CheckCircle2,
  Sparkles,
  ScanLine,
  Fingerprint,
} from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const googlelogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        localStorage.setItem("google_token", tokenResponse.access_token);
        console.log("Google login successful:", tokenResponse);
        navigate("/dashboard");
      } catch (err) {
        console.error("Login failed:", err);
      }
    },
    onError: (err) => {
      console.error("Google Login Error:", err);
      setError("Google authentication failed. Please try again.");
    },
  });

  return (
    <main className="login-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        .login-page {
          --primary: #079be8;
          --dark: #101a39;
          --muted: #71809c;
          font-family: 'Inter', sans-serif;
          background: #f7faff;
          color: var(--dark);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .login-page * { box-sizing: border-box; }

        .login-header {
          width: min(1180px, calc(100% - 48px));
          height: 85px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .login-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-family: 'Inter', sans-serif;
          font-size: 21px;
          font-weight: 800;
          color: var(--dark);
        }

        .login-brand-icon {
          width: 43px;
          height: 43px;
          display: block;
          object-fit: contain;
          flex-shrink: 0;
        }

        .login-brand-name {
          color: #101a39;
          letter-spacing: -0.7px;
        }

        .login-brand-name span { color: #079be8; }

        .login-header-right {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #71809c;
        }

        .login-header-right a {
          color: var(--primary);
          text-decoration: none;
          font-weight: 800;
        }

        .login-main {
          flex: 1;
          width: min(1180px, calc(100% - 48px));
          margin: 20px auto 55px;
          display: grid;
          grid-template-columns: 1fr 0.85fr;
          align-items: center;
          gap: 75px;
        }

        /* LEFT PANEL */

        .login-left {
          position: relative;
          padding: 30px 0;
        }

        .login-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px;
          border-radius: 30px;
          background: #e7f5fd;
          color: #079be8;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .login-left h1 {
          font-family: 'Inter', sans-serif;
          font-size: clamp(38px, 4.5vw, 56px);
          line-height: 1.15;
          letter-spacing: -2.5px;
          margin: 25px 0 18px;
          font-weight: 800;
        }

        .login-left h1 span { color: #079be8; }

        .login-left > p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.9;
          max-width: 460px;
          margin-bottom: 30px;
        }

        .login-visual {
          position: relative;
          height: 330px;
          display: grid;
          place-items: center;
          margin: 10px 0;
        }

        .login-visual-circle {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            #dff2ff 0%,
            #edf8ff 58%,
            #f7faff 75%
          );
        }

        .login-qr-card {
          position: relative;
          z-index: 2;
          width: 215px;
          padding: 22px;
          text-align: center;
          border-radius: 23px;
          background: #ffffffdf;
          border: 1px solid white;
          backdrop-filter: blur(15px);
          box-shadow: 0 25px 60px #315b9b20;
          animation: loginFloat 4s ease-in-out infinite;
        }

        @keyframes loginFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .login-qr-brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          color: #079be8;
          font-size: 13px;
          font-weight: 800;
          margin-bottom: 16px;
        }

        .login-qr-pattern {
          width: 145px;
          height: 145px;
          margin: auto;
          padding: 10px;
          background: white;
          border: 1px solid #e6ebf4;
          border-radius: 12px;
          display: grid;
          grid-template-columns: repeat(9, 1fr);
          gap: 3px;
        }

        .login-qr-pattern span {
          background: #101a39;
          border-radius: 2px;
        }

        .login-qr-pattern span:nth-child(3n),
        .login-qr-pattern span:nth-child(7n) {
          opacity: .15;
        }

        .login-qr-pattern span:nth-child(2n) {
          background: #079be8;
        }

        .login-qr-caption {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #8290a8;
          margin-top: 14px;
        }

        .login-floating {
          position: absolute;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 9px;
          background: white;
          padding: 13px 16px;
          border-radius: 13px;
          box-shadow: 0 12px 35px #304b791c;
          font-size: 11px;
          font-weight: 800;
          animation: loginFloat 4s ease-in-out infinite;
        }

        .login-floating svg { color: #079be8; }

        .login-floating.one {
          top: 35px;
          right: 0;
        }

        .login-floating.two {
          bottom: 30px;
          left: 0;
          animation-delay: 1s;
        }

        .login-trust {
          display: flex;
          gap: 22px;
          flex-wrap: wrap;
          margin-top: 15px;
        }

        .login-trust span {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #71809c;
          font-size: 11px;
          font-weight: 700;
        }

        .login-trust svg { color: #16a36b; }

        /* RIGHT PANEL */

        .login-card {
          background: white;
          border: 1px solid #e8edf6;
          border-radius: 25px;
          padding: 39px;
          box-shadow: 0 20px 65px #304b790c;
        }

        .login-card-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          border-radius: 16px;
          background: #e7f5fd;
          color: #079be8;
          margin-bottom: 23px;
        }

        .login-card h2 {
          font-family: 'Inter', sans-serif;
          font-size: 29px;
          font-weight: 800;
          letter-spacing: -1px;
          margin: 0 0 9px;
        }

        .login-card-subtitle {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.7;
          margin-bottom: 27px;
        }

        .login-label {
          display: block;
          font-size: 12px;
          font-weight: 800;
          margin-bottom: 9px;
          color: #263653;
        }

        .login-input-wrap {
          display: flex;
          align-items: center;
          gap: 11px;
          height: 51px;
          padding: 0 15px;
          border: 1px solid #e2e9f3;
          border-radius: 11px;
          background: #fbfcff;
          transition: .25s;
          margin-bottom: 20px;
        }

        .login-input-wrap:focus-within {
          border-color: #079be8;
          box-shadow: 0 0 0 3px #079be814;
          background: white;
        }

        .login-input-wrap > svg {
          color: #91a0b7;
          flex-shrink: 0;
        }

        .login-input-wrap input {
          width: 100%;
          min-width: 0;
          height: 100%;
          border: none;
          outline: none;
          background: transparent;
          font-family: inherit;
          font-size: 12px;
          color: var(--dark);
        }

        .login-input-wrap input::placeholder {
          color: #a7b2c4;
        }

        .login-password-toggle {
          border: none;
          background: transparent;
          color: #8290a8;
          cursor: pointer;
          display: grid;
          place-items: center;
          padding: 4px;
        }

        .login-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin: 3px 0 23px;
        }

        .login-remember {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          color: #71809c;
          cursor: pointer;
        }

        .login-remember input {
          accent-color: #079be8;
          width: 14px;
          height: 14px;
        }

        .login-forgot {
          color: #079be8;
          font-size: 11px;
          font-weight: 800;
          text-decoration: none;
        }

        .login-submit {
          width: 100%;
          height: 51px;
          border: none;
          border-radius: 11px;
          background: linear-gradient(110deg, #079be8, #087fc0);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-family: inherit;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 8px 20px #079be82c;
          transition: .25s;
        }

        .login-submit:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px #079be844;
        }

        .login-divider {
          display: flex;
          align-items: center;
          gap: 13px;
          margin: 24px 0;
          color: #a2aec0;
          font-size: 10px;
          font-weight: 700;
        }

        .login-divider::before,
        .login-divider::after {
          content: "";
          flex: 1;
          height: 1px;
          background: #e9eef6;
        }

        .login-google {
          width: 100%;
          height: 49px;
          border: 1px solid #e2e9f3;
          border-radius: 11px;
          background: white;
          color: #34415a;
          font-family: inherit;
          font-size: 12px;
          font-weight: 700;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 11px;
          cursor: pointer;
          transition: .25s;
        }

        .login-google:hover {
          background: #f7faff;
          border-color: #b9cbea;
        }

        .login-google-icon {
          font-family: Arial, sans-serif;
          font-weight: 800;
          font-size: 19px;
          background: conic-gradient(
            from -45deg,
            #4285f4 0deg 90deg,
            #34a853 90deg 180deg,
            #fbbc05 180deg 270deg,
            #ea4335 270deg 360deg
          );
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
        }

        .login-signup {
          text-align: center;
          color: #8290a8;
          font-size: 11px;
          margin-top: 25px;
        }

        .login-signup a {
          color: #079be8;
          font-weight: 800;
          text-decoration: none;
        }

        .login-security {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin-top: 21px;
          color: #98a5b9;
          font-size: 10px;
        }

        .login-footer {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
          border-top: 1px solid #e7edf7;
          padding: 22px 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          color: #8290a8;
          font-size: 11px;
        }

        .login-footer a {
          text-decoration: none;
          color: #71809c;
        }

        @media (max-width: 950px) {
          .login-main {
            gap: 35px;
            grid-template-columns: 1fr .9fr;
          }

          .login-card { padding: 29px; }
          .login-floating.one { right: -5px; }
        }

        @media (max-width: 700px) {
          .login-header {
            width: calc(100% - 32px);
            height: 75px;
          }

          .login-main {
            width: calc(100% - 32px);
            grid-template-columns: 1fr;
            gap: 15px;
            margin-top: 20px;
          }

          .login-left {
            text-align: center;
            padding: 20px 0 0;
          }

          .login-left h1 {
            font-size: 39px;
            letter-spacing: -1.8px;
          }

          .login-left > p {
            margin: auto;
            font-size: 13px;
          }

          .login-visual {
            height: 300px;
            max-width: 450px;
            margin: 15px auto;
            width: 100%;
          }

          .login-visual-circle {
            width: 255px;
            height: 255px;
          }

          .login-trust { justify-content: center; }

          .login-card {
            padding: 28px 22px;
            border-radius: 20px;
          }

          .login-card h2 { font-size: 26px; }

          .login-footer {
            width: calc(100% - 32px);
            flex-direction: column;
            text-align: center;
          }
        }

        @media (max-width: 380px) {
          .login-floating {
            padding: 10px;
            font-size: 10px;
          }

          .login-header-right { font-size: 11px; }
          .login-left h1 { font-size: 34px; }
        }
      `}</style>

      {/* HEADER */}
      <header className="login-header">
        <a href="/" className="login-brand">
          <img
            className="login-brand-icon"
            src="/raksh-tag-shield-transparent.png"
            alt="RakshTag"
          />
          <span className="login-brand-name">
            Raksh<span>Tag</span>
          </span>
        </a>
      </header>

      {/* MAIN */}
      <div className="login-main">
        {/* LEFT */}
        <section className="login-left">
          <span className="login-eyebrow">
            <Sparkles size={14} />
            YOUR SAFETY, OUR PRIORITY
          </span>

          <h1>
            Welcome back to
            <br />
            <span>safer connections.</span>
          </h1>

          <p>
            Sign in to manage your QR profiles, protect your belongings, and
            keep your loved ones connected wherever life takes them.
          </p>

          <div className="login-visual">
            <div className="login-visual-circle" />

            <div className="login-floating one">
              <ShieldCheck size={20} />
              Secure & Protected
            </div>

            <div className="login-qr-card">
              <div className="login-qr-brand">
                <img
                  src="/raksh-tag-shield-transparent.png"
                  alt=""
                  style={{ width: 22, height: 22, objectFit: "contain" }}
                />
                <span>
                  Raksh<span style={{ color: "#079be8" }}>Tag</span>
                </span>
              </div>

              <div className="login-qr-pattern">
                {Array.from({ length: 81 }, (_, i) => (
                  <span key={i} />
                ))}
              </div>

              <div className="login-qr-caption">SCAN TO CONNECT</div>
            </div>

            <div className="login-floating two">
              <HeartHandshake size={21} />
              Help is one scan away
            </div>
          </div>

          <div className="login-trust">
            <span>
              <CheckCircle2 size={15} /> Privacy focused
            </span>
            <span>
              <CheckCircle2 size={15} /> Easy to manage
            </span>
            <span>
              <CheckCircle2 size={15} /> Family friendly
            </span>
          </div>
        </section>

        {/* RIGHT LOGIN FORM */}
        <section className="login-card">
          <div className="login-card-icon">
            <Fingerprint size={29} />
          </div>

          <h2>Welcome Back!</h2>

          <p className="login-card-subtitle">
            Enter your details to access your RakshTag account.
          </p>

          <form>
            <label className="login-label">Email Address</label>

            <div className="login-input-wrap">
              <Mail size={19} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label className="login-label">Password</label>

            <div className="login-input-wrap">
              <LockKeyhole size={19} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="login-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <div className="login-options">
              <label className="login-remember">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>

              <a href="/forgot-password" className="login-forgot">
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="login-submit">
              Sign In <ArrowRight size={17} />
            </button>
          </form>

          <div className="login-divider">OR CONTINUE WITH</div>

          <button
            type="button"
            className="login-google"
            onClick={() => googlelogin()}
          >
            <span className="login-google-icon">G</span>
            Continue with Google
          </button>

          <div className="login-signup">
            Don't have an account? <a href="/signup">Create Account</a>
          </div>

          <div className="login-security">
            <LockKeyhole size={13} />
            Your information is protected with secure access.
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="login-footer">
        <a href="/" className="login-brand" style={{ fontSize: 15 }}>
          <img
            className="login-brand-icon"
            src="/raksh-tag-shield-transparent.png"
            alt="RakshTag"
            style={{ width: 31, height: 31 }}
          />
          <span className="login-brand-name">
            Raksh<span>Tag</span>
          </span>
        </a>

        <span>© {new Date().getFullYear()} RakshTag. All rights reserved.</span>

        <span>
          <a href="/privacy">Privacy Policy</a>
          {" · "}
          <a href="/terms">Terms of Service</a>
        </span>
      </footer>
    </main>
  );
}
