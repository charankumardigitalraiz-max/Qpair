"use client";

import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { PolicyType } from "./PolicyModal";

interface PolicyLayoutProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  sections: {
    heading: string;
    body: React.ReactNode;
  }[];
}

export default function PolicyLayout({ title, subtitle, icon, sections }: PolicyLayoutProps) {
  const handleOpenContact = () => {
    window.location.href = "/#download";
  };

  const handleOpenPolicy = (type: PolicyType) => {
    window.location.pathname = `/${type}`;
  };

  return (
    <div className="min-h-screen bg-[#FAF7FF] text-[#16072E] flex flex-col font-sans selection:bg-[#FF007A] selection:text-white">
      <Navbar onOpenContact={handleOpenContact} />

      <main className="flex-1 pt-28 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header Banner Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#6D00FF]/12 shadow-sm mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF007A]/8 rounded-full blur-3xl pointer-events-none" />
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3.5 bg-[#6D00FF]/10 rounded-2xl">
                {icon}
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#16072E] tracking-tight">{title}</h1>
                <p className="text-sm font-normal text-[#6D00FF] mt-1.5 leading-relaxed whitespace-pre-line">
                  {subtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Policy Document Content Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-sm space-y-8 text-slate-700 leading-relaxed">
            {sections.map((sec, idx) => (
              <div key={idx} className="space-y-3 border-b border-slate-100 pb-6 last:border-0 last:pb-0">
                <h2 className="text-lg font-bold text-slate-900">{sec.heading}</h2>
                <p className="text-slate-600 text-base leading-relaxed font-normal whitespace-pre-line">
                  {sec.body}
                </p>
              </div>
            ))}

            <div className="pt-6 border-t border-slate-200 text-sm text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="block">Have questions about this policy?</span>
                <a
                  href="mailto:vamsi0qpair@gmail.com"
                  className="text-xs font-semibold text-[#6D00FF] hover:text-[#FF007A] hover:underline transition-colors"
                >
                  vamsi0qpair@gmail.com
                </a>
              </div>

              {/* Mobile: Direct Native Mail App */}
              <a
                href="mailto:vamsi0qpair@gmail.com?subject=QPair%20Support"
                className="md:hidden btn-brand px-6 py-2.5 rounded-xl text-xs font-bold text-white shadow-md shadow-[#6D00FF]/20 hover:scale-105 transition-all inline-flex items-center justify-center"
              >
                Contact Support Team
              </a>

              {/* Desktop / Web: Direct Gmail Compose */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=vamsi0qpair@gmail.com&su=QPair%20Support"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex btn-brand px-6 py-2.5 rounded-xl text-xs font-bold text-white shadow-md shadow-[#6D00FF]/20 hover:scale-105 transition-all items-center justify-center"
              >
                Contact Support Team
              </a>
            </div>
          </div>

        </div>
      </main>

      <Footer onOpenContact={handleOpenContact} onOpenPolicy={handleOpenPolicy} />
    </div>
  );
}



