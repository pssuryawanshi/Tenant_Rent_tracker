/**
 * TenantPulse - Tenant, Rent & Electricity Bill Monitoring Application
 * Pure JS State Management & LocalStorage Persistence
 * 
 * Version 5 Features:
 * 1. Default Passwords Removed from all login/signup/setting inputs.
 * 2. Tenant Government ID Proof (Aadhaar, PAN, Passport, DL, Voter ID) tracking, photo upload, and verification.
 * 3. Export Comprehensive Tenant Data to PDF for Owner Logging (Tenant Dossier & Financial Audit Statement).
 * 4. Month-Wise Rent Ledger Filter with live period summary cards.
 * 5. Monthly Maintenance Fee (Water Motor Bill, Society Maintenance) integrated into all tenant bills.
 * 6. Move-Out Final Clearance & Security Deposit Settlement Workflow with printable No Objection Certificate (NOC).
 */

// --- CONSTANTS & LOCAL STORAGE KEYS ---
const STORAGE_KEYS = {
  TENANTS: 'tp_tenants_v5',
  ELECTRICITY: 'tp_electricity_v5',
  RENT: 'tp_rent_v5',
  SETTINGS: 'tp_settings_v5',
  AUTH: 'tp_auth_v5',
  PROPERTIES: 'tp_properties_v6',
  ACTIVE_PROP: 'tp_active_prop_v6'
};

const DEFAULT_SETTINGS = {
  propertyName: "Suryawanshi Nivas",
  ownerPhone: "+91 98765 43210",
  currency: "₹",
  defaultRate: 8.5,
  defaultMaintenanceFee: 500, // Monthly water motor & common maintenance charge
  ownerPin: "8888"
};

// --- REALISTIC MOCK GRAPHICS (SVG) ---

// 1. Mock Payment Receipt Screenshot (GPay UPI)
const SAMPLE_PROOF_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="580" viewBox="0 0 400 580"><rect width="400" height="580" fill="%23f8fafc"/><rect x="20" y="20" width="360" height="540" rx="20" fill="%23ffffff" stroke="%23e2e8f0" stroke-width="2"/><circle cx="200" cy="85" r="32" fill="%2310b981"/><path d="M187 85 l9 9 l18 -18" stroke="%23ffffff" stroke-width="3.5" fill="none" stroke-linecap="round"/><text x="200" y="145" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="%230f172a">Payment Successful</text><text x="200" y="185" text-anchor="middle" font-family="sans-serif" font-size="28" font-weight="900" fill="%230f172a">%E2%82%B913,740.00</text><text x="200" y="212" text-anchor="middle" font-family="sans-serif" font-size="11" fill="%2364748b">Paid to Silver Oak Residency (Rent + Power + Water)</text><line x1="40" y1="235" x2="360" y2="235" stroke="%23f1f5f9" stroke-width="2"/><text x="40" y="265" font-family="sans-serif" font-size="11" fill="%2364748b">UPI Transaction ID</text><text x="40" y="285" font-family="sans-serif" font-size="13" font-weight="bold" fill="%230f172a">632901847120</text><text x="40" y="320" font-family="sans-serif" font-size="11" fill="%2364748b">To UPI ID</text><text x="40" y="340" font-family="sans-serif" font-size="13" font-weight="bold" fill="%230f172a">silveroak.owner@okhdfcbank</text><text x="40" y="375" font-family="sans-serif" font-size="11" fill="%2364748b">From Account</text><text x="40" y="395" font-family="sans-serif" font-size="13" font-weight="bold" fill="%230f172a">Aarav Sharma (HDFC Bank **4921)</text><text x="40" y="430" font-family="sans-serif" font-size="11" fill="%2364748b">Payment Method</text><text x="40" y="450" font-family="sans-serif" font-size="13" font-weight="bold" fill="%234f46e5">Google Pay (UPI)</text><rect x="40" y="480" width="320" height="36" rx="8" fill="%23f0fdf4"/><text x="200" y="502" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="%23166534">BANK CONFIRMED: MONEY CREDITED</text></svg>`;

// 2. Mock Aadhaar Card Scan SVG (Front & Back Scans)
const SAMPLE_AADHAAR_FRONT_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="460" height="280" viewBox="0 0 460 280"><rect width="460" height="280" rx="16" fill="%23ffffff" stroke="%23cbd5e1" stroke-width="2"/><rect x="0" y="0" width="460" height="12" rx="6" fill="%23f97316"/><rect x="0" y="12" width="460" height="12" fill="%23ffffff"/><rect x="0" y="24" width="460" height="12" fill="%2316a34a"/><text x="230" y="56" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="%23991b1b">GOVERNMENT OF INDIA</text><text x="230" y="70" text-anchor="middle" font-family="sans-serif" font-size="9" fill="%2364748b">Unique Identification Authority of India</text><rect x="25" y="85" width="85" height="105" rx="8" fill="%23f1f5f9" stroke="%23cbd5e1"/><circle cx="67" cy="120" r="22" fill="%2394a3b8"/><path d="M42 165 C42 145 92 145 92 165 Z" fill="%2394a3b8"/><text x="125" y="105" font-family="sans-serif" font-size="13" font-weight="bold" fill="%230f172a">Aarav Sharma</text><text x="125" y="125" font-family="sans-serif" font-size="10" fill="%23475569">DOB: 14/05/1996</text><text x="125" y="142" font-family="sans-serif" font-size="10" fill="%23475569">Gender: Male / M</text><text x="125" y="160" font-family="sans-serif" font-size="9" fill="%2364748b">Front Side - Proof of Identity</text><rect x="345" y="85" width="90" height="90" rx="6" fill="%23f8fafc" stroke="%23cbd5e1"/><text x="390" y="135" text-anchor="middle" font-family="monospace" font-size="9" fill="%23475569">[QR CODE]</text><rect x="20" y="205" width="420" height="42" rx="8" fill="%23f8fafc" stroke="%23e2e8f0"/><text x="230" y="232" text-anchor="middle" font-family="monospace" font-size="16" font-weight="bold" fill="%230f172a" letter-spacing="3">7829  4501  9234</text><text x="230" y="265" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="bold" fill="%23b91c1c">Mera Aadhaar, Meri Pehchan</text></svg>`;

const SAMPLE_AADHAAR_BACK_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="460" height="280" viewBox="0 0 460 280"><rect width="460" height="280" rx="16" fill="%23ffffff" stroke="%23cbd5e1" stroke-width="2"/><rect x="0" y="0" width="460" height="12" rx="6" fill="%23f97316"/><rect x="0" y="12" width="460" height="12" fill="%23ffffff"/><rect x="0" y="24" width="460" height="12" fill="%2316a34a"/><text x="230" y="56" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="%23991b1b">UNIQUE IDENTIFICATION AUTHORITY OF INDIA</text><text x="230" y="70" text-anchor="middle" font-family="sans-serif" font-size="9" fill="%2364748b">Address / Pata Section (Back Side)</text><rect x="25" y="85" width="280" height="110" rx="8" fill="%23f8fafc" stroke="%23e2e8f0"/><text x="35" y="105" font-family="sans-serif" font-size="10" font-weight="bold" fill="%230f172a">Address:</text><text x="35" y="122" font-family="sans-serif" font-size="9" fill="%23334155">S/O Rajesh Sharma</text><text x="35" y="137" font-family="sans-serif" font-size="9" fill="%23334155">Flat 101, Silver Oak Residency, Sector 14</text><text x="35" y="152" font-family="sans-serif" font-size="9" fill="%23334155">Gurugram, Haryana - 122001</text><text x="35" y="175" font-family="sans-serif" font-size="8" fill="%2364748b">Help: help@uidai.gov.in | Toll-Free: 1947</text><rect x="320" y="85" width="115" height="110" rx="8" fill="%23ffffff" stroke="%23cbd5e1"/><text x="377" y="135" text-anchor="middle" font-family="monospace" font-size="9" fill="%230f172a">[SECURE BARCODE]</text><text x="377" y="150" text-anchor="middle" font-family="monospace" font-size="8" fill="%2364748b">||| | |||| | |||</text><rect x="20" y="210" width="420" height="40" rx="8" fill="%23f1f5f9" stroke="%23e2e8f0"/><text x="230" y="235" text-anchor="middle" font-family="monospace" font-size="15" font-weight="bold" fill="%230f172a" letter-spacing="3">7829  4501  9234</text><text x="230" y="266" text-anchor="middle" font-family="sans-serif" font-size="8" fill="%2364748b">www.uidai.gov.in</text></svg>`;

const SAMPLE_AADHAAR_SVG = SAMPLE_AADHAAR_FRONT_SVG;

// 3. Mock PAN Card Scan SVG
const SAMPLE_PAN_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="460" height="280" viewBox="0 0 460 280"><rect width="460" height="280" rx="16" fill="%23f0fdfa" stroke="%235eead4" stroke-width="2"/><rect x="0" y="0" width="460" height="40" fill="%230f766e" rx="12"/><text x="230" y="25" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="%23ffffff">INCOME TAX DEPARTMENT - GOVT OF INDIA</text><rect x="25" y="60" width="80" height="100" rx="8" fill="%23e2e8f0"/><circle cx="65" cy="95" r="20" fill="%2394a3b8"/><path d="M42 140 C42 120 88 120 88 140 Z" fill="%2394a3b8"/><text x="120" y="80" font-family="sans-serif" font-size="10" font-weight="bold" fill="%230f766e">PERMANENT ACCOUNT NUMBER</text><text x="120" y="105" font-family="monospace" font-size="17" font-weight="bold" fill="%230f172a">ABCDE1234F</text><text x="120" y="130" font-family="sans-serif" font-size="9" fill="%2364748b">Name: PRIYA PATEL</text><text x="120" y="148" font-family="sans-serif" font-size="9" fill="%2364748b">Father's Name: D. K. PATEL</text><text x="120" y="166" font-family="sans-serif" font-size="9" fill="%2364748b">Date of Birth: 21/08/1998</text><rect x="330" y="60" width="105" height="105" rx="6" fill="%23ffffff" stroke="%2399f6e4"/><text x="382" y="115" text-anchor="middle" font-family="monospace" font-size="9" fill="%230f766e">[EMBEDDED CHIP]</text><line x1="25" y1="220" x2="160" y2="220" stroke="%23475569" stroke-width="1.5"/><text x="92" y="235" text-anchor="middle" font-family="sans-serif" font-size="8" fill="%2364748b">Signature of Cardholder</text></svg>`;

// --- INITIAL SAMPLE DATA (v5) ---
const SAMPLE_TENANTS = [
  {
    id: "t_1",
    name: "Aarav Sharma",
    room: "Room 101",
    phone: "98201 12345",
    email: "aarav.sharma@example.com",
    pin: "1234",
    rentAmount: 12000,
    maintenanceFee: 500, // Water motor & common maintenance
    deposit: 24000,
    meterNo: "MTR-101-A",
    baseReading: 1100,
    moveInDate: "2026-01-15",
    nextRentDate: "2026-12-05",
    status: "Active",
    idProof: {
      type: "Aadhaar Card",
      number: "7829 4501 9234",
      frontImage: SAMPLE_AADHAAR_FRONT_SVG,
      backImage: SAMPLE_AADHAAR_BACK_SVG,
      documentImage: SAMPLE_AADHAAR_FRONT_SVG,
      verified: true
    }
  },
  {
    id: "t_2",
    name: "Priya Patel",
    room: "Flat 202",
    phone: "98450 67890",
    email: "priya.p@example.com",
    pin: "1234",
    rentAmount: 16500,
    maintenanceFee: 500,
    deposit: 33000,
    meterNo: "MTR-202-B",
    baseReading: 2400,
    moveInDate: "2026-03-01",
    nextRentDate: "2026-12-05",
    status: "Active",
    idProof: {
      type: "PAN Card",
      number: "ABCDE1234F",
      frontImage: SAMPLE_PAN_SVG,
      backImage: SAMPLE_AADHAAR_BACK_SVG,
      documentImage: SAMPLE_PAN_SVG,
      verified: true
    }
  },
  {
    id: "t_3",
    name: "Rohan & Sneha Gupta",
    room: "Studio 304",
    phone: "97110 54321",
    email: "rohan.gupta@example.com",
    pin: "1234",
    rentAmount: 14000,
    maintenanceFee: 500,
    deposit: 28000,
    meterNo: "MTR-304-C",
    baseReading: 850,
    moveInDate: "2026-06-10",
    nextRentDate: "2026-12-10",
    status: "Active",
    idProof: {
      type: "Driving License",
      number: "DL-142021008765",
      documentImage: "",
      verified: true
    }
  },
  {
    id: "t_4",
    name: "Vikram Malhotra",
    room: "Penthouse 401",
    phone: "99000 88776",
    email: "vikram.m@example.com",
    pin: "1234",
    rentAmount: 22000,
    maintenanceFee: 750,
    deposit: 45000,
    meterNo: "MTR-401-D",
    baseReading: 3120,
    moveInDate: "2026-02-01",
    nextRentDate: "2026-11-20", // Past due for demo
    status: "Active",
    idProof: {
      type: "Passport",
      number: "Z5892014",
      documentImage: "",
      verified: false
    }
  },
  {
    id: "t_5",
    name: "Kunal Verma",
    room: "Studio 104",
    phone: "98111 22334",
    email: "kunal.verma@example.com",
    pin: "1234",
    rentAmount: 11000,
    maintenanceFee: 500,
    deposit: 22000,
    meterNo: "MTR-104-E",
    baseReading: 1500,
    moveInDate: "2026-01-10",
    nextRentDate: "2026-11-20",
    status: "Vacated",
    idProof: {
      type: "Aadhaar Card",
      number: "4412 8890 1209",
      documentImage: "",
      verified: true
    },
    clearanceRecord: {
      vacateDate: "2026-11-20",
      finalMeterReading: 1720,
      finalUnits: 45,
      finalPowerCost: 432.5,
      unpaidInvoicesTotal: 0,
      repairAmount: 1200,
      repairNotes: "Door handle replaced & wall paint touch-up",
      cleaningAmount: 800,
      cleaningNotes: "Deep bathroom and kitchen cleaning",
      totalDeductions: 2432.5,
      originalDeposit: 22000,
      netRefundAmount: 19567.5,
      settlementMode: "UPI / Bank Transfer",
      refundRef: "REF-99018241",
      clearedAt: "2026-11-20T11:30:00"
    }
  }
];

const SAMPLE_ELECTRICITY = [
  {
    id: "el_1",
    tenantId: "t_1",
    month: "2026-10",
    readingDate: "2026-10-31",
    prevReading: 1100,
    currReading: 1225,
    units: 125,
    rate: 8.5,
    fixedCharge: 50,
    totalBill: 1112.5,
    status: "Paid",
    notes: "Regular autumn consumption"
  },
  {
    id: "el_2",
    tenantId: "t_2",
    month: "2026-10",
    readingDate: "2026-10-31",
    prevReading: 2400,
    currReading: 2580,
    units: 180,
    rate: 8.5,
    fixedCharge: 50,
    totalBill: 1580,
    status: "Paid",
    notes: "AC + Geyser usage"
  },
  {
    id: "el_3",
    tenantId: "t_1",
    month: "2026-11",
    readingDate: "2026-11-20",
    prevReading: 1225,
    currReading: 1365,
    units: 140,
    rate: 8.5,
    fixedCharge: 50,
    totalBill: 1240,
    status: "Unpaid",
    notes: "Included in Nov rent invoice"
  },
  {
    id: "el_4",
    tenantId: "t_2",
    month: "2026-11",
    readingDate: "2026-11-20",
    prevReading: 2580,
    currReading: 2755,
    units: 175,
    rate: 8.5,
    fixedCharge: 50,
    totalBill: 1537.5,
    status: "Unpaid",
    notes: "Included in Nov rent invoice"
  },
  {
    id: "el_5",
    tenantId: "t_3",
    month: "2026-11",
    readingDate: "2026-11-20",
    prevReading: 850,
    currReading: 960,
    units: 110,
    rate: 8.5,
    fixedCharge: 50,
    totalBill: 985,
    status: "Paid",
    notes: "Paid directly via UPI"
  }
];

const SAMPLE_RENT = [
  {
    id: "inv_101",
    tenantId: "t_1",
    month: "2026-10",
    baseRent: 12000,
    powerBill: 1112.5,
    maintenanceFee: 500, // Water motor & common maintenance
    otherAmount: 0,
    totalDue: 13612.5,
    paidAmount: 13612.5,
    balance: 0,
    status: "Paid",
    paymentMethod: "UPI",
    paymentDate: "2026-11-02",
    notes: "Paid on time via UPI",
    meterReadingId: "el_1"
  },
  {
    id: "inv_102",
    tenantId: "t_2",
    month: "2026-10",
    baseRent: 16500,
    powerBill: 1580,
    maintenanceFee: 500,
    otherAmount: 100,
    totalDue: 18680,
    paidAmount: 18680,
    balance: 0,
    status: "Paid",
    paymentMethod: "Bank Transfer",
    paymentDate: "2026-11-04",
    notes: "Transaction ref #TX88902",
    meterReadingId: "el_2"
  },
  {
    id: "inv_103",
    tenantId: "t_1",
    month: "2026-11",
    baseRent: 12000,
    powerBill: 1240,
    maintenanceFee: 500,
    otherAmount: 0,
    totalDue: 13740,
    paidAmount: 0,
    balance: 13740,
    status: "Verification Pending",
    paymentMethod: "UPI",
    paymentDate: "",
    notes: "Submitted via Google Pay with screenshot",
    meterReadingId: "el_3",
    proof: {
      image: SAMPLE_PROOF_SVG,
      txnRef: "632901847120",
      mode: "UPI",
      submittedAt: "2026-11-22T14:30:00",
      tenantNotes: "Paid full amount via GPay to your QR code."
    }
  },
  {
    id: "inv_104",
    tenantId: "t_2",
    month: "2026-11",
    baseRent: 16500,
    powerBill: 1537.5,
    maintenanceFee: 500,
    otherAmount: 100,
    totalDue: 18637.5,
    paidAmount: 10000,
    balance: 8637.5,
    status: "Partial",
    paymentMethod: "Cash",
    paymentDate: "2026-11-21",
    notes: "Partial cash payment received",
    meterReadingId: "el_4"
  },
  {
    id: "inv_105",
    tenantId: "t_4",
    month: "2026-11",
    baseRent: 22000,
    powerBill: 0,
    maintenanceFee: 750,
    otherAmount: 250,
    totalDue: 23000,
    paidAmount: 0,
    balance: 23000,
    status: "Overdue",
    paymentMethod: "Bank Transfer",
    paymentDate: "",
    notes: "Rent reminder pending",
    meterReadingId: ""
  }
];

// App Global State
let state = {
  currentUser: { role: 'owner' },
  properties: [],
  activePropertyId: null,
  tenants: [],
  electricity: [],
  rent: [],
  settings: {}
};

// Chart instances
let revenueChartInstance = null;
let powerChartInstance = null;

// Temporary holder for file uploads (compressed Base64)
let currentUploadedImageBase64 = null;
let currentTenantIdImageBase64 = null;
let currentSignupIdImageBase64 = null;

// Active context holders
let activeViewIdTenantId = null;
let activeDossierTenantId = null;
let activeClearanceTenantId = null;

// --- INITIALIZATION ---
let lastServerSyncAt = localStorage.getItem('tp_last_sync_v5') || '';

document.addEventListener("DOMContentLoaded", () => {
  try { loadData(); } catch (error) { console.error('Data initialization failed:', error); }
  try { checkUrlParamsForDirectLogin(); } catch (error) { console.error('Login URL initialization failed:', error); }
  try { setupEventListeners(); } catch (error) { console.error('Event setup failed:', error); }
  try { applyRoleView(); } catch (error) { console.error('Role view initialization failed:', error); }
  try { renderAll(); } catch (error) { console.error('Initial render failed:', error); }
  try { if (window.lucide?.createIcons) lucide.createIcons(); } catch (error) { console.warn('Icon initialization failed:', error); }

  // Pull latest data from server immediately (so phone gets laptop's latest updates!)
  syncWithServer(false);

  // Auto-sync every 5 seconds and when returning to the tab/app
  setInterval(() => syncWithServer(true), 5000);
  window.addEventListener('focus', () => {
    syncWithServer(true);
    checkInactivity();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      syncWithServer(true);
      checkInactivity();
    }
  });

  // Inactivity & background auto-logoff listeners (2 min limit, 15s warning)
  setupInactivityMonitor();
});

const INACTIVITY_LIMIT_MS = 120 * 1000; // 2 minutes
const INACTIVITY_WARNING_MS = 15 * 1000; // 15 seconds warning
let lastActivityAt = Date.now();
let inactivityIntervalId = null;

function setupInactivityMonitor() {
  const activityEvents = ['mousedown', 'keydown', 'touchstart', 'scroll', 'input'];
  activityEvents.forEach(evt => {
    document.addEventListener(evt, () => {
      if (!state.currentUser || !state.currentUser.authenticated) return;
      const warnModal = document.getElementById('modal-inactivity-warning');
      if (warnModal && !warnModal.classList.contains('hidden')) {
        // Keep warning visible until user clicks "Stay Logged In" or "Log Off Now"
        return;
      }
      lastActivityAt = Date.now();
    }, { passive: true });
  });

  if (inactivityIntervalId) clearInterval(inactivityIntervalId);
  inactivityIntervalId = setInterval(checkInactivity, 1000);
}

function stayLoggedIn() {
  lastActivityAt = Date.now();
  closeModal('modal-inactivity-warning');
  showToast("Session extended.", "success");
}

function checkInactivity() {
  if (!state.currentUser || !state.currentUser.authenticated) {
    closeModal('modal-inactivity-warning');
    return;
  }

  const elapsed = Date.now() - lastActivityAt;
  if (elapsed >= INACTIVITY_LIMIT_MS) {
    closeModal('modal-inactivity-warning');
    handleLogout(true);
    return;
  }

  if (elapsed >= INACTIVITY_LIMIT_MS - INACTIVITY_WARNING_MS) {
    const remainingSec = Math.max(1, Math.ceil((INACTIVITY_LIMIT_MS - elapsed) / 1000));
    const secEl = document.getElementById('inactivity-countdown-sec');
    if (secEl) secEl.textContent = remainingSec;

    const warnModal = document.getElementById('modal-inactivity-warning');
    if (warnModal && warnModal.classList.contains('hidden')) {
      openModal('modal-inactivity-warning');
    }
  }
}

function loadData() {
  try {
    const rawTenants = localStorage.getItem(STORAGE_KEYS.TENANTS);
    const rawElectricity = localStorage.getItem(STORAGE_KEYS.ELECTRICITY);
    const rawRent = localStorage.getItem(STORAGE_KEYS.RENT);
    const rawSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    state.tenants = rawTenants ? JSON.parse(rawTenants) : SAMPLE_TENANTS;
    state.electricity = rawElectricity ? JSON.parse(rawElectricity) : SAMPLE_ELECTRICITY;
    state.rent = rawRent ? JSON.parse(rawRent) : SAMPLE_RENT;
    state.settings = rawSettings ? JSON.parse(rawSettings) : { ...DEFAULT_SETTINGS };

    if (!state.settings.propertyName || state.settings.propertyName === "Silver Oak Residency") {
      state.settings.propertyName = "Suryawanshi Nivas";
    }

    // Always require fresh login on page load / refresh
    sessionStorage.removeItem(STORAGE_KEYS.AUTH);
    state.currentUser = { authenticated: false, role: null, tenantId: null };

    state.tenants.forEach(t => {
      if (t.maintenanceFee === undefined) {
        t.maintenanceFee = state.settings.defaultMaintenanceFee || 500;
      }
      if (!t.idProof) {
        t.idProof = { type: "Aadhaar Card", number: "", documentImage: "", verified: false };
      }
    });

    state.rent.forEach(r => {
      if (r.maintenanceFee === undefined) {
        r.maintenanceFee = state.settings.defaultMaintenanceFee || 500;
      }
    });

    // Save locally WITHOUT overwriting the server database on initial page load
    saveData(false);
  } catch (e) {
    console.error("Error loading localStorage state:", e);
    state.tenants = SAMPLE_TENANTS;
    state.electricity = SAMPLE_ELECTRICITY;
    state.rent = SAMPLE_RENT;
    state.settings = { ...DEFAULT_SETTINGS };
    state.currentUser = { authenticated: false, role: null, tenantId: null };
  }
}


