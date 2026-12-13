'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, HeartHandshake, FileText, ArrowLeft, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export default function TermsAndConditions() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-white border border-gray-100 rounded-3xl my-10 shadow-sm leading-relaxed text-sm text-gray-600">
      {/* Header Section */}
      <div className="text-center space-y-2 border-b border-gray-100 pb-6">
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
          <ShieldCheck className="h-3 w-3" />
          Legal & Compliance Framework
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Terms &amp; Conditions</h1>
        <p className="text-xs text-gray-400">Last Updated: 28 August 2026</p>
      </div>

      {/* Preamble / Intro */}
      <div className="space-y-4">
        <p>
          Welcome to <strong className="text-gray-900 font-semibold">Mahananda Foundation</strong>. Mahananda Foundation is a crowdfunding and social-support platform operated as a programme of <strong className="text-gray-900 font-semibold">Mahananda Social Welfare Foundation</strong>, a non-profit organization established and registered under the laws of the Republic of India.
        </p>
        <p>
          These Terms &amp; Conditions (&ldquo;Terms&rdquo;, &ldquo;Agreement&rdquo;) govern your access to and utilization of the website, mobile services, software applications, APIs, and associated digital products (collectively, the &ldquo;Platform&rdquo; or &ldquo;Services&rdquo;) provided by Mahananda Social Welfare Foundation (&ldquo;Mahananda Foundation&rdquo;, &ldquo;Foundation&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;).
        </p>
        <p>
          By visiting, registering, initiating a fundraising campaign, or contributing donations on Mahananda Foundation, you (&ldquo;User&rdquo;, &ldquo;Donor&rdquo;, &ldquo;Fundraiser&rdquo;, or &ldquo;Beneficiary&rdquo;) acknowledge that you have read, understood, and unconditionally agreed to be legally bound by these Terms, along with our <Link href="/privacy" className="text-teal-600 hover:underline font-semibold">Privacy Policy</Link>, <Link href="/refund-policy" className="text-teal-600 hover:underline font-semibold">Refund Policy</Link>, and <Link href="/cancellation-policy" className="text-teal-600 hover:underline font-semibold">Cancellation Policy</Link>.
        </p>
      </div>

      {/* Section 1 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">1. About Mahananda Foundation &amp; Eligible Causes</h3>
        <p>
          Mahananda Foundation serves as a technology-enabled social welfare crowdfunding platform designed to bridge compassionate donors with individuals, families, charitable trusts, and community initiatives in urgent need of financial aid. The platform enables verified campaigns across an extensive array of lawful social, humanitarian, and community development categories:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li><strong>Food &amp; Nutrition:</strong> Hunger relief, community kitchens, food distribution, and emergency ration drives.</li>
          <li><strong>Health &amp; Medical:</strong> Critical illness treatments, surgeries, organ transplants, cancer therapies, ICU care, and medical equipment.</li>
          <li><strong>Education &amp; Literacy:</strong> School and college fees, scholarship programs, educational supplies, and digital learning support.</li>
          <li><strong>Women Empowerment:</strong> Vocational skill development, self-help groups (SHGs), safety initiatives, and women-led entrepreneurship.</li>
          <li><strong>Farmer &amp; Agritech Support:</strong> Agricultural relief, debt rehabilitation, drip irrigation, seeds, tools, and rural farming distress aid.</li>
          <li><strong>Startups &amp; Micro-Ventures:</strong> Early-stage grassroots innovation, social impact tech, and micro-enterprise development.</li>
          <li><strong>Business Restructuring:</strong> Small business revival, pandemic disruption recovery, and micro-trade working capital assistance.</li>
          <li><strong>Founder &amp; Livelihood Rehabilitation:</strong> Artisans, daily-wage laborers, migrant workers, and self-employed micro-entrepreneurs.</li>
          <li><strong>Matrimonial &amp; Family Emergency:</strong> Support for impoverished families in solemnizing marriages, bereavement aid, and family crises.</li>
          <li><strong>Senior Citizen Care:</strong> Old-age home maintenance, geriatric medical expenses, medicines, and elderly comfort amenities.</li>
          <li><strong>School &amp; College Institutional Aid:</strong> Classroom infrastructure, drinking water facilities, libraries, and lab equipment for rural schools.</li>
          <li><strong>Religious &amp; Cultural Heritage:</strong> Temple restoration, cultural preservation, pilgrimage assistance for the destitute, and heritage trusts.</li>
          <li><strong>Social Welfare &amp; Public Good:</strong> Destitute rehabilitation, disability aids, wheelchair distribution, and community safety.</li>
          <li><strong>NGO &amp; Welfare Organizations:</strong> Institutional capacity building, non-profit operational support, and programmatic welfare drives.</li>
          <li><strong>Animal Care &amp; Wildlife Protection:</strong> Stray animal rescue, animal shelters, veterinary treatment, rabies vaccination, and bird sanctuaries.</li>
          <li><strong>Environmental Protection:</strong> Afforestation drives, urban forestry, water conservation, waste recycling, and solar adoption.</li>
          <li><strong>Child Welfare &amp; Protection:</strong> Orphanage support, nutrition for malnourished children, anti-trafficking, and shelter homes.</li>
          <li><strong>Community Development:</strong> Village roads, community borewells, sanitation facilities, and public lighting.</li>
          <li><strong>Social Events &amp; Cultural Gatherings:</strong> Community festivals, youth leadership forums, and peace-building civic gatherings.</li>
          <li><strong>COVID-19 &amp; Epidemic Recovery:</strong> Post-pandemic economic revival, healthcare readiness, and epidemic contingency funds.</li>
          <li><strong>Election &amp; Civic Awareness Campaigns:</strong> Lawful voter awareness drives and democratic civic participation (strictly adhering to ECI guidelines).</li>
          <li><strong>Other Lawful Causes:</strong> Any legitimate, non-violent, constructive cause consistent with the public interest and Indian law.</li>
        </ul>
      </div>

      {/* Section 2 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">2. Acceptance of Terms</h3>
        <p>
          By creating an account, browsing the website, creating a campaign, or contributing funds, you explicitly confirm and warrant the following five fundamental covenants:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>You have read, fully understood, and irrevocably consented to be governed by these Terms and Conditions in their entirety.</li>
          <li>You possess full legal capacity, mental competence, and age to enter into this legally enforceable contract under the Indian Contract Act, 1872.</li>
          <li>All registration details, banking information, identity documents, and campaign declarations furnished by you are authentic, true, accurate, and up to date.</li>
          <li>You shall not employ the platform for money laundering, hawala transactions, terror financing, tax evasion, fraudulent solicitation, or any illegal enterprise.</li>
          <li>Your continued access to the platform following any modifications or updates to these Terms shall be deemed your unconditional acceptance of the revised Terms.</li>
        </ul>
      </div>

      {/* Section 3 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">3. Eligibility &amp; Account Verification</h3>
        <p>
          The Services are available solely to individuals who are at least 18 years of age and legally capable of forming binding contracts under Indian law. Minors may only benefit through campaigns created and managed by their lawful parents or court-appointed legal guardians.
        </p>
        <p>
          Mahananda Foundation reserves the absolute discretion to mandate identity verification (&ldquo;Know Your Customer&rdquo; or KYC) for all fundraisers and campaign creators prior to publishing campaigns or disbursing collected funds. Failure to provide satisfactory government-issued identification, address proof, or bank verification documents will result in campaign suspension or account termination.
        </p>
      </div>

      {/* Section 4 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">4. Fundraisers&rsquo; Responsibilities &amp; Obligations</h3>
        <p>
          Any user who publishes, manages, or represents a fundraising campaign on Mahananda Foundation agrees to adhere strictly to the following 8 fundamental obligations:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Maintain absolute truthfulness, transparency, and factual correctness in all campaign titles, descriptions, photographs, videos, and financial estimates.</li>
          <li>Furnish valid, un-altered, and authentic supporting documentation regarding the beneficiary&rsquo;s identity, condition, quotation, and expenses upon request.</li>
          <li>Apply all disbursed funds strictly and exclusively toward the stated, verified purpose outlined in the approved campaign narrative.</li>
          <li>Provide periodic, accurate progress updates, photos, and medical/milestone reports to donors and platform moderators on Mahananda Foundation.</li>
          <li>Comply with all applicable local, municipal, state, and central statutory requirements, including taxation laws, Foreign Contribution Regulation Act (FCRA), and NGO governance norms.</li>
          <li>Preserve and maintain all physical and digital invoices, receipts, payment vouchers, and hospital bills for a mandatory minimum period of 3 years following campaign closure.</li>
          <li>Promptly inform Mahananda Foundation in writing within 24 hours of any material change in circumstances, such as full recovery, alternate insurance coverage, project cancellation, or the unfortunate demise of a beneficiary.</li>
          <li>Cooperate fully with Mahananda Foundation compliance teams, anti-fraud investigators, third-party auditors, and law enforcement agencies during any post-disbursement audit or grievance inquiry.</li>
        </ul>
      </div>

      {/* Section 5 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">5. Campaign Approval &amp; Verification Documentation</h3>
        <p>
          Mahananda Foundation conducts thorough due diligence on all campaign submissions. To ensure donor trust and regulatory compliance, Mahananda Foundation may request, verify, and cross-examine any of the following 12 types of official documentation:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li><strong>Government Photo Identity Proof:</strong> Aadhaar Card, Passport, Voter ID, or Driving License of the fundraiser and beneficiary.</li>
          <li><strong>Tax Identification:</strong> Permanent Account Number (PAN) Card of the campaign creator, patient/beneficiary, or managing entity.</li>
          <li><strong>Proof of Address:</strong> Recent utility bill, bank account statement, municipal property tax receipt, or registered rent agreement.</li>
          <li><strong>Beneficiary Banking Records:</strong> Cancelled bank cheque, passbook copy, or certified bank statement confirming IFSC and active account status.</li>
          <li><strong>Medical &amp; Clinical Records:</strong> Doctor prescription, hospital cost estimate certificate, discharge summary, pathology reports, and diagnostic scans.</li>
          <li><strong>Educational Proof:</strong> Institutional bonafide certificate, admission acceptance letter, official fee structure, and student identity card.</li>
          <li><strong>NGO &amp; Society Legal Deeds:</strong> Trust Deed, Society Registration Certificate, or Section 8 Company Memorandum &amp; Articles of Association.</li>
          <li><strong>Tax Exemption Certifications:</strong> Valid 12A registration, 80G approval certificate, Form 10BE filing proofs, and MCA CSR-1 registration.</li>
          <li><strong>Enterprise &amp; Livelihood Records:</strong> Udyam MSME certificate, GST registration certificate, Shop &amp; Establishment license, or trade permits.</li>
          <li><strong>Commercial Quotations:</strong> Itemized pro-forma invoices, vendor quotations, contractor estimates, or machinery purchase agreements.</li>
          <li><strong>Proof of Relationship &amp; Authorization:</strong> Birth certificate, legal guardianship certificate, family ration card, or formal power of attorney.</li>
          <li><strong>Corporate / Institutional Resolutions:</strong> Board resolution or authorized signatory letter on official letterhead sanctioning the campaign.</li>
        </ul>
      </div>

      {/* Section 6 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">6. Donations &amp; Disclaimers of Guarantees</h3>
        <p>
          Mahananda Foundation is a technology and communication intermediary. Contributions made on the platform are voluntary philanthropic donations and do not constitute investments, loans, commercial purchases, securities, or equity.
        </p>
        <p>
          Mahananda Foundation expressly makes no guarantees, representations, or warranties regarding:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Whether any campaign will achieve its financial target, goal, or minimum funding threshold.</li>
          <li>The final net sum disbursed after statutory deductions, banking gateway charges, or applicable processing fees.</li>
          <li>The ultimate outcome, medical cure, academic success, business profitability, or longevity of any beneficiary project.</li>
        </ul>
        <p>
          Donors assume full independent responsibility to exercise discretion, judgment, and due consideration prior to donating.
        </p>
      </div>

      {/* Section 7 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">7. Donation Amounts &amp; Payment Processing</h3>
        <p>
          All donations made on Mahananda Foundation are processed in Indian Rupees (INR) through licensed, RBI-authorized third-party payment aggregators and payment gateways (such as Razorpay, Cashfree, UPI networks, and direct bank nodal integrations).
        </p>
        <p>
          Mahananda Foundation maintains a transparent operational model. While Mahananda Foundation charges 0% platform listing fees, third-party payment gateway transaction fees (Merchant Discount Rate / MDR of approximately 1.5% to 3% plus applicable GST) are charged directly by the gateway partners and deducted from gross collections before fund disbursement to beneficiaries.
        </p>
        <p>
          Mahananda Foundation complies with PCI-DSS data security standards. Mahananda Foundation does not store sensitive payment credentials, debit/credit card numbers, CVVs, or netbanking passwords on its servers.
        </p>
      </div>

      {/* Section 8 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">8. Use of Funds &amp; Prohibited Fundraiser Actions</h3>
        <p>
          Disbursed funds must be utilized with uncompromising integrity. Fundraisers, campaign organizers, and beneficiaries are strictly prohibited from engaging in any of the following 6 actions:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Diverting, siphoning, or reallocating raised funds toward personal luxuries, unlisted private debts, speculative trading, or unstated expenses.</li>
          <li>Transferring or attempting to withdraw funds to unauthorized, unverified third-party or overseas bank accounts.</li>
          <li>Withholding, delaying, or hoarding disbursements from the intended hospital, vendor, or beneficiary without documented platform approval.</li>
          <li>Inflating, fabricating, or artificially misrepresenting bills to retain surplus collected funds.</li>
          <li>Using raised capital for political bribes, illegal contraband, illicit trade, gambling, or hazardous undertakings.</li>
          <li>Refusing or neglecting to submit authentic itemized receipts, discharge summaries, or utilization proofs upon Mahananda Foundation&rsquo;s request.</li>
        </ul>
      </div>

      {/* Section 9 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">9. Refunds &amp; Cancellations</h3>
        <p>
          Because donations on Mahananda Foundation are frequently disbursed immediately or on an emergency schedule directly to hospitals, medical suppliers, and verified beneficiaries, contributions are generally non-refundable once disbursed.
        </p>
        <p>
          Donors who experience accidental double-billing, unauthorized transactions, or clerical amount errors may request a refund within <strong className="text-gray-900 font-semibold">7 business days</strong> of the transaction date, provided the funds have not yet been disbursed to the beneficiary. For comprehensive details on terms, timelines, and 80G tax receipt cancellations, please review our official <Link href="/refund-policy" className="text-teal-600 hover:underline font-semibold">Refund Policy</Link> and <Link href="/cancellation-policy" className="text-teal-600 hover:underline font-semibold">Cancellation Policy</Link>.
        </p>
      </div>

      {/* Section 10 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">10. Prohibited Fundraising Activities</h3>
        <p>
          To safeguard public trust and comply with Indian law, Mahananda Foundation strictly prohibits campaigns, activities, or solicitations associated with any of the following 19 categories:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Deceptive, fraudulent, fabricated, or intentionally misleading fundraising campaigns.</li>
          <li>Hate speech, incitement to violence, religious disharmony, communal agitation, or extremist propaganda.</li>
          <li>Legal defense funds, bail, or legal penalties for individuals charged with violent crimes, terror acts, or treason.</li>
          <li>Ponzi schemes, multi-level marketing (MLM), pyramid structures, get-rich-quick schemes, or speculative crypto assets.</li>
          <li>Gambling, sports betting, lottery operations, casino ventures, or speculative card games.</li>
          <li>Procurement, manufacture, or distribution of firearms, ammunition, military weaponry, or explosive devices.</li>
          <li>Illicit narcotics, scheduled drugs without valid prescription, psychotropic substances, or banned tobacco items.</li>
          <li>Pornography, sexually explicit materials, escort services, or commercial sexual exploitation.</li>
          <li>Human trafficking, illegal adoption, commercial organ trade, or forced/bonded labor.</li>
          <li>Copyright infringement, pirated software, counterfeit goods, or unauthorized intellectual property sales.</li>
          <li>Hacking utilities, malicious software, unauthorized cyber surveillance tools, or digital extortion schemes.</li>
          <li>Personal vanity, speculative stock market day-trading, private luxury vacations, or undisclosed personal enrichment.</li>
          <li>Animal cruelty, organized animal fighting, endangered wildlife trade, or prohibited wildlife derivatives.</li>
          <li>Seditious actions, secessionist campaigns, or activities undermining the territorial integrity and sovereignty of India.</li>
          <li>Fabricated, doctored, or forged hospital bills, university fee slips, or vendor invoices.</li>
          <li>Unlawful foreign capital transfers violating the Foreign Exchange Management Act (FEMA) or FCRA norms.</li>
          <li>Blackmail, cyber-extortion, doxxing, harassment, or defamatory smear campaigns against any citizen or entity.</li>
          <li>Duplicate campaigns soliciting multi-platform double recovery for identical non-disclosed expenses.</li>
          <li>Any enterprise, transaction, or cause that violates central, state, or international laws and public morality.</li>
        </ul>
      </div>

      {/* Section 11 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">11. Medical &amp; Health Campaigns Disclaimer</h3>
        <p>
          Mahananda Foundation is not a healthcare provider, hospital, pharmacy, or diagnostic laboratory. All medical campaign narratives, treatment prognoses, and cost projections are provided directly by fundraisers and validated against independent hospital documentation.
        </p>
        <p>
          Where feasible, Mahananda Foundation reserves the right to disburse funds directly to the billing department of the treating hospital, diagnostic facility, or medical vendor rather than personal accounts. In the tragic event of a patient&rsquo;s demise, treatment cessation, or significant reduction in hospital bills, unutilized funds will be reallocated to other verified emergency medical campaigns or refunded at the Foundation&rsquo;s discretion with full public transparency.
        </p>
      </div>

      {/* Section 12 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">12. Education, Women Empowerment, Farmer &amp; Livelihood Campaigns</h3>
        <p>
          Campaigns hosted under education, women empowerment, farmer distress, or livelihood rehabilitation require authentic documentary substantiation, including enrollment certificates, institutional bank coordinates, land revenue records (7/12 extract / Patta), self-help group registrations, or artisan trade credentials.
        </p>
        <p>
          Mahananda Foundation may disburse educational aid in phased tranches directly to schools, colleges, or vocational centers, and may require proof of equipment purchase (such as agricultural machinery, sewing units, or inventory invoices) before subsequent tranches are released.
        </p>
      </div>

      {/* Section 13 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">13. Religious, Political &amp; Election-Related Campaigns</h3>
        <p>
          Campaigns involving religious institutions, cultural trusts, or civic/political awareness must strictly adhere to the Representation of the People Act, 1951, guidelines issued by the Election Commission of India (ECI), and respective State Public Trust / Charity Commissioner directives.
        </p>
        <p>
          Such campaigns must demonstrate strict non-discrimination, maintain verified domestic bank accounts, completely eschew hate speech or communal discord, and strictly disallow foreign funding.
        </p>
      </div>

      {/* Section 14 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">14. Non-Governmental Organizations (NGOs) &amp; Welfare Entities</h3>
        <p>
          Non-profit entities hosting campaigns on Mahananda Foundation must maintain active legal registrations (Trust Deed, Society Registration, or Section 8 Incorporation) and provide valid documentation of their 12A, 80G, and MCA CSR-1 certifications where applicable.
        </p>
        <p>
          Participating NGOs agree to provide certified utilization certificates (UC), audited financial balance sheets, and project completion reports upon request by Mahananda Foundation or statutory auditors.
        </p>
      </div>

      {/* Section 15 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">15. Foreign Contributions &amp; FCRA Regulations</h3>
        <p>
          Mahananda Foundation operates under the statutory framework of the Republic of India. In strict compliance with the Foreign Contribution (Regulation) Act, 2010 (FCRA) and the Foreign Exchange Management Act, 1999 (FEMA), the platform does not process foreign currency contributions for individual personal campaigns or non-FCRA registered entities.
        </p>
        <p>
          International donors and foreign passport holders may only contribute to specifically designated campaigns managed by organizations holding a valid, active FCRA registration with the Ministry of Home Affairs (MHA), Government of India, through designated SBI New Delhi Main Branch FCRA accounts.
        </p>
      </div>

      {/* Section 16 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">16. Tax Exemptions &amp; 80G Donation Receipts</h3>
        <p>
          Donations made to eligible programmes of Mahananda Social Welfare Foundation or participating registered NGOs may qualify for income tax deductions under Section 80G of the Income Tax Act, 1961, subject to prevailing government regulations.
        </p>
        <p>
          To obtain a valid Form 10BE tax exemption certificate, donors must furnish their valid Permanent Account Number (PAN) and complete mailing address during the donation checkout. Tax exemptions are not available for personal medical campaigns, livelihood micro-grants, or individual beneficiary fundraisers.
        </p>
      </div>

      {/* Section 17 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">17. User Content &amp; Intellectual Property License</h3>
        <p>
          Users retain legal ownership of any text, photographs, video clips, reports, or testimonials (&ldquo;User Content&rdquo;) uploaded to Mahananda Foundation. However, by submitting User Content, you grant Mahananda Social Welfare Foundation a worldwide, perpetual, royalty-free, irrevocable, non-exclusive, sublicensable license to use, display, reproduce, adapt, publish, translate, and distribute such content across digital, print, and social media channels for platform promotion, transparency reporting, and social impact storytelling.
        </p>
        <p>
          You warrant that you possess all necessary copyrights, model releases, and privacy permissions for any individual or minor depicted in your uploaded content.
        </p>
      </div>

      {/* Section 18 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">18. Privacy &amp; Data Protection</h3>
        <p>
          Your privacy is paramount. Mahananda Foundation collects, stores, and processes user information in accordance with the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection (DPDP) Act, 2023.
        </p>
        <p>
          We never sell, rent, or trade your personal data. For detailed information regarding data handling, cookies, analytics, and donor anonymity settings, please inspect our <Link href="/privacy" className="text-teal-600 hover:underline font-semibold">Privacy Policy</Link>.
        </p>
      </div>

      {/* Section 19 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">19. Intellectual Property Rights</h3>
        <p>
          All trademarks, brand names, platform logos, domain names, UI designs, graphics, source code, database architectures, and editorial content on Mahananda Foundation are the exclusive proprietary property of Mahananda Social Welfare Foundation.
        </p>
        <p>
          No user may copy, reproduce, scrape, decompile, reverse-engineer, frame, distribute, or create derivative works from the platform without explicit prior written authorization from our board of trustees.
        </p>
      </div>

      {/* Section 20 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">20. Third-Party Services &amp; Infrastructure</h3>
        <p>
          Mahananda Foundation integrates and collaborates with essential third-party service providers to deliver smooth digital fundraising experiences. These include the following 7 categories of external infrastructure partners:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li><strong>Payment Gateways &amp; Banking Aggregators:</strong> Razorpay, Cashfree, UPI networks, IMPS/NEFT clearinghouses, and bank nodal accounts.</li>
          <li><strong>Cloud Hosting &amp; Server Infrastructure:</strong> Amazon Web Services (AWS), Vercel, Supabase, Cloudflare, and distributed content delivery networks (CDNs).</li>
          <li><strong>SMS, WhatsApp &amp; Mobile Messaging Gateways:</strong> Fast2SMS, Gupshup, Twilio, and automated OTP delivery services.</li>
          <li><strong>Email Delivery &amp; Notification Platforms:</strong> Resend, SendGrid, Amazon SES, and automated receipt dispatch engines.</li>
          <li><strong>KYC &amp; Identity Verification APIs:</strong> DigiLocker, Aadhaar verification bridge partners, and PAN validation databases.</li>
          <li><strong>Direct Hospital &amp; Vendor Settlement Channels:</strong> Verified institutional bank accounts, vendor nodal clearance, and pharmaceutical escrow channels.</li>
          <li><strong>Security, Monitoring &amp; Anti-Fraud Services:</strong> Google reCAPTCHA, Cloudflare Turnstile, Sentry crash analytics, and automated bot mitigation systems.</li>
        </ul>
      </div>

      {/* Section 21 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">21. No Guarantee of Fundraising Success</h3>
        <p>
          Publishing a campaign on Mahananda Foundation does not guarantee that donations will be received or that the requested target amount will be reached. Campaign outreach, social sharing, community mobilization, and donor engagement remain the joint initiative of the campaign organizer and the wider public.
        </p>
        <p>
          Mahananda Foundation acts as a neutral facilitation intermediary and does not underwrite, sponsor, or guarantee financial contributions.
        </p>
      </div>

      {/* Section 22 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">22. Platform Availability &amp; Downtime</h3>
        <p>
          While Mahananda Foundation strives for 99.9% uptime, access to the platform may occasionally be suspended, restricted, or delayed due to any of the following 7 factors:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Scheduled server maintenance, database upgrades, and routine system enhancements.</li>
          <li>Emergency cybersecurity patches, urgent bug resolutions, and system diagnostics.</li>
          <li>Telecommunications carrier failures, underwater cable disruptions, or regional Internet Service Provider (ISP) routing outages.</li>
          <li>Distributed Denial of Service (DDoS) cyberattacks, malicious traffic spikes, or unexpected server load.</li>
          <li>Payment gateway maintenance windows, banking clearing downtime, or National Payments Corporation of India (NPCI) UPI server lags.</li>
          <li>Acts of God, natural catastrophes, earthquakes, fires, floods, pandemics, or civil disturbances.</li>
          <li>Government-mandated digital shutdowns, statutory emergency orders, or regulatory internet service suspensions.</li>
        </ul>
      </div>

      {/* Section 23 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">23. Account Suspension &amp; Campaign Termination</h3>
        <p>
          Mahananda Foundation reserves the absolute right to suspend, freeze, or permanently terminate any user account or campaign without prior notice for any of the following 7 reasons:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Submission of forged, fabricated, misleading, stolen, or expired identification or medical documentation.</li>
          <li>Suspected financial fraud, money laundering, cyber extortion, or abusive payment dispute chargebacks.</li>
          <li>Material breach of these Terms &amp; Conditions, Privacy Policy, or any applicable Indian statutory code.</li>
          <li>Unauthorized diversion, siphoning, or failure to account for disbursed campaign donations.</li>
          <li>Hostile, abusive, threatening, or defamatory behavior toward donors, beneficiaries, or Mahananda Foundation support representatives.</li>
          <li>Direct written orders from court registries, cybercrime police units, or statutory regulatory bodies.</li>
          <li>Prolonged campaign inactivity, failure to respond to compliance verification requests within 7 business days, or project abandonment.</li>
        </ul>
      </div>

      {/* Section 24 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">24. Fraud Prevention &amp; Legal Enforcement</h3>
        <p>
          Mahananda Foundation maintains a zero-tolerance policy toward fraud, deception, and misappropriation. We deploy machine-learning screening algorithms, randomized manual document audits, doctor tele-verification, and hospital direct-billing workflows to prevent malpractice.
        </p>
        <p>
          In the event of suspected fraud, Mahananda Foundation will freeze all associated funds immediately, initiate recovery proceedings, cancel pending payouts, and lodge formal criminal complaints under the Bharatiya Nyaya Sanhita, 2023 (formerly Indian Penal Code) and the Information Technology Act, 2000 with competent cybercrime and police authorities.
        </p>
      </div>

      {/* Section 25 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">25. Limitation of Liability</h3>
        <p>
          To the maximum extent permitted under applicable law, Mahananda Social Welfare Foundation, its trustees, officers, employees, volunteers, and technological partners shall not be held liable for any of the following 8 categories of losses:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Loss of expected donations, unrealized target goals, or lost commercial and philanthropic opportunities.</li>
          <li>Indirect, incidental, punitive, special, or consequential damages of any kind.</li>
          <li>Loss of data, corrupted files, transmission errors, or unauthorized digital server interception.</li>
          <li>Losses arising from third-party fraudulent campaigns, account impersonation, or phishing attacks.</li>
          <li>Medical treatment failure, surgical complications, diagnostic delays, or the unfortunate mortality of any beneficiary.</li>
          <li>Delays, deductions, chargebacks, or failures originating from third-party banking gateways or UPI systems.</li>
          <li>Loss of social reputation, public embarrassment, emotional distress, or commercial goodwill.</li>
          <li>Statutory freezes, regulatory embargoes, or force majeure events beyond our direct control.</li>
        </ul>
      </div>

      {/* Section 26 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">26. No Professional Advice Disclaimer</h3>
        <p>
          Mahananda Foundation operates exclusively as an online fundraising facilitation platform. No communication, feature, or content published on the platform shall be construed as:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Professional Medical, Clinical, or Diagnostic Healthcare Advice.</li>
          <li>Formal Legal Counsel, Statutory Litigation, or Regulatory Advisory.</li>
          <li>Chartered Accountancy, Tax Structuring, or Personal Tax Planning Advisory.</li>
          <li>Professional Financial, Investment, Wealth Management, or Securities Advice.</li>
          <li>Architectural, Structural Engineering, or Construction Safety Advisory.</li>
          <li>Political Campaigning, Electoral Strategy, or Lobbying Advisory.</li>
          <li>Professional Psychiatric, Psychological, or Clinical Suicide Crisis Counseling.</li>
        </ul>
      </div>

      {/* Section 27 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">27. Indemnification</h3>
        <p>
          You agree to defend, indemnify, and hold harmless Mahananda Social Welfare Foundation, its trustees, directors, employees, volunteers, and agents from and against all legal claims, liabilities, damages, losses, costs, penalties, and expenses (including reasonable legal fees) arising from the following 7 claims:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Your breach or non-compliance with any provision of these Terms &amp; Conditions or statutory guidelines.</li>
          <li>Any false, misleading, fabricated, or defamatory information or campaign data provided by you.</li>
          <li>Any infringement or violation of third-party copyrights, trademarks, privacy rights, or intellectual property.</li>
          <li>Any misappropriation, misuse, or unaccounted diversion of raised campaign funds.</li>
          <li>Any civil or legal dispute arising between you, your beneficiaries, donors, hospitals, or vendors.</li>
          <li>Any tax liability, penalty, or government assessment triggered by your failure to report income or donations.</li>
          <li>Any unauthorized account access or data breach resulting from your failure to safeguard login credentials.</li>
        </ul>
      </div>

      {/* Section 28 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">28. Modifications &amp; Amendments to Terms</h3>
        <p>
          Mahananda Foundation reserves the right to revise, modify, or update these Terms &amp; Conditions at any time to reflect operational, legal, technological, or regulatory developments. The &ldquo;Last Updated&rdquo; timestamp at the top of this page will indicate the date of the latest revisions.
        </p>
        <p>
          Your continued use of the platform after the publication of amended terms constitutes your definitive and legally binding acceptance of such modifications.
        </p>
      </div>

      {/* Section 29 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">29. Governing Law &amp; Dispute Resolution</h3>
        <p>
          These Terms &amp; Conditions, and any claim, controversy, or dispute arising out of or related to your use of Mahananda Foundation, shall be governed by and construed strictly in accordance with the laws of the Republic of India, without regard to its conflict of law principles.
        </p>
        <p>
          In the event of any dispute, the parties shall first attempt to resolve the issue amicably through good-faith mutual negotiations. If unresolved within 30 business days, the dispute shall be submitted to the exclusive jurisdiction of the competent courts situated in <strong className="text-gray-900 font-semibold">Pune, Maharashtra, India</strong>.
        </p>
      </div>

      {/* Section 30 */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">30. Official Contact &amp; Grievance Redressal</h3>
        <p>
          For general questions, campaign inquiries, compliance audits, or formal notices regarding these Terms, please reach out to our official compliance desk:
        </p>
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 text-xs space-y-1">
          <p><strong className="text-gray-900">Operating Organization:</strong> Mahananda Social Welfare Foundation (Programme: Mahananda Foundation)</p>
          <p><strong className="text-gray-900">Registered Office:</strong> Premium Business Hub, Pune, Maharashtra - 411001</p>
          <p><strong className="text-gray-900">Official Support Email:</strong> <a href="mailto:support@mahanandafoundation.org" className="text-teal-600 hover:underline">support@mahanandafoundation.org</a></p>
          <p><strong className="text-gray-900">Helpline Phone:</strong> <a href="tel:+919823716001" className="text-teal-600 hover:underline">+91 98237 16001</a></p>
          <p><strong className="text-gray-900">Grievance Desk:</strong> <Link href="/grievance-policy" className="text-teal-600 hover:underline">Grievance Redressal Policy</Link></p>
          <p><strong className="text-gray-900">Working Hours:</strong> Monday to Saturday, 9:30 AM to 6:30 PM IST</p>
        </div>
      </div>

      {/* Highlight / Our Belief Quotes Block */}
      <div className="bg-teal-50/50 border border-teal-100 rounded-2xl p-5 text-center text-sm font-bold text-teal-700 space-y-1.5">
        <p>&ldquo;Our Belief: We cannot change anybody&rsquo;s luck, but we can try to help change their bad time and help bring one good smile.&rdquo;</p>
        <p className="text-xs font-semibold text-teal-600">&ldquo;Helping one person is the first right of humanity.&rdquo;</p>
      </div>

      <hr className="border-gray-100" />

      {/* Footer Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
        <span>&copy; {new Date().getFullYear()} Mahananda Social Welfare Foundation. All rights reserved.</span>
        <Link href="/" className="font-bold text-teal-600 hover:underline flex items-center gap-1.5 transition-colors">
          <HeartHandshake className="h-4 w-4" />
          Back to Mahananda Foundation
        </Link>
      </div>
    </div>
  );
}
