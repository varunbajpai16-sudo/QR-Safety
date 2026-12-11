import react from 'react'
import { Routes, Route } from "react-router-dom";
import HomePage from "./homepage.jsx"
import Features from "./Features.jsx"
import HowItWorks from "./About.jsx"
import Pricing from "./Pricing.jsx"
import Login from "./login.jsx"
import QRScanPage from "./scanner.jsx"
import Dashboard from "./Dashboard.jsx"
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/features" element={<Features />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/get-started" element={<Login />} />
      <Route path="/scan" element={<QRScanPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  )
}

export default App