
import React from "react";


export default function RakshTagLoader() {
  return (
    <div className="raksh-loader">
      <div className="loader-glow" />

      <div className="loader-content">

        <div className="loader-shield">
          <div className="loader-ring ring-one" />
          <div className="loader-ring ring-two" />

          <img
            src="/raksh-tag-shield-transparent.png"
            alt="RakshTag"
          />
        </div>

        <h1 className="loader-brand">
          Raksh<span>Tag</span>
        </h1>

        <p className="loader-subtitle">
          SAFETY, ONE SCAN AWAY
        </p>

        <div className="loader-line">
          <div className="loader-progress" />
        </div>

        <p className="loader-message">
          Connecting what matters...
        </p>

        <div className="loader-footer">
          <span />
          YOUR SAFETY. OUR PRIORITY.
          <span />
        </div>

      </div>
    </div>
  );
}
