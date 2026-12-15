import React, { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const ABOUT_CARDS = [
  {
    num: "01",
    title: "Calm Space",
    desc: "Zero ads and zero noisy feeds — just a quiet place for the people who matter.",
    stat: "0 Ads",
    statLabel: "Distraction-Free",
  },
  {
    num: "02",
    title: "Crystal Clear",
    desc: "1080p HD video and Opus HD voice engineered to stay smooth on any network.",
    stat: "99.98%",
    statLabel: "Call Uptime",
  },
  {
    num: "03",
    title: "Private Vault",
    desc: "On-device AES-256 encryption keeps every call, voice note, and photo yours.",
    stat: "AES-256",
    statLabel: "Encrypted",
  },
];

export default function CompanyDetails({ onOpenContact }: { onOpenContact: () => void }) {
  const [activeCard, setActiveCard] = useState(1);
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.12);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-14 sm:py-20 bg-white text-[#16072E] border-t border-[#6D00FF]/10 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 relative z-10 space-y-10">
        {/* Short, Clean Header */}
        <div
          className={`text-center max-w-xl mx-auto space-y-3 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6D00FF]">
            ABOUT QPAIR &nbsp;/&nbsp; QUICK PAIR
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#16072E] leading-[1.15]">
            Simple. Private.{" "}
            <span className="font-serif italic font-semibold text-gradient-brand">
              Built for You.
            </span>
          </h2>

          <p className="text-[13px] sm:text-[15px] text-[#5B4B73] leading-relaxed">
            Crafted by QPair for effortless everyday connection.
          </p>
        </div>

        {/* 3 Clean Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {ABOUT_CARDS.map((card, idx) => {
            const isActive = activeCard === idx;
            return (
              <button
                key={card.num}
                type="button"
                onClick={() => setActiveCard(idx)}
                onMouseEnter={() => setActiveCard(idx)}
                style={{ transitionDelay: isVisible ? `${idx * 100}ms` : "0ms" }}
                className={`text-left rounded-[26px] p-6 sm:p-7 border transition-all duration-500 flex flex-col justify-between gap-6 cursor-pointer ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${
                  isActive
                    ? "bg-gradient-to-b from-[#16072E] via-[#280954] to-[#4B0DA8] text-white border-transparent shadow-[0_22px_48px_-14px_rgba(22,7,46,0.4)]"
                    : "bg-[#FAF7FF] text-[#16072E] border-[#6D00FF]/15 hover:border-[#FF007A]/35"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-serif italic text-xl font-semibold ${
                        isActive ? "text-[#FF85C0]" : "text-[#6D00FF]"
                      }`}
                    >
                      {card.num}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isActive ? "bg-[#FF007A]" : "bg-[#6D00FF]/30"
                      }`}
                    />
                  </div>

                  <h3
                    className={`text-lg font-bold tracking-tight ${
                      isActive ? "text-white" : "text-[#16072E]"
                    }`}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={`text-xs sm:text-[13px] leading-relaxed ${
                      isActive ? "text-white/80" : "text-[#5B4B73]"
                    }`}
                  >
                    {card.desc}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t flex items-baseline justify-between ${
                    isActive ? "border-white/15" : "border-[#6D00FF]/12"
                  }`}
                >
                  <span
                    className={`font-serif italic text-2xl font-semibold ${
                      isActive ? "text-[#FF85C0]" : "text-[#6D00FF]"
                    }`}
                  >
                    {card.stat}
                  </span>
                  <span
                    className={`text-[11px] font-medium ${
                      isActive ? "text-white/70" : "text-[#5B4B73]"
                    }`}
                  >
                    {card.statLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Compact Studio Signature & CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[#6D00FF]/10">
          <p className="text-xs text-[#5B4B73] font-medium">
            <strong className="text-[#16072E]">QPair</strong> &bull; iOS,
            Android &amp; Web
          </p>

          <button
            onClick={onOpenContact}
            className="px-7 py-3 rounded-xl bg-gradient-to-r from-[#FF007A] to-[#6D00FF] hover:brightness-110 text-white text-xs font-semibold tracking-wide inline-flex items-center gap-2 shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Download QPair</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </div>
    </section>
  );
}