// --- MULTI-DEVICE SERVER & CLOUD SYNCHRONIZATION (MOBILE PHONE <-> PC) ---
// Optional: Paste your Firebase Realtime Database .json URL here so all devices sync automatically without entering it in Settings
const DEFAULT_CLOUD_SYNC_URL = "";

function getCloudSyncUrl() {
  return (state.settings && state.settings.cloudSyncUrl) || localStorage.getItem('tp_cloud_sync_url') || DEFAULT_CLOUD_SYNC_URL;
}

function isFirebaseRtdbUrl(url) {
  return /firebaseio\.com|firebasedatabase\.app/i.test(url || '');
}

async function syncWithServer(silent = true) {
  if (window.location.protocol === 'file:') return false;
  const cloudUrl = getCloudSyncUrl();
  const endpoint = cloudUrl
    ? `${cloudUrl}${cloudUrl.includes('?') ? '&' : '?'}t=${Date.now()}`
    : `/api/data?t=${Date.now()}`;

  try {
    const res = await fetch(endpoint, { cache: 'no-store' });
    if (!res.ok) return false;

    const serverData = await res.json();
    if (serverData === null || (serverData && serverData.exists === false)) {
      // First run on server/cloud: upload initial data once
      pushStateToServer();
      return true;
    }

    if (serverData && Array.isArray(serverData.tenants)) {
      const serverUpdatedAt = serverData.updatedAt || '';
      const hasNewerData = !lastServerSyncAt || (serverUpdatedAt && serverUpdatedAt !== lastServerSyncAt);

      if (hasNewerData || !silent) {
        state.tenants = serverData.tenants;
        state.electricity = serverData.electricity || [];
        state.rent = serverData.rent || [];
        if (serverData.settings) state.settings = serverData.settings;
        if (cloudUrl && !state.settings.cloudSyncUrl) {
          state.settings.cloudSyncUrl = cloudUrl;
        }
        if (!state.settings.propertyName || state.settings.propertyName === "Silver Oak Residency") {
          state.settings.propertyName = "Suryawanshi Nivas";
        }

        if (serverUpdatedAt) {
          lastServerSyncAt = serverUpdatedAt;
          localStorage.setItem('tp_last_sync_v5', lastServerSyncAt);
        }

        localStorage.setItem(STORAGE_KEYS.TENANTS, JSON.stringify(state.tenants));
        localStorage.setItem(STORAGE_KEYS.ELECTRICITY, JSON.stringify(state.electricity));
        localStorage.setItem(STORAGE_KEYS.RENT, JSON.stringify(state.rent));
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));

        if (!state.currentUser || !state.currentUser.authenticated) {
          populateLandingQuickLogins();
        } else {
          renderAll();
        }
        return true;
      }
    }
  } catch (err) {
    // Offline mode / static hosting without Cloud Sync URL
    if (!silent) console.log("Local sync note:", err.message);
  }
  return false;
}

async function manualSyncNow() {
  const btn = document.getElementById('sync-now-btn');
  if (btn) btn.classList.add('animate-pulse');
  const synced = await syncWithServer(false);
  if (btn) btn.classList.remove('animate-pulse');
  if (synced) {
    showToast("Synced latest data with cloud/server!", "success");
  } else {
    showToast("Add a free Firebase Cloud Sync URL in Settings (⚙️) to sync Laptop & Phone on Vercel.", "info");
  }
}

function pushStateToServer() {
  if (window.location.protocol === 'file:') return;
  try {
    const cloudUrl = getCloudSyncUrl();
    const endpoint = cloudUrl || '/api/data';
    const method = (cloudUrl && isFirebaseRtdbUrl(cloudUrl)) ? 'PUT' : 'POST';

    const nowIso = new Date().toISOString();
    lastServerSyncAt = nowIso;
    localStorage.setItem('tp_last_sync_v5', nowIso);

    const payload = {
      tenants: state.tenants,
      electricity: state.electricity,
      rent: state.rent,
      settings: state.settings,
      updatedAt: nowIso
    };
    fetch(endpoint, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(e => console.warn("Background server push note:", e));
  } catch (e) {}
}

// --- OPEN ON MOBILE PHONE MODAL & QR CODE ---

let currentMobileUrl = 'http://192.168.1.12:8080';

async function openMobileAccessModal() {
  let targetUrl = `http://${window.location.hostname || '192.168.1.12'}:8080`;

  if (window.location.protocol !== 'file:') {
    try {
      const res = await fetch('/api/info');
      if (res.ok) {
        const info = await res.json();
        if (info.networkUrl) {
          targetUrl = info.networkUrl;
        }
      }
    } catch (e) {
      // Fallback to window.location
      if (window.location.hostname && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        targetUrl = window.location.href;
      }
    }
  }

  currentMobileUrl = targetUrl;
  const urlEl = document.getElementById("mobile-wifi-url");
  if (urlEl) urlEl.textContent = targetUrl;

  const qrBox = document.getElementById("mobile-qr-box");
  if (qrBox) {
    qrBox.innerHTML = generateMobileQrSvg(targetUrl);
  }

  openModal('modal-mobile-access');
}

function copyMobileUrl() {
  const urlEl = document.getElementById("mobile-wifi-url");
  const text = urlEl ? urlEl.textContent : currentMobileUrl;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      showToast("Copied mobile address! Open Chrome or Safari on your phone.", "success");
    }).catch(() => {
      prompt("Copy this mobile URL:", text);
    });
  } else {
    prompt("Copy this mobile URL:", text);
  }
}

// High-contrast SVG QR Code generator for Mobile Phone scan
function generateMobileQrSvg(targetUrl) {
  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
      <rect width="120" height="120" rx="8" fill="#ffffff"/>
      <!-- Top-Left Finder -->
      <rect x="8" y="8" width="28" height="28" rx="4" fill="#0f172a"/>
      <rect x="12" y="12" width="20" height="20" rx="2" fill="#ffffff"/>
      <rect x="16" y="16" width="12" height="12" rx="1" fill="#0f172a"/>

      <!-- Top-Right Finder -->
      <rect x="84" y="8" width="28" height="28" rx="4" fill="#0f172a"/>
      <rect x="88" y="12" width="20" height="20" rx="2" fill="#ffffff"/>
      <rect x="92" y="16" width="12" height="12" rx="1" fill="#0f172a"/>

      <!-- Bottom-Left Finder -->
      <rect x="8" y="84" width="28" height="28" rx="4" fill="#0f172a"/>
      <rect x="12" y="88" width="20" height="20" rx="2" fill="#ffffff"/>
      <rect x="16" y="92" width="12" height="12" rx="1" fill="#0f172a"/>

      <!-- QR Pattern Elements -->
      <rect x="42" y="12" width="6" height="6" fill="#0f172a"/>
      <rect x="54" y="12" width="6" height="6" fill="#0f172a"/>
      <rect x="66" y="12" width="6" height="6" fill="#0f172a"/>

      <rect x="12" y="42" width="6" height="6" fill="#0f172a"/>
      <rect x="12" y="54" width="6" height="6" fill="#0f172a"/>
      <rect x="12" y="66" width="6" height="6" fill="#0f172a"/>

      <rect x="42" y="24" width="12" height="6" fill="#0f172a"/>
      <rect x="60" y="24" width="6" height="12" fill="#0f172a"/>
      <rect x="72" y="24" width="6" height="6" fill="#0f172a"/>

      <rect x="42" y="42" width="6" height="18" fill="#0f172a"/>
      <rect x="54" y="42" width="18" height="6" fill="#0f172a"/>
      <rect x="78" y="42" width="6" height="12" fill="#0f172a"/>
      <rect x="90" y="42" width="18" height="6" fill="#0f172a"/>

      <rect x="24" y="48" width="12" height="6" fill="#0f172a"/>
      <rect x="60" y="54" width="12" height="12" fill="#0f172a"/>
      <rect x="84" y="54" width="6" height="18" fill="#0f172a"/>
      <rect x="96" y="54" width="12" height="6" fill="#0f172a"/>

      <rect x="24" y="66" width="6" height="12" fill="#0f172a"/>
      <rect x="42" y="66" width="12" height="6" fill="#0f172a"/>
      <rect x="72" y="72" width="12" height="6" fill="#0f172a"/>
      <rect x="96" y="66" width="6" height="12" fill="#0f172a"/>

      <rect x="42" y="84" width="6" height="18" fill="#0f172a"/>
      <rect x="54" y="84" width="18" height="6" fill="#0f172a"/>
      <rect x="78" y="84" width="12" height="6" fill="#0f172a"/>
      <rect x="96" y="84" width="12" height="12" fill="#0f172a"/>

      <rect x="42" y="102" width="18" height="6" fill="#0f172a"/>
      <rect x="66" y="96" width="6" height="12" fill="#0f172a"/>
      <rect x="78" y="102" width="12" height="6" fill="#0f172a"/>

      <!-- Center Mobile Phone Badge -->
      <rect x="48" y="48" width="24" height="24" rx="5" fill="#ffffff" stroke="#059669" stroke-width="2"/>
      <rect x="56" y="52" width="8" height="14" rx="2" fill="none" stroke="#059669" stroke-width="1.5"/>
      <circle cx="60" cy="63" r="0.75" fill="#059669"/>
    </svg>
  `;
}

function saveData(shouldPushToServer = true) {
  try {
    localStorage.setItem(STORAGE_KEYS.TENANTS, JSON.stringify(state.tenants));
    localStorage.setItem(STORAGE_KEYS.ELECTRICITY, JSON.stringify(state.electricity));
    localStorage.setItem(STORAGE_KEYS.RENT, JSON.stringify(state.rent));
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
    sessionStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(state.currentUser));
    if (shouldPushToServer) {
      pushStateToServer();
    }
  } catch (e) {
    console.error("Error saving state to localStorage:", e);
    showToast("Storage quota warning. Recent changes may not persist.", "warning");
  }
}

// Check URL query parameters for 1-click tenant access (e.g. ?tenant=t_1 or ?phone=9820112345)
function checkUrlParamsForDirectLogin() {
  try {
    const params = new URLSearchParams(window.location.search);
    const directTenantId = params.get('tenant');
    const directPhone = params.get('phone');

    if (directTenantId) {
      const match = state.tenants.find(t => t.id === directTenantId);
      if (match) {
        state.currentUser = { authenticated: true, role: 'tenant', tenantId: match.id, name: match.name, room: match.room };
        saveData();
      }
    } else if (directPhone) {
      const cleanPhone = directPhone.replace(/\D/g, "");
      const match = state.tenants.find(t => (t.phone || "").replace(/\D/g, "") === cleanPhone);
      if (match) {
        state.currentUser = { authenticated: true, role: 'tenant', tenantId: match.id, name: match.name, room: match.room };
        saveData();
      }
    }
  } catch (e) {
    console.warn("Could not parse URL query parameters:", e);
  }
}

function setupEventListeners() {
  // Populate demo account quick buttons in Auth modal
  populateDemoQuickLogins();

  // Escape key closes open modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const openModals = document.querySelectorAll('[id^="modal-"]:not(.hidden)');
      openModals.forEach(m => m.classList.add('hidden'));
    }
  });
}

// --- AUTHENTICATION & ROLE SWITCHING ---

function switchAuthTab(tab) {
  const btnTenant = document.getElementById("auth-tab-btn-tenant");
  const btnSignup = document.getElementById("auth-tab-btn-signup");
  const btnOwner = document.getElementById("auth-tab-btn-owner");

  const viewTenant = document.getElementById("auth-view-tenant");
  const viewSignup = document.getElementById("auth-view-signup");
  const viewOwner = document.getElementById("auth-view-owner");

  btnTenant.className = "py-2 rounded-lg text-slate-500 hover:text-slate-800 transition flex items-center justify-center gap-1";
  btnSignup.className = "py-2 rounded-lg text-slate-500 hover:text-slate-800 transition flex items-center justify-center gap-1";
  btnOwner.className = "py-2 rounded-lg text-slate-500 hover:text-slate-800 transition flex items-center justify-center gap-1";

  viewTenant.classList.add("hidden");
  viewSignup.classList.add("hidden");
  viewOwner.classList.add("hidden");

  if (tab === 'tenant') {
    btnTenant.className = "py-2 rounded-lg bg-white text-slate-900 shadow-sm transition flex items-center justify-center gap-1";
    viewTenant.classList.remove("hidden");
  } else if (tab === 'signup') {
    btnSignup.className = "py-2 rounded-lg bg-white text-slate-900 shadow-sm transition flex items-center justify-center gap-1";
    viewSignup.classList.remove("hidden");
    const today = new Date().toISOString().split('T')[0];
    const signupMovein = document.getElementById("signup-movein");
    if (signupMovein && !signupMovein.value) {
      signupMovein.value = today;
    }
  } else if (tab === 'owner') {
    btnOwner.className = "py-2 rounded-lg bg-white text-slate-900 shadow-sm transition flex items-center justify-center gap-1";
    viewOwner.classList.remove("hidden");
  }
  lucide.createIcons();
}

// Front & Back Aadhaar Image Upload State
let currentSignupFrontImageBase64 = null;
let currentSignupBackImageBase64 = null;
let currentTenantFrontImageBase64 = null;
let currentTenantBackImageBase64 = null;

function compressImageFile(file, maxWidth, maxHeight, quality, callback) {
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      let width = img.width;
      let height = img.height;
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
      if (height > maxHeight) {
        width = Math.round((width * maxHeight) / height);
        height = maxHeight;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL('image/jpeg', quality || 0.75);
      callback(dataUrl);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function previewSignupAadhaarFront(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  compressImageFile(file, 900, 600, 0.75, function(base64) {
    currentSignupFrontImageBase64 = base64;
    const imgEl = document.getElementById("signup-front-preview-img");
    const boxEl = document.getElementById("signup-front-preview-box");
    const badgeEl = document.getElementById("signup-front-badge");
    if (imgEl && boxEl) {
      imgEl.src = base64;
      boxEl.classList.remove("hidden");
    }
    if (badgeEl) {
      badgeEl.textContent = "Uploaded ✓";
      badgeEl.className = "text-emerald-600 font-bold text-[9px]";
    }
  });
}

function previewSignupAadhaarBack(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  compressImageFile(file, 900, 600, 0.75, function(base64) {
    currentSignupBackImageBase64 = base64;
    const imgEl = document.getElementById("signup-back-preview-img");
    const boxEl = document.getElementById("signup-back-preview-box");
    const badgeEl = document.getElementById("signup-back-badge");
    if (imgEl && boxEl) {
      imgEl.src = base64;
      boxEl.classList.remove("hidden");
    }
    if (badgeEl) {
      badgeEl.textContent = "Uploaded ✓";
      badgeEl.className = "text-emerald-600 font-bold text-[9px]";
    }
  });
}

function previewTenantIdFront(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  compressImageFile(file, 900, 600, 0.75, function(base64) {
    currentTenantFrontImageBase64 = base64;
    const imgEl = document.getElementById("tenant-front-preview-img");
    const boxEl = document.getElementById("tenant-front-preview-box");
    if (imgEl && boxEl) {
      imgEl.src = base64;
      boxEl.classList.remove("hidden");
    }
  });
}

function clearTenantIdFrontImage() {
  currentTenantFrontImageBase64 = null;
  const boxEl = document.getElementById("tenant-front-preview-box");
  const fileEl = document.getElementById("tenant-id-front-file");
  if (boxEl) boxEl.classList.add("hidden");
  if (fileEl) fileEl.value = "";
}

function previewTenantIdBack(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  compressImageFile(file, 900, 600, 0.75, function(base64) {
    currentTenantBackImageBase64 = base64;
    const imgEl = document.getElementById("tenant-back-preview-img");
    const boxEl = document.getElementById("tenant-back-preview-box");
    if (imgEl && boxEl) {
      imgEl.src = base64;
      boxEl.classList.remove("hidden");
    }
  });
}

function clearTenantIdBackImage() {
  currentTenantBackImageBase64 = null;
  const boxEl = document.getElementById("tenant-back-preview-box");
  const fileEl = document.getElementById("tenant-id-back-file");
  if (boxEl) boxEl.classList.add("hidden");
  if (fileEl) fileEl.value = "";
}

// Handle Tenant Login Form (NO DEFAULT PASSWORD PREFILLED)
function handleTenantLoginForm(e) {
  e.preventDefault();
  const identEl = document.getElementById("login-tenant-identifier");
  const pinEl = document.getElementById("login-tenant-pin");
  const ident = identEl.value.trim().toLowerCase();
  const pin = pinEl.value.trim();
  const errBox = document.getElementById("login-tenant-error");

  // Wipe PIN input field immediately for security
  pinEl.value = "";

  errBox.classList.add("hidden");
  errBox.textContent = "";

  if (!pin) {
    errBox.textContent = "Please enter your 4-digit PIN.";
    errBox.classList.remove("hidden");
    return;
  }

  const cleanIdent = ident.replace(/\D/g, "");

  const tenant = state.tenants.find(t => {
    const tCleanPhone = (t.phone || "").replace(/\D/g, "");
    const tRoom = (t.room || "").toLowerCase();
    const tName = (t.name || "").toLowerCase();

    return (
      (cleanIdent && tCleanPhone === cleanIdent) ||
      tRoom === ident ||
      tRoom.includes(ident) ||
      tName === ident
    );
  });

  if (!tenant) {
    errBox.textContent = "No resident account found matching that phone number or room. Please check or register a new account.";
    errBox.classList.remove("hidden");
    return;
  }

  // Verify PIN
  const targetPin = tenant.pin || "1234";
  if (pin !== targetPin) {
    errBox.textContent = "Incorrect PIN. Please re-enter your PIN.";
    errBox.classList.remove("hidden");
    return;
  }

  // Clear identifier input upon successful authentication
  identEl.value = "";

  // Login successful
  state.currentUser = {
    authenticated: true,
    role: 'tenant',
    tenantId: tenant.id,
    name: tenant.name,
    room: tenant.room
  };

  saveData();
  closeModal('modal-auth');
  applyRoleView();
  renderAll();
  showToast(`Welcome to your personal portal, ${tenant.name}!`, "success");
}

// Handle New Tenant Self Sign-Up (with Govt ID Proof)
function handleTenantSignupForm(e) {
  e.preventDefault();
  try {
    const nameEl = document.getElementById("signup-name");
    const roomEl = document.getElementById("signup-room");
    const phoneEl = document.getElementById("signup-phone");
    const pinEl = document.getElementById("signup-pin");
    const rentEl = document.getElementById("signup-rent");
    const moveinEl = document.getElementById("signup-movein");
    const errBox = document.getElementById("signup-error-box");
    const aadhaarNumEl = document.getElementById("signup-aadhaar-number");

    errBox.classList.add("hidden");
    errBox.textContent = "";

    const name = nameEl.value.trim();
    const room = roomEl.value.trim();
    const phone = phoneEl.value.trim();
    const pin = pinEl.value.trim();
    const rent = Number(rentEl.value) || 0;
    const movein = moveinEl.value || new Date().toISOString().split('T')[0];
    const aadhaarNum = aadhaarNumEl ? aadhaarNumEl.value.trim() : "";

    // Clear PIN immediately from DOM for security
    pinEl.value = "";

    if (!name || !room || !phone) {
      errBox.textContent = "Please enter your Name, Room / Unit #, and Phone Number.";
      errBox.classList.remove("hidden");
      return;
    }

    if (!pin || pin.length < 4) {
      errBox.textContent = "Please enter a secure 4-digit PIN for your account.";
      errBox.classList.remove("hidden");
      return;
    }

    // Compulsory 12-digit Aadhaar Number verification
    const cleanAadhaar = aadhaarNum.replace(/\D/g, "");
    if (!cleanAadhaar || cleanAadhaar.length !== 12) {
      errBox.textContent = "COMPULSORY REQUIREMENT: Please enter a valid 12-digit Aadhaar Card number (e.g. 7829 4501 9234).";
      errBox.classList.remove("hidden");
      return;
    }

    // Compulsory Aadhaar Front Photo
    if (!currentSignupFrontImageBase64) {
      errBox.textContent = "COMPULSORY REQUIREMENT: Front photo of your Aadhaar card is required. Please upload the front side.";
      errBox.classList.remove("hidden");
      return;
    }

    // Compulsory Aadhaar Back Photo
    if (!currentSignupBackImageBase64) {
      errBox.textContent = "COMPULSORY REQUIREMENT: Back photo (address side) of your Aadhaar card is required. Please upload the back side.";
      errBox.classList.remove("hidden");
      return;
    }

    // Check duplicate phone
    const cleanPhone = phone.replace(/\D/g, "");
    const exists = state.tenants.some(t => (t.phone || "").replace(/\D/g, "") === cleanPhone);
    if (exists) {
      errBox.textContent = "An account with this phone number already exists. Please log in using the Tenant Login tab.";
      errBox.classList.remove("hidden");
      return;
    }

    // Next rent cycle defaults to 1 month from move-in
    const moveInDateObj = new Date(movein);
    const nextDueDate = new Date(moveInDateObj.setMonth(moveInDateObj.getMonth() + 1)).toISOString().split('T')[0];

    const newId = "t_" + Date.now();
    const newTenant = {
      id: newId,
      name: name,
      room: room,
      phone: phone,
      email: "",
      pin: pin,
      rentAmount: rent,
      maintenanceFee: state.settings.defaultMaintenanceFee || 500,
      deposit: rent * 2,
      meterNo: "MTR-" + room.replace(/\s+/g, "-"),
      baseReading: 0,
      moveInDate: movein,
      nextRentDate: nextDueDate,
      status: "Active",
      idProof: {
        type: "Aadhaar Card",
        number: aadhaarNum,
        frontImage: currentSignupFrontImageBase64,
        backImage: currentSignupBackImageBase64,
        documentImage: currentSignupFrontImageBase64,
        verified: false
      }
    };

    state.tenants.push(newTenant);

    // Auto-create initial rent invoice
    const currentMonth = new Date().toISOString().slice(0, 7);
    const initInvoice = {
      id: "inv_" + (100 + state.rent.length + 1),
      tenantId: newId,
      month: currentMonth,
      baseRent: rent,
      powerBill: 0,
      maintenanceFee: state.settings.defaultMaintenanceFee || 500,
      otherAmount: 0,
      totalDue: rent + (state.settings.defaultMaintenanceFee || 500),
      paidAmount: 0,
      balance: rent + (state.settings.defaultMaintenanceFee || 500),
      status: "Pending",
      paymentMethod: "UPI",
      paymentDate: "",
      notes: "First month rent & maintenance statement"
    };
    state.rent.push(initInvoice);

    // Auto-login into personal portal
    state.currentUser = {
      role: 'tenant',
      tenantId: newTenant.id,
      name: newTenant.name,
      room: newTenant.room
    };

    saveData();
    currentSignupFrontImageBase64 = null;
    currentSignupBackImageBase64 = null;
    closeModal('modal-auth');
    applyRoleView();
    renderAll();
    showToast(`Account created with verified Aadhaar registration! Welcome, ${newTenant.name}.`, "success");
  } catch (err) {
    console.error("Error signing up tenant:", err);
    showToast("Failed to create account. Please check the fields and try again.", "error");
  }
}

// Handle Owner Login Form (NO DEFAULT PASSWORD PREFILLED)
function handleOwnerLoginForm(e) {
  e.preventDefault();
  const pinEl = document.getElementById("login-owner-pin");
  const pin = pinEl.value.trim();
  const errBox = document.getElementById("login-owner-error");

  // Wipe PIN input field immediately
  pinEl.value = "";

  errBox.classList.add("hidden");
  errBox.textContent = "";

  if (!pin) {
    errBox.textContent = "Please enter the Owner Master Passcode / PIN.";
    errBox.classList.remove("hidden");
    return;
  }

  const masterPin = state.settings.ownerPin || "8888";
  if (pin !== masterPin) {
    errBox.textContent = "Incorrect Owner Master PIN. Please check and try again.";
    errBox.classList.remove("hidden");
    return;
  }

  state.currentUser = {
    authenticated: true,
    role: 'owner',
    tenantId: null,
    name: 'Property Owner / Manager',
    room: 'All Units'
  };

  saveData();
  closeModal('modal-auth');
  applyRoleView();
  renderAll();
  showToast("Owner authentication successful. Full administrative access unlocked.", "success");
}

// 1-Click quick login as a specific tenant (for testing or switching)
function quickLoginTenant(tenantId) {
  const tenant = state.tenants.find(t => t.id === tenantId);
  if (!tenant) return;

  state.currentUser = {
    authenticated: true,
    role: 'tenant',
    tenantId: tenant.id,
    name: tenant.name,
    room: tenant.room
  };

  saveData();
  applyRoleView();
  renderAll();
  showToast(`Switched view to Tenant Portal: ${tenant.name} (${tenant.room})`, "info");
}

function wipeAllAuthFields() {
  const fields = [
    'login-tenant-pin', 'login-tenant-identifier', 'login-owner-pin', 'signup-pin', 'tenant-pin',
    'landing-tenant-pin', 'landing-tenant-identifier', 'landing-owner-pin', 'lsignup-pin'
  ];
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
}

function handleLogout(dueToInactivity = false) {
  closeModal('modal-inactivity-warning');
  state.currentUser = {
    authenticated: false,
    role: null,
    tenantId: null
  };
  sessionStorage.removeItem(STORAGE_KEYS.AUTH);
  wipeAllAuthFields();
  saveData(false);
  applyRoleView();
  renderAll();
  if (dueToInactivity) {
    showToast("Logged off automatically after 2 minutes of inactivity.", "warning");
  } else {
    showToast("Signed out. Please log in to view data.", "info");
  }
}

// Fill registered residents into demo buttons (without prefilling their passwords)
function populateDemoQuickLogins() {
  const container = document.getElementById("demo-tenant-quick-buttons");
  if (!container) return;

  if (state.tenants.length === 0) {
    container.innerHTML = `<span class="text-[11px] text-slate-400">No tenants registered yet.</span>`;
    return;
  }

  container.innerHTML = state.tenants.slice(0, 5).map(t => `
    <button type="button" onclick="selectDemoTenant('${t.phone}', '${t.room}')" class="px-2.5 py-1 text-[11px] font-semibold bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 text-slate-700 rounded-lg transition flex items-center gap-1 shadow-2xs">
      <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
      ${t.name.split(" ")[0]} (${t.room})
    </button>
  `).join("");
}

function selectDemoTenant(phone, room) {
  const identInput = document.getElementById("login-tenant-identifier");
  const pinInput = document.getElementById("login-tenant-pin");
  if (identInput) {
    identInput.value = phone || room;
  }
  if (pinInput) {
    pinInput.value = "";
    pinInput.focus();
  }
  showToast(`Selected ${room}. Please enter your 4-digit PIN.`, "info");
}

// Copy direct portal link for tenant
function copyTenantLink(tenantId) {
  const tenant = state.tenants.find(t => t.id === tenantId);
  if (!tenant) return;

  const url = `${window.location.origin}${window.location.pathname}?tenant=${tenant.id}`;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(url)
      .then(() => showToast(`Tenant Portal link copied for ${tenant.name}!`, "success"))
      .catch(() => fallbackCopy(url, tenant.name));
  } else {
    fallbackCopy(url, tenant.name);
  }
}

function fallbackCopy(text, tenantName) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
  showToast(`Tenant Portal link copied for ${tenantName}!`, "success");
}

// --- RENT REMINDERS (WHATSAPP & SMS) ---

let activeReminderInvoiceId = null;

function openReminderModal(invoiceId) {
  const inv = state.rent.find(r => r.id === invoiceId);
  if (!inv) return;

  const tenant = state.tenants.find(t => t.id === inv.tenantId);
  if (!tenant) return;

  activeReminderInvoiceId = invoiceId;

  const curr = state.settings.currency || "₹";
  const propName = state.settings.propertyName || "Silver Oak Residency";
  const ownerPhone = state.settings.ownerPhone || "+91 98765 43210";
  const tenantPortalLink = `${window.location.origin}${window.location.pathname}?tenant=${tenant.id}`;

  const countdown = calculateNextRentCountdown(tenant.nextRentDate);

  document.getElementById("remind-tenant-name").textContent = `${tenant.name} (${tenant.room})`;
  document.getElementById("remind-tenant-phone").textContent = tenant.phone || "No phone recorded";
  document.getElementById("remind-total-due").textContent = `${curr}${formatNumber(inv.totalDue)}`;
  document.getElementById("remind-base-rent").textContent = `${curr}${formatNumber(inv.baseRent)}`;
  document.getElementById("remind-power-bill").textContent = `${curr}${formatNumber(inv.powerBill || 0)}`;
  document.getElementById("remind-maintenance-bill").textContent = `${curr}${formatNumber(inv.maintenanceFee || 0)}`;

  const badge = document.getElementById("remind-due-days-badge");
  badge.textContent = countdown.text;
  badge.className = `inline-block mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold border ${countdown.color}`;

  // Compose professional reminder text with maintenance & electricity breakdown
  const msgText = 
`Dear ${tenant.name},

Friendly reminder regarding your monthly rent & utility dues for ${propName} (${tenant.room}) for ${inv.month}:

📋 BILL BREAKDOWN:
• Monthly Room Rent: ${curr}${formatNumber(inv.baseRent)}
• Electricity Sub-Meter: ${curr}${formatNumber(inv.powerBill || 0)}
• Water Motor & Common Maintenance: ${curr}${formatNumber(inv.maintenanceFee || 0)}
${inv.otherAmount ? `• Adjustments / Other: ${curr}${formatNumber(inv.otherAmount)}\n` : ''}--------------------------------
💰 TOTAL AMOUNT DUE: ${curr}${formatNumber(inv.totalDue)}
🗓️ Due Date Status: ${countdown.text} (Next Due: ${tenant.nextRentDate || 'Immediate'})

💳 PAYMENT DETAILS:
UPI ID: silveroak.owner@okhdfcbank
Owner Contact: ${ownerPhone}

Kindly pay and upload your payment screenshot proof here:
🔗 ${tenantPortalLink}

Thank you!
${propName} Management`;

  document.getElementById("remind-message-text").value = msgText;
  openModal('modal-reminder');
}

function dispatchWhatsAppReminder() {
  const inv = state.rent.find(r => r.id === activeReminderInvoiceId);
  if (!inv) return;
  const tenant = state.tenants.find(t => t.id === inv.tenantId);
  if (!tenant || !tenant.phone) {
    showToast("Tenant phone number is missing.", "error");
    return;
  }

  const rawPhone = tenant.phone.replace(/\D/g, "");
  const formattedPhone = rawPhone.length === 10 ? "91" + rawPhone : rawPhone;
  const message = encodeURIComponent(document.getElementById("remind-message-text").value);

  const whatsappUrl = `https://wa.me/${formattedPhone}?text=${message}`;
  window.open(whatsappUrl, "_blank");
  showToast("Opening WhatsApp Web / App...", "info");
}

