import React from "react";
import PolicyLayout from "../components/PolicyLayout";

export default function PaymentPage() {
  return (
    <PolicyLayout
      title="Payment Policy"
      subtitle={`Billing processes, virtual currencies, and transaction rules governing the SoloHearts Platform.

Last updated: July 28 2026`}
      icon={
        <svg className="w-8 h-8 text-[#CF455C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V8a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      }
      sections={[
        {
          heading: "01. Scope & Payment Agreement Terms",
          body: (
            <div className="space-y-4">
              <p>
                This document outlines the transaction guidelines and payment structures applicable to the SoloHearts mobile application (referred to as the “Platform”), owned and operated by Digitalraiz Creative Solutions. Our registered offices are located at Bengaluru, Karnataka India, 560102. In this policy, terms such as "we," "us," and "ours" denote Digitalraiz Creative Solutions, while "you" and "your" represent the end user. SoloHearts offers communication features including text messaging, interactive games, and voice/video call rooms.
              </p>
              <p>
                By accessing and making purchases on our Platform, you consent to be bound by this Policy. We reserve the right to revise or modify these terms at any time.
              </p>
              <p>
                While core communication features are provided free of charge, certain premium functions require the purchase of in-app coins (“Coins”). Any updates or changes to this policy will be communicated to users with reasonable notice.
              </p>
            </div>
          )
        },
        {
          heading: "02. Currency Types: In-App Coins & Stars",
          body: (
            <div className="space-y-4">
              <p>
                <strong>What virtual currencies are used on SoloHearts?</strong>
              </p>
              <p>
                The Platform operates using two distinct types of virtual items:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Coins (Purchased by Male Users):</strong> Male users purchase Coin packages to initiate calls, send gifts, or interact with female hosts on the platform.
                </li>
                <li>
                  <strong>Stars (Earned by Female Hosts):</strong> When female hosts accept and speak on calls with male users, or receive virtual gifts, they earn "Stars."
                </li>
              </ul>
              <p>
                Accumulated Stars represent a reward balance that eligible female hosts can redeem and withdraw as real money, transferred directly to their bank accounts. The exchange and withdrawal rates are specified in the host dashboard panel.
              </p>
            </div>
          )
        },
        {
          heading: "03. Acquiring and Using Virtual Coins",
          body: (
            <div className="space-y-4">
              <p>
                Coin package pricing is highlighted during the purchase process and includes all relevant taxes. Upon completing the checkout process, the bought Coins will be added to your user profile. Please review the following conditions regarding Coin usage:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Coins allow users to make call requests to hosts, send in-app virtual gifts, or license profile customization items (such as avatar borders, stickers, call themes, and banners).</li>
                <li>Coins do not have cash value, are not legal tender, and cannot be refunded, exchanged, or traded on external websites.</li>
                <li>Coins are strictly restricted to use within the official SoloHearts app and services.</li>
                <li>Coins cannot be merged with other promotional codes, offers, or discounts unless explicitly approved by us.</li>
                <li>Coins do not represent personal property and cannot be transferred, sold, or inherited by others, even in the event of a user's death. SoloHearts is the sole authorized seller of Coins.</li>
                <li>We reserve the right to modify, adjust, or remove Coin balances if we detect a violation of this Policy, our general terms, or applicable local regulations.</li>
                <li>Coins carry an expiration term of six (6) months (182 days) from the purchase date. Unused expired units are permanently forfeited.</li>
                <li>All virtual Coins are permanently deleted if you close or delete your account.</li>
                <li>Invoices for virtual purchases can be downloaded at any time via the Coin Order History tab inside the app.</li>
              </ul>
            </div>
          )
        },
        {
          heading: "04. Gift Exchange & Digital Licensing Rules",
          body: (
            <div className="space-y-4">
              <p>
                Gifts can be sent to hosts during active calls by redeeming Coins from your active balance. Please review the following details on virtual gifts:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Gifts serve as a limited, revocable license to access specific digital animations, indicators, or features during interactions. Sending a gift converts a male user's Coins into Stars for the female host.</li>
                <li>The required Coin value for each Gift is shown at the point of exchange and is inclusive of statutory taxes.</li>
                <li>Gifts hold no real-world monetary value and cannot be exchanged for cash, credits, or refunds by the sender.</li>
                <li>Gifts are non-transferable and can only be used on our Platform.</li>
                <li>Gifts cannot be combined with external promotions, unless otherwise specified.</li>
              </ul>
            </div>
          )
        },
        {
          heading: "05. Billing Operations, Payment Methods & Refunds",
          body: (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Billing and payment methods:</h4>
                <p>We support transactions using UPI, mobile wallets, credit/debit cards, net banking, and other secure payment channels integrated into the Platform.</p>
              </div>
              <div className="bg-[#CF455C]/5 border border-[#CF455C]/20 rounded-2xl p-4 text-sm text-[#CF455C]">
                <h4 className="font-bold mb-1">Refund Policy:</h4>
                <p>All in-app purchases are final. Once a transaction is successfully completed, we do not provide refunds or chargebacks under any circumstances.</p>
              </div>
            </div>
          )
        },
        {
          heading: "06. Failed Transactions & Grievance Support",
          body: (
            <div className="space-y-4">
              <p>
                If you encounter billing discrepancies, failed transactions, or payment issues, please contact our support desk:
              </p>
              <p className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-semibold text-slate-800">
                Email Support: <a href="mailto:info@digitalraiz.com" className="text-[#CF455C] hover:underline">info@digitalraiz.com</a>
              </p>
            </div>
          )
        }
      ]}
    />
  );
}



