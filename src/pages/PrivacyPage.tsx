import React from "react";
import PolicyLayout from "../components/PolicyLayout";

export default function PrivacyPage() {
  return (
    <PolicyLayout
      title="Privacy & Cookie Policy"
      subtitle={`At Digitalraiz Creative Solutions, we prioritize protecting your personal data. This document outlines how we collect, process, and safeguard your details.

Last updated: July 28, 2026`}
      icon={
        <svg className="w-8 h-8 text-[#CF455C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      }
      sections={[
        {
          heading: "01. Introduction & Agreement Scope",
          body: (
            <div className="space-y-4">
              <p>
                At Digitalraiz Creative Solutions ("SoloHearts"), we make your privacy our top priority. This Privacy Policy details the ways we collect, utilize, and distribute your information when you access the SoloHearts mobile app (the “App”) and associated website (the “Website”), which are collectively referred to as the “Platform.”
              </p>
              <p>
                <strong>Who We Are:</strong> Terms like "we," "us," or "our" represent Digitalraiz Creative Solutions and the operations of the Platform. "You" or "user" refers to any person accessing our Platform.
              </p>
              <p>
                <strong>Consent Agreement:</strong> By visiting or using the Platform, you acknowledge that you accept the terms of this Privacy Policy and agree to our processing of your personal information (“Personal Information”). If you do not consent to these practices, please refrain from using the Platform.
              </p>
              <p>
                <strong>Information Handling:</strong> We process and share user information strictly in accordance with this Privacy Policy. Your data will not be disclosed to other entities unless explicitly permitted under these terms.
              </p>
              <p>
                This Policy is intended to complement our Terms of Service. In the event of conflicting terms, the guidelines in this Privacy Policy shall take precedence. Definitions and terms not defined herein share the same meanings as in our Terms of Service.
              </p>
            </div>
          )
        },
        {
          heading: "02. Information Gathering & Processing Purposes",
          body: (
            <div className="space-y-4">
              <p>
                The table below outlines the types of data we gather from users and the specific ways we utilize it:
              </p>
              <div className="overflow-x-auto my-6 border border-slate-200/80 rounded-2xl shadow-sm">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider w-1/2">
                        Information gathered
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider w-1/2">
                        Purpose of processing
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200/80">
                    <tr>
                      <td className="px-6 py-4 text-sm text-slate-700 align-top space-y-2">
                        <p className="font-semibold text-slate-900">Account Credentials:</p>
                        <p className="text-xs text-slate-600">User identifier, mobile telephone number, passwords, gender, voice clips, IP address, and estimated age range.</p>
                        <p className="font-semibold text-slate-900 mt-2">Profile Details:</p>
                        <p className="text-xs text-slate-600">Public username, avatar images, and year of birth.</p>
                        <p className="font-semibold text-slate-900 mt-2">Shared User Content:</p>
                        <p className="text-xs text-slate-600">Personal details, uploaded images, quotes, and content posted in voice rooms, interactive games, or media streams.</p>
                        <p className="font-semibold text-slate-900 mt-2">Partner & Third-Party Data:</p>
                        <p className="text-xs text-slate-600">Information provided by analytics vendors, business associates, and sub-contractors.</p>
                        <p className="font-semibold text-slate-900 mt-2">Technical Logs:</p>
                        <p className="text-xs text-slate-600">Device metadata, browsing history, transaction logs, communication logs, and device ID.</p>
                        <p className="font-semibold text-slate-900 mt-2">Cookies:</p>
                        <p className="text-xs text-slate-600">Tracking identifier files saved on your mobile device or browser.</p>
                        <p className="font-semibold text-slate-900 mt-2">Surveys and Search Logs:</p>
                        <p className="text-xs text-slate-600">Responses provided during optional surveys and platform search queries.</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 align-top">
                        <ul className="list-disc pl-4 space-y-1 text-xs">
                          <li>To manage registration and establish accounts.</li>
                          <li>To send platform announcements or feature updates.</li>
                          <li>To deliver support assistance and respond to user queries.</li>
                          <li>To protect legal rights and enforce platform terms.</li>
                          <li>To design new features and optimize active services.</li>
                          <li>To customize localized content based on language and geography.</li>
                          <li>To identify bugs, troubleshoot systems, and maintain security.</li>
                          <li>To run demographic assessments and studies.</li>
                          <li>To monitor and measure user interaction levels.</li>
                          <li>To assess network traffic and enhance application functions.</li>
                          <li>To measure marketing outreach and ad campaigns.</li>
                          <li>To offer personalized experiences and relevant advertisements.</li>
                          <li>To monitor search patterns and trends.</li>
                        </ul>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm text-slate-700 align-top">
                        <p className="font-semibold text-slate-900">Account Verification & Contacts:</p>
                        <p className="text-xs text-slate-600">Mobile phone number (for secure SMS OTP verification) and optional device address book details (with explicit user permission).</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 align-top">
                        <ul className="list-disc pl-4 space-y-1 text-xs">
                          <li>To verify user identity and safeguard account credentials.</li>
                          <li>To facilitate invitation systems (e.g. "Invite Friends").</li>
                        </ul>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm text-slate-700 align-top">
                        <p className="font-semibold text-slate-900">Geographic Data:</p>
                        <p className="text-xs text-slate-600">GPS location telemetry or IP-derived geographical points.</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 align-top">
                        <ul className="list-disc pl-4 space-y-1 text-xs">
                          <li>To support location-specific app features and content.</li>
                          <li>To detect fraudulent activities and block unauthorized access.</li>
                        </ul>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm text-slate-700 align-top">
                        <p className="font-semibold text-slate-900">Device Telemetry:</p>
                        <p className="text-xs text-slate-600">Operating system version, browser parameters, storage capacity, battery metrics, and camera gallery files (with explicit user permission).</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 align-top">
                        <ul className="list-disc pl-4 space-y-1 text-xs">
                          <li>To optimize platform performance for your device type.</li>
                          <li>To enable media uploads and verify user identity.</li>
                        </ul>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm text-slate-700 align-top">
                        <p className="font-semibold text-slate-900">User Interaction History:</p>
                        <p className="text-xs text-slate-600">Text message logs, chat details, time logs, and behavioral parameters.</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 align-top">
                        <ul className="list-disc pl-4 space-y-1 text-xs">
                          <li>To improve recommendation systems and chat suggestions.</li>
                          <li>To measure effectiveness of promotions.</li>
                        </ul>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm text-slate-700 align-top">
                        <p className="font-semibold text-slate-900">Events, Games, & Purchases:</p>
                        <p className="text-xs text-slate-600">Contest enrollment, leaderboards, and billing details for direct item purchases.</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 align-top">
                        <ul className="list-disc pl-4 space-y-1 text-xs">
                          <li>To run active contests and distribute rewards.</li>
                          <li>To verify payment status and store billing logs.</li>
                        </ul>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )
        },
        {
          heading: "03. User Rights & Data Management Options",
          body: (
            <div className="space-y-4">
              <p>
                <strong>Content Deletion and Account Termination:</strong> You have the right to delete content from your profile page or suspend/delete your account completely. Note that internal records of your past transactions, audits, and profile interactions will be kept in our backups for compliance.
              </p>
              <p>
                <strong>Modifying Personal Details:</strong> Users can update, edit, or remove their profile details inside the account settings interface once. You may also unsubscribe from marketing emails by using the link in the message. Core system notifications will continue to be sent unless your account is deleted.
              </p>
              <p>
                <strong>Accessing Records & Corrections:</strong> To request a copy of the personal or sensitive data you have shared with us, please contact our team at <a href="mailto:care@solohearts.app" className="text-[#CF455C] font-semibold hover:underline">care@solohearts.app</a>. If you spot any mistakes or outdated data, let us know, and we will correct it.
              </p>
              <p>
                <strong>Withdrawing Consent:</strong> You have the option to decline sharing requested information or withdraw consent for data processing at any time by contacting us at <a href="mailto:care@solohearts.app" className="text-[#CF455C] font-semibold hover:underline">care@solohearts.app</a>. Please allow 30 business days for us to process your request. Withdrawing consent may restrict access to specific features or services.
              </p>
            </div>
          )
        },
        {
          heading: "04. Information Sharing & Third-Party Disclosure",
          body: (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Details Visible to Other Users:</h4>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Specific portions of your profile (such as public username, age, gender, and general location) are visible to other users on the Platform.</li>
                  <li>When you join public features (like voice rooms, video companion streams, or interactive community events), your shared content and activities will be visible to all participants.</li>
                  <li>During video or voice sessions, other participants will hear your voice, see your camera stream, and observe any media shared in that call.</li>
                </ul>
              </div>
              <p>
                You can control who contacts you by modifying privacy preferences, blocking abusive accounts, and reporting messages.
              </p>
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Corporate Group Data Sharing:</h4>
                <p className="mb-2">We may share user data with affiliated companies for:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li><strong>Safety & Ban Sync:</strong> Ban decisions applied on one platform will be replicated across all group platforms to prevent abuse.</li>
                  <li><strong>Core Operations:</strong> Assisting with host servers, customer support desks, marketing campaigns, processing payments, and maintaining security.</li>
                  <li><strong>Insights:</strong> Customizing app experiences and improving cross-platform products (where permitted under law).</li>
                  <li><strong>Audits:</strong> Standard company audits, compliance reports, and legal checks.</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">User-Initiated Sharing:</h4>
                <p>
                  When you distribute platform content to external platforms (such as Facebook, Instagram, or WhatsApp), you choose who can access that information. We are not responsible for the privacy practices of external networks.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Third-Party Disclosures:</h4>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Service Providers:</strong> We share necessary details with trusted partners (such as database hosts, ad providers, payment platforms, and fraud prevention suites). Advertisers receive anonymous, aggregated metrics only.</li>
                  <li><strong>Legal Requests & Safety:</strong> We will disclose data if required by courts, law enforcement, or to address safety risks.</li>
                  <li><strong>Corporate Changes:</strong> In the event of a merger, buyout, or restructuring, user databases may be transferred. We will notify you in advance, and you can delete your account if you do not agree.</li>
                </ul>
              </div>
            </div>
          )
        },
        {
          heading: "05. Updates, Storage Retention & Security Safeguards",
          body: (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Policy Modifications:</h4>
                <p>We may update this Privacy Policy periodically. We advise you to review this page regularly. If we make changes that alter your rights, we will notify you and request your consent.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Data Retention Guidelines:</h4>
                <p>Sensitive personal data is kept only as long as necessary to fulfill legal or corporate operations. General personal data is retained for the duration of your active account or as required by law. Upon request, we will delete your records, unless retention is legally mandated. Sensitive personal data includes passwords and other categories defined by privacy regulations.</p>
                <p className="mt-2">We also retain information to comply with court orders, prevent abuse, or investigate platform violations.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">External Links:</h4>
                <p>Our platform contains links to external websites. If you visit these sites, please note they operate under independent privacy policies. We do not assume responsibility for their practices.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Security Measures:</h4>
                <p>We deploy security protocols to protect all collected data. If you set up an account, you are responsible for maintaining the confidentiality of your username and password. Do not share your login credentials.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">System Notifications:</h4>
                <p>We occasionally send critical service announcements (such as during server maintenance or security patches). These operational messages cannot be disabled.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Data Storage & Servers:</h4>
                <p>We host user databases on secure cloud systems provided by Amazon Web Services (AWS) and Google Cloud. You can find their data protection policies on their websites.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Data Transmission Disclaimer:</h4>
                <p>While we use strong safeguards, no data transmission over the internet can be guaranteed as 100% secure. We cannot guarantee security during transit, but apply robust security measures once received.</p>
              </div>
            </div>
          )
        },
        {
          heading: "06. Third-Party Content & Interactive Embeds",
          body: (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">What Are Third-Party Embeds?</h4>
                <p>Specific features (such as YouTube players, Giphy animations, X tweets, or SoundCloud clips) are hosted by external providers. Interacting with this content sends data to those services as if you were visiting their sites directly.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Sharing Data with Embeds:</h4>
                <p>Some external embeds may request personal information (such as email). While we monitor our platform to prevent malicious widgets, we do not control third-party data processing. These actions are not covered by our policy. Be careful when entering details on embedded forms, and we recommend not sharing personal information through them.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Privacy Controls:</h4>
                <p>We do not control third-party tracking. These external services are governed by their respective privacy policies.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Creating Embeds:</h4>
                <p>If you add an embed that requests personal data, you must provide a link to your privacy policy. Failing to include a policy link may result in disabling the post or restricting your account.</p>
              </div>
            </div>
          )
        },
        {
          heading: "07. Cookie Policy & Tracking Pixels",
          body: (
            <div className="space-y-4">
              <p className="text-sm font-medium text-slate-500">Last updated: 12 March 2025</p>
              <p>
                This Cookie Policy explains how we use cookies and tracking technologies. It should be read alongside our general Privacy Policy. Capitalized terms not defined here have the same meanings as in our Terms of Service.
              </p>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">What are cookies, pixels, and local storage?</h4>
                <p><strong>Cookies:</strong> Text files placed on your device by a web server. A cookie typically contains the originating domain, its expiration date, and a randomly generated unique ID. Cookies can store user settings, browsing history, and activities.</p>
                <p className="mt-2"><strong>Pixels:</strong> Small code snippets embedded in pages or emails. They monitor your interactions with specific content, helping us measure platform performance and customize features.</p>
                <p className="mt-2"><strong>Local Storage:</strong> A technology allowing apps to store data directly on your device. We use it to load your preferences and display content based on past interactions.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Duration of Tracking Technologies:</h4>
                <p className="mb-2">Cookies are categorized by how long they remain active:</p>
                <ul className="list-disc pl-6 space-y-1 mb-2">
                  <li><strong>Session Cookies:</strong> Temporary files that are deleted once you close your browser or application.</li>
                  <li><strong>Persistent Cookies:</strong> Tracking files that remain on your device after closing the app, helping us recognize your preferences on return.</li>
                </ul>
                <p>
                  Some sections of the Platform use pixels to collect data, which may be shared with partners supporting our marketing campaigns. For instance, interaction logs may be shared with advertising networks to customize banners. This data is aggregated and does not identify you directly, but can be linked to your account profile.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Third-Party Cookies:</h4>
                <p>
                  We partner with analytics and hosting vendors who may place cookies on your device. When using our Platform, you may encounter cookies from external domains. We attempt to identify these cookies so you can manage them. For details, visit the respective third party's website.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Why do we use tracking technologies?</h4>
                <ul className="list-disc pl-6 space-y-1">
                  <li>To provide secure login features and prevent fraud.</li>
                  <li>To speed up app loading times and support key features.</li>
                  <li>To remember language settings and location-based preferences.</li>
                  <li>To monitor app performance, identify errors, and track popular pages.</li>
                  <li>To analyze overall visitor counts and usage trends.</li>
                  <li>To deliver and measure advertisements in partnership with ad networks.</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Cookies used on the Platform:</h4>
                <div className="overflow-x-auto my-6 border border-slate-200/80 rounded-2xl shadow-sm">
                  <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                      <tr>
                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider w-1/4">
                          Type of Cookie
                        </th>
                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider w-2/5">
                          Function and Purpose
                        </th>
                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                          Data Collection & Identification
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200/80 text-xs">
                      <tr>
                        <td className="px-6 py-4 font-semibold text-slate-900 align-top">
                          Necessary
                        </td>
                        <td className="px-6 py-4 text-slate-600 align-top">
                          Essential for platform operations (login validation, system security, and fraud prevention). The Platform cannot function properly without them.
                        </td>
                        <td className="px-6 py-4 text-slate-600 align-top">
                          These cookies do not gather personally identifiable information.
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 font-semibold text-slate-900 align-top">
                          Performance
                        </td>
                        <td className="px-6 py-4 text-slate-600 align-top">
                          Monitor how users interact with the app (e.g. time spent, error occurrences, popular tabs). Used to improve application layout.
                        </td>
                        <td className="px-6 py-4 text-slate-600 align-top">
                          All metrics are collected in an anonymous, aggregated format. No individuals are identified.
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 font-semibold text-slate-900 align-top">
                          Functionality
                        </td>
                        <td className="px-6 py-4 text-slate-600 align-top">
                          Store user choices (such as preferred language, region, or login persistence) to tailor your in-app experience. Disabling them may impact usability.
                        </td>
                        <td className="px-6 py-4 text-slate-600 align-top">
                          May process specific profile attributes (such as username or avatar). We maintain transparency about these data points.
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 font-semibold text-slate-900 align-top">
                          Targeting / Advertising
                        </td>
                        <td className="px-6 py-4 text-slate-600 align-top">
                          Display relevant ads based on your interests, limit ad views, and measure marketing campaigns. Shared with advertising networks.
                        </td>
                        <td className="px-6 py-4 text-slate-600 align-top">
                          Track browsing behavior using IP addresses, which may constitute personal data under specific local regulations.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )
        },
        {
          heading: "08. Tracking Technologies & User Control Preferences",
          body: (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Where are these technologies used?</h4>
                <p>We deploy cookies on our Platform and on websites that integrate our tools. Third parties may also place trackers when you interact with their widgets or click external links inside our app.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Managing Cookies:</h4>
                <p>Most browsers accept cookies automatically. You can edit your browser settings to reject cookies or warn you before they are saved.</p>
                <p className="mt-2">Disabling cookies will affect Platform functionality, and personalized recommendations may not display correctly.</p>
                <p className="mt-2">If you use multiple devices (such as a laptop, tablet, or smartphone), you must configure your cookie preferences on each individual browser.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Data Collected in the Past:</h4>
                <p>If you disable tracking cookies, we may still process data collected before your preference was changed. We will stop using the disabled cookies to collect new data.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Cookie Policy Updates:</h4>
                <p>We may modify this Cookie Policy from time to time. Any changes will be posted on this page with an updated date at the top of the policy.</p>
              </div>
            </div>
          )
        }
      ]}
    />
  );
}



