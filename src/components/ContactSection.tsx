import React, { useState } from "react";

const TOPICS = [
  "App Download & Access",
  "Video & Voice Feedback",
  "Account & Privacy Support",
];

function QPairMarkWhite({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M19.5 31C19.5 31 6 22.2 6 12.2C6 7.4 9.7 4 14.2 4C16.9 4 19.3 5.4 20.5 7.6C21.7 5.4 24.1 4 26.8 4C31.3 4 35 7.4 35 12.2C35 15.8 33.1 19.2 30.5 22.2"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.4 14.6C25.7 14.6 27.6 16.5 27.6 18.8C27.6 22.5 22.6 26.1 20.5 27.6C18.4 26.1 13.4 22.5 13.4 18.8C13.4 16.5 15.3 14.6 17.6 14.6C19 14.6 20 15.4 20.5 16.3C21 15.4 22 14.6 23.4 14.6Z"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 25.2C18.5 27.8 22.5 29.8 27.2 31.8"
        stroke="#FF9AA8"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ContactSection({
  isOpen,
  onClose,
}: {
  isOpen?: boolean;
  onClose?: () => void;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: TOPICS[0],
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const formCard = (
    <div className="rounded-[28px] overflow-hidden border border-white/25 shadow-[0_32px_70px_-15px_rgba(24,4,10,0.58)] bg-[#FCF9F6] text-[#3B0B1A] relative">
      {/* Compact Wine-Burgundy Header Strip */}
      <div className="relative px-6 sm:px-8 py-6 bg-gradient-to-r from-[#3A0716] via-[#580E24] to-[#7A1632] text-white overflow-hidden">
        <div
          className="absolute -right-12 -top-12 w-44 h-44 rounded-full blur-2xl pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(255, 154, 168, 0.25), transparent 70%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <QPairMarkWhite className="w-7 h-7 shrink-0" />
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#FF9AA8]">
                QPAIR &nbsp;/&nbsp; DIRECT ACCESS &amp; SUPPORT
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-0.5">
                Get Your{" "}
                <span className="font-serif italic font-semibold text-[#FF9AA8]">QPair</span> Link
              </h3>
            </div>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center text-xs transition-all cursor-pointer shrink-0"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Form Body */}
      <div className="p-6 sm:p-8">
        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-b from-[#9B223C] to-[#741328] text-white mx-auto flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 className="text-2xl font-bold text-[#3B0B1A]">
              Welcome to{" "}
              <span className="font-serif italic font-semibold text-[#8A1B34]">QPair</span>
            </h4>
            <p className="text-xs sm:text-sm text-[#6B535A] max-w-sm mx-auto leading-relaxed">
              Your access link and inquiry have been received. Enjoy crystal-clear 1080p video
              calls and private conversations!
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-b from-[#9B223C] to-[#741328] text-white text-xs font-semibold tracking-wide mt-2 cursor-pointer shadow-md"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Interactive Topic Pills */}
            <div>
              <label className="block text-[11px] font-semibold text-[#6B535A] mb-2">
                Select Topic
              </label>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((topic) => {
                  const isActive = formData.topic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setFormData({ ...formData, topic })}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer border ${
                        isActive
                          ? "bg-gradient-to-r from-[#5E0E24] to-[#9B223C] text-white border-transparent shadow-xs"
                          : "bg-white text-[#6B535A] border-[#9B203B]/20 hover:border-[#9B223C]/45"
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#3B0B1A] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border border-[#9B203B]/20 rounded-xl px-4 py-3 text-sm text-[#3B0B1A] focus:outline-none focus:border-[#9B223C] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3B0B1A] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white border border-[#9B203B]/20 rounded-xl px-4 py-3 text-sm text-[#3B0B1A] focus:outline-none focus:border-[#9B223C] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#3B0B1A] mb-1.5">
                Message (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Tell us how we can help or share feedback about QPair..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-white border border-[#9B203B]/20 rounded-xl px-4 py-3 text-sm text-[#3B0B1A] focus:outline-none focus:border-[#9B223C] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-b from-[#9B223C] to-[#741328] hover:from-[#AD2845] hover:to-[#841830] text-white text-xs sm:text-[13px] font-semibold tracking-wide flex items-center justify-center gap-2 shadow-[0_12px_24px_-6px_rgba(122,24,48,0.45)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Get Instant QPair Access Link</span>
              <span aria-hidden="true">&rarr;</span>
            </button>

            <p className="text-center text-[11px] text-[#7D5862] pt-1">
              Direct Support: info@digitalraiz.com &nbsp;&bull;&nbsp; +91 94946 13601
            </p>
          </form>
        )}
      </div>
    </div>
  );

  if (isOpen !== undefined) {
    if (!isOpen) return null;
    return (
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18040A]/65 backdrop-blur-md"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="max-w-xl w-full max-h-[92vh] overflow-y-auto"
        >
          {formCard}
        </div>
      </div>
    );
  }

  return (
    <section id="contact" className="py-16 bg-[#F7F3EE] overflow-hidden">
      <div className="max-w-xl mx-auto px-4 sm:px-6 relative z-10">{formCard}</div>
    </section>
  );
}
