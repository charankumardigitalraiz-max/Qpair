import React from "react";
import PolicyLayout from "../components/PolicyLayout";

export default function RefundPage() {
  return (
    <PolicyLayout
      title="Refund & Payment Policy"
      subtitle="Please read our refund and payment policy carefully before purchasing virtual items or earning payouts on the SoloHearts platform. — Effective Date: June 26, 2026"
      icon={
        <svg className="w-8 h-8 text-[#CF455C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V8a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      }
      sections={[
        {
          heading: "01. Purchases of Virtual Currency (Coins)",
          body: "All purchases of Coins are final and non-refundable. When you purchase Coins using Google Play Billing, you receive a limited, revocable, non-transferable license to use them within SoloHearts. All transactions are subject to Google Play's terms of service."
        },
        {
          heading: "02. Exceptions",
          body: "Refunds will only be considered under the following circumstances:\n• The transaction was unauthorized or fraudulent.\n• The digital item was not delivered due to a technical error on our end.\n• Where required by applicable law or Google Play's refund policies."
        },
        {
          heading: "03. Account Termination",
          body: "If your account is suspended or terminated due to a violation of our Terms of Service or UGC Policy, you will forfeit any unused Coins or pending Star payouts. No refunds will be issued for forfeited virtual items."
        },
        {
          heading: "04. Earning & Payouts (Stars)",
          body: "Stars earned via interactions can be withdrawn as real money exclusively via our integrated payout partners. Payouts are subject to minimum thresholds and KYC verification (PAN/Bank details). We reserve the right to withhold payouts if fraud, policy violations, or artificial manipulation of metrics is suspected."
        }
      ]}
    />
  );
}



