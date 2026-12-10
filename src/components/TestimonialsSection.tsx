import React, { useState, useEffect } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const TESTIMONIALS = [
  {
    id: 0,
    quote:
      "Even on slow hotel Wi-Fi, our late-night video calls stay smooth and warm. QPair genuinely makes 5,000 miles feel like sitting across the same table.",
    name: "Meera & Kabir",
    role: "Mumbai & London",
    feature: "1080p HD Video",
    initials: "MK",
  },
  {
    id: 1,
    quote:
      "The Opus HD voice rooms cancel out city traffic completely. I can walk through downtown and still sound like I am speaking from a quiet studio.",
    name: "Rohan Verma",
    role: "Product Designer • Bengaluru",
    feature: "99% AI Noise Cancel",
    initials: "RV",
  },
  {
    id: 2,
    quote:
      "No ads, no noisy public feeds, and AES-256 encryption out of the box. QPair is the only space we trust for our private family moments.",
    name: "Ananya Nair",
    role: "Architect • Kochi",
    feature: "AES-256 Vault",
    initials: "AN",
  },
  {
    id: 3,
    quote:
      "Switching from home Wi-Fi to 5G mid-call happens without a single stutter. It is the most effortless calling app we have ever used.",
    name: "Vikram & Sara",
    role: "Delhi & Singapore",
    feature: "Zero-Drop Handoff",
    initials: "VS",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.12);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const current = TESTIMONIALS[activeIndex];

  const handleSelect = (idx: number) => {
    setIsAutoPlaying(false);
    setActiveIndex(idx);
  };

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      ref={sectionRef}
      id="stories"
      className="relative py-14 sm:py-10 bg-[#F7F3EE] text-[#22070E] overflow-hidden border-t border-[#9B203B]/10"
    >
      {/* Delicate Orbital Curve & Glowing Rose Dot */}
      <svg
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
        viewBox="0 0 1440 680"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="540" cy="280" r="290" stroke="#9B203B" strokeOpacity="0.14" strokeWidth="1" />
        <circle cx="395" cy="145" r="5" fill="#CF455C" fillOpacity="0.55" />
      </svg>

      {/* Soft Glow Dot */}
      <div
        className="hidden lg:block absolute top-[18%] left-[26%] w-16 h-16 rounded-full blur-xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(207, 69, 92, 0.35), transparent 70%)" }}
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 relative z-10 space-y-10">
        {/* Top Micro Tag */}
        <div className="hidden sm:flex items-center justify-end gap-3 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#7D5862]">
          <span>DISTANCE FEELS DIFFERENT HERE</span>
          <span className="w-10 h-[1px] bg-[#9B203B]/35" />
        </div>

        {/* Main 2-Column Split: Left Editorial Headline | Right Slanted Burgundy Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column */}
          <div
            className={`lg:col-span-4 space-y-6 transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7D5862]">
              REAL CONNECTIONS &nbsp;/&nbsp; VOICES OF QPAIR
            </p>

            <h2 className="text-4xl sm:text-5xl lg:text-[50px] font-bold tracking-[-0.03em] text-[#22070E] leading-[1.05]">
              Loved by
              <br />
              People Who
              <br />
              <span className="font-serif italic font-semibold text-[#9B223C] tracking-[-0.01em]">
                Stay Close
              </span>
            </h2>

            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-[#9B203B]/20 text-xs font-semibold text-[#3B0B1A] shadow-2xs">
                <span className="text-[#9B223C]">★</span>
                <span>4.9 Rated by Real Pairs</span>
              </span>
            </div>

            <div className="pt-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#7D5862] leading-relaxed space-y-0.5">
              <p>SAME PEOPLE.</p>
              <p>BRIGHTER TOMORROWS.</p>
              <p>CLOSER ALWAYS.</p>
            </div>
          </div>

          {/* Right Column: Horizontal Sliding Deep Wine-Burgundy Quote Cards */}
          <div
            className={`lg:col-span-8 transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            style={{ transitionDelay: isVisible ? "120ms" : "0ms" }}
          >
            <div className="relative rounded-[28px] lg:rounded-l-[40px] lg:rounded-r-[28px] overflow-hidden shadow-[0_28px_60px_-16px_rgba(59,11,26,0.45)]">
              {/* Sliding Track */}
              <div
                className="flex transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {TESTIMONIALS.map((item) => (
                  <div
                    key={item.id}
                    className="w-full shrink-0 relative bg-gradient-to-br from-[#3A0716] via-[#530D22] to-[#7A1632] text-white p-7 sm:p-10 lg:pl-16 lg:pr-12 lg:py-11 overflow-hidden"
                  >
                    {/* Translucent Glass Wave Accents at Bottom Right */}
                    <div className="absolute -bottom-16 -right-12 w-64 h-64 rounded-full bg-white/[0.06] border border-white/15 pointer-events-none" />
                    <div className="absolute -bottom-24 right-10 w-56 h-56 rounded-full bg-white/[0.04] border border-white/10 pointer-events-none" />

                    {/* Subtle Top-Left Ambient Glow */}
                    <div
                      className="absolute -top-20 -left-16 w-64 h-64 rounded-full blur-3xl pointer-events-none"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(207,69,92,0.3), transparent 70%)",
                      }}
                    />

                    {/* Top Row inside Card */}
                    <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 mb-6">
                      <div className="flex flex-wrap items-center gap-3.5">
                        <div className="flex items-center gap-1 text-white text-sm">
                          <span>★</span>
                          <span>★</span>
                          <span>★</span>
                          <span>★</span>
                          <span>★</span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-[11px] font-medium text-white">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                            />
                          </svg>
                          <span>{item.feature}</span>
                        </span>
                      </div>

                      <div className="hidden sm:block text-right text-[8.5px] font-semibold uppercase tracking-[0.22em] text-white/60 leading-relaxed">
                        <p>LOVE TRAVELS</p>
                        <p>IN HIGH DEFINITION</p>
                      </div>
                    </div>

                    {/* Center Quote with Flanking Left / Right Arrows */}
                    <div className="relative z-10 flex items-center gap-4 sm:gap-6 my-4">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous testimonial"
                        className="hidden sm:flex w-10 h-10 rounded-full border border-white/30 bg-white/5 hover:bg-white/20 text-white items-center justify-center shrink-0 transition-all cursor-pointer"
                      >
                        &lsaquo;
                      </button>

                      <blockquote className="font-sans text-base sm:text-lg lg:text-[19px] font-normal text-white/95 leading-[1.65] flex-1">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>

                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next testimonial"
                        className="hidden sm:flex w-10 h-10 rounded-full border border-white/30 bg-white/5 hover:bg-white/20 text-white items-center justify-center shrink-0 transition-all cursor-pointer"
                      >
                        &rsaquo;
                      </button>
                    </div>

                    {/* Bottom Author Row */}
                    <div className="relative z-10 mt-8 pt-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-full bg-[#F7F3EE] text-[#3B0B1A] flex items-center justify-center font-sans text-xs font-bold shadow-md shrink-0">
                          {item.initials}
                        </div>
                        <div>
                          <p className="font-sans text-sm font-semibold text-white leading-tight">
                            {item.name}
                          </p>
                          <p className="text-xs text-white/70 mt-0.5">{item.role}</p>
                        </div>
                      </div>

                      {/* Mobile Prev/Next */}
                      <div className="flex sm:hidden items-center gap-2">
                        <button
                          type="button"
                          onClick={handlePrev}
                          className="w-8 h-8 rounded-full border border-white/30 bg-white/10 text-white flex items-center justify-center"
                        >
                          &lsaquo;
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="w-8 h-8 rounded-full border border-white/30 bg-white/10 text-white flex items-center justify-center"
                        >
                          &rsaquo;
                        </button>
                      </div>

                      <div className="hidden sm:block text-right text-[8.5px] font-semibold uppercase tracking-[0.22em] text-white/55 leading-relaxed">
                        <p>DIFFERENT</p>
                        <p>CITIES</p>
                        <p>SAME US</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Selector Capsule */}
        {/* <div className="rounded-2xl bg-white/75 backdrop-blur-md border border-[#9B203B]/15 p-1.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5 shadow-xs">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`px-4 py-3 rounded-xl text-left transition-all duration-300 flex items-center justify-between gap-3 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-[#4E0B1D] via-[#7A1632] to-[#9B223C] text-white shadow-md"
                    : "bg-transparent text-[#3B0B1A] hover:bg-[#F5ECE7]/70"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 transition-all ${
                      isActive
                        ? "bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                        : "border border-[#7D5862]/60"
                    }`}
                  />
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-bold truncate ${
                        isActive ? "text-white" : "text-[#22070E]"
                      }`}
                    >
                      {item.name}
                    </p>
                    <p
                      className={`text-[10px] truncate mt-0.5 ${
                        isActive ? "text-white/75" : "text-[#7D5862]"
                      }`}
                    >
                      {item.feature}
                    </p>
                  </div>
                </div>

                {isActive && <span className="text-white/85 text-sm shrink-0">&rsaquo;</span>}
              </button>
            );
          })}
        </div> */}
      </div>
    </section>
  );
}
