import React from "react";
import PolicyLayout from "../components/PolicyLayout";

export default function TermsPage() {
  return (
    <PolicyLayout
      title="Terms of Use"
      subtitle={`These Terms govern your use of the SoloHearts mobile application and platform.

Last updated: July 28, 2026`}
      icon={
        <svg className="w-8 h-8 text-[#CF455C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      }
      sections={[
        {
          heading: "01. Agreement Binding & Associated Policies",
          body: (
            <div className="space-y-4">
              <p>
                These Terms of Use ("Terms") establish a legal contract governing your access to the SoloHearts mobile application (referred to as the "Platform") developed and provided by Digitalraiz Creative Solutions ("SoloHearts", "Company", "we", "us", and "our"). The Company is registered under Indian corporate regulations and maintains its corporate headquarters at Bengaluru, Karnataka India, 560102. The words "you" and "your" represent the individual user accessing the Platform. By using the Platform, you acknowledge that you accept and are legally bound by these Terms.
              </p>
              <p>
                These Terms are meant to be read in combination with the SoloHearts Privacy Policy and our Community Guidelines (collectively termed "Platform Policies"). These documents define the regulations and conduct standards you must follow while using our Services.
              </p>
              <p>
                We reserve the right to modify, adjust, or replace these Terms of Use, the Privacy Policy, or the Community Guidelines at our discretion. We will send an annual notice reminding users of any modifications made to these Platform Policies. The effective dates for changes will be updated at the top of each policy. Users will receive notifications of updates via in-app alerts, which must be acknowledged to continue using our Services. Continuing to access our Services after modifications indicates your agreement to be bound by the updated terms.
              </p>
            </div>
          )
        },
        {
          heading: "02. Service Functionality & User Eligibility Rules",
          body: (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Changes to Services:</h4>
                <p>
                  Our Platform is built to be dynamic and may evolve quickly. Consequently, we may modify, restrict, or suspend any of the services we offer at our sole discretion. This includes pausing or stopping specific features or functionalities permanently or temporarily.
                </p>
                <p className="mt-2">
                  We reserve the right to add or remove app features without prior notice. If we implement modifications that require your explicit consent under privacy regulations, we will request it. We advise you to visit this page periodically to keep track of updates.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Who May Use Our Services:</h4>
                <p>
                  Our Platform is designed to help users interact and connect with hosts, allowing voice/video call rooms, private chats, and real-time social connections ("Service/Services").
                </p>
                <p className="mt-2">
                  To access our Services, you must register by submitting your phone number and entering the verification One-Time Password (OTP) sent to your mobile device via SMS. You are only permitted to register if you are legally competent to enter into binding agreements and are not barred from accessing the app under local laws. If you register on behalf of a business entity, you warrant that you have the authority to bind that entity to these Terms.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Privacy Policy:</h4>
                <p>
                  To provide, optimize, and introduce features, we collect profile details including your telephone number, gender, and name. We may request and store additional information. The SoloHearts Privacy Policy outlines how we gather, utilize, share, and retain your data, alongside detailing your rights and how to manage the data you provide.
                </p>
              </div>
            </div>
          )
        },
        {
          heading: "03. In-App Currencies: Coins & Gifts Transactions",
          body: (
            <div className="space-y-4">
              <p>
                The platform utilizes virtual currencies to facilitate calls and reward hosts:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Coins:</strong> Typically purchased by male users to request calls with female hosts or license virtual gifts to send during streams/calls.
                </li>
                <li>
                  <strong>Stars:</strong> Earned by female hosts when they answer call requests, converse with users, or receive virtual gifts. Stars accumulate in the host's wallet and are eligible for cash withdrawal.
                </li>
              </ul>
              <p>
                Coins and Stars represent a limited, revocable license to digital items issued by the Platform, not individual purchased goods. Coins and Stars cannot be traded on external networks. You assume full responsibility for your active currency balances, and we assume no liability for them.
              </p>
              <div className="bg-[#CF455C]/5 border border-[#CF455C]/20 rounded-2xl p-4 text-sm text-[#CF455C]">
                <strong>CRITICAL VALIDITY WARNING:</strong> COINS WILL EXPIRE AND BE AUTOMATICALLY FORFEITED IF NOT USED WITHIN SIX (6) MONTHS (182 DAYS) FROM THE DATE OF PURCHASE. NO REFUNDS OR COMPENSATION WILL BE PROVIDED FOR EXPIRED OR FORFEITED COINS.
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Purchasing Coins:</h4>
                <p>
                  Coin package rates are displayed at the point of purchase and include all statutory taxes. You are responsible for all charges incurred. Once payment is confirmed, your account will be credited with the corresponding Coins. We do not issue refunds for successful transactions.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Usage of Coins:</h4>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Coins can only be used on our Platform as part of our Services. They cannot be merged with other promotions, offers, or discounts unless specified by us.</li>
                  <li>Coins cannot be transferred or assigned to other users or third parties. Any sale, barter, or external transfer of Coins is prohibited.</li>
                  <li>Violations of these terms or fraudulent activities can result in account suspension, forfeiture of accumulated Coins, and potential legal claims for transaction costs or damages.</li>
                  <li>Coins do not constitute personal property and are not inheritable or transferable by operation of law.</li>
                  <li>Coins and Stars will be deleted from our servers once you delete your user account.</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Purchasing Gifts:</h4>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Gifts represent a limited license to specific digital products and features. The required Coin amount for each Gift is shown in the app and can be modified at our discretion.</li>
                  <li>Gifts cannot be converted back into Coins, cash, or credit by the sender, and are non-refundable.</li>
                  <li>Received or sent Gifts do not constitute personal property and are non-transferable.</li>
                  <li>We may replace corrupted or damaged digital Gifts at our discretion without charging extra fees.</li>
                  <li>You are prohibited from using Gifts or Coins as payment for real-world goods or services from other users.</li>
                </ul>
              </div>
            </div>
          )
        },
        {
          heading: "04. Promotional Gaming, Rewards & Contests",
          body: (
            <div className="space-y-4">
              <p>
                In-app games and rewards are promotional activities provided on an "as-is" and "as-available" basis without warranties of any kind. Games cannot be played with real money. All rewards are complimentary and cannot be traded for cash or real currency.
              </p>
              <p>
                You must verify that participating in these games complies with your local laws. We do not offer games in territories where they are prohibited. We reserve the right to void rewards if we identify participation from restricted locations.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-2">
                <p className="font-bold text-slate-900">Participation in games does not permit the following:</p>
                <ul className="list-disc pl-4 space-y-1">
                  <li>Commercial or derivative uses of our Services.</li>
                  <li>Copying, reverse engineering, decompiling, or modifying our software.</li>
                  <li>Downloading or harvesting user details for third-party benefits.</li>
                  <li>Using data mining tools, crawlers, or extraction scripts.</li>
                </ul>
              </div>
              <p>
                Cheating, collusion, or unfair play is strictly prohibited. If we suspect or identify cheating, we reserve the right to void rewards and suspend the participating accounts.
              </p>
              <div className="bg-[#CF455C]/5 border border-[#CF455C]/20 rounded-2xl p-4 text-sm text-[#CF455C]">
                <strong>WALLET EXPIRATION:</strong> THE BALANCE IN WALLET ACCUMULATED FROM STARS, LEADERBOARDS OR ANY OTHER ACTIVITY WILL EXPIRE AND BE FORFEITED IF THERE IS INACTIVITY IN THE WALLET FOR 6 MONTHS (180 DAYS). NO REFUNDS OR COMPENSATION WILL BE PROVIDED FOR EXPIRED OR FORFEITED BALANCE.
              </div>
            </div>
          )
        },
        {
          heading: "05. User Commitments & Prohibited Behaviors",
          body: (
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">a. No Impersonation or False Information to be Provided</h4>
                <p>While pseudonyms are allowed, you must submit accurate phone details, age, and gender during registration. Impersonating other individuals, misrepresenting your age, or using the app to spread false details or hide the origin of messages is prohibited.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">b. Device Security</h4>
                <p>We work to secure our Platform, but cannot guarantee immunity from cyber-attacks. You must not use bots or scrapers to access the app or harvest data. You are prohibited from linking multiple profiles to the same device or bank account (using details such as PAN, IP, UPI, or phone number). You assume liability for all posts made by accounts linked through these credentials.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">c. Content Removal and Termination</h4>
                <p>If users report content that violates our Terms, Community Guidelines, or local laws, we may remove it. We reserve the right to suspend or terminate accounts for violations.</p>
                <div className="mt-2 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs space-y-2">
                  <p><strong>Permanent Termination Causes (Indicative):</strong></p>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600">
                    <li>Registering an account with an offensive username.</li>
                    <li>Attempting to sign up using a device or telephone number blocked by SoloHearts for past violations.</li>
                    <li>Soliciting or advertising adult services on the Platform.</li>
                  </ul>
                  <p className="mt-2"><strong>Temporary Suspension & Enforcement:</strong></p>
                  <p className="text-slate-600">For minor infractions (such as offensive text or language), SoloHearts reserves the right to apply a progressive restriction model:</p>
                  <ol className="list-decimal pl-4 space-y-1 text-slate-600">
                    <li>Immediate warning and notification to correct the behavior.</li>
                    <li>Second infraction: 24-hour account suspension.</li>
                    <li>Third infraction: 48-hour account suspension.</li>
                    <li>Further repetitions: Permanent account ban.</li>
                  </ol>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">d. Respecting the Rights and Privacy of Other Users</h4>
                <p>You must respect other users' rights. Do not share copyrighted, trademarked, or private media without authorization. Do not publish content that harasses users based on gender, race, religion, caste, or identity, or that incites violence.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">e. Respecting SoloHearts's Intellectual Property Rights</h4>
                <p>SoloHearts holds all rights to the Platform, including branding, code, visuals, and features. You are prohibited from copying, distributing, broadcasting, modifying, or reverse engineering any part of the app. You must not develop or use scraping tools, plugins, or bots to harvest data from our services.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">f. Platform Not to be Used For Anything Unlawful or Illegal</h4>
                <p>Do not use the Platform to post content that is obscene, pedophilic, harmful to minors, discriminatory, supports money laundering/gambling, or threatens the sovereignty, defense, or security of India.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">g. Content Rights and Liabilities</h4>
                <p>You retain all intellectual rights to the content you post on SoloHearts. You assume sole liability for your posts. SoloHearts may review, filter, or remove content to improve services or address guidelines violations.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">h. Third-Party Materials and Services</h4>
                <p>Interaction with third-party sites or services accessed through SoloHearts is governed by the respective third-party policies. We assume no liability for external services.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">i. Intermediary Status and No Liability</h4>
                <p>SoloHearts acts as an intermediary under the Indian IT Act, 2000 and the IT Rules, 2021. Our role is restricted to hosting and displaying user-generated content. We are not liable for user interactions or content, and to the extent permitted by law, assume no responsibility for direct or indirect damages.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">j. You Will Not Attempt to Disrupt or Jeopardise SoloHearts Services</h4>
                <p>Do not probe or test system vulnerabilities, bypass security controls, or upload malware. Violators will face account suspension, data preservation, and potential reports to law enforcement agencies.</p>
              </div>
            </div>
          )
        },
        {
          heading: "06. Real-Time Broadcasting & Streaming Rules",
          body: (
            <div className="space-y-4">
              <p>
                We provide a Broadcast feature allowing real-time video and audio streams. Other users can view and participate in these sessions.
              </p>
              <p>
                All broadcast activities must comply with these Terms, our Privacy Policy, and Community Guidelines. We reserve the right to terminate active streams that violate platform rules.
              </p>
              <p>
                We do not guarantee that the Broadcast feature will be error-free or run without interruption. You must not use the feature to distribute prohibited material.
              </p>
            </div>
          )
        },
        {
          heading: "07. Intellectual Licensing & General Disclaimers",
          body: (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Licence to Content:</h4>
                <p>By posting content through our Services, you grant us a worldwide, royalty-free, transferable, and sub-licensable license to host, display, run, modify, distribute, and translate your content (aligned with your account privacy settings).</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Automatic Downloads and Updates:</h4>
                <p>To use our Platform, you must download the SoloHearts mobile app and keep it updated with the latest security updates and releases.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">What Happens If We Disagree:</h4>
                <p>All legal disputes arising from these Terms will be subject to the laws of India and the courts of Bangalore will hold exclusive jurisdiction.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Limitation of Liability:</h4>
                <p>The Platform is provided on an "as-is" basis. We assume no liability for indirect, punitive, or consequential damages. Our maximum liability in any circumstance is capped at the total amount paid by the user to SoloHearts in the month preceding the claim.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Assignment:</h4>
                <p>You cannot assign your rights or obligations under these Terms to third parties. We may transfer or assign our rights (e.g. in a merger) and will notify you beforehand.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Termination & Appeals:</h4>
                <p>You can terminate these Terms by deleting your account. We reserve the right to block or suspend users for violations. Suspended users will be notified and given an opportunity to submit an appeal to our Grievance Officer.</p>
              </div>
            </div>
          )
        },
        {
          heading: "08. Zero-Tolerance Child Safety Framework (CSAE)",
          body: (
            <div className="space-y-4">
              <div className="bg-red-50 border border-red-200 text-red-900 rounded-2xl p-4 text-xs space-y-2">
                <p className="font-bold text-red-955 text-sm">1. Zero-Tolerance Policy</p>
                <p>SoloHearts strictly prohibits any material, behavior, or content that involves the exploitation or abuse of minors. We enforce a zero-tolerance policy against child sexual abuse material (CSAM) under the POCSO Act, 2012, the IT Act, 2000, and other applicable laws.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">2. Reporting and Compliance:</h4>
                <p>Users must report any minor exploitation material immediately using in-app buttons or by contacting the Grievance Officer. We cooperate with law enforcement (such as NCRB and Interpol) and take down reported illegal content within 24 hours.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">3. Enforcement Actions:</h4>
                <p>Violators will face immediate account termination, device bans, and reports submitted to the national Cyber Crime Portal (www.cybercrime.gov.in).</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">4. Safeguards:</h4>
                <p>We deploy automated AI-detection and human moderation filters to stop the distribution of CSAM, alongside age verification controls.</p>
              </div>
            </div>
          )
        },
        {
          heading: "09. Grievance Redressal & Official Contacts",
          body: (
            <div className="space-y-4 text-sm">
              <p>
                We have established a robust Grievance Redressal Mechanism to address user concerns and ensure platform compliance.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-1">
                  <p className="font-bold text-slate-900 text-sm mb-1">Grievance Officer</p>
                  <p><strong>Name:</strong> Mr. Suman Akula</p>
                  <p><strong>Email:</strong> <a href="mailto:info@digitalraiz.com" className="text-[#CF455C] font-semibold hover:underline">info@digitalraiz.com</a></p>
                  <p><strong>Address:</strong> SoloHearts (Digitalraiz Creative Solutions), Office #616, Manjeera Majestic Commercial, JNTU - Hitech City Road, KPHB Phase 1, Kukatpally, Hyderabad, Telangana 500072</p>
                  <p><strong>Office Hours:</strong> 10:30 AM to 07:00 PM</p>
                </div>
                {/* <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-1">
                  <p className="font-bold text-slate-900 text-sm mb-1">Nodal Officer</p>
                  <p><strong>Name:</strong> Mr. S. Surana</p>
                  <p><strong>Email:</strong> <a href="mailto:nodal.officer@solohearts.app" className="text-[#CF455C] font-semibold hover:underline">nodal.officer@solohearts.app</a></p>
                  <p><strong>Address:</strong> SoloHearts (Digitalraiz Creative Solutions) Bengaluru, Karnataka India, 560102.</p>
                  <p><strong>Office Hours:</strong> 10:30 AM to 01:00 PM</p>
                  <p className="text-slate-500 italic mt-2">Note: Nodal email is strictly reserved for law enforcement agencies. Users must use the Grievance email.</p>
                </div> */}
              </div>
              <p>
                <strong>General Terms:</strong> If any provision of these Terms is held unenforceable, the remaining terms continue in effect. Any waivers must be in writing. Failure to enforce a provision does not waive our rights. All rights not explicitly granted are reserved.
              </p>
            </div>
          )
        }
      ]}
    />
  );
}



