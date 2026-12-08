import React from "react";

export type PolicyType = "privacy" | "terms" | "child-safety" | "refund" | "community-guidence" | "payment";

interface PolicyModalProps {
  isOpen: boolean;
  policyType: PolicyType | null;
  onClose: () => void;
}

const policyData: Record<PolicyType, { title: string; subtitle: string; icon: React.ReactNode; sections: { heading: string; body: string }[] }> = {
  privacy: {
    title: "Privacy Policy",
    subtitle: "SoloHearts by Digitalraiz Creative Solutions — Last Updated: July 2026",
    icon: (
      <svg className="w-6 h-6 text-[#CF455C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    sections: [
      {
        heading: "1. Information We Collect",
        body: "SoloHearts collects account registration details (such as email address, display name, and avatar), device telemetry required for optimal video streaming, and encrypted media tokens. We do not store unencrypted video or voice streams."
      },
      {
        heading: "2. Encrypted Data Transmission",
        body: "All instant messages, media attachments, and voice recordings transmitted inside SoloHearts are encrypted using AES-256 vault protocols. Real-time audio and video sessions rely on DTLS-SRTP end-to-end encryption."
      },
      {
        heading: "3. How Information Is Used",
        body: "We use collected telemetry exclusively to establish low-latency audio/video rooms, prevent fraudulent activities, process app features, and deliver real-time notifications."
      },
      {
        heading: "4. Third-Party Sharing & Data Protection",
        body: "Digitalraiz Creative Solutions does not sell, rent, or trade your personal data to third parties. We strictly comply with GDPR, CCPA, and international data privacy regulations."
      }
    ]
  },
  terms: {
    title: "Terms & Conditions",
    subtitle: "SoloHearts Platform Usage Rules — Effective: July 2026",
    icon: (
      <svg className="w-6 h-6 text-[#CF455C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    sections: [
      {
        heading: "1. Acceptance of Terms",
        body: "By downloading, accessing, or using the SoloHearts application developed by Digitalraiz Creative Solutions, you agree to be bound by these Terms & Conditions."
      },
      {
        heading: "2. User Conduct & Guidelines",
        body: "Users must not engage in harassment, hate speech, illegal activities, spamming, or unauthorized stream recording while participating in 1-on-1 video calls or audio rooms."
      },
      {
        heading: "3. Intellectual Property Rights",
        body: "All trademarks, app graphics, source code, and design aesthetics belonging to SoloHearts and Digitalraiz Creative Solutions are protected by copyright and intellectual property laws."
      },
      {
        heading: "4. Service Availability & Modifications",
        body: "Digitalraiz Creative Solutions reserves the right to enhance, modify, or temporarily pause features for maintenance to ensure 99.9% uptime and security."
      }
    ]
  },
  "child-safety": {
    title: "Child Safety Policy",
    subtitle: "SoloHearts Zero-Tolerance Protection Framework — Effective: July 2026",
    icon: (
      <svg className="w-6 h-6 text-[#CF455C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    sections: [
      {
        heading: "1. Zero Tolerance Policy (CSAM / CSAR)",
        body: "SoloHearts maintains a strict zero-tolerance policy regarding Child Sexual Abuse Material (CSAM) or Child Sexual Exploitation and Abuse (CSAE). Any attempt to share, request, or distribute explicit content involving minors will result in immediate permanent ban and law enforcement escalation."
      },
      {
        heading: "2. Automated & AI Content Moderation",
        body: "We implement automated detection systems, real-time image fingerprinting, and user reporting mechanisms to flag and neutralize illegal content instantly."
      },
      {
        heading: "3. Mandatory Reporting to Authorities",
        body: "Digitalraiz Creative Solutions cooperates fully with NCMEC (National Center for Missing & Exploited Children) and international law enforcement agencies by immediately reporting violations."
      },
      {
        heading: "4. Age Restrictions & Parental Controls",
        body: "SoloHearts is intended exclusively for users aged 18 and older (or legal age in local jurisdictions). We enforce strict verification to prevent underage account creation."
      }
    ]
  },
  refund: {
    title: "Refund Policy",
    subtitle: "SoloHearts In-App Purchases & Subscriptions — Effective: July 2026",
    icon: (
      <svg className="w-6 h-6 text-[#CF455C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V8a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    sections: [
      {
        heading: "1. Subscription & Virtual Coin Purchases",
        body: "All purchases of SoloHearts premium subscriptions, live streaming coins, or AR filter packs processed through Google Play Store or Apple App Store are governed by their respective billing policies."
      },
      {
        heading: "2. Refund Eligibility Criteria",
        body: "Refunds may be issued within 14 days of transaction if digital services were not delivered due to confirmed technical errors on Digitalraiz servers."
      },
      {
        heading: "3. How to Request a Refund",
        body: "To request a billing review, email our support team at info@digitalraiz.com with your transaction ID, registered email, and a brief description of the issue."
      },
      {
        heading: "4. Processing Timeframe",
        body: "Approved refunds will be processed back to the original payment method within 5 to 7 business days."
      }
    ]
  },
  "community-guidence": {
    title: "Community Guidelines",
    subtitle: "SoloHearts Community Engagement Standards — Effective: July 2026",
    icon: (
      <svg className="w-6 h-6 text-[#CF455C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197" />
      </svg>
    ),
    sections: [
      {
        heading: "1. Respectful Interactions",
        body: "Maintain a respectful, safe, and supportive environment for all members. Bullying, harassment, and discrimination are strictly prohibited."
      },
      {
        heading: "2. Prohibited Content",
        body: "We do not tolerate sexually explicit content, violence, hate speech, or dangerous behaviors on the Platform."
      }
    ]
  },
  payment: {
    title: "Payment Policy",
    subtitle: "SoloHearts Billing & Transaction Terms — Effective: July 2026",
    icon: (
      <svg className="w-6 h-6 text-[#CF455C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V8a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    sections: [
      {
        heading: "1. In-App Purchases",
        body: "Transactions for virtual Coins are secure and processed via verified app stores or payment gateways."
      },
      {
        heading: "2. Expiration of Coins",
        body: "Coins purchased have a six-month validity period, after which unused units automatically expire."
      }
    ]
  }
};

export default function PolicyModal({ isOpen, policyType, onClose }: PolicyModalProps) {
  if (!isOpen || !policyType) return null;

  const content = policyData[policyType];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh] animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 flex items-start justify-between gap-4 bg-gradient-to-r from-slate-50 to-white">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#CF455C]/10 rounded-2xl shrink-0">
              {content.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">{content.title}</h3>
              <p className="text-xs font-medium text-slate-500 mt-0.5">{content.subtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close Modal"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-700 text-sm leading-relaxed">
          {content.sections.map((sec, idx) => (
            <div key={idx} className="space-y-2">
              <h4 className="font-bold text-slate-900 text-base">{sec.heading}</h4>
              <p className="text-slate-600 font-normal leading-relaxed">{sec.body}</p>
            </div>
          ))}

          <div className="pt-4 border-t border-slate-100 text-xs text-slate-400 font-medium">
            For further inquiries regarding our policies, please contact <strong className="text-slate-800">Digitalraiz Support</strong> at <a href="mailto:info@digitalraiz.com" className="text-[#CF455C] font-bold hover:underline">info@digitalraiz.com</a>.
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-[#CF455C] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            I Understand & Close
          </button>
        </div>
      </div>
    </div>
  );
}



