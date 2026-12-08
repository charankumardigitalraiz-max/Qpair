import React, { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const PILLARS = [
  {
    num: "01",
    tab: "Philosophy",
    headline: "Calm Over Clutter",
    copy: "No public algorithms, no endless scrolling, and zero ads. Every pixel inside QPair is built to keep your attention on the person in front of you.",
    stat: "0 Ads",
    statLabel: "Distraction-Free Space",
  },
  {
    num: "02",
    tab: "Engineering",
    headline: "Studio-Grade Real-Time Engine",
    copy: "Powered by Digitalraiz's low-latency edge routing, QPair delivers 1080p 60fps video and Opus HD voice even as you move between Wi-Fi and 5G.",
    stat: "99.98%",
    statLabel: "Global Call Uptime",
  },
  {
    num: "03",
    tab: "Privacy",
    headline: "Yours Alone, By Design",
    copy: "On-device AES-256 vault keys ensure every call, voice note, and shared snapshot stays strictly between the two of you — never sold or tracked.",
    stat: "AES-256",
    statLabel: "On-Device Vault",
  },
];

export default function CompanyDetails({ onOpenContact }: { onOpenContact: () => void }) {
  const [activeTab, setActiveTab] = useState(0);
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.12);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-16 sm:py-16 bg-[#F7F3EE] text-[#22070E] border-t border-[#9B203B]/10 overflow-hidden"
    >
      {/* Subtle Architectural Grid Lines */}
      <div
        className="hidden lg:block absolute inset-y-0 left-[26%] w-[1px] bg-[#9B203B]/10 pointer-events-none"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 relative z-10 space-y-12">
        {/* Top Asymmetric Manifesto Header */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
        >
          {/* Left Studio Index Column */}
          <div className="lg:col-span-3 space-y-4">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/85 border border-[#9B203B]/20 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#9B223C] animate-pulse" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7D5862]">
                ABOUT STUDIO
              </span>
            </div>

            <div className="space-y-1">
              <p className="font-serif italic text-2xl font-semibold text-[#8A1B34]">
                Digitalraiz
              </p>
              <p className="text-xs font-medium text-[#6B535A] leading-relaxed">
                Creative Solutions &amp; Real-Time App Engineering Studio
              </p>
            </div>
          </div>

          {/* Right Oversized Editorial Statement */}
          <div className="lg:col-span-9 lg:pl-8 space-y-5">
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-[-0.025em] text-[#22070E] leading-[1.22]">
              We didn&rsquo;t build another noisy social feed. We engineered a{" "}
              <span className="font-serif italic font-semibold text-[#9B223C]">
                calm, studio-grade sanctuary
              </span>{" "}
              for the conversations that actually matter.
            </h2>

            {/* Interactive Pill Switcher */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {PILLARS.map((item, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer border ${isActive
                        ? "bg-gradient-to-r from-[#4E0B1D] to-[#9B223C] text-white border-transparent shadow-md"
                        : "bg-white/80 text-[#6B535A] border-[#9B203B]/15 hover:border-[#9B223C]/40 hover:text-[#22070E]"
                      }`}
                  >
                    <span className="font-serif italic">{item.num}</span>
                    <span>{item.tab}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Center Architectural 3-Column Dark Wine Ribbon */}
        <div
          className={`relative rounded-[30px] overflow-hidden bg-gradient-to-r from-[#28050F] via-[#461121] to-[#28050F] text-white border border-white/10 shadow-[0_28px_60px_-16px_rgba(38,8,18,0.48)] transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          style={{ transitionDelay: isVisible ? "120ms" : "0ms" }}
        >
          {/* Ambient Rose Glow */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-40 blur-3xl pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(207, 69, 92, 0.25), transparent 70%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/12">
            {PILLARS.map((item, idx) => {
              const isActive = activeTab === idx;
              return (
                <div
                  key={item.num}
                  onClick={() => setActiveTab(idx)}
                  className={`p-7 sm:p-9 transition-all duration-300 cursor-pointer flex flex-col justify-between gap-6 ${isActive ? "bg-white/[0.07]" : "hover:bg-white/[0.03]"
                    }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`font-serif italic text-4xl font-semibold leading-none transition-colors ${isActive ? "text-[#FF9AA8]" : "text-white/20"
                        }`}
                    >
                      {item.num}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${isActive
                          ? "bg-[#9B223C] text-white border-transparent"
                          : "bg-white/5 text-white/60 border-white/15"
                        }`}
                    >
                      {item.tab}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {item.headline}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed">
                      {item.copy}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-baseline justify-between">
                    <span className="font-serif italic text-2xl font-semibold text-[#FF9AA8]">
                      {item.stat}
                    </span>
                    <span className="text-[11px] text-white/60">{item.statLabel}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Studio Signature & CTA Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <p className="text-xs text-[#7D5862] font-medium text-center sm:text-left">
            Crafted by <strong className="text-[#22070E]">Digitalraiz Creative Solutions</strong>{" "}
            &bull; Built for iOS, Android &amp; Web
          </p>

          <button
            onClick={onOpenContact}
            className="px-7 py-3 rounded-full bg-white hover:bg-[#FCF9F6] border border-[#9B203B]/30 text-[#3B0B1A] text-xs font-semibold tracking-wide inline-flex items-center gap-2.5 shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Download QPair App</span>
            <span className="w-5 h-5 rounded-full bg-[#9B223C] text-white flex items-center justify-center text-[10px]">
              &rarr;
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
