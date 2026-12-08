import React from "react";
import PolicyLayout from "../components/PolicyLayout";

export default function ChildSafetyPage() {
  return (
    <PolicyLayout
      title="Child Safety Policy"
      subtitle="Safety is our top priority. We maintain a zero-tolerance policy against child exploitation and take swift action to protect minors. — Effective Date: June 26, 2026"
      icon={
        <svg className="w-8 h-8 text-[#CF455C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      }
      sections={[
        {
          heading: "01. Zero Tolerance for Child Exploitation",
          body: "SoloHearts has a strict zero-tolerance policy toward the sexual abuse, exploitation, and grooming of children. We do not allow child sexual abuse material (CSAM) or any content that sexualizes minors."
        },
        {
          heading: "02. Age Verification and Enforcement",
          body: "• Our app is strictly restricted to users aged 18 and older.\n• We employ automated and manual checks to identify underage users.\n• If we become aware that a user is under 18, we will immediately and permanently delete their account and all associated data."
        },
        {
          heading: "03. Reporting to Authorities",
          body: "Any user found uploading, sharing, or requesting CSAM will be permanently banned. Furthermore, we will preserve the user's data and immediately report the incident and the user to the National Center for Missing & Exploited Children (NCMEC) and relevant local law enforcement authorities."
        },
        {
          heading: "04. Parental Controls",
          body: "Because SoloHearts is an adult-only platform, parents are encouraged to use device-level restrictions (such as Google Play Family Link) to prevent minors from downloading and accessing the application."
        }
      ]}
    />
  );
}



