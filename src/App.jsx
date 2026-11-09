import { useState, useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import MedicalNotice from "./components/MedicalNotice";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TaglineReveal from "./components/TaglineReveal";
import WhyVarna from "./components/WhyVarna";
import Benefits from "./components/Benefits";
import LesionCategories from "./components/LesionCategories";
import HowItWorks from "./components/HowItWorks";
import AppScreenshots from "./components/AppScreenshots";
import Privacy from "./components/Privacy";
import UnderTheHood from "./components/UnderTheHood";
import FAQ from "./components/FAQ";
import Download from "./components/Download";
import Team from "./components/Team";
import Footer from "./components/Footer";
import LegalModal from "./components/LegalModal";
import VideoModal from "./components/VideoModal";
import NotFound from "./components/NotFound";

export default function App() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [legalModalDoc, setLegalModalDoc] = useState(null); // 'privacy' | 'terms' | null
  const [is404, setIs404] = useState(false);

  useEffect(() => {
    function checkHash() {
      if (window.location.hash === "#404") {
        setIs404(true);
      } else {
        setIs404(false);
      }
    }
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  function handleReturnHome() {
    window.location.hash = "";
    setIs404(false);
  }

  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF] flex flex-col">
      {/* Accessible skip to main content link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Medical disclaimer notice banner */}
      <MedicalNotice />

      {/* Floating navigation bar */}
      <Navbar />

      {/* Main Content or Branded 404 View */}
      {is404 ? (
        <NotFound onReturnHome={handleReturnHome} />
      ) : (
        <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus:outline-none">
          {/* Section 1: Hero */}
          <Hero onOpenDemo={() => setDemoOpen(true)} />

          {/* Section 2: Mandatory Tagline Reveal (Part B11) */}
          <TaglineReveal />

          {/* Section 3: Why Varna (Problem to Solution Context per CONTENT.md Section 4) */}
          <WhyVarna />

          {/* Section 4: Core Benefits (Bento hierarchy) */}
          <Benefits />

          {/* Section 4: Lesion Categories (Risk Ladder) */}
          <LesionCategories />

          {/* Section 5: How it works (Connected Timeline) */}
          <HowItWorks />

          {/* Section 6: Real App Screens Showcase */}
          <AppScreenshots />

          {/* Section 7: Private by Design */}
          <Privacy />

          {/* Section 8: Under the Hood (Technical Pipeline) */}
          <UnderTheHood />

          {/* Section 9: Frequently Asked Questions */}
          <FAQ />

          {/* Section 10: Download APK (Final Action Block) */}
          <Download />

          {/* Section 11: Team and Academic Credits */}
          <Team />
        </main>
      )}

      {/* Site Footer */}
      <Footer
        onOpenPrivacy={() => setLegalModalDoc("privacy")}
        onOpenTerms={() => setLegalModalDoc("terms")}
      />

      {/* Modals */}
      <VideoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />

      <LegalModal
        isOpen={Boolean(legalModalDoc)}
        onClose={() => setLegalModalDoc(null)}
        docType={legalModalDoc}
      />

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}
