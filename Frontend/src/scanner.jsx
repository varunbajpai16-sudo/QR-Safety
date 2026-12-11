import React, { useEffect, useState } from "react";
import {
  Phone,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  Heart,
  MapPin,
  ArrowUpRight,
  LockKeyhole,
  Send,
  UserRound,
  CheckCircle2,
  Sparkles,
  Navigation,
  RefreshCw,
  LocateFixed,
} from "lucide-react";

const QRScanPage = () => {
  // Demo data: replace with data fetched using the scanned QR ID.
  const guardian = {
    name: "Registered Parent",
    phone: "+919876543210",
  };

  const item = {
    name: "Family Safety Wristband",
    owner: "Registered Family",
    type: "Child Safety",
  };

  const [message, setMessage] = useState(
    "Hello, I found this person/item. Please contact me."
  );

  const [showMessage, setShowMessage] = useState(false);
  const [location, setLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState("loading");

  // Get the scanner's location.
  const getLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus("unsupported");
      return;
    }

    setLocationStatus("loading");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;

        setLocation({
          latitude,
          longitude,
          accuracy,
          mapsUrl: `https://www.google.com/maps?q=${latitude},${longitude}`,
        });

        setLocationStatus("success");
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          setLocationStatus("denied");
        } else {
          setLocationStatus("error");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  useEffect(() => {
    getLocation();
  }, []);

  const handleCall = () => {
    window.location.href = `tel:${guardian.phone}`;
  };

  const handleMessage = () => {
    const locationText = location
      ? `\n\nMy current location: ${location.mapsUrl}`
      : "\n\nI am unable to share my current location.";

    const finalMessage = `${message}${locationText}`;

    window.location.href =
      `sms:${guardian.phone}?body=${encodeURIComponent(finalMessage)}`;
  };

  const handleEmergency = () => {
    window.location.href = "tel:112";
  };

  return (
    <div className="qr-scan-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

        .qr-scan-page {
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 10% 10%, rgba(66,133,244,.10), transparent 35%),
            radial-gradient(ellipse at 90% 45%, rgba(84,155,255,.10), transparent 35%),
            #f5f8ff;
          color: #101a39;
          font-family: 'DM Sans', sans-serif;
          isolation: isolate;
        }

        .qr-scan-page * {
          box-sizing: border-box;
        }

        .ambient {
          position: absolute;
          z-index: -1;
          border-radius: 50%;
          filter: blur(3px);
          pointer-events: none;
          animation: ambientFloat 12s ease-in-out infinite alternate;
        }

        .ambient-one {
          width: 350px;
          height: 350px;
          background: rgba(70,130,245,.09);
          top: 130px;
          left: -180px;
        }

        .ambient-two {
          width: 300px;
          height: 300px;
          background: rgba(91,190,255,.10);
          right: -150px;
          top: 500px;
          animation-delay: -5s;
        }

        .ambient-three {
          width: 200px;
          height: 200px;
          background: rgba(85,220,170,.08);
          bottom: 50px;
          left: 15%;
          animation-delay: -8s;
        }

        @keyframes ambientFloat {
          from { transform: translate(0,0) scale(1); }
          to { transform: translate(35px,-35px) scale(1.15); }
        }

        .scan-header {
          height: 76px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255,255,255,.82);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(225,234,249,.9);
          position: relative;
          z-index: 5;
          animation: headerEnter .7s ease both;
        }

        @keyframes headerEnter {
          from { opacity: 0; transform: translateY(-18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .scan-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: #101a39;
          font-family: 'Manrope', sans-serif;
          font-size: 21px;
          font-weight: 800;
        }

        .scan-logo > span > span {
          color: #2864e8;
        }

        .scan-logo-icon {
          width: 39px;
          height: 39px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          background: linear-gradient(135deg,#2864e8,#5b8cff);
          color: white;
          box-shadow: 0 5px 15px rgba(40,100,232,.23);
          animation: logoFloat 3s ease-in-out infinite;
        }

        @keyframes logoFloat {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }

        .verified-tag {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #16865b;
          background: #eafaf2;
          border: 1px solid #d2f2e1;
          padding: 8px 13px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 700;
          animation: badgeGlow 3s ease-in-out infinite;
        }

        .verified-tag svg {
          animation: verifiedSpin 5s linear infinite;
        }

        @keyframes verifiedSpin {
          0%,85%,100% { transform: rotate(0); }
          90% { transform: rotate(-15deg); }
          95% { transform: rotate(15deg); }
        }

        @keyframes badgeGlow {
          0%,100% { box-shadow: 0 0 0 rgba(22,134,91,0); }
          50% { box-shadow: 0 0 15px rgba(22,134,91,.12); }
        }

        .scan-main {
          padding: 55px 20px 70px;
          position: relative;
        }

        .scan-content {
          width: 100%;
          max-width: 590px;
          margin: auto;
        }

        .scan-hero {
          text-align: center;
          margin-bottom: 35px;
          animation: heroEnter .9s cubic-bezier(.2,.8,.2,1) both;
        }

        @keyframes heroEnter {
          from { opacity: 0; transform: translateY(35px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .scan-success-icon {
          width: 72px;
          height: 72px;
          border-radius: 24px;
          background: linear-gradient(145deg,#e8f1ff,#dceaff);
          color: #2864e8;
          display: grid;
          place-items: center;
          margin: 0 auto 22px;
          position: relative;
          box-shadow: 0 10px 30px rgba(40,100,232,.10);
          animation: iconFloat 3s ease-in-out infinite;
        }

        .scan-success-icon::before,
        .scan-success-icon::after {
          content: "";
          position: absolute;
          inset: -7px;
          border: 1px solid rgba(40,100,232,.2);
          border-radius: 29px;
          animation: iconRipple 3s ease-out infinite;
        }

        .scan-success-icon::after {
          animation-delay: 1.5s;
        }

        @keyframes iconRipple {
          0% { transform: scale(.9); opacity: .8; }
          100% { transform: scale(1.4); opacity: 0; }
        }

        @keyframes iconFloat {
          0%,100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-7px) rotate(3deg); }
        }

        .scan-eyebrow,
        .section-label {
          color: #2864e8;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.7px;
        }

        .scan-hero h1 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(30px,5vw,43px);
          line-height: 1.2;
          letter-spacing: -1.7px;
          margin: 13px 0;
          font-weight: 800;
        }

        .scan-hero h1 span {
          display: block;
          background: linear-gradient(90deg,#2864e8,#6297ff,#2864e8);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradientText 5s linear infinite;
        }

        @keyframes gradientText {
          to { background-position: 200% center; }
        }

        .scan-hero > p {
          max-width: 440px;
          margin: 0 auto;
          color: #71809c;
          font-size: 14px;
          line-height: 1.8;
        }

        .found-profile {
          padding: 21px;
          background: rgba(255,255,255,.88);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(225,234,249,.9);
          border-radius: 22px;
          box-shadow: 0 15px 40px rgba(28,55,105,.055);
          margin-bottom: 24px;
          animation: cardEnter .8s .15s cubic-bezier(.2,.8,.2,1) both;
          transition: .3s ease;
        }

        .found-profile:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 45px rgba(28,55,105,.10);
        }

        @keyframes cardEnter {
          from { opacity: 0; transform: translateY(25px) scale(.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .profile-top {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .profile-avatar {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          border-radius: 17px;
          background: linear-gradient(145deg,#edf3ff,#dce9ff);
          color: #2864e8;
          transition: .3s ease;
        }

        .found-profile:hover .profile-avatar {
          transform: rotate(-8deg) scale(1.06);
        }

        .profile-info {
          flex: 1;
        }

        .profile-info > span {
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #8794aa;
        }

        .profile-info h2 {
          font-family: 'Manrope', sans-serif;
          font-size: 17px;
          margin: 4px 0;
        }

        .profile-info p {
          margin: 0;
          color: #71809c;
          font-size: 12px;
        }

        .profile-verified {
          color: #16865b;
          background: #eafaf2;
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          animation: verifiedPulse 2s infinite;
        }

        @keyframes verifiedPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(22,134,91,.1); }
          50% { box-shadow: 0 0 0 7px rgba(22,134,91,0); }
        }

        .profile-divider {
          height: 1px;
          background: #edf0f6;
          margin: 18px 0;
        }

        .profile-owner {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .profile-owner span,
        .profile-owner strong {
          display: block;
        }

        .profile-owner span {
          color: #8995a9;
          font-size: 11px;
          margin-bottom: 4px;
        }

        .profile-owner strong {
          font-size: 13px;
        }

        .profile-owner-icon {
          color: #8995a9;
        }

        /* Finder location */

        .finder-location {
          padding: 19px;
          margin: 0 0 34px;
          border: 1px solid #dce9ff;
          border-radius: 19px;
          background: linear-gradient(135deg,#fff,#edf4ff);
          box-shadow: 0 10px 25px rgba(40,100,232,.05);
          animation: cardEnter .8s .3s both;
          transition: .3s ease;
        }

        .finder-location:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(40,100,232,.09);
        }

        .finder-location-header {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .finder-location-icon {
          width: 45px;
          height: 45px;
          display: grid;
          place-items: center;
          border-radius: 14px;
          background: #e3edff;
          color: #2864e8;
          animation: locationPulse 2s infinite;
          flex-shrink: 0;
        }

        @keyframes locationPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(40,100,232,.12); }
          50% { box-shadow: 0 0 0 8px rgba(40,100,232,0); }
        }

        .finder-location-info {
          flex: 1;
        }

        .finder-location-info h3 {
          margin: 0 0 5px;
          font-family: 'Manrope', sans-serif;
          font-size: 14px;
        }

        .finder-location-info p {
          margin: 0;
          color: #8491a7;
          font-size: 11px;
        }

        .location-success {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #159866 !important;
        }

        .location-error {
          color: #df554e !important;
        }

        .location-details {
          margin-top: 17px;
          padding-top: 15px;
          border-top: 1px solid #e4ebf7;
          animation: composerEnter .4s ease both;
        }

        .coordinates {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 10px;
        }

        .coordinates span {
          color: #8995a9;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .8px;
        }

        .coordinates strong {
          color: #263653;
          font-size: 12px;
          font-weight: 700;
          text-align: right;
          overflow-wrap: anywhere;
        }

        .accuracy-note {
          margin: 8px 0 0;
          font-size: 10px;
          color: #8995a9;
        }

        .view-map-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 15px;
          padding: 12px;
          border-radius: 11px;
          text-decoration: none;
          background: #2864e8;
          color: white;
          font-size: 12px;
          font-weight: 700;
          transition: .25s ease;
        }

        .view-map-btn:hover {
          background: #174fc9;
          transform: translateY(-2px);
          box-shadow: 0 8px 18px rgba(40,100,232,.2);
        }

        .retry-location {
          border: 0;
          background: transparent;
          color: #2864e8;
          display: flex;
          align-items: center;
          gap: 7px;
          font-family: inherit;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          margin: 15px 0 0;
          padding: 5px 0;
        }

        .retry-location:hover {
          color: #174fc9;
        }

        .spin-icon {
          animation: spin 1.2s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Actions */

        .contact-section {
          margin-bottom: 25px;
        }

        .section-heading {
          margin-bottom: 19px;
          animation: heroEnter .7s .3s both;
        }

        .section-heading h2 {
          font-family: 'Manrope', sans-serif;
          font-size: 25px;
          letter-spacing: -.6px;
          margin: 7px 0 5px;
        }

        .section-heading p {
          color: #71809c;
          font-size: 13px;
          margin: 0;
        }

        .action-card {
          width: 100%;
          min-height: 94px;
          padding: 17px;
          display: flex;
          align-items: center;
          gap: 15px;
          text-align: left;
          border: 1px solid #e8edf7;
          border-radius: 18px;
          background: rgba(255,255,255,.92);
          margin-bottom: 13px;
          cursor: pointer;
          font-family: inherit;
          position: relative;
          overflow: hidden;
          transition: transform .3s cubic-bezier(.2,.8,.2,1),
                      box-shadow .3s ease,
                      border-color .3s ease;
          opacity: 0;
          animation: actionEnter .7s cubic-bezier(.2,.8,.2,1) forwards;
        }

        .action-card:nth-of-type(1) { animation-delay: .4s; }
        .action-card:nth-of-type(2) { animation-delay: .55s; }
        .action-card:nth-of-type(3) { animation-delay: .7s; }

        @keyframes actionEnter {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .action-card::before {
          content: "";
          position: absolute;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: rgba(40,100,232,.045);
          right: -60px;
          top: -70px;
          transition: .4s ease;
        }

        .action-card:hover::before {
          transform: scale(2.2);
        }

        .action-card:hover {
          transform: translateY(-5px) scale(1.01);
          box-shadow: 0 16px 30px rgba(30,60,110,.09);
          border-color: #cbd9f5;
        }

        .action-card:active {
          transform: scale(.985);
        }

        .action-icon {
          width: 53px;
          height: 53px;
          border-radius: 16px;
          display: grid;
          flex-shrink: 0;
          place-items: center;
          position: relative;
          z-index: 1;
          transition: transform .35s ease;
        }

        .action-card:hover .action-icon {
          transform: scale(1.12) rotate(-7deg);
        }

        .call-icon {
          background: #e8f1ff;
          color: #2864e8;
        }

        .message-icon {
          background: #e9faf2;
          color: #159866;
        }

        .emergency-icon {
          background: #fff0ee;
          color: #e34b43;
          animation: emergencyGlow 2.3s ease-in-out infinite;
        }

        @keyframes emergencyGlow {
          0%,100% { box-shadow: 0 0 0 0 rgba(227,75,67,.08); }
          50% { box-shadow: 0 0 0 7px rgba(227,75,67,0); }
        }

        .action-details {
          flex: 1;
          position: relative;
          z-index: 1;
        }

        .action-details h3 {
          margin: 0 0 5px;
          font-family: 'Manrope', sans-serif;
          font-size: 15px;
          font-weight: 800;
          color: #101a39;
        }

        .action-details p {
          margin: 0;
          color: #78859d;
          font-size: 11px;
          line-height: 1.5;
        }

        .action-arrow {
          color: #9aa7bb;
          position: relative;
          z-index: 1;
          transition: .3s ease;
        }

        .action-card:hover .action-arrow {
          color: #2864e8;
          transform: translate(4px,-4px);
        }

        /* Message box */

        .message-composer {
          padding: 18px;
          background: rgba(255,255,255,.96);
          border: 1px solid #dce6f8;
          border-radius: 17px;
          margin: -2px 0 15px;
          animation: composerEnter .35s ease both;
          box-shadow: 0 12px 25px rgba(30,60,110,.05);
        }

        @keyframes composerEnter {
          from { opacity: 0; transform: translateY(-12px) scale(.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .message-composer label {
          display: block;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 9px;
        }

        .message-composer textarea {
          width: 100%;
          resize: vertical;
          min-height: 85px;
          border: 1px solid #e2e8f2;
          border-radius: 11px;
          padding: 12px;
          outline: none;
          font: inherit;
          font-size: 13px;
          color: #263653;
          transition: .25s;
        }

        .message-composer textarea:focus {
          border-color: #2864e8;
          box-shadow: 0 0 0 4px rgba(40,100,232,.09);
        }

        .send-message-btn {
          width: 100%;
          border: 0;
          background: linear-gradient(120deg,#2864e8,#5488f4);
          color: white;
          border-radius: 11px;
          padding: 13px;
          margin-top: 11px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 6px 15px rgba(40,100,232,.18);
          transition: .25s;
        }

        .send-message-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(40,100,232,.25);
        }

        .send-message-btn:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        /* Helpful information */

        .location-card {
          display: flex;
          gap: 14px;
          padding: 19px;
          border-radius: 18px;
          background: linear-gradient(120deg,#edf4ff,#f4f8ff);
          border: 1px solid #dce9ff;
          margin-top: 25px;
          animation: cardEnter .8s .85s both;
          transition: .3s ease;
        }

        .location-card:hover {
          transform: translateX(4px);
          box-shadow: 0 10px 25px rgba(40,100,232,.07);
        }

        .location-icon {
          width: 40px;
          height: 40px;
          display: grid;
          flex-shrink: 0;
          place-items: center;
          color: #2864e8;
          background: white;
          border-radius: 12px;
        }

        .location-card h3 {
          font-family: 'Manrope', sans-serif;
          font-size: 13px;
          margin: 1px 0 6px;
        }

        .location-card p {
          color: #6d7e9a;
          font-size: 11px;
          line-height: 1.7;
          margin: 0;
        }

        .privacy-note {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin: 24px 5px 0;
          color: #7d8ba2;
          animation: heroEnter .8s 1s both;
        }

        .privacy-note svg {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .privacy-note p {
          font-size: 11px;
          line-height: 1.7;
          margin: 0;
        }

        .scan-thankyou {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 30px;
          color: #2864e8;
          font-size: 12px;
          font-weight: 700;
          animation: heroEnter .8s 1.1s both;
        }

        .scan-thankyou svg {
          animation: heartBeat 1.8s ease-in-out infinite;
        }

        @keyframes heartBeat {
          0%,100% { transform: scale(1); }
          15% { transform: scale(1.25); }
          30% { transform: scale(1); }
          45% { transform: scale(1.15); }
        }

        .scan-footer {
          padding: 25px 15px;
          text-align: center;
          background: rgba(255,255,255,.88);
          backdrop-filter: blur(12px);
          border-top: 1px solid #e9eef8;
          position: relative;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          font-family: 'Manrope', sans-serif;
          font-size: 14px;
          font-weight: 800;
          color: #2864e8;
        }

        .scan-footer p {
          font-size: 11px;
          color: #8794aa;
          margin: 8px 0;
        }

        .scan-footer > span {
          color: #a0aabc;
          font-size: 10px;
        }

        @media (max-width: 600px) {
          .scan-header {
            height: 65px;
            padding: 0 18px;
          }

          .scan-logo {
            font-size: 18px;
          }

          .scan-main {
            padding: 38px 16px 50px;
          }

          .scan-hero {
            margin-bottom: 28px;
          }

          .scan-hero h1 {
            font-size: 32px;
          }

          .found-profile {
            padding: 17px;
          }

          .finder-location {
            padding: 16px;
          }

          .action-card {
            padding: 14px;
            min-height: 86px;
            gap: 12px;
          }

          .action-icon {
            width: 47px;
            height: 47px;
          }

          .action-details h3 {
            font-size: 14px;
          }

          .action-details p {
            font-size: 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .qr-scan-page *,
          .qr-scan-page *::before,
          .qr-scan-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />

      {/* Navbar */}
      <header className="scan-header">
        <a href="/" className="scan-logo">
          <div className="scan-logo-icon">
            <ShieldCheck size={23} />
          </div>
          <span>QR<span>Safety</span></span>
        </a>

        <div className="verified-tag">
          <ShieldCheck size={15} />
          Verified QR
        </div>
      </header>

      <main className="scan-main">
        <div className="scan-content">

          {/* Hero */}
          <section className="scan-hero">
            <div className="scan-success-icon">
              <CheckCircle2 size={32} />
            </div>

            <span className="scan-eyebrow">
              <Sparkles
                size={12}
                style={{ display: "inline", verticalAlign: "middle" }}
              />{" "}
              YOU SCANNED A SAFETY QR
            </span>

            <h1>
              You've found a way
              <span> to help someone.</span>
            </h1>

            <p>
              This QR code is connected to a registered safety profile.
              Choose an option below to help contact their family.
            </p>
          </section>

          {/* Profile */}
          <section className="found-profile">
            <div className="profile-top">
              <div className="profile-avatar">
                <UserRound size={28} />
              </div>

              <div className="profile-info">
                <span>REGISTERED PROFILE</span>
                <h2>{item.name}</h2>
                <p>{item.type}</p>
              </div>

              <div className="profile-verified">
                <ShieldCheck size={19} />
              </div>
            </div>

            <div className="profile-divider" />

            <div className="profile-owner">
              <div>
                <span>Registered with</span>
                <strong>{item.owner}</strong>
              </div>

              <div className="profile-owner-icon">
                <LockKeyhole size={17} />
              </div>
            </div>
          </section>

          {/* Finder location */}
          <section className="finder-location">
            <div className="finder-location-header">
              <div className="finder-location-icon">
                <LocateFixed size={22} />
              </div>

              <div className="finder-location-info">
                <h3>Your current location</h3>

                {locationStatus === "loading" && (
                  <p>Requesting location permission...</p>
                )}

                {locationStatus === "success" && (
                  <p className="location-success">
                    <CheckCircle2 size={14} />
                    Location captured successfully
                  </p>
                )}

                {locationStatus === "denied" && (
                  <p className="location-error">
                    Location permission denied
                  </p>
                )}

                {(locationStatus === "error" ||
                  locationStatus === "unsupported") && (
                  <p className="location-error">
                    {locationStatus === "unsupported"
                      ? "Your browser does not support location"
                      : "Unable to access your location"}
                  </p>
                )}
              </div>
            </div>

            {locationStatus === "success" && location && (
              <div className="location-details">
                <div className="coordinates">
                  <span>LATITUDE</span>
                  <strong>{location.latitude.toFixed(6)}</strong>
                </div>

                <div className="coordinates">
                  <span>LONGITUDE</span>
                  <strong>{location.longitude.toFixed(6)}</strong>
                </div>

                <p className="accuracy-note">
                  <Navigation size={11} style={{ display: "inline" }} />{" "}
                  Estimated accuracy: ±{Math.round(location.accuracy)} metres
                </p>

                <a
                  href={location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="view-map-btn"
                >
                  <MapPin size={16} />
                  View on Google Maps
                  <ArrowUpRight size={15} />
                </a>
              </div>
            )}

            {locationStatus !== "success" && (
              <button
                className="retry-location"
                onClick={getLocation}
                disabled={locationStatus === "loading"}
              >
                {locationStatus === "loading" ? (
                  <>
                    <RefreshCw size={15} className="spin-icon" />
                    Getting location...
                  </>
                ) : (
                  <>
                    <MapPin size={15} />
                    Try location again
                  </>
                )}
              </button>
            )}
          </section>

          {/* Contact actions */}
          <section className="contact-section">
            <div className="section-heading">
              <span className="section-label">HOW CAN YOU HELP?</span>
              <h2>Choose an action</h2>
              <p>Select the easiest way to reach the registered family.</p>
            </div>

            <button className="action-card call-card" onClick={handleCall}>
              <div className="action-icon call-icon">
                <Phone size={24} />
              </div>

              <div className="action-details">
                <h3>Call Parent</h3>
                <p>Speak directly with the registered guardian.</p>
              </div>

              <div className="action-arrow">
                <ArrowUpRight size={21} />
              </div>
            </button>

            <button
              className="action-card message-card"
              onClick={() => setShowMessage(!showMessage)}
            >
              <div className="action-icon message-icon">
                <MessageCircle size={24} />
              </div>

              <div className="action-details">
                <h3>Message Parent</h3>
                <p>Send a message with your location to the family.</p>
              </div>

              <div className="action-arrow">
                <ArrowUpRight size={21} />
              </div>
            </button>

            {showMessage && (
              <div className="message-composer">
                <label htmlFor="finder-message">
                  Your message to the parent
                </label>

                <textarea
                  id="finder-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a message to the family..."
                  rows={3}
                />

                <button
                  className="send-message-btn"
                  onClick={handleMessage}
                  disabled={!message.trim()}
                >
                  <Send size={17} />
                  Continue to Send SMS
                </button>
              </div>
            )}

            <button
              className="action-card emergency-card"
              onClick={handleEmergency}
            >
              <div className="action-icon emergency-icon">
                <ShieldAlert size={24} />
              </div>

              <div className="action-details">
                <h3>Contact Authorities</h3>
                <p>Call emergency services if someone needs urgent help.</p>
              </div>

              <div className="action-arrow">
                <ArrowUpRight size={21} />
              </div>
            </button>
          </section>

          {/* Helpful information */}
          <section className="location-card">
            <div className="location-icon">
              <MapPin size={21} />
            </div>

            <div>
              <h3>Help them get home safely</h3>
              <p>
                If possible, stay nearby in a safe public place until
                their family or the appropriate authorities arrive.
              </p>
            </div>
          </section>

          <section className="privacy-note">
            <LockKeyhole size={17} />
            <p>
              Your privacy matters. Your location is only included in the
              message when you choose to contact the registered family.
            </p>
          </section>

          <div className="scan-thankyou">
            <Heart size={17} />
            <span>A small action can make a big difference.</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="scan-footer">
        <div className="footer-brand">
          <ShieldCheck size={17} />
          QR Safety
        </div>

        <p>Helping people reconnect, one scan at a time.</p>
        <span>© 2026 QR Safety</span>
      </footer>
    </div>
  );
};

export default QRScanPage;