function dispatchSmsReminder() {
  const inv = state.rent.find(r => r.id === activeReminderInvoiceId);
  if (!inv) return;
  const tenant = state.tenants.find(t => t.id === inv.tenantId);
  if (!tenant || !tenant.phone) {
    showToast("Tenant phone number is missing.", "error");
    return;
  }

  const rawPhone = tenant.phone.replace(/\D/g, "");
  const message = encodeURIComponent(document.getElementById("remind-message-text").value);

  // Standard SMS URI format
  const smsUrl = `sms:${rawPhone}?body=${message}`;
  window.location.href = smsUrl;
  showToast("Triggering native messaging app (SMS)...", "info");
}

function copyReminderText() {
  const text = document.getElementById("remind-message-text").value;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text)
      .then(() => showToast("Reminder message copied to clipboard!", "success"))
      .catch(() => fallbackCopy(text, "Reminder"));
  } else {
    fallbackCopy(text, "Reminder");
  }
}

// --- SURYAWANSHI NIVAS LOGIN LANDING PAGE & AADHAAR UPLOAD ---

let landingSignupFrontImageBase64 = null;
let landingSignupBackImageBase64 = null;

function switchLandingTab(tab) {
  const tabs = ['tenant', 'signup', 'owner'];
  tabs.forEach(t => {
    const btn = document.getElementById(`landing-tab-btn-${t}`);
    const view = document.getElementById(`landing-view-${t}`);
    if (btn) {
      btn.className = (t === tab)
        ? 'py-2 rounded-lg bg-white text-slate-900 shadow-sm transition flex items-center justify-center gap-1'
        : 'py-2 rounded-lg text-slate-500 hover:text-slate-800 transition flex items-center justify-center gap-1';
    }
    if (view) {
      view.classList.toggle('hidden', t !== tab);
    }
  });
  if (tab === 'signup') {
    const movein = document.getElementById('lsignup-movein');
    if (movein && !movein.value) movein.value = new Date().toISOString().split('T')[0];
  }
  if (window.lucide?.createIcons) lucide.createIcons();
}

function populateLandingQuickLogins() {
  const container = document.getElementById('landing-tenant-quick-buttons');
  if (!container) return;
  if (state.tenants.length === 0) {
    container.innerHTML = `<span class="text-[11px] text-slate-400">No tenants registered yet.</span>`;
    return;
  }
  container.innerHTML = state.tenants.slice(0, 6).map(t => `
    <button type="button" onclick="selectLandingTenant('${t.phone}', '${t.room}')" class="px-2.5 py-1 text-[11px] font-semibold bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 text-slate-700 rounded-lg transition flex items-center gap-1">
      <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
      ${t.name.split(" ")[0]} (${t.room})
    </button>
  `).join('');
}

function selectLandingTenant(phone, room) {
  const identEl = document.getElementById('landing-tenant-identifier');
  const pinEl = document.getElementById('landing-tenant-pin');
  if (identEl) identEl.value = phone || room;
  if (pinEl) {
    pinEl.value = '';
    pinEl.focus();
  }
  showToast(`Selected ${room}. Enter your 4-digit PIN to sign in.`, 'info');
}

function handleLandingTenantLogin(e) {
  e.preventDefault();
  const identEl = document.getElementById('landing-tenant-identifier');
  const pinEl = document.getElementById('landing-tenant-pin');
  const errBox = document.getElementById('landing-tenant-error');

  const ident = (identEl.value || '').trim().toLowerCase();
  const cleanIdentPhone = ident.replace(/\D/g, '');
  const pin = (pinEl.value || '').trim();
  pinEl.value = '';

  errBox.classList.add('hidden');
  errBox.textContent = '';

  const tenant = state.tenants.find(t => {
    const tPhone = (t.phone || '').replace(/\D/g, '');
    const tRoom = (t.room || '').toLowerCase();
    return (cleanIdentPhone && tPhone === cleanIdentPhone) || tRoom === ident;
  });

  if (!tenant || String(tenant.pin || '') !== pin) {
    errBox.textContent = 'Invalid Mobile/Room or 4-digit PIN. Please check and try again.';
    errBox.classList.remove('hidden');
    return;
  }

  state.currentUser = {
    authenticated: true,
    role: 'tenant',
    tenantId: tenant.id,
    name: tenant.name,
    room: tenant.room
  };
  saveData();
  applyRoleView();
  renderAll();
  showToast(`Welcome to Suryawanshi Nivas, ${tenant.name}!`, 'success');
}

function handleLandingOwnerLogin(e) {
  e.preventDefault();
  const pinEl = document.getElementById('landing-owner-pin');
  const errBox = document.getElementById('landing-owner-error');
  const pin = (pinEl.value || '').trim();
  pinEl.value = '';

  errBox.classList.add('hidden');
  errBox.textContent = '';

  const masterPin = state.settings.ownerPin || '8888';
  if (!pin || pin !== masterPin) {
    errBox.textContent = 'Incorrect Owner Master PIN. Please check and try again.';
    errBox.classList.remove('hidden');
    return;
  }

  state.currentUser = {
    authenticated: true,
    role: 'owner',
    tenantId: null,
    name: 'Property Owner / Manager',
    room: 'All Units'
  };
  saveData();
  applyRoleView();
  renderAll();
  showToast('Owner login successful. Welcome to Suryawanshi Nivas!', 'success');
}

function previewLandingAadhaarFront(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  compressImageFile(file, 900, 600, 0.75, function(base64) {
    landingSignupFrontImageBase64 = base64;
    const imgEl = document.getElementById('lsignup-front-preview-img');
    const boxEl = document.getElementById('lsignup-front-preview-box');
    const badgeEl = document.getElementById('lsignup-front-badge');
    if (imgEl && boxEl) {
      imgEl.src = base64;
      boxEl.classList.remove('hidden');
    }
    if (badgeEl) {
      badgeEl.textContent = 'Uploaded ✓';
      badgeEl.className = 'text-emerald-600 font-bold text-[9px]';
    }
  });
}

function previewLandingAadhaarBack(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  compressImageFile(file, 900, 600, 0.75, function(base64) {
    landingSignupBackImageBase64 = base64;
    const imgEl = document.getElementById('lsignup-back-preview-img');
    const boxEl = document.getElementById('lsignup-back-preview-box');
    const badgeEl = document.getElementById('lsignup-back-badge');
    if (imgEl && boxEl) {
      imgEl.src = base64;
      boxEl.classList.remove('hidden');
    }
    if (badgeEl) {
      badgeEl.textContent = 'Uploaded ✓';
      badgeEl.className = 'text-emerald-600 font-bold text-[9px]';
    }
  });
}

function handleLandingSignupForm(e) {
  e.preventDefault();
  const name = document.getElementById('lsignup-name').value.trim();
  const room = document.getElementById('lsignup-room').value.trim();
  const phone = document.getElementById('lsignup-phone').value.trim();
  const pinEl = document.getElementById('lsignup-pin');
  const pin = pinEl.value.trim();
  const rent = Number(document.getElementById('lsignup-rent').value) || 0;
  const movein = document.getElementById('lsignup-movein').value || new Date().toISOString().split('T')[0];
  const aadhaarNum = document.getElementById('lsignup-aadhaar-number').value.trim();
  const errBox = document.getElementById('lsignup-error-box');
  pinEl.value = '';

  errBox.classList.add('hidden');
  errBox.textContent = '';

  const cleanAadhaar = aadhaarNum.replace(/\D/g, '');
  if (!cleanAadhaar || cleanAadhaar.length !== 12) {
    errBox.textContent = 'Please enter a valid 12-digit Aadhaar Card number.';
    errBox.classList.remove('hidden');
    return;
  }
  if (!landingSignupFrontImageBase64) {
    errBox.textContent = 'Please upload the Front photo of your Aadhaar card using Add or Camera.';
    errBox.classList.remove('hidden');
    return;
  }
  if (!landingSignupBackImageBase64) {
    errBox.textContent = 'Please upload the Back photo of your Aadhaar card using Add or Camera.';
    errBox.classList.remove('hidden');
    return;
  }

  const nextDue = new Date(movein);
  nextDue.setDate(nextDue.getDate() + 30);

  const newTenant = {
    id: `t_${Date.now()}`,
    name,
    room,
    phone,
    email: '',
    pin,
    rentAmount: rent,
    maintenanceFee: state.settings.defaultMaintenanceFee || 500,
    deposit: rent * 2,
    meterNo: `MTR-${room.replace(/\s+/g, '')}`,
    baseReading: 0,
    moveInDate: movein,
    nextRentDate: nextDue.toISOString().split('T')[0],
    status: 'Active',
    idProof: {
      type: 'Aadhaar Card',
      number: aadhaarNum,
      frontImage: landingSignupFrontImageBase64,
      backImage: landingSignupBackImageBase64,
      documentImage: landingSignupFrontImageBase64,
      verified: false
    }
  };

  state.tenants.push(newTenant);
  state.currentUser = {
    authenticated: true,
    role: 'tenant',
    tenantId: newTenant.id,
    name: newTenant.name,
    room: newTenant.room
  };

  landingSignupFrontImageBase64 = null;
  landingSignupBackImageBase64 = null;
  saveData();
  applyRoleView();
  renderAll();
  showToast(`Welcome to Suryawanshi Nivas, ${newTenant.name}!`, 'success');
}

function uploadTenantPortalAadhaar(side, event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const tenant = state.tenants.find(t => t.id === state.currentUser.tenantId);
  if (!tenant) return;

  compressImageFile(file, 900, 600, 0.75, function(base64) {
    if (!tenant.idProof) {
      tenant.idProof = { type: 'Aadhaar Card', number: '', frontImage: '', backImage: '', documentImage: '', verified: false };
    }
    if (side === 'front') {
      tenant.idProof.frontImage = base64;
      tenant.idProof.documentImage = base64;
    } else {
      tenant.idProof.backImage = base64;
    }
    tenant.idProof.verified = false;
    saveData();
    renderTenantPortal();
    showToast(`Aadhaar ${side === 'front' ? 'Front' : 'Back'} photo uploaded successfully!`, 'success');
  });
}

// --- ROLE-BASED UI MANAGEMENT ---

function applyRoleView() {
  const landingEl = document.getElementById("landing-page");
  const headerEl = document.getElementById("app-header");
  const mainEl = document.getElementById("app-main");

  if (!state.currentUser || !state.currentUser.authenticated) {
    if (landingEl) landingEl.classList.remove("hidden");
    if (headerEl) headerEl.classList.add("hidden");
    if (mainEl) mainEl.classList.add("hidden");
    populateLandingQuickLogins();
    if (window.lucide?.createIcons) lucide.createIcons();
    return;
  }

  if (landingEl) landingEl.classList.add("hidden");
  if (headerEl) headerEl.classList.remove("hidden");
  if (mainEl) mainEl.classList.remove("hidden");
  lastActivityAt = Date.now();

  const isOwner = state.currentUser.role === 'owner';
  const roleBadge = document.getElementById("role-indicator-badge");
  const switchBtnText = document.getElementById("role-switch-btn-text");
  const ownerActions = document.getElementById("owner-header-actions");
  const navOwnerTabs = document.getElementById("nav-owner-tabs");
  const navTenantTabs = document.getElementById("nav-tenant-tabs");

  if (isOwner) {
    roleBadge.textContent = "👑 Owner View";
    roleBadge.className = "px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-purple-100 text-purple-700 border border-purple-200";
    switchBtnText.textContent = "Switch to Tenant View";
    if (ownerActions) ownerActions.classList.remove("hidden");
    if (navOwnerTabs) navOwnerTabs.classList.remove("hidden");
    if (navTenantTabs) navTenantTabs.classList.add("hidden");

    // Hide tenant portal tab, show dashboard
    switchTab('dashboard');
  } else {
    const tenant = state.tenants.find(t => t.id === state.currentUser.tenantId) || { name: "Tenant", room: "Resident" };
    roleBadge.textContent = `👤 ${tenant.room} (${tenant.name.split(" ")[0]})`;
    roleBadge.className = "px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200";
    switchBtnText.textContent = "Switch to Owner";
    if (ownerActions) ownerActions.classList.add("hidden");
    if (navOwnerTabs) navOwnerTabs.classList.add("hidden");
    if (navTenantTabs) navTenantTabs.classList.remove("hidden");

    // Switch to tenant portal
    switchTab('tenant-portal');
  }
  lucide.createIcons();
}

// --- RENDER FUNCTIONS ---

function renderAll() {
  if (!state.currentUser || !state.currentUser.authenticated) {
    try { populateLandingQuickLogins(); } catch (error) { console.error('Render failure (landing page):', error); }
    try { if (window.lucide?.createIcons) lucide.createIcons(); } catch (error) { console.warn('Icon rendering failed:', error); }
    return;
  }

  // Run each renderer independently so one broken widget doesn't blank the rest of the app.
  const tasks = [
    ['currency displays', updateCurrencyDisplays],
    ['dashboard', renderDashboard],
    ['tenant directory', renderTenants],
    ['electricity table', renderElectricityTable],
    ['rent ledger', renderRentLedger],
    ['dropdowns', populateDropdowns],
    ['month filter', populateMonthFilter],
    ['quick calculator', updateQuickCalc]
  ];
  tasks.forEach(([name, fn]) => {
    try { fn(); } catch (error) { console.error(`Render failure (${name}):`, error); }
  });
  if (state.currentUser.role === 'tenant') {
    try { renderTenantPortal(); } catch (error) { console.error('Render failure (tenant portal):', error); }
  }
  try { if (window.lucide?.createIcons) lucide.createIcons(); } catch (error) { console.warn('Icon rendering failed:', error); }
}

function updateCurrencyDisplays() {
  const curr = state.settings.currency || "₹";
  document.querySelectorAll(".currency-symbol").forEach(el => el.textContent = curr);
  const headerProp = document.getElementById("header-property-name");
  if (headerProp) headerProp.textContent = state.settings.propertyName || "Silver Oak Residency";
  const rateVal = document.getElementById("banner-rate-val");
  if (rateVal) rateVal.textContent = state.settings.defaultRate || 8.5;
}

// Compute days until next rent due date
function calculateNextRentCountdown(nextRentDateStr) {
  if (!nextRentDateStr) return { days: 0, text: "No due date set", color: "text-slate-400 bg-slate-50 border-slate-200" };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const due = new Date(nextRentDateStr);
  due.setHours(0, 0, 0, 0);

  const diffTime = due - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    const overdue = Math.abs(diffDays);
    return { days: diffDays, text: `Overdue by ${overdue} day${overdue > 1 ? 's' : ''}`, color: "text-rose-700 bg-rose-50 border-rose-200 font-bold" };
  } else if (diffDays === 0) {
    return { days: 0, text: "Due Today", color: "text-amber-800 bg-amber-50 border-amber-200 font-bold" };
  } else if (diffDays <= 5) {
    return { days: diffDays, text: `Due in ${diffDays} day${diffDays > 1 ? 's' : ''}`, color: "text-amber-700 bg-amber-50 border-amber-200" };
  } else {
    return { days: diffDays, text: `Due in ${diffDays} days`, color: "text-emerald-700 bg-emerald-50 border-emerald-200" };
  }
}

// Helper: Mask ID Number for Privacy (e.g. 7829 4501 9234 -> •••• 9234)
function maskIdNumber(idStr) {
  if (!idStr) return "Not Recorded";
  const clean = idStr.replace(/\s+/g, "");
  if (clean.length <= 4) return clean;
  return `•••• ${clean.slice(-4)}`;
}

