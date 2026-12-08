import React, { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function ServiceHighlight({ onOpenContact }: { onOpenContact: () => void }) {
  const [activeCard, setActiveCard] = useState<number>(1);
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.1);
  const [isVoicePlaying, setIsVoicePlaying] = useState(true);
  const [arWarmthBoost, setArWarmthBoost] = useState(false);
  const [heartBurstCount, setHeartBurstCount] = useState(0);
  const [cardGlow, setCardGlow] = useState<{ index: number | null; x: number; y: number }>({
    index: null,
    x: 50,
    y: 50,
  });

  const handleCardMouseMove = (index: number, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCardGlow({ index, x, y });
  };

  const handleCardMouseLeave = () => {
    setCardGlow((prev) => ({ ...prev, index: null }));
  };

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative pt-10 sm:pt-14 pb-0 bg-transparent text-[#3B0B1A] overflow-hidden"
    >
      {/* Ambient Soft Rose Glow Orbs */}
      <div
        className="bg-glow-orb w-[520px] h-[520px] -top-24 -left-40 animate-pulse-glow"
        style={{
          background:
            "radial-gradient(circle, rgba(207, 69, 92, 0.1) 0%, rgba(207, 69, 92, 0.02) 60%, transparent 100%)",
        }}
      />
      <div
        className="bg-glow-orb w-[520px] h-[520px] top-20 -right-40 animate-pulse-glow"
        style={{
          background:
            "radial-gradient(circle, rgba(155, 34, 60, 0.1) 0%, rgba(155, 34, 60, 0.02) 60%, transparent 100%)",
          animationDelay: "2.5s",
        }}
      />

      {/* Subtle Orbital Hairline Curves Behind Cards */}
      <svg
        className="hidden lg:block absolute inset-x-0 top-20 w-full h-[540px] pointer-events-none z-0"
        viewBox="0 0 1440 540"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-80 340 C 120 260, 260 320, 340 440"
          stroke="#9B203B"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <path
          d="M1520 340 C 1320 260, 1180 320, 1100 440"
          stroke="#9B203B"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8 pb-10 sm:pb-12">
        {/* Centered Editorial Header with Scroll Reveal */}
        <div
          className={`text-center max-w-2xl mx-auto space-y-4 transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
        >
          <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7D5862]">
            CRAFTED FOR REAL MOMENTS &nbsp;/&nbsp; THE QPAIR EXPERIENCE
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.025em] text-[#3B0B1A] leading-[1.14]">
            Every Conversation Feels
            <br />
            <span className="font-serif italic font-semibold tracking-[-0.01em] text-[#4A1021]">
              Closer Than Ever
            </span>
          </h2>

          <p className="text-[13px] sm:text-[15px] text-[#6B535A] leading-relaxed max-w-xl mx-auto font-normal">
            Beyond calls and messages &mdash; QPair is designed to make distance disappear with
            studio-grade clarity, expressive live reactions, and spaces built just for the two of
            you.
          </p>
        </div>

        {/* 3-Column Editorial Feature Cards (Flush-Aligned) */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Card 01: Studio-Lit Video & AR Glow */}
          <div
            onClick={() => setActiveCard(0)}
            onMouseMove={(e) => handleCardMouseMove(0, e)}
            onMouseLeave={handleCardMouseLeave}
            style={{ transitionDelay: isVisible ? "100ms" : "0ms" }}
            className={`group relative rounded-[26px] overflow-hidden bg-gradient-to-b from-[#FCF9F6]/95 via-[#F7EFEA]/90 to-[#EFE2DA]/95 backdrop-blur-xl border transition-all duration-500 flex flex-col justify-between cursor-pointer ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              } ${activeCard === 0
                ? "border-white shadow-[0_24px_54px_-12px_rgba(70,17,33,0.18)] ring-1 ring-[#9B203B]/35"
                : "border-white/90 shadow-[0_14px_34px_-14px_rgba(59,11,26,0.08)] ring-1 ring-[#9B203B]/10 hover:ring-[#9B203B]/25"
              }`}
          >
            {/* Interactive Cursor Spotlight */}
            {cardGlow.index === 0 && (
              <div
                className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(280px circle at ${cardGlow.x}% ${cardGlow.y}%, rgba(207, 69, 92, 0.14), transparent 70%)`,
                }}
              />
            )}

            <div className="relative z-10 px-6 sm:px-7 pt-6 sm:pt-7 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-medium text-[#7D5862]">
                  <span className="truncate pr-2">
                    <span className="font-serif italic font-semibold text-[#7A1830] mr-1">01</span>
                    &mdash; Studio-Lit Video &amp; AR Glow
                  </span>
                  <span className="text-[#9B203B]/60 group-hover:translate-x-1 transition-transform shrink-0">
                    &rsaquo;
                  </span>
                </div>

                <h3 className="text-lg sm:text-[19px] font-bold text-[#3B0B1A] tracking-tight leading-snug lg:min-h-[30px]">
                  Look &amp; Sound Natural in Any Light
                </h3>

                <p className="text-xs sm:text-[13px] text-[#6B535A] leading-relaxed">
                  Adaptive low-light enhancement, subtle AR warmth filters, and 60fps clarity make
                  late-night catch-ups feel like you&rsquo;re sitting in the same room.
                </p>
              </div>

              <div className="pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-[#9B203B]/15 text-[10px] font-semibold text-[#6B3D48] tracking-wide shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CF455C] animate-pulse" />
                  Adaptive Low-Light &bull; 60fps
                </span>
              </div>
            </div>

            {/* Card 01 Full-Width Glassy 3D Angled AR Call Stage */}
            <div
              className="mt-4 relative h-56 w-full flex flex-col items-center justify-center pb-2 px-5 z-10"
              style={{ perspective: "900px" }}
            >
              {/* Soft Luminous Warmth Behind Glass */}
              <div
                className="absolute inset-x-0 bottom-0 h-44 pointer-events-none transition-opacity duration-500"
                style={{
                  opacity: arWarmthBoost ? 1 : 0.78,
                  background:
                    "radial-gradient(ellipse at 50% 65%, rgba(235, 145, 125, 0.55) 0%, rgba(247, 201, 186, 0.25) 55%, transparent 80%)",
                }}
              />

              {/* Centered 3D Cross/Angled Frosted Glass Panel */}
              <div
                className="relative w-[94%] mx-auto h-38 rounded-2xl overflow-hidden border border-white/85 shadow-[0_24px_48px_-12px_rgba(165,80,70,0.42),inset_0_1px_1px_rgba(255,255,255,0.9)] p-2 grid grid-cols-12 gap-2 backdrop-blur-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                style={{
                  transform: arWarmthBoost
                    ? "rotateX(8deg) rotateY(-6deg) rotateZ(-1deg)"
                    : "rotateX(14deg) rotateY(-12deg) rotateZ(-2deg)",
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.68) 0%, rgba(247,201,186,0.52) 48%, rgba(229,155,140,0.62) 100%)",
                }}
              >
                {/* Left Frosted Glass Pane */}
                <div className="col-span-2 rounded-xl bg-white/30 backdrop-blur-2xl border border-white/75 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)] flex flex-col justify-end items-center pb-3">
                  <div className="w-6 h-[2px] bg-[#7A3540]/35 rounded-full relative">
                    <span
                      className={`w-2 h-2 rounded-full bg-white shadow-sm absolute -top-[3px] transition-all duration-300 ${arWarmthBoost ? "left-3.5" : "left-1.5"
                        }`}
                    />
                  </div>
                </div>

                {/* Center Luminous Frosted Glass Stage */}
                <div className="col-span-7 rounded-xl bg-white/25 backdrop-blur-2xl border border-white/80 shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)] relative overflow-hidden">
                  <div
                    className="absolute inset-0 animate-pulse-glow"
                    style={{
                      background:
                        "radial-gradient(circle at 52% 45%, rgba(255,255,255,0.95) 0%, rgba(255,222,208,0.48) 52%, transparent 82%)",
                    }}
                  />
                  {/* Animated Glass Specular Sheen */}
                  <div className="absolute -inset-6 bg-gradient-to-tr from-transparent via-white/55 to-transparent animate-glass-sheen pointer-events-none" />
                </div>

                {/* Right Frosted Glass Slider Pane */}
                <div className="col-span-3 rounded-xl bg-white/30 backdrop-blur-2xl border border-white/75 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)] flex flex-col justify-end items-center pb-3 px-2">
                  <div className="w-full h-[2px] bg-[#7A3540]/35 rounded-full relative">
                    <span
                      className={`w-2 h-2 rounded-full bg-white shadow-sm absolute -top-[3px] transition-all duration-300 ${arWarmthBoost ? "right-4" : "right-2"
                        }`}
                    />
                  </div>
                </div>
              </div>

              {/* Elevated White Frosted Call Controls Capsule (Interactive) */}
              <div className="-mt-6 relative z-10 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/90 backdrop-blur-2xl border border-white shadow-[0_16px_32px_-6px_rgba(59,11,26,0.3)] animate-float">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setArWarmthBoost((v) => !v);
                  }}
                  title="Toggle AR Warmth Glow"
                  className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-transform hover:scale-110 cursor-pointer ${arWarmthBoost ? "bg-[#9B223C] text-white" : "bg-[#2B181E] text-white"
                    }`}
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
                <span className="w-8 h-8 rounded-full bg-[#5E1226] text-white flex items-center justify-center shadow-sm transition-transform hover:scale-110">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </span>
                <span className="w-8 h-8 rounded-full bg-[#C8233E] text-white flex items-center justify-center shadow-md shadow-[#C8233E]/35 transition-transform hover:scale-110">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.956.956 0 01-.29-.7c0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28a11.27 11.27 0 00-2.67-1.85.996.996 0 01-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* Card 02: Expressive Live Reactions & Voice Notes */}
          <div
            onClick={() => setActiveCard(1)}
            onMouseMove={(e) => handleCardMouseMove(1, e)}
            onMouseLeave={handleCardMouseLeave}
            style={{ transitionDelay: isVisible ? "220ms" : "0ms" }}
            className={`group relative rounded-[26px] overflow-hidden bg-gradient-to-b from-[#FCF9F6]/95 via-[#F7EFEA]/90 to-[#EFE2DA]/95 backdrop-blur-xl border transition-all duration-500 flex flex-col justify-between cursor-pointer ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              } ${activeCard === 1
                ? "border-white shadow-[0_24px_54px_-12px_rgba(70,17,33,0.18)] ring-1 ring-[#9B203B]/35"
                : "border-white/90 shadow-[0_14px_34px_-14px_rgba(59,11,26,0.08)] ring-1 ring-[#9B203B]/10 hover:ring-[#9B203B]/25"
              }`}
          >
            {/* Interactive Cursor Spotlight */}
            {cardGlow.index === 1 && (
              <div
                className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(280px circle at ${cardGlow.x}% ${cardGlow.y}%, rgba(207, 69, 92, 0.14), transparent 70%)`,
                }}
              />
            )}

            <div className="relative z-10 px-6 sm:px-7 pt-6 sm:pt-7 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-medium text-[#7D5862]">
                  <span className="truncate pr-2">
                    <span className="font-serif italic font-semibold text-[#7A1830] mr-1">02</span>
                    &mdash; Live Reactions &amp; Voice Notes
                  </span>
                  <span className="text-[#9B203B]/60 group-hover:translate-x-1 transition-transform shrink-0">
                    &rsaquo;
                  </span>
                </div>

                <h3 className="text-lg sm:text-[19px] font-bold text-[#3B0B1A] tracking-tight leading-snug lg:min-h-[30px]">
                  Feel the Moment While You Talk
                </h3>

                <p className="text-xs sm:text-[13px] text-[#6B535A] leading-relaxed">
                  Send floating heart reactions mid-call, drop crisp Opus HD voice notes when
                  you&rsquo;re on the move, and share moments without breaking the flow.
                </p>
              </div>

              <div className="pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-[#9B203B]/15 text-[10px] font-semibold text-[#6B3D48] tracking-wide shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CF455C] animate-pulse" />
                  Live Reactions &bull; Opus HD
                </span>
              </div>
            </div>

            {/* Card 02 Full-Width Glassy Stage */}
            <div className="mt-4 relative z-10 h-56 w-full px-6 pb-5 flex flex-col justify-between">
              {/* Soft Rose Glow Behind Hearts */}
              <div className="absolute top-2 left-10 w-36 h-36 rounded-full bg-[#CF455C]/18 blur-2xl pointer-events-none" />

              {/* 3D Floating Hearts Stream (Animated) */}
              <span className="absolute top-14 left-32 text-[#CF455C] text-base drop-shadow-sm animate-heart-float select-none">♥</span>
              <span className="absolute top-16 left-20 text-[#DF657B] text-xs animate-heart-float select-none" style={{ animationDelay: "0.9s" }}>♥</span>
              <span className="absolute top-20 left-7 text-[#B91C3B] text-xl drop-shadow-md animate-heart-float select-none" style={{ animationDelay: "1.7s" }}>♥</span>
              <span className="absolute top-24 left-14 text-[#E58A9B] text-[10px] animate-heart-float select-none" style={{ animationDelay: "2.4s" }}>♥</span>
              {heartBurstCount > 0 && (
                <span
                  key={heartBurstCount}
                  className="absolute top-16 left-24 text-[#CF455C] text-lg animate-heart-float select-none"
                >
                  ♥
                </span>
              )}

              {/* Right-Aligned Interactive Chat Bubbles */}
              <div className="relative z-10 flex flex-col items-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setHeartBurstCount((c) => c + 1);
                  }}
                  className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#8A1B34] to-[#6B1226] text-white text-[11px] font-medium shadow-[0_12px_24px_-6px_rgba(107,18,38,0.52)] hover:scale-105 transition-transform cursor-pointer"
                >
                  Good things take time ♥
                </button>
                <span className="px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#3B0B1A] text-[11px] font-medium border border-white shadow-[0_10px_20px_-6px_rgba(59,11,26,0.14)]">
                  You too ♥
                </span>
              </div>

              {/* Centered Opus HD Waveform Glass Pill (Interactive Play/Pause) */}
              <div className="relative z-20 w-full rounded-full bg-white/85 backdrop-blur-2xl border border-white px-4 py-2.5 shadow-[0_16px_34px_-8px_rgba(59,11,26,0.22),inset_0_1px_1px_rgba(255,255,255,0.9)] flex items-center gap-3">
                <div className="flex-1 flex items-center gap-[2.5px] h-5">
                  {[28, 60, 92, 42, 78, 100, 52, 88, 38, 72, 95, 48, 76, 35, 64, 44, 70, 32].map(
                    (h, i) => (
                      <span
                        key={i}
                        className={`w-[2.5px] rounded-full bg-gradient-to-t from-[#741328] to-[#C83550] ${isVoicePlaying ? "animate-wave-bar" : "opacity-60"
                          }`}
                        style={{ height: `${h}%`, animationDelay: `${i * 0.09}s` }}
                      />
                    )
                  )}
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsVoicePlaying((p) => !p);
                  }}
                  aria-label={isVoicePlaying ? "Pause voice note" : "Play voice note"}
                  className="w-6 h-6 rounded-full bg-[#3B0B1A] text-white flex items-center justify-center shrink-0 shadow-sm hover:bg-[#8A1B34] transition-colors cursor-pointer"
                >
                  {isVoicePlaying ? (
                    <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                      <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                    </svg>
                  ) : (
                    <svg className="w-2.5 h-2.5 fill-current ml-0.5" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Bottom Frosted Message Input */}
              <div className="relative z-10 rounded-xl bg-white/65 backdrop-blur-xl border border-white/85 px-4 py-2.5 flex items-center justify-between text-[11px] text-[#7D5862] shadow-xs">
                <span>Type a message</span>
                <span className="w-5 h-5 rounded-full bg-[#3B0B1A] text-white flex items-center justify-center text-[9px]">
                  ↗
                </span>
              </div>
            </div>
          </div>

          {/* Card 03: Seamless Anywhere Handoff */}
          <div
            onClick={() => setActiveCard(2)}
            onMouseMove={(e) => handleCardMouseMove(2, e)}
            onMouseLeave={handleCardMouseLeave}
            style={{ transitionDelay: isVisible ? "340ms" : "0ms" }}
            className={`group relative rounded-[26px] overflow-hidden bg-gradient-to-b from-[#FCF9F6]/95 via-[#F7EFEA]/90 to-[#EFE2DA]/95 backdrop-blur-xl border transition-all duration-500 flex flex-col justify-between cursor-pointer ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              } ${activeCard === 2
                ? "border-white shadow-[0_24px_54px_-12px_rgba(70,17,33,0.18)] ring-1 ring-[#9B203B]/35"
                : "border-white/90 shadow-[0_14px_34px_-14px_rgba(59,11,26,0.08)] ring-1 ring-[#9B203B]/10 hover:ring-[#9B203B]/25"
              }`}
          >
            {/* Interactive Cursor Spotlight */}
            {cardGlow.index === 2 && (
              <div
                className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(280px circle at ${cardGlow.x}% ${cardGlow.y}%, rgba(207, 69, 92, 0.14), transparent 70%)`,
                }}
              />
            )}

            <div className="relative z-10 px-6 sm:px-7 pt-6 sm:pt-7 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-medium text-[#7D5862]">
                  <span className="truncate pr-2">
                    <span className="font-serif italic font-semibold text-[#7A1830] mr-1">03</span>
                    &mdash; Seamless Anywhere Handoff
                  </span>
                  <span className="text-[#9B203B]/60 group-hover:translate-x-1 transition-transform shrink-0">
                    &rsaquo;
                  </span>
                </div>

                <h3 className="text-lg sm:text-[19px] font-bold text-[#3B0B1A] tracking-tight leading-snug lg:min-h-[30px]">
                  Switch Devices, Never Drop a Word
                </h3>

                <p className="text-xs sm:text-[13px] text-[#6B535A] leading-relaxed">
                  Start on Wi-Fi at home, step outside onto 5G, or move from phone to web &mdash;
                  QPair keeps your call and conversation flowing effortlessly.
                </p>
              </div>

              <div className="pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-[#9B203B]/15 text-[10px] font-semibold text-[#6B3D48] tracking-wide shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CF455C] animate-pulse" />
                  Zero-Drop Sync &bull; iOS &amp; Android
                </span>
              </div>
            </div>

            {/* Card 03 Full-Width 3D Multi-Device Glassy Stage (Symmetrical Grid) */}
            <div
              className="mt-4 relative z-10 h-56 w-full px-6 pb-5 grid grid-cols-3 items-end gap-2"
              style={{ perspective: "900px" }}
            >
              {/* Soft Central Rose Glow */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-[#CF455C]/18 blur-2xl pointer-events-none" />

              {/* Curved Animated SVG Sync Hairlines */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 320 220"
                fill="none"
              >
                <path
                  d="M62 150 Q 160 100 258 150"
                  stroke="#9B203B"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  className="animate-sync-dash"
                />
                <path
                  d="M160 88 L 160 126"
                  stroke="#9B203B"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  className="animate-sync-dash"
                />
              </svg>

              {/* Left: 3D Tilted Titanium Phone + Wi-Fi Icon */}
              <div className="relative z-10 flex flex-col items-center gap-1.5 justify-self-center transition-transform duration-300 group-hover:-translate-y-1">
                <svg className="w-4 h-4 text-[#7D5862]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
                <div
                  className="w-16 h-32 rounded-[15px] p-[2px] bg-gradient-to-b from-[#7E7673] to-[#3A3534] shadow-[0_16px_28px_-8px_rgba(38,8,18,0.48)]"
                  style={{ transform: "rotateY(18deg) rotateZ(-4deg)" }}
                >
                  <div className="w-full h-full rounded-[13px] bg-gradient-to-b from-[#2A0E17] to-[#120408] flex items-center justify-center relative overflow-hidden">
                    <div className="w-8 h-8 rounded-full border border-[#E59B8C]/45 flex items-center justify-center">
                      <div className="w-3.5 h-3.5 rounded-full bg-[#CF455C]/65 blur-[1px] animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Column: Frosted Browser Window + Sync Hub */}
              <div className="relative z-20 h-full flex flex-col items-center justify-between pt-2 pb-12 justify-self-center">
                <div className="w-36 h-20 rounded-xl bg-white/75 backdrop-blur-2xl border border-white shadow-[0_16px_32px_-10px_rgba(59,11,26,0.2),inset_0_1px_1px_rgba(255,255,255,0.9)] p-2.5 flex flex-col justify-between overflow-hidden animate-float">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3B0B1A]/40" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3B0B1A]/25" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3B0B1A]/15" />
                  </div>
                  <div className="h-10 rounded-lg bg-gradient-to-tr from-[#E8D5CD]/70 via-white/65 to-[#F3C5B8]/55 border border-white/70 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-glass-sheen" />
                  </div>
                </div>

                {/* Center Glowing Sync Hub Node */}
                <div className="relative w-8 h-8 rounded-full bg-white/85 backdrop-blur-xl border border-white shadow-[0_0_24px_rgba(207,69,92,0.45)] flex items-center justify-center">
                  <span className="absolute inset-0 rounded-full border border-[#CF455C]/50 animate-ping" />
                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#CF455C] to-[#741328]" />
                </div>
              </div>

              {/* Right: 3D Tilted Tablet + 5G Signal Bars */}
              <div className="relative z-10 flex flex-col items-center gap-1.5 justify-self-center transition-transform duration-300 group-hover:-translate-y-1">
                <svg className="w-4 h-4 text-[#7D5862] fill-current" viewBox="0 0 24 24">
                  <path d="M2 20h3v-5H2v5zm5 0h3v-8H7v8zm5 0h3V9h-3v11zm5 0h3V5h-3v15z" />
                </svg>
                <div
                  className="w-24 h-28 rounded-[15px] p-[2px] bg-gradient-to-b from-[#7E7673] to-[#3A3534] shadow-[0_16px_28px_-8px_rgba(38,8,18,0.48)]"
                  style={{ transform: "rotateY(-18deg) rotateZ(4deg)" }}
                >
                  <div
                    className="w-full h-full rounded-[13px] relative overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(135deg, #1E0910 0%, #3A1520 55%, #C48A7E 100%)",
                    }}
                  >
                    <div className="absolute -bottom-3 -right-3 w-16 h-16 rounded-full bg-[#F3C5B8]/40 blur-md animate-pulse-glow" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Deep Wine-Burgundy Metrics & CTA Strip */}
      <div className="relative bg-gradient-to-r from-[#380A18] via-[#461121] to-[#300814] border-t border-[#9B203B]/30 text-white overflow-hidden">
        {/* Subtle Moving Ambient Glow */}
        <div
          className="absolute -top-16 left-1/3 w-72 h-40 rounded-full bg-[#CF455C]/20 blur-3xl pointer-events-none animate-pulse-glow"
        />

        {/* <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8 py-6 sm:py-7 flex flex-col lg:flex-row items-center justify-between gap-6">

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 w-full lg:w-auto">
            <div className="flex items-center justify-center sm:justify-start gap-3.5 group sm:pr-6 sm:border-r sm:border-white/15">
              <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 group-hover:bg-white/15 group-hover:border-[#FF9AA8]/50 flex items-center justify-center shrink-0 text-[#FF9AA8] transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-lg font-bold tracking-tight leading-none">60fps</p>
                <p className="text-[11px] text-white/70 mt-1">True-to-Life Video</p>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-3.5 group sm:pr-6 sm:border-r sm:border-white/15">
              <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 group-hover:bg-white/15 group-hover:border-[#FF9AA8]/50 flex items-center justify-center shrink-0 text-[#FF9AA8] transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-lg font-bold tracking-tight leading-none">&lt;150ms</p>
                <p className="text-[11px] text-white/70 mt-1">Natural Conversation Pace</p>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-3.5 group">
              <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 group-hover:bg-white/15 group-hover:border-[#FF9AA8]/50 flex items-center justify-center shrink-0 text-[#FF9AA8] transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <div>
                <p className="text-lg font-bold tracking-tight leading-none">99%</p>
                <p className="text-[11px] text-white/70 mt-1">AI Background Silence</p>
              </div>
            </div>
          </div>

          <button
            onClick={onOpenContact}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-b from-[#9B223C] to-[#741328] hover:from-[#AD2845] hover:to-[#841830] text-white text-xs sm:text-[13px] font-semibold tracking-wide inline-flex items-center justify-center gap-2.5 shadow-[0_10px_24px_-6px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 transition-all cursor-pointer shrink-0"
          >
            <span>Experience QPair Live</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div> */}
      </div>
    </section>
  );
}
