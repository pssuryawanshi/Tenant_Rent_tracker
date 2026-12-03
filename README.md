# TenantPulse - Tenant, Rent, Electricity & Utility Monitoring System

**TenantPulse** is a modern, responsive web application designed for property owners, landlords, and tenants. It features **dual-role access (Owner vs. Tenant)**, tracks **move-in dates** and **next rent due dates**, records **electricity sub-meter readings**, calculates bills automatically, supports **tenant payment screenshot uploads**, provides an **owner payment verification workflow** with printable receipts, enables **1-click WhatsApp & SMS rent reminders**, tracks **Government ID proofs**, provides **Tenant Dossier PDF export**, includes **monthly ledger filters**, adds **water motor & maintenance fees**, and features a complete **Move-Out Final Clearance & NOC workflow**.

---

## 🌟 Latest Features & Enhancements

### 1. 📑 Tenant-Wise Filter for Export Data & Consolidated Statement
- **Dynamic Dossier Switcher**: In the Export Dossier modal (`#modal-tenant-dossier`), use the top dropdown filter to switch between any individual tenant's full dossier on the fly without closing the modal.
- **"All Tenants Summary" Master Statement**: Click the **"All Tenants Summary"** button to view and print a consolidated master audit ledger across all rooms with occupancy rates, monthly rent run-rate, deposit escrows, and individual balance breakdowns ready for 1-click PDF logging.

### 2. 🪪 Compulsory Aadhaar Registration (Front & Back Photos Compulsory)
- **Compulsory 12-Digit Aadhaar Validation**: During tenant sign-up (`#auth-view-signup`), the form enforces a compulsory 12-digit Aadhaar Card number.
- **Compulsory Front & Back Scans**: Requires uploading **both** the Front side photo (identity) and Back side photo (address). If either is missing, registration halts with an explicit error alert.
- **Client-Side Compression**: Uploaded photos are compressed using HTML5 Canvas to prevent browser memory bloat and fit seamlessly in `localStorage`.
- **Side-by-Side Verification**: Landlords inspect both Front and Back scans side-by-side in the ID Inspection modal (`#modal-view-id`).
- **Tenant Portal Display**: Tenants can view their registered Aadhaar card scans and verification badge in their personal portal.

### 3. 🔒 Automatic Password / PIN Clearing After Login
- **Zero In-Memory Credential Leaks**: Immediately upon form submission, PIN inputs (`#login-tenant-pin`, `#login-owner-pin`, `#signup-pin`) are wiped clean from the DOM.
- **Modal Wipe**: Opening, closing, or switching tabs in the Auth modal (`#modal-auth`) immediately wipes all password fields.
- **Logout Wipe**: Clicking "Logout" purges all active credentials and resets all auth inputs so subsequent users on shared devices cannot retrieve or view entered PINs.

### 4. 💾 Localhost Persistence & 1-Click Server (`start-server.bat`)
- **100% Data Persistence**: All tenant profiles, meter readings, invoices, and payment screenshots are permanently saved in browser `localStorage`.
- **Does Localhost Clear Data?**: **No!** Stopping localhost, closing the browser, or restarting your computer **NEVER** wipes or clears your data.
- **1-Click Windows Launcher**: Double-click [`start-server.bat`](file:///C:/Users/Prateek/.gemini/antigravity/scratch/tenant-rent-utility-tracker/start-server.bat) to launch the server on `http://localhost:8080` in the background and open your default browser automatically.
- **Backup & Restore**: In Settings, landlords can click **"Export Database Backup (JSON)"** to download a permanent backup file (`tenantpulse_backup.json`) anytime for off-site archiving.

### 5. ⚡ Smart Property Automations
1. **Dynamic UPI QR Code Generator**: Generates an instant scan-and-pay UPI QR code in the tenant portal with the exact pending amount and tenant room pre-filled (`upi://pay?pa=...&am=...`). Tenants can scan directly with Google Pay, PhonePe, Paytm, or BHIM.
2. **Automated Monthly Recurring Billing**: On the 1st of every month, an automated billing banner appears on the owner dashboard. Clicking **"Auto-Generate All Bills"** creates invoices for all active tenants with rent, maintenance, and sub-meter charges in 1 click (with zero duplicate generation).
3. **Auto Sub-Meter Linking**: Entering an electricity meter reading automatically updates and links to the current month's pending rent invoice, recalculating the total due seamlessly.
4. **1-Click Batch Overdue Reminders**: Landlords can identify all overdue accounts in 1 click and trigger pre-formatted WhatsApp and SMS payment reminders.

---

## 🚀 How to Run the App

### Option A: 1-Click Windows Batch Launcher (Recommended)
Double-click [`start-server.bat`](file:///C:/Users/Prateek/.gemini/antigravity/scratch/tenant-rent-utility-tracker/start-server.bat) in the project folder. It starts the Node.js / Python HTTP server and opens `http://localhost:8080` automatically.

### Option B: Node.js CLI
```powershell
cd C:\Users\Prateek\.gemini\antigravity\scratch\tenant-rent-utility-tracker
node server.js
```

### Option C: Direct Browser Opening (Offline Mode)
Open [`index.html`](file:///C:/Users/Prateek/.gemini/antigravity/scratch/tenant-rent-utility-tracker/index.html) directly in Chrome, Edge, or Brave. All features and data persistence work 100% offline.

---

## 🧪 Quick Test Walkthrough
1. **Test Export Filter**:
   - In Owner view, go to **Tenants Directory** and click **Export PDF** or **"Export Tenant Master Dossier"**.
   - In the top header of the modal, change the tenant dropdown from "Aarav Sharma" to "Priya Patel", or click **"All Tenants Summary"** to view the consolidated multi-tenant financial audit.
2. **Test Compulsory Aadhaar Sign-Up**:
   - Click **"Switch User / Login"** -> click **"New Resident Sign-Up"**.
   - Fill in Name and Room, enter a 4-digit PIN.
   - Try submitting without uploading front or back photos: notice the error requires both photos and a valid 12-digit Aadhaar number.
3. **Test Password Wiping**:
   - Enter a PIN in the Tenant Login or Owner Login form and submit. Notice the PIN box clears immediately.
4. **Test Dynamic UPI QR Code**:
   - Log in as tenant Aarav Sharma (`Room 101`, PIN `1234`).
   - Notice the **"Dynamic UPI Payment QR"** card showing the exact total amount due, ready for instant scanning.
5. **Test Automated Monthly Billing**:
   - In Owner view, check the **Dashboard**. If active tenants are missing invoices for the current month, click **"Auto-Generate All Bills"**.