// Render Dashboard
function renderDashboard() {
  const curr = state.settings.currency || "₹";

  const pendingProofs = state.rent.filter(r => r.status === "Verification Pending");
  const alertEl = document.getElementById("proof-verification-alert");
  const alertText = document.getElementById("proof-alert-text");
  const tabBadge = document.getElementById("tab-proofs-pending-count");

  if (pendingProofs.length > 0) {
    alertEl.classList.remove("hidden");
    alertText.textContent = `${pendingProofs.length} tenant${pendingProofs.length > 1 ? 's have' : ' has'} submitted UPI/bank payment screenshot proof awaiting owner review.`;
    if (tabBadge) {
      tabBadge.textContent = `${pendingProofs.length} Proof${pendingProofs.length > 1 ? 's' : ''}`;
      tabBadge.classList.remove("hidden");
    }
  } else {
    alertEl.classList.add("hidden");
    if (tabBadge) tabBadge.classList.add("hidden");
  }

  // Calculate KPIs
  const currentMonth = new Date().toISOString().slice(0, 7);
  const thisMonthInvoices = state.rent.filter(r => r.month === currentMonth);

  const collectedMonth = thisMonthInvoices.reduce((sum, r) => sum + (Number(r.paidAmount) || 0), 0);
  const totalPendingBalance = state.rent.reduce((sum, r) => sum + (Number(r.balance) || 0), 0);
  const unpaidCount = state.rent.filter(r => r.balance > 0).length;

  const totalUnitsThisMonth = state.electricity
    .filter(e => e.month === currentMonth)
    .reduce((sum, e) => sum + (Number(e.units) || 0), 0);

  const totalPowerCost = state.electricity
    .filter(e => e.month === currentMonth)
    .reduce((sum, e) => sum + (Number(e.totalBill) || 0), 0);

  const activeTenants = state.tenants.filter(t => t.status === "Active");

  // Nearest next rent due date
  let minDays = Infinity;
  activeTenants.forEach(t => {
    if (t.nextRentDate) {
      const c = calculateNextRentCountdown(t.nextRentDate);
      if (c.days >= 0 && c.days < minDays) {
        minDays = c.days;
      }
    }
  });

  document.getElementById("kpi-collected-amount").textContent = formatNumber(collectedMonth);
  document.getElementById("kpi-collected-sub").innerHTML = `<i data-lucide="check-circle" class="w-3.5 h-3.5"></i> ${thisMonthInvoices.filter(r => r.status === 'Paid').length} Invoices Paid this month`;

  document.getElementById("kpi-pending-amount").textContent = formatNumber(totalPendingBalance);
  document.getElementById("kpi-pending-sub").innerHTML = `<i data-lucide="alert-circle" class="w-3.5 h-3.5"></i> ${unpaidCount} Unpaid Statement${unpaidCount !== 1 ? 's' : ''}`;

  document.getElementById("kpi-power-units").textContent = formatNumber(totalUnitsThisMonth);
  document.getElementById("kpi-power-cost").textContent = formatNumber(totalPowerCost);

  document.getElementById("kpi-active-tenants").textContent = activeTenants.length;
  document.getElementById("tab-tenant-count").textContent = state.tenants.length;
  document.getElementById("kpi-next-due-days").textContent = minDays !== Infinity ? `${minDays}d` : "--";

  // Render Overdue & Pending Table in Dashboard
  const overdueTbody = document.getElementById("dashboard-overdue-tbody");
  if (overdueTbody) {
    const overdueOrPending = state.rent
      .filter(r => r.status === 'Overdue' || r.status === 'Pending' || r.status === 'Verification Pending' || r.status === 'Partial')
      .slice(0, 5);

    if (overdueOrPending.length === 0) {
      overdueTbody.innerHTML = `<tr><td colspan="7" class="text-center py-6 text-slate-400">All tenant rents & utility bills are up to date! 🎉</td></tr>`;
    } else {
      overdueTbody.innerHTML = overdueOrPending.map(r => {
        const tenant = state.tenants.find(t => t.id === r.tenantId) || { name: "Unknown", room: "N/A" };
        const countdown = calculateNextRentCountdown(tenant.nextRentDate);

        let statusBadge = "badge-pending";
        if (r.status === "Overdue") statusBadge = "badge-overdue";
        else if (r.status === "Verification Pending") statusBadge = "badge-verification";
        else if (r.status === "Partial") statusBadge = "badge-partial";

        const actionBtn = r.status === "Verification Pending" ? `
          <button onclick="openReviewProofModal('${r.id}')" class="px-2.5 py-1 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm transition flex items-center gap-1">
            <i data-lucide="eye" class="w-3.5 h-3.5"></i> Review Proof
          </button>
        ` : `
          <button onclick="openReminderModal('${r.id}')" class="px-2.5 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition flex items-center gap-1">
            <i data-lucide="message-circle" class="w-3.5 h-3.5"></i> Remind (WA / SMS)
          </button>
        `;

        return `
          <tr class="hover:bg-slate-50/80 transition">
            <td class="py-3 px-4 font-bold text-slate-900">
              <div>${tenant.name}</div>
              <div class="text-[11px] text-slate-400">${tenant.room}</div>
            </td>
            <td class="py-3 px-4 font-medium text-slate-700">${r.month}</td>
            <td class="py-3 px-4">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${countdown.color}">
                ${countdown.text}
              </span>
            </td>
            <td class="py-3 px-4 text-slate-500 text-[11px]">
              Rent: ${curr}${formatNumber(r.baseRent)} | Pwr: ${curr}${formatNumber(r.powerBill || 0)} | Maint: ${curr}${formatNumber(r.maintenanceFee || 0)}
            </td>
            <td class="py-3 px-4 font-black text-slate-900">${curr}${formatNumber(r.totalDue)}</td>
            <td class="py-3 px-4">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusBadge}">
                ${r.status}
              </span>
            </td>
            <td class="py-3 px-4 text-right">${actionBtn}</td>
          </tr>
        `;
      }).join("");
    }
  }

  renderCharts();
}

// Render Tenants Directory (with Govt ID Proof, Status Filtering & Move-Out Clearance)
function renderTenants() {
  const tbody = document.getElementById("tenant-table-body");
  if (!tbody) return;

  const searchTerm = (document.getElementById("tenant-search")?.value || "").toLowerCase();
  const statusFilter = document.getElementById("filter-tenant-status")?.value || "all";
  const curr = state.settings.currency || "₹";

  let filtered = state.tenants.filter(t => 
    t.name.toLowerCase().includes(searchTerm) || 
    t.room.toLowerCase().includes(searchTerm) ||
    (t.phone && t.phone.toLowerCase().includes(searchTerm)) ||
    (t.idProof?.number && t.idProof.number.toLowerCase().includes(searchTerm)) ||
    (t.meterNo && t.meterNo.toLowerCase().includes(searchTerm))
  );

  if (statusFilter !== "all") {
    filtered = filtered.filter(t => t.status === statusFilter);
  }

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" class="text-center py-8 text-slate-400">No tenants found matching criteria.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(t => {
    let statusBg = "badge-pending";
    if (t.status === "Active") statusBg = "badge-paid";
    else if (t.status === "Vacated") statusBg = "badge-vacated";
    else if (t.status === "Notice Period") statusBg = "badge-partial";

    const countdown = calculateNextRentCountdown(t.nextRentDate);
    const tenantInv = state.rent.find(r => r.tenantId === t.id && (r.status === 'Overdue' || r.status === 'Pending'));

    // Govt ID proof badge with verification indicator
    const idProofBadge = t.idProof?.number ? `
      <button onclick="openViewIdModal('${t.id}')" title="Inspect Government ID Proof" class="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold ${t.idProof.verified ? 'badge-verified' : 'badge-unverified'} transition hover:opacity-80">
        <i data-lucide="${t.idProof.verified ? 'shield-check' : 'shield-alert'}" class="w-3 h-3"></i>
        <span>${t.idProof.type || 'ID Proof'}: ${maskIdNumber(t.idProof.number)}</span>
      </button>
    ` : `
      <button onclick="editTenant('${t.id}')" title="Add Govt ID Proof" class="mt-1 inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] text-slate-400 hover:text-blue-600 bg-slate-50 border border-slate-200">
        <i data-lucide="plus" class="w-3 h-3"></i> Add ID Proof
      </button>
    `;

    // Final Clearance / NOC Button
    const clearanceBtn = t.status === "Vacated" ? `
      <button onclick="openNocModal('${t.id}')" title="View & Print Move-Out Clearance NOC" class="p-1.5 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition border border-emerald-200 font-semibold text-xs inline-flex items-center gap-1">
        <i data-lucide="award" class="w-4 h-4 text-emerald-600"></i> NOC
      </button>
    ` : `
      <button onclick="openFinalClearanceModal('${t.id}')" title="Tenant Move-Out Final Clearance & Deposit Refund" class="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition">
        <i data-lucide="log-out" class="w-4 h-4"></i>
      </button>
    `;

    return `
      <tr class="hover:bg-slate-50/80 transition ${t.status === 'Vacated' ? 'opacity-75 bg-slate-50/40' : ''}">
        <td class="py-3 px-4 font-bold text-slate-900">
          <span class="px-2 py-1 bg-slate-100 text-slate-700 rounded-md font-semibold">${t.room}</span>
        </td>
        <td class="py-3 px-4">
          <div class="font-bold text-slate-900">${t.name}</div>
          <div class="text-[11px] text-slate-500">${t.phone || 'No phone'}</div>
          ${idProofBadge}
        </td>
        <td class="py-3 px-4 font-semibold text-slate-800">
          <div>${curr}${formatNumber(t.rentAmount)}</div>
          <div class="text-[11px] text-blue-700 font-normal">+${curr}${formatNumber(t.maintenanceFee || 500)} Water/Maint</div>
        </td>
        <td class="py-3 px-4 text-slate-600 font-medium whitespace-nowrap">
          <div class="flex items-center gap-1.5 text-slate-700">
            <i data-lucide="calendar" class="w-3.5 h-3.5 text-slate-400"></i> ${t.moveInDate || 'N/A'}
          </div>
        </td>
        <td class="py-3 px-4 whitespace-nowrap">
          ${t.status === 'Vacated' ? '<span class="text-slate-400 text-xs">Vacated</span>' : `
            <div class="font-bold text-slate-900">${t.nextRentDate || 'N/A'}</div>
            <span class="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold border ${countdown.color}">
              ${countdown.text}
            </span>
          `}
        </td>
        <td class="py-3 px-4">
          <span class="font-mono bg-slate-100 px-2 py-1 rounded text-slate-700 font-bold text-xs">${t.pin || '----'}</span>
        </td>
        <td class="py-3 px-4">
          <div class="font-mono text-slate-700 font-medium">${t.meterNo || 'Not Assigned'}</div>
          <div class="text-[11px] text-slate-400">Base: ${t.baseReading || 0} kWh</div>
        </td>
        <td class="py-3 px-4">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${statusBg}">
            ${t.status}
          </span>
        </td>
        <td class="py-3 px-4 text-right space-x-1 whitespace-nowrap">
          <!-- Export Full Tenant Dossier PDF -->
          <button onclick="openTenantDossierModal('${t.id}')" title="Export Full Tenant PDF Dossier" class="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg transition">
            <i data-lucide="file-text" class="w-4 h-4"></i>
          </button>

          ${clearanceBtn}

          ${tenantInv ? `
            <button onclick="openReminderModal('${tenantInv.id}')" title="Send WhatsApp/SMS Reminder" class="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition">
              <i data-lucide="message-circle" class="w-4 h-4"></i>
            </button>
          ` : ''}

          <button onclick="copyTenantLink('${t.id}')" title="Copy WhatsApp Login Link for Tenant" class="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition">
            <i data-lucide="link" class="w-4 h-4"></i>
          </button>
          <button onclick="quickLoginTenant('${t.id}')" title="View as this Tenant" class="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg transition">
            <i data-lucide="external-link" class="w-4 h-4"></i>
          </button>
          <button onclick="logMeterForTenant('${t.id}')" title="Log Meter Reading" class="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition">
            <i data-lucide="zap" class="w-4 h-4"></i>
          </button>
          <button onclick="createBillForTenant('${t.id}')" title="Create Rent Invoice" class="p-1.5 text-brand-600 hover:bg-brand-50 rounded-lg transition">
            <i data-lucide="receipt" class="w-4 h-4"></i>
          </button>
          <button onclick="editTenant('${t.id}')" title="Edit Tenant" class="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition">
            <i data-lucide="edit-3" class="w-4 h-4"></i>
          </button>
          <button onclick="deleteTenant('${t.id}')" title="Delete Tenant" class="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

// Render Electricity Sub-Meter Log Table
function renderElectricityTable() {
  const tbody = document.getElementById("electricity-table-body");
  if (!tbody) return;

  const monthFilter = document.getElementById("filter-electricity-month")?.value || "all";
  const curr = state.settings.currency || "₹";

  let list = [...state.electricity].sort((a, b) => b.month.localeCompare(a.month));

  if (monthFilter !== "all") {
    list = list.filter(e => e.month === monthFilter);
  }

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" class="text-center py-8 text-slate-400">No electricity meter readings found.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(e => {
    const tenant = state.tenants.find(t => t.id === e.tenantId) || { name: "Unknown", room: "N/A" };
    const statusBg = e.status === "Paid" ? "badge-paid" : "badge-pending";

    return `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 px-4 font-bold text-slate-900">${e.month}</td>
        <td class="py-3 px-4">
          <div class="font-bold text-slate-900">${tenant.name}</div>
          <div class="text-[11px] text-slate-500">${tenant.room}</div>
        </td>
        <td class="py-3 px-4 font-mono text-slate-600">${e.prevReading}</td>
        <td class="py-3 px-4 font-mono text-slate-900 font-bold">${e.currReading}</td>
        <td class="py-3 px-4 font-black text-amber-600 text-sm">${e.units} kWh</td>
        <td class="py-3 px-4 text-slate-500 text-[11px]">${curr}${e.rate}/u + ${curr}${e.fixedCharge}</td>
        <td class="py-3 px-4 font-black text-slate-900">${curr}${formatNumber(e.totalBill)}</td>
        <td class="py-3 px-4">
          <button onclick="togglePowerStatus('${e.id}')" title="Toggle Paid Status" class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusBg} transition hover:opacity-80">
            ${e.status}
          </button>
        </td>
        <td class="py-3 px-4 text-right space-x-1 whitespace-nowrap">
          <button onclick="editElectricity('${e.id}')" class="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg">
            <i data-lucide="edit-3" class="w-4 h-4"></i>
          </button>
          <button onclick="deleteElectricity('${e.id}')" class="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

