import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function AppDownloadSection({ onOpenContact }: { onOpenContact: () => void }) {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.12);

  return (
    <section
      ref={sectionRef}
      id="download"
      className="relative pt-10 sm:pt-5 pb-0 bg-gradient-to-b from-[#F3ECFF]/80 via-[#FAF7FF]/95 to-[#F1E8FF] text-[#16072E] overflow-hidden border-t border-[#6D00FF]/12"
    >
      {/* Subtle Ambient Violet & Magenta Glow Behind Phones */}
      <div
        className="bg-glow-orb w-[420px] h-[420px] bottom-0 left-0 animate-pulse-glow"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 0, 122, 0.14) 0%, transparent 70%)",
        }}
      />
      <div
        className="bg-glow-orb w-[420px] h-[420px] bottom-0 right-0 animate-pulse-glow"
        style={{
          animationDelay: "2.5s",
          background:
            "radial-gradient(circle, rgba(109, 0, 255, 0.14) 0%, transparent 70%)",
        }}
      />

      {/* Delicate Connecting Arc Behind Left & Right Phones */}
      <svg
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 240 240 Q 720 60 1200 240"
          stroke="#6D00FF"
          strokeOpacity="0.2"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
      </svg>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-end">
          {/* Left Side: Hand Holding Phone (Girl on QPair Call — Slides in from Left) */}
          <div
            className={`hidden lg:flex lg:col-span-3 ml-5 justify-center items-end transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible
                ? "opacity-100 translate-x-0 scale-100"
                : "opacity-0 -translate-x-20 scale-95"
              }`}
          >
            <img
              src="/cmja-job_m_52d9c2a91b91_1796713833000_na1fn_bGVmdC1oYW5kLXBob25l.png"
              alt="QPair Video Call - Girl View"
              className="w-full max-w-[290px] xl:max-w-[320px] h-auto object-contain drop-shadow-[0_24px_40px_rgba(59,11,26,0.18)] select-none"
            />
          </div>

          {/* Center Column: App Download Editorial Content & Store Buttons */}
          <div
            className={`lg:col-span-6 text-center max-w-xl mx-auto pb-8 lg:pb-16 space-y-5 transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
          >
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6D00FF]">
              DOWNLOAD QPAIR &nbsp;/&nbsp; IOS &amp; ANDROID
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#16072E] leading-[1.15]">
              Two Perspectives,{" "}
              <span className="font-serif italic font-semibold text-gradient-brand">
                One Shared Moment
              </span>
            </h2>

            <p className="text-[13px] sm:text-[15px] text-[#5B4B73] leading-relaxed max-w-md mx-auto">
              Download QPair today and experience crystal-clear 1080p video calls, noise-cancelled
              voice rooms, and private messaging on every screen.
            </p>

            {/* Store Download Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <button
                onClick={onOpenContact}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF007A] to-[#6D00FF] hover:from-[#FF1E8D] hover:to-[#7D1AFF] text-white text-xs font-semibold flex items-center gap-3 shadow-[0_12px_26px_-6px_rgba(109,0,255,0.4)] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.54c.64-.78 1.08-1.85.96-2.93-.93.04-2.06.62-2.73 1.4-.6.7-.1.13-1.73-.97 2.92.09.04.19.04.28.04.9.04 2.01-.56 2.74-1.37z" />
                </svg>
                <span className="text-left leading-tight">
                  <span className="block text-[9px] text-white/75 font-medium">Download on the</span>
                  <span className="block text-sm font-bold">App Store</span>
                </span>
              </button>

              <a
                href="https://play.google.com/store/apps/details?id=com.talkraiz.app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF7FF] text-[#16072E] border border-[#6D00FF]/25 text-xs font-semibold flex items-center gap-3 shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M3.6 2.4C3.2 2.7 3 3.3 3 4v16c0 .7.2 1.3.6 1.6l9.4-9.6L3.6 2.4z" />
                  <path fill="#34A853" d="M15.3 10.7L12.5 8 3.6 17.1l11.7-6.4z" />
                  <path fill="#FBBC05" d="M17.4 9.6l-2.1 1.1-2.8-2.8 2.8-2.8 2.1 1.4c.4.2.6.6.6 1 0 .4-.2.8-.6 1.1z" />
                  <path fill="#EA4335" d="M3.6 21.6l8.9-9.1 2.8 2.8-11.7 6.3z" />
                </svg>
                <span className="text-left leading-tight">
                  <span className="block text-[9px] text-[#5B4B73] font-medium">Get it on</span>
                  <span className="block text-sm font-bold">Google Play</span>
                </span>
              </a>
            </div>

            <div className="flex items-center justify-center gap-4 text-xs text-[#5B4B73] pt-1">
              <span>Free Download</span>
              <span className="text-[#6D00FF]/40">/</span>
              <span>4.9★ Rated</span>
              <span className="text-[#6D00FF]/40">/</span>
              <span>iOS &amp; Android</span>
            </div>
          </div>

          {/* Right Side: Hand Holding Phone (Boy on QPair Call — Slides in from Right) */}
          <div
            className={`hidden lg:flex lg:col-span-3 justify-center items-end transition-all duration-1000 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible
                ? "opacity-100 translate-x-0 scale-100"
                : "opacity-0 translate-x-20 scale-95"
              }`}
          >
            <img
              src="/images/qpair_hand_boy.png"
              alt="QPair Video Call - Boy View"
              className="w-full max-w-[290px] xl:max-w-[320px] h-auto object-contain drop-shadow-[0_24px_40px_rgba(22,7,46,0.2)] select-none"
            />
          </div>

          {/* Mobile / Tablet Side-by-Side Hands Showcase (< lg) */}
          <div className="lg:hidden grid grid-cols-2 gap-3 items-end pt-2 overflow-hidden">
            <img
              src="/cmja-job_m_52d9c2a91b91_1796713833000_na1fn_bGVmdC1oYW5kLXBob25l.png"
              alt="QPair Video Call - Girl View"
              className={`w-full max-w-[210px] mx-auto h-auto object-contain drop-shadow-[0_16px_28px_rgba(22,7,46,0.18)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
                }`}
            />
            <img
              src="/images/qpair_hand_boy.png"
              alt="QPair Video Call - Boy View"
              className={`w-full max-w-[210px] mx-auto h-auto object-contain drop-shadow-[0_16px_28px_rgba(22,7,46,0.18)] transition-all duration-1000 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
                }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
