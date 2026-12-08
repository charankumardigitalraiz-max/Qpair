import React, { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const STEPS = [
  {
    num: "01",
    title: "Pair in 2 Seconds",
    desc: "Share a private invite link or scan a personal QR — no noisy feeds, just your pair.",
    metric: "< 2s Pair",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Go Live in 1080p",
    desc: "Switch effortlessly between studio-lit video calls and noise-cancelled Opus HD voice rooms.",
    metric: "< 150ms",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Stay 100% Private",
    desc: "Every message and call stays locked in on-device AES-256 encryption with zero tracking.",
    metric: "AES-256",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
];

export default function HowItWorksSection({ onOpenContact }: { onOpenContact: () => void }) {
  const [activeStep, setActiveStep] = useState(0);
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.12);

  return (
    <section
      ref={sectionRef}
      id="vibe"
      className="relative py-12 sm:py-16 bg-white text-[#22070E] border-y border-[#9B203B]/10 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 relative z-10">
        {/* Compact Header Row */}
        <div
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#9B203B]/10 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="space-y-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7D5862]">
              HOW QPAIR WORKS &nbsp;/&nbsp; EFFORTLESS FLOW
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-[-0.025em] text-[#22070E] leading-tight">
              Three Steps to{" "}
              <span className="font-serif italic font-semibold text-[#9B223C]">Stay Close</span>
            </h2>
          </div>

          <button
            onClick={onOpenContact}
            className="self-start sm:self-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-[#5E0E24] via-[#8A1B34] to-[#9B223C] text-white text-xs font-semibold tracking-wide inline-flex items-center gap-2 shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Start Pairing</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>

        {/* Compact Horizontal Progress Track (Desktop) */}
        <div className="hidden md:block relative mt-7 mb-4 px-12">
          <div className="h-[2px] w-full bg-[#9B203B]/12 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#5E0E24] to-[#CF455C] transition-all duration-500 rounded-full"
              style={{ width: `${((activeStep + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* 3 Compact Modern Step Tiles */}
        <div className="mt-6 md:mt-2 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {STEPS.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveStep(idx)}
                onMouseEnter={() => setActiveStep(idx)}
                style={{ transitionDelay: isVisible ? `${idx * 90}ms` : "0ms" }}
                className={`text-left rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between gap-4 cursor-pointer ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                } ${
                  isActive
                    ? "bg-[#FAF6F3] border-[#9B223C]/40 shadow-[0_14px_30px_-12px_rgba(122,24,48,0.18)]"
                    : "bg-white border-[#9B203B]/12 hover:bg-[#FCF9F6] hover:border-[#9B203B]/25"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? "bg-gradient-to-b from-[#9B223C] to-[#741328] text-white shadow-sm"
                          : "bg-[#9B203B]/10 text-[#8A1B34]"
                      }`}
                    >
                      {step.icon}
                    </span>
                    <span className="font-serif italic text-base font-semibold text-[#8A1B34]">
                      {step.num}
                    </span>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide ${
                      isActive
                        ? "bg-[#9B223C] text-white"
                        : "bg-[#F5ECE7] text-[#6B3D48]"
                    }`}
                  >
                    {step.metric}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#22070E]">{step.title}</h3>
                  <p className="text-xs text-[#6B535A] leading-relaxed mt-1">{step.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
