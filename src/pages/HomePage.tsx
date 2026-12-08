import React, { useState } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ServiceHighlight from "../components/ServiceHighlight";
import HowItWorksSection from "../components/HowItWorksSection";
import TestimonialsSection from "../components/TestimonialsSection";
import CompanyDetails from "../components/CompanyDetails";
import AppDownloadSection from "../components/AppDownloadSection";
import Footer from "../components/Footer";

export default function HomePage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [pointer, setPointer] = useState({ x: 50, y: 25, active: false });

  const scrollToDownload = () => {
    const el = document.getElementById("download");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setPointer({
      x: (e.clientX / window.innerWidth) * 100,
      y: (e.clientY / window.innerHeight) * 100,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((p) => ({ ...p, active: false }))}
      className="min-h-screen bg-[#F7F3EE] text-[#3B0B1A] flex flex-col font-sans selection:bg-[#9B223C] selection:text-white relative"
    >
      {/* Global Ambient Background Layer (Fixed Across Entire Site) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Soft Editorial Dot Grid */}
        <div className="absolute inset-0 bg-editorial-dots opacity-70" />

        {/* Drifting Warm Peach-Champagne Glow Orb */}
        <div
          className="absolute -top-32 -left-32 w-[620px] h-[620px] rounded-full blur-[110px] animate-ambient-one"
          style={{
            background:
              "radial-gradient(circle, rgba(235, 165, 145, 0.24) 0%, rgba(247, 201, 186, 0.08) 55%, transparent 80%)",
          }}
        />

        {/* Drifting Rose-Crimson Glow Orb */}
        <div
          className="absolute top-[38%] -right-40 w-[640px] h-[640px] rounded-full blur-[120px] animate-ambient-two"
          style={{
            background:
              "radial-gradient(circle, rgba(207, 69, 92, 0.14) 0%, rgba(155, 34, 60, 0.05) 55%, transparent 80%)",
          }}
        />

        {/* Bottom Warm Wine-Rose Glow */}
        <div
          className="absolute -bottom-40 left-1/4 w-[580px] h-[580px] rounded-full blur-[120px] animate-ambient-one"
          style={{
            animationDelay: "4s",
            background:
              "radial-gradient(circle, rgba(180, 90, 110, 0.12) 0%, rgba(235, 165, 145, 0.06) 55%, transparent 80%)",
          }}
        />

        {/* Subtle Interactive Cursor Aura */}
        {pointer.active && (
          <div
            className="hidden lg:block absolute inset-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(480px circle at ${pointer.x}% ${pointer.y}%, rgba(207, 69, 92, 0.075), transparent 70%)`,
            }}
          />
        )}
      </div>

      {/* Top Navbar */}
      <Navbar onOpenContact={scrollToDownload} />

      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <HeroSection onOpenContact={scrollToDownload} />

        {/* Experience & Features Bento */}
        <ServiceHighlight onOpenContact={scrollToDownload} />

        {/* How QPair Works (3-Step Flow) */}
        {/* <HowItWorksSection onOpenContact={scrollToDownload} /> */}

        {/* Community Stories */}
        <TestimonialsSection />

        {/* About Digitalraiz & QPair */}
        <CompanyDetails onOpenContact={scrollToDownload} />

        {/* App Download Split-Screen Call Showcase */}
        <AppDownloadSection onOpenContact={scrollToDownload} />
      </main>

      {/* Footer */}
      <div className="relative z-10">
        <Footer
          onOpenContact={scrollToDownload}
          onOpenPolicy={(type) => {
            onNavigate(`/${type}`);
          }}
        />
      </div>
    </div>
  );
}