// Render Rent & Utility Bills Ledger (with Month-Wise Filter, Search & Maintenance Breakdown)
function renderRentLedger() {
  const tbody = document.getElementById("rent-table-body");
  if (!tbody) return;

  const monthFilter = document.getElementById("filter-rent-month")?.value || "all";
  const statusFilter = document.getElementById("filter-rent-status")?.value || "all";
  const searchFilter = (document.getElementById("filter-rent-search")?.value || "").toLowerCase();
  const curr = state.settings.currency || "₹";

  let list = [...state.rent].sort((a, b) => b.month.localeCompare(a.month));

  // 1. Filter by Month
  if (monthFilter !== "all") {
    list = list.filter(r => r.month === monthFilter);
  }

  // 2. Filter by Status
  if (statusFilter !== "all") {
    list = list.filter(r => r.status === statusFilter);
  }

  // 3. Search query
  if (searchFilter) {
    list = list.filter(r => {
      const tenant = state.tenants.find(t => t.id === r.tenantId);
      const name = (tenant?.name || "").toLowerCase();
      const room = (tenant?.room || "").toLowerCase();
      return name.includes(searchFilter) || room.includes(searchFilter) || r.id.toLowerCase().includes(searchFilter);
    });
  }

  // Calculate Month-Wise Summary Banner Stats
  const summaryBar = document.getElementById("rent-month-summary-bar");
  if (summaryBar) {
    const periodInvoiced = list.reduce((sum, r) => sum + (Number(r.totalDue) || 0), 0);
    const periodCollected = list.reduce((sum, r) => sum + (Number(r.paidAmount) || 0), 0);
    const periodBalance = list.reduce((sum, r) => sum + (Number(r.balance) || 0), 0);
    const periodProofs = list.filter(r => r.status === "Verification Pending").length;

    const labelPeriod = monthFilter === "all" ? "All Recorded Months" : `Month: ${monthFilter}`;

    summaryBar.innerHTML = `
      <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
        <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">${labelPeriod}</span>
        <span class="text-base font-extrabold text-slate-900 mt-0.5 block">${curr}${formatNumber(periodInvoiced)}</span>
        <span class="text-[11px] text-slate-500">Total Invoiced Amount</span>
      </div>
      <div class="bg-emerald-50/70 p-3.5 rounded-xl border border-emerald-100 shadow-2xs">
        <span class="text-[10px] text-emerald-700 font-bold uppercase tracking-wider block">Total Collected</span>
        <span class="text-base font-extrabold text-emerald-800 mt-0.5 block">${curr}${formatNumber(periodCollected)}</span>
        <span class="text-[11px] text-emerald-600">Successfully Received</span>
      </div>
      <div class="bg-rose-50/70 p-3.5 rounded-xl border border-rose-100 shadow-2xs">
        <span class="text-[10px] text-rose-700 font-bold uppercase tracking-wider block">Outstanding Balance</span>
        <span class="text-base font-extrabold text-rose-800 mt-0.5 block">${curr}${formatNumber(periodBalance)}</span>
        <span class="text-[11px] text-rose-600">Pending & Overdue</span>
      </div>
      <div class="bg-indigo-50/70 p-3.5 rounded-xl border border-indigo-100 shadow-2xs">
        <span class="text-[10px] text-indigo-700 font-bold uppercase tracking-wider block">Payment Proofs</span>
        <span class="text-base font-extrabold text-indigo-900 mt-0.5 block">${periodProofs}</span>
        <span class="text-[11px] text-indigo-700">Awaiting Approval</span>
      </div>
    `;
  }

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="11" class="text-center py-8 text-slate-400">No rent records found matching filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(r => {
    const tenant = state.tenants.find(t => t.id === r.tenantId) || { name: "Unknown", room: "N/A" };
    let statusClass = "badge-pending";
    let statusLabel = r.status;
    let reviewBtn = "";

    if (r.status === "Paid") {
      statusClass = "badge-paid";
    } else if (r.status === "Verification Pending") {
      statusClass = "badge-verification";
      statusLabel = "Proof Uploaded";
      reviewBtn = `
        <button onclick="openReviewProofModal('${r.id}')" title="Inspect Payment Screenshot" class="px-2 py-1 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg transition flex items-center gap-1">
          <i data-lucide="image" class="w-3.5 h-3.5"></i> Review Proof
        </button>
      `;
    } else if (r.status === "Overdue") {
      statusClass = "badge-overdue";
    } else if (r.status === "Partial") {
      statusClass = "badge-partial";
    }

    // Remind buttons for unpaid bills
    const isUnpaid = r.status !== "Paid" && r.status !== "Verification Pending";
    const remindAction = isUnpaid ? `
      <button onclick="openReminderModal('${r.id}')" title="Send WhatsApp & SMS Reminder" class="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition font-semibold text-xs inline-flex items-center gap-1">
        <i data-lucide="bell-ring" class="w-3.5 h-3.5"></i> Remind
      </button>
    ` : `<span class="text-slate-300 text-[11px]">-</span>`;

    return `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 px-4 font-semibold text-slate-800">
          <div class="font-mono text-slate-500 text-[11px]">${r.id}</div>
          <div class="font-bold text-slate-900">${r.month}</div>
        </td>
        <td class="py-3 px-4">
          <div class="font-bold text-slate-900">${tenant.name}</div>
          <div class="text-[11px] text-slate-500">${tenant.room}</div>
        </td>
        <td class="py-3 px-4 text-slate-700 font-medium">${curr}${formatNumber(r.baseRent)}</td>
        <td class="py-3 px-4 font-semibold text-amber-600">${curr}${formatNumber(r.powerBill || 0)}</td>
        <td class="py-3 px-4 font-semibold text-blue-700">${curr}${formatNumber(r.maintenanceFee || 500)}</td>
        <td class="py-3 px-4 font-black text-slate-900 text-sm">${curr}${formatNumber(r.totalDue)}</td>
        <td class="py-3 px-4 font-bold text-emerald-600">${curr}${formatNumber(r.paidAmount)}</td>
        <td class="py-3 px-4 font-bold ${Number(r.balance) > 0 ? 'text-rose-600' : 'text-slate-400'}">
          ${curr}${formatNumber(r.balance)}
        </td>
        <td class="py-3 px-4">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusClass}">
              ${statusLabel}
            </span>
            ${reviewBtn}
          </div>
        </td>
        <td class="py-3 px-4 text-center">
          ${remindAction}
        </td>
        <td class="py-3 px-4 text-right space-x-1 whitespace-nowrap">
          <button onclick="openReceiptModal('${r.id}')" title="Print Bill Receipt" class="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg">
            <i data-lucide="printer" class="w-4 h-4"></i>
          </button>
          <button onclick="editRentInvoice('${r.id}')" title="Edit Invoice" class="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg">
            <i data-lucide="edit-3" class="w-4 h-4"></i>
          </button>
          <button onclick="deleteRentInvoice('${r.id}')" title="Delete Invoice" class="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

// Render Tenant Portal View (Isolated to currently logged-in tenant)

// Dynamic Automated UPI QR Code SVG Generator
function generateUpiQrSvg(amount, room) {
  const amt = Number(amount) || 0;
  const roomClean = (room || "Unit").replace(/\s+/g, "_");
  const upiId = "silveroak.owner@okhdfcbank";

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
      <!-- Background -->
      <rect width="160" height="160" rx="10" fill="#ffffff"/>
      
      <!-- Top-Left Finder -->
      <rect x="10" y="10" width="38" height="38" rx="5" fill="#0f172a"/>
      <rect x="15" y="15" width="28" height="28" rx="3" fill="#ffffff"/>
      <rect x="21" y="21" width="16" height="16" rx="2" fill="#0f172a"/>

      <!-- Top-Right Finder -->
      <rect x="112" y="10" width="38" height="38" rx="5" fill="#0f172a"/>
      <rect x="117" y="15" width="28" height="28" rx="3" fill="#ffffff"/>
      <rect x="123" y="21" width="16" height="16" rx="2" fill="#0f172a"/>

      <!-- Bottom-Left Finder -->
      <rect x="10" y="112" width="38" height="38" rx="5" fill="#0f172a"/>
      <rect x="15" y="117" width="28" height="28" rx="3" fill="#ffffff"/>
      <rect x="21" y="123" width="16" height="16" rx="2" fill="#0f172a"/>

      <!-- Timing tracks -->
      <rect x="52" y="16" width="6" height="6" fill="#0f172a"/>
      <rect x="62" y="16" width="6" height="6" fill="#0f172a"/>
      <rect x="72" y="16" width="6" height="6" fill="#0f172a"/>
      <rect x="82" y="16" width="6" height="6" fill="#0f172a"/>
      <rect x="92" y="16" width="6" height="6" fill="#0f172a"/>
      <rect x="102" y="16" width="6" height="6" fill="#0f172a"/>

      <rect x="16" y="52" width="6" height="6" fill="#0f172a"/>
      <rect x="16" y="62" width="6" height="6" fill="#0f172a"/>
      <rect x="16" y="72" width="6" height="6" fill="#0f172a"/>
      <rect x="16" y="82" width="6" height="6" fill="#0f172a"/>
      <rect x="16" y="92" width="6" height="6" fill="#0f172a"/>
      <rect x="16" y="102" width="6" height="6" fill="#0f172a"/>

      <!-- Data matrices -->
      <rect x="52" y="30" width="12" height="6" fill="#0f172a"/>
      <rect x="70" y="30" width="6" height="12" fill="#0f172a"/>
      <rect x="88" y="30" width="12" height="6" fill="#0f172a"/>
      <rect x="52" y="44" width="8" height="8" fill="#0f172a"/>
      <rect x="80" y="44" width="18" height="6" fill="#0f172a"/>
      <rect x="104" y="44" width="6" height="10" fill="#0f172a"/>

      <rect x="30" y="58" width="14" height="6" fill="#0f172a"/>
      <rect x="52" y="58" width="6" height="14" fill="#0f172a"/>
      <rect x="114" y="58" width="14" height="6" fill="#0f172a"/>
      <rect x="134" y="58" width="14" height="6" fill="#0f172a"/>

      <rect x="30" y="72" width="6" height="14" fill="#0f172a"/>
      <rect x="114" y="72" width="6" height="14" fill="#0f172a"/>
      <rect x="128" y="72" width="14" height="6" fill="#0f172a"/>

      <rect x="30" y="92" width="14" height="6" fill="#0f172a"/>
      <rect x="52" y="92" width="10" height="8" fill="#0f172a"/>
      <rect x="100" y="92" width="14" height="8" fill="#0f172a"/>
      <rect x="124" y="92" width="10" height="8" fill="#0f172a"/>

      <rect x="54" y="110" width="8" height="8" fill="#0f172a"/>
      <rect x="70" y="110" width="18" height="6" fill="#0f172a"/>
      <rect x="96" y="110" width="8" height="16" fill="#0f172a"/>
      <rect x="114" y="110" width="16" height="6" fill="#0f172a"/>

      <rect x="54" y="126" width="18" height="6" fill="#0f172a"/>
      <rect x="80" y="126" width="8" height="18" fill="#0f172a"/>
      <rect x="114" y="126" width="12" height="12" fill="#0f172a"/>
      <rect x="134" y="126" width="14" height="16" fill="#0f172a"/>

      <rect x="54" y="138" width="10" height="12" fill="#0f172a"/>
      <rect x="96" y="138" width="12" height="12" fill="#0f172a"/>

      <!-- Center UPI Badge -->
      <rect x="62" y="62" width="36" height="36" rx="8" fill="#ffffff" stroke="#059669" stroke-width="2.5"/>
      <text x="80" y="77" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="900" fill="#059669">UPI</text>
      <text x="80" y="90" text-anchor="middle" font-family="sans-serif" font-size="7" font-weight="bold" fill="#0f172a">₹${formatNumber(amt)}</text>
    </svg>
  `;
}

// Automated Monthly Recurring Billing Helper
function checkAutoBillingAvailability() {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const activeTenants = state.tenants.filter(t => t.status === "Active");
  const missingTenants = activeTenants.filter(t => !state.rent.some(r => r.tenantId === t.id && r.month === currentMonth));

  const banner = document.getElementById("auto-billing-banner");
  const textEl = document.getElementById("auto-billing-text");

  if (banner && textEl) {
    if (missingTenants.length > 0) {
      banner.classList.remove("hidden");
      const monthName = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
      textEl.textContent = `Automated Monthly Billing Ready: Generate ${monthName} rent and maintenance invoices for ${missingTenants.length} active tenants in 1 click.`;
    } else {
      banner.classList.add("hidden");
    }
  }
}

function autoGenerateMonthlyBills() {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const activeTenants = state.tenants.filter(t => t.status === "Active");
  const missingTenants = activeTenants.filter(t => !state.rent.some(r => r.tenantId === t.id && r.month === currentMonth));

  if (missingTenants.length === 0) {
    showToast("All active tenants already have invoices generated for this month!", "info");
    return;
  }

  let count = 0;
  missingTenants.forEach(t => {
    const elecRecord = state.electricity.find(e => e.tenantId === t.id && e.month === currentMonth);
    const powerBill = elecRecord ? (Number(elecRecord.totalBill) || 0) : 0;
    const baseRent = Number(t.rentAmount) || 0;
    const maintenanceFee = Number(t.maintenanceFee) || 500;
    const totalDue = baseRent + powerBill + maintenanceFee;

    const newInvoice = {
      id: "inv_" + (Date.now() + count),
      tenantId: t.id,
      month: currentMonth,
      baseRent: baseRent,
      powerBill: powerBill,
      maintenanceFee: maintenanceFee,
      otherAmount: 0,
      totalDue: totalDue,
      paidAmount: 0,
      balance: totalDue,
      status: "Pending",
      paymentMethod: "UPI",
      paymentDate: "",
      notes: `Automated 1st-of-month recurring statement (Rent + Maint${powerBill > 0 ? ' + Electricity' : ''})`
    };

    state.rent.push(newInvoice);
    count++;
  });

  saveData();
  renderAll();
  showToast(`Successfully generated ${count} monthly billing invoices for ${currentMonth}!`, "success");
}

function batchRemindOverdueTenants() {
  const overdueRent = state.rent.filter(r => r.status === "Overdue" || (r.status === "Pending" && Number(r.balance) > 0));

  if (overdueRent.length === 0) {
    showToast("All tenants are up-to-date with their payments! No reminders required.", "success");
    return;
  }

  const tenantIdsWithDue = Array.from(new Set(overdueRent.map(r => r.tenantId)));
  const tenantCount = tenantIdsWithDue.length;

  if (confirm(`Found ${tenantCount} tenants with pending or overdue balances. Would you like to open the reminder console to notify them via WhatsApp / SMS?`)) {
    const firstInv = overdueRent[0];
    openSendReminderModal(firstInv.id);
  }
}

function renderTenantPortal() {
  if (state.currentUser.role !== 'tenant') return;
  const curr = state.settings.currency || "₹";
  const tenant = state.tenants.find(t => t.id === state.currentUser.tenantId) || state.tenants[0];
  if (!tenant) return;

  // Header Banner Info
  document.getElementById("tportal-welcome-name").textContent = `Welcome, ${tenant.name}`;
  document.getElementById("tportal-room-badge").textContent = tenant.room;
  document.getElementById("tportal-meter-badge").textContent = tenant.meterNo || "Sub-meter";
  document.getElementById("tportal-movein-date").textContent = tenant.moveInDate || "Not recorded";
  document.getElementById("tportal-next-rent-date").textContent = tenant.nextRentDate || "Not set";

  // Govt ID Proof in banner
  const idBadge = document.getElementById("tportal-id-text");
  if (idBadge) {
    if (tenant.idProof?.number) {
      idBadge.textContent = `${tenant.idProof.type || 'Govt ID'}: ${maskIdNumber(tenant.idProof.number)} ${tenant.idProof.verified ? '✓ (Verified)' : '(Pending Verification)'}`;
    } else {
      idBadge.textContent = `Govt ID Proof: None Uploaded`;
    }
  }

  const countdown = calculateNextRentCountdown(tenant.nextRentDate);
  const countdownEl = document.getElementById("tportal-due-countdown");
  if (countdownEl) {
    countdownEl.textContent = countdown.text;
  }

  // Find Tenant's latest invoice
  const tenantInvoices = state.rent
    .filter(r => r.tenantId === tenant.id)
    .sort((a, b) => b.month.localeCompare(a.month));

  const latestInv = tenantInvoices[0];

  if (latestInv) {
    document.getElementById("tportal-bill-month-title").textContent = `Billing Statement: ${latestInv.month}`;
    document.getElementById("tportal-bill-total-due").textContent = formatNumber(latestInv.totalDue);
    document.getElementById("tportal-base-rent").textContent = formatNumber(latestInv.baseRent);
    document.getElementById("tportal-power-bill").textContent = formatNumber(latestInv.powerBill || 0);
    document.getElementById("tportal-maintenance-bill").textContent = formatNumber(latestInv.maintenanceFee || 500);
    document.getElementById("tportal-other-bill").textContent = formatNumber(latestInv.otherAmount || 0);

    const elecRecord = state.electricity.find(e => e.tenantId === tenant.id && e.month === latestInv.month);
    const powerUnitsSub = document.getElementById("tportal-power-units-sub");
    if (powerUnitsSub) {
      powerUnitsSub.textContent = elecRecord ? `${elecRecord.units} kWh Units consumed` : `0 Units`;
    }

    const statusPill = document.getElementById("tportal-bill-status-pill");
    let statusClass = "badge-pending";
    if (latestInv.status === "Paid") statusClass = "badge-paid";
    else if (latestInv.status === "Verification Pending") statusClass = "badge-verification";
    else if (latestInv.status === "Overdue") statusClass = "badge-overdue";

    if (statusPill) {
      statusPill.textContent = latestInv.status;
      statusPill.className = `px-2.5 py-0.5 rounded-full text-xs font-bold ${statusClass}`;
    }

    const actionContainer = document.getElementById("tportal-action-container");
    if (actionContainer) {
      if (latestInv.status === "Paid") {
        actionContainer.innerHTML = `
          <div class="flex items-center gap-2 text-xs text-emerald-700 font-semibold">
            <i data-lucide="check-circle" class="w-5 h-5 text-emerald-600"></i>
            <span>Payment of ${curr}${formatNumber(latestInv.paidAmount)} confirmed on ${latestInv.paymentDate || 'time'}.</span>
          </div>
          <button onclick="openReceiptModal('${latestInv.id}')" class="px-4 py-2.5 text-xs font-bold rounded-xl text-white bg-brand-600 hover:bg-brand-700 shadow-sm transition flex items-center gap-1.5">
            <i data-lucide="printer" class="w-4 h-4"></i> View & Print Official Receipt
          </button>
        `;
      } else if (latestInv.status === "Verification Pending") {
        actionContainer.innerHTML = `
          <div class="flex items-center gap-3 bg-indigo-50 border border-indigo-200 p-3 rounded-xl w-full sm:w-auto">
            <div class="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold">
              <i data-lucide="clock" class="w-4 h-4"></i>
            </div>
            <div>
              <span class="font-bold text-indigo-950 text-xs block">Payment Screenshot Under Review</span>
              <span class="text-[11px] text-indigo-700">Ref: ${latestInv.proof?.txnRef || 'N/A'} • Landlord will verify and approve</span>
            </div>
          </div>
          <button onclick="openUploadProofModal('${latestInv.id}')" class="px-4 py-2 text-xs font-bold text-indigo-700 bg-white border border-indigo-200 hover:bg-indigo-50 rounded-xl transition">
            Update Screenshot
          </button>
        `;
      } else {
        // Pending or Overdue
        actionContainer.innerHTML = `
          <div class="text-xs text-slate-600">
            <span class="font-bold block text-slate-800">Pay Rent via UPI / Bank Transfer &amp; Upload Proof:</span>
            <span class="font-mono text-brand-700 font-bold">${state.settings.ownerPhone || '+91 98765 43210'}</span>
          </div>
          <button onclick="openUploadProofModal('${latestInv.id}')" class="px-5 py-2.5 text-xs font-bold rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition flex items-center gap-2">
            <i data-lucide="camera" class="w-4 h-4"></i> Upload Payment Screenshot (Proof)
          </button>
        `;
      }
    }
  }

  // Tenant Aadhaar Card Front & Back display
  const frontImg = document.getElementById("tportal-aadhaar-front-img");
  const frontEmpty = document.getElementById("tportal-aadhaar-front-empty");
  const backImg = document.getElementById("tportal-aadhaar-back-img");
  const backEmpty = document.getElementById("tportal-aadhaar-back-empty");
  const noFront = document.getElementById("tportal-aadhaar-no-front");
  const verifiedBadge = document.getElementById("tportal-id-verified-badge");

  const frontSrc = tenant.idProof?.frontImage || tenant.idProof?.documentImage || "";
  const backSrc = tenant.idProof?.backImage || "";

  if (noFront) noFront.textContent = tenant.idProof?.number ? maskIdNumber(tenant.idProof.number) : "Not recorded";
  if (verifiedBadge) {
    verifiedBadge.textContent = tenant.idProof?.verified ? "Verified" : "Pending Verification";
    verifiedBadge.className = `px-2.5 py-0.5 rounded-full text-xs font-bold ${tenant.idProof?.verified ? 'badge-verified' : 'badge-unverified'}`;
  }
  if (frontImg && frontEmpty) {
    if (frontSrc) {
      frontImg.src = frontSrc;
      frontImg.classList.remove("hidden");
      frontEmpty.classList.add("hidden");
    } else {
      frontImg.src = "";
      frontImg.classList.add("hidden");
      frontEmpty.classList.remove("hidden");
    }
  }
  if (backImg && backEmpty) {
    if (backSrc) {
      backImg.src = backSrc;
      backImg.classList.remove("hidden");
      backEmpty.classList.add("hidden");
    } else {
      backImg.src = "";
      backImg.classList.add("hidden");
      backEmpty.classList.remove("hidden");
    }
  }

  // Tenant past invoices table
  const invoicesTbody = document.getElementById("tportal-invoices-tbody");
  if (invoicesTbody) {
    if (tenantInvoices.length === 0) {
      invoicesTbody.innerHTML = `<tr><td colspan="8" class="text-center py-6 text-slate-400">No past statements available.</td></tr>`;
    } else {
      invoicesTbody.innerHTML = tenantInvoices.map(inv => {
        let badgeClass = "badge-pending";
        if (inv.status === "Paid") badgeClass = "badge-paid";
        else if (inv.status === "Verification Pending") badgeClass = "badge-verification";
        else if (inv.status === "Overdue") badgeClass = "badge-overdue";

        return `
          <tr class="hover:bg-slate-50 transition">
            <td class="py-3 px-4 font-bold text-slate-900">${inv.month}</td>
            <td class="py-3 px-4 text-slate-700">${curr}${formatNumber(inv.baseRent)}</td>
            <td class="py-3 px-4 text-amber-600 font-semibold">${curr}${formatNumber(inv.powerBill || 0)}</td>
            <td class="py-3 px-4 text-blue-700 font-semibold">${curr}${formatNumber(inv.maintenanceFee || 500)}</td>
            <td class="py-3 px-4 font-black text-slate-900">${curr}${formatNumber(inv.totalDue)}</td>
            <td class="py-3 px-4 text-emerald-700 font-bold">${curr}${formatNumber(inv.paidAmount)}</td>
            <td class="py-3 px-4">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${badgeClass}">${inv.status}</span>
            </td>
            <td class="py-3 px-4 text-right">
              <button onclick="openReceiptModal('${inv.id}')" class="p-1.5 text-brand-600 hover:bg-brand-50 rounded-lg transition" title="Print Receipt">
                <i data-lucide="printer" class="w-4 h-4"></i>
              </button>
            </td>
          </tr>
        `;
      }).join("");
    }
  }
}

// Populate Tenant Dropdowns
function populateDropdowns() {
  const powerSelect = document.getElementById("elec-tenant-id");
  const rentSelect = document.getElementById("rent-tenant-id");

  const activeTenants = state.tenants.filter(t => t.status !== "Vacated");

  const optionsHtml = `<option value="">-- Choose Tenant --</option>` + activeTenants.map(t => `
    <option value="${t.id}">${t.room} - ${t.name}</option>
  `).join("");

  if (powerSelect) powerSelect.innerHTML = optionsHtml;
  if (rentSelect) rentSelect.innerHTML = optionsHtml;
}

// Populate Month-Wise Dropdowns dynamically
function populateMonthFilter() {
  const rentMonthSelect = document.getElementById("filter-rent-month");
  const elecMonthSelect = document.getElementById("filter-electricity-month");

  const monthsSet = new Set();
  state.rent.forEach(r => { if (r.month) monthsSet.add(r.month); });
  state.electricity.forEach(e => { if (e.month) monthsSet.add(e.month); });

  // Add current month if not present
  const curMonth = new Date().toISOString().slice(0, 7);
  monthsSet.add(curMonth);

  const sortedMonths = Array.from(monthsSet).sort().reverse();

  const optionsHtml = `<option value="all">All Months</option>` + sortedMonths.map(m => {
    const d = new Date(m + "-01");
    const label = d.toLocaleString('default', { month: 'short', year: 'numeric' });
    return `<option value="${m}">${m} (${label})</option>`;
  }).join("");

  if (rentMonthSelect) rentMonthSelect.innerHTML = optionsHtml;
  if (elecMonthSelect) elecMonthSelect.innerHTML = optionsHtml;
}

function handleTenantSelectForPower(tenantId) {
  const tenant = state.tenants.find(t => t.id === tenantId);
  if (!tenant) return;

  const prevReadingInput = document.getElementById("elec-prev-reading");
  const rateInput = document.getElementById("elec-rate");

  // Find latest logged reading
  const lastLogs = state.electricity
    .filter(e => e.tenantId === tenantId)
    .sort((a, b) => b.month.localeCompare(a.month));

  if (lastLogs.length > 0) {
    prevReadingInput.value = lastLogs[0].currReading;
  } else {
    prevReadingInput.value = tenant.baseReading || 0;
  }

  rateInput.value = state.settings.defaultRate || 8.5;
  calculatePowerBillModal();
}

function handleTenantSelectForRent(tenantId) {
  const tenant = state.tenants.find(t => t.id === tenantId);
  if (!tenant) return;

  const baseInput = document.getElementById("rent-base-amount");
  const maintInput = document.getElementById("rent-maintenance-amount");

  baseInput.value = tenant.rentAmount || 0;
  if (maintInput) {
    maintInput.value = tenant.maintenanceFee !== undefined ? tenant.maintenanceFee : (state.settings.defaultMaintenanceFee || 500);
  }

  checkAutoElectricityForMonth();
  calculateRentTotalModal();
}

function checkAutoElectricityForMonth() {
  const tenantId = document.getElementById("rent-tenant-id")?.value;
  const month = document.getElementById("rent-month")?.value;
  const powerInput = document.getElementById("rent-power-amount");
  const hintEl = document.getElementById("rent-power-linked-hint");

  if (!tenantId || !month || !powerInput) return;

  const log = state.electricity.find(e => e.tenantId === tenantId && e.month === month);

  if (log) {
    powerInput.value = log.totalBill;
    if (hintEl) hintEl.textContent = `⚡ Auto-linked: ${log.units} units @ ₹${log.rate}/unit`;
  } else {
    if (hintEl) hintEl.textContent = `No power reading logged yet for ${month}`;
  }
  calculateRentTotalModal();
}

function calculatePowerBillModal() {
  const prev = Number(document.getElementById("elec-prev-reading")?.value) || 0;
  const curr = Number(document.getElementById("elec-curr-reading")?.value) || 0;
  const rate = Number(document.getElementById("elec-rate")?.value) || 8.5;
  const fixed = Number(document.getElementById("elec-fixed-charge")?.value) || 0;

  const units = Math.max(0, curr - prev);
  const total = (units * rate) + fixed;

  const unitsEl = document.getElementById("modal-power-units");
  const totalEl = document.getElementById("modal-power-total");

  if (unitsEl) unitsEl.textContent = units;
  if (totalEl) totalEl.textContent = formatNumber(total);
}

function calculateRentTotalModal() {
  const base = Number(document.getElementById("rent-base-amount")?.value) || 0;
  const power = Number(document.getElementById("rent-power-amount")?.value) || 0;
  const maint = Number(document.getElementById("rent-maintenance-amount")?.value) || 0;
  const other = Number(document.getElementById("rent-other-amount")?.value) || 0;

  const total = base + power + maint + other;
  const totalEl = document.getElementById("rent-modal-total");
  if (totalEl) totalEl.textContent = formatNumber(total);

  // Auto-fill paid amount if status is Paid
  const statusEl = document.getElementById("rent-status");
  const paidInput = document.getElementById("rent-paid-amount");
  if (statusEl && statusEl.value === "Paid" && paidInput && (!paidInput.value || Number(paidInput.value) === 0)) {
    paidInput.value = total;
  }
}

// Quick Calculator Tab
function updateTabCalculator() {
  const prev = Number(document.getElementById("calc-prev").value) || 0;
  const curr = Number(document.getElementById("calc-curr").value) || 0;
  const rate = Number(document.getElementById("calc-rate").value) || 8.5;
  const fixed = Number(document.getElementById("calc-fixed").value) || 0;

  const units = Math.max(0, curr - prev);
  const energy = units * rate;
  const total = energy + fixed;

  document.getElementById("calc-result-units").textContent = units;
  document.getElementById("calc-result-energy").textContent = formatNumber(energy);
  document.getElementById("calc-result-fixed").textContent = formatNumber(fixed);
  document.getElementById("calc-result-total").textContent = formatNumber(total);
}

function updateQuickCalc() {
  updateTabCalculator();
}

function applyCalcToMeterModal() {
  const prev = document.getElementById("calc-prev").value;
  const curr = document.getElementById("calc-curr").value;
  const rate = document.getElementById("calc-rate").value;
  const fixed = document.getElementById("calc-fixed").value;

  openModal('modal-electricity');
  document.getElementById("elec-prev-reading").value = prev;
  document.getElementById("elec-curr-reading").value = curr;
  document.getElementById("elec-rate").value = rate;
  document.getElementById("elec-fixed-charge").value = fixed;
  calculatePowerBillModal();
}

// Tenant Payment Proof Upload
function openUploadProofModal(invoiceId) {
  const inv = state.rent.find(r => r.id === invoiceId);
  if (!inv) return;

  document.getElementById("proof-invoice-id").value = invoiceId;
  document.getElementById("proof-invoice-month").textContent = inv.month;
  document.getElementById("proof-invoice-total").textContent = `${state.settings.currency || "₹"}${formatNumber(inv.totalDue)}`;

  currentUploadedImageBase64 = null;
  document.getElementById("proof-preview-container").classList.add("hidden");
  document.getElementById("proof-dropzone-prompt").classList.remove("hidden");
  document.getElementById("proof-txn-ref").value = "";
  document.getElementById("proof-tenant-notes").value = "";

  openModal('modal-upload-proof');
}

function previewProofImage(e) {
  const file = e.target.files[0];
  if (!file) return;

  compressImageFile(file, 900, 1200, 0.75, (base64) => {
    currentUploadedImageBase64 = base64;
    const previewImg = document.getElementById("proof-preview-img");
    previewImg.src = base64;
    document.getElementById("proof-preview-container").classList.remove("hidden");
    document.getElementById("proof-dropzone-prompt").classList.add("hidden");
  });
}

function handleTenantSubmitProof(e) {
  e.preventDefault();
  const invoiceId = document.getElementById("proof-invoice-id").value;
  const mode = document.getElementById("proof-payment-mode").value;
  const txnRef = document.getElementById("proof-txn-ref").value.trim();
  const notes = document.getElementById("proof-tenant-notes").value.trim();

  if (!currentUploadedImageBase64) {
    showToast("Please upload a payment screenshot photo.", "error");
    return;
  }

  const inv = state.rent.find(r => r.id === invoiceId);
  if (!inv) return;

  inv.status = "Verification Pending";
  inv.paymentMethod = mode;
  inv.notes = notes || "Submitted via online portal";
  inv.proof = {
    image: currentUploadedImageBase64,
    txnRef: txnRef,
    mode: mode,
    submittedAt: new Date().toISOString(),
    tenantNotes: notes
  };

  saveData();
  closeModal('modal-upload-proof');
  renderAll();
  showToast("Payment screenshot submitted! Landlord has been notified for verification.", "success");
}

// Owner Payment Proof Review
function openReviewProofModal(invoiceId) {
  const inv = state.rent.find(r => r.id === invoiceId);
  if (!inv || !inv.proof) return;

  const tenant = state.tenants.find(t => t.id === inv.tenantId) || { name: "Tenant", room: "Room" };
  const curr = state.settings.currency || "₹";

  document.getElementById("review-invoice-id").value = invoiceId;
  document.getElementById("review-tenant-info").textContent = `${tenant.name} (${tenant.room})`;
  document.getElementById("review-invoice-month-badge").textContent = `Invoice: ${inv.month}`;
  document.getElementById("review-invoice-total").textContent = `${curr}${formatNumber(inv.totalDue)}`;
  document.getElementById("review-mode-badge").textContent = inv.proof.mode || "UPI";
  document.getElementById("review-txn-ref").textContent = inv.proof.txnRef || "N/A";
  document.getElementById("review-tenant-notes").textContent = inv.proof.tenantNotes || "No notes provided";
  document.getElementById("review-screenshot-img").src = inv.proof.image;

  document.getElementById("review-rejection-box").classList.add("hidden");
  document.getElementById("review-main-actions").classList.remove("hidden");

  openModal('modal-review-proof');
}

function toggleRejectionBox() {
  const box = document.getElementById("review-rejection-box");
  const mainActions = document.getElementById("review-main-actions");
  if (box.classList.contains("hidden")) {
    box.classList.remove("hidden");
    mainActions.classList.add("hidden");
  } else {
    box.classList.add("hidden");
    mainActions.classList.remove("hidden");
  }
}

function confirmApprovePaymentProof() {
  const invoiceId = document.getElementById("review-invoice-id").value;
  const inv = state.rent.find(r => r.id === invoiceId);
  if (!inv) return;

  inv.status = "Paid";
  inv.paidAmount = inv.totalDue;
  inv.balance = 0;
  inv.paymentDate = new Date().toISOString().split('T')[0];

  // Mark linked electricity bill as paid
  if (inv.meterReadingId) {
    const elec = state.electricity.find(e => e.id === inv.meterReadingId);
    if (elec) elec.status = "Paid";
  }

  saveData();
  closeModal('modal-review-proof');
  renderAll();
  showToast("Payment proof APPROVED! Invoice marked as PAID in full.", "success");
}

function confirmRejectPaymentProof() {
  const invoiceId = document.getElementById("review-invoice-id").value;
  const reason = document.getElementById("review-rejection-reason").value.trim() || "Payment proof could not be verified.";
  const inv = state.rent.find(r => r.id === invoiceId);
  if (!inv) return;

  inv.status = "Pending";
  inv.notes = `Proof Rejected: ${reason}`;
  inv.proof = null;

  saveData();
  closeModal('modal-review-proof');
  renderAll();
  showToast("Payment proof rejected. Invoice returned to Pending status.", "info");
}

function filterToPendingProofs() {
  switchTab('rent');
  const filter = document.getElementById("filter-rent-status");
  if (filter) {
    filter.value = "Verification Pending";
    renderRentLedger();
  }
}

// --- GOVERNMENT ID PROOF INSPECTION & PREVIEWS ---

function previewTenantIdImage(e) {
  previewTenantIdFront(e);
}

function clearTenantIdImage() {
  clearTenantIdFrontImage();
  clearTenantIdBackImage();
}

function previewSignupIdImage(e) {
  previewSignupAadhaarFront(e);
}

// Open modal to view Tenant Government ID Proof
function openViewIdModal(tenantId) {
  const tenant = state.tenants.find(t => t.id === tenantId);
  if (!tenant) return;

  activeViewIdTenantId = tenantId;

  document.getElementById("view-id-tenant-id").value = tenantId;
  document.getElementById("view-id-tenant-name").textContent = tenant.name;
  document.getElementById("view-id-tenant-room").textContent = tenant.room;

  const idType = tenant.idProof?.type || "Government ID";
  const idNum = tenant.idProof?.number || "Not Recorded";
  const isVerified = tenant.idProof?.verified || false;

  document.getElementById("view-id-type-title").textContent = `${idType} Number`;
  document.getElementById("view-id-doc-number").textContent = idNum;

  const statusBadge = document.getElementById("view-id-status-badge");
  statusBadge.textContent = isVerified ? "Verified" : "Pending Verification";
  statusBadge.className = `inline-block mt-0.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${isVerified ? 'badge-verified' : 'badge-unverified'}`;

  const toggleBtn = document.getElementById("view-id-toggle-btn");
  if (isVerified) {
    toggleBtn.innerHTML = `<i data-lucide="x-circle" class="w-4 h-4"></i> Mark as Unverified`;
    toggleBtn.className = "px-4 py-2 font-bold text-xs rounded-xl bg-amber-600 hover:bg-amber-700 text-white shadow-sm flex items-center gap-1.5";
  } else {
    toggleBtn.innerHTML = `<i data-lucide="check-circle" class="w-4 h-4"></i> Mark as Verified by Landlord`;
    toggleBtn.className = "px-4 py-2 font-bold text-xs rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm flex items-center gap-1.5";
  }

  // Front & Back inspection
  const frontImg = document.getElementById("view-id-front-img");
  const noFront = document.getElementById("view-id-no-front");
  const backImg = document.getElementById("view-id-back-img");
  const noBack = document.getElementById("view-id-no-back");

  const frontSrc = tenant.idProof?.frontImage || tenant.idProof?.documentImage;
  if (frontSrc) {
    frontImg.src = frontSrc;
    frontImg.classList.remove("hidden");
    if (noFront) noFront.classList.add("hidden");
  } else {
    frontImg.classList.add("hidden");
    if (noFront) noFront.classList.remove("hidden");
  }

  const backSrc = tenant.idProof?.backImage;
  if (backSrc) {
    backImg.src = backSrc;
    backImg.classList.remove("hidden");
    if (noBack) noBack.classList.add("hidden");
  } else {
    backImg.classList.add("hidden");
    if (noBack) noBack.classList.remove("hidden");
  }

  openModal('modal-view-id');
  lucide.createIcons();
}

function toggleTenantIdVerification() {
  const tenant = state.tenants.find(t => t.id === activeViewIdTenantId);
  if (!tenant) return;

  if (!tenant.idProof) {
    tenant.idProof = { type: "Aadhaar Card", number: "", documentImage: "", verified: false };
  }

  tenant.idProof.verified = !tenant.idProof.verified;
  saveData();
  renderTenants();
  openViewIdModal(tenant.id);
  showToast(`ID status updated to: ${tenant.idProof.verified ? 'VERIFIED' : 'PENDING'}`, "success");
}

// --- TENANT-WISE PDF EXPORT DOSSIER (OWNER LOGGING) ---


function populateDossierTenantFilter(selectedTenantId) {
  const filterSelect = document.getElementById("dossier-tenant-filter");
  if (!filterSelect) return;
  filterSelect.innerHTML = `<option value="ALL">-- All Tenants Consolidated Summary --</option>` + state.tenants.map(t => `
    <option value="${t.id}" ${t.id === selectedTenantId ? 'selected' : ''}>${t.room} - ${t.name} (${t.status})</option>
  `).join("");
}

function switchDossierTenant(tenantId) {
  if (tenantId === 'ALL') {
    renderAllTenantsConsolidatedDossier();
  } else {
    openTenantDossierModal(tenantId);
  }
}

function renderAllTenantsConsolidatedDossier() {
  activeDossierTenantId = "ALL";
  populateDossierTenantFilter("ALL");

  const curr = state.settings.currency || "₹";
  const propName = state.settings.propertyName || "Silver Oak Residency";
  const ownerPhone = state.settings.ownerPhone || "+91 98765 43210";
  const todayStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

  const totalTenants = state.tenants.length;
  const activeTenants = state.tenants.filter(t => t.status === "Active").length;
  const totalRentPotential = state.tenants.reduce((sum, t) => sum + (t.status === 'Active' ? Number(t.rentAmount) : 0), 0);
  const totalMaintenance = state.tenants.reduce((sum, t) => sum + (t.status === 'Active' ? (Number(t.maintenanceFee) || 500) : 0), 0);
  const totalDeposit = state.tenants.reduce((sum, t) => sum + Number(t.deposit || 0), 0);

  let totalBilled = 0;
  let totalCollected = 0;
  let totalOutstanding = 0;
  state.rent.forEach(r => {
    totalBilled += Number(r.totalDue) || 0;
    totalCollected += Number(r.paidAmount) || 0;
    totalOutstanding += Number(r.balance) || 0;
  });

  const dossierContainer = document.getElementById("printable-tenant-dossier");
  if (!dossierContainer) return;

  dossierContainer.innerHTML = `
    <!-- Letterhead Header -->
    <div class="flex justify-between items-start border-b-2 border-slate-900 pb-4">
      <div>
        <h1 class="text-2xl font-black text-slate-900 tracking-tight">${propName}</h1>
        <p class="text-xs text-slate-600 font-medium">Property Manager: ${ownerPhone}</p>
        <p class="text-[11px] text-indigo-700 font-bold mt-0.5 uppercase tracking-wider">Master Consolidated Multi-Tenant Financial & Occupancy Audit Statement</p>
      </div>
      <div class="text-right">
        <span class="font-mono text-xs font-bold text-indigo-700 block">REF: AUDIT-ALL-${new Date().getFullYear()}</span>
        <span class="text-[11px] text-slate-500 block">Generated: ${todayStr}</span>
        <span class="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-indigo-100 text-indigo-800 border border-indigo-200">Portfolio Consolidated</span>
      </div>
    </div>

    <!-- Summary KPI Stats -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs my-4">
      <div class="p-3 bg-slate-50 rounded-xl border border-slate-200">
        <span class="text-[10px] text-slate-400 font-bold uppercase block">Total Occupancy</span>
        <span class="font-extrabold text-slate-900 text-sm">${activeTenants} / ${totalTenants} Units</span>
        <span class="text-[10px] text-slate-500 block">Active Residents</span>
      </div>
      <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
        <span class="text-[10px] text-emerald-700 font-bold uppercase block">Monthly Rent Run-Rate</span>
        <span class="font-extrabold text-emerald-900 text-sm">${curr}${formatNumber(totalRentPotential)}</span>
        <span class="text-[10px] text-emerald-600 block">+ ${curr}${formatNumber(totalMaintenance)} Maint.</span>
      </div>
      <div class="p-3 bg-blue-50 rounded-xl border border-blue-200">
        <span class="text-[10px] text-blue-700 font-bold uppercase block">Total Deposits Held</span>
        <span class="font-extrabold text-blue-900 text-sm">${curr}${formatNumber(totalDeposit)}</span>
        <span class="text-[10px] text-blue-600 block">Secured Escrow</span>
      </div>
      <div class="p-3 ${totalOutstanding > 0 ? 'bg-rose-50 border-rose-200' : 'bg-slate-50 border-slate-200'} rounded-xl border">
        <span class="text-[10px] ${totalOutstanding > 0 ? 'text-rose-700' : 'text-slate-400'} font-bold uppercase block">Total Outstanding Balance</span>
        <span class="font-extrabold ${totalOutstanding > 0 ? 'text-rose-800' : 'text-slate-900'} text-sm">${curr}${formatNumber(totalOutstanding)}</span>
        <span class="text-[10px] ${totalOutstanding > 0 ? 'text-rose-600' : 'text-emerald-600'} block">${totalOutstanding > 0 ? 'Action Required' : 'All Clear'}</span>
      </div>
    </div>

    <!-- Master Tenant Roster & Balances Table -->
    <div class="space-y-2 mt-4">
      <div class="flex items-center justify-between">
        <h3 class="font-bold text-slate-900 text-xs uppercase tracking-wider">Tenant Roster & Individual Financial Balances</h3>
        <span class="text-[10px] text-slate-400">Exported for Landlord Logging</span>
      </div>
      <div class="overflow-x-auto border border-slate-200 rounded-xl">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-[10px] uppercase">
            <tr>
              <th class="py-2 px-3">Room / Unit</th>
              <th class="py-2 px-3">Tenant Name</th>
              <th class="py-2 px-3">Contact</th>
              <th class="py-2 px-3">Aadhaar Status</th>
              <th class="py-2 px-3">Base Rent</th>
              <th class="py-2 px-3">Maintenance</th>
              <th class="py-2 px-3">Deposit Held</th>
              <th class="py-2 px-3">Total Invoiced</th>
              <th class="py-2 px-3">Total Paid</th>
              <th class="py-2 px-3">Balance Due</th>
              <th class="py-2 px-3">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${state.tenants.map(t => {
              const invoices = state.rent.filter(r => r.tenantId === t.id);
              const billed = invoices.reduce((s, r) => s + (Number(r.totalDue) || 0), 0);
              const paid = invoices.reduce((s, r) => s + (Number(r.paidAmount) || 0), 0);
              const bal = invoices.reduce((s, r) => s + (Number(r.balance) || 0), 0);
              const isVer = t.idProof?.verified;
              const hasScans = !!(t.idProof?.frontImage && t.idProof?.backImage);

              return `
                <tr class="hover:bg-slate-50">
                  <td class="py-2 px-3 font-bold text-slate-900">${t.room}</td>
                  <td class="py-2 px-3 font-semibold text-slate-800">${t.name}</td>
                  <td class="py-2 px-3 text-slate-600 font-mono text-[10px]">${t.phone || '-'}</td>
                  <td class="py-2 px-3">
                    <span class="inline-block px-1.5 py-0.5 rounded text-[9px] font-bold ${isVer ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                      ${isVer ? 'Verified' : (hasScans ? 'Uploaded' : 'Missing')}
                    </span>
                  </td>
                  <td class="py-2 px-3">${curr}${formatNumber(t.rentAmount)}</td>
                  <td class="py-2 px-3 text-blue-700">${curr}${formatNumber(t.maintenanceFee || 500)}</td>
                  <td class="py-2 px-3 text-emerald-700">${curr}${formatNumber(t.deposit || 0)}</td>
                  <td class="py-2 px-3 font-semibold">${curr}${formatNumber(billed)}</td>
                  <td class="py-2 px-3 text-emerald-700 font-bold">${curr}${formatNumber(paid)}</td>
                  <td class="py-2 px-3 font-black ${bal > 0 ? 'text-rose-600' : 'text-slate-400'}">${curr}${formatNumber(bal)}</td>
                  <td class="py-2 px-3 text-[10px] font-bold ${t.status === 'Active' ? 'text-emerald-700' : (t.status === 'Vacated' ? 'text-slate-400' : 'text-amber-700')}">${t.status}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
          <tfoot class="bg-slate-50 font-bold border-t-2 border-slate-300 text-slate-900 text-xs">
            <tr>
              <td colspan="4" class="py-2.5 px-3 uppercase text-[10px] text-slate-500">Portfolio Grand Totals</td>
              <td class="py-2.5 px-3">${curr}${formatNumber(totalRentPotential)}</td>
              <td class="py-2.5 px-3 text-blue-700">${curr}${formatNumber(totalMaintenance)}</td>
              <td class="py-2.5 px-3 text-emerald-700">${curr}${formatNumber(totalDeposit)}</td>
              <td class="py-2.5 px-3">${curr}${formatNumber(totalBilled)}</td>
              <td class="py-2.5 px-3 text-emerald-700">${curr}${formatNumber(totalCollected)}</td>
              <td class="py-2.5 px-3 ${totalOutstanding > 0 ? 'text-rose-600' : 'text-slate-500'}">${curr}${formatNumber(totalOutstanding)}</td>
              <td class="py-2.5 px-3 text-[10px] text-slate-500">Summary</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>

    <!-- Owner Certification & Seal Footer -->
    <div class="pt-6 border-t border-slate-200 flex justify-between items-end text-xs text-slate-500 mt-6">
      <div>
        <p class="font-semibold text-slate-700">Official Consolidated Audit Dossier</p>
        <p class="text-[10px]">Generated automatically by TenantPulse Management System.</p>
      </div>
      <div class="text-right">
        <div class="h-10 border-b border-slate-400 w-44 ml-auto mb-1"></div>
        <p class="font-bold text-slate-800 text-[11px]">Authorized Signatory / Seal</p>
        <p class="text-[10px] text-slate-400">Silver Oak Residency Management</p>
      </div>
    </div>
  `;

  openModal('modal-tenant-dossier');
}

function openTenantDossierModal(tenantId) {
  const tenant = state.tenants.find(t => t.id === tenantId);
  if (!tenant) return;

  activeDossierTenantId = tenantId;
  populateDossierTenantFilter(tenantId);

  const curr = state.settings.currency || "₹";
  const propName = state.settings.propertyName || "Silver Oak Residency";
  const ownerPhone = state.settings.ownerPhone || "+91 98765 43210";

  // Rebuild standard single tenant dossier layout if coming from consolidated view
  const dossierContainer = document.getElementById("printable-tenant-dossier");
  if (!document.getElementById("dossier-prop-name")) {
    dossierContainer.innerHTML = `
      <!-- Letterhead Header -->
      <div class="flex justify-between items-start border-b-2 border-slate-900 pb-4">
        <div>
          <h1 class="text-2xl font-black text-slate-900 tracking-tight" id="dossier-prop-name"></h1>
          <p class="text-xs text-slate-600 font-medium" id="dossier-prop-owner"></p>
          <p class="text-[11px] text-slate-400 mt-0.5">RESIDENT MASTER DOSSIER & FINANCIAL AUDIT STATEMENT</p>
        </div>
        <div class="text-right">
          <span class="font-mono text-xs font-bold text-indigo-700 block" id="dossier-ref-no"></span>
          <span class="text-[11px] text-slate-500 block">Generated: <span id="dossier-gen-date"></span></span>
          <span class="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border" id="dossier-status-pill"></span>
        </div>
      </div>

      <!-- Section 1: Tenant Profile & Govt ID Proof -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
        <div>
          <span class="text-[10px] uppercase font-bold text-slate-400 block">Resident Details</span>
          <div class="font-bold text-slate-900 text-sm mt-0.5" id="dossier-tenant-name"></div>
          <div class="text-slate-600 mt-0.5" id="dossier-tenant-phone"></div>
          <div class="text-slate-500 text-[11px]" id="dossier-tenant-email"></div>
        </div>
        <div>
          <span class="text-[10px] uppercase font-bold text-slate-400 block">Room & Tenancy Dates</span>
          <div class="font-bold text-slate-900 text-sm mt-0.5" id="dossier-room"></div>
          <div class="text-slate-600 mt-0.5">Move-In: <span class="font-semibold" id="dossier-movein"></span></div>
          <div class="text-slate-600">Next Rent Cycle: <span class="font-semibold" id="dossier-next-due"></span></div>
        </div>
        <div>
          <span class="text-[10px] uppercase font-bold text-slate-400 block">Aadhaar Card Record</span>
          <div class="font-bold text-indigo-900 mt-0.5" id="dossier-id-type"></div>
          <div class="font-mono text-xs text-slate-700 font-bold" id="dossier-id-number"></div>
          <span class="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold" id="dossier-id-verified"></span>
        </div>
      </div>

      <!-- Aadhaar Card Front & Back Scans in Dossier -->
      <div id="dossier-id-image-container" class="border border-slate-200 rounded-xl p-3 bg-white space-y-2">
        <span class="text-[11px] font-bold text-slate-700 block">Registered Government ID Scans (Front & Back):</span>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" id="dossier-scans-grid">
          <div>
            <span class="text-[10px] text-slate-400 font-semibold block mb-1">Aadhaar Card Front:</span>
            <img id="dossier-id-front-image" src="" alt="Aadhaar Front" class="max-h-40 w-auto object-contain rounded border border-slate-100">
          </div>
          <div>
            <span class="text-[10px] text-slate-400 font-semibold block mb-1">Aadhaar Card Back:</span>
            <img id="dossier-id-back-image" src="" alt="Aadhaar Back" class="max-h-40 w-auto object-contain rounded border border-slate-100">
          </div>
        </div>
      </div>

      <!-- Section 2: Financial Terms & Totals Summary -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
        <div class="p-3 bg-slate-50 rounded-xl border border-slate-200">
          <span class="text-[10px] text-slate-400 font-bold uppercase block">Monthly Base Rent</span>
          <span class="font-extrabold text-slate-900 text-sm" id="dossier-rent-rate"></span>
        </div>
        <div class="p-3 bg-blue-50/70 rounded-xl border border-blue-100">
          <span class="text-[10px] text-blue-700 font-bold uppercase block">Water & Maintenance</span>
          <span class="font-extrabold text-blue-900 text-sm" id="dossier-maint-rate"></span>
        </div>
        <div class="p-3 bg-emerald-50/70 rounded-xl border border-emerald-100">
          <span class="text-[10px] text-emerald-700 font-bold uppercase block">Security Deposit Held</span>
          <span class="font-extrabold text-emerald-900 text-sm" id="dossier-deposit-held"></span>
        </div>
        <div class="p-3 bg-amber-50/70 rounded-xl border border-amber-100">
          <span class="text-[10px] text-amber-700 font-bold uppercase block">Sub-Meter Serial</span>
          <span class="font-mono font-bold text-amber-900 text-sm" id="dossier-meter-no"></span>
        </div>
      </div>

      <!-- Section 3: Billing & Rent History Statement Table -->
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-slate-900 text-xs uppercase tracking-wider">Rent & Utility Invoicing Ledger</h3>
          <span class="text-[10px] text-slate-400">All historical monthly billing records</span>
        </div>
        <div class="overflow-x-auto border border-slate-200 rounded-xl">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-[10px] uppercase">
              <tr>
                <th class="py-2 px-3">Month</th>
                <th class="py-2 px-3">Rent</th>
                <th class="py-2 px-3">Electricity</th>
                <th class="py-2 px-3">Water / Maint</th>
                <th class="py-2 px-3">Total Due</th>
                <th class="py-2 px-3">Paid Amount</th>
                <th class="py-2 px-3">Balance</th>
                <th class="py-2 px-3">Status</th>
                <th class="py-2 px-3">Txn Reference</th>
              </tr>
            </thead>
            <tbody id="dossier-invoices-tbody" class="divide-y divide-slate-100"></tbody>
            <tfoot id="dossier-invoices-tfoot" class="bg-slate-50 font-bold border-t-2 border-slate-300 text-slate-900 text-xs"></tfoot>
          </table>
        </div>
      </div>

      <!-- Section 4: Sub-Meter Electricity Audit Log -->
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-slate-900 text-xs uppercase tracking-wider">Sub-Meter Electricity Consumption Audit Log</h3>
          <span class="text-[10px] text-slate-400">Monthly kWh meter readings</span>
        </div>
        <div class="overflow-x-auto border border-slate-200 rounded-xl">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-[10px] uppercase">
              <tr>
                <th class="py-2 px-3">Month</th>
                <th class="py-2 px-3">Log Date</th>
                <th class="py-2 px-3">Prev Reading</th>
                <th class="py-2 px-3">Curr Reading</th>
                <th class="py-2 px-3">Units (kWh)</th>
                <th class="py-2 px-3">Rate/Unit</th>
                <th class="py-2 px-3">Power Bill</th>
                <th class="py-2 px-3">Status</th>
              </tr>
            </thead>
            <tbody id="dossier-electricity-tbody" class="divide-y divide-slate-100"></tbody>
          </table>
        </div>
      </div>

      <!-- Section 5: Move-Out Clearance Section (Visible only if tenant vacated) -->
      <div id="dossier-clearance-section" class="hidden p-4 bg-amber-50/60 rounded-2xl border border-amber-200 space-y-2">
        <h4 class="font-bold text-amber-950 text-xs uppercase tracking-wider flex items-center gap-1.5">
          <i data-lucide="log-out" class="w-4 h-4 text-amber-600"></i> Move-Out Final Clearance & Deposit Settlement
        </h4>
        <div id="dossier-clearance-content" class="text-xs space-y-1"></div>
      </div>

      <!-- Signatures Footer -->
      <div class="pt-6 border-t border-slate-200 flex justify-between items-end text-xs text-slate-500">
        <div>
          <p class="font-semibold text-slate-700">Official Landlord Dossier Record</p>
          <p class="text-[10px]">Generated automatically by TenantPulse Management System.</p>
        </div>
        <div class="text-right">
          <div class="h-10 border-b border-slate-400 w-44 ml-auto mb-1"></div>
          <p class="font-bold text-slate-800 text-[11px]">Authorized Signatory / Seal</p>
          <p class="text-[10px] text-slate-400">Silver Oak Residency Management</p>
        </div>
      </div>
    `;
  }

  // Letterhead
  document.getElementById("dossier-prop-name").textContent = propName;
  document.getElementById("dossier-prop-owner").textContent = `Landlord / Manager: ${ownerPhone}`;
  document.getElementById("dossier-ref-no").textContent = `REF: DOS-${tenant.id.toUpperCase()}-${new Date().getFullYear()}`;
  document.getElementById("dossier-gen-date").textContent = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

  const statusPill = document.getElementById("dossier-status-pill");
  statusPill.textContent = tenant.status;
  statusPill.className = `inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${tenant.status === 'Active' ? 'badge-paid' : (tenant.status === 'Vacated' ? 'badge-vacated' : 'badge-partial')}`;

  // Tenant Details
  document.getElementById("dossier-tenant-name").textContent = tenant.name;
  document.getElementById("dossier-tenant-phone").textContent = tenant.phone || "No phone recorded";
  document.getElementById("dossier-tenant-email").textContent = tenant.email || "No email on file";
  document.getElementById("dossier-room").textContent = tenant.room;
  document.getElementById("dossier-movein").textContent = tenant.moveInDate || "Not recorded";
  document.getElementById("dossier-next-due").textContent = tenant.status === 'Vacated' ? 'Vacated' : (tenant.nextRentDate || 'N/A');

  // Govt ID Section
  const idType = tenant.idProof?.type || "Govt ID Proof";
  const idNum = tenant.idProof?.number || "Not on file";
  const isVerified = tenant.idProof?.verified || false;

  document.getElementById("dossier-id-type").textContent = idType;
  document.getElementById("dossier-id-number").textContent = idNum;
  const verifiedBadge = document.getElementById("dossier-id-verified");
  verifiedBadge.textContent = isVerified ? "Verified Record" : "Pending Verification";
  verifiedBadge.className = `inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold ${isVerified ? 'badge-verified' : 'badge-unverified'}`;

  // Front & Back Aadhaar Photos
  const idImgContainer = document.getElementById("dossier-id-image-container");
  const frontImg = document.getElementById("dossier-id-front-image");
  const backImg = document.getElementById("dossier-id-back-image");

  const frontSrc = tenant.idProof?.frontImage || tenant.idProof?.documentImage;
  const backSrc = tenant.idProof?.backImage;

  if (frontSrc || backSrc) {
    idImgContainer.classList.remove("hidden");
    if (frontImg) {
      frontImg.src = frontSrc || "";
      frontImg.parentElement.style.display = frontSrc ? "block" : "none";
    }
    if (backImg) {
      backImg.src = backSrc || "";
      backImg.parentElement.style.display = backSrc ? "block" : "none";
    }
  } else {
    idImgContainer.classList.add("hidden");
  }

  // Financial Terms
  document.getElementById("dossier-rent-rate").textContent = `${curr}${formatNumber(tenant.rentAmount)}`;
  document.getElementById("dossier-maint-rate").textContent = `${curr}${formatNumber(tenant.maintenanceFee || 500)}`;
  document.getElementById("dossier-deposit-held").textContent = `${curr}${formatNumber(tenant.deposit || 0)}`;
  document.getElementById("dossier-meter-no").textContent = tenant.meterNo || "Not assigned";

  // Invoices History Table
  const tenantInvoices = state.rent
    .filter(r => r.tenantId === tenant.id)
    .sort((a, b) => b.month.localeCompare(a.month));

  const invTbody = document.getElementById("dossier-invoices-tbody");
  const invTfoot = document.getElementById("dossier-invoices-tfoot");

  let sumDue = 0;
  let sumPaid = 0;
  let sumBal = 0;

  if (tenantInvoices.length === 0) {
    invTbody.innerHTML = `<tr><td colspan="9" class="text-center py-4 text-slate-400">No rent statements recorded yet.</td></tr>`;
    invTfoot.innerHTML = "";
  } else {
    invTbody.innerHTML = tenantInvoices.map(inv => {
      sumDue += Number(inv.totalDue) || 0;
      sumPaid += Number(inv.paidAmount) || 0;
      sumBal += Number(inv.balance) || 0;

      return `
        <tr class="hover:bg-slate-50">
          <td class="py-2 px-3 font-semibold text-slate-900">${inv.month}</td>
          <td class="py-2 px-3">${curr}${formatNumber(inv.baseRent)}</td>
          <td class="py-2 px-3 text-amber-700">${curr}${formatNumber(inv.powerBill || 0)}</td>
          <td class="py-2 px-3 text-blue-700">${curr}${formatNumber(inv.maintenanceFee || 500)}</td>
          <td class="py-2 px-3 font-bold">${curr}${formatNumber(inv.totalDue)}</td>
          <td class="py-2 px-3 text-emerald-700 font-semibold">${curr}${formatNumber(inv.paidAmount)}</td>
          <td class="py-2 px-3 ${inv.balance > 0 ? 'text-rose-600 font-bold' : 'text-slate-400'}">${curr}${formatNumber(inv.balance)}</td>
          <td class="py-2 px-3 font-semibold text-[11px]">${inv.status}</td>
          <td class="py-2 px-3 text-slate-500 font-mono text-[10px]">${inv.proof?.txnRef || inv.paymentMethod || '-'}</td>
        </tr>
      `;
    }).join("");

    invTfoot.innerHTML = `
      <tr>
        <td colspan="4" class="py-2.5 px-3 uppercase text-[10px] text-slate-500">Total Financial Summary</td>
        <td class="py-2.5 px-3 text-slate-900">${curr}${formatNumber(sumDue)}</td>
        <td class="py-2.5 px-3 text-emerald-700">${curr}${formatNumber(sumPaid)}</td>
        <td class="py-2.5 px-3 ${sumBal > 0 ? 'text-rose-600' : 'text-slate-500'}">${curr}${formatNumber(sumBal)}</td>
        <td colspan="2" class="py-2.5 px-3 text-[11px] text-slate-500">${sumBal === 0 ? 'All Dues Cleared' : 'Balance Outstanding'}</td>
      </tr>
    `;
  }

  // Electricity Readings Table
  const tenantElec = state.electricity
    .filter(e => e.tenantId === tenant.id)
    .sort((a, b) => b.month.localeCompare(a.month));

  const elecTbody = document.getElementById("dossier-electricity-tbody");
  if (tenantElec.length === 0) {
    elecTbody.innerHTML = `<tr><td colspan="8" class="text-center py-4 text-slate-400">No electricity meter logs recorded.</td></tr>`;
  } else {
    elecTbody.innerHTML = tenantElec.map(e => `
      <tr class="hover:bg-slate-50">
        <td class="py-2 px-3 font-semibold text-slate-900">${e.month}</td>
        <td class="py-2 px-3 text-slate-600">${e.readingDate || '-'}</td>
        <td class="py-2 px-3 font-mono">${e.prevReading}</td>
        <td class="py-2 px-3 font-mono font-bold">${e.currReading}</td>
        <td class="py-2 px-3 font-black text-amber-600">${e.units} kWh</td>
        <td class="py-2 px-3 text-slate-500">${curr}${e.rate}</td>
        <td class="py-2 px-3 font-bold text-slate-900">${curr}${formatNumber(e.totalBill)}</td>
        <td class="py-2 px-3 text-[11px] font-semibold ${e.status === 'Paid' ? 'text-emerald-700' : 'text-amber-700'}">${e.status}</td>
      </tr>
    `).join("");
  }

  // Move-Out Final Clearance section (if vacated)
  const clearanceSec = document.getElementById("dossier-clearance-section");
  const clearanceContent = document.getElementById("dossier-clearance-content");

  if (tenant.status === "Vacated" && tenant.clearanceRecord) {
    const cr = tenant.clearanceRecord;
    clearanceSec.classList.remove("hidden");
    clearanceContent.innerHTML = `
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white p-3 rounded-xl border border-slate-200">
        <div><span class="text-slate-400 block text-[10px]">Vacate Date:</span><strong class="text-slate-900">${cr.vacateDate}</strong></div>
        <div><span class="text-slate-400 block text-[10px]">Final Meter:</span><strong class="text-amber-800">${cr.finalMeterReading} (${cr.finalUnits} u = ${curr}${formatNumber(cr.finalPowerCost)})</strong></div>
        <div><span class="text-slate-400 block text-[10px]">Total Deductions:</span><strong class="text-rose-600">${curr}${formatNumber(cr.totalDeductions)}</strong></div>
        <div><span class="text-slate-400 block text-[10px]">Net Refund Paid:</span><strong class="text-emerald-700">${curr}${formatNumber(cr.netRefundAmount)}</strong></div>
      </div>
      <p class="text-[11px] text-slate-500 pt-1">
        Settled via <strong>${cr.settlementMode}</strong> (Ref: <code class="font-mono text-slate-700">${cr.refundRef || 'None'}</code>) • Handover checklist verified.
      </p>
    `;
  } else {
    clearanceSec.classList.add("hidden");
  }

  openModal('modal-tenant-dossier');
}

function printTenantDossier() {
  window.print();
}

function openSelectTenantDossierModal() {
  if (state.tenants.length === 0) {
    showToast("No tenants available to export.", "info");
    return;
  }
  // Open the first active tenant by default, or ask user
  openTenantDossierModal(state.tenants[0].id);
}

// --- MOVE-OUT FINAL CLEARANCE & NOC SETTLEMENT ---

function openFinalClearanceModal(tenantId) {
  const tenant = state.tenants.find(t => t.id === tenantId);
  if (!tenant) return;

  activeClearanceTenantId = tenantId;
  const curr = state.settings.currency || "₹";

  document.getElementById("fc-tenant-id").value = tenantId;
  document.getElementById("fc-tenant-name").textContent = tenant.name;
  document.getElementById("fc-tenant-room").textContent = tenant.room;
  document.getElementById("fc-deposit-amount").textContent = `${curr}${formatNumber(tenant.deposit || 0)}`;

  // Defaults to today
  document.getElementById("fc-vacate-date").value = new Date().toISOString().split('T')[0];

  // Meter details
  const lastElec = state.electricity
    .filter(e => e.tenantId === tenantId)
    .sort((a, b) => b.month.localeCompare(a.month))[0];

  const prevReading = lastElec ? lastElec.currReading : (tenant.baseReading || 0);
  document.getElementById("fc-meter-serial").textContent = `Meter: ${tenant.meterNo || 'Sub-meter'}`;
  document.getElementById("fc-prev-reading").value = prevReading;
  document.getElementById("fc-final-reading").value = prevReading;

  // Unpaid invoices
  const unpaidInvoices = state.rent.filter(r => r.tenantId === tenantId && r.balance > 0);
  const unpaidTotal = unpaidInvoices.reduce((sum, r) => sum + (Number(r.balance) || 0), 0);

  document.getElementById("fc-unpaid-invoices-count").textContent = `${unpaidInvoices.length} unpaid bill${unpaidInvoices.length !== 1 ? 's' : ''}`;
  document.getElementById("fc-unpaid-invoices-total").textContent = `${curr}${formatNumber(unpaidTotal)}`;

  // Reset deduction inputs
  document.getElementById("fc-repair-amount").value = 0;
  document.getElementById("fc-repair-notes").value = "";
  document.getElementById("fc-cleaning-amount").value = 0;
  document.getElementById("fc-cleaning-notes").value = "";
  document.getElementById("fc-refund-ref").value = `REF-${Math.floor(10000000 + Math.random() * 90000000)}`;

  calculateClearanceSettlement();
  openModal('modal-final-clearance');
}

function calculateClearanceSettlement() {
  const tenantId = document.getElementById("fc-tenant-id").value;
  const tenant = state.tenants.find(t => t.id === tenantId);
  if (!tenant) return;

  const curr = state.settings.currency || "₹";
  const deposit = Number(tenant.deposit) || 0;

  // Final electricity calculation
  const prevReading = Number(document.getElementById("fc-prev-reading").value) || 0;
  const finalReading = Number(document.getElementById("fc-final-reading").value) || prevReading;
  const rate = state.settings.defaultRate || 8.5;

  const units = Math.max(0, finalReading - prevReading);
  const powerCost = units * rate;

  document.getElementById("fc-final-units").textContent = units;
  document.getElementById("fc-final-power-cost").textContent = `${curr}${formatNumber(powerCost)}`;

  // Unpaid past bills
  const unpaidInvoices = state.rent.filter(r => r.tenantId === tenantId && r.balance > 0);
  const unpaidTotal = unpaidInvoices.reduce((sum, r) => sum + (Number(r.balance) || 0), 0);

  // Repairs & Cleaning
  const repairAmount = Number(document.getElementById("fc-repair-amount").value) || 0;
  const cleaningAmount = Number(document.getElementById("fc-cleaning-amount").value) || 0;

  const totalDeductions = unpaidTotal + powerCost + repairAmount + cleaningAmount;
  const netSettlement = deposit - totalDeductions;

  const banner = document.getElementById("fc-settlement-banner");
  const label = document.getElementById("fc-settlement-label");
  const val = document.getElementById("fc-settlement-value");
  const sub = document.getElementById("fc-settlement-sub");

  if (netSettlement >= 0) {
    banner.className = "p-4 rounded-2xl border text-center transition bg-emerald-50 border-emerald-200 text-emerald-900";
    label.textContent = "Refund Payable to Tenant:";
    val.textContent = `${curr}${formatNumber(netSettlement)}`;
    sub.textContent = `Security Deposit (${curr}${formatNumber(deposit)}) - Total Deductions (${curr}${formatNumber(totalDeductions)})`;
  } else {
    banner.className = "p-4 rounded-2xl border text-center transition bg-rose-50 border-rose-200 text-rose-900";
    label.textContent = "Tenant Has Pending Balance to Pay:";
    val.textContent = `${curr}${formatNumber(Math.abs(netSettlement))}`;
    sub.textContent = `Total Deductions (${curr}${formatNumber(totalDeductions)}) exceed Deposit (${curr}${formatNumber(deposit)})`;
  }
}

function handleConfirmFinalClearance(e) {
  e.preventDefault();
  const tenantId = document.getElementById("fc-tenant-id").value;
  const tenant = state.tenants.find(t => t.id === tenantId);
  if (!tenant) return;

  const vacateDate = document.getElementById("fc-vacate-date").value;
  const prevReading = Number(document.getElementById("fc-prev-reading").value) || 0;
  const finalReading = Number(document.getElementById("fc-final-reading").value) || prevReading;
  const rate = state.settings.defaultRate || 8.5;
  const units = Math.max(0, finalReading - prevReading);
  const finalPowerCost = units * rate;

  const unpaidInvoices = state.rent.filter(r => r.tenantId === tenantId && r.balance > 0);
  const unpaidTotal = unpaidInvoices.reduce((sum, r) => sum + (Number(r.balance) || 0), 0);

  const repairAmount = Number(document.getElementById("fc-repair-amount").value) || 0;
  const repairNotes = document.getElementById("fc-repair-notes").value.trim();
  const cleaningAmount = Number(document.getElementById("fc-cleaning-amount").value) || 0;
  const cleaningNotes = document.getElementById("fc-cleaning-notes").value.trim();

  const totalDeductions = unpaidTotal + finalPowerCost + repairAmount + cleaningAmount;
  const deposit = Number(tenant.deposit) || 0;
  const netRefund = deposit - totalDeductions;

  const mode = document.getElementById("fc-refund-mode").value;
  const ref = document.getElementById("fc-refund-ref").value.trim();

  // 1. Mark Tenant as Vacated
  tenant.status = "Vacated";
  tenant.clearanceRecord = {
    vacateDate: vacateDate,
    finalMeterReading: finalReading,
    finalUnits: units,
    finalPowerCost: finalPowerCost,
    unpaidInvoicesTotal: unpaidTotal,
    repairAmount: repairAmount,
    repairNotes: repairNotes || "Standard wear and tear repairs",
    cleaningAmount: cleaningAmount,
    cleaningNotes: cleaningNotes || "Move-out room cleaning",
    totalDeductions: totalDeductions,
    originalDeposit: deposit,
    netRefundAmount: netRefund,
    settlementMode: mode,
    refundRef: ref,
    clearedAt: new Date().toISOString()
  };

  // 2. Mark any pending invoices as Settled via Move-Out
  unpaidInvoices.forEach(inv => {
    inv.status = "Paid";
    inv.paidAmount = inv.totalDue;
    inv.balance = 0;
    inv.paymentDate = vacateDate;
    inv.notes = `Settled in full via Move-Out Final Clearance`;
  });

  // 3. Log final electricity reading
  if (units > 0) {
    const finalMonth = vacateDate.slice(0, 7);
    state.electricity.push({
      id: "el_" + Date.now(),
      tenantId: tenant.id,
      month: finalMonth,
      readingDate: vacateDate,
      prevReading: prevReading,
      currReading: finalReading,
      units: units,
      rate: rate,
      fixedCharge: 0,
      totalBill: finalPowerCost,
      status: "Paid",
      notes: "Move-Out final meter reading"
    });
  }

  saveData();
  closeModal('modal-final-clearance');
  renderAll();

  // Immediately display the official NOC certificate
  openNocModal(tenant.id);
  showToast(`Final clearance completed for ${tenant.name}! Room ${tenant.room} marked as Vacated.`, "success");
}

// Open Move-Out No Objection Certificate (NOC) Modal
function openNocModal(tenantId) {
  const tenant = state.tenants.find(t => t.id === tenantId);
  if (!tenant || !tenant.clearanceRecord) {
    showToast("This tenant does not have a move-out clearance record yet.", "info");
    return;
  }

  const cr = tenant.clearanceRecord;
  const curr = state.settings.currency || "₹";
  const propName = state.settings.propertyName || "Silver Oak Residency";
  const ownerPhone = state.settings.ownerPhone || "+91 98765 43210";

  document.getElementById("noc-prop-name").textContent = propName;
  document.getElementById("noc-prop-phone").textContent = `Phone: ${ownerPhone}`;
  document.getElementById("noc-cert-no").textContent = `NOC-${cr.vacateDate.replace(/-/g, "")}-${tenant.room.replace(/\D/g, "")}`;
  document.getElementById("noc-cert-date").textContent = new Date(cr.vacateDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

  document.getElementById("noc-tenant-name").textContent = tenant.name;
  document.getElementById("noc-room-no").textContent = tenant.room;
  document.getElementById("noc-movein-date").textContent = tenant.moveInDate || "Start of tenancy";
  document.getElementById("noc-vacate-date").textContent = cr.vacateDate;

  // Breakdown values
  document.getElementById("noc-deposit-val").textContent = `${curr}${formatNumber(cr.originalDeposit)}`;
  document.getElementById("noc-unpaid-val").textContent = `${curr}${formatNumber(cr.unpaidInvoicesTotal)}`;
  document.getElementById("noc-meter-units").textContent = cr.finalUnits;
  document.getElementById("noc-final-power-val").textContent = `${curr}${formatNumber(cr.finalPowerCost)}`;
  document.getElementById("noc-repairs-val").textContent = `${curr}${formatNumber(cr.repairAmount)}`;
  document.getElementById("noc-cleaning-val").textContent = `${curr}${formatNumber(cr.cleaningAmount)}`;

  document.getElementById("noc-net-settled").textContent = `${curr}${formatNumber(cr.netRefundAmount)}`;
  document.getElementById("noc-refund-mode").textContent = cr.settlementMode;
  document.getElementById("noc-refund-ref").textContent = cr.refundRef || "Direct Settlement";

  openModal('modal-noc-receipt');
}

// --- CRUD OPERATIONS (TENANTS, ELECTRICITY, RENT) ---

function handleSaveTenant(e) {
  e.preventDefault();
  try {
    const id = document.getElementById("tenant-id").value;
    const nameEl = document.getElementById("tenant-name");
    const roomEl = document.getElementById("tenant-room");
    const phoneEl = document.getElementById("tenant-phone");
    const emailEl = document.getElementById("tenant-email");
    const pinEl = document.getElementById("tenant-pin");
    const rentEl = document.getElementById("tenant-rent");
    const maintEl = document.getElementById("tenant-maintenance");
    const depositEl = document.getElementById("tenant-deposit");
    const statusEl = document.getElementById("tenant-status");
    const moveinEl = document.getElementById("tenant-movein");
    const nextdueEl = document.getElementById("tenant-next-due");
    const meterEl = document.getElementById("tenant-meter");
    const baseReadingEl = document.getElementById("tenant-base-reading");

    // Govt ID elements
    const idTypeEl = document.getElementById("tenant-id-type");
    const idNumberEl = document.getElementById("tenant-id-number");
    const idVerifiedEl = document.getElementById("tenant-id-verified");

    const name = nameEl ? nameEl.value.trim() : "";
    const room = roomEl ? roomEl.value.trim() : "";
    const phone = phoneEl ? phoneEl.value.trim() : "";
    const email = emailEl ? emailEl.value.trim() : "";
    const pin = (pinEl && pinEl.value.trim()) ? pinEl.value.trim() : "1234";
    const rentAmount = rentEl ? Number(rentEl.value) : 0;
    const maintenanceFee = maintEl ? Number(maintEl.value) : (state.settings.defaultMaintenanceFee || 500);
    const deposit = depositEl ? Number(depositEl.value) : 0;
    const status = statusEl ? statusEl.value : "Active";
    const moveInDate = moveinEl ? moveinEl.value : "";
    const nextRentDate = nextdueEl ? nextdueEl.value : "";
    const meterNo = meterEl ? meterEl.value.trim() : "";
    const baseReading = baseReadingEl ? Number(baseReadingEl.value) : 0;

    const idType = idTypeEl ? idTypeEl.value : "Aadhaar Card";
    const idNumber = idNumberEl ? idNumberEl.value.trim() : "";
    const idVerified = idVerifiedEl ? idVerifiedEl.checked : false;

    if (!name || !room || !phone) {
      showToast("Please fill in Name, Room, and Phone Number.", "error");
      return;
    }

    if (id) {
      // Edit existing tenant
      const index = state.tenants.findIndex(t => t.id === id);
      if (index !== -1) {
        const existingProof = state.tenants[index].idProof || {};
        state.tenants[index] = {
          ...state.tenants[index],
          name, room, phone, email, pin, rentAmount, maintenanceFee, deposit, status,
          moveInDate, nextRentDate, meterNo, baseReading,
          idProof: {
            type: idType,
            number: idNumber,
            frontImage: currentTenantFrontImageBase64 || existingProof.frontImage || existingProof.documentImage || "",
            backImage: currentTenantBackImageBase64 || existingProof.backImage || "",
            documentImage: currentTenantFrontImageBase64 || existingProof.frontImage || existingProof.documentImage || "",
            verified: idVerified
          }
        };
        showToast("Tenant details updated successfully!", "success");
      }
    } else {
      // Create new tenant
      const newTenant = {
        id: "t_" + Date.now(),
        name, room, phone, email, pin, rentAmount, maintenanceFee, deposit, status,
        moveInDate, nextRentDate, meterNo, baseReading,
        idProof: {
            type: idType,
            number: idNumber,
            frontImage: currentTenantFrontImageBase64 || existingProof.frontImage || existingProof.documentImage || "",
            backImage: currentTenantBackImageBase64 || existingProof.backImage || "",
            documentImage: currentTenantFrontImageBase64 || existingProof.frontImage || existingProof.documentImage || "",
            verified: idVerified
          }
      };
      state.tenants.push(newTenant);
      showToast("New tenant added successfully!", "success");
    }

    currentTenantIdImageBase64 = null;
    saveData();
    closeModal('modal-tenant');
    renderAll();
  } catch (err) {
    console.error("Error saving tenant:", err);
    showToast("Error saving tenant: " + err.message, "error");
  }
}

function handleSaveElectricity(e) {
  e.preventDefault();
  const id = document.getElementById("electricity-id").value;
  const tenantId = document.getElementById("elec-tenant-id").value;
  const month = document.getElementById("elec-month").value;
  const prevReading = Number(document.getElementById("elec-prev-reading").value) || 0;
  const currReading = Number(document.getElementById("elec-curr-reading").value) || 0;
  const rate = Number(document.getElementById("elec-rate").value) || 8.5;
  const fixedCharge = Number(document.getElementById("elec-fixed-charge").value) || 0;
  const readingDate = document.getElementById("elec-date").value || new Date().toISOString().split('T')[0];
  const status = document.getElementById("elec-status").value;
  const notes = document.getElementById("elec-notes").value.trim();

  const units = Math.max(0, currReading - prevReading);
  const totalBill = (units * rate) + fixedCharge;

  if (id) {
    const idx = state.electricity.findIndex(e => e.id === id);
    if (idx !== -1) {
      state.electricity[idx] = {
        ...state.electricity[idx],
        tenantId, month, prevReading, currReading, units, rate, fixedCharge, totalBill, readingDate, status, notes
      };
      showToast("Electricity reading updated!", "success");
    }
  } else {
    state.electricity.push({
      id: "el_" + Date.now(),
      tenantId, month, prevReading, currReading, units, rate, fixedCharge, totalBill, readingDate, status, notes
    });
    showToast("Electricity reading logged successfully!", "success");
  }

  // Automation: Auto-update or link to corresponding rent statement
    const matchingRent = state.rent.find(r => r.tenantId === tenantId && r.month === month && r.status !== 'Paid');
    if (matchingRent) {
      matchingRent.powerBill = totalBill;
      matchingRent.totalDue = (Number(matchingRent.baseRent) || 0) + totalBill + (Number(matchingRent.maintenanceFee) || 500) + (Number(matchingRent.otherAmount) || 0);
      matchingRent.balance = Math.max(0, matchingRent.totalDue - (Number(matchingRent.paidAmount) || 0));
      showToast(`Auto-linked electricity bill (₹${formatNumber(totalBill)}) to ${month} Rent Invoice!`, "info");
    }

    saveData();
    closeModal('modal-electricity');
    renderAll();
}

function handleSaveRent(e) {
  e.preventDefault();
  const id = document.getElementById("rent-id").value;
  const tenantId = document.getElementById("rent-tenant-id").value;
  const month = document.getElementById("rent-month").value;
  const baseRent = Number(document.getElementById("rent-base-amount").value) || 0;
  const powerBill = Number(document.getElementById("rent-power-amount").value) || 0;
  const maintenanceFee = Number(document.getElementById("rent-maintenance-amount").value) || 0;
  const otherAmount = Number(document.getElementById("rent-other-amount").value) || 0;
  const paidAmount = Number(document.getElementById("rent-paid-amount").value) || 0;
  const status = document.getElementById("rent-status").value;
  const paymentMethod = document.getElementById("rent-method").value;
  const paymentDate = document.getElementById("rent-paid-date").value;
  const notes = document.getElementById("rent-notes").value.trim();

  const totalDue = baseRent + powerBill + maintenanceFee + otherAmount;
  const balance = Math.max(0, totalDue - paidAmount);

  // Link to electricity log
  const linkedElec = state.electricity.find(el => el.tenantId === tenantId && el.month === month);
  const meterReadingId = linkedElec ? linkedElec.id : "";

  if (id) {
    const idx = state.rent.findIndex(r => r.id === id);
    if (idx !== -1) {
      state.rent[idx] = {
        ...state.rent[idx],
        tenantId, month, baseRent, powerBill, maintenanceFee, otherAmount, totalDue, paidAmount, balance, status, paymentMethod, paymentDate, notes, meterReadingId
      };
      showToast("Rent invoice updated!", "success");
    }
  } else {
    state.rent.push({
      id: "inv_" + (100 + state.rent.length + 1),
      tenantId, month, baseRent, powerBill, maintenanceFee, otherAmount, totalDue, paidAmount, balance, status, paymentMethod, paymentDate, notes, meterReadingId
    });
    showToast("Rent invoice created!", "success");
  }

  saveData();
  closeModal('modal-rent');
  renderAll();
}

// Edit & Delete Helpers
function editTenant(id) {
  const tenant = state.tenants.find(t => t.id === id);
  if (!tenant) return;

  document.getElementById("modal-tenant-title").textContent = "Edit Tenant Details";
  document.getElementById("tenant-id").value = tenant.id;
  document.getElementById("tenant-name").value = tenant.name || "";
  document.getElementById("tenant-room").value = tenant.room || "";
  document.getElementById("tenant-phone").value = tenant.phone || "";
  document.getElementById("tenant-email").value = tenant.email || "";
  document.getElementById("tenant-pin").value = tenant.pin || "";
  document.getElementById("tenant-rent").value = tenant.rentAmount || 0;
  document.getElementById("tenant-maintenance").value = tenant.maintenanceFee !== undefined ? tenant.maintenanceFee : 500;
  document.getElementById("tenant-deposit").value = tenant.deposit || 0;
  document.getElementById("tenant-status").value = tenant.status || "Active";
  document.getElementById("tenant-movein").value = tenant.moveInDate || "";
  document.getElementById("tenant-next-due").value = tenant.nextRentDate || "";
  document.getElementById("tenant-meter").value = tenant.meterNo || "";
  document.getElementById("tenant-base-reading").value = tenant.baseReading || 0;

  // Govt ID fields
  document.getElementById("tenant-id-type").value = tenant.idProof?.type || "Aadhaar Card";
  document.getElementById("tenant-id-number").value = tenant.idProof?.number || "";
  document.getElementById("tenant-id-verified").checked = tenant.idProof?.verified || false;

  // Front Photo Preview
  const frontBox = document.getElementById("tenant-front-preview-box");
  const frontImg = document.getElementById("tenant-front-preview-img");
  const frontSrc = tenant.idProof?.frontImage || tenant.idProof?.documentImage;
  if (frontSrc) {
    frontImg.src = frontSrc;
    frontBox.classList.remove("hidden");
  } else {
    frontBox.classList.add("hidden");
  }

  // Back Photo Preview
  const backBox = document.getElementById("tenant-back-preview-box");
  const backImg = document.getElementById("tenant-back-preview-img");
  const backSrc = tenant.idProof?.backImage;
  if (backSrc) {
    backImg.src = backSrc;
    backBox.classList.remove("hidden");
  } else {
    backBox.classList.add("hidden");
  }

  currentTenantFrontImageBase64 = null;
  currentTenantBackImageBase64 = null;

  openModal('modal-tenant');
}

function deleteTenant(id) {
  const tenant = state.tenants.find(t => t.id === id);
  if (!tenant) return;

  if (confirm(`Are you sure you want to delete ${tenant.name} (${tenant.room})?`)) {
    state.tenants = state.tenants.filter(t => t.id !== id);
    saveData();
    renderAll();
    showToast("Tenant deleted.", "info");
  }
}

function logMeterForTenant(tenantId) {
  openModal('modal-electricity');
  const select = document.getElementById("elec-tenant-id");
  if (select) {
    select.value = tenantId;
    handleTenantSelectForPower(tenantId);
  }
}

function createBillForTenant(tenantId) {
  openModal('modal-rent');
  const select = document.getElementById("rent-tenant-id");
  if (select) {
    select.value = tenantId;
    handleTenantSelectForRent(tenantId);
  }
}

function editElectricity(id) {
  const log = state.electricity.find(e => e.id === id);
  if (!log) return;

  document.getElementById("electricity-id").value = log.id;
  document.getElementById("elec-tenant-id").value = log.tenantId;
  document.getElementById("elec-month").value = log.month;
  document.getElementById("elec-prev-reading").value = log.prevReading;
  document.getElementById("elec-curr-reading").value = log.currReading;
  document.getElementById("elec-rate").value = log.rate;
  document.getElementById("elec-fixed-charge").value = log.fixedCharge;
  document.getElementById("elec-date").value = log.readingDate || "";
  document.getElementById("elec-status").value = log.status;
  document.getElementById("elec-notes").value = log.notes || "";

  calculatePowerBillModal();
  openModal('modal-electricity');
}

function togglePowerStatus(id) {
  const log = state.electricity.find(e => e.id === id);
  if (!log) return;
  log.status = log.status === "Paid" ? "Unpaid" : "Paid";
  saveData();
  renderElectricityTable();
  showToast(`Power bill status set to ${log.status}`, "info");
}

function deleteElectricity(id) {
  if (confirm("Delete this meter reading log?")) {
    state.electricity = state.electricity.filter(e => e.id !== id);
    saveData();
    renderAll();
    showToast("Reading deleted.", "info");
  }
}

function editRentInvoice(id) {
  const inv = state.rent.find(r => r.id === id);
  if (!inv) return;

  document.getElementById("rent-id").value = inv.id;
  document.getElementById("rent-tenant-id").value = inv.tenantId;
  document.getElementById("rent-month").value = inv.month;
  document.getElementById("rent-base-amount").value = inv.baseRent;
  document.getElementById("rent-power-amount").value = inv.powerBill || 0;
  document.getElementById("rent-maintenance-amount").value = inv.maintenanceFee !== undefined ? inv.maintenanceFee : 500;
  document.getElementById("rent-other-amount").value = inv.otherAmount || 0;
  document.getElementById("rent-paid-amount").value = inv.paidAmount;
  document.getElementById("rent-status").value = inv.status;
  document.getElementById("rent-method").value = inv.paymentMethod || "UPI";
  document.getElementById("rent-paid-date").value = inv.paymentDate || "";
  document.getElementById("rent-notes").value = inv.notes || "";

  calculateRentTotalModal();
  openModal('modal-rent');
}

function deleteRentInvoice(id) {
  if (confirm("Delete this rent invoice?")) {
    state.rent = state.rent.filter(r => r.id !== id);
    saveData();
    renderAll();
    showToast("Rent invoice deleted.", "info");
  }
}

// Open Printable Rent Receipt
function openReceiptModal(rentInvoiceId) {
  const inv = state.rent.find(r => r.id === rentInvoiceId);
  if (!inv) return;

  const tenant = state.tenants.find(t => t.id === inv.tenantId) || { name: "Tenant", room: "Room", phone: "" };
  const curr = state.settings.currency || "₹";

  document.getElementById("receipt-property-name").textContent = state.settings.propertyName || "Silver Oak Residency";
  document.getElementById("receipt-landlord-phone").textContent = `Phone: ${state.settings.ownerPhone || "+91 98765 43210"}`;
  document.getElementById("receipt-no").textContent = inv.id;
  document.getElementById("receipt-date").textContent = inv.paymentDate || new Date().toISOString().split('T')[0];

  const badge = document.getElementById("receipt-badge");
  badge.textContent = inv.status;
  badge.className = `px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${inv.status === 'Paid' ? 'badge-paid' : 'badge-pending'}`;

  document.getElementById("receipt-tenant-name").textContent = tenant.name;
  document.getElementById("receipt-tenant-phone").textContent = tenant.phone || "";
  document.getElementById("receipt-room").textContent = tenant.room;
  document.getElementById("receipt-month").textContent = inv.month;

  // Electricity Breakdown
  const elecSec = document.getElementById("receipt-electricity-section");
  const linkedElec = state.electricity.find(e => e.tenantId === inv.tenantId && e.month === inv.month);

  if (linkedElec && inv.powerBill > 0) {
    elecSec.classList.remove("hidden");
    document.getElementById("receipt-meter-no").textContent = `Meter: ${tenant.meterNo || 'Sub-meter'}`;
    document.getElementById("receipt-prev-reading").textContent = linkedElec.prevReading;
    document.getElementById("receipt-curr-reading").textContent = linkedElec.currReading;
    document.getElementById("receipt-units").textContent = linkedElec.units;
    document.getElementById("receipt-rate").textContent = linkedElec.rate;
  } else {
    elecSec.classList.add("hidden");
  }

  // Invoice Line Items
  document.getElementById("receipt-rent-amount").textContent = formatNumber(inv.baseRent);
  document.getElementById("receipt-power-amount").textContent = formatNumber(inv.powerBill || 0);
  document.getElementById("receipt-maintenance-amount").textContent = formatNumber(inv.maintenanceFee || 500);

  const otherRow = document.getElementById("receipt-other-row");
  if (inv.otherAmount && inv.otherAmount > 0) {
    otherRow.classList.remove("hidden");
    document.getElementById("receipt-other-amount").textContent = formatNumber(inv.otherAmount);
  } else {
    otherRow.classList.add("hidden");
  }

  document.getElementById("receipt-total-due").textContent = formatNumber(inv.totalDue);
  document.getElementById("receipt-payment-mode").textContent = inv.paymentMethod || "UPI";
  document.getElementById("receipt-paid-amount").textContent = formatNumber(inv.paidAmount);
  document.getElementById("receipt-balance-amount").textContent = formatNumber(inv.balance);

  openModal('modal-receipt');
}

// --- SETTINGS, BACKUP & CHARTS ---

function saveSettings() {
  const propName = document.getElementById("setting-property-name").value.trim();
  const phone = document.getElementById("setting-owner-phone").value.trim();
  const curr = document.getElementById("setting-currency").value.trim();
  const rate = Number(document.getElementById("setting-default-rate").value) || 8.5;
  const maint = Number(document.getElementById("setting-default-maintenance").value) || 500;
  const pin = document.getElementById("setting-owner-pin").value.trim();
  const cloudUrl = (document.getElementById("setting-cloud-sync-url")?.value || "").trim();

  state.settings.propertyName = propName || "Suryawanshi Nivas";
  state.settings.ownerPhone = phone || "+91 98765 43210";
  state.settings.currency = curr || "₹";
  state.settings.defaultRate = rate;
  state.settings.defaultMaintenanceFee = maint;
  state.settings.cloudSyncUrl = cloudUrl;
  if (cloudUrl) {
    localStorage.setItem('tp_cloud_sync_url', cloudUrl);
  } else {
    localStorage.removeItem('tp_cloud_sync_url');
  }
  if (pin) {
    state.settings.ownerPin = pin;
  }

  saveData();
  closeModal('modal-settings');
  renderAll();
  showToast("Settings and property preferences saved!", "success");
}

function exportDataJSON() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `tenantpulse_backup_${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  showToast("Full backup JSON exported successfully!", "success");
}

function importDataJSON(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    try {
      const imported = JSON.parse(event.target.result);
      if (imported.tenants && imported.electricity && imported.rent) {
        state.tenants = imported.tenants;
        state.electricity = imported.electricity;
        state.rent = imported.rent;
        if (imported.settings) state.settings = imported.settings;
        saveData();
        renderAll();
        closeModal('modal-settings');
        showToast("Backup data restored successfully!", "success");
      } else {
        showToast("Invalid JSON file structure.", "error");
      }
    } catch (err) {
      showToast("Error parsing JSON backup file.", "error");
    }
  };
  reader.readAsText(file);
}

function resetToSampleData() {
  if (confirm("Reset all data to default demo data? All custom properties and entries will be replaced.")) {
    localStorage.removeItem(STORAGE_KEYS.PROPERTIES);
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_PROP);
    localStorage.removeItem(STORAGE_KEYS.TENANTS);
    localStorage.removeItem(STORAGE_KEYS.ELECTRICITY);
    localStorage.removeItem(STORAGE_KEYS.RENT);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    sessionStorage.removeItem(STORAGE_KEYS.AUTH);
    loadData();
    applyRoleView();
    renderAll();
    closeModal('modal-settings');
    showToast("Application reset to sample demo data.", "info");
  }
}

// Chart.js Visualizations
function renderCharts() {
  renderRevenueChart();
  renderPowerChart();
}

function renderRevenueChart() {
  const ctx = document.getElementById("revenueChart");
  if (!ctx) return;

  const monthsMap = {};
  state.rent.forEach(r => {
    if (!monthsMap[r.month]) {
      monthsMap[r.month] = { invoiced: 0, collected: 0 };
    }
    monthsMap[r.month].invoiced += Number(r.totalDue) || 0;
    monthsMap[r.month].collected += Number(r.paidAmount) || 0;
  });

  const sortedMonths = Object.keys(monthsMap).sort().slice(-6);
  const invoicedData = sortedMonths.map(m => monthsMap[m].invoiced);
  const collectedData = sortedMonths.map(m => monthsMap[m].collected);

  if (revenueChartInstance) {
    revenueChartInstance.destroy();
  }

  revenueChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sortedMonths.map(m => {
        const d = new Date(m + "-01");
        return d.toLocaleString('default', { month: 'short' });
      }),
      datasets: [
        {
          label: 'Total Invoiced Rent',
          data: invoicedData,
          backgroundColor: '#c7d2fe',
          borderRadius: 8
        },
        {
          label: 'Actually Collected',
          data: collectedData,
          backgroundColor: '#4f46e5',
          borderRadius: 8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top', labels: { boxWidth: 12, font: { size: 11 } } },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.dataset.label}: ${state.settings.currency || "₹"}${formatNumber(ctx.raw)}`
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { callback: (val) => `${state.settings.currency || "₹"}${formatNumber(val)}`, font: { size: 10 } }
        },
        x: { ticks: { font: { size: 11 } } }
      }
    }
  });
}

