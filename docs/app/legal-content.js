'use strict';

// The version the customer read is saved with every purchase
window.CIC_LEGAL_VERSION = '2026-12-27-v2';

window.CIC_LEGAL_DOCS = {
  terms: {
    label: 'Terms',
    title: 'Terms of Service',
    html: `
      <p><strong>Version:</strong> 2026-12-27-v2 &middot; <strong>Developer:</strong> TBE Dev (<code>tbogdane.co@gmail.com</code>)</p>
      <h4>1. Personal Independent Project &amp; No Brand Affiliation</h4>
      <p><strong>CIC Hub</strong> and the <strong>Custom Apps</strong> ecosystem are an independent, personal aftermarket software project developed by an individual developer. This project has <strong>no affiliation, endorsement, partnership, or connection with any automotive brand or manufacturer</strong>.</p>
      <h4>2. Per-VIN Lifetime License &amp; Retrofitted Units</h4>
      <p>Each license lets the cryptographically signed Flash plugin (<code>license.lic</code>) and TBE Dev Custom Apps, or the xDrive Switch add-on, be used for a lifetime on <strong>one (1) specific vehicle</strong>, identified by the 17-character VIN for which you activate the license. You can buy several Custom Apps licenses at once and add several vehicles to your account, also vehicles of your own customers. xDrive Switch is bought for one vehicle in your account that already has Custom Apps, and becomes active on it right after the payment. Unused licenses stay in your account, do not expire, and cannot be exchanged for money or moved to another account. <strong>Once a license is activated it stays on that VIN: the VIN cannot be changed and the license cannot be moved to another vehicle.</strong> On <strong>retrofitted CIC headunits</strong>, the license verifies the VIN stored internally inside the CIC unit (if a retrofitted unit retains a donor VIN rather than your chassis VIN, you must enter the CIC unit&rsquo;s internal VIN). You are solely responsible for verifying the correct VIN before activation.</p>
      <p>If you activate a license for the vehicle of somebody else, you install the software, provide its updates and answer that person&rsquo;s questions yourself, and you tell them about these Terms before the installation. Sharing or selling an account, publishing or redistributing the files, reverse-engineering, or bypassing the license mechanism is strictly prohibited.</p>
      <h4>3. BETA Status, Compatibility &amp; OBD Prerequisites</h4>
      <p>This software is provided in <strong>BETA</strong> strictly for classic <strong>CIC Professional</strong> headunits (not CCC, NBT, or NBT EVO). Depending on vehicle model year, hardware, or firmware version, <strong>some features or apps may work only partially or may not work at all on certain vehicles</strong>. A free, read-only <strong>Compatibility Check</strong> USB test is available after creating an account — its output is purely indicative (it only reports whether OBD coding flags are active). Running Custom Apps requires <code>REMOTE_HMI</code> set to <code>aktiv</code> in the coding of the CIC, using your own OBD coding tool. <strong>If it is not active, Custom Apps may not appear or may fail to function.</strong></p>
      <h4>4. Safety &amp; Zero Liability</h4>
      <p>Software is provided on an <strong>&ldquo;AS IS&rdquo;</strong> basis without warranties. Always keep the engine running during Flash installation, never cut power while writing, and keep backups. Only use entertainment apps while safely parked. To the maximum extent permitted by applicable law, <strong>TBE Dev assumes zero responsibility or liability</strong> for any vehicle, headunit, hardware, or software malfunction or damage. Use strictly at your own risk.</p>
      <h4>5. Violations &amp; Legal Consequences</h4>
      <p>Any violation of these Terms (including piracy, unauthorized redistribution, license tampering, API abuse, or fraudulent chargebacks) may result in <strong>immediate account deactivation and license revocation</strong> without notice, and <strong>may carry civil and/or criminal legal consequences</strong> under applicable law.</p>
    `,
  },
  refunds: {
    label: 'Refund Policy',
    title: 'Refund Policy & EU Digital Content Notice',
    html: `
      <p>Payments, VAT/sales tax, and invoices are handled by our Merchant of Record, <strong>Polar.sh</strong>.</p>
      <h4>1. Immediate Personalized Digital Delivery &amp; Final Sale</h4>
      <p>Once payment is confirmed, the Custom Apps licenses you bought are added to your account immediately, and xDrive Switch becomes active on the vehicle you bought it for. When you activate one, a unique Ed25519 license (<code>license.lic</code>) is generated and cryptographically bound to the 17-character VIN of that vehicle. <strong>Purchases are final and non-refundable</strong> for change of mind, unused licenses, uncoded/missing OBD parameters, or activating an incorrect VIN (except where mandatory consumer law applies or for accidental duplicate payments). Double-check the VIN before you activate a vehicle.</p>
      <h4>2. EU/UK 14-Day Right of Withdrawal Waiver</h4>
      <p>Under Article 16(m) of the <strong>EU Consumer Rights Directive (2011/83/EU)</strong>, by ticking the pre-payment confirmation checkboxes before checkout, you expressly agree to the immediate digital delivery of the licenses to your account and acknowledge that you <strong>waive your 14-day right of withdrawal</strong> once they are delivered.</p>
      <h4>3. Polar.sh Terms, Support &amp; Statutory Rights</h4>
      <p>All payments, invoices, refunds, and disputes are processed by <strong>Polar.sh</strong> as Merchant of Record in accordance with Polar&rsquo;s Terms of Service and mandatory consumer law. While a bank checks a disputed payment, its unused licenses wait and the account cannot buy more. When a payment is returned or charged back, its licenses are taken back. xDrive Switch is removed from its vehicle. If Custom Apps licenses were already used, activations and downloads of the account stop until it is settled. Need help? Email <code>tbogdane.co@gmail.com</code> before opening a payment dispute and we will help review your case.</p>
    `,
  },
  privacy: {
    label: 'Privacy (GDPR)',
    title: 'Privacy Policy (GDPR)',
    html: `
      <p>We collect only the minimum data needed to run your account, issue your VIN-bound licenses, and prevent fraud.</p>
      <h4>1. Data Controller &amp; Legal Basis (GDPR)</h4>
      <p><strong>Data Controller:</strong> TBE Dev, independent individual developer based in Romania (EU), contact: <code>tbogdane.co@gmail.com</code>. Legal basis: <strong>Article 6(1)(b) GDPR</strong> (performance of a contract — account creation and VIN-bound license delivery) and <strong>Article 6(1)(f) GDPR</strong> (legitimate interest — anti-fraud protection and security audit logs).</p>
      <h4>2. Data Collected</h4>
      <p><strong>Full name</strong>, <strong>email address</strong> (login, password reset, support), and for each vehicle in your garage its <strong>model, year, engine and 17-character VIN</strong> (the VIN strictly to sign its <code>license.lic</code>), consent timestamps, and basic license/order metadata (order ID, license ID, voucher usage).</p>
      <p><strong>App Store likes:</strong> Likes in the App Store are optional. We store which apps you like with your account. Other license holders see only the number of likes, never your name, email or VIN. You can take a like back at any time.</p>
      <p><strong>Issues:</strong> An issue you send holds your car model, year, engine, your description and the Compatibility Check report, which can contain your VIN. Only you and the developer can read it. It is deleted together with your account, or earlier if you ask by email.</p>
      <h4>3. Payment Processing</h4>
      <p>Card, Apple Pay, Google Pay, billing address, and tax details are processed exclusively by <strong>Polar.sh</strong> (Merchant of Record). CIC Hub never sees or stores payment card details.</p>
      <h4>4. Infrastructure &amp; Local Security</h4>
      <p>Backend services run on <strong>Supabase</strong> (authentication, Postgres with strict Row Level Security, private signed downloads). On Windows, your local session is encrypted via Windows DPAPI (<code>safeStorage</code>). In the web app, your login session is kept in your browser&rsquo;s storage: until you sign out if &ldquo;Keep me signed in&rdquo; is on, otherwise until you close the tab. We never sell or share your data with advertisers.</p>
      <h4>5. Your GDPR Rights</h4>
      <p>You may request <strong>access</strong>, <strong>rectification</strong>, <strong>data export/portability</strong>, or <strong>erasure/deletion</strong> by emailing <code>tbogdane.co@gmail.com</code>. Minimal anti-fraud logs and statutory tax/invoice records managed by Polar.sh may be retained where legally required.</p>
    `,
  },
  oss: {
    label: 'Open Source',
    title: 'Open-Source & Third-Party Notices',
    html: `
      <h4>Freedoom Phase 1 (<code>freedoom1.wad</code>)</h4>
      <p>Copyright &copy; Contributors to the Freedoom project. Licensed under the <strong>BSD 3-Clause License</strong> (full text included in <code>COPYING.txt</code> inside the Freedoom app package).</p>
      <h4>Retro FPS Engine (<code>04-freedoom/caprun</code>)</h4>
      <p>Based on the open-source Doom engine (doomgeneric / id Software GPL release). Licensed under the <strong>GNU General Public License v2.0 (GPLv2)</strong>. Full license text is included in <code>LICENSE.txt</code> and the corresponding source code is available at <code>github.com/TBogdanE/CIC-Hub-Ultimate</code>.</p>
      <h4>Desktop Libraries</h4>
      <p>Built with Electron, Node.js, AdmZip, and Supabase JS under their respective open-source (MIT) licenses.</p>
    `,
  },
};
