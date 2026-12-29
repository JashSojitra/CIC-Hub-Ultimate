# CIC Hub Ultimate

Custom apps & USB installer for classic **CIC** infotainment systems — crafted by an independent developer (**TBE Dev**).

> **Website & Legal:** https://tbogdane.github.io/CIC-Hub-Ultimate/  
> **Open CIC Hub:** https://tbogdane.github.io/CIC-Hub-Ultimate/app/  
> **Support:** tbogdane.co@gmail.com

> [!IMPORTANT]
> **BETA Notice:** Everything in CIC Hub and all included apps is currently in **BETA** — some features and behavior may vary from vehicle to vehicle depending on CIC firmware, hardware variant, or OBD coding. Provided **"AS IS"** without warranties — see [Terms of Service & Disclaimer](https://tbogdane.github.io/CIC-Hub-Ultimate/legal.html#terms).

---

## What It Includes

- **Clean USB Builder in your browser:** writes a FAT32 (MBR) stick directly in Chrome, Edge or Brave on a computer, or gives you a ready-to-copy ZIP in any browser, and verifies SHA-256 checksums on every package.
- **Flash Plugin + VIN-Bound License:** cryptographically signed (`Ed25519`) per-VIN license (`license.lic`) issued automatically upon purchase.
- **TBE Dev Custom Apps Suite (HDD-only installs & updates — zero Flash writes after Step 1):**
  - **Live Cockpit** 1.7 *(Beta)*: Speed, RPM, temperatures, fuel, range and trip data live on the CIC screen, in two looks: Standard and Sport.
  - **Sport Displays** 1.2 *(Beta)*: Power, torque, boost, rail pressure and temperatures, read from the engine and shown as large dials or large values.
  - **Fault Memory** 2.1 *(Beta)*: Reads the fault codes of the control units and shows which are present and which are stored. It can also ask a control unit to clear them. Clearing does not repair the cause.
  - **DPF Life** 1.2 *(Beta)*: Shows what the engine reports about its diesel particulate filter. It only reads and does not start a regeneration. The values are not confirmed in a car yet.
  - **Mini View** 1.2 *(Beta)*: One or two values of your choice, such as speed or coolant temperature, next to the clock of the CIC menus.
  - **Performance Timer** 1.2 *(Beta)*: Acceleration timer for 0–100 km/h and split-speed runs.
  - **Ambient Mode** 1.2 *(Beta)*: A calm, dark screen for night driving: the clock, with speed, RPM and temperatures.
  - **Live Data Reader** *(Beta)*: Add-on for Live Cockpit. Runs in the background and supplies the data for pages 2 and 3.
  - **System Information** 1.1 *(Beta)*: Shows which CIC hardware, software and coding you have, and whether Android Auto fits it. It only reads.
  - **Error Snake** *(Beta)*: Snake game for the rotary controller: collect trailers, dodge the warnings. The best score is saved. Only while parked.
  - **Freedoom** *(Beta)*: Retro FPS powered by Freedoom Phase 1 (BSD) and the open-source GPLv2 Doom engine. Only while parked.
  - **AWD Switch** 1.2 *(Beta; Paid add-on)*: Rear-wheel drive for snow play, drifting and sliding, from the CIC screen. Not for daily driving: with xDrive off, DSC (stability control) and ABS may not work. [Read the warning first](https://tbogdane.github.io/CIC-Hub-Ultimate/#xdrive-switch).
  - **Fuel Log** 1.1 *(Alpha)*: Keeps your refuellings and works out consumption and cost. Exports to USB.
  - **Driving Log** 1.1 *(Alpha)*: Records your trips in the background, with speed, RPM and temperatures. Exports to USB.
  - **Service Mode** 1.0 *(Alpha)*: Injector values on the CIC screen, with a log. Its tests of the pumps, the fan, the battery and the brakes are not finished: please wait for the next version before you use them.
- **Free Read-Only Compatibility Check:** available inside CIC Hub after you sign in (indicative check for OBD coding flags; zero Flash writes).
- **Clean Stock Uninstall Tool:** removes both Flash plugin/license and HDD runtime/apps completely, restoring stock behavior.

---

## Licensing

**New registrations are closed for the moment.** Already have an account? Sign in as before: your license, your car and your apps stay as they are.

- A license is lifetime for its car: all apps and updates, nothing to renew. It stays on the 17-character VIN of that car.
- Payments, VAT/sales tax, and invoices are handled by **Polar.sh** (Merchant of Record).

---

## Quick Start

1. Open [**CIC Hub**](https://tbogdane.github.io/CIC-Hub-Ultimate/app/) in your browser and sign in. Your car and its license are in **My Garage**.
2. Review the **How To** section inside the app (OBD coding prerequisites & FAT32 MBR USB guide).
3. **Before you install:**
   - Run the free read-only **Compatibility Check** USB test inside the app. It shows if `REMOTE_HMI` is already coded.
   - If `REMOTE_HMI` is not `aktiv`, code it first. Many cars need it, or the apps will not show in the menu. Usually this one is enough. If the menu still does not show, set the other three that the Compatibility Check reads too, if your CIC has them.
   - Older CIC software: look at the last part of HMI Build in the report. If it starts with 08 and your CIC has no `REMOTE_HMI` in its coding, Custom Apps does not work. If it has `REMOTE_HMI`, set it to `aktiv` first: the apps may work, but this is not confirmed yet. If it starts with 09 (for example `0920E`, `0947B`), it may not work yet, even with the coding. We are working on it.
4. Make the Flash stick. Plug it into the glovebox USB port with the engine running and wait until the CIC restarts by itself.
5. Make the apps stick in the App Store. In the car choose **Custom Apps > Manage Apps > Install all**, then restart the CIC.

Already have Custom Apps? Open CIC Hub, make the Flash stick and the apps stick again. The update is included in your license.

Using CIC Hub for Windows? Sign in on the web with the same email and password, your car and license are already there. Your license is lifetime, it has no end date. The Windows installer stays in [Releases](https://github.com/TBogdanE/CIC-Hub-Ultimate/releases).

---

## Support the Project

This is an independent passion project with no affiliation with any automotive brand.  
If you'd like to support ongoing research, hardware test benches, and upcoming apps:

- **Buy Me a Coffee:** https://buymeacoffee.com/tbogdane
- **Support Email:** tbogdane.co@gmail.com

---

## Legal & Open Source

- [Terms of Service](https://tbogdane.github.io/CIC-Hub-Ultimate/legal.html#terms)
- [Refund Policy](https://tbogdane.github.io/CIC-Hub-Ultimate/legal.html#refunds)
- [Privacy Policy (GDPR)](https://tbogdane.github.io/CIC-Hub-Ultimate/legal.html#privacy)
- [Open-Source Notices](https://tbogdane.github.io/CIC-Hub-Ultimate/legal.html#oss) — GPLv2 source for the retro FPS engine is published in [`open-source/freedoom-gplv2/`](./open-source/freedoom-gplv2/).

*Disclaimer: Independent aftermarket software in BETA. Provided "AS IS" without warranties and with no affiliation, endorsement, or connection to any vehicle manufacturer.*
