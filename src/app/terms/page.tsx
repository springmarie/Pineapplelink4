import Link from "next/link";

export const metadata = { title: "Terms, Privacy & Platform Policies — Pineapplelink", description: "Pineapplelink terms of service, privacy policy and platform policies." };

const SITE_URL = "https://pineapplelink-gygt39.freebuff.site";
const CONTACT_EMAIL = "Springbeard.sb@gmail.com";
const EFFECTIVE_DATE = "December 4, 2026";

const wrap: React.CSSProperties = { maxWidth: 840, lineHeight: 1.75 };
const h2Style: React.CSSProperties = { font: "600 26px 'Space Grotesk'", margin: "44px 0 12px" };
const h3Style: React.CSSProperties = { font: "600 19px 'Space Grotesk'", margin: "28px 0 8px" };
const pStyle: React.CSSProperties = { color: "var(--muted)", margin: "10px 0" };
const ulStyle: React.CSSProperties = { color: "var(--muted)", lineHeight: 1.8, paddingLeft: 22, margin: "10px 0" };

export default function Terms() {
  return (
    <main>
      <section className="section" style={wrap}>
        <div className="eyebrow">Pineapplelink</div>
        <h1 style={{ font: "700 clamp(32px,5vw,46px)/1.1 'Space Grotesk'", letterSpacing: "-1.5px", margin: "10px 0 6px" }}>Terms of Service, Privacy Policy &amp; Platform Policies</h1>
        <p className="muted">Effective Date: {EFFECTIVE_DATE}</p>
        <p className="muted">Website: <a href={SITE_URL} style={{ color: "var(--purple)" }}>{SITE_URL}</a><br />Contact: <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--purple)" }}>{CONTACT_EMAIL}</a><br />Business: Pineapplelink</p>

        <h2 style={h2Style}>1. Terms &amp; Conditions</h2>

        <h3 style={h3Style}>1.1 Agreement to Terms</h3>
        <p style={pStyle}>Welcome to Pineapplelink. By accessing or using our website, creating an account, creating a payment link, or making a payment through our platform, you agree to these Terms and Conditions.</p>
        <p style={pStyle}>If you do not agree with these terms, you must discontinue use of Pineapplelink.</p>
        <p style={pStyle}>Pineapplelink reserves the right to update these terms at any time. Continued use of the platform after changes are published constitutes acceptance of the updated terms.</p>

        <h3 style={h3Style}>1.2 Description of Services</h3>
        <p style={pStyle}>Pineapplelink provides online tools that allow creators, individuals, and businesses to:</p>
        <ul style={ulStyle}>
          <li>Create personalized creator profiles.</li>
          <li>Generate payment and tipping links.</li>
          <li>Receive voluntary tips and supporter contributions.</li>
          <li>Share payment links through websites and social media.</li>
          <li>Customize creator profiles and payment pages.</li>
          <li>Access available payment integrations.</li>
          <li>Display supported external payment options.</li>
        </ul>
        <p style={pStyle}>Pineapplelink is a technology platform and does not guarantee that any creator will receive payments, tips, or financial support.</p>

        <h3 style={h3Style}>1.3 Account Registration</h3>
        <p style={pStyle}>Users must provide accurate and current information when creating an account.</p>
        <p style={pStyle}>You agree to:</p>
        <ul style={ulStyle}>
          <li>Maintain the confidentiality of your login credentials.</li>
          <li>Be responsible for activity conducted through your account.</li>
          <li>Provide accurate account and payment information.</li>
          <li>Notify Pineapplelink of unauthorized account access.</li>
          <li>Maintain only accounts permitted under our account policies.</li>
        </ul>
        <p style={pStyle}>Pineapplelink may request identity or business verification where required for security, fraud prevention, or payment-provider compliance.</p>
        <p style={pStyle}>Users must meet applicable age requirements and must be at least 18 years old to register as a creator unless otherwise legally permitted and expressly supported by Pineapplelink.</p>

        <h3 style={h3Style}>1.4 Creator Responsibilities</h3>
        <p style={pStyle}>Creators are responsible for:</p>
        <ul style={ulStyle}>
          <li>The accuracy of their profiles and payment descriptions.</li>
          <li>The products, services, or content they advertise.</li>
          <li>Complying with applicable laws and regulations.</li>
          <li>Maintaining any required business licenses.</li>
          <li>Paying applicable taxes on income received.</li>
          <li>Responding to supporter inquiries.</li>
          <li>Ensuring their payment links are not used for fraudulent purposes.</li>
        </ul>
        <p style={pStyle}>Creators may not misrepresent their identity, business, products, services, or intended use of funds.</p>

        <h3 style={h3Style}>1.5 Supporter Responsibilities</h3>
        <p style={pStyle}>Supporters acknowledge that payments are made to support the creator or the creator's stated purpose.</p>
        <p style={pStyle}>Before submitting a payment, supporters should verify the creator's identity and payment details.</p>
        <p style={pStyle}>Pineapplelink does not guarantee the accuracy of statements made by individual creators.</p>

        <h3 style={h3Style}>1.6 Platform Fees</h3>
        <p style={pStyle}>Pineapplelink may charge a platform service fee or commission on eligible transactions.</p>
        <p style={pStyle}>Applicable fees will be disclosed before or during the relevant transaction or creator onboarding process.</p>
        <p style={pStyle}>Payment-provider processing fees may also apply.</p>
        <p style={pStyle}>Pineapplelink reserves the right to modify its fee structure with reasonable notice.</p>
        <p style={pStyle}>Payments made through external services such as PayPal, Cash App, or Venmo may be subject to those providers' own fees and terms. Unless expressly stated otherwise, Pineapplelink does not collect its platform fee from payments completed entirely outside its payment integrations.</p>

        <h3 style={h3Style}>1.7 Payment Processing</h3>
        <p style={pStyle}>Payments may be processed through third-party payment providers, including Stripe, Square, PayPal, or other supported services.</p>
        <p style={pStyle}>By using an available payment method, you agree to the applicable provider's terms and conditions.</p>
        <p style={pStyle}>Pineapplelink does not directly store full payment card numbers or security codes.</p>
        <p style={pStyle}>Payment authorization, verification, settlement, account restrictions, and payment availability may be controlled by the payment provider.</p>
        <p style={pStyle}>Pineapplelink does not guarantee that every payment will be approved or completed.</p>

        <h3 style={h3Style}>1.8 Account Suspension and Termination</h3>
        <p style={pStyle}>Pineapplelink reserves the right to suspend, restrict, or terminate accounts that:</p>
        <ul style={ulStyle}>
          <li>Violate these Terms.</li>
          <li>Engage in fraudulent or deceptive activity.</li>
          <li>Receive payments connected to illegal activity.</li>
          <li>Attempt to bypass payment-provider restrictions.</li>
          <li>Abuse or harass other users.</li>
          <li>Create security risks for the platform.</li>
          <li>Provide false identity or business information.</li>
        </ul>
        <p style={pStyle}>Where reasonably possible, users will be notified of significant account restrictions. We may act without advance notice when necessary to protect users, comply with law, or prevent fraud.</p>

        <h3 style={h3Style}>1.9 Disclaimer of Warranties</h3>
        <p style={pStyle}>Pineapplelink is provided on an "as available" and "as is" basis.</p>
        <p style={pStyle}>We do not guarantee uninterrupted access, error-free operation, uninterrupted payment processing, or that the platform will meet every user's requirements.</p>

        <h3 style={h3Style}>1.10 Limitation of Liability</h3>
        <p style={pStyle}>To the maximum extent permitted by applicable law, Pineapplelink and its owners, operators, employees, and affiliates will not be liable for indirect, incidental, special, consequential, or punitive damages arising from use of the platform.</p>
        <p style={pStyle}>Nothing in these terms excludes liability that cannot legally be excluded.</p>

        <h3 style={h3Style}>1.11 Changes to Services</h3>
        <p style={pStyle}>Pineapplelink may add, remove, modify, or discontinue features at any time, including payment integrations and creator tools.</p>

        <h3 style={h3Style}>1.12 Governing Law</h3>
        <p style={pStyle}>These Terms will be governed by the laws of the State of Arizona, United States, without regard to conflict-of-law principles, unless applicable law requires otherwise.</p>
        <p style={pStyle}>Any disputes will be handled in a court of competent jurisdiction, subject to applicable consumer protection laws.</p>

        <h2 style={h2Style}>2. Privacy Policy</h2>

        <h3 style={h3Style}>2.1 Information We Collect</h3>
        <p style={pStyle}>Pineapplelink may collect the following information:</p>
        <ul style={ulStyle}>
          <li>Name and username.</li>
          <li>Email address.</li>
          <li>Account login information.</li>
          <li>Creator profile information.</li>
          <li>Profile images and branding.</li>
          <li>Payment and transaction records.</li>
          <li>Supporter-provided email addresses.</li>
          <li>Device, browser, and technical information.</li>
          <li>IP address and security-related information.</li>
          <li>Communications with customer support.</li>
        </ul>
        <p style={pStyle}>We collect only information reasonably necessary to operate, secure, and improve the platform and comply with applicable obligations.</p>

        <h3 style={h3Style}>2.2 Payment Information</h3>
        <p style={pStyle}>Payments may be processed through third-party providers.</p>
        <p style={pStyle}>Payment card information is generally handled by the applicable payment provider rather than stored directly by Pineapplelink.</p>
        <p style={pStyle}>We may receive transaction information such as payment amount, transaction status, payment-provider identifiers, and limited payment-method details.</p>

        <h3 style={h3Style}>2.3 How We Use Information</h3>
        <p style={pStyle}>We may use collected information to:</p>
        <ul style={ulStyle}>
          <li>Create and maintain user accounts.</li>
          <li>Operate creator profiles and payment links.</li>
          <li>Facilitate eligible payment transactions.</li>
          <li>Provide customer support.</li>
          <li>Prevent fraud and unauthorized access.</li>
          <li>Maintain platform security.</li>
          <li>Comply with legal requirements.</li>
          <li>Improve website functionality.</li>
          <li>Send important service-related communications.</li>
        </ul>

        <h3 style={h3Style}>2.4 Sharing of Information</h3>
        <p style={pStyle}>We may share necessary information with:</p>
        <ul style={ulStyle}>
          <li>Payment processors and financial service providers.</li>
          <li>Hosting and database providers.</li>
          <li>Security and fraud-prevention services.</li>
          <li>Customer support providers.</li>
          <li>Government authorities when legally required.</li>
          <li>Professional advisers where appropriate.</li>
        </ul>
        <p style={pStyle}>We do not sell personal information in exchange for money. Any additional data-sharing or targeted advertising practices will be disclosed as required by applicable law.</p>

        <h3 style={h3Style}>2.5 Cookies and Analytics</h3>
        <p style={pStyle}>Pineapplelink may use cookies, session technologies, and analytics tools to maintain account sessions, improve website performance, and understand platform usage.</p>
        <p style={pStyle}>Users may control certain cookies through their browser settings. Disabling essential cookies may affect website functionality.</p>

        <h3 style={h3Style}>2.6 Data Security</h3>
        <p style={pStyle}>We use reasonable technical and organizational safeguards to protect account information.</p>
        <p style={pStyle}>However, no website, database, or online transmission can be guaranteed to be completely secure.</p>
        <p style={pStyle}>Users are responsible for protecting their account credentials.</p>

        <h3 style={h3Style}>2.7 Data Retention</h3>
        <p style={pStyle}>We retain personal information for as long as reasonably necessary to provide our services, maintain records, resolve disputes, prevent fraud, and satisfy legal obligations.</p>
        <p style={pStyle}>Certain transaction records may need to be retained even after an account is closed.</p>

        <h3 style={h3Style}>2.8 Privacy Rights</h3>
        <p style={pStyle}>Depending on your location, you may have rights to:</p>
        <ul style={ulStyle}>
          <li>Request access to personal information.</li>
          <li>Request correction of inaccurate information.</li>
          <li>Request deletion of eligible information.</li>
          <li>Request a copy of certain personal information.</li>
          <li>Opt out of certain forms of data processing where applicable.</li>
        </ul>
        <p style={pStyle}>Requests can be submitted to <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--purple)" }}>{CONTACT_EMAIL}</a>.</p>

        <h3 style={h3Style}>2.9 Children's Privacy</h3>
        <p style={pStyle}>Pineapplelink is not intended for children under 13. We do not knowingly collect personal information from children under 13.</p>
        <p style={pStyle}>If we discover that such information has been collected, we will take appropriate steps to delete it.</p>

        <h2 style={h2Style}>3. Acceptable Use Policy</h2>
        <p style={pStyle}>Pineapplelink must not be used to facilitate:</p>
        <ul style={ulStyle}>
          <li>Fraud, scams, or financial deception.</li>
          <li>Money laundering or terrorist financing.</li>
          <li>Illegal products or services.</li>
          <li>Stolen goods or counterfeit merchandise.</li>
          <li>Unauthorized gambling.</li>
          <li>Human trafficking or exploitation.</li>
          <li>Content involving the sexual exploitation of minors.</li>
          <li>Threats, harassment, or unlawful discrimination.</li>
          <li>Phishing, identity theft, or impersonation.</li>
          <li>Malware or other harmful activity.</li>
          <li>Transactions prohibited by our payment providers.</li>
          <li>Attempts to evade financial regulations or identity verification.</li>
        </ul>
        <p style={pStyle}>Pineapplelink may remove prohibited content, restrict payment links, suspend accounts, and report suspected illegal activity where appropriate or legally required.</p>
        <p style={pStyle}>Creators are responsible for ensuring their activities comply with all applicable laws and third-party payment-provider rules.</p>

        <h2 style={h2Style}>4. Payments, Refunds &amp; Disputes Policy</h2>

        <h3 style={h3Style}>4.1 Voluntary Support Payments</h3>
        <p style={pStyle}>Tips and voluntary supporter contributions are generally intended as support for a creator and are not automatically purchases of goods or services.</p>
        <p style={pStyle}>A payment may be treated differently where the creator offers a product, service, membership, or other specific benefit.</p>

        <h3 style={h3Style}>4.2 Refund Requests</h3>
        <p style={pStyle}>Pineapplelink does not guarantee refunds for voluntary tips or contributions.</p>
        <p style={pStyle}>Supporters should contact the creator first when requesting a refund.</p>
        <p style={pStyle}>Where a transaction was processed through an integrated payment provider, refunds are subject to the provider's capabilities, rules, and applicable law.</p>
        <p style={pStyle}>Pineapplelink may assist with eligible payment inquiries but does not guarantee that a refund can be issued.</p>

        <h3 style={h3Style}>4.3 Unauthorized Transactions</h3>
        <p style={pStyle}>Users who believe a payment was unauthorized should contact their payment provider immediately and notify Pineapplelink through our support channel.</p>

        <h3 style={h3Style}>4.4 Chargebacks and Disputes</h3>
        <p style={pStyle}>Creators are responsible for responding to payment disputes and providing any requested supporting documentation.</p>
        <p style={pStyle}>Pineapplelink may restrict accounts associated with excessive disputes, suspected fraud, or payment-provider compliance concerns.</p>

        <h3 style={h3Style}>4.5 External Payment Services</h3>
        <p style={pStyle}>Payments made through PayPal, Cash App, Venmo, or other external payment destinations are handled under those services' own policies.</p>
        <p style={pStyle}>Pineapplelink may not receive automatic confirmation of those payments, may not be able to issue refunds through those services, and may not collect platform fees from them.</p>

        <h2 style={h2Style}>5. Creator Payout Policy</h2>

        <h3 style={h3Style}>5.1 Payment Eligibility</h3>
        <p style={pStyle}>Creators must complete any required payment-provider onboarding, identity verification, and compliance checks before eligible integrated payouts can be enabled.</p>

        <h3 style={h3Style}>5.2 Payout Timing</h3>
        <p style={pStyle}>Payout timing depends on the payment provider, account status, banking arrangements, risk reviews, and applicable settlement schedules.</p>
        <p style={pStyle}>Pineapplelink does not guarantee a particular payout date.</p>

        <h3 style={h3Style}>5.3 Payment Holds</h3>
        <p style={pStyle}>Payments may be delayed, held, reversed, or restricted by a payment provider or Pineapplelink where permitted or required to address:</p>
        <ul style={ulStyle}>
          <li>Suspected fraud.</li>
          <li>Chargebacks or disputes.</li>
          <li>Identity verification requirements.</li>
          <li>Legal or regulatory obligations.</li>
          <li>Payment-provider restrictions.</li>
          <li>Security concerns.</li>
        </ul>

        <h3 style={h3Style}>5.4 Creator Financial Responsibility</h3>
        <p style={pStyle}>Creators are responsible for their own taxes, business expenses, reporting obligations, and financial records.</p>
        <p style={pStyle}>Pineapplelink does not provide tax, accounting, or legal advice.</p>

        <h2 style={h2Style}>6. Intellectual Property Policy</h2>
        <p style={pStyle}>Pineapplelink's website design, branding, software, logos, and original platform materials are owned by or licensed to Pineapplelink, unless otherwise stated.</p>
        <p style={pStyle}>Creators retain ownership of content they upload, subject to rights they grant Pineapplelink to operate the service.</p>
        <p style={pStyle}>By uploading content, creators grant Pineapplelink a limited, non-exclusive license to host, display, reproduce, and process that content as reasonably necessary to provide the platform.</p>
        <p style={pStyle}>Creators must not upload material that infringes another person's intellectual property rights.</p>
        <p style={pStyle}>We may remove allegedly infringing material and restrict repeat infringers in accordance with applicable law.</p>

        <h2 style={h2Style}>7. Third-Party Services</h2>
        <p style={pStyle}>Pineapplelink may provide links or integrations to third-party services, including Stripe, Square, PayPal, Cash App, and Venmo.</p>
        <p style={pStyle}>These services are operated independently.</p>
        <p style={pStyle}>Pineapplelink is not responsible for the availability, security, policies, or actions of third-party providers.</p>
        <p style={pStyle}>Use of those services is subject to their own terms and privacy policies.</p>

        <h2 style={h2Style}>8. Service Availability</h2>
        <p style={pStyle}>We work to maintain reliable platform access but do not guarantee uninterrupted service.</p>
        <p style={pStyle}>Maintenance, upgrades, outages, security incidents, third-party failures, and other circumstances may temporarily affect availability.</p>
        <p style={pStyle}>Pineapplelink may temporarily disable features when necessary to maintain security, comply with law, or protect users.</p>

        <h2 style={h2Style}>9. Contact Information</h2>
        <p style={pStyle}>For questions, account concerns, privacy requests, or policy-related matters:</p>
        <p style={pStyle}>Pineapplelink Support<br />Website: <a href={SITE_URL} style={{ color: "var(--purple)" }}>{SITE_URL}</a><br />Email: <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--purple)" }}>{CONTACT_EMAIL}</a><br />Privacy Requests: <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--purple)" }}>{CONTACT_EMAIL}</a><br />Legal Notices: <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--purple)" }}>{CONTACT_EMAIL}</a></p>

        <h2 style={h2Style}>10. Policy Updates</h2>
        <p style={pStyle}>Pineapplelink may revise these policies as the platform evolves.</p>
        <p style={pStyle}>Updated policies will be published on the website with a revised effective date.</p>
        <p style={pStyle}>Users are encouraged to review these policies periodically.</p>
        <p style={pStyle}>By using Pineapplelink, you acknowledge that you have read and agree to the applicable policies and terms.</p>

        <p style={{ marginTop: 36 }}><Link className="btn secondary" href="/">← Back to Pineapplelink</Link></p>
      </section>
    </main>
  );
}