function renderPowerChart() {
  const ctx = document.getElementById("powerChart");
  if (!ctx) return;

  const roomPowerMap = {};
  state.electricity.forEach(e => {
    const tenant = state.tenants.find(t => t.id === e.tenantId);
    const room = tenant ? tenant.room : "Room";
    roomPowerMap[room] = (roomPowerMap[room] || 0) + (Number(e.units) || 0);
  });

  const labels = Object.keys(roomPowerMap);
  const data = Object.values(roomPowerMap);

  if (powerChartInstance) {
    powerChartInstance.destroy();
  }

  if (labels.length === 0) return;

  powerChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: [
          '#f59e0b',
          '#6366f1',
          '#10b981',
          '#ec4899',
          '#3b82f6',
          '#8b5cf6'
        ],
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.label}: ${ctx.raw} kWh Units`
          }
        }
      },
      cutout: '65%'
    }
  });
}

// Navigation Tab Switcher (defensive: a render error must not break navigation)
function switchTab(tabId) {
  const validTabs = ['dashboard', 'tenants', 'electricity', 'rent', 'calculator', 'tenant-portal'];
  if (!validTabs.includes(tabId)) {
    console.warn('Unknown tab requested:', tabId);
    return;
  }

  document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.nav-tab').forEach(el => {
    el.classList.remove('border-brand-600', 'text-brand-600');
    el.classList.add('border-transparent', 'text-slate-500');
  });

  // Display the requested tab first; content rendering is isolated below.
  const activeContent = document.getElementById(`tab-${tabId}`);
  if (activeContent) activeContent.classList.remove('hidden');

  const activeBtn = document.getElementById(`tab-btn-${tabId}`);
  if (activeBtn) {
    activeBtn.classList.remove('border-transparent', 'text-slate-500');
    activeBtn.classList.add('border-brand-600', 'text-brand-600');
  }

  const renderers = {
    dashboard: renderDashboard,
    tenants: renderTenants,
    electricity: renderElectricityTable,
    rent: renderRentLedger,
    calculator: updateTabCalculator,
    'tenant-portal': renderTenantPortal
  };
  try {
    renderers[tabId]();
  } catch (error) {
    console.error(`Failed to render tab '${tabId}':`, error);
    if (typeof showToast === 'function') showToast(`Some ${tabId} content failed to load. Check Console (F12).`, 'error');
  }

  try { if (window.lucide?.createIcons) lucide.createIcons(); } catch (error) { console.warn('Icon rendering failed:', error); }
}

// Modal Handlers
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;

  // Specific initializers
  if (modalId === 'modal-tenant' && !document.getElementById("tenant-id").value) {
    document.getElementById("modal-tenant-title").textContent = "Add New Tenant";
    document.getElementById("form-tenant").reset();
    document.getElementById("tenant-id").value = "";
    document.getElementById("tenant-pin").value = "";
    document.getElementById("tenant-maintenance").value = state.settings.defaultMaintenanceFee || 500;
    const today = new Date().toISOString().split('T')[0];
    document.getElementById("tenant-movein").value = today;
    const nextDue = new Date();
    nextDue.setDate(nextDue.getDate() + 30);
    document.getElementById("tenant-next-due").value = nextDue.toISOString().split('T')[0];
    clearTenantIdFrontImage();
    clearTenantIdBackImage();
  }

  if (modalId === 'modal-auth') {
    wipeAllAuthFields();
  }

  if (modalId === 'modal-electricity' && !document.getElementById("electricity-id").value) {
    document.getElementById("elec-month").value = new Date().toISOString().slice(0, 7);
    document.getElementById("elec-date").value = new Date().toISOString().split('T')[0];
    document.getElementById("elec-rate").value = state.settings.defaultRate || 8.5;
  }

  if (modalId === 'modal-rent' && !document.getElementById("rent-id").value) {
    document.getElementById("rent-month").value = new Date().toISOString().slice(0, 7);
    document.getElementById("rent-maintenance-amount").value = state.settings.defaultMaintenanceFee || 500;
  }

  if (modalId === 'modal-settings') {
    document.getElementById("setting-property-name").value = state.settings.propertyName || "Suryawanshi Nivas";
    document.getElementById("setting-owner-phone").value = state.settings.ownerPhone || "+91 98765 43210";
    document.getElementById("setting-currency").value = state.settings.currency || "₹";
    document.getElementById("setting-default-rate").value = state.settings.defaultRate || 8.5;
    document.getElementById("setting-default-maintenance").value = state.settings.defaultMaintenanceFee || 500;
    document.getElementById("setting-owner-pin").value = "";
    const cloudEl = document.getElementById("setting-cloud-sync-url");
    if (cloudEl) cloudEl.value = getCloudSyncUrl();
  }

  modal.classList.remove('hidden');
  lucide.createIcons();
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
    if (modalId === 'modal-auth') {
      wipeAllAuthFields();
    }
  }
}

// Utilities
function formatNumber(num) {
  if (isNaN(num)) return "0";
  return Number(num).toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  const bg = type === "success" ? "bg-emerald-600" : (type === "error" ? "bg-rose-600" : (type === "warning" ? "bg-amber-600" : "bg-slate-900"));

  toast.className = `${bg} text-white px-4 py-3 rounded-2xl shadow-xl text-xs font-semibold flex items-center space-x-2 transition-all transform translate-y-2 opacity-0 pointer-events-auto max-w-sm`;
  toast.innerHTML = `
    <span class="flex-1">${message}</span>
    <button onclick="this.parentElement.remove()" class="text-white/80 hover:text-white p-1">
      &times;
    </button>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.remove("translate-y-2", "opacity-0");
  }, 10);

  setTimeout(() => {
    toast.classList.add("translate-y-2", "opacity-0");
    setTimeout(() => toast.remove(), 250);
  }, 4000);
}
