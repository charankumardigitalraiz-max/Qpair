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
    if (window.innerWidth < 1024) return;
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
      className="min-h-screen bg-[#FAF7FF] text-[#16072E] flex flex-col font-sans selection:bg-[#FF007A] selection:text-white relative"
    >
      {/* Global Ambient Background Layer (Fixed Across Entire Site) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Soft Editorial Dot Grid */}
        <div className="absolute inset-0 bg-editorial-dots opacity-70" />

        {/* Lightweight Static Gradient Wash for Mobile (Zero Blur Cost) */}
        <div
          className="md:hidden absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 15% 15%, rgba(255, 0, 122, 0.08), transparent 45%), radial-gradient(circle at 85% 55%, rgba(109, 0, 255, 0.08), transparent 50%)",
          }}
        />

        {/* Drifting Magenta-Rose Glow Orb (Desktop / Tablet) */}
        <div
          className="hidden md:block absolute -top-32 -left-32 w-[620px] h-[620px] rounded-full blur-[110px] animate-ambient-one"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 0, 122, 0.12) 0%, rgba(255, 133, 192, 0.06) 55%, transparent 80%)",
          }}
        />

        {/* Drifting Royal Violet Glow Orb (Desktop / Tablet) */}
        <div
          className="hidden md:block absolute top-[38%] -right-40 w-[640px] h-[640px] rounded-full blur-[120px] animate-ambient-two"
          style={{
            background:
              "radial-gradient(circle, rgba(109, 0, 255, 0.12) 0%, rgba(168, 0, 214, 0.05) 55%, transparent 80%)",
          }}
        />

        {/* Bottom Soft Violet-Pink Glow (Desktop / Tablet) */}
        <div
          className="hidden md:block absolute -bottom-40 left-1/4 w-[580px] h-[580px] rounded-full blur-[120px] animate-ambient-one"
          style={{
            animationDelay: "4s",
            background:
              "radial-gradient(circle, rgba(168, 0, 214, 0.1) 0%, rgba(255, 0, 122, 0.05) 55%, transparent 80%)",
          }}
        />

        {/* Subtle Interactive Cursor Aura */}
        {pointer.active && (
          <div
            className="hidden lg:block absolute inset-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(480px circle at ${pointer.x}% ${pointer.y}%, rgba(109, 0, 255, 0.07), transparent 70%)`,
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

        {/* About QPair */}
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
