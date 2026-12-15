import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Users,
  Zap,
  QrCode,
  Backpack,
  KeyRound,
  Watch,
  CheckCircle2,
  Play,
  ScanLine,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Lost Item Recovery",
    description: "Help good people return what matters.",
  },
  {
    icon: Users,
    title: "Child Safety Tracker",
    description: "A trusted way to reconnect families.",
  },
  {
    icon: Zap,
    title: "Instant Notifications",
    description: "Get notified when someone scans.",
  },
];

const protectedItems = [
  {
    title: "Bags & Luggage",
    description: "Keep bags connected to you",
    icon: Backpack,
    tone: "blue",
  },
  {
    title: "Keys & Wallets",
    description: "Make lost items easier to return",
    icon: KeyRound,
    tone: "violet",
  },
  {
    title: "Kids Wristband",
    description: "A simple way to get help",
    icon: Watch,
    tone: "cyan",
  },
];

function Brand() {
  return (
    <a
      className="brand"
      href="#home"
      aria-label="RakshTag home"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: "12px",
        textDecoration: "none",
        flexShrink: 0,
        minWidth: "max-content",
      }}
    >
      <img
        src="/raksh-tag-shield-transparent.png"
        alt="RakshTag shield logo"
        style={{
          display: "block",
          width: "58px",
          height: "58px",
          objectFit: "contain",
          flex: "0 0 58px",
        }}
      />
      <span
        style={{
          display: "inline-block",
          color: "#101a39",
          fontSize: "clamp(25px, 2.2vw, 32px)",
          lineHeight: 1,
          fontWeight: 750,
          letterSpacing: "-1.2px",
          whiteSpace: "nowrap",
        }}
      >
        Raksh<span style={{ color: "#079be8" }}>Tag</span>
      </span>
    </a>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7faff] text-[#101a39]">
      <div className="site-shell">
        <header className="site-header">
          <Brand />

          <nav className="nav-links" aria-label="Main navigation">
            <a className="active" href="#home" onClick={(e) => { e.preventDefault(); navigate('/'); }}>
              Home
            </a>
            <a href="#features" onClick={(e) => { e.preventDefault(); navigate('/features'); }}>
              Features
            </a>
            <a href="#how-it-works" onClick={(e) => { e.preventDefault(); navigate('/how-it-works'); }}>
              How It Works
            </a>
            <a href="#pricing" onClick={(e) => { e.preventDefault(); navigate('/pricing'); }}>
              Pricing
            </a>
          </nav>

          <div className="header-actions">
           
            <a className="btn btn-primary" href="#get-started" onClick={(e) => { e.preventDefault(); navigate('/get-started'); }}>
              Get Started <ArrowRight size={17} />
            </a>
          </div>
        </header>

        <section className="hero-grid" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              SAFETY, ONE SCAN AWAY
            </div>

            <h1>
              One QR. Three Ways
              <br className="desktop-break" /> to <span>Get Help.</span>
            </h1>

            <p className="hero-description">
              Keep your loved ones and belongings safe, even in crowded places.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary btn-large" href="#get-started">
                Generate Your QR <ArrowRight size={19} />
              </a>
              <a className="btn btn-demo btn-large" href="#how-it-works">
                <span className="play-icon">
                  <Play size={12} fill="currentColor" />
                </span>
                Watch Demo
              </a>
            </div>

            <div className="benefit-row" id="features">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div className="benefit" key={benefit.title}>
                    <span className="benefit-icon">
                      <Icon size={21} strokeWidth={2.6} />
                    </span>
                    <span>
                      <strong>{benefit.title}</strong>
                      <small>{benefit.description}</small>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hero-art" aria-label="A child wearing a QR safety wristband">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />

            <div className="floating-label label-top">
              <span className="mini-icon"><Backpack size={24} /></span>
              <b>Bags &amp;<br />Luggage</b>
            </div>

            <div className="floating-label label-mid">
              <span className="mini-icon violet"><KeyRound size={23} /></span>
              <b>Keys &amp;<br />Wallets</b>
            </div>

            <div className="floating-label label-bottom">
              <span className="mini-icon cyan"><Watch size={25} /></span>
              <b>Kids<br />Wristband</b>
            </div>

            <img
              className="child-photo"
              src="/hero-child.png"
              alt="Smiling child wearing a blue backpack and QR safety wristband"
              fetchPriority="high"
            />

            <div className="scan-bubble">
              <ScanLine size={17} />
              Scan. Connect. Help.
            </div>

            <div className="spark spark-a" aria-hidden="true">✦</div>
            <div className="spark spark-b" aria-hidden="true">✧</div>
            <div className="spark spark-c" aria-hidden="true">✦</div>
          </div>
        </section>

        <section className="trust-strip" id="how-it-works">
          <div className="trust-intro">
            <span className="trust-check">
              <CheckCircle2 size={23} />
            </span>
            <div>
              <strong>One scan can make a difference.</strong>
              <p>Simple, secure connections when they matter most.</p>
            </div>
          </div>

          <div className="trust-stat">
            <strong>3</strong>
            <span>Ways to get help</span>
          </div>
          <div className="trust-stat">
            <strong>24/7</strong>
            <span>QR access</span>
          </div>
          <div className="trust-stat">
            <strong>100%</strong>
            <span>Peace-of-mind focus</span>
          </div>
        </section>

        <section className="items-section" id="get-started">
          <div className="section-heading">
            <div>
              <span className="eyebrow">PROTECT WHAT MATTERS</span>
              <h2>One QR for the things you care about.</h2>
            </div>
            <a href="#pricing" className="text-link">
              Explore features <ArrowRight size={16} />
            </a>
          </div>

          <div className="item-grid">
            {protectedItems.map((item) => {
              const Icon = item.icon;

              return (
                <article className={`item-card ${item.tone}`} key={item.title}>
                  <div className="item-icon">
                    <Icon size={30} />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <ArrowRight className="item-arrow" size={19} />
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
