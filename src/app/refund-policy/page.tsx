'use client';

import React from 'react';
import { ShieldCheck, HeartHandshake, AlertTriangle, Mail, Phone, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';

export default function RefundPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-white border border-gray-100 rounded-3xl my-10 shadow-sm leading-relaxed text-sm text-gray-600">
      {/* Header Badge & Title */}
      <div className="text-center space-y-2 border-b border-gray-100 pb-6">
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
          <ShieldCheck className="h-3 w-3" />
          Donor Protection & Policy Compliance
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Refund &amp; Cancellation Policy</h1>
        <p className="text-xs text-gray-400">
          Mahananda Foundation — A programme of Mahananda Social Welfare Foundation
        </p>
        <p className="text-[11px] text-gray-400">Last Updated: 28 August 2026</p>
      </div>

      {/* Introduction */}
      <div className="space-y-3">
        <p>
          Mahananda Foundation is a dedicated crowdfunding and social-support platform operated as a programme of <strong>Mahananda Social Welfare Foundation</strong>, a non-profit organization registered in India. This Refund &amp; Cancellation Policy outlines the strict legal and operational standards governing contributions, payments, cancellations, and refund evaluations across our platform.
        </p>
        <p>
          By accessing Mahananda Foundation, initiating a contribution, or utilizing any of our services, donors, beneficiaries, fundraisers, and visitors expressly acknowledge and agree to be bound by the terms detailed herein.
        </p>
      </div>

      {/* 1. Nature of Mahananda Foundation */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">1. Nature of Mahananda Foundation</h3>
        <p>
          Mahananda Foundation operates as an online crowdfunding, donation aggregation, and social-enablement platform connecting verified social causes, individuals in distress, non-profit initiatives, and emergency campaigns with compassionate donors and institutional contributors.
        </p>
        <p>
          Eligible causes and campaign categories facilitated on Mahananda Foundation include, but are not limited to:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li><strong>Food &amp; Nutrition:</strong> Hunger relief, community kitchens, food grain distribution, and emergency ration drives.</li>
          <li><strong>Health &amp; Medical Emergencies:</strong> Surgeries, critical care, organ transplants, cancer therapies, and medical equipment.</li>
          <li><strong>Education:</strong> Academic tuition, scholarship programs, books, digital learning tools, and school kits.</li>
          <li><strong>Women Empowerment:</strong> Vocational skills training, self-help groups, micro-livelihoods, and safe shelter assistance.</li>
          <li><strong>Farmers Support:</strong> Agricultural relief, seeds, irrigation toolkits, and crisis assistance for farming families.</li>
          <li><strong>Startups &amp; Micro-enterprises:</strong> Grassroots entrepreneurship, artisan support, and seed equipment grants.</li>
          <li><strong>Business Restructuring:</strong> Livelihood rehabilitation, micro-vendor revival, and economic recovery support.</li>
          <li><strong>Family Support:</strong> Emergency financial relief for families facing sudden loss of breadwinner or severe adversity.</li>
          <li><strong>Senior Citizens:</strong> Geriatric care, old-age home support, elder healthcare, and assistive living aids.</li>
          <li><strong>School &amp; College Infrastructure:</strong> Classroom construction, sanitation blocks, labs, and educational facilities.</li>
          <li><strong>Social Welfare:</strong> Poverty alleviation, orphan care, destitute rehabilitation, and social security initiatives.</li>
          <li><strong>Religious &amp; Community Welfare:</strong> Faith-based community service, heritage preservation, and public welfare utilities.</li>
          <li><strong>Animal Care:</strong> Veterinary treatment, stray feeding, animal shelters, and rescue operations.</li>
          <li><strong>Environmental Conservation:</strong> Afforestation, clean energy, waste management, and climate sustainability.</li>
          <li><strong>Child Welfare &amp; Protection:</strong> Child nutrition, protection from abuse, foster care, and special needs care.</li>
          <li><strong>Community Development:</strong> Rural electrification, potable drinking water, sanitation, and village road repair.</li>
          <li><strong>COVID Recovery &amp; Disaster Relief:</strong> Post-pandemic recovery, flood relief, earthquake rehabilitation, and crisis response.</li>
          <li><strong>Other Lawful Causes:</strong> Any other genuine, legal, and public-interest charitable cause recognized under Indian law.</li>
        </ul>
      </div>

      {/* 2. Donations Are Generally Non-Refundable */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">2. Donations Are Generally Non-Refundable</h3>
        <p>
          All contributions made through Mahananda Foundation are voluntary philanthropic donations intended for immediate charitable aid, crisis relief, and social assistance. Because funds are rapidly committed to hospital accounts, vendors, or verified beneficiaries to save lives and alleviate distress, <strong>donations are generally non-refundable</strong> once successfully processed.
        </p>
        <p>
          Donors are strongly advised to thoroughly review campaign narratives, target amounts, beneficiary profiles, and contribution figures before completing any transaction.
        </p>
      </div>

      {/* 3. When a Refund May Be Considered */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">3. When a Refund May Be Considered</h3>
        <p>
          Notwithstanding the general non-refundable policy, Mahananda Foundation may, in its sole discretion and following rigorous internal audit, review and consider a refund request under the following specific circumstances:
        </p>
        <div className="space-y-2 pl-2 text-xs">
          <p>
            <strong>A. Duplicate Payment:</strong> Where a technical error, network glitch, or accidental multiple submission resulted in two or more identical charges for the same intended single contribution.
          </p>
          <p>
            <strong>B. Unauthorized Transaction:</strong> Where a payment was executed fraudulently using a compromised card, bank account, or digital wallet without the legitimate account holder&apos;s authorization or consent (subject to banking and cybercrime verification).
          </p>
          <p>
            <strong>C. Technical Error:</strong> Where a platform bug, gateway timeout, or data synchronization failure resulted in an erroneous overcharge or unintended transaction execution.
          </p>
          <p>
            <strong>D. Fraudulent Campaign:</strong> Where a campaign is formally determined by Mahananda Foundation&apos;s compliance team or competent authorities to have involved misrepresentation, forgery, or fraud, and the collected funds have not yet been disbursed to the beneficiary.
          </p>
          <p>
            <strong>E. Other Legally Required Circumstances:</strong> Where a refund is explicitly mandated by applicable statutory laws, binding regulatory orders from the Reserve Bank of India (RBI), or a final order from a court of competent jurisdiction.
          </p>
        </div>
      </div>

      {/* 4. Change of Mind */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">4. Change of Mind</h3>
        <p>
          Donors cannot cancel a completed donation or request a refund simply because they changed their mind, experienced second thoughts, altered their personal budget, or changed their subjective opinion regarding the campaign, beneficiary, or cause. Crowdfunding relies on firm, dependable commitments to execute time-critical humanitarian operations.
        </p>
      </div>

      {/* 5. Campaign Cancellation by Fundraiser */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">5. Campaign Cancellation by Fundraiser</h3>
        <p>
          A campaign creator or beneficiary may request the premature closure or cancellation of their campaign under exceptional conditions (such as the beneficiary securing alternative institutional funding or an unexpected alteration in medical needs).
        </p>
        <p>
          If a campaign is cancelled by the fundraiser before funds are disbursed, Mahananda Foundation reserves the right to either refund the contributions to the respective donors (subject to applicable gateway handling deductions) or, with donor consent, reallocate the funds to an equivalent urgent welfare campaign or our General Relief Fund.
        </p>
      </div>

      {/* 6. Campaign Suspension or Removal by Mahananda Foundation */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">6. Campaign Suspension or Removal by Mahananda Foundation</h3>
        <p>
          Mahananda Foundation maintains a zero-tolerance policy towards fraudulent documentation, unethical practices, and policy breaches. We reserve the absolute right to suspend, terminate, or remove any campaign at any time without prior notice if there is reasonable suspicion of identity theft, forged medical paperwork, legal disputes, or regulatory violations.
        </p>
        <p>
          In such events, any undisbursed funds held in escrow or gateway settlement accounts will be frozen pending formal investigation and, where legally permissible and appropriate, refunded to donors or dealt with in accordance with lawful directives.
        </p>
      </div>

      {/* 7. Failed or Unsuccessful Payments */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">7. Failed or Unsuccessful Payments</h3>
        <p>
          If an amount is debited from your bank account or payment card but the transaction registers as &ldquo;Failed&rdquo; or &ldquo;Pending&rdquo; on the Mahananda Foundation platform, the transaction has not reached our operational account.
        </p>
        <p>
          In most instances, such debits are automatically reversed by your issuing bank or payment gateway within <strong>3 to 7 working days</strong> through standard inter-bank clearing cycles. If the reversal does not occur within this window, please reach out to your banking branch with the banking reference number (RRN/UTR) or contact our support desk for reconciliation support.
        </p>
      </div>

      {/* 8. Payment Gateway and Bank Charges */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">8. Payment Gateway and Bank Charges</h3>
        <p>
          All electronic donations on Mahananda Foundation are routed through secure, RBI-authorized third-party payment aggregators (such as Cashfree, UPI switches, and banking networks).
        </p>
        <p>
          When a refund is approved under discretionary circumstances (other than direct platform technical error), any non-recoverable payment gateway charges, merchant processing fees, or banking surcharges (typically 1.5% to 3%) may be deducted from the total refunded amount as permitted under applicable industry guidelines.
        </p>
      </div>

      {/* 9. Refund Processing Time */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">9. Refund Processing Time</h3>
        <p>
          Upon receiving a complete refund request with all mandatory supporting documents, Mahananda Foundation&apos;s compliance and finance team will conduct a thorough audit.
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li><strong>Review &amp; Approval Window:</strong> 3 to 5 business days from the receipt of written communication.</li>
          <li><strong>Gateway Disbursement Timeline:</strong> 5 to 7 additional business days for the funds to reflect back in the original source payment instrument (bank account, credit/debit card, or UPI VPA), subject to standard banking clearing schedules.</li>
        </ul>
      </div>

      {/* 10. How to Request a Refund */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">10. How to Request a Refund</h3>
        <p>
          Eligible refund requests must be submitted in writing by the donor within <strong>7 calendar days</strong> of the transaction date. Requests must be sent from the registered email ID to <strong>support@mahanandafoundation.org</strong> containing the following mandatory details:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Full Name of the Donor</li>
          <li>Registered Email Address and Mobile Number</li>
          <li>Exact Donation Amount (in INR)</li>
          <li>Date and Time of Transaction</li>
          <li>Campaign Title / Beneficiary Name / Campaign URL</li>
          <li>Transaction ID / Order ID / Payment Gateway Reference Number</li>
          <li>Detailed explanation of the reason for requesting a refund</li>
          <li>Supporting documentation (e.g., bank statement excerpt showing duplicate debit, error screenshot)</li>
        </ul>

        {/* Security Warning Box */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-800 space-y-1 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-amber-900">CRITICAL SECURITY WARNING:</p>
            <p>
              Mahananda Foundation and its representatives will <strong>NEVER</strong> ask you for your internet banking passwords, UPI PINs, ATM PINs, CVV numbers, or OTP codes. Never disclose these sensitive credentials to anyone, whether via email, phone, SMS, or social messaging apps.
            </p>
          </div>
        </div>
      </div>

      {/* 11. Fraud and Unauthorized Transactions */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">11. Fraud and Unauthorized Transactions</h3>
        <p>
          Mahananda Foundation employs advanced security controls to safeguard transaction integrity. If you notice any unauthorized charge originating from Mahananda Foundation on your payment instrument:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Immediately notify your card issuer or bank to freeze the instrument and dispute the unauthorized charge.</li>
          <li>Report the incident to the official National Cyber Crime Portal at <strong>cybercrime.gov.in</strong> or your nearest cyber police station.</li>
          <li>Email our compliance desk at <strong>support@mahanandafoundation.org</strong> with the formal cyber complaint acknowledgement so that we can immediately freeze relevant transaction proceeds and assist investigating authorities.</li>
        </ul>
      </div>

      {/* 12. Refunds for Incorrect Donation Amount */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">12. Refunds for Incorrect Donation Amount</h3>
        <p>
          If a donor makes a genuine typographical error while entering the donation amount (e.g., entering ₹50,000 instead of ₹5,000), the donor must notify Mahananda Foundation immediately within <strong>24 to 48 hours</strong> of the transaction.
        </p>
        <p>
          If the funds have not yet been disbursed to the beneficiary or hospital vendor, Mahananda Foundation will review the request and, upon verification, process a partial refund for the excess amount or adjust the transaction accordingly.
        </p>
      </div>

      {/* 13. Fund Utilization and Refunds */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">13. Fund Utilization and Refunds</h3>
        <p>
          Mahananda Foundation operates on an emergency-first, rapid-disbursement model. In urgent medical campaigns, cancer interventions, and critical disaster responses, contributions are disbursed directly to hospital corporate accounts, pharmaceutical vendors, or diagnostic facilities within hours of receipt.
        </p>
        <p>
          Once funds have been formally transferred, committed, or utilized for medical procedures, medications, or life-saving supplies, <strong>no refund can be granted under any circumstance</strong>, as the physical financial asset has already been consumed for the direct social purpose.
        </p>
      </div>

      {/* 14. Unsuccessful Fundraising Campaigns */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">14. Unsuccessful Fundraising Campaigns</h3>
        <p>
          Crowdfunding campaigns on Mahananda Foundation operate under a flexible social assistance structure. Even if a campaign does not achieve 100% of its target goal, all verified funds collected are disbursed to assist the beneficiary towards partial medical bills, treatment sessions, rehabilitation, or educational fees.
        </p>
        <p>
          The failure of a campaign to reach its total goal does not entitle donors to a refund, because partial contributions still provide vital, tangible relief to the beneficiary in need.
        </p>
      </div>

      {/* 15. Refunds and Tax Benefits */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">15. Refunds and Tax Benefits</h3>
        <p>
          Eligible donations made to Mahananda Social Welfare Foundation may qualify for tax deductions under Section 80G of the Income Tax Act, 1961 (where applicable).
        </p>
        <p>
          In the event that any donation is refunded or reversed for any reason:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Any 80G Tax Exemption Certificate, donation receipt, or Form 10BE acknowledgement issued for the refunded transaction shall stand immediately <strong>CANCELLED, NULL, AND VOID</strong>.</li>
          <li>It is strictly unlawful to claim tax deductions or present cancelled certificates before the Income Tax Department.</li>
          <li>Mahananda Foundation will update its statutory audit filings, donor registers, and regulatory logs to reflect the cancellation.</li>
        </ul>
      </div>

      {/* 16. Cancellation of User Account */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">16. Cancellation of User Account</h3>
        <p>
          Registered donors, fundraisers, and volunteers may request the deactivation or cancellation of their Mahananda Foundation user account at any time by contacting our support team.
        </p>
        <p>
          Cancellation of a user account does not retroactively cancel past voluntary donations, nor does it result in the deletion of historical financial audit logs that Mahananda Foundation is statutorily required to preserve under Indian accounting, NGO compliance, and taxation laws.
        </p>
      </div>

      {/* 17. Changes to a Campaign */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">17. Changes to a Campaign</h3>
        <p>
          Fundraisers and medical teams may periodically post updates, revise cost estimates based on clinical progress, adjust target timelines, or modify treatment strategies. Non-material changes, medical protocol modifications, or target duration extensions made in good faith do not qualify a donor for a refund, provided the core beneficiary and cause remain authentic.
        </p>
      </div>

      {/* 18. Exceptional Circumstances */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">18. Exceptional Circumstances</h3>
        <p>
          The Board of Trustees and the Executive Governance Committee of Mahananda Social Welfare Foundation reserve the discretionary authority to evaluate rare, exceptional, or compassionate scenarios on a case-by-case basis. Any one-off accommodation granted under exceptional circumstances shall not constitute a waiver of this policy or establish a binding precedent for future cases.
        </p>
      </div>

      {/* 19. No Guaranteed Refund */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">19. No Guaranteed Refund</h3>
        <p>
          Except as explicitly provided under Section 3 or required by mandatory Indian legislation, Mahananda Foundation does not guarantee, warrant, or represent that any refund request will be approved. All refund determinations made by Mahananda Foundation following due inquiry are final and legally binding.
        </p>
      </div>

      {/* 20. Contact for Refund and Cancellation */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">20. Contact for Refund and Cancellation</h3>
        <p>
          For any questions, refund reviews, payment reconciliations, or cancellation notices, please contact our dedicated donor support and compliance desk:
        </p>
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 text-xs space-y-2 text-gray-700">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-teal-600 flex-shrink-0" />
            <span><strong>Email:</strong> <a href="mailto:support@mahanandafoundation.org" className="text-teal-600 hover:underline">support@mahanandafoundation.org</a></span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-teal-600 flex-shrink-0" />
            <span><strong>Phone:</strong> <a href="tel:+918625893909" className="text-teal-600 hover:underline">+91 86258 93909</a></span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-teal-600 flex-shrink-0 mt-0.5" />
            <span><strong>Registered Office:</strong> Mahananda Social Welfare Foundation, Premium Business Hub, Pune, Maharashtra - 411001</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-teal-600 flex-shrink-0" />
            <span><strong>Support Hours:</strong> Monday to Saturday, 9:30 AM to 6:30 PM IST</span>
          </div>
        </div>
      </div>

      {/* 21. Changes to This Policy */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">21. Changes to This Policy</h3>
        <p>
          Mahananda Foundation reserves the right to revise, update, or modify this Refund &amp; Cancellation Policy at any time without prior individual notice to reflect changes in regulatory directives, payment infrastructure, or operational protocols. Any updates become effective immediately upon posting on this URL with the updated revision date. Donors are encouraged to review this policy periodically.
        </p>
      </div>

      {/* 22. Governing Law */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">22. Governing Law &amp; Jurisdiction</h3>
        <p>
          This policy, along with all transactions, disputes, refund claims, and legal interpretations arising out of or in connection with Mahananda Foundation, shall be governed by, construed, and enforced strictly in accordance with the laws of the Republic of India.
        </p>
        <p>
          The competent courts and tribunals located in <strong>Pune, Maharashtra, India</strong> shall have exclusive jurisdiction over all claims, suits, or proceedings arising under or related to this policy.
        </p>
      </div>

      {/* Commitment Section / Quote Highlight Block */}
      <div className="bg-teal-50/50 border border-teal-100 rounded-2xl p-6 text-center space-y-3">
        <p className="text-sm font-bold text-teal-800">
          &ldquo;At Mahananda Foundation, we understand that every contribution represents someone&apos;s trust.&rdquo;
        </p>
        <p className="text-xs font-semibold text-teal-600 uppercase tracking-wider">
          Help to Restart &bull; Help to Rebuild &bull; Help to Empower
        </p>
        <p className="text-xs italic text-gray-600 max-w-lg mx-auto">
          &ldquo;We cannot change anybody&apos;s luck, but we can try to help change their bad time and help bring one good smile.&rdquo;
        </p>
      </div>

      {/* Footer / Back Link */}
      <hr className="border-gray-150" />

      <div className="flex justify-between items-center text-xs text-gray-400">
        <span>Last Updated: 28 August 2026</span>
        <Link href="/" className="font-bold text-teal-600 hover:underline flex items-center gap-1">
          <HeartHandshake className="h-4 w-4" />
          Back to Mahananda Foundation
        </Link>
      </div>
    </div>
  );
}
