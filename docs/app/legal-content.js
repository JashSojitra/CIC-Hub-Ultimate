'use strict';

// The version the customer read is saved with every purchase
window.CIC_LEGAL_VERSION = '2026-12-28-v3';

window.CIC_LEGAL_DOCS = {
  terms: {
    label: 'Terms',
    title: 'Terms of Service',
    html: `
      <p><strong>Version:</strong> 2026-12-28-v3 &middot; <strong>Developer:</strong> TBE Dev (<code>tbogdane.co@gmail.com</code>)</p>
      <h4>1. Who We Are</h4>
      <p><strong>CIC Hub</strong> and <strong>Custom Apps</strong> are the independent project of one developer, TBE Dev, from Romania. The project has <strong>no connection with any car brand or manufacturer</strong>. Payments are handled by <strong>Polar.sh</strong> (Merchant of Record), the seller on your invoice. These Terms are about the software, the licenses and your account.</p>
      <h4>2. What a Custom Apps License Gives You</h4>
      <p>One license is for <strong>one car</strong>. It gives you:</p>
      <ul>
        <li><strong>1 year of store access</strong> for that car: all Custom Apps in the store, new apps and updates.</li>
        <li><strong>The right to keep using what you installed.</strong> The apps on your car keep working after the year. They do not stop and nothing is deleted.</li>
      </ul>
      <p><strong>The year of a car starts on the day you activate its license</strong>, not on the day you pay. Licenses you have not used yet lose no time.</p>
      <p><strong>Nothing renews by itself</strong> and you are not charged again. When the year of a car is over, its store tells you. New apps and updates are then closed for that car. You can still uninstall, and you can still download the apps this car had before, in the version of the last day. To open the store again, you use a new license for the car. Its new year starts on that day.</p>
      <p>Licenses bought in the <strong>CIC Hub app for Windows</strong> have no end date. Nothing changes for them.</p>
      <h4>3. AWD Switch</h4>
      <p>AWD Switch is a separate add-on for cars with xDrive. It is paid once per car, has no end date and works only on a car that has Custom Apps. Its updates come through the store, so they need store access. Its page shows the supported models and a warning. Read both before you buy.</p>
      <p><strong>AWD Switch</strong> is made for snow play, drifting and sliding, in a closed, safe area away from public roads. It is not for daily driving. With xDrive off, <strong>DSC (stability control) and ABS may not work</strong>, and the car can slide much more easily. ABS, DSC, brake and 4x4 warning lights can come on and a fault may be stored. If a warning light stays on after you switch the ignition off and on, stop using the app and write to us. You use it at your own risk, as far as the law allows.</p>
      <h4>4. One License, One VIN</h4>
      <p>You choose the car when you activate the license, by its 17-character VIN. <strong>After that the VIN cannot be changed and the license cannot be moved to another car.</strong> Compare the VIN with the car first. If the CIC in your car comes from another car, enter the VIN that is stored in the CIC.</p>
      <p>Licenses you have not used stay in your account and have no end date. They cannot be exchanged for money or moved to another account.</p>
      <p>You can activate licenses for cars of other people, for example your customers. Then you install the software, give them the updates and answer their questions yourself, and you show them these Terms before the installation.</p>
      <p>You may not share or sell your account, publish or pass on the files, or go around the license check. You may not reverse-engineer the software, except where the law allows it. This does not apply to Freedoom and the other open-source parts, which follow their own licenses.</p>
      <h4>5. Before You Buy: Will It Work on Your Car?</h4>
      <ul>
        <li><strong>Only CIC Professional.</strong> It does not work on CCC, NBT or NBT EVO.</li>
        <li><strong>Your CIC may need coding.</strong> Some cars need none of the four codings that the Compatibility Check shows. In general at least <code>REMOTE_HMI</code> must be set to <code>aktiv</code>. If the Custom Apps menu still does not appear, set the other three too, if your CIC has them: <code>TERMINAL_UI</code>, <code>A4A</code> and <code>A4A_REMOTE_APPS</code>. We do not do the coding. You do it with your own coding tool or in a workshop, at your own cost.</li>
        <li><strong>Some older CIC software does not work, or is not confirmed yet.</strong> The How To page tells you which.</li>
        <li><strong>The apps are in BETA.</strong> Depending on the car, its equipment and its software, an app may work only in part or not at all.</li>
      </ul>
      <p>Run the free <strong>Compatibility Check</strong> before you buy. It only reads and changes nothing in the car. It helps you decide, but it is not a guarantee.</p>
      <h4>6. Safety and Responsibility</h4>
      <p>Keep the engine running during the installation, never cut the power and follow the How To page. Use games and video only while parked. You decide what you install in your car and you do it <strong>at your own risk</strong>.</p>
      <p>The software is provided as it is. As far as the law allows, TBE Dev is not responsible for damage to the car, the CIC or your data that comes from the installation, the coding, a power cut or the use of the apps. This does not remove any responsibility that the law does not let us remove, for example for damage done on purpose or by gross negligence, or for injury.</p>
      <h4>7. When an Account Can Be Closed</h4>
      <p>If somebody shares the files, goes around the license check, attacks the store or uses a false payment dispute, we can stop the account and its licenses. We write to the email of the account and say why, and you can answer. In serious cases we can also take legal steps.</p>
      <h4>8. Changes and Questions</h4>
      <p>The Terms you accepted when you paid stay valid for that license. New Terms are only for new purchases. Questions or a problem? Write to <code>tbogdane.co@gmail.com</code> first.</p>
    `,
  },
  refunds: {
    label: 'Refund Policy',
    title: 'Refund Policy',
    html: `
      <p>Payments, taxes and invoices are handled by our Merchant of Record, <strong>Polar.sh</strong>.</p>
      <h4>1. We Do Not Give Refunds</h4>
      <p>The licenses are delivered to your account right after the payment. <strong>All sales are final.</strong> There is no refund, for example, when:</p>
      <ul>
        <li>you changed your mind,</li>
        <li>you did not use all the licenses you bought,</li>
        <li>you activated the wrong VIN,</li>
        <li>your CIC is not coded, or you do not want to code it,</li>
        <li>you have another unit than CIC Professional, or a CIC software version that the How To page lists as not working or not confirmed,</li>
        <li>an app in BETA works only in part on your car.</li>
      </ul>
      <p>So please run the free Compatibility Check and read the How To page <strong>before you buy</strong>.</p>
      <p>Did you pay twice for the same thing by mistake? Write to <code>tbogdane.co@gmail.com</code> and we settle it.</p>
      <h4>2. The 14 Days in the EU</h4>
      <p>In the EU you normally have 14 days to change your mind after you buy online. For digital content this right ends when the delivery starts with your consent (Article 16(m) of <strong>Directive 2011/83/EU</strong>, in Romania OUG 34/2014). Before the payment you tick that you want the licenses in your account right away and that you know you <strong>lose the 14-day right of withdrawal</strong>.</p>
      <p>After the payment, your purchase confirmation is in <strong>Buy License &gt; Your Purchases</strong>. It shows what you bought and what you accepted. You can save it.</p>
      <h4>3. Your Legal Rights</h4>
      <p>Nothing here takes away a right that the consumer law of your country gives you. If something you bought is not as described, write to <code>tbogdane.co@gmail.com</code>, so that we can repair it.</p>
      <h4>4. Payment Disputes</h4>
      <p>Write to us before you open a dispute at your bank, we can often help faster. While a bank checks a payment, its unused licenses wait and the account cannot buy more. When a payment is returned, its licenses are taken back and AWD Switch is removed from its car. If Custom Apps licenses of that payment were already used, activations and downloads of the account stop until it is settled.</p>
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
      <p><strong>Full name</strong>, <strong>email address</strong> (login, password reset, support), and for each vehicle in your garage its <strong>model, year, engine and 17-character VIN</strong> (the VIN strictly to sign its <code>license.lic</code>), which apps each car downloaded (so that you can download them again after the year), consent timestamps, and basic license/order metadata (order ID, license ID, voucher usage).</p>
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
