"use client";

import React from "react";
import PolicyLayout from "../components/PolicyLayout";

export default function CommunityGuidencePage() {
  return (
    <PolicyLayout
      title="Community Standards & Safety Guidelines"
      subtitle={`Our guidelines establish the standards for respectful and responsible interaction on the SoloHearts Platform. 

Last updated: July 28, 2026`}
      icon={
        <svg className="w-8 h-8 text-[#CF455C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      }
      sections={[
        {
          heading: "01. Legal Compliance & Regulatory Rules",
          body: (
            <p>
              Every piece of content uploaded or shared on the Platform must fully comply with all applicable local, national, and international laws. This includes, but is not limited to, the Bharatiya Nyaya Sanhita (BNS), 2023, the Information Technology Act, 2000, the Consumer Protection Act, 2019, and all subsequent amendments, rules, and regulations issued under them.
            </p>
          )
        },
        {
          heading: "02. Trust, Safety & Enforcement Standards",
          body: (
            <>
              <p className="mb-4">
                To maintain a secure space on SoloHearts, we deploy real-time automated detection systems alongside AI tools to identify and flag harmful content. Our dedicated moderation team is active 24/7 to assess user reports and flagged activity, ensuring a rapid response to any safety concerns.
              </p>
              <p className="mb-4">
                While we believe in providing users with opportunities to correct their behavior, severe violations warrant immediate and permanent action. Critical offenses, including illegal activities, exploitation, or direct threats of violence, will result in immediate permanent account suspension. Furthermore, accounts demonstrating repeated violations of these guidelines despite corrective actions will face permanent restrictions.
              </p>
              <p>
                In standard scenarios, users may return to the Platform after temporary suspension periods, provided they agree to adhere to our standards. However, we maintain a firm stance against serious misconduct to protect the integrity of our community.
              </p>
            </>
          )
        },
        {
          heading: "03. Content Licensing & User Media Rights",
          body: (
            <>
              <p className="mb-4">
                When you publish content on our Platform, you retain full ownership of your original work. However, by uploading or transmitting content, you grant us a worldwide, non-exclusive, royalty-free, transferable, and sub-licensable license to use, host, display, modify, distribute, and translate your content to operate and improve our Services, including marketing and cross-platform sharing.
              </p>
              <p className="mb-4">
                This license permits us to generate derivative works and distribute content as necessary. By posting, you waive any moral rights or claims to credit attribution. We will handle and manage your content in strict accordance with our Privacy Policy and these guidelines.
              </p>
              <p className="mb-4">
                You are solely responsible for ensuring you possess the necessary rights and permissions for any third-party materials, such as audio tracks or images, included in the content you share.
              </p>
              <p>
                We reserve the right to remove, modify, or block any user-generated content that violates our Platform Policies or infringes upon the rights of others.
              </p>
            </>
          )
        },
        {
          heading: "04. SoloHearts IP & Proprietary Assets",
          body: (
            <>
              <p className="mb-4">
                The Platform holds exclusive ownership of all proprietary assets, including visual elements, software code, branding materials, interface designs, and features. These components are protected by global intellectual property laws, trademarks, patents, and copyrights.
              </p>
              <p>
                Accessing or using the Platform does not grant you ownership of any platform content. You are prohibited from copying, distributing, modifying, or publicly showcasing Platform elements, other users' content, or third-party proprietary materials without explicit written authorization from the owner.
              </p>
            </>
          )
        },
        {
          heading: "05. Feedback, Submissions & Suggestions",
          body: (
            <>
              <p className="mb-4">
                We welcome suggestions, ideas, and feature requests. When you submit feedback, you agree that:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Your submissions do not contain any confidential or proprietary data belonging to third parties.</li>
                <li>We are under no obligation to maintain the confidentiality of the feedback and may already be developing similar features.</li>
                <li>By submitting feedback, you grant us full, unrestricted ownership and the right to implement and distribute your ideas without any credit or compensation, even if marked as confidential.</li>
              </ul>
            </>
          )
        },
        {
          heading: "06. Policy Violations & Reporting Mechanisms",
          body: (
            <>
              <p className="mb-4">
                We address guideline infractions progressively, starting with content removal and scaling up to temporary or permanent bans based on the frequency and severity of the offenses.
              </p>
              <p className="mb-4">
                To report a violation, please contact our Grievance Officer at{" "}
                <a
                  href="mailto:info@digitalraiz.com"
                  className="text-[#CF455C] font-medium"
                >
                  info@digitalraiz.com
                </a>
                . We investigate all reports thoroughly and take action within statutory timelines. Abuse of our reporting systems to harass others will lead to immediate account suspension.
              </p>
              <p>
                We cooperate fully with law enforcement agencies in cases of public safety threats, illegal activity, or immediate risks of physical harm.
              </p>
            </>
          )
        },
        {
          heading: "07. Purchases, Coins & Virtual Currency Rules",
          body: (
            <>
              <p className="mb-4">
                The Platform offers premium services and features that require payment, including virtual currencies (such as Coins or Gifts) inside our ecosystem. Virtual items represent a limited, personal, non-transferable license to access specific digital features on our platform and hold no real-world monetary value.
              </p>
              <p className="mb-4">
                When making purchases, you authorize us or our designated payment processors to charge your selected payment method, including all applicable taxes. All transactions are processed through secure third-party payment systems.
              </p>
              <p className="mb-4">
                When you purchase or use paid features, including Virtual Items, you agree to the following terms:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>All purchases are final and non-refundable once completed.</li>
                <li>Virtual Items represent limited-use licenses, not ownership rights.</li>
                <li>Users must use only authorized payment channels; any attempt to circumvent payment systems is prohibited.</li>
                <li>The Platform reserves the right to modify or restrict access to paid features, including Virtual Items, for violations of Platform Policies.</li>
                <li>Purchases once made, or Gifts sent using Virtual Items, cannot be reversed or refunded.</li>
              </ul>
            </>
          )
        },
        {
          heading: "08. Physical Safety: Harm & Violent Content",
          body: (
            <>
              <p className="mb-4">
                We strictly prohibit content displaying, promoting, or inciting violence, dangerous behavior, or physical harm. This includes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Graphic violence, displays of gore, or severe physical injuries.</li>
                <li>Cruelty or abuse directed at humans or animals, including violent imagery that glorifies suffering.</li>
                <li>Support, praise, or recruitment for extremist groups or criminal organizations.</li>
                <li>Promotion of organized crime or encouraging involvement in violent groups.</li>
                <li>Instructions for making weapons, explosives, or dangerous materials.</li>
                <li>Content promoting criminal and illegal activities.</li>
              </ul>
            </>
          )
        },
        {
          heading: "09. Explicit Media, Nudity & Abuse Prevention",
          body: (
            <>
              <p className="mb-4">
                SoloHearts maintains strict policies against sexual content to ensure user safety and platform integrity. All forms of sexual content are prohibited. The following content is prohibited on the Platform:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Pornographic, sexually explicit, or suggestive material.</li>
                <li>Sexual poses, suggestive dancing, or simulation of sexual activity.</li>
                <li>Using intimate images or recordings to harass, threaten, or exploit others, including sharing intimate content without consent.</li>
                <li>Content that invades bodily privacy or shares personal information for exploitation.</li>
                <li>Content harmful to minors, including any material related to pedophilia, child sexual abuse, or child exploitation, whether visual, audio, or text.</li>
                <li>Content that depicts, promotes, or glorifies non-consensual sexual activities, rape, sexual assault, molestation, or any form of sexual violence.</li>
                <li>Content featuring revealing clothing, partial nudity, or any attempts to circumvent the restrictions contained in these Community Guidelines through implied sexual content or innuendo.</li>
              </ul>
            </>
          )
        },
        {
          heading: "10. Animal Welfare & Abuse Prevention",
          body: (
            <p>
              We prohibit any content involving animal harm, exploitation, or abuse, including acts depicting animal cruelty, illegal trading particularly of endangered species, or content that sexualizes animals in any way. Sharing of such content may lead to account restriction and may be reported to relevant authorities.
            </p>
          )
        },
        {
          heading: "11. Anti-Harassment & Bullying Protections",
          body: (
            <>
              <p className="mb-4">
                The Platform maintains strict policies against harassment and bullying to ensure platform safety. We encourage users to report content that harasses, degrades, or shames others rather than engaging with it directly. The Platform explicitly prohibits:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Using abusive language, curse words, altered or manipulated images, and malicious recordings meant to cause harm or distress.</li>
                <li>Discriminating against others based on gender, race, ethnicity, caste, colour, disabilities, religion, or sexual preferences.</li>
                <li>Extortion or blackmail of any individual, whether generally or based on protected characteristics.</li>
                <li>Trying to contact users through alternate accounts after being blocked.</li>
                <li>Sharing personal images or information without consent, especially to harass, distress, or endanger someone.</li>
                <li>Spreading false information to cause emotional, physical, or mental harm or to achieve financial gain.</li>
              </ul>
            </>
          )
        },
        {
          heading: "12. Hate Speech, Stereotypes & Propaganda",
          body: (
            <>
              <p className="mb-4">
                We do not tolerate any content that promotes discrimination, violence or hatred against any individual or group. This includes any material intended to foster division within communities or target people based on their identity. The Platform explicitly prohibits content that:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Promotes discrimination, violence, or hatred based on protected characteristics including religion, race, caste, ethnicity, nationality, disability, disease, gender, sexual orientation, or gender identity.</li>
                <li>Intimidates, demeans, or portrays specific communities or protected groups as inferior, including through hate propaganda or negative stereotypes.</li>
                <li>Attempts to justify violence or promote enmity against any group, particularly content meant to incite religious or caste-based conflict.</li>
                <li>Makes defamatory statements or is otherwise false, untrue, or misleading in nature.</li>
              </ul>
              <p>
                The Platform specifically prohibits imagery or symbols of hate groups and hateful ideologies. We do not allow disrespectful comments targeting religious beliefs, including insults to Gods, religious deities, symbols, or emblems of any faith.
              </p>
            </>
          )
        },
        {
          heading: "13. Abuse Prevention & Mental Health Support",
          body: (
            <>
              <p className="mb-4">
                Our Platform strictly prohibits content showing any form of abuse or maltreatment of individuals, whether children or adults. This includes physical, mental, sexual, or psychological abuse. We do not allow content that glorifies or provides instructions for self-harm, promotes suicide, or displays abusive behaviours.
              </p>
              <p>
                We encourage content focused on recovery, healing, and mental health awareness. Users can share personal experiences and coping strategies that help others. However, these stories should not include triggering details or identify individuals without their consent.
              </p>
            </>
          )
        },
        {
          heading: "14. Emergency Services & Telecom Limitations",
          body: (
            <>
              <p className="mb-4">
                Our communication features are designed for social connection and entertainment purposes only. Please understand that our Services are not meant to replace regular phone services, particularly in cases of emergency situations. You must not use our Platform to contact emergency services such as hospitals, police, medical centres, or other emergency response teams. For your safety, please make sure you have other ways to make emergency calls readily available.
              </p>
              <p>
                We are not responsible for any issues that may arise from attempting to use our Platform for emergency communications, or from being unable to make emergency calls through our Services.
              </p>
            </>
          )
        },
        {
          heading: "15. Data Privacy & Personal Security Controls",
          body: (
            <>
              <p className="mb-4">
                Our Platform safeguards user privacy by preventing screenshots and screen recordings during video calls. Additionally, we provide AI-generated avatars for profile pictures, enabling users to express themselves while maintaining anonymity.
              </p>
              <p className="mb-4">
                The misuse or unauthorized sharing of personal data, including contact details, passwords, addresses, financial information, biometric data, government IDs, health information, or any private or intimate content, is strictly prohibited. Sharing such data without explicit consent is a serious violation.
              </p>
              <p className="mb-4">
                Users must respect the privacy of others by not posting or sharing sensitive information, recording or distributing interactions without consent, or impersonating others. Threatening to expose personal data or misusing someone's private content is also strictly forbidden.
              </p>
              <p className="mb-4">
                For your safety, avoid sharing personal contact information during public calls. The Platform prohibits attempts to gather personal details, including login credentials, real names, or social media profiles. Sharing links to external platforms where such information might be accessed is not allowed. If you encounter inappropriate content or behavior, please end the interaction and report it through our reporting system. These Community Guidelines apply equally to private and public interactions.
              </p>
              <p>
                Please also note that content shared on the Platform is not end-to-end encrypted. We maintain access to this content in the manner specified in the Privacy Policy.
              </p>
            </>
          )
        },
        {
          heading: "16. Combating Misinformation & False Claims",
          body: (
            <>
              <p className="mb-4">
                The Platform prohibits the deliberate sharing of false, defamatory, or misleading content, whether in public or private communications. This includes any material created to deceive users or known to be untrue. We do not tolerate fabricated news, hoaxes, or manipulated media—whether text, audio, or video—that could harm individuals, disrupt democratic processes, enable fraud, or incite conflict.
              </p>
              <p>
                We take action against content that uses false claims to damage reputations or influence financial or political outcomes. While satire and parody are welcome, they must be clearly identifiable and not intended to mislead or deceive. Users are encouraged to verify their sources and present information truthfully.
              </p>
            </>
          )
        },
        {
          heading: "17. Spam Prevention & Deceptive Link Rules",
          body: (
            <>
              <p className="mb-4">
                Content that misleads about its source or purpose is not allowed, including deceptive promotions, and content containing malicious links or phishing attempts. All promotional content must be transparent and honest. Misleading titles, or descriptions that do not accurately represent content are prohibited, so are links to malware, scams, or misrepresented content.
              </p>
              <p>
                To maintain Platform quality and user experience, we remove spam content. Accounts with repeated violations may face restrictions or suspension.
              </p>
            </>
          )
        },
        {
          heading: "18. System Integrity & Fair Play Policy",
          body: (
            <>
              <p className="mb-4">
                Our Platform is designed to promote fair and honest engagement for all users. We maintain strict standards to ensure all users can participate equally, without manipulation or unfair advantages. The following activities are not allowed:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Using unauthorized tools, programs, or modifications to alter Platform functionality or gain an unfair advantage.</li>
                <li>Employing automated tools, bots, or exploiting technical vulnerabilities.</li>
                <li>Accessing the Platform via modified or tampered devices, such as rooted or jailbroken devices.</li>
                <li>Creating multiple accounts, manipulating Platform metrics, or accessing other users' accounts without authorization.</li>
                <li>Developing tools that disrupt Platform operations or extract information without authorization.</li>
              </ul>
              <p>
                Users found engaging in these behaviours may face immediate account suspension or termination.
              </p>
            </>
          )
        },
        {
          heading: "19. Restricted Goods & Regulated Substances",
          body: (
            <>
              <p className="mb-4">
                Trading or engaging in commercial activities involving regulated or restricted items is strictly prohibited. This includes:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Alcohol or tobacco products</li>
                <li>Recreational drugs</li>
                <li>Substances requiring special permits or licenses</li>
                <li>Pharmaceutical products</li>
                <li>Sexual services or related solicitations</li>
                <li>Any goods or services requiring government authorization</li>
              </ul>
              <p>
                Users are also prohibited from engaging in or sharing content depicting substance abuse or encouraging its use. This includes content that promotes the use of recreational drugs, alcohol, tobacco or other harmful substances.
              </p>
            </>
          )
        },
        {
          heading: "20. Financial Crimes & Fraud Prevention",
          body: (
            <>
              <p className="mb-4">
                Activities that involve fraudulent, illegal, or unethical financial practices are strictly prohibited. This includes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Money laundering schemes or attempts to conceal the source of funds</li>
                <li>Embezzlement or misappropriation of funds</li>
                <li>Unauthorized gambling operations, including unofficial lotteries or betting</li>
                <li>Financial schemes designed to defraud users or circumvent legal restrictions</li>
              </ul>
            </>
          )
        },
        {
          heading: "21. Sovereignty, National Security & Symbols",
          body: (
            <>
              <p className="mb-4">
                Users must respect national emblems, including the Indian national flag, national anthem, and other officially recognized symbols of national importance. Content that disrespects, misuses, or demeans these symbols is strictly prohibited and violates our Community Guidelines.
              </p>
              <p>
                Additionally, content that threatens the unity, integrity, defence, security, or sovereignty of India, harms friendly relations with foreign states, disrupts public order, incites cognizable offenses, prevents the investigation of crimes, or insults other nations is also prohibited.
              </p>
            </>
          )
        },
        {
          heading: "22. Property Rights & Asset Protection",
          body: (
            <>
              <p className="mb-4">
                We are committed to respecting and safeguarding personal, public, and private property. Any actions or content that encourage harm to property or financial well-being are strictly prohibited. This includes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Threats of vandalism or property destruction</li>
                <li>Extortion or financial threats</li>
                <li>Sharing information intended to facilitate theft</li>
                <li>Coordinating activities that may result in financial or property loss</li>
              </ul>
            </>
          )
        },
        {
          heading: "23. Intermediary Status & Content Liability",
          body: (
            <>
              <p className="mb-4">
                As an intermediary under Indian law, we provide a platform for users to connect and share content while enforcing our Community Guidelines. However, users are solely responsible for the content they create, share, or interact with, and we are not directly liable for user-generated content or actions, except as required by law.
              </p>
              <p>
                We review reported content and take necessary action against violations, including removing content or restricting accounts. As an intermediary, we retain the right to enforce these measures to ensure a safe and compliant community. Our responsibility does not extend to third-party services or features accessed through our Platform.
              </p>
            </>
          )
        },
        {
          heading: "24. Guideline Updates & Policy Modifications",
          body: (
            <p>
              We regularly review and update these Community Guidelines to better serve our community. If there are significant changes, we will notify users through official channels such as SMS or WhatsApp. By continuing to use SoloHearts after any updates, you agree to the revised Community Guidelines. We also encourage you to check these Community Guidelines periodically to stay informed.
            </p>
          )
        },
        {
          heading: "25. Indemnity, Liabilities & Statutory Laws",
          body: (
            <>
              <p className="mb-4">
                You agree to indemnify, defend, and hold harmless us, our subsidiaries, affiliates, agents, and their respective officers, directors, employees, successors, and assigns from and against any claims, proceedings, losses, damages, liabilities, costs, demands, or expenses, including but not limited to attorney fees, arising from:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Your access to or use of the Platform and Services</li>
                <li>Any breach of your obligations under these Community Guidelines</li>
                <li>Your violation of third-party rights, including intellectual property rights, privacy rights, or consumer protection rights</li>
                <li>Any violation of law or contractual obligations and any resulting claims, demands, or notices</li>
                <li>Your negligent acts or wilful misconduct</li>
              </ul>
              <p className="mb-4">
                This indemnification obligation survives the termination of these Terms.
              </p>
              <p className="mb-4">
                Apart from the foregoing actions that we may take in light of violation of our guidelines and policies, your acts or omissions on SoloHearts may also attract civil or criminal liability from other individual users/regulators/legal authorities. Please see below an illustrative, non-exhaustive and indicative list of laws read in conjunction with Rule 3(1)(b) of IT Rules, 2021 that may be attracted against you:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>
                  <span className="font-semibold">Infringing on personal data</span> — Digital Personal Data Protection Act, 2023 [Section 33(1)]
                </li>
                <li>
                  <span className="font-semibold">
                    Promoting enmity between different groups on grounds of religion, race, place of birth, residence, language, etc., and doing acts prejudicial to maintenance of harmony; making imputations, assertions prejudicial to national integration; threatening national security; outraging religious feelings
                  </span> — Bharatiya Nyaya Sanhita, 2023 [Sections 196, 197, 299, 353]; Information Technology Act, 2000 [Section 66F]
                </li>
                <li>
                  <span className="font-semibold">
                    Inserting malware to computer code
                  </span> — Information Technology Act, 2000 [Section 66]
                </li>
                <li>
                  <span className="font-semibold">
                    Infringing intellectual property rights such as trademarks and copyright
                  </span> — The Trade Marks Act, 1999 [Section 29]; The Copyright Act, 1957 [Section 51]
                </li>
                <li>
                  <span className="font-semibold">Offences against women</span> — Bharatiya Nyaya Sanhita, 2023 [Sections 77, 79, 294]; Information Technology Act, 2000 [Sections 66E, 66 and 67B]; Indecent Representation of Women (Prohibition) Act, 1986 [Sections 3, 4 and 6]
                </li>
                <li>
                  <span className="font-semibold">Offences harming children</span> — The Information Technology Act, 2000 [Section 67B]; The Protection of Children From Sexual Offences Act, 2012 [Sections 13, 14 and 15]
                </li>
                <li>
                  <span className="font-semibold">
                    Offence of threatening or criminally intimidating another person
                  </span> — Bharatiya Nyaya Sanhita, 2023 [Sections 351, 352]
                </li>
                <li>
                  <span className="font-semibold">Offence of defamation</span> — Bharatiya Nyaya Sanhita, 2023 [Section 319]; Information Technology Act, 2000 [66C and 66D]
                </li>
                <li>
                  <span className="font-semibold">
                    Offence of circulating misinformation or fake news
                  </span> — Bharatiya Nyaya Sanhita, 2023 [Sections 212, 336 and 353]
                </li>
              </ul>
              <p>
                If required, we will cooperate with legal authorities and law enforcement mechanisms. Please note that we are under no obligation to assist you.
              </p>
            </>
          )
        }
      ]}
    />
  );
}


