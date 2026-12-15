import React, { useState } from "react";

const TOPICS = [
  "App Download & Access",
  "Video & Voice Feedback",
  "Account & Privacy Support",
];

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
    <div className="rounded-[28px] overflow-hidden border border-[#6D00FF]/20 shadow-[0_32px_70px_-15px_rgba(22,7,46,0.55)] bg-[#FAF7FF] text-[#16072E] relative">
      {/* Compact Deep Violet-Magenta Header Strip */}
      <div className="relative px-6 sm:px-8 py-6 bg-gradient-to-r from-[#16072E] via-[#280954] to-[#4B0DA8] text-white overflow-hidden">
        <div
          className="absolute -right-12 -top-12 w-44 h-44 rounded-full blur-2xl pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(255, 0, 122, 0.28), transparent 70%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="px-2.5 py-1.5 rounded-xl bg-white shadow-sm shrink-0">
              <img
                src="/QP-Logo.webp"
                alt="QPair — Quick Pair"
                className="h-7 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#FF85C0]">
                QPAIR &nbsp;/&nbsp; DIRECT ACCESS &amp; SUPPORT
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-0.5">
                Get Your{" "}
                <span className="font-serif italic font-semibold text-[#FF85C0]">QPair</span> Link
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
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#FF007A] to-[#6D00FF] text-white mx-auto flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 className="text-2xl font-bold text-[#16072E]">
              Welcome to{" "}
              <span className="font-serif italic font-semibold text-gradient-brand">QPair</span>
            </h4>
            <p className="text-xs sm:text-sm text-[#5B4B73] max-w-sm mx-auto leading-relaxed">
              Your access link and inquiry have been received. Enjoy crystal-clear 1080p video
              calls and private conversations!
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#FF007A] to-[#6D00FF] text-white text-xs font-semibold tracking-wide mt-2 cursor-pointer shadow-md"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Interactive Topic Pills */}
            <div>
              <label className="block text-[11px] font-semibold text-[#5B4B73] mb-2">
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
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer border ${isActive
                        ? "bg-gradient-to-r from-[#FF007A] to-[#6D00FF] text-white border-transparent shadow-xs"
                        : "bg-white text-[#5B4B73] border-[#6D00FF]/20 hover:border-[#6D00FF]/45"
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
                <label className="block text-[11px] font-semibold text-[#16072E] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border border-[#6D00FF]/20 rounded-xl px-4 py-3 text-sm text-[#16072E] focus:outline-none focus:border-[#6D00FF] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#16072E] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white border border-[#6D00FF]/20 rounded-xl px-4 py-3 text-sm text-[#16072E] focus:outline-none focus:border-[#6D00FF] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#16072E] mb-1.5">
                Message (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Tell us how we can help or share feedback about QPair..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-white border border-[#6D00FF]/20 rounded-xl px-4 py-3 text-sm text-[#16072E] focus:outline-none focus:border-[#6D00FF] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF007A] to-[#6D00FF] hover:from-[#FF1E8D] hover:to-[#7D1AFF] text-white text-xs sm:text-[13px] font-semibold tracking-wide flex items-center justify-center gap-2 shadow-[0_12px_24px_-6px_rgba(109,0,255,0.4)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Get Instant QPair Access Link</span>
              <span aria-hidden="true">&rarr;</span>
            </button>

            <p className="text-center text-[11px] text-[#5B4B73] pt-1">
              Direct Support: vamsi0qpair@gmail.com &nbsp;&bull;&nbsp; +91 89789 28833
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
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16072E]/65 backdrop-blur-md"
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
    <section id="contact" className="py-16 bg-[#FAF7FF] overflow-hidden">
      <div className="max-w-xl mx-auto px-4 sm:px-6 relative z-10">{formCard}</div>
    </section>
  );
}
