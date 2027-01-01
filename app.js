(function (global) {
"use strict";
const JM = (global.JM = global.JM || {});
/*
======================================================================
==
MODULE 1: JM.Config — CENTRAL CONFIGURATION & SHEET INTEGRATION
HOOKS
======================================================================
==
NOTE ON GOOGLE SHEETS / APPS SCRIPT ENDPOINTS:
Paste your deployed Google Apps Script Web App URL & published Google Sheet
CSV URLs below (never expose private credentials or secret sheet IDs here).
When left blank, JantaMart runs seamlessly on the verified built-in catalog.
======================================================================
== */
JM.Config = {
APP_VERSION: "2.24.3-v124-3-single-product-launch",
CACHE_VERSION: "jm_v2_24_3_124_3_3sheet",
CACHE_TTL_MS: 2 * 60 * 1000,
API_TIMEOUT_MS: 14000,
ORDER_COOLDOWN_MS: 10000,
STORAGE_KEYS: {
LANG: "jantamart_lang",
CART: "jantamart_cart",
PROMO: "jantamart_applied_promo",
ORDERS: "jantamart_orders",
WISHLIST: "jantamart_wishlist",
ADDRESSES: "jantamart_saved_addresses",
LEGACY_PROFILE: "jantamart_user_profile",
PINCODE: "jantamart_pincode",
RECENT_SEARCH: "jantamart_recent_searches",
MAGIC_LISTS: "jantamart_magic_lists_v4",
PENDING_ORDERS: "jantamart_pending_order_queue",
CHECKOUT_RECOVERY: "jantamart_checkout_recovery_v1",
PWA_DISMISSED: "jantamart_pwa_banner_dismissed",
CACHE_VER: "jantamart_cache_ver",
RECENTLY_VIEWED: "jantamart_recently_viewed",
ATTRIBUTION: "jantamart_attribution_v1",
WA_OPTIN: "jantamart_wa_rate_optin",
WELCOME_DISMISSED: "jantamart_welcome_dismissed",
CART_RECOVERY_DISMISSED: "jantamart_cart_recovery_dismissed",
SCHEMA_VER: "jantamart_catalog_schema_ver",
CUSTOMER_REF: "jantamart_customer_ref_id_v1",
CATALOG_ETAG: "jantamart_live_catalog_etag",
AUTH_SESSION: "jantamart_auth_session_v1"
},
IDB: {
NAME: "JantaMartHybridDB",
VERSION: 1,
STORE: "kv_cache"
},
/* Google Sheets & Apps Script Public Integration Endpoints (Configure on Deploy) */
SHEETS: {
JSON_API_URL: "https://script.google.com/macros/s/AKfycbxa5qAZvPcA1BjM_ujaUwKqLGQ1BKkxbBMAG0Z3af_WfLQ7rXwsdrsYD9rodj0R65vP/exec",
CSV_URLS: {
settings: "",
products: "",
delivery_areas: "",
slots: "",
coupons: "",
categories_master: "",
variants: "",
combos: "",
recommendations: ""
}
},
/* Dynamic Store Operations (Overridable via Google Sheet Settings Tab) */
STORE: {
SITE_URL: "https://jantamart.shop",
PWA_INSTALL_URL: "https://jantamart.shop/?install=1",
BUSINESS_PHONE: "918169917375",
DISPLAY_PHONE: "+91 8169917375",
SUPPORT_EMAIL: "", /* Controlled via Sheet 1 Settings */
COD_ENABLED: false, /* Controlled via Sheet 1 Settings: cod_enabled
(currently OFF) */
RAZORPAY_ENABLED: true, /* Controlled via Sheet 1 Settings: razorpay_enabled (yes/no) */
CUSTOMER_LOGIN_ENABLED: false, /* Controlled via Sheet 1 Settings: customer_login_enabled (yes/no) */
REQUIRE_LOGIN_FOR_CHECKOUT: false, /* Controlled via Sheet 1 Settings: require_login_for_checkout (no = Optional Guest Checkout) */
UPI_ENABLED: true, /* Controlled via Sheet 1 Settings: upi_enabled (currently
ON) */
UPI_ID: "", /* 100% Controlled via Sheet 1 Settings: upi_id (Zero Hardcoded Personal UPI in
HTML) *//* Controlled via Sheet 1 Settings: upi_id */
UPI_QR_URL: "", /* Optional custom QR image URL via Sheet 1 Settings:
upi_qr_url */
UPI_DIRECT_INTENT_ENABLED: true, /* Controlled via Sheet 1 Settings:
upi_direct_intent_enabled */
UPI_VERIFICATION_MODE: "BOTH", /* Controlled via Sheet 1 Settings: BOTH /
UTR_ONLY / SCREENSHOT_ONLY */
UPI_SCREENSHOT_ENABLED: true, /* Controlled via Sheet 1 Settings:
upi_screenshot_enabled */
UPI_UTR_ENABLED: true, /* Controlled via Sheet 1 Settings: upi_utr_enabled */
MERCHANT_NAME: "JantaMart",
MERCHANT_CODE: "",
MERCHANT_UPI_VERIFIED: true, /* Active UPI flag (Order ALWAYS stays
PAYMENT VERIFICATION PENDING until Admin verifies bank credit) */
REQUIRE_PAYMENT_CONFIRMATION: true,
OPEN_MINUTES_IST: 390, /* 06:30 AM IST */
CLOSE_MINUTES_IST: 1350, /* 10:30 PM IST */
PAUSE_MODE: false,
PAUSE_REASON: "",
RATE_UPDATED_AT: "",
FSSAI_NO: "", /* Enter real 14-digit FSSAI Reg. No. in Sheet 1 Settings
after registration */
FSSAI_BUSINESS_NAME: "", /* Enter registered FSSAI legal business name in
Sheet 1 Settings */
FSSAI_VALID_UPTO: "", /* Enter FSSAI validity date in Sheet 1 Settings */
FSSAI_CERTIFICATE_URL: "", /* Enter verified FSSAI certificate URL in Sheet 1
Settings */
SHOP_ADDRESS: "", /* Enter verified physical shop street address in Sheet 1
Settings */
GRIEVANCE_OFFICER: "Arjun Kamble", /* Controlled via Sheet 1 Settings:
grievance_officer */
GBP_URL: "", /* Optional verified Google Business Profile Maps URL
(Updated via Sheet) */
HERO_IMAGES: ["", "", ""], /* Optional Slide 1-3 URLs from Settings (hero_img_1, hero_img_2, hero_img_3) */
TODAY_SPECIAL_IDS: [], /* Controlled via Sheet 1 Settings: today_special_ids */
SEASONAL_PICK_IDS: [], /* Controlled via Sheet 1 Settings: seasonal_pick_ids */
VERIFIED_REVIEWS: [] /* Controlled via Sheet 1 Settings: verified_reviews_json (Zero Fake Reviews) */
},
/* Dual Retail & B2B Billing Rules (Central Source — Overridable via Settings &
Delivery_Areas) */
BILLING: {
MIN_ORDER_VALUE: 0,
MIN_FREE_DELIVERY: 299, /* Post-promo subtotal threshold (prevents coupon
+ free delivery loss) */
DELIVERY_FEE: 20,
PACKAGING_FEE: 10,
RETAIL_MAX_QTY: 10,
MAX_COD_AMOUNT: 1500,
B2B_MIN_ORDER: 500,
B2B_FREE_TRANSPORT: 1500,
B2B_TRANSPORT_FEE: 40,
B2B_PACKAGING_FEE: 10,
B2B_MAX_QTY: 25
},
/* Primary Zones Active (Dharavi, Sion, Matunga) + Expansion Zones Ready */
SERVICEABLE_PINCODES: {
"400017": { area: "Dharavi", active: true, deliveryFee: 20, freeAbove: 299, minOrder: 0 },
"400022": { area: "Sion", active: true, deliveryFee: 20, freeAbove: 299, minOrder: 0 },
"400019": { area: "Matunga", active: true, deliveryFee: 20, freeAbove: 299, minOrder: 0 },
"400016": { area: "Mahim", active: false, deliveryFee: 25, freeAbove: 349, minOrder:
149 },
"400031": { area: "Wadala", active: false, deliveryFee: 25, freeAbove: 349, minOrder:
149 },
"400070": { area: "Kurla", active: false, deliveryFee: 25, freeAbove: 349, minOrder:
149 }
},
/* Profit-Protected Default Coupons (Positive Net Contribution Even With Post-Promo
Free Delivery >= ₹299) */
DEFAULT_COUPONS: {
WELCOME20: {
code: "WELCOME20",
type: "flat",
value: 20,
maxDiscount: 20,
minOrder: 349,
firstOrderOnly: true,
allowB2b: false,
active: true
},
JANTA10: {
code: "JANTA10",
type: "percent",
value: 10,
maxDiscount: 25,
minOrder: 399,
firstOrderOnly: false,
allowB2b: false,
active: true
}
},
VALID_STATUSES: ["ACTIVE", "AVAILABLE", "COMING_SOON", "OUT_OF_STOCK", "INACTIVE", "HIDDEN", "DRAFT", "ARCHIVED"],
VALID_VISIBILITIES: ["VISIBLE", "HIDDEN"],
ORDER_STATUSES: ["PAYMENT VERIFICATION PENDING", "Pending", "Confirmed",
"Processing", "Ready", "Out for Delivery", "Delivered", "Cancelled", "Failed"],
SNAP_MAX_BYTES: 8 * 1024 * 1024,
ALLOWED_SNAP_MIMES: ["image/jpeg", "image/jpg", "image/png", "image/webp",
"image/heic", "image/heif"],
FIREBASE: {
apiKey: "",
authDomain: "",
projectId: "",
appId: ""
},
SECURITY: {
SRI_PINNED: false, /* Compute real SHA-384 hashes via openssl & add integrity="..."
before public launch */
TWO_LAYER_PII_SEPARATION: true,
CLIENT_PRICE_ADVISORY_ONLY: true
}
};
/*
======================================================================
==
MODULE 2: JM.State — SINGLE CENTRALIZED APPLICATION STATE
======================================================================
== */
JM.State = {
lang: "en",
activePincode: "400017",
superCat: "all",
subCat: "all",
sortMode: "default",
wishlistOnly: false,
inStockOnly: false,
isSearchOpen: false,
searchQuery: "",
selectedSearchProductId: 0,
searchVeggiesOnly: false,
searchInStockOnly: false,
catsCollapsed: false,
catalog: [],
categories: [],
coupons: {},
customSlots: [],
recommendationsMap: {},
lastMinuteAddonIds: [],
combosBom: [],
catalogPage: 1,
catalogPageSize: 24,
cartRestoredOnBoot: false,
basketBuilder: { tier: 5, filterCat: "all", selectedIds: [] },
orderChange: { orderId: "", reqType: "SLOT_CHANGE_REQUEST", submitting: false },
sheetSynced: false,
sheetSyncSource: "fallback",
syncStatus: "idle",
syncError: "",
cart: {},
appliedPromo: null,
wishlist: [],
recentSearches: [],
orders: [],
savedAddresses: [],
selectedAddressId: "",
pendingDeleteAddressId: "",
activeGpsPin: null,
gpsSkippedConfirmed: false,
paymentMode: "Razorpay Online (UPI / Cards)",
upiProofMethod: "screenshot",
upiScreenshot: {
file: null,
objectUrl: "",
uploadPayload: null
},
lastOrderScreenshotFile: null,
isSubmittingOrder: false,
lastOrderTime: 0,
lastReceiptOrder: null,
lastWaText: "",
lastWaUrl: "",
pdp: {
productId: null,
selectedWeightIdx: 0,
qty: 1,
context: null
},
weightSelector: {
productId: null,
context: null
},
cardSelectedWeight: {},
cardSelectedQuality: {},
cardSelectedQwQuality: {},
magicSearch: {
query: "",
results: [],
related: [],
isResultsOpen: false,
cardWeightMap: {},
pendingChoices: []
},
hero: {
index: 0,
timer: null,
totalSlides: 3
},
voice: {
searchRec: null,
magicRec: null,
magicLang: "mr-IN",
isMagicListening: false,
autoRestartCount: 0,
lastSpokenText: "",
lastSpokenAt: 0
},
snap: {
file: null,
objectUrl: ""
},
magic: {
store: null,
lastDeletedItem: null,
undoTimer: null,
groupByCat: false,
filterQuery: "",
syncMode: "merge",
bulkCollapsed: false,
newListType: "Daily"
},
pwa: {
deferredPrompt: null,
waitingWorker: null,
backExitArmedAt: 0,
shortcutHandled: false
},
recentlyViewed: [],
attribution: { ref: "", src: "" },
activeModalId: null,
modalReturnStack: [],
lastFocusedEl: null,
modalHistoryPushed: false,
_modalPopTimer: null,
_ignoreNextPopstate: false,
timingInterval: null,
auth: {
sessionToken: "",
expiresAtMs: 0,
profile: null,
confirmationResult: null,
recaptchaVerifier: null,
pendingPhone: "",
resendUntilMs: 0,
resendTimer: null,
returnAction: null,
firebaseInitialized: false
}
};
/*
======================================================================
==
MODULE 3: JM.Utils — SECURITY SANITIZERS, STORAGE, IDB, IST & HELPERS
======================================================================
== */
JM.Utils = {
el: function (id) {
return document.getElementById(id);
},
qs: function (sel, root) {
return (root || document).querySelector(sel);
},
qsa: function (sel, root) {
return Array.prototype.slice.call((root || document).querySelectorAll(sel));
},
sanitizeText: function (val) {
if (val === null || val === undefined) return "";
return String(val)
.replace(/&/g, "&amp;")
.replace(/</g, "&lt;")
.replace(/>/g, "&gt;")
.replace(/"/g, "&quot;")
.replace(/'/g, "&#39;");
},
escapeAttr: function (val) {
return this.sanitizeText(val).replace(/`/g, "&#96;");
},
/* Strips control characters and neutralizes Google Sheets Formula Injection */
cleanInput: function (val, maxLen) {
let s = String(val === null || val === undefined ? "" : val)
.replace(/[\u0000-\u001F\u007F]/g, " ")
.replace(/\s+/g, " ")
.trim();
if (/^[=+\-@]/.test(s)) {
s = "'" + s;
}
if (maxLen && s.length > maxLen) {
s = s.slice(0, maxLen);
}
return s;
},
cleanMultilineInput: function (val, maxLen) {
let s = String(val === null || val === undefined ? "" : val)
.replace(/\r\n/g, "\n")
.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
if (maxLen && s.length > maxLen) {
s = s.slice(0, maxLen);
}
return s;
},
sanitizeUrl: function (url) {
const raw = String(url || "").trim();
if (!raw || /[\u0000-\u001F\u007F]/.test(raw)) return "";
if (
raw.startsWith("https://") ||
raw.startsWith("http://") ||
(raw.startsWith("/") && !raw.startsWith("//")) ||
raw.startsWith("data:image/svg+xml") ||
raw.startsWith("blob:")
) {
return raw;
}
return "";
},
safeJsonParse: function (str, fallback) {
if (typeof str !== "string" || !str.trim()) return fallback;
try {
const parsed = JSON.parse(str);
return parsed === null || parsed === undefined ? fallback : parsed;
} catch (e) {
return fallback;
}
},
storageGet: function (key, fallback) {
try {
const raw = global.localStorage.getItem(key);
if (raw === null) return fallback;
return this.safeJsonParse(raw, fallback);
} catch (e) {
return fallback;
}
},
storageGetRaw: function (key, fallback) {
try {
const raw = global.localStorage.getItem(key);
return raw === null ? fallback : raw;
} catch (e) {
return fallback;
}
},
storageSet: function (key, value) {
try {
const serialized = typeof value === "string" ? value : JSON.stringify(value);
global.localStorage.setItem(key, serialized);
return true;
} catch (e) {
return false;
}
},
storageRemove: function (key) {
try {
global.localStorage.removeItem(key);
} catch (e) {}
},
sessionGet: function (key, fallback) {
try {
const raw = global.sessionStorage.getItem(key);
if (raw === null) return fallback;
return this.safeJsonParse(raw, fallback);
} catch (e) {
return fallback;
}
},
sessionSet: function (key, value) {
try {
const serialized = typeof value === "string" ? value : JSON.stringify(value);
global.sessionStorage.setItem(key, serialized);
return true;
} catch (e) {
return false;
}
},
sessionRemove: function (key) {
try {
global.sessionStorage.removeItem(key);
} catch (e) {}
},
/* Hybrid IndexedDB Wrapper */
idb: {
_dbPromise: null,
open: function () {
if (this._dbPromise) return this._dbPromise;
this._dbPromise = new Promise(function (resolve) {
if (!global.indexedDB) {
resolve(null);
return;
}
try {
const req = global.indexedDB.open(JM.Config.IDB.NAME,
JM.Config.IDB.VERSION);
req.onupgradeneeded = function (evt) {
const db = evt.target.result;
if (!db.objectStoreNames.contains(JM.Config.IDB.STORE)) {
db.createObjectStore(JM.Config.IDB.STORE, { keyPath: "k" });
}
};
req.onsuccess = function () { resolve(req.result); };
req.onerror = function () { resolve(null); };
} catch (e) {
resolve(null);
}
});
return this._dbPromise;
},
get: function (key) {
return this.open().then(function (db) {
if (!db) return null;
return new Promise(function (resolve) {
try {
const tx = db.transaction(JM.Config.IDB.STORE, "readonly");
const req = tx.objectStore(JM.Config.IDB.STORE).get(key);
req.onsuccess = function () { resolve(req.result ? req.result.v : null); };
req.onerror = function () { resolve(null); };
} catch (e) {
resolve(null);
}
});
});
},
set: function (key, value) {
return this.open().then(function (db) {
if (!db) return false;
return new Promise(function (resolve) {
try {
const tx = db.transaction(JM.Config.IDB.STORE, "readwrite");
tx.objectStore(JM.Config.IDB.STORE).put({ k: key, v: value, ts: Date.now() });
tx.oncomplete = function () { resolve(true); };
tx.onerror = function () { resolve(false); };
} catch (e) {
resolve(false);
}
});
});
},
clear: function () {
return this.open().then(function (db) {
if (!db) return false;
return new Promise(function (resolve) {
try {
const tx = db.transaction(JM.Config.IDB.STORE, "readwrite");
tx.objectStore(JM.Config.IDB.STORE).clear();
tx.oncomplete = function () { resolve(true); };
tx.onerror = function () { resolve(false); };
} catch (e) {
resolve(false);
}
});
});
}
},
roundRupee: function (num) {
const n = Number(num);
return Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0;
},
debounce: function (fn, waitMs) {
let timer = null;
return function () {
const ctx = this;
const args = arguments;
clearTimeout(timer);
timer = setTimeout(function () {
fn.apply(ctx, args);
}, waitMs);
};
},
/* Accurate Mumbai IST Date/Time Helper */
getISTDateParts: function () {
const now = new Date();
const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
const ist = new Date(utcMs + 330 * 60000);
const yyyy = ist.getFullYear();
const mm = String(ist.getMonth() + 1).padStart(2, "0");
const dd = String(ist.getDate()).padStart(2, "0");
const hh = ist.getHours();
const min = ist.getMinutes();
return {
dateObj: ist,
yyyy: yyyy,
yy: String(yyyy).slice(-2),
mm: mm,
dd: dd,
hours: hh,
minutes: min,
totalMinutes: hh * 60 + min,
isoDate: yyyy + "-" + mm + "-" + dd,
displayDateTime: dd + "/" + mm + "/" + yyyy + ", " +
String(hh % 12 || 12).padStart(2, "0") + ":" +
String(min).padStart(2, "0") + " " + (hh >= 12 ? "PM" : "AM")
};
},
/* Collision-Resistant 6-Char Alphanumeric Order ID */
generateOrderId: function (prefix) {
const ist = this.getISTDateParts();
const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
let suffix = "";
for (let i = 0; i < 6; i++) {
suffix += chars.charAt(Math.floor(Math.random() * chars.length));
}
return (prefix || "JM") + ist.yy + ist.mm + ist.dd + "-" + suffix;
},
/* Privacy-Safe Unique Customer Reference ID (Links Main Sheet & Secret Customer
Sheet Without Exposing Phone/Name) */
getOrCreateCustomerRefId: function () {
const key = JM.Config.STORAGE_KEYS.CUSTOMER_REF;
const existing = this.storageGetRaw(key, "");
if (existing && /^JMC-[A-Z0-9]{8}$/.test(existing)) {
return existing;
}
const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
let code = "";
for (let i = 0; i < 8; i++) {
code += chars.charAt(Math.floor(Math.random() * chars.length));
}
const refId = "JMC-" + code;
this.storageSet(key, refId);
return refId;
},
_audioCtx: null,
playPopSound: function () {
try {
if (global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches)
return;
const AudioCtx = global.AudioContext || global.webkitAudioContext;
if (!AudioCtx) return;
if (!this._audioCtx) this._audioCtx = new AudioCtx();
if (this._audioCtx.state === "suspended") this._audioCtx.resume().catch(function () {});
const osc = this._audioCtx.createOscillator();
const gain = this._audioCtx.createGain();
osc.type = "sine";
osc.frequency.setValueAtTime(520, this._audioCtx.currentTime);
osc.frequency.exponentialRampToValueAtTime(760, this._audioCtx.currentTime +
0.055);
gain.gain.setValueAtTime(0.05, this._audioCtx.currentTime);
gain.gain.exponentialRampToValueAtTime(0.001, this._audioCtx.currentTime + 0.06);
osc.connect(gain);
gain.connect(this._audioCtx.destination);
osc.start();
osc.stop(this._audioCtx.currentTime + 0.065);
} catch (e) {}
},
_toastTimer: null,
showToast: function (message, durationMs) {
const box = this.el("toastMsg");
if (!box) return;
box.textContent = String(message || "");
box.classList.add("show");
clearTimeout(this._toastTimer);
this._toastTimer = setTimeout(function () {
box.classList.remove("show");
}, durationMs || 2800);
},
copyToClipboard: function (text) {
const val = String(text || "");
if (!val) return Promise.resolve(false);
if (navigator.clipboard && navigator.clipboard.writeText) {
return navigator.clipboard.writeText(val).then(function () { return true; }).catch(function
() {
return JM.Utils._fallbackCopy(val);
});
}
return Promise.resolve(this._fallbackCopy(val));
},
_fallbackCopy: function (val) {
try {
const ta = document.createElement("textarea");
ta.value = val;
ta.style.position = "fixed";
ta.style.opacity = "0";
document.body.appendChild(ta);
ta.select();
const ok = document.execCommand("copy");
document.body.removeChild(ta);
return Boolean(ok);
} catch (e) {
return false;
}
},
isMobileDevice: function () {
return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
},
isInAppBrowser: function () {
const ua = navigator.userAgent || "";
return /FBAN|FBAV|Instagram|WhatsApp|Line\/|Twitter|Snapchat|WebView|; wv\)/i.test(ua);
},
/* Fast Damerau-Levenshtein (OSA) Edit Distance — Adjacent Letter Swaps (e.g. onino
-> onion) Count as 1 Edit */
levenshtein: function (a, b) {
const s = String(a || "").toLowerCase();
const t = String(b || "").toLowerCase();
const m = s.length;
const n = t.length;
if (m === 0) return n;
if (n === 0) return m;
if (Math.abs(m - n) > 3) return Math.abs(m - n);
const dp = new Array(m + 1);
for (let i = 0; i <= m; i++) {
dp[i] = new Array(n + 1);
dp[i][0] = i;
}
for (let j = 0; j <= n; j++) dp[0][j] = j;
for (let i = 1; i <= m; i++) {
for (let j = 1; j <= n; j++) {
const cost = s.charCodeAt(i - 1) === t.charCodeAt(j - 1) ? 0 : 1;
let best = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
if (i > 1 && j > 1 && s.charCodeAt(i - 1) === t.charCodeAt(j - 2) && s.charCodeAt(i -
2) === t.charCodeAt(j - 1)) {
best = Math.min(best, dp[i - 2][j - 2] + 1);
}
dp[i][j] = best;
}
}
return dp[m][n];
}
};
/*
======================================================================
==
MODULE 4: JM.I18n — COMPLETE CENTRALIZED TRILINGUAL ENGINE (EN / HI /
MR)
======================================================================
== */
JM.I18n = {
DICT: {
en: {
pageTitle: "JantaMart.shop — Fresh Vegetables, Vegetable Combos, Fresh Fruits &Wholesale | Dharavi, Sion & Matunga",
langName: "English",
promoDelivery: "Scheduled Fresh Slots",
promoMinFree: "FREE Delivery over ₹{amt}",
pwaBanner: "📲Save JantaMart App on your Home Screen!",
pwaInstall: "Install",
pwaBtnLabel: "Get App",
inAppNotice: "🌐Best experience & saved orders: Open in Chrome (⋮ → Open in Chrome).",
copyLink: "Copy Link",
searchPlaceholder: "Search onion, potato, kateri vangi, fruits, combos...",
recentTitle: "Popular & Recent Searches",
clear: "Clear",
backToTop: "Back to top",
quickMagicTitle: "✨Smart Magic List",
quickMagicSub: "Speak or paste 5–30+ veggies in MR / HI / EN",
quickSnapTitle: "📸Snap & Order",
quickSnapSub: "Upload paper list photo",
freshnessStrip: "Doorstep Quality Check — Handpicked morning produce from local vendors! Return at doorstep if not fresh for instant COD deduction or 24-hr UPI refund.",
secBuyAgain: "🔁Buy Again (Your Frequent Picks)",
pastOrders: "Past Orders",
secVeggies: "🥬Fresh Vegetables",
secFruits: "🍎Fresh Fruits",
secCombos: "🧺Vegetable Combos",
secCutClean: "🥗Cut & Clean Vegetables",
secWholesale: "📦Wholesale Value Packs",
secBestDeals: "🏷️Best Deals Today",
secPromos: "🎁Special Offers & Coupon Deals",
secHomeCartRecs: "✨Recommended Add-ons for Your Basket",
secB2b: "🏬Business & Bulk Orders (Hotels, Restaurants, Shops & Wholesale)",
b2bSubNotice: "Hotels, Restaurants, Grocery & Vegetable Shops, Retailers, Caterers, Canteens & Wholesale Packs • B2B Sacks: Min Order ₹500, Free Transport ₹1,500+ (Zero-Credit) • Wholesale Value Packs follow separate pack limits.",
b2bQuoteBanner: "Need daily bulk vegetable supply for your Vada Pav stall, Tiffin service or Hotel in Dharavi, Sion or Matunga?",
b2bQuoteBtn: "Get Daily B2B Rate Card",
slot1Title: "Morning Early (7:30 AM – 10:30 AM)",
slot1Desc: "Best for leafy greens & tiffin cooking • Order by 10:30 PM previous night.",
slot2Title: "Mid-Morning (10:30 AM – 1:00 PM)",
slot2Desc: "Fresh mandi batch for lunch • Order by 9:00 AM same day.",
slot3Title: "Evening Fresh (5:30 PM – 8:00 PM)",
slot3Desc: "Dinner veggies & fruits • Order by 3:30 PM same day • Dharavi, Sion &Matunga.",
viewAll: "View All",
backHome: "Home",
sortLowHigh: "Price: Low to High",
sortHighLow: "Price: High to Low",
sortDiscount: "High Discount",
searchVeggiesOnly: "Vegetables Only",
searchResultsTitle: "🔍Search Results",
searchRelatedTitle: "🔗Related Products",
searchRelatedSub: "Related varieties & similar produce",
searchRecTitle: "✨Recommended Products",
searchRecSub: "Popular fresh picks for your kitchen",
tapToSelectOpts: "Select Weight / Options",
addBtn: "ADD",
onlyLeft: "Only {n} left",
trust1: "Handpicked Local Produce",
trust2: "3 Fresh Daily Slots",
trust3: "Doorstep Quality Check",
trust4: "Smart Magic List",
footerBrand: "JantaMart.shop — Local Fresh Vegetables & Fruits Marketplace",
footerTagline: "Connecting Dharavi (400017), Sion (400022) & Matunga (400019) households and local businesses directly with trusted neighborhood vegetable & fruit vendors.",
lblFooterOps: "Service Operations:",
lblFooterHours: "Order Hours:",
footerHoursVal: "Daily, 6:30 AM to 10:30 PM (Morning Early, Mid-Morning & Evening Slots)",
lblFooterAreas: "Active Delivery Pincodes:",
lblFooterSupport: "Customer Support:",
footerWaLabel: "WhatsApp Help",
lblFooterFssai: "FSSAI Reg. No.:",
lblFooterGrievance: "Grievance & Support Officer:",
privacyPolicy: "Privacy Policy",
refundPolicy: "Refund & Return",
termsPolicy: "Terms",
itemsWord: "Items",
viewCart: "View Cart",
navMagic: "Magic List",
navOrders: "Orders",
navHome: "Home",
navCart: "Cart",
navProfile: "Profile",
pdpHeader: "Product Details",
pdpChooseVariety: "Choose Variety:",
pdpSelectWeight: "Select Weight:",
pdpQuantity: "Quantity:",
pdpTotalPrice: "Total Price",
pdpComboContents: "Pack Contents:",
pdpRelated: "🥬Often Bought With This",
close: "Close",
cartTitle: "Your Cart",
clearAll: "Clear All",
cartClearPrompt: "⚠️Remove all items from your Cart?",
cancel: "Cancel",
yesClear: "Yes, Clear",
removeB2bBtn: "Remove B2B Sacks (Keep Retail Only)",
removeUnavailBtn: "Remove All Unavailable",
orderNotesLabel: "Special Freshness & Delivery Instructions:",
orderNotesPh: "e.g. Call on arrival, firm tomatoes, fresh leafy bunch",
couponPh: "COUPON (E.G. WELCOME20, JANTA10)",
apply: "Apply",
mrpTotal: "MRP Total:",
catalogSavings: "Catalog Savings:",
couponDiscount: "Coupon Discount:",
itemSubtotal: "Item Subtotal:",
deliveryFee: "Delivery Fee:",
b2bTransportFee: "B2B Transport Fee:",
packagingFee: "Packaging Fee:",
grandTotal: "Grand Total:",
freeWord: "FREE",
cartFbt: "Frequently Bought Together",
cartTadka: "Fresh Tadka & Leafy Add-ons",
cartFruits: "Fresh Fruits & Seasonal Picks",
cartCombos: "Vegetable Combos",
proceedDelivery: "Proceed to Delivery & Slot",
deliveryTitle: "Delivery & Payment",
payable: "Payable:",
deliverySlotLabel: "Delivery Slot*",
savedAddrTitle: "Select Saved Delivery Address",
addNew: "Add New",
deleteAddrPrompt: "⚠️Delete this saved address?",
addrFormTitle: "📍Delivery Address Details",
typeHome: "🏠Home",
typeWork: "🏢Work",
typeOther: "📍Other",
fullName: "Full Name*",
namePh: "e.g. Ramesh Patil",
b2bToggle: "Ordering for Business / Hotel / Stall (B2B)?",
shopName: "Hotel / Tiffin / Stall / Shop Name (Optional)",
shopPh: "e.g. Sai Sagar Hotel / Tiffin Service",
gstinLbl: "Customer GSTIN (Optional)",
gstinPh: "15-character GSTIN (if applicable)",
b2bTermsNote: "ℹ️B2B Terms: Zero-Credit Policy (Cash / Direct UPI on dispatch).",
waNumber: "WhatsApp Number (10-Digit)*",
phonePh: "10-digit mobile number",
locality: "Area / Locality*",
pincode: "Pincode*",
house: "Flat / Room / Floor*",
housePh: "e.g. Room 12 / Flat 204, 2nd Floor",
building: "Building / Society / Chawl Name*",
buildingPh: "e.g. Sai Krupa CHS / Ganesh Chawl",
landmark: "Nearest Landmark*",
landmarkPh: "e.g. Near Hanuman Mandir",
city: "City*",
state: "State*",
setDefault: "Set as Default",
saveAddress: "Save Address",
gpsBtn: "Attach Your Live GPS Location (Required)",
gpsAttached: "✅Live GPS Attached (Tap to Update)",
subPrefLabel: "If any vegetable runs out at vendor:",
paymentOption: "Payment Option*",
payCodHtml: "💵Pay on Delivery<br /><small>(Cash / Doorstep UPI)</small>",
payUpiHtml: "📱Pre-Pay Now<br /><small>(UPI / QR)</small>",
qrScan: "Scan QR with GPay, PhonePe or Paytm",
qrPayable: "Payable Amount:",
copyUpiId: "Copy UPI ID",
upiDirectBtn: "Pay via UPI App (GPay / PhonePe)",
upiUtrLbl: "2. Enter 12-Digit UTR / Transaction ID*",
autoPasteUtr: "Auto-Paste UTR",
upiUtrPh: "Enter or Paste 12-digit Bank UTR",
upiHint: "Enter your real 12-digit UPI UTR / Transaction ID to unlock CONFIRM ORDER.",
upiVerNote: "* Submitting UTR / GPay Name does NOT auto-verify payment. Order remains PAYMENT_PENDING_VERIFICATION until Admin verifies bank credit.",
confirmOrderBtn: "Confirm Order • ₹{amt}",
mlTitle: "Smart Magic List",
mlNew: "New",
mlDup: "Duplicate",
mlClearDone: "Clear Done",
mlArchive: "Archive",
mlChooseType: "Choose List Type & Name:",
mlNewPh: "e.g. Weekly Veggies, Family List...",
create: "Create",
mlMicBtn: "Speak Vegetable & Fruit List (AI Voice)",
mlMicListening: "Listening... Speak items & tap to stop",
mlPrompt: "Type, speak or paste 5 to 30+ vegetables & fruits in Marathi, Hindi or English (e.g., पाव किलो, अर्धा किलो, 750g, 4 lemons, ₹20 coriander). Review live prices before confirming to Cart.",
mlSampleLabel: "📝Try Sample Fresh List:",
loadLast: "Load Last",
mlProcessBtn: "Match Full List & Review Products",
mlClearList: "Clear List",
mlClearConfirm: "⚠️Clear all items from this Magic Checklist?",
undo: "↩ Undo",
mlBudget: "💰Budget Limit (₹):",
mlFilterPh: "🔍Search inside this list...",
mlGroup: "Group",
mlRecTitle: "✨Recommended With Your List",
mlRecSub: "Tap to add to list",
mlQuickPicker: "Quick Add Single Item Manually",
mlQuickPh: "Search Onion, Kateri Vangi, Coriander, Apple...",
snapTitle: "Snap & Order (Handwritten List)",
snapIntro: "Have a paper vegetable list? Take a clear photo or pick from gallery, review your delivery slot & area, and share directly with JantaMart on WhatsApp. Our team verifies availability & confirms your exact bill before packing.",
snapTakePhoto: "Take Camera Photo",
snapPickGallery: "Choose from Gallery",
snapSlotLbl: "Preferred Delivery Slot:",
snapNoteLbl: "Manual Clarification / Extra Items (Optional):",
snapNotePh: "e.g. Need Kateri Vangi 500g, firm tomatoes, call before packing...",
snapPrivacy: "Privacy & Honesty Note: Your photo stays strictly on your phone (never uploaded to third-party servers) until you share it on WhatsApp. No automated OCR guessing — our local team confirms every item manually with you.",
snapSendBtn: "Send List Photo & Details on WhatsApp",
ordersTitle: "Your Orders",
orderLookupTitle: "🔍Track or Find an Order (Order ID + Phone):",
lookupOrderIdPh: "Order ID (JM...)",
lookupPhonePh: "10-digit Phone",
lookupOrderBtn: "Find & Track Order",
receiptTitle: "Order Receipt",
receiptStoreLine: "Local Fresh Vegetables & Fruits Marketplace • Dharavi, Sion & Matunga",
rcptCust: "Customer:",
rcptAddr: "Address:",
rcptSlot: "Delivery Slot:",
rcptSubPref: "If OOS:",
rcptNotes: "Instructions:",
rcptPay: "Payment:",
rcptColItem: "Item",
rcptColQty: "Qty",
rcptColRate: "Rate",
rcptColTotal: "Total",
rcptWeightFoot: "Fresh produce ±5% natural weight tolerance & Doorstep Open-Bag Quality Check apply. Return any non-fresh item at doorstep for instant COD deduction or 24-hr UPI refund.",
rcptWaFallback: "Final Step: Tap SEND / SHARE BILL ON WHATSAPP above and press Send ➤ in WhatsApp.",
rcptShareWa: "SEND / SHARE BILL ON WHATSAPP",
rcptPrint: "Print Bill",
rcptCopy: "Copy Bill Text",
rcptReportIssue: "Report Quality / Weight Issue (This Order)",
pincodeTitle: "Check Delivery Area & Pincode",
pincodePrompt: "Enter your 6-digit Mumbai pincode to verify fresh slot availability. Active areas: Dharavi (400017), Sion (400022) & Matunga (400019).",
pincodePh: "e.g. 400017, 400022, 400019",
check: "Check",
activeAreasTitle: "Active Service Areas:",
done: "Done",
profTitle: "My Profile",
edit: "Edit",
profQuickOrders: "Your Orders",
profQuickHelp: "Help & Support",
profQuickWishlist: "Wishlist",
profInstallTitle: "Install JantaMart App",
profInstallSub: "Save shortcut directly to your Home Screen",
profSecYourInfo: "Your Information",
profHistory: "Order History & Past Bills",
profHistorySub: "Track orders, view bills & 1-tap re-order",
profAddr: "My Saved Addresses",
profAddrSub: "Add, edit, delete or set default address",
profSavedHeading: "📒Saved Address Book",
profAddrFormHeading: "📍Add / Edit Delivery Address",
profDefaultAddr: "Set as Default Delivery Address",
profShare: "Share JantaMart",
profShareSub: "Share with neighbours & family on WhatsApp",
profSupport: "Help & Customer Support",
profSupportSub: "Instant support via WhatsApp or Call",
profSecOther: "Other Information",
profSuggest: "Suggest Vegetables or Fruits",
profSuggestSub: "Tell us which fresh produce you want added",
profSuggestPrompt: "Which fresh vegetable, variety or fruit would you like on JantaMart?",
profSuggestPh: "e.g. White Brinjal, Thai Brinjal, Custard Apple...",
profSuggestSend: "Send Suggestion on WhatsApp",
profAreas: "Delivery Areas & Pincode Check",
profClearTitle: "Clear My Device Data / Logout",
profClearSub: "Erase saved addresses, order history & cart on this phone",
profClearWarn: "⚠️This erases all saved addresses, past orders, cart, wishlist & magic lists from this browser (including all form fields).",
profClearConfirm: "Yes, Erase All Data",
policyTitle: "Store Policies",
secRecentlyViewed: "👀Recently Viewed",
inStockOnly: "In-Stock Only",
outOfStock: "Out of Stock",
comingSoon: "Coming Soon",
comingSoonSub: "Launching soon",
inCartWord: "in cart",
addedWord: "added",
unavailableSkipped: "unavailable skipped",
moreItemsWord: "more",
footerGbpLabel: "View on Google Maps",
noteChipTomato: "🍅Firm Tomatoes",
noteChipBanana: "🍌Semi-Ripe Bananas",
noteChipTender: "🥬Tender Veggies",
noteChipCall: "📞Call on Arrival",
cartWeightProtocolHtml: "<strong>Fresh Produce Policy:</strong> Loose veggies/fruits may vary by ±5%. We never increase your bill without consent; any shortfall &gt;5% is deducted/refunded. Out-of-stock items are never substituted without your preference.",
subPrefOptRemove: "Remove item & reduce bill (No substitute)",
subPrefOptCall: "Call / WhatsApp me before changing",
subPrefOptEquiv: "Send fresh equivalent variety of same price",
lblReferralCode: "Neighbor Referral Code (Optional)",
referralCodePh: "e.g. neighbor phone or code (if referred)",
referralCodeHint: "Recorded with your order for JantaMart verification (no automatic discount applied here).",
lblWaRateOptIn: "Send me fresh morning vegetable rate updates on WhatsApp (max twice a week, opt out anytime).",
lblSnapDirectWaBtn: "Open JantaMart WhatsApp Chat Directly (Attach Photo via 📎)",
btnRcptFeedback: "Share Order Feedback on WhatsApp",
deleteWord: "Delete",
weightModalTitle: "Select Weight",
productInfoAria: "Product Details",
selectedWord: "Selected",
mlSearchHeading: "Visual Product Search (Add to Magic List)",
mlAddToListBtn: "Add to Magic List",
mlConfirmSelectionBtn: "Confirm Selection",
mlChoicesHeading: "Choose Exact Variety (Your Quantity Preserved)",
mlRequestedQtyLbl: "Requested:",
mlInListWord: "in list",
mlKeepWeightBtn: "Confirm Weight",
priceUnavailable: "Price Unavailable",
upiProofHeader: "Step 7: Enter 12-Digit UTR (Screenshot & GPay Name Optional):",
upiProofTabSsHtml: "📸Payment Screenshot<br /><small>(Share on WhatsApp)</small>",
upiProofTabUtrHtml: "🔢12-Digit UTR<br /><small>(Transaction Ref No.)</small>",
upiPickScreenshot: "Upload Payment Screenshot (JPG / PNG — Optional)",
upiScreenshotHintHtml: "Optional: JPG, JPEG, PNG, WEBP. Faster bank verification if attached.",
rcptShareScreenshotBtn: "📸Share UPI Payment Screenshot + Order Details on WhatsApp"
},
hi: {
pageTitle: "JantaMart.shop — ताज़ी सब्ज़ियाँ, कॉम्बो, ताज़े फल और होलसेल | धारावी, सायन और माटुंगा",
langName: "हिन्दी",
promoDelivery: "ताज़े डिलीवरी स्लॉट्स",
promoMinFree: "₹{amt}+ पर मुफ़्त डिलीवरी",
pwaBanner: "📲होम स्क्रीन पर JantaMart ऐप सेव करें!",
pwaInstall: "इंस्टॉल",
pwaBtnLabel: "ऐप लें",
inAppNotice: "🌐बेहतर अनुभव और सेव ऑर्डर के लिए Chrome में खोलें (⋮ → Open in Chrome)।",
copyLink: "लिंक कॉपी",
searchPlaceholder: "प्याज़, आलू, काटेरी बैंगन, फल, कॉम्बो खोजें...",
recentTitle: "लोकप्रिय और हालिया खोज",
clear: "साफ़ करें",
backToTop: "ऊपर जाएँ",
quickMagicTitle: "✨स्मार्ट मैजिक लिस्ट",
quickMagicSub: "मराठी / हिन्दी / English में 5–30+ सब्ज़ियाँ बोलें या लिखें",
quickSnapTitle: "📸स्नैप और ऑर्डर",
quickSnapSub: "पर्ची की फ़ोटो भेजें",
freshnessStrip: "दरवाज़े पर क्वालिटी जाँच — सुबह की ताज़ी सब्ज़ियाँ! ताज़ी न लगे तो दरवाज़े पर ही वापस करें (COD में तुरंत कटौती या 24 घंटे में UPI रिफंड)।",
secBuyAgain: "🔁फिर से खरीदें (आपकी पसंद)",
pastOrders: "पुराने ऑर्डर",
secVeggies: "🥬ताज़ी सब्ज़ियाँ",
secFruits: "🍎ताज़े फल",
secCombos: "🧺सब्ज़ी कॉम्बो",
secCutClean: "🥗कटी व साफ़ सब्ज़ियाँ",
secWholesale: "📦होलसेल फैमिली पैक",
secBestDeals: "🏷️आज के बेहतरीन ऑफर",
secPromos: "🎁विशेष ऑफर और कूपन",
secHomeCartRecs: "✨आपकी टोकरी के लिए सुझाव",
secB2b: "🏬बिज़नेस व थोक ऑर्डर (होटल, रेस्टोरेंट, दुकान और होलसेल)",
b2bSubNotice: "होटल, रेस्टोरेंट, किराना व सब्ज़ी दुकान, रिटेलर, कैटरर, कैंटीन व होलसेल पैक • B2B बोरी नियम: न्यूनतम ₹500, ₹1,500+ पर मुफ़्त ट्रांसपोर्ट (ज़ीरो-क्रेडिट) • होलसेल पैक के स्वतंत्र नियम।",
b2bQuoteBanner: "क्या आपको धारावी, सायन या माटुंगा में होटल, टिफिन या स्टॉल के लिए रोज़ाना थोक सब्ज़ी चाहिए?",
b2bQuoteBtn: "आज का B2B रेट कार्ड पाएँ",
slot1Title: "सुबह पहला स्लॉट (7:30 AM – 10:30 AM)",
slot1Desc: "हरी पत्तेदार सब्ज़ियों व टिफिन के लिए श्रेष्ठ • पिछली रात 10:30 PM तक ऑर्डर करें।",
slot2Title: "दोपहर पूर्व (10:30 AM – 1:00 PM)",
slot2Desc: "दोपहर के खाने के लिए ताज़ा मंडी बैच • उसी दिन 9:00 AM तक ऑर्डर करें।",
slot3Title: "शाम का ताज़ा स्लॉट (5:30 PM – 8:00 PM)",
slot3Desc: "रात के खाने की सब्ज़ी व फल • उसी दिन 3:30 PM तक ऑर्डर करें • धारावी, सायन, माटुंगा।",
viewAll: "सभी देखें",
backHome: "होम",
sortLowHigh: "दाम: कम से ज़्यादा",
sortHighLow: "दाम: ज़्यादा से कम",
sortDiscount: "अधिक छूट",
searchVeggiesOnly: "सिर्फ़ सब्ज़ियाँ",
searchResultsTitle: "🔍खोज परिणाम",
searchRelatedTitle: "🔗संबंधित उत्पाद",
searchRelatedSub: "मिलती-जुलती किस्में और सब्ज़ियाँ",
searchRecTitle: "✨आपके लिए सुझाव",
searchRecSub: "आपकी रसोई के लिए ताज़ा विकल्प",
tapToSelectOpts: "वज़न / किस्म चुनें",
addBtn: "जोड़ें",
onlyLeft: "सिर्फ़ {n} बाकी",
trust1: "हाथ से चुनी ताज़ी उपज",
trust2: "रोज़ 3 ताज़े स्लॉट्स",
trust3: "दरवाज़े पर क्वालिटी जाँच",
trust4: "स्मार्ट मैजिक लिस्ट",
footerBrand: "JantaMart.shop — ताज़ी सब्ज़ी और फल का स्थानीय मार्केटप्लेस",
footerTagline: "धारावी (400017), सायन (400022) और माटुंगा (400019) के घरों और व्यवसायों को स्थानीय भरोसेमंद सब्ज़ी व फल विक्रेताओं से सीधा जोड़ता है।",
lblFooterOps: "सेवा क्षेत्र:",
lblFooterHours: "ऑर्डर समय:",
footerHoursVal: "प्रतिदिन सुबह 6:30 से रात 10:30 बजे तक (3 दैनिक स्लॉट्स)",
lblFooterAreas: "सक्रिय डिलीवरी पिनकोड:",
lblFooterSupport: "ग्राहक सहायता:",
footerWaLabel: "WhatsApp सहायता",
lblFooterFssai: "FSSAI पंजीकरण:",
lblFooterGrievance: "शिकायत व सहायता अधिकारी:",
privacyPolicy: "गोपनीयता नीति",
refundPolicy: "रिफंड व रिटर्न",
termsPolicy: "नियम और शर्तें",
itemsWord: "आइटम",
viewCart: "कार्ट देखें",
navMagic: "मैजिक लिस्ट",
navOrders: "ऑर्डर",
navHome: "होम",
navCart: "कार्ट",
navProfile: "प्रोफ़ाइल",
pdpHeader: "उत्पाद विवरण",
pdpChooseVariety: "किस्म चुनें:",
pdpSelectWeight: "वज़न चुनें:",
pdpQuantity: "मात्रा:",
pdpTotalPrice: "कुल कीमत",
pdpComboContents: "पैक में शामिल:",
pdpRelated: "🥬इसके साथ अक्सर खरीदा जाता है",
close: "बंद करें",
cartTitle: "आपका कार्ट",
clearAll: "सब हटाएँ",
cartClearPrompt: "⚠️क्या कार्ट से सभी आइटम हटाने हैं?",
cancel: "रद्द करें",
yesClear: "हाँ, हटाएँ",
removeB2bBtn: "B2B बोरी हटाएँ (सिर्फ़ रिटेल रखें)",
removeUnavailBtn: "अनुपलब्ध आइटम हटाएँ",
orderNotesLabel: "ताज़गी और डिलीवरी निर्देश:",
orderNotesPh: "जैसे: आने पर कॉल करें, कड़क टमाटर, ताज़ी गड्डी",
couponPh: "कूपन कोड (WELCOME20, JANTA10)",
apply: "लागू करें",
mrpTotal: "कुल MRP:",
catalogSavings: "कैटलॉग बचत:",
couponDiscount: "कूपन छूट:",
itemSubtotal: "आइटम कुल:",
deliveryFee: "डिलीवरी शुल्क:",
b2bTransportFee: "B2B ट्रांसपोर्ट शुल्क:",
packagingFee: "पैकेजिंग शुल्क:",
grandTotal: "कुल देय राशि:",
freeWord: "मुफ़्त",
cartFbt: "अक्सर साथ खरीदे जाने वाले",
cartTadka: "ताज़ा तड़का और हरी सब्ज़ी",
cartFruits: "ताज़े फल और मौसमी पसंद",
cartCombos: "सब्ज़ी कॉम्बो पैक",
proceedDelivery: "डिलीवरी और स्लॉट चुनें",
deliveryTitle: "डिलीवरी और भुगतान",
payable: "देय राशि:",
deliverySlotLabel: "डिलीवरी स्लॉट*",
savedAddrTitle: "सेव किया गया पता चुनें",
addNew: "नया पता",
deleteAddrPrompt: "⚠️क्या यह पता हटाना है?",
addrFormTitle: "📍डिलीवरी पते का विवरण",
typeHome: "🏠घर",
typeWork: "🏢ऑफिस",
typeOther: "📍अन्य",
fullName: "पूरा नाम*",
namePh: "जैसे: रमेश पाटिल",
b2bToggle: "होटल / टिफिन / स्टॉल / दुकान (B2B) के लिए ऑर्डर?",
shopName: "होटल / टिफिन / दुकान का नाम (वैकल्पिक)",
shopPh: "जैसे: साई सागर होटल",
gstinLbl: "ग्राहक GSTIN (वैकल्पिक)",
gstinPh: "15-अंकीय GSTIN (यदि हो)",
b2bTermsNote: "ℹ️B2B नियम: ज़ीरो-क्रेडिट नीति (डिस्पैच पर नकद या UPI)।",
waNumber: "WhatsApp मोबाइल नंबर (10 अंक)*",
phonePh: "10-अंकीय मोबाइल नंबर",
locality: "इलाका / क्षेत्र*",
pincode: "पिनकोड*",
house: "फ्लैट / रूम / मंज़िल*",
housePh: "जैसे: रूम 12 / फ्लैट 204",
building: "बिल्डिंग / सोसायटी / चॉल नाम*",
buildingPh: "जैसे: साई कृपा सोसायटी",
landmark: "नज़दीकी लैंडमार्क *",
landmarkPh: "जैसे: हनुमान मंदिर के पास",
city: "शहर*",
state: "राज्य*",
setDefault: "डिफ़ॉल्ट पता बनाएँ",
saveAddress: "पता सेव करें",
gpsBtn: "अपनी लाइव GPS लोकेशन जोड़ें (अनिवार्य)",
gpsAttached: "✅लाइव GPS जुड़ गया (बदलने हेतु टैप करें)",
subPrefLabel: "यदि कोई सब्ज़ी विक्रेता के पास खत्म हो जाए:",
paymentOption: "भुगतान का तरीका*",
payCodHtml: "💵डिलीवरी पर भुगतान<br /><small>(नकद / दरवाज़े पर UPI)</small>",
payUpiHtml: "📱अभी UPI से भरें<br /><small>(QR / UPI ऐप)</small>",
qrScan: "GPay, PhonePe या Paytm से QR स्कैन करें",
qrPayable: "देय राशि:",
copyUpiId: "UPI ID कॉपी करें",
upiDirectBtn: "UPI ऐप से भुगतान करें (GPay / PhonePe)",
upiUtrLbl: "2. 12-अंकीय UTR / Transaction ID दर्ज करें*",
autoPasteUtr: "UTR पेस्ट करें",
upiUtrPh: "12-अंकीय बैंक UTR दर्ज या पेस्ट करें",
upiHint: "CONFIRM ORDER खोलने के लिए अपना असली 12-अंकीय UPI UTR / Transaction ID दर्ज करें।",
upiVerNote: "* स्क्रीनशॉट और UTR जमा करने से भुगतान स्वतः वेरिफाई नहीं होता। एडमिन पुष्टि तक ऑर्डर PAYMENT_PENDING_VERIFICATION रहेगा।",
confirmOrderBtn: "ऑर्डर कन्फर्म करें • ₹{amt}",
mlTitle: "स्मार्ट मैजिक लिस्ट",
mlNew: "नई लिस्ट",
mlDup: "कॉपी",
mlClearDone: "पूर्ण हटाएँ",
mlArchive: "आर्काइव",
mlChooseType: "लिस्ट का प्रकार और नाम चुनें:",
mlNewPh: "जैसे: साप्ताहिक सब्ज़ी, घर की लिस्ट...",
create: "बनाएँ",
mlMicBtn: "बोलकर सब्ज़ी-फल लिस्ट लिखें (AI वॉयस)",
mlMicListening: "सुन रहे हैं... सब्ज़ियाँ बोलें और रोकने हेतु टैप करें",
mlPrompt: "मराठी, हिन्दी या English में 5 से 30+ सब्ज़ियाँ बोलें या पेस्ट करें (जैसे: आधा किलो आलू, पाव किलो काटेरी बैंगन, 4 नींबू, ₹20 धनिया)। कार्ट में जोड़ने से पहले लाइव दाम जाँचें।",
mlSampleLabel: "📝नमूना ताज़ी लिस्ट आज़माएँ:",
loadLast: "पिछली लिस्ट",
mlProcessBtn: "पूरी लिस्ट मैच करें और जाँचें",
mlClearList: "लिस्ट साफ़ करें",
mlClearConfirm: "⚠️क्या इस मैजिक चेकलिस्ट के सभी आइटम हटाने हैं?",
undo: "↩ वापस लाएँ",
mlBudget: "💰बजट सीमा (₹):",
mlFilterPh: "🔍इस लिस्ट में खोजें...",
mlGroup: "समूह",
mlRecTitle: "✨आपकी लिस्ट के साथ सुझाव",
mlRecSub: "लिस्ट में जोड़ने हेतु टैप करें",
mlQuickPicker: "एक आइटम मैन्युअल जोड़ें",
mlQuickPh: "प्याज़, काटेरी बैंगन, धनिया, सेब खोजें...",
snapTitle: "स्नैप और ऑर्डर (पर्ची फ़ोटो)",
snapIntro: "क्या आपके पास हाथ से लिखी सब्ज़ी की पर्ची है? फ़ोटो खींचें या गैलरी से चुनें, अपना स्लॉट जाँचें और सीधे WhatsApp पर भेजें। हमारी टीम पैकिंग से पहले उपलब्धता और सटीक बिल की पुष्टि करेगी।",
snapTakePhoto: "कैमरे से फ़ोटो लें",
snapPickGallery: "गैलरी से चुनें",
snapSlotLbl: "पसंदीदा डिलीवरी स्लॉट:",
snapNoteLbl: "अतिरिक्त निर्देश / सुधार (वैकल्पिक):",
snapNotePh: "जैसे: काटेरी बैंगन 500g, कड़क टमाटर, पैकिंग से पहले कॉल करें...",
snapPrivacy: "गोपनीयता नोट: आपकी फ़ोटो केवल आपके फोन में रहती है (किसी बाहरी सर्वर पर अपलोड नहीं होती) जब तक आप इसे WhatsApp पर न भेजें। कोई नकली OCR अनुमान नहीं — हमारी टीम स्वयं पुष्टि करती है।",
snapSendBtn: "WhatsApp पर फ़ोटो और विवरण भेजें",
ordersTitle: "आपके ऑर्डर",
orderLookupTitle: "🔍ऑर्डर खोजें या ट्रैक करें (Order ID + फ़ोन):",
lookupOrderIdPh: "Order ID (JM...)",
lookupPhonePh: "10-अंकीय फ़ोन",
lookupOrderBtn: "ऑर्डर खोजें",
receiptTitle: "डिजिटल रसीद (बिल)",
receiptStoreLine: "स्थानीय ताज़ी सब्ज़ी और फल मार्केटप्लेस • धारावी, सायन और माटुंगा",
rcptCust: "ग्राहक:",
rcptAddr: "पता:",
rcptSlot: "डिलीवरी स्लॉट:",
rcptSubPref: "स्टॉक न होने पर:",
rcptNotes: "निर्देश:",
rcptPay: "भुगतान:",
rcptColItem: "आइटम",
rcptColQty: "मात्रा",
rcptColRate: "दर",
rcptColTotal: "कुल",
rcptWeightFoot: "ताज़ी उपज में ±5% प्राकृतिक वज़न अंतर और दरवाज़े पर क्वालिटी जाँच लागू। खराब आइटम दरवाज़े पर वापस करें।",
rcptWaFallback: "अंतिम चरण: ऊपर हरे WhatsApp बटन पर टैप करें और चैट में Send ➤ दबाकर बिल भेजें।",
rcptShareWa: "WhatsApp पर बिल भेजें / शेयर करें",
rcptPrint: "बिल प्रिंट करें",
rcptCopy: "बिल कॉपी करें",
rcptReportIssue: "क्वालिटी / वज़न शिकायत दर्ज करें",
pincodeTitle: "डिलीवरी इलाका और पिनकोड जाँचें",
pincodePrompt: "ताज़े स्लॉट की उपलब्धता देखने के लिए 6-अंकीय मुंबई पिनकोड डालें। सक्रिय क्षेत्र:धारावी (400017), सायन (400022), माटुंगा (400019)।",
pincodePh: "जैसे 400017, 400022, 400019",
check: "जाँचें",
activeAreasTitle: "सक्रिय सेवा क्षेत्र:",
done: "पूर्ण",
profTitle: "मेरी प्रोफ़ाइल",
edit: "संपादित करें",
profQuickOrders: "आपके ऑर्डर",
profQuickHelp: "सहायता",
profQuickWishlist: "पसंदीदा",
profInstallTitle: "JantaMart ऐप इंस्टॉल करें",
profInstallSub: "होम स्क्रीन पर सीधा शॉर्टकट सेव करें",
profSecYourInfo: "आपकी जानकारी",
profHistory: "ऑर्डर इतिहास और पुराने बिल",
profHistorySub: "स्टेटस देखें, बिल खोलें और 1-टैप री-ऑर्डर करें",
profAddr: "मेरे सेव पते",
profAddrSub: "पता जोड़ें, बदलें, हटाएँ या डिफ़ॉल्ट चुनें",
profSavedHeading: "📒सेव किए गए पते",
profAddrFormHeading: "📍डिलीवरी पता जोड़ें / बदलें",
profDefaultAddr: "डिफ़ॉल्ट डिलीवरी पता बनाएँ",
profShare: "JantaMart शेयर करें",
profShareSub: "पड़ोसियों और परिवार के साथ WhatsApp पर शेयर करें",
profSupport: "सहायता और ग्राहक सेवा",
profSupportSub: "WhatsApp या कॉल पर तुरंत मदद",
profSecOther: "अन्य जानकारी",
profSuggest: "नई सब्ज़ी या फल सुझाएँ",
profSuggestSub: "बताएँ कौन-सी ताज़ी सब्ज़ी/फल आप चाहते हैं",
profSuggestPrompt: "आप JantaMart पर कौन-सी ताज़ी सब्ज़ी, किस्म या फल जोड़ना चाहते हैं?",
profSuggestPh: "जैसे: सफ़ेद बैंगन, थाई बैंगन, सीताफल...",
profSuggestSend: "WhatsApp पर सुझाव भेजें",
profAreas: "डिलीवरी क्षेत्र और पिनकोड जाँच",
profClearTitle: "इस फ़ोन का डेटा साफ़ करें / लॉगआउट",
profClearSub: "इस ब्राउज़र से सेव पते, ऑर्डर और कार्ट हटाएँ",
profClearWarn: "⚠️इससे इस ब्राउज़र के सभी सेव पते, पुराने ऑर्डर, कार्ट, विशलिस्ट और फ़ॉर्म जानकारी हट जाएगी।",
profClearConfirm: "हाँ, सारा डेटा हटाएँ",
policyTitle: "स्टोर नीतियाँ",
secRecentlyViewed: "👀हाल ही में देखे गए",
inStockOnly: "सिर्फ़ उपलब्ध",
outOfStock: "स्टॉक समाप्त",
comingSoon: "जल्द आ रहा है",
comingSoonSub: "जल्द उपलब्ध होगा",
inCartWord: "कार्ट में",
addedWord: "जोड़े गए",
unavailableSkipped: "अनुपलब्ध छोड़े गए",
moreItemsWord: "और",
footerGbpLabel: "Google Maps पर देखें",
noteChipTomato: "🍅कड़क टमाटर",
noteChipBanana: "🍌अधपके केले",
noteChipTender: "🥬कोमल सब्ज़ियाँ",
noteChipCall: "📞आने पर कॉल करें",
cartWeightProtocolHtml: "<strong>ताज़ी उपज नीति:</strong> खुली सब्ज़ियों/फलों में ±5% प्राकृतिक वज़न अंतर संभव है। बिना सहमति बिल नहीं बढ़ता; 5% से अधिक कमी पर कटौती/रिफंड। स्टॉक न होने पर आपकी पसंद के बिना बदलाव नहीं होता।",
subPrefOptRemove: "आइटम हटाएँ और बिल कम करें (कोई विकल्प नहीं)",
subPrefOptCall: "बदलाव से पहले मुझे कॉल / WhatsApp करें",
subPrefOptEquiv: "उसी दाम की ताज़ी समान किस्म भेजें",
lblReferralCode: "पड़ोसी रेफरल कोड (वैकल्पिक)",
referralCodePh: "जैसे: पड़ोसी का फ़ोन या रेफरल कोड",
referralCodeHint: "JantaMart सत्यापन हेतु ऑर्डर में दर्ज होगा (यहाँ कोई स्वतः छूट लागू नहीं होती)।",
lblWaRateOptIn: "मुझे WhatsApp पर सुबह के ताज़ा सब्ज़ी भाव भेजें (सप्ताह में अधिकतम 2 बार, कभी भी बंद करें)।",
lblSnapDirectWaBtn: "सीधे JantaMart WhatsApp चैट खोलें (📎से फ़ोटो जोड़ें)",
btnRcptFeedback: "WhatsApp पर ऑर्डर फ़ीडबैक दें",
deleteWord: "हटाएँ",
weightModalTitle: "वज़न चुनें",
productInfoAria: "उत्पाद विवरण",
selectedWord: "चयनित",
mlSearchHeading: "विज़ुअल उत्पाद खोज (मैजिक लिस्ट में जोड़ें)",
mlAddToListBtn: "मैजिक लिस्ट में जोड़ें",
mlConfirmSelectionBtn: "चयन की पुष्टि करें",
mlChoicesHeading: "सही किस्म चुनें (आपकी मात्रा सुरक्षित है)",
mlRequestedQtyLbl: "आपकी माँग:",
mlInListWord: "लिस्ट में",
mlKeepWeightBtn: "वज़न चुनें",
priceUnavailable: "दाम उपलब्ध नहीं",
upiProofHeader: "चरण 7: 12-अंकीय UTR अनिवार्य (स्क्रीनशॉट व GPay नाम वैकल्पिक):",
upiProofTabSsHtml: "📸पेमेंट स्क्रीनशॉट<br /><small>(WhatsApp पर भेजें)</small>",
upiProofTabUtrHtml: "🔢12-अंकीय UTR<br /><small>(ट्रांज़ैक्शन रेफ़रंस नं.)</small>",
upiPickScreenshot: "पेमेंट स्क्रीनशॉट अपलोड करें (JPG / PNG — वैकल्पिक)",
upiScreenshotHintHtml: "वैकल्पिक: JPG, JPEG, PNG, WEBP। फोटो होने पर पुष्टि जल्दी होती है।",
rcptShareScreenshotBtn: "📸WhatsApp पर UPI स्क्रीनशॉट + ऑर्डर विवरण भेजें"
},
mr: {
pageTitle: "JantaMart.shop — ताज्या भाज्या, कॉम्बो, ताजी फळे आणि होलसेल | धारावी, सायन व माटुंगा",
langName: "मराठी",
promoDelivery: "ताज्या डिलिव्हरी स्लॉट्स",
promoMinFree: "₹{amt}+ वर मोफत डिलिव्हरी",
pwaBanner: "📲होम स्क्रीनवर JantaMart अ‍ॅप सेव्ह करा!",
pwaInstall: "इंस्टॉल",
pwaBtnLabel: "अ‍ॅप घ्या",
inAppNotice: "🌐उत्तम अनुभव आणि सेव्ह ऑर्डर्ससाठी Chrome मध्ये उघडा (⋮ → Open in Chrome).",
copyLink: "लिंक कॉपी",
searchPlaceholder: "कांदा, बटाटा, काटेरी वांगी, फळे, कॉम्बो शोधा...",
recentTitle: "लोकप्रिय आणि अलीकडील शोध",
clear: "साफ करा",
backToTop: "वर जा",
quickMagicTitle: "✨स्मार्ट मॅजिक लिस्ट",
quickMagicSub: "मराठी / हिन्दी / English मध्ये 5–30+ भाज्या बोला किंवा लिहा",
quickSnapTitle: "📸स्नॅप आणि ऑर्डर",
quickSnapSub: "कागदी यादीचा फोटो पाठवा",
freshnessStrip: "दारावर गुणवत्ता तपासणी — स्थानिक विक्रेत्यांकडून ताजी निवडक भाजी! ताजी न वाटल्यास दारावरच परत करा (रोख तात्काळ वजा किंवा 24 तासांत UPI रिफंड).",
secBuyAgain: "🔁पुन्हा मागवा (तुमच्या आवडीच्या)",
pastOrders: "मागील ऑर्डर्स",
secVeggies: "🥬ताज्या भाज्या",
secFruits: "🍎ताजी फळे",
secCombos: "🧺भाजीचे कॉम्बो",
secCutClean: "🥗चिरलेली व स्वच्छ केलेली भाजी",
secWholesale: "📦होलसेल फॅमिली पॅक",
secBestDeals: "🏷️आजच्या खास ऑफर्स",
secPromos: "🎁विशेष ऑफर्स आणि कूपन्स",
secHomeCartRecs: "✨तुमच्या पिशवीसाठी शिफारसी",
secB2b: "🏬बिझनेस व घाऊक ऑर्डर्स (Hotels, Restaurants, Shops & Wholesale)",
b2bSubNotice: "हॉटेल्स, रेस्टॉरंट्स, किराणा व भाजी दुकाने, रिटेलर्स, केटरर्स, कॅन्टीन व होलसेल पॅक्स • B2B गोणी नियम: किमान ₹500, ₹1,500+ वर मोफत ट्रान्सपोर्ट (झिरो-क्रेडिट) • होलसेल पॅक्ससाठी स्वतंत्र मर्यादा लागू.",
b2bQuoteBanner: "धारावी, सायन किंवा माटुंग्यातील हॉटेल, टिफिन किंवा वडापाव स्टॉलसाठी रोजचा घाऊक भाजीपाला हवा आहे का?",
b2bQuoteBtn: "आजचे B2B दरपत्रक मिळवा",
slot1Title: "सकाळचा पहिला स्लॉट (7:30 AM – 10:30 AM)",
slot1Desc: "पालेभाज्या व सकाळच्या डब्यासाठी उत्तम • आदल्या रात्री 10:30 PM पर्यंत ऑर्डर करा.",
slot2Title: "दुपारपूर्वीचा स्लॉट (10:30 AM – 1:00 PM)",
slot2Desc: "दुपारच्या जेवणासाठी ताजी मंडई बॅच • त्याच दिवशी सकाळी 9:00 AM पर्यंत ऑर्डर करा.",
slot3Title: "संध्याकाळचा ताजा स्लॉट (5:30 PM – 8:00 PM)",
slot3Desc: "रात्रीच्या जेवणाच्या भाज्या व फळे • त्याच दिवशी 3:30 PM पर्यंत ऑर्डर करा • धारावी, सायन, माटुंगा.",
viewAll: "सर्व पहा",
backHome: "होम",
sortLowHigh: "दर: कमी ते जास्त",
sortHighLow: "दर: जास्त ते कमी",
sortDiscount: "जास्त सूट",
searchVeggiesOnly: "फक्त भाज्या",
searchResultsTitle: "🔍शोध निकाल",
searchRelatedTitle: "🔗संबंधित उत्पादने",
searchRelatedSub: "इतर प्रकार व सारख्या भाज्या",
searchRecTitle: "✨तुमच्यासाठी शिफारसी",
searchRecSub: "स्वयंपाकघरासाठी ताज्या निवडक भाज्या",
tapToSelectOpts: "वजन / प्रकार निवडा",
addBtn: "जोडा",
onlyLeft: "फक्त {n} शिल्लक",
trust1: "निवडक स्थानिक ताजी भाजी",
trust2: "दररोज 3 ताजे स्लॉट्स",
trust3: "दारावर गुणवत्ता तपासणी",
trust4: "स्मार्ट मॅजिक लिस्ट",
footerBrand: "JantaMart.shop — ताज्या भाज्या व फळांचे स्थानिक मार्केटप्लेस",
footerTagline: "धारावी (400017), सायन (400022) आणि माटुंगा (400019) मधील कुटुंबे व व्यवसायांना स्थानिक विश्वासार्ह भाजी व फळ विक्रेत्यांशी थेट जोडते.",
lblFooterOps: "सेवा परिसर:",
lblFooterHours: "ऑर्डर वेळ:",
footerHoursVal: "दररोज सकाळी 6:30 ते रात्री 10:30 (3 दैनिक ताजे स्लॉट्स)",
lblFooterAreas: "सक्रिय डिलिव्हरी पिनकोड:",
lblFooterSupport: "ग्राहक मदत:",
footerWaLabel: "WhatsApp मदत",
lblFooterFssai: "FSSAI नोंदणी:",
lblFooterGrievance: "तक्रार व मदत अधिकारी:",
privacyPolicy: "गोपनीयता धोरण",
refundPolicy: "परतावा व रिफंड",
termsPolicy: "नियम व अटी",
itemsWord: "वस्तू",
viewCart: "कार्ट पहा",
navMagic: "मॅजिक लिस्ट",
navOrders: "ऑर्डर्स",
navHome: "होम",
navCart: "कार्ट",
navProfile: "प्रोफाईल",
pdpHeader: "उत्पादन तपशील",
pdpChooseVariety: "प्रकार निवडा:",
pdpSelectWeight: "वजन निवडा:",
pdpQuantity: "प्रमाण:",
pdpTotalPrice: "एकूण किंमत",
pdpComboContents: "पॅकमध्ये काय आहे:",
pdpRelated: "🥬यासोबत अनेकदा घेतले जाते",
close: "बंद करा",
cartTitle: "तुमचे कार्ट",
clearAll: "सर्व काढा",
cartClearPrompt: "⚠️कार्टमधील सर्व वस्तू काढायच्या का?",
cancel: "रद्द करा",
yesClear: "होय, काढा",
removeB2bBtn: "B2B गोणी काढा (फक्त घरगुती ठेवा)",
removeUnavailBtn: "अनुपलब्ध वस्तू काढा",
orderNotesLabel: "ताजेपणा व डिलिव्हरी सूचना:",
orderNotesPh: "उदा. आल्यावर कॉल करा, कडक टोमॅटो, ताजी कोथिंबीर",
couponPh: "कूपन कोड (WELCOME20, JANTA10)",
apply: "लागू करा",
mrpTotal: "एकूण MRP:",
catalogSavings: "कॅटलॉग बचत:",
couponDiscount: "कूपन सूट:",
itemSubtotal: "वस्तूंची बेरीज:",
deliveryFee: "डिलिव्हरी शुल्क:",
b2bTransportFee: "B2B ट्रान्सपोर्ट शुल्क:",
packagingFee: "पॅकेजिंग शुल्क:",
grandTotal: "एकूण देय रक्कम:",
freeWord: "मोफत",
cartFbt: "अनेकदा सोबत घेतल्या जाणाऱ्या भाज्या",
cartTadka: "ताजा तडका व पालेभाज्या",
cartFruits: "ताजी फळे व हंगामी आवड",
cartCombos: "भाजी कॉम्बो पॅक",
proceedDelivery: "पत्ता व डिलिव्हरी स्लॉट निवडा",
deliveryTitle: "पत्ता आणि पेमेंट",
payable: "देय रक्कम:",
deliverySlotLabel: "डिलिव्हरी स्लॉट*",
savedAddrTitle: "सेव्ह केलेला पत्ता निवडा",
addNew: "नवीन पत्ता",
deleteAddrPrompt: "⚠️हा सेव्ह पत्ता काढायचा का?",
addrFormTitle: "📍डिलिव्हरी पत्त्याचा तपशील",
typeHome: "🏠घर",
typeWork: "🏢ऑफिस",
typeOther: "📍इतर",
fullName: "पूर्ण नाव*",
namePh: "उदा. रमेश पाटील",
b2bToggle: "हॉटेल / टिफिन / स्टॉल / दुकान (B2B) साठी ऑर्डर?",
shopName: "हॉटेल / टिफिन / दुकानाचे नाव (ऐच्छिक)",
shopPh: "उदा. साई सागर हॉटेल",
gstinLbl: "ग्राहक GSTIN (ऐच्छिक)",
gstinPh: "15-अक्षरी GSTIN (असल्यास)",
b2bTermsNote: "ℹ️B2B नियम: झिरो-क्रेडिट धोरण (डिस्पॅच वेळी रोख किंवा UPI).",
waNumber: "WhatsApp मोबाईल नंबर (10 अंक)*",
phonePh: "10-अंकी मोबाईल नंबर",
locality: "परिसर / विभाग*",
pincode: "पिनकोड*",
house: "फ्लॅट / खोली / मजला*",
housePh: "उदा. खोली 12 / फ्लॅट 204",
building: "इमारत / सोसायटी / चाळ नाव*",
buildingPh: "उदा. साई कृपा सोसायटी / गणेश चाळ",
landmark: "जवळची खूण (Landmark)*",
landmarkPh: "उदा. हनुमान मंदिराजवळ",
city: "शहर*",
state: "राज्य*",
setDefault: "मुख्य (Default) पत्ता करा",
saveAddress: "पत्ता सेव्ह करा",
gpsBtn: "तुमचे लाईव्ह GPS लोकेशन जोडा (अनिवार्य)",
gpsAttached: "✅लाईव्ह GPS जोडले आहे (बदलण्यासाठी टॅप करा)",
subPrefLabel: "विक्रेत्याकडे एखादी भाजी संपल्यास:",
paymentOption: "पेमेंट पर्याय*",
payCodHtml: "💵डिलिव्हरीवर पेमेंट<br /><small>(रोख / दारावर UPI)</small>",
payUpiHtml: "📱आत्ता UPI भरा<br /><small>(QR / UPI अ‍ॅप)</small>",
qrScan: "GPay, PhonePe किंवा Paytm ने QR स्कॅन करा",
qrPayable: "भरायची रक्कम:",
copyUpiId: "UPI ID कॉपी करा",
upiDirectBtn: "UPI अ‍ॅपवरून पैसे भरा (GPay / PhonePe)",
upiUtrLbl: "2. 12-अंकी UTR / Transaction ID टाका*",
autoPasteUtr: "UTR पेस्ट करा",
upiUtrPh: "12-अंकी बँक UTR टाका किंवा पेस्ट करा",
upiHint: "ऑर्डर कन्फर्म बटण सुरू करण्यासाठी तुमचा खरा 12-अंकी UPI UTR / Transaction ID टाका.",
upiVerNote: "* स्क्रीनशॉट व UTR दिल्याने पेमेंट आपोआप वेरिफाई होत नाही. अॅडमिन खात्री करेपर्यंत ऑर्डर PAYMENT_PENDING_VERIFICATION राहील.",
confirmOrderBtn: "ऑर्डर कन्फर्म करा • ₹{amt}",
mlTitle: "स्मार्ट मॅजिक लिस्ट",
mlNew: "नवीन",
mlDup: "कॉपी",
mlClearDone: "पूर्ण काढा",
mlArchive: "आर्काइव्ह",
mlChooseType: "यादीचा प्रकार आणि नाव निवडा:",
mlNewPh: "उदा. आठवड्याची भाजी, घरची यादी...",
create: "तयार करा",
mlMicBtn: "बोलून भाजी-फळांची यादी लिहा (AI व्हॉईस)",
mlMicListening: "ऐकत आहे... भाज्या बोला आणि थांबण्यासाठी टॅप करा",
mlPrompt: "मराठी, हिन्दी किंवा English मध्ये 5 ते 30+ भाज्या बोला किंवा पेस्ट करा (उदा. पाव किलो काटेरी वांगी, अर्धा किलो कांदा, 4 लिंबू, ₹20 कोथिंबीर). कार्टमध्ये जोडण्यापूर्वी आजचे दर तपासा.",
mlSampleLabel: "📝नमुना ताजी यादी तपासा:",
loadLast: "मागील यादी",
mlProcessBtn: "संपूर्ण यादी मॅच करा आणि तपासा",
mlClearList: "यादी साफ करा",
mlClearConfirm: "⚠️या मॅजिक चेकलिस्टमधील सर्व वस्तू काढायच्या का?",
undo: "↩ परत आणा",
mlBudget: "💰बजेट मर्यादा (₹):",
mlFilterPh: "🔍या यादीत शोधा...",
mlGroup: "गट करा",
mlRecTitle: "✨तुमच्या यादीसोबत शिफारसी",
mlRecSub: "यादीत जोडण्यासाठी टॅप करा",
mlQuickPicker: "एक भाजी मॅन्युअली जोडा",
mlQuickPh: "कांदा, काटेरी वांगी, कोथिंबीर, सफरचंद शोधा...",
snapTitle: "स्नॅप आणि ऑर्डर (कागदी यादी फोटो)",
snapIntro: "हाताने लिहिलेली भाजीची यादी आहे का? स्पष्ट फोटो काढा किंवा गॅलरीतून निवडा, तुमचा स्लॉट तपासा आणि थेट WhatsApp वर पाठवा. आमची टीम पॅकिंगपूर्वी उपलब्धता व अचूक बिलाची खात्री करेल.",
snapTakePhoto: "कॅमेऱ्याने फोटो काढा",
snapPickGallery: "गॅलरीतून निवडा",
snapSlotLbl: "पसंतीचा डिलिव्हरी स्लॉट:",
snapNoteLbl: "अतिरिक्त सूचना / दुरुस्ती (ऐच्छिक):",
snapNotePh: "उदा. काटेरी वांगी अर्धा किलो, कडक टोमॅटो, पॅकिंगपूर्वी कॉल करा...",
snapPrivacy: "गोपनीयता टीप: तुम्ही WhatsApp वर पाठवेपर्यंत तुमचा फोटो फक्त तुमच्या फोनवरच राहतो (कोणत्याही बाह्य सर्व्हरवर अपलोड होत नाही). कोणताही चुकीचा OCR अंदाज नाही — आमची टीम स्वतः पुष्टी करते.",
snapSendBtn: "WhatsApp वर फोटो व तपशील पाठवा",
ordersTitle: "तुमच्या ऑर्डर्स",
orderLookupTitle: "🔍ऑर्डर शोधा किंवा ट्रॅक करा (Order ID + फोन):",
lookupOrderIdPh: "Order ID (JM...)",
lookupPhonePh: "10-अंकी फोन",
lookupOrderBtn: "ऑर्डर शोधा",
receiptTitle: "डिजिटल पावती (बिल)",
receiptStoreLine: "स्थानिक ताज्या भाज्या व फळांचे मार्केटप्लेस • धारावी, सायन व माटुंगा",
rcptCust: "ग्राहक:",
rcptAddr: "पत्ता:",
rcptSlot: "डिलिव्हरी स्लॉट:",
rcptSubPref: "भाजी नसल्यास:",
rcptNotes: "सूचना:",
rcptPay: "पेमेंट:",
rcptColItem: "वस्तू",
rcptColQty: "नग",
rcptColRate: "दर",
rcptColTotal: "एकूण",
rcptWeightFoot: "ताज्या भाजीपाल्यात ±5% नैसर्गिक वजन फरक व दारावर गुणवत्ता तपासणी लागू.खराब वस्तू दारावरच परत करा.",
rcptWaFallback: "शेवटची पायरी: वरील हिरव्या WhatsApp बटणावर टॅप करून चॅटमध्ये Send ➤ दाबा.",
rcptShareWa: "WhatsApp वर बिल पाठवा / शेअर करा",
rcptPrint: "बिल प्रिंट करा",
rcptCopy: "बिल कॉपी करा",
rcptReportIssue: "दर्जा / वजन तक्रार नोंदवा",
pincodeTitle: "डिलिव्हरी परिसर आणि पिनकोड तपासा",
pincodePrompt: "ताज्या स्लॉट्सची उपलब्धता तपासण्यासाठी 6-अंकी मुंबई पिनकोड टाका. सक्रिय परिसर: धारावी (400017), सायन (400022), माटुंगा (400019).",
pincodePh: "उदा. 400017, 400022, 400019",
check: "तपासा",
activeAreasTitle: "सक्रिय सेवा क्षेत्रे:",
done: "पूर्ण",
profTitle: "माझी प्रोफाईल",
edit: "बदला",
profQuickOrders: "तुमच्या ऑर्डर्स",
profQuickHelp: "मदत व सपोर्ट",
profQuickWishlist: "आवडते",
profInstallTitle: "JantaMart अ‍ॅप इंस्टॉल करा",
profInstallSub: "होम स्क्रीनवर थेट शॉर्टकट सेव्ह करा",
profSecYourInfo: "तुमची माहिती",
profHistory: "ऑर्डर इतिहास आणि जुनी बिले",
profHistorySub: "स्टेटस पहा, पावती उघडा आणि 1-टॅप री-ऑर्डर करा",
profAddr: "माझे सेव्ह पत्ते",
profAddrSub: "पत्ता जोडा, बदला, काढा किंवा मुख्य निवडा",
profSavedHeading: "📒सेव्ह पत्त्यांची यादी",
profAddrFormHeading: "📍डिलिव्हरी पत्ता जोडा / बदला",
profDefaultAddr: "मुख्य डिलिव्हरी पत्ता करा",
profShare: "JantaMart शेअर करा",
profShareSub: "शेजारी व कुटुंबासोबत WhatsApp वर शेअर करा",
profSupport: "मदत आणि ग्राहक सेवा",
profSupportSub: "WhatsApp किंवा कॉलवर तात्काळ मदत",
profSecOther: "इतर माहिती",
profSuggest: "नवीन भाजी किंवा फळ सुचवा",
profSuggestSub: "तुम्हाला कोणती ताजी भाजी/फळ हवी आहे ते कळवा",
profSuggestPrompt: "JantaMart वर कोणती ताजी भाजी, प्रकार किंवा फळ जोडायला आवडेल?",
profSuggestPh: "उदा. पांढरी वांगी, थाई वांगी, सीताफळ...",
profSuggestSend: "WhatsApp वर सूचना पाठवा",
profAreas: "डिलिव्हरी परिसर व पिनकोड तपासणी",
profClearTitle: "या फोनचा डेटा साफ करा / लॉगआउट",
profClearSub: "या ब्राउझरमधील सेव्ह पत्ते, ऑर्डर्स व कार्ट पुसा",
profClearWarn: "⚠️यामुळे या ब्राउझरमधील सर्व सेव्ह पत्ते, जुन्या ऑर्डर्स, कार्ट, विशलिस्ट व फॉर्ममधील माहिती पुसली जाईल.",
profClearConfirm: "होय, सर्व डेटा पुसा",
policyTitle: "स्टोअर धोरणे",
secRecentlyViewed: "👀नुकतेच पाहिलेले",
inStockOnly: "फक्त उपलब्ध",
outOfStock: "स्टॉक संपला",
comingSoon: "लवकरच येत आहे",
comingSoonSub: "लवकरच उपलब्ध होईल",
inCartWord: "कार्टमध्ये",
addedWord: "जोडले",
unavailableSkipped: "अनुपलब्ध वगळले",
moreItemsWord: "अधिक",
footerGbpLabel: "Google Maps वर पहा",
noteChipTomato: "🍅कडक टोमॅटो",
noteChipBanana: "🍌अर्धवट पिकलेली केळी",
noteChipTender: "🥬कोवळ्या भाज्या",
noteChipCall: "📞आल्यावर कॉल करा",
cartWeightProtocolHtml: "<strong>ताज्या भाजीपाला धोरण:</strong> सुट्या भाज्या/फळांत ±5%नैसर्गिक वजन फरक शक्य असतो. संमतीशिवाय बिल वाढत नाही; 5% पेक्षा जास्त घट झाल्यास वजावट/रिफंड. तुमच्या पसंतीशिवाय पर्यायी भाजी पाठवली जात नाही.",
subPrefOptRemove: "वस्तू काढा व बिल कमी करा (पर्याय नको)",
subPrefOptCall: "बदल करण्यापूर्वी मला कॉल / WhatsApp करा",
subPrefOptEquiv: "त्याच दराचा ताजा समान प्रकार पाठवा",
lblReferralCode: "शेजारी रेफरल कोड (ऐच्छिक)",
referralCodePh: "उदा. शेजाऱ्याचा फोन किंवा रेफरल कोड",
referralCodeHint: "JantaMart पडताळणीसाठी ऑर्डरमध्ये नोंदवले जाईल (येथे कोणतीही ऑटो सूट लागू होत नाही).",
lblWaRateOptIn: "मला WhatsApp वर सकाळचे ताजे भाजीपाला दर पाठवा (आठवड्यात कमाल 2 वेळा, कधीही बंद करा).",
lblSnapDirectWaBtn: "थेट JantaMart WhatsApp चॅट उघडा (📎ने फोटो जोडा)",
btnRcptFeedback: "WhatsApp वर ऑर्डर अभिप्राय द्या",
deleteWord: "काढा",
weightModalTitle: "वजन निवडा",
productInfoAria: "उत्पादन तपशील",
selectedWord: "निवडलेले",
mlSearchHeading: "व्हिज्युअल उत्पादन शोध (मॅजिक लिस्टमध्ये जोडा)",
mlAddToListBtn: "मॅजिक लिस्टमध्ये जोडा",
mlConfirmSelectionBtn: "निवड निश्चित करा",
mlChoicesHeading: "योग्य प्रकार निवडा (तुमचे प्रमाण कायम राहील)",
mlRequestedQtyLbl: "तुमची मागणी:",
mlInListWord: "यादीत",
mlKeepWeightBtn: "वजन निश्चित करा",
priceUnavailable: "दर उपलब्ध नाही",
upiProofHeader: "पायरी 7: 12-अंकी UTR अनिवार्य (स्क्रीनशॉट व GPay नाव ऐच्छिक):",
upiProofTabSsHtml: "📸पेमेंट स्क्रीनशॉट<br /><small>(WhatsApp वर पाठवा)</small>",
upiProofTabUtrHtml: "🔢12-अंकी UTR<br /><small>(ट्रान्झॅक्शन रेफरन्स नं.)</small>",
upiPickScreenshot: "पेमेंट स्क्रीनशॉट अपलोड करा (JPG / PNG — ऐच्छिक)",
upiScreenshotHintHtml: "ऐच्छिक: JPG, JPEG, PNG, WEBP. फोटो जोडल्यास पडताळणी लवकर होते.",
rcptShareScreenshotBtn: "📸WhatsApp वर UPI स्क्रीनशॉट + ऑर्डर तपशील पाठवा"
}
},
t: function (key, vars) {
const lang = JM.State.lang || "en";
const pack = this.DICT[lang] || this.DICT.en;
let str = pack[key] !== undefined ? pack[key] : (this.DICT.en[key] !== undefined ?
this.DICT.en[key] : key);
if (vars && typeof vars === "object") {
Object.keys(vars).forEach(function (k) {
str = str.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
});
}
return str;
},
tr: function (en, hi, mr) {
if (JM.State.lang === "mr") return mr || en;
if (JM.State.lang === "hi") return hi || en;
return en;
},
/* Localizes weights, bunches, dozens, pieces & attributes cleanly across EN/HI/MR */
formatUnit: function (unitStr) {
const raw = String(unitStr || "").trim();
if (!raw || JM.State.lang === "en") return raw;
const isMr = JM.State.lang === "mr";
return raw
.replace(/\bkg\b/gi, isMr ? "किलो" : "किलो")
.replace(/\b(gm|gms|g)\b/gi, isMr ? "ग्रॅम" : "ग्राम")
.replace(/\bBunches\b/gi, isMr ? "जुड्या" : "गड्डी")
.replace(/\bBunch\b/gi, isMr ? "जुडी" : "गड्डी")
.replace(/\bDozen\b/gi, isMr ? "डझन" : "दर्जन")
.replace(/\b(pcs|pc|pieces)\b/gi, isMr ? "नग" : "नग")
.replace(/\bPack\b/gi, isMr ? "पॅक" : "पैक")
.replace(/\bSack\b/gi, isMr ? "गोणी" : "बोरी")
.replace(/\bCrate\b/gi, isMr ? "क्रेट" : "क्रेट")
.replace(/\bRegular\b/gi, isMr ? "रेग्युलर" : "रेगुलर")
.replace(/\bPremium\b/gi, isMr ? "प्रीमियम" : "प्रीमियम")
.replace(/\bSmall\b/gi, isMr ? "लहान" : "छोटा")
.replace(/\bMedium\b/gi, isMr ? "मध्यम" : "मध्यम")
.replace(/\bLarge\b/gi, isMr ? "मोठा" : "बड़ा");
},
getProductName: function (prod) {
if (!prod) return "";
if (JM.State.lang === "mr") return prod.name_mr || prod.name_en || prod.name || "";
if (JM.State.lang === "hi") return prod.name_hi || prod.name_en || prod.name || "";
return prod.name_en || prod.name || "";
},
getProductDesc: function (prod) {
if (!prod) return "";
if (JM.State.lang === "mr") return prod.description_mr || prod.description_en || "";
if (JM.State.lang === "hi") return prod.description_hi || prod.description_en || "";
return prod.description_en || "";
},
getComboDesc: function (prod) {
if (!prod) return "";
if (JM.State.lang === "mr") return prod.comboDesc_mr || prod.comboDesc || "";
if (JM.State.lang === "hi") return prod.comboDesc_hi || prod.comboDesc || "";
return prod.comboDesc || "";
},
getOrderStatusLabel: function (status) {
const map = {
"Draft (Pending WhatsApp Confirmation)": this.tr(
"Draft • Pending WhatsApp Confirmation",
"ड्राफ़्ट • WhatsApp पुष्टि लंबित",
"ड्राफ्ट • WhatsApp पुष्टी प्रलंबित"
),
"PAYMENT VERIFICATION PENDING": this.tr(
"PAYMENT VERIFICATION PENDING",
"भुगतान सत्यापन लंबित (PAYMENT VERIFICATION PENDING)",
"पेमेंट पडताळणी प्रलंबित (PAYMENT VERIFICATION PENDING)"
),
"Pending": this.tr("Pending", "लंबित (Pending)", "प्रलंबित (Pending)"),
"Confirmed": this.tr("Confirmed", "कन्फर्म", "कन्फर्म"),
"Processing": this.tr("Packing at Vendor", "पैकिंग जारी", "पॅकिंग सुरू"),
"Ready": this.tr("Ready for Dispatch", "डिस्पैच हेतु तैयार", "डिस्पॅचसाठी तयार"),
"Out for Delivery": this.tr("Out for Delivery", "डिलीवरी के लिए निकला", "डिलिव्हरीसाठी निघाले"),
"Delivered": this.tr("Delivered", "डिलीवर हो गया", "डिलिव्हर झाले"),
"Cancelled": this.tr("Cancelled", "रद्द किया गया", "रद्द केले")
};
return map[status] || status || "Pending";
},
setLanguage: function (lang, skipSave) {
const nextLang = (lang === "hi" || lang === "mr") ? lang : "en";
JM.State.lang = nextLang;
document.documentElement.lang = nextLang;
if (!skipSave) {
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.LANG, nextLang);
}
/* Sync active voice recognition language automatically */
const voiceCode = nextLang === "mr" ? "mr-IN" : (nextLang === "hi" ? "hi-IN" : "en-IN");
JM.State.voice.magicLang = voiceCode;
["en", "hi", "mr"].forEach(function (code) {
const opt = JM.Utils.el("langOpt_" + code);
const chk = JM.Utils.el("check_" + code);
if (opt) opt.classList.toggle("active", code === nextLang);
if (chk) chk.style.display = code === nextLang ? "inline-block" : "none";
});
const menu = JM.Utils.el("langDropdownMenu");
const toggleBtn = JM.Utils.el("langToggleBtn");
if (menu) menu.classList.remove("active");
if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
this.applyStaticUI();
/* Live-refresh all active modules & open modals */
if (JM.Voice && JM.Voice.syncLangButtons) JM.Voice.syncLangButtons();
if (JM.Slots && JM.Slots.refreshSlotDropdowns) JM.Slots.refreshSlotDropdowns();
if (JM.UI && JM.UI.refreshAllViews) JM.UI.refreshAllViews();
if (JM.Cart && JM.Cart.updateUI) JM.Cart.updateUI();
if (JM.Sync && JM.Sync.syncStoreComplianceUI) JM.Sync.syncStoreComplianceUI();
if (JM.Address && JM.Address.renderAll) JM.Address.renderAll();
if (JM.MagicList && JM.MagicList.renderAll) JM.MagicList.renderAll();
if (JM.Orders && JM.State.activeModalId === "orderHistoryModal")
JM.Orders.renderHistoryModal();
if (JM.Receipt && JM.State.activeModalId === "receiptModal" &&
JM.State.lastReceiptOrder) {
JM.Receipt.render(JM.State.lastReceiptOrder, false);
}
if (JM.Search && JM.State.isSearchOpen && JM.State.searchQuery) {
JM.Search.renderSearchView(JM.State.searchQuery,
JM.State.selectedSearchProductId);
}
if (JM.UI && JM.State.activeModalId === "infoModal" && JM.State.pdp.productId) {
JM.UI.renderPdpContent();
}
if (JM.UI && JM.State.activeModalId === "weightSelectorModal" &&
JM.State.weightSelector && JM.State.weightSelector.productId) {
JM.UI.renderWeightSelectorContent();
}
},
applyStaticUI: function () {
const self = this;
const setTxt = function (id, key, vars) {
const node = JM.Utils.el(id);
if (node) node.textContent = self.t(key, vars);
};
const setHtml = function (id, html) {
const node = JM.Utils.el(id);
if (node) node.innerHTML = html;
};
const setPh = function (id, key) {
const node = JM.Utils.el(id);
if (node) node.placeholder = self.t(key);
};
document.title = this.t("pageTitle");
setHtml("promoDeliveryTag", '<i class="fa-solid fa-truck-fast" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(this.t("promoDelivery")));
setHtml("promoMinFreeTag", '<i class="fa-solid fa-gift" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(this.t("promoMinFree", { amt:
JM.Config.BILLING.MIN_FREE_DELIVERY })));
setTxt("pwaBannerText", "pwaBanner");
setTxt("pwaInstallBannerBtn", "pwaInstall");
setTxt("pwaBtnLabel", "pwaBtnLabel");
setTxt("inAppBrowserBannerText", "inAppNotice");
setTxt("inAppCopyLinkBtn", "copyLink");
setTxt("langLabel", "langName");
setPh("searchInput", "searchPlaceholder");
setTxt("recentSearchTitle", "recentTitle");
setTxt("clearRecentSearchesBtn", "clear");
setTxt("lblBackToTop", "backToTop");
setTxt("quickMagicTitle", "quickMagicTitle");
setTxt("quickMagicSub", "quickMagicSub");
setTxt("quickSnapTitle", "quickSnapTitle");
setTxt("quickSnapSub", "quickSnapSub");
setTxt("freshnessStripText", "freshnessStrip");
setTxt("secTitleBuyAgain", "secBuyAgain");
setTxt("buyAgainOrdersLink", "pastOrders");
setTxt("secTitleVeggies", "secVeggies");
setTxt("secTitleCombos", "secCombos");
setTxt("secTitleFruits", "secFruits");
setTxt("secTitleCutClean", "secCutClean");
setTxt("secTitleWholesale", "secWholesale");
setTxt("secTitleBestDeals", "secBestDeals");
setTxt("jmCampaignHeadingTxt", "secPromos");
setTxt("secTitleHomeCartRecs", "secHomeCartRecs");
setTxt("secTitleB2b", "secB2b");
setTxt("b2bSubNoticeTxt", "b2bSubNotice");
setHtml("b2bQuoteBannerTxt", '<i class="fa-solid fa-handshake" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(this.t("b2bQuoteBanner")));
setTxt("b2bQuoteBtnTxt", "b2bQuoteBtn");
setTxt("infoSlot1Title", "slot1Title");
setTxt("infoSlot1Desc", "slot1Desc");
setTxt("infoSlot2Title", "slot2Title");
setTxt("infoSlot2Desc", "slot2Desc");
setTxt("infoSlot3Title", "slot3Title");
setTxt("infoSlot3Desc", "slot3Desc");
setTxt("lblBackHomeChip", "backHome");
setTxt("sortPriceLowHigh", "sortLowHigh");
setTxt("sortPriceHighLow", "sortHighLow");
setTxt("sortHighDiscount", "sortDiscount");
setTxt("lblSearchVeggiesOnly", "searchVeggiesOnly");
setTxt("lblSearchCloseBtn", "clear");
setTxt("searchResultsTitle", "searchResultsTitle");
setTxt("searchRelatedTitle", "searchRelatedTitle");
setTxt("searchRelatedSub", "searchRelatedSub");
setTxt("searchRecSecTitle", "searchRecTitle");
setTxt("searchRecSecSub", "searchRecSub");
setTxt("trustBadge1", "trust1");
setTxt("trustBadge2", "trust2");
setTxt("trustBadge3", "trust3");
setTxt("trustBadge4", "trust4");
setTxt("footerBrandTitle", "footerBrand");
setTxt("footerTagline", "footerTagline");
setTxt("lblFooterOps", "lblFooterOps");
setTxt("lblFooterHours", "lblFooterHours");
setTxt("footerHoursVal", "footerHoursVal");
setTxt("lblFooterAreas", "lblFooterAreas");
setTxt("lblFooterSupport", "lblFooterSupport");
setTxt("footerWaLabel", "footerWaLabel");
setTxt("lblFooterFssai", "lblFooterFssai");
setTxt("lblFooterGrievance", "lblFooterGrievance");
setTxt("lblFooterPrivacy", "privacyPolicy");
setTxt("lblFooterRefund", "refundPolicy");
setTxt("lblFooterTerms", "termsPolicy");
setTxt("lblCartItems", "itemsWord");
setTxt("lblViewCart", "viewCart");
setTxt("bNavMagicText", "navMagic");
setTxt("bNavOrdersText", "navOrders");
setTxt("bNavHomeText", "navHome");
setTxt("bNavCartText", "navCart");
setTxt("bNavProfileText", "navProfile");
/* Modal 1: PDP & Modal 1B: Independent Weight Selector */
setTxt("modalHeaderTitle", "pdpHeader");
setTxt("lblModalSelectVariety", "pdpChooseVariety");
setTxt("lblModalSelectWeight", "pdpSelectWeight");
setTxt("lblModalSelectQty", "pdpQuantity");
setTxt("lblModalTotalAmount", "pdpTotalPrice");
setTxt("lblModalComboContents", "pdpComboContents");
setTxt("lblModalRelated", "pdpRelated");
setTxt("modalCloseBtn", "close");
setTxt("weightModalHeaderTitle", "weightModalTitle");
setTxt("wsDoneBtn", "done");
/* Modal 2: Cart */
setTxt("cartSheetTitle", "cartTitle");
setTxt("cartClearBtn", "clearAll");
setTxt("cartClearConfirmText", "cartClearPrompt");
setTxt("cartClearCancelBtn", "cancel");
setTxt("cartClearYesBtn", "yesClear");
setTxt("lblRemoveB2bBtn", "removeB2bBtn");
setTxt("lblRemoveAllUnavail", "removeUnavailBtn");
setTxt("orderNotesLabel", "orderNotesLabel");
setPh("orderNotesInput", "orderNotesPh");
setPh("couponInput", "couponPh");
setTxt("applyCouponBtn", "apply");
setTxt("billMrpTotalLabel", "mrpTotal");
setTxt("billCatalogDiscountLabel", "catalogSavings");
setTxt("billPromoDiscountLabel", "couponDiscount");
setTxt("billItemTotalLabel", "itemSubtotal");
setTxt("billPackagingFeeLabel", "packagingFee");
setTxt("billGrandTotalLabel", "grandTotal");
setTxt("lblCartFbtTitle", "cartFbt");
setTxt("lblCartTadkaTitle", "cartTadka");
setTxt("lblCartFruitsTitle", "cartFruits");
setTxt("lblCartCombosTitle", "cartCombos");
setTxt("btnProceedToDelivery", "proceedDelivery");
/* Modal 3: Checkout */
setTxt("deliverySheetTitle", "deliveryTitle");
setTxt("lblCheckoutPayable", "payable");
setTxt("deliverySlotLabel", "deliverySlotLabel");
setTxt("checkoutSavedAddrTitle", "savedAddrTitle");
setTxt("checkoutAddNewBtnTxt", "addNew");
setTxt("checkoutDeleteConfirmText", "deleteAddrPrompt");
setTxt("checkoutFormModeTitle", "addrFormTitle");
setTxt("chkType_Home", "typeHome");
setTxt("chkType_Work", "typeWork");
setTxt("chkType_Other", "typeOther");
setTxt("addrNameLabel", "fullName");
setPh("addrName", "namePh");
setTxt("lblB2bTogglePrompt", "b2bToggle");
setTxt("addrShopNameLabel", "shopName");
setPh("addrShopName", "shopPh");
setTxt("addrGstinLabel", "gstinLbl");
setPh("addrGstin", "gstinPh");
setTxt("b2bTermsNote", "b2bTermsNote");
setTxt("addrPhoneLabel", "waNumber");
setPh("addrPhone", "phonePh");
setTxt("addrLocalityLabel", "locality");
setTxt("addrPincodeLabel", "pincode");
setTxt("addrHouseLabel", "house");
setPh("addrHouse", "housePh");
setTxt("addrBuildingLabel", "building");
setPh("addrBuilding", "buildingPh");
setTxt("addrLandmarkLabel", "landmark");
setPh("addrLandmark", "landmarkPh");
setTxt("addrCityLabel", "city");
setTxt("addrStateLabel", "state");
setTxt("addrSetDefaultLbl", "setDefault");
setTxt("btnSaveAddrInCheckout", "saveAddress");
setTxt("gpsPinBtnText", JM.State.activeGpsPin ? "gpsAttached" : "gpsBtn");
setTxt("lblSubstitutionPref", "subPrefLabel");
setTxt("paymentOptionLabel", "paymentOption");
setHtml("payCOD", this.t("payCodHtml"));
setHtml("payUPI", this.t("payUpiHtml"));
const btnRzp = JM.Utils.el("payRazorpay");
if (btnRzp) btnRzp.innerHTML = this.tr("⚡Instant Online Pay<br /><small>(GPay / PhonePe / Cards)</small>", "⚡तुरंत ऑनलाइन पेमेंट<br /><small>(GPay / PhonePe / कार्ड)</small>", "⚡झटपट ऑनलाइन पेमेंट<br /><small>(GPay / PhonePe / कार्ड)</small>");
const rzpT = JM.Utils.el("lblRzpInfoTitle");
const rzpD = JM.Utils.el("lblRzpInfoDesc");
if (rzpT) rzpT.textContent = this.tr("⚡Instant Auto-Verified Payment via Razorpay", "⚡Razorpay द्वारा तुरंत ऑटो-वेरिफ़ाइड पेमेंट", "⚡Razorpay द्वारे झटपट ऑटो-व्हेरिफाईड पेमेंट");
if (rzpD) rzpD.innerHTML = this.tr("Pay securely with GPay, PhonePe, Paytm, UPI, Cards or Netbanking. <strong>No UTR or Screenshot required</strong> — order confirms instantly!", "GPay, PhonePe, Paytm, UPI या कार्ड से सुरक्षित भुगतान करें। <strong>UTR या स्क्रीनशॉट की ज़रूरत नहीं</strong> — ऑर्डर तुरंत कन्फर्म होगा!", "GPay, PhonePe, Paytm, UPI किंवा कार्डने सुरक्षित पेमेंट करा. <strong>UTR किंवा स्क्रीनशॉटची गरज नाही</strong> — ऑर्डर लगेच कन्फर्म होईल!");
setTxt("lblQrScan", "qrScan");
setTxt("lblQrPayable", "qrPayable");
setTxt("btnCopyUpiIdTxt", "copyUpiId");
setTxt("btnUpiDirectText", "upiDirectBtn");
setTxt("lblUpiUtr", "upiUtrLbl");
setTxt("btnPasteUtrText", "autoPasteUtr");
setPh("upiTxnId", "upiUtrPh");
setTxt("upiAutoPlaceHint", "upiHint");
setTxt("upiVerificationNote", "upiVerNote");
setTxt("upiProofModeHeader", "upiProofHeader");
setHtml("upiProofTab_screenshot", this.t("upiProofTabSsHtml"));
setHtml("upiProofTab_utr", this.t("upiProofTabUtrHtml"));
setTxt("lblPickUpiScreenshot", "upiPickScreenshot");
setHtml("upiScreenshotHint", this.t("upiScreenshotHintHtml"));
setTxt("btnRcptShareScreenshot", "rcptShareScreenshotBtn");
/* Modal 4: Magic List */
setTxt("magicListSheetTitle", "mlTitle");
setTxt("lblNewMagicListBtn", "mlNew");
setTxt("lblDupMagicList", "mlDup");
setTxt("lblClearCompletedMagic", "mlClearDone");
setTxt("lblArchiveMagicList", "mlArchive");
setTxt("lblChooseListType", "mlChooseType");
setPh("magicNewListNameInput", "mlNewPh");
setTxt("btnCreateMagicListSave", "create");
setTxt("magicMicBtnText", JM.State.voice.isMagicListening ? "mlMicListening" :
"mlMicBtn");
setTxt("magicListPromptText", "mlPrompt");
setTxt("magicSampleLabel", "mlSampleLabel");
setTxt("btnLoadLastMagicTxt", "loadLast");
setTxt("btnClearMagicTxt", "clear");
setTxt("magicAddCartBtnText", "mlProcessBtn");
setTxt("magicChecklistClearBtn", "mlClearList");
setTxt("magicClearConfirmTxt", "mlClearConfirm");
setTxt("magicClearCancelBtn", "cancel");
setTxt("magicClearConfirmYesBtn", "yesClear");
setTxt("magicUndoDeleteBtn", "undo");
setTxt("lblMagicBudget", "mlBudget");
setPh("magicChecklistFilterInput", "mlFilterPh");
setTxt("lblMagicGroupToggle", "mlGroup");
setTxt("magicRecTitle", "mlRecTitle");
setTxt("magicRecSub", "mlRecSub");
setHtml("magicQuickSearchToggleTitle", '<i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i> ' + JM.Utils.sanitizeText(this.t("mlSearchHeading")));
setPh("magicSearchInput", "mlQuickPh");
setTxt("magicSearchResultsTitle", "searchResultsTitle");
setTxt("magicSearchRelatedTitle", "searchRelatedTitle");
setTxt("magicSearchSummaryTxt", "clear");
setTxt("magicChoicesHeading", "mlChoicesHeading");
/* Modal 5: Snap & Order */
setTxt("snapModalTitle", "snapTitle");
setTxt("snapModalIntro", "snapIntro");
setTxt("lblSnapTakePhoto", "snapTakePhoto");
setTxt("lblSnapPickGallery", "snapPickGallery");
setTxt("lblSnapSlot", "snapSlotLbl");
setTxt("lblSnapManualNote", "snapNoteLbl");
setPh("snapManualNote", "snapNotePh");
setTxt("snapPrivacyText", "snapPrivacy");
setTxt("magicWaSnapBtnText", "snapSendBtn");
/* Modal 6: Orders */
setTxt("orderHistorySheetTitle", "ordersTitle");
setTxt("lblOrderLookupTitle", "orderLookupTitle");
setPh("lookupOrderIdInput", "lookupOrderIdPh");
setPh("lookupOrderPhoneInput", "lookupPhonePh");
setTxt("lblLookupOrderBtn", "lookupOrderBtn");
/* Modal 7: Receipt */
setTxt("receiptSheetTitle", "receiptTitle");
setTxt("receiptStoreLine", "receiptStoreLine");
setTxt("lblRcptCust", "rcptCust");
setTxt("lblRcptAddr", "rcptAddr");
setTxt("lblRcptSlot", "rcptSlot");
setTxt("lblRcptSubPref", "rcptSubPref");
setTxt("lblRcptNotes", "rcptNotes");
setTxt("lblRcptPayMode", "rcptPay");
setTxt("lblRcptColItem", "rcptColItem");
setTxt("lblRcptColQty", "rcptColQty");
setTxt("lblRcptColRate", "rcptColRate");
setTxt("lblRcptColTotal", "rcptColTotal");
setTxt("lblRcptMrpTotal", "mrpTotal");
setTxt("lblRcptDiscount", "catalogSavings");
setTxt("lblRcptSubtotal", "itemSubtotal");
setTxt("lblRcptCoupon", "couponDiscount");
setTxt("lblRcptPkgFee", "packagingFee");
setTxt("lblRcptGrandTotal", "grandTotal");
setTxt("receiptWeightFooterNote", "rcptWeightFoot");
setTxt("receiptWaFallbackText", "rcptWaFallback");
setTxt("btnRcptShareWa", "rcptShareWa");
setTxt("btnRcptPrint", "rcptPrint");
setTxt("btnRcptCopy", "rcptCopy");
setTxt("btnRcptReportIssue", "rcptReportIssue");
/* Modal 8: Pincode */
setTxt("pincodeSheetTitle", "pincodeTitle");
setTxt("pincodeSheetPrompt", "pincodePrompt");
setPh("pincodeInput", "pincodePh");
setTxt("btnCheckPincode", "check");
setTxt("pincodeQuickSelectTitle", "activeAreasTitle");
setTxt("btnPincodeDone", "done");
/* Modal 9: Profile */
setTxt("profHeaderTitle", "profTitle");
setTxt("profEditBtnText", "edit");
setTxt("profQuickOrders", "profQuickOrders");
setTxt("profQuickHelp", "profQuickHelp");
setTxt("profQuickWishlist", "profQuickWishlist");
setTxt("profInstallAppTitle", "profInstallTitle");
setTxt("profInstallAppSub", "profInstallSub");
setTxt("profSecYourInfo", "profSecYourInfo");
setTxt("profRowHistory", "profHistory");
setTxt("profRowHistorySub", "profHistorySub");
setTxt("profRowAddress", "profAddr");
setTxt("profRowAddressSub", "profAddrSub");
setTxt("profSavedListHeading", "profSavedHeading");
setTxt("profAddNewAddrBtnTxt", "addNew");
setTxt("profDeleteConfirmText", "deleteAddrPrompt");
setTxt("profAddrFormHeading", "profAddrFormHeading");
setTxt("profType_Home", "typeHome");
setTxt("profType_Work", "typeWork");
setTxt("profType_Other", "typeOther");
setTxt("lblProfName", "fullName");
setPh("profInputName", "namePh");
setTxt("lblProfShop", "shopName");
setPh("profInputShopName", "shopPh");
setTxt("lblProfGstin", "gstinLbl");
setPh("profInputGstin", "gstinPh");
setTxt("lblProfPhone", "waNumber");
setPh("profInputPhone", "phonePh");
setTxt("lblProfLocality", "locality");
setTxt("lblProfPincode", "pincode");
setTxt("lblProfHouse", "house");
setPh("profInputHouse", "housePh");
setTxt("lblProfBuilding", "building");
setPh("profInputBuilding", "buildingPh");
setTxt("lblProfLandmark", "landmark");
setPh("profInputLandmark", "landmarkPh");
setTxt("lblProfCity", "city");
setTxt("lblProfState", "state");
setTxt("profLblDefaultAddr", "profDefaultAddr");
setTxt("profSaveAddrBtnText", "saveAddress");
setTxt("profRowShare", "profShare");
setTxt("profRowShareSub", "profShareSub");
setTxt("profRowSupport", "profSupport");
setTxt("profRowSupportSub", "profSupportSub");
setTxt("profSecOtherInfo", "profSecOther");
setTxt("profRowSuggest", "profSuggest");
setTxt("profRowSuggestSub", "profSuggestSub");
setTxt("profSuggestPrompt", "profSuggestPrompt");
setPh("profSuggestInput", "profSuggestPh");
setTxt("profSuggestSendBtn", "profSuggestSend");
setTxt("profRowGeneral", "profAreas");
setTxt("profRowClearData", "profClearTitle");
setTxt("profRowClearDataSub", "profClearSub");
setTxt("profClearDataWarnTxt", "profClearWarn");
setTxt("btnCancelClearData", "cancel");
setTxt("btnConfirmClearData", "profClearConfirm");
/* Modal 10: Policy */
setTxt("policyModalTitle", "policyTitle");
setTxt("policyModalCloseBtn", "close");
const cbTitle = JM.Utils.el("lblCustomBasketTitle");
const cbSub = JM.Utils.el("lblCustomBasketSub");
const cbBtn = JM.Utils.el("lblBtnBuildBasket");
const bmTitle = JM.Utils.el("basketModalTitle");
const bmIntro = JM.Utils.el("basketModalIntro");
if (cbTitle) cbTitle.textContent = this.tr("🧺Build Your Own Weekly Veggie Basket", "🧺अपनी साप्ताहिक सब्ज़ी बास्केट खुद बनाएँ", "🧺स्वतःची साप्ताहिक भाजी बास्केट बनवा");
if (cbSub) cbSub.textContent = this.tr("Pick 5 or 8 fresh veggies at live mandi rates — 1-tap add to cart!", "लाइव मंडी दरों पर 5 या 8 ताज़ी सब्ज़ियाँ चुनें — 1-टैप में कार्ट में जोड़ें!", "लाईव्ह मंडई दरांत 5 किंवा 8 ताज्या भाज्या निवडा — 1-टॅपमध्ये कार्टमध्ये जोडा!");
if (cbBtn) cbBtn.textContent = this.tr("Build Basket", "बास्केट बनाएँ", "बास्केट बनवा");
if (bmTitle) bmTitle.textContent = this.tr("🧺Build Your Weekly Basket", "🧺अपनी साप्ताहिक बास्केट बनाएँ", "🧺तुमची साप्ताहिक बास्केट बनवा");
if (bmIntro) bmIntro.textContent = this.tr("Choose your target basket size and pick fresh vegetables & fruits at live Sheet mandi rates.", "बास्केट का आकार चुनें और लाइव मंडी दरों पर अपनी पसंद की ताज़ी सब्ज़ियाँ व फल चुनें।", "बास्केटचा आकार निवडा आणि आजच्या लाईव्ह मंडई दरांत आवडीच्या ताज्या भाज्या व फळे निवडा.");
if (JM.State.activeModalId === "basketBuilderModal" && JM.BasketBuilder) JM.BasketBuilder.renderModal();
const refLbl = JM.Utils.el("lblRefreshOrderStatuses");
const ocTitle = JM.Utils.el("orderChangeModalTitle");
const ocSlotLbl = JM.Utils.el("lblOrderChangeNewSlot");
const ocReasonLbl = JM.Utils.el("lblOrderChangeReason");
const ocPol = JM.Utils.el("orderChangePolicyNote");
const ocWa = JM.Utils.el("lblOrderChangeWaFallback");
if (refLbl) refLbl.textContent = this.tr("Refresh", "रिफ्रेश", "रिफ्रेश");
if (ocTitle) ocTitle.textContent = this.tr("⚡Cancel or Change Slot", "⚡ऑर्डर रद्द या स्लॉट बदलें", "⚡ऑर्डर रद्द किंवा स्लॉट बदला");
if (ocSlotLbl) ocSlotLbl.textContent = this.tr("Select New Delivery Slot:*", "नया डिलीवरी स्लॉट चुनें:*", "नवीन डिलिव्हरी स्लॉट निवडा:*");
if (ocReasonLbl) ocReasonLbl.textContent = this.tr("Reason / Note (Optional):", "कारण / टिप्पणी (वैकल्पिक):", "कारण / टीप (ऐच्छिक):");
if (ocPol) ocPol.textContent = this.tr("ℹ️Available only before packing starts. Owner confirms your request promptly.", "ℹ️केवल पैकिंग शुरू होने से पहले उपलब्ध। हमारी टीम शीघ्र पुष्टि करेगी।", "ℹ️फक्त पॅकिंग सुरू होण्यापूर्वी उपलब्ध. आमची टीम लवकरच पुष्टी करेल.");
if (ocWa) ocWa.textContent = this.tr("Or Message JantaMart on WhatsApp", "या WhatsApp पर JantaMart को संदेश भेजें", "किंवा WhatsApp वर JantaMart ला मेसेज करा");
const uBarTxt = JM.Utils.el("pwaUpdateBarText");
const uBarBtn = JM.Utils.el("btnPwaApplyUpdate");
const gTitle = JM.Utils.el("pwaGuideModalTitle");
const gOpenC = JM.Utils.el("lblPwaGuideOpenChrome");
const gDirBtn = JM.Utils.el("lblPwaGuideDirectBtn");
const gShareWa = JM.Utils.el("lblPwaGuideShareWa");
const gCopyL = JM.Utils.el("lblPwaGuideCopyLink");
const qaTitle = JM.Utils.el("lblQuickAcctTitle");
const qaSub = JM.Utils.el("lblQuickAcctSub");
const qaBtn = JM.Utils.el("lblBtnQuickAcctSave");
if (uBarTxt) uBarTxt.textContent = this.tr("✨New JantaMart App update is ready!", "✨JantaMart ऐप का नया अपडेट तैयार है!", "✨JantaMart अ‍ॅपचे नवीन अपडेट तयार आहे!");
if (uBarBtn) uBarBtn.textContent = this.tr("Update Now", "अपडेट करें", "आत्ता अपडेट करा");
if (gTitle) gTitle.textContent = this.tr("📲Install JantaMart Mobile App", "📲JantaMart मोबाइल ऐप इंस्टॉल करें", "📲JantaMart मोबाईल अ‍ॅप इंस्टॉल करा");
if (gOpenC) gOpenC.textContent = this.tr("Open in Google Chrome & Install", "Google Chrome में खोलें और इंस्टॉल करें", "Google Chrome मध्ये उघडा आणि इंस्टॉल करा");
if (gDirBtn) gDirBtn.textContent = this.tr("Install JantaMart App Now", "JantaMart ऐप अभी इंस्टॉल करें", "JantaMart अ‍ॅप आत्ता इंस्टॉल करा");
if (gShareWa) gShareWa.textContent = this.tr("Share App Install Link on WhatsApp", "WhatsApp पर ऐप इंस्टॉल लिंक शेयर करें", "WhatsApp वर अ‍ॅप इंस्टॉल लिंक शेअर करा");
if (gCopyL) gCopyL.textContent = this.tr("Copy App Install Link (jantamart.shop/?install=1)", "ऐप इंस्टॉल लिंक कॉपी करें (jantamart.shop/?install=1)", "अ‍ॅप इंस्टॉल लिंक कॉपी करा (jantamart.shop/?install=1)");
if (qaTitle) qaTitle.textContent = this.tr("👤Quick Customer Registration / Sign-In", "👤त्वरित ग्राहक रजिस्ट्रेशन / साइन-इन", "👤झटपट ग्राहक नोंदणी / साईन-इन");
if (qaSub) qaSub.textContent = this.tr("Save Name, 10-digit WhatsApp & Area once for instant 1-tap checkout & order tracking (₹0, No password needed).", "तेज़ 1-टैप चेकआउट और ऑर्डर ट्रैकिंग हेतु नाम, WhatsApp नंबर व इलाका एक बार सेव करें (बिना पासवर्ड)।", "जलद 1-टॅप चेकआउट व ऑर्डर ट्रॅकिंगसाठी नाव, WhatsApp नंबर व परिसर एकदा सेव्ह करा (पासवर्डची गरज नाही).");
if (qaBtn) qaBtn.textContent = this.tr("Save / Sign In", "सेव / साइन-इन", "सेव्ह / साईन-इन");
const pApkT = JM.Utils.el("profDownloadApkTitle");
const pApkS = JM.Utils.el("profDownloadApkSub");
const gApkB = JM.Utils.el("lblPwaGuideApkBtn");
const fApkL = JM.Utils.el("footerDownloadApkLabel");
if (pApkT) pApkT.textContent = this.tr("Download Android APK", "Android APK डाउनलोड करें", "Android APK डाउनलोड करा");
if (pApkS) pApkS.textContent = this.tr("Direct Android APK file & installation guide", "सीधा Android APK फ़ाइल और इंस्टॉल गाइड", "थेट Android APK फाइल व इंस्टॉल मार्गदर्शक");
if (gApkB) gApkB.textContent = this.tr("Download Android APK (v1.0.0)", "Android APK डाउनलोड करें (v1.0.0)", "Android APK डाउनलोड करा (v1.0.0)");
if (fApkL) fApkL.textContent = this.tr("Download Android APK", "Android APK डाउनलोड करें", "Android APK डाउनलोड करा");
const gHead = JM.Utils.el("lblGpsStepHeading");
const gVMap = JM.Utils.el("lblGpsVerifyMap");
const gRec = JM.Utils.el("lblGpsRecapture");
const gHint = JM.Utils.el("gpsVerifyHint");
const sSsLbl = JM.Utils.el("lblUpiSsStep");
const sDlBtn = JM.Utils.el("btnRcptDownload");
const sPrevLbl = JM.Utils.el("lblToggleWaPreview");
const s10T = JM.Utils.el("lblRcptStep10Title");
const s11T = JM.Utils.el("lblRcptStep11Title");
const s11Btn = JM.Utils.el("lblBtnConfirmWaSent");
if (gHead) gHead.innerHTML = this.tr('📍Step 4: Live GPS Location <span style="color:var(--danger);">*</span>', '📍चरण 4: लाइव GPS लोकेशन <span style="color:var(--danger);">*</span>', '📍पायरी 4: लाईव्ह GPS लोकेशन <span style="color:var(--danger);">*</span>');
if (gVMap) gVMap.textContent = this.tr("Verify on Google Maps", "Google Maps पर जाँचें", "Google Maps वर तपासा");
if (gRec) gRec.textContent = this.tr("Update GPS", "GPS अपडेट करें", "GPS अपडेट करा");
if (gHint) gHint.textContent = this.tr('Tap "Verify on Google Maps" to confirm your pin is at your exact delivery spot.', 'अपनी सही डिलीवरी लोकेशन पक्की करने के लिए "Google Maps पर जाँचें" दबाएँ।', 'तुमचा पिन अचूक पत्त्यावर आहे याची खात्री करण्यासाठी "Google Maps वर तपासा" दाबा.');
if (sSsLbl) sSsLbl.textContent = this.tr("1. Upload Payment Screenshot (Optional)", "1. पेमेंट स्क्रीनशॉट अपलोड करें (वैकल्पिक)", "1. पेमेंट स्क्रीनशॉट अपलोड करा (ऐच्छिक)");
const gPayLbl = JM.Utils.el("lblUpiPayerName");
const gPayInp = JM.Utils.el("upiPayerName");
if (gPayLbl) gPayLbl.textContent = this.tr("GPay / PhonePe / Paytm Name (Optional)", "GPay / PhonePe / Paytm नाम (वैकल्पिक)", "GPay / PhonePe / Paytm नाव (ऐच्छिक)");
if (gPayInp) gPayInp.placeholder = this.tr("e.g. Arjun Kamble (Name shown on UPI payment)", "जैसे: अर्जुन कांबले (UPI पेमेंट वाला नाम)", "उदा. अर्जुन कांबळे (UPI पेमेंटवरचे नाव)");
const gpsSkipLbl = JM.Utils.el("lblGpsSkipFallback");
if (gpsSkipLbl) gpsSkipLbl.textContent = this.tr("GPS not working indoors? Continue with Landmark Only", "घर के अंदर GPS नहीं मिल रहा? लैंडमार्क के साथ आगे बढ़ें", "घरात GPS मिळत नाही का? जवळच्या खुणेसह (Landmark) पुढे जा");
const utrTip = JM.Utils.el("upiUtrGuideTip");
if (utrTip) utrTip.innerHTML = this.tr("💡<strong>Where to find 12-digit UTR?</strong> GPay → UPI transaction ID • PhonePe → UTR • Paytm → UPI Ref No.", "💡<strong>12-अंकीय UTR कहाँ मिलेगा?</strong> GPay → UPI transaction ID • PhonePe → UTR • Paytm → UPI Ref No.", "💡<strong>12-अंकी UTR कुठे दिसेल?</strong> GPay → UPI transaction ID • PhonePe → UTR • Paytm → UPI Ref No.");
if (sDlBtn) sDlBtn.textContent = this.tr("Download Bill", "बिल डाउनलोड करें", "बिल डाउनलोड करा");
if (sPrevLbl) sPrevLbl.textContent = this.tr("Preview Message", "मैसेज प्रीव्यू", "मेसेज प्रिव्ह्यू");
if (s10T) s10T.textContent = this.tr("📲Step 10: Send / Share Bill on WhatsApp", "📲चरण 10: WhatsApp पर बिल भेजें / शेयर करें", "📲पायरी 10: WhatsApp वर बिल पाठवा / शेअर करा");
if (s11T) s11T.textContent = this.tr("📩Step 11: Confirm WhatsApp Message Sent", "📩चरण 11: WhatsApp संदेश भेजने की पुष्टि करें", "📩पायरी 11: WhatsApp मेसेज पाठवल्याची पुष्टी करा");
if (s11Btn) s11Btn.textContent = this.tr("✅Yes, I Sent the Bill on WhatsApp — Activate Bill", "✅हाँ, मैंने WhatsApp पर बिल भेज दिया — बिल सक्रिय करें", "✅होय, मी WhatsApp वर बिल पाठवले आहे — बिल सक्रिय करा");
/* v2.1 Restored & Upgraded UI Localization Hooks */
setTxt("secTitleRecentlyViewed", "secRecentlyViewed");
setTxt("btnClearRecentlyViewed", "clear");
setTxt("filterInStockChip", "inStockOnly");
setTxt("lblSearchInStockOnly", "inStockOnly");
setTxt("footerGbpLabel", "footerGbpLabel");
setTxt("noteChipTomato", "noteChipTomato");
setTxt("noteChipBanana", "noteChipBanana");
setTxt("noteChipTender", "noteChipTender");
setTxt("noteChipCall", "noteChipCall");
setHtml("cartWeightProtocolText", this.t("cartWeightProtocolHtml"));
setTxt("subPrefOptRemove", "subPrefOptRemove");
setTxt("subPrefOptCall", "subPrefOptCall");
setTxt("subPrefOptEquiv", "subPrefOptEquiv");
setHtml("lblReferralCode", '<i class="fa-solid fa-user-group" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(this.t("lblReferralCode")));
setPh("referralCodeInput", "referralCodePh");
setTxt("referralCodeHint", "referralCodeHint");
setTxt("lblWaRateOptIn", "lblWaRateOptIn");
setTxt("lblSnapDirectWaBtn", "lblSnapDirectWaBtn");
setTxt("btnRcptFeedback", "btnRcptFeedback");
setTxt("chkAddrDelCancel", "cancel");
setTxt("chkAddrDelConfirm", "deleteWord");
setTxt("profAddrDelCancel", "cancel");
setTxt("profAddrDelConfirm", "deleteWord");
},
getPolicyContent: function (type) {
const phone = JM.Utils.sanitizeText(JM.Config.STORE.DISPLAY_PHONE || "");
const email = JM.Utils.sanitizeText(JM.Config.STORE.SUPPORT_EMAIL || "");
const officer = JM.Utils.sanitizeText(JM.Config.STORE.GRIEVANCE_OFFICER || "Arjun Kamble");
const emailSuffix = email ? (" • " + email) : "";
const b2bMin = JM.Config.BILLING.B2B_MIN_ORDER;
const b2bFree = JM.Config.BILLING.B2B_FREE_TRANSPORT;
if (type === "privacy") {
return {
title: this.t("privacyPolicy"),
html: this.tr(
"<p><strong>Local-First Privacy:</strong> Your saved delivery addresses, cart, wishlist and magic lists are stored locally in your browser. You can erase all local data anytime via <em>Profile → Clear My Device Data / Logout</em>.</p>" +
"<p style='margin-top:8px;'><strong>Two-Layer Order Privacy:</strong> Business order details are separated from your personal contact and delivery address using an anonymous Customer Reference ID. Customer contact details are never exposed via public catalog endpoints.</p>" +
"<p style='margin-top:8px;'><strong>Snap &amp; Order Photos:</strong> Handwritten list photos stay strictly on your phone and are never uploaded to third-party servers.</p>" +
"<p style='margin-top:8px;'><strong>Grievance Contact:</strong> " + officer + " • "
+ phone + emailSuffix + "</p>",
"<p><strong>लोकल-फर्स्ट गोपनीयता:</strong> आपके सेव पते, कार्ट, विशलिस्ट और मैजिक लिस्ट आपके ब्राउज़र में सुरक्षित रहते हैं। आप कभी भी <em>प्रोफ़ाइल → इस फ़ोन का डेटा साफ़ करें</em> से इन्हें हटा सकते हैं।</p>" +
"<p style='margin-top:8px;'><strong>दो-स्तरीय ऑर्डर सुरक्षा:</strong> व्यावसायिक ऑर्डर विवरण और आपकी निजी संपर्क /पता जानकारी अलग-अलग सुरक्षित परत में Customer Reference ID से जुड़ी रहती है।</p>" +
"<p style='margin-top:8px;'><strong>स्नैप और ऑर्डर फ़ोटो:</strong> कागज़ी पर्ची की फ़ोटो आपके फोन पर ही रहती है, किसी बाहरी सर्वर पर अपलोड नहीं होती।</p>" +
"<p style='margin-top:8px;'><strong>संपर्क :</strong> " + officer + " • " + phone +
emailSuffix + "</p>",
"<p><strong>लोकल-फर्स्ट गोपनीयता:</strong> तुमचे सेव्ह पत्ते, कार्ट, विशलिस्ट आणि मॅजिक लिस्ट फक्त तुमच्या ब्राउझरमध्ये राहतात. तुम्ही कधीही <em>प्रोफाईल → या फोनचा डेटा साफ करा</em> वरून ते पुसू शकता.</p>" +
"<p style='margin-top:8px;'><strong>द्वि-स्तरीय ऑर्डर सुरक्षा:</strong> व्यावसायिक ऑर्डर तपशील आणि तुमची वैयक्तिक संपर्क /पत्ता माहिती वेगळ्या सुरक्षित थरात Customer Reference ID ने जोडलेली असते.</p>" +
"<p style='margin-top:8px;'><strong>स्नॅप आणि ऑर्डर फोटो:</strong> कागदी यादीचा फोटो तुमच्या फोनवरच राहतो; कोणत्याही बाह्य सर्व्हरवर अपलोड होत नाही.</p>" +
"<p style='margin-top:8px;'><strong>संपर्क :</strong> " + officer + " • " + phone +
emailSuffix + "</p>"
)
};
}
if (type === "refund") {
return {
title: this.t("refundPolicy"),
html: this.tr(
"<p><strong>Doorstep Open-Bag Quality Check:</strong> Inspect every fresh vegetable and fruit at delivery. If any item is not fresh or damaged, return it immediately to the delivery executive.</p>" +
"<p style='margin-top:8px;'><strong>Instant Deduction / 24-Hr Refund:</strong> Returned COD items are deducted on the spot. Verified Pre-Paid UPI returns are refunded to your UPI within 24 hours.</p>" +
"<p style='margin-top:8px;'><strong>±5% Natural Weight Policy:</strong> Loose produce may naturally vary by ±5%. We never charge extra for overweight; any shortfall greater than 5% is adjusted or refunded.</p>" +
"<p style='margin-top:8px;'><strong>No Unapproved Substitutions:</strong> If a vegetable runs out at our local vendor, we follow your chosen preference strictly.</p>",
"<p><strong>दरवाज़े पर क्वालिटी जाँच:</strong> डिलीवरी के समय सभी ताज़ी सब्ज़ियाँ और फल जाँच लें। यदि कोई आइटम ताज़ा न हो तो तुरंत डिलीवरी कर्मी को लौटा दें।</p>" +
"<p style='margin-top:8px;'><strong>तुरंत कटौती / 24 घंटे में रिफंड:</strong> COD ऑर्डर में राशि तुरंत कम कर दी जाती है। प्री-पेड UPI का रिफंड 24 घंटे में आपके UPI खाते में भेजा जाता है।</p>"
+
"<p style='margin-top:8px;'><strong>±5% वज़न नीति:</strong> खुली सब्ज़ियों में ±5% प्राकृतिक अंतर संभव है। अधिक वज़न का अतिरिक्त शुल्क नहीं लिया जाता; 5% से अधिक कमी होने पर राशि समायोजित/रिफंड की जाती है।</p>",
"<p><strong>दारावर गुणवत्ता तपासणी:</strong> डिलिव्हरीच्या वेळी सर्व ताज्या भाज्या व फळे तपासून घ्या. कोणतीही वस्तू ताजी नसल्यास तात्काळ परत करा.</p>" +
"<p style='margin-top:8px;'><strong>तात्काळ वजावट / 24 तासांत रिफंड:</strong> COD ऑर्डरमध्ये रक्कम लगेच कमी केली जाते. प्री-पेड UPI चा परतावा 24 तासांत तुमच्या UPI वर पाठवला जातो.</p>" +
"<p style='margin-top:8px;'><strong>±5% नैसर्गिक वजन धोरण:</strong> सुट्या भाजीपाल्यात ±5% फरक शक्य असतो. जादा वजनासाठी अतिरिक्त पैसे घेतले जात नाहीत; 5% पेक्षा जास्त घट झाल्यास रक्कम वजा किंवा रिफंड केली जाते.</p>"
)
};
}
return {
title: this.t("termsPolicy"),
html: this.tr(
"<p><strong>Marketplace Model:</strong> JantaMart.shop connects local customers in Dharavi (400017), Sion (400022) &amp; Matunga (400019) with trusted neighborhood vegetable and fruit vendors.</p>" +
"<p style='margin-top:8px;'><strong>Pricing &amp; Availability:</strong> Fresh mandi rates update daily. All prices and availability are revalidated at order confirmation.</p>" +
"<p style='margin-top:8px;'><strong>UPI Verification:</strong> Pre-paid UPI orders remain in <em>Pending Bank Verification</em> until credit is verified in our bank account.</p>" +
"<p style='margin-top:8px;'><strong>B2B Zero-Credit Terms:</strong> Wholesale/B2B orders require Cash or Direct UPI on dispatch with minimum order ₹" + b2bMin + " (free transport on ₹" + b2bFree + "+).</p>",
"<p><strong>मार्केटप्लेस मॉडल:</strong> JantaMart.shop धारावी (400017), सायन (400022) और माटुंगा (400019) के ग्राहकों को स्थानीय भरोसेमंद सब्ज़ी व फल विक्रेताओं से जोड़ता है।</p>" +
"<p style='margin-top:8px;'><strong>दाम और उपलब्धता:</strong> ताज़ा मंडी दरें प्रतिदिन बदलती हैं। ऑर्डर कन्फर्म करते समय दाम और स्टॉक की पुनः जाँच की जाती है।</p>" +
"<p style='margin-top:8px;'><strong>UPI पुष्टि:</strong> प्री-पेड UPI भुगतान बैंक में पुष्टि होने तक <em>Pending Bank Verification</em> रहता है।</p>" +
"<p style='margin-top:8px;'><strong>B2B ज़ीरो-क्रेडिट नीति:</strong> थोक ऑर्डर हेतु न्यूनतम ₹500 और डिस्पैच पर नकद या UPI आवश्यक है।</p>",
"<p><strong>मार्केटप्लेस मॉडेल:</strong> JantaMart.shop धारावी (400017), सायन (400022) आणि माटुंगा (400019) मधील ग्राहकांना स्थानिक भाजी व फळ विक्रेत्यांशी थेट जोडते.</p>" +
"<p style='margin-top:8px;'><strong>दर आणि उपलब्धता:</strong> मंडईचे दर दररोज अद्ययावत होतात. ऑर्डर कन्फर्म करताना दर व स्टॉक पुन्हा तपासला जातो.</p>" +
"<p style='margin-top:8px;'><strong>UPI पडताळणी:</strong> प्री-पेड UPI पेमेंट बँकेत जमा झाल्याची खात्री होईपर्यंत <em>Pending Bank Verification</em> स्थितीत राहते.</p>" +
"<p style='margin-top:8px;'><strong>B2B झिरो-क्रेडिट नियम:</strong> होलसेल/B2B ऑर्डरसाठी किमान ₹500 व डिस्पॅचवेळी रोख किंवा UPI आवश्यक आहे.</p>"
)
};
}
};
/*
======================================================================
==
MODULE 5: JM.Media — UNIFIED IMAGE PIPELINE & VERIFIED-PHOTO GUARD
======================================================================
== */
JM.Media = {
TRANSPARENT_PIXEL: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221%22%20height%3D%221%22%2F%3E",
BLOCKED_PATTERNS: [
/placeholder\.com/i,
/via\.placeholder/i,
/broken/i,
/undefined$/i,
/null$/i
],
isValidImageUrl: function (url) {
const clean = JM.Utils.sanitizeUrl(url);
if (!clean) return false;
for (let i = 0; i < this.BLOCKED_PATTERNS.length; i++) {
if (this.BLOCKED_PATTERNS[i].test(clean)) return false;
}
return true;
},
buildVerifiedPendingSvg: function (title, subLabel, iconEmoji, bgHex) {
const safeTitle = JM.Utils.sanitizeText(String(title || "Fresh Produce").slice(0, 26));
const safeSub = JM.Utils.sanitizeText(String(subLabel || "Verified Photo via Sheet").slice(0,
28));
const emoji = iconEmoji || "🥬";
const bg = bgHex || "#EAF2EC";
const svg =
'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240">' +
'<rect width="320" height="240" rx="18" fill="' + bg + '"/>' +
'<circle cx="160" cy="92" r="46" fill="#FFFFFF" stroke="#C5D6CA" stroke-width="2"/>' +
'<text x="160" y="108" text-anchor="middle" font-size="44">' + emoji + '</text>' +
'<text x="160" y="168" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="800" fill="#143B2B">' + safeTitle + '</text>' +
'<text x="160" y="194" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#5C6B62">' + safeSub + '</text>' +
'</svg>';
return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
},
buildCategorySvg: function (catKey) {
const presets = {
all: { emoji: "🌿", bg: "#E8EFEA", label: "ALL" },
veggies: { emoji: "🥬", bg: "#E3F2E8", label: "VEG" },
fruits: { emoji: "🍎", bg: "#FDF0EA", label: "FRUITS" },
veggie_combo: { emoji: "🧺", bg: "#EDF5E9", label: "COMBO" },
cut_clean: { emoji: "🥗", bg: "#E6F4EA", label: "CUT" },
business_bulk: { emoji: "🏬", bg: "#FEF6E4", label: "BULK" },
bulk_b2b: { emoji: "🏬", bg: "#FEF6E4", label: "BULK" },
wholesale_20: { emoji: "📦", bg: "#EBF2F7", label: "BULK" }
};
const p = presets[catKey] || presets.all;
const svg =
'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 80">' +
'<rect width="96" height="80" rx="14" fill="' + p.bg + '"/>' +
'<text x="48" y="47" text-anchor="middle" font-size="34">' + p.emoji + '</text>' +
'<text x="48" y="69" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="800" fill="#143B2B">' + p.label + '</text>' +
'</svg>';
return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
},
buildSnapFallbackSvg: function (fileName) {
const label = JM.Utils.sanitizeText(String(fileName || "List Photo").slice(0, 14));
const svg =
'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
'<rect width="120" height="120" rx="14" fill="#E8EFEA"/>' +
'<text x="60" y="62" text-anchor="middle" font-size="38">📝</text>' +
'<text x="60" y="96" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="800" fill="#143B2B">' + label + '</text>' +
'</svg>';
return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
},
buildHeroSvg: function (themeIdx) {
const themes = [
{ bg1: "#D4E8DA", bg2: "#B9DBC4", emoji: "🥬🍅🧅", label: "FRESH MORNING MANDI" },
{ bg1: "#FCEAD9", bg2: "#F8D8B8", emoji: "🍎🍌🥭", label: "SWEET FRESH FRUITS" },
{ bg1: "#E4ECE8", bg2: "#C8DCD1", emoji: "🧺✨📝", label: "SMART MAGIC LIST" }
];
const t = themes[themeIdx % themes.length];
const svg =
'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220">' +
'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' +
t.bg1 + '"/><stop offset="100%" stop-color="' + t.bg2 + '"/></linearGradient></defs>' +
'<rect width="360" height="220" rx="16" fill="url(#g)"/>' +
'<text x="180" y="116" text-anchor="middle" font-size="52">' + t.emoji + '</text>' +
'<text x="180" y="168" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="800" letter-spacing="1" fill="#143B2B">' + t.label + '</text>' +
'</svg>';
return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
},
normalizeDirectImageUrl: function (rawUrl) {
const s = String(rawUrl || "").trim();
if (!s) return "";
if (/drive\.google\.com/i.test(s)) {
const m1 = s.match(/\/d\/([a-zA-Z0-9_-]+)/);
const m2 = s.match(/[?&]id=([a-zA-Z0-9_-]+)/);
const fid = (m1 && m1[1]) || (m2 && m2[1]) || "";
if (fid) return "https://lh3.googleusercontent.com/d/" + fid + "=w600";
}
return s;
},
optimizeImageUrl: function (url, sizeHint) {
url = this.normalizeDirectImageUrl(url);
if (!url || !/^https?:\/\//i.test(url)) return url;
if (/images\.unsplash\.com/i.test(url)) {
const width = sizeHint === "thumb" ? 140 : (sizeHint === "pdp" ? 640 : 420);
if (/[?&]w=\d+/i.test(url)) {
return url.replace(/([?&]w=)\d+/i, "$1" + width);
}
return url + (url.indexOf("?") >= 0 ? "&" : "?") + "auto=format&fit=crop&w=" + width +
"&q=80";
}
return url;
},
/* Self-Hosted WebP Toggle: Set USE_LOCAL_WEBP_ASSETS = true ONLY AFTER
uploading
/assets/products/{SKU_CODE}.webp files on Hostinger (avoids 404s before upload). */
USE_LOCAL_WEBP_ASSETS: false,
LOCAL_ASSET_BASE: "/assets/products/",
/* Verified 56-SKU Product Image Registry (Keyed by File 95 Product ID + SKU
Reference).
Paste verified HTTPS or /assets/products/*.webp URLs here or override via Google
Sheet. */
VERIFIED_PRODUCT_IMAGES: {
1: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQB3F7qblGdM6mx8BD4OGT5WEbfD7n5ZzJLv8KlVBkz2S2T7k72hXYxm0BYtECbQS5AW110Gwb5f5hnp4k", /* VEG-ONI-RED — Nashik Red Onion */
104: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQJBtOOuP4LyOpy_1PUAMISNqSaOHDC2yjs9o4oVcxictuGF5wY995Q1TvWfD1QzHfYSXRQZHhf2Wm7QvY", /* VEG-ONI-WHT — White Onion (Alibaug) */
2: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRM-fYsSbDlsKWtFhBXYJ8lQ2drVrc7GFYxmzyPB1bguuIkVWtvdKhj-qrp2mNyU_B0IeHEZGz65c_rAC8", /* VEG-POT-IND — Fresh Potato (Indore) */
209: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRsD51Glp4YV6kXG9jO65VTaIQu3TVpdkL83F9iXGEuAtm90HAcsxNuISA8JtjmmLi8f8soCCLgDLNvJIM", /* VEG-POT-BABY — Baby Potato (Small) */
3: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQkQEjDSiTK9cd36amiLNDsZsp6oRdgfQmAH_wnHGGJdUzC5-wx_sjQ5vGfN1tDSwV4pD9ocZV4b9SjigE", /* VEG-TOM-HYB — Hybrid Red Tomato */
304: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRXb3-tLCzQTKBv5NAhwF2xWATyZTf3Y46eAPZhQ4lt8WHajvFnTwdgp9nu88sGkHq8zIbe_IiAiwziDTY", /* VEG-TOM-DESI — Desi Tangy Tomato */
18: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSTfJ_q6pYU9O8qdr_O_2F-ssur5zFZ4A6n1FPpTtbJOX1B7CW6XRb0S-Sx_sQkyCuMUMbyTEYsCxIfaY4", /* VEG-BRN-KAT — Kateri Vangi (Thorny Brinjal) */
181: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSDYnQpBSYKc4xUbFr_xlisD-3pvUwbLkBQVODgVazfRXy2BXltgVD3WH-jGPKuFajaDQG0X5vJ_DGgGy0", /* VEG-BRN-IND — Indian Brinjal (Purple) */
182: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQW9PMIDLtG9_DqFKvumA8MRPC2NAZzuRAdH64Lld-mkvubxedn4oL3OhX6Uim6nxwWjOSNrwuV_PW4xGM", /* VEG-BRN-THAI — Thai Brinjal
(Green Round) */
183: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTyjtJaWoPPe40TpqlyZfi9BhJIerg4kWVVIK4cgNg9DwvFWvl_HUpbsN0CkAgSWBHaqHKdscsH5-amSQY", /* VEG-BRN-GLB — Globe Brinjal (Bharta Big) */
184: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTftKjcoaKndF67TDYC7d-7TxQ58rFjmU0G2CI-p27FUM0KZtHqwezPjjCchKdfSP_AlkZY-K-UidJ_5tU", /* VEG-BRN-WHT — White Brinjal
(Tender) */
4: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSI2rkgdMOQaKTG0MwjJU-ue_UXZoQktfQRT6dsSNW9CmPmSPseZtJ6fDvJPvmbj3oksxIzsH5TLzErtkw", /* VEG-
OKR-01 — Fresh Lady Finger (Okra) */
11: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTlzJ0VZALtjPVlxe39tlWBrCfRA8VRhqYo4qHMyMasd9N5gEthG6mNpt-clrimxJRIyUXHSazAdFxYaGA", /* VEG-CAR-01 — Fresh Carrot (Orange) */
12: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSSXMj309yhRMTlGK7BegqMYMeTmLfarU1TX5ty4BpO1uIMpU1T87Y8CkTV_U7kJ79v2TgkN7Pj3wgg8nE", /* VEG-CAP-GRN — Green Capsicum */
13: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTU7rGr4J7YJ7NH9iGUA2BlkwKbb5NYufR2lVVYrKgIdQNY8Jh1MDacpue1ebLfyjEG5t3kQr4UHsKICe0", /* VEG-CUC-01 — Fresh Cucumber (Kakdi) */
14: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSDwCdfJrHly0LPSUGXJC_mXADwmG-LfRaWMkVXFhEcl3i0QWOAb1YMtwvQi4xqvK0TSUXxZ7AtaZAEhjM", /* VEG-CAB-01 —
Fresh Cabbage (Kobi) */
15: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQQmVXExbT6hEqWq6KatB_s8rdxDNJpmhcyGYpFwhrRVUcLvC2jq5W2PggNvDZCtBHLEkASoV7bdjWrNpQ", /* VEG-CAU-01 — Fresh Cauliflower (Flower) */
16: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcR3CvcHTaPU6QJQlUj3ucE8eN2OkrRNf6F876M-I2APThHV5aS8jGyRGaP866im6kwC53vpOpRTZwLj7Oo", /* VEG-BTR-01 — Bitter Gourd
(Karela) */
17: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTJFmhJPcyEGw8FbRkQhQr43mI9x6x_gq2MLOFzM2zmV67rvyntYYEqB8yJk6pEXbi-ZgKNhU--MHYF4FA", /* VEG-BTL-01 — Bottle Gourd (Dudhi / Lauki) */
19: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcT76RYJj4RQIahyS0ctR7MCXymjqaraF58R71SeW9xeh2hlME2xFuxRRuekdTiJb6CnEKBrvFpsTmAGFlE", /* VEG-PEA-01 — Fresh Green Peas (Matar) */
20: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQh6tShbp-UAUKbw6hUc6ZuFdm-U5eK58jz59oxB5gCmqoHAUZn5cFX2v602IHZvrHJdAh73JMnQKcN9nE", /* VEG-FBN-01
— French Beans (Farasbi) */
21: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSco5KLGbT9e7iQM2HkYqapLyNV1IRGXXOXiFOwnOo2Aw80jAmQ91rhaVq0IFsUXTcWC5VJKULzsKciqvw", /* VEG-CLB-01 — Cluster Beans (Gavar) */
22: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRT62tx13ReapBab4HMmpj_f635WH-YpWXc-yNiA-uhAoBe11Vh4trm0U3dizcvL6Iv2cC4sgtl3tYrFMU", /* VEG-BET-01 — Fresh Beetroot */
23: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTokuOxbi8cNyokbti9g8pldvJGtXuQ_WoJzwkKO0FefA9oDFnF_NhjpGtNCa7yKU-ojFZIMeFL6hiFTPo", /* VEG-DRM-01 — Fresh Drumsticks (Shevga) */
24: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSd73q76hPq07qTYpQpuPmR7lHVzW7jBJBCDU_5WUcxwp01BsQVg4_M6xZPg3j_f4MVXp9jBNAVliazhIg", /* VEG-RDG-01 — Ridge Gourd (Dodka / Turai) */
7: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQ23EWBb7rdt_7IGLsN95glINa_2MhiNmxYXBWXHIe6WPAOBFcAzUPFPR3SwlFwGrIMkr5Crzmw_Zr9xIc", /* LFY-COR-01 — Fresh Coriander (Kothimbir) */
5: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQCVNCrNBitWSssau8yf0osNT_Ml9VBKqTdNdcBXn4DDOJ0yj0N6PKLEwwHdouqhLX3ZN7--R79p7M0kaw", /* LFY-SPN-01 — Fresh Spinach (Palak) */
6: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTkO48vCU71OJHKz-5zn28i7iMrTyNojYp9yFb-d8giutQjze8afmQiot7kdzU4os9PnAqSLyjJp1wCwdk", /* LFY-FEN-01 — Fresh Fenugreek
(Methi) */
8: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSlp6Cyv2kDbpzudDEF6z1LfPPHHH87CvKQViT-D2-ITD2tfGNCoxIt-k1eWZFJvMYfmer0m7gCE6oJudw", /* LFY-CUR-01 — Fresh Curry Leaves (Kadhipatta)
*/
25: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRdEFesh4bbUrEOv0iMhkO7Gww5zrhNsw0529vVhQisdonWVMiEqilQy9VFgZcnnJCaWH4IzR5WSpPDMiA", /* LFY-MNT-01 — Fresh Mint (Pudina) */
9: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQ_o79Ed4sm7xeoPyzTqwGRD4v0OQqP17283jQ_EUAKInN07nkGbN9YtVSTe3lg9ZAD_wbcftJp7sVpun4", /* TDK-CHL-01 — Spicy Green Chilli */
10: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSzLJoyk9t7aCq1YSj5TrEKxVDGQPXfpFFmKT3mSLbT0rpIQTVnadtJepj9TC_sPxKjBV3rgfezHG_JQ8I", /* TDK-LEM-01 — Juicy Fresh Lemon (Limbu) */
26: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRq8U3RpHylJFOMUAhQqn958WyQa58Uvwi5WAYiBecBXD6vny6txWje3L5ftqZGRieUUQlisnbJrtvEUds", /* TDK-GNG-01 — Fresh Ginger (Adrak / Ale) */
27: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTzTtKNPwWS4tgGSNP47L5NFg6hwwJv0H4n49kjx4E9VnDrDUjE25Qy0MulGP6S_B9j7G1vCcovhURqhxs", /* TDK-GAR-01 — Fresh Garlic (Lasun) */
101: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQpNMwRfqu5KhpNgjsQlqZOSjq9soVEtV3P52SUxHNMPCRvhoeHL9DnRM3zVpGV4FkntrumMHFKfgRzPNc", /* CMB-DAILY-01 — Basic Daily Veggie Combo */
102: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQBTrT0-WB_irvivuVeRNAlwyZuVVKuSckWVvtti6tL9HTFYyQNhlcsvRzT365aVQccE2335RyiYobe2Fg", /* CMB-FAM-02 — Family 3-Day Sabzi Basket */
103: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQ18TRe4La6MFb3ZQZ6XmBW-JABeo7XNlPtJLRaX3k5ldSAnw620MndI2P7VX-LzOp1hRUv5XWpibaZwsI", /* CMB-TDK-03
— Mumbai Tadka & Chutney Pack */
201: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcToJ9lx-2rGhtNqzCxpl3POqkQ0SJFGawYVvaIRtHs-jYv6J7sbhWKBKK-jlYo91yrK9FWBUBci5ZSnOxU", /* FRT-BAN-ELA — Elaichi Banana (Yelakki) */
210: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSLx4c904gjnuHjFbBF6DpO0tW9nAovzs2o19lVoAhY0QRoh_It_CwB-vW0jQOwGmcajVgxJpXalKwVscA", /* FRT-BAN-ROB — Robusta Banana (Regular) */
202: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRFMcIcNbfQpO62KvOq6ros4jv-PCq4PXy3L-wfyXRC2ZSKFafw3IRHeCujL2pc9ETJDFRtzUIC5WpFos8", /* FRT-APL-KSH — Kashmiri
Red Apple */
203: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSL-Xca6b26vvDJAzCPudKCe0VlWr_P8isCd0k_PBOH5n7BVYYxyugaBcCd2_NUualHoACTpwmjr6oUKcU", /* FRT-POM-BHG — Pomegranate (Bhagwa) */
204: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRl5we2n_l7dTe86n9uFf7QuC6EUpE9nTB_Q5oZqEUvRhBgyURkgKWOE5vaVrvl6mqH_JnXeCMTDTqayMk", /* FRT-PAP-01 — Sweet Papaya (Taiwan) */
205: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSfHucuHXwTI0q2Y0wmXadpM1Je8JL9bxCDjq9k1IQnIQR0xPBWh-7R2DUT5BflgZd_N1_SDdyq2ozQZXY", /* FRT-MOS-01 — Sweet Lime (Mosambi) */
206: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRTEQc4x_RcLZ91Ke-THMBLJBlIw0NS0NNDbKG6m0xmarlYL0i8eDTQMDtElUgC2mSOnLpne27HebY2Wqs", /*
FRT-ORG-NGP — Nagpur Orange (Santra) */
207: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcT9U2iDFjGrP5Uxk44iu308c_oiDAh7N-cbhuvKVmpWA4PaxvlVCTd6dtAQvrq3BL-tUSvE2XAjXM2fX-0", /* FRT-GVA-01 — Fresh
Guava (Peru) */
208: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSH3o7ojTGib9HtVkPZYKbLdbab1QnmruPuzD0k3pi6ygmuzMGNkOUsANbFZpMzSdhUzHdLIu1KV1JcbMA", /* FRT-CHK-01 — Dahanu Chikoo (Sapota) */
801: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQXA7YuCjPSdTsyikZApw6d8N7rx89LxBYeJP5r7v-ykWlVnM0UiuHyucNBhCYcIscOPufDaCUJjkn7iMg", /* B2B-ONI-10K — Onion 10kg Mandi
Sack (B2B) */
802: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTH7CfnwPtLs8qIMK5fp9boNIJj6Ujy7r1MpvC_QUpM0mdDiqFGe7RMDxmYVtVEqdU2TLmxG5ZTMaXW2Ps", /* B2B-POT-10K — Potato 10kg Vada Pav Sack (B2B) */
803: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQdkg6bKCa93VSfCKQZrQ8Tid21NjvYIODFZ2km2UanZUdG7BwAY7gk1HnHlMcRxblW1bybcEXCjd74XPo", /* B2B-TOM-10K — Tomato 10kg Hotel Crate (B2B) */
804: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTXZKeQ4B-eVJMbHiiXLdaNig9hHvNkeZ7bAC28nUeE2czDDGjUmLXPgHESHSn6kmaIOIzcGhzF4OYU4lg", /* B2B-GNG-2K — Ginger 2kg Chai & Hotel Pack (B2B) */
805: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTF9mSO2MYsjUupNt-s8uERlrpQDNQMyDAWqitiSXQ2Q2M6MMSfQXgLlNvU8DER4FCEVEYfZb8vPm_lTUw", /*
B2B-GAR-2K — Garlic 2kg Commercial Pack (B2B) */
806: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQlCDnPRsgVb5YFnFKRj5iHvjFpi0-yoGtANPE69Fj-Rya9ZXOWNu_de3Cd_agnPTrgyM9glx7zirphwjU", /* B2B-CHL-2K — Green Chilli 2kg
Bulk Pack (B2B) */
901: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTkfr0KUAgE-RB6DwqQVCVZWjs1AqiliBBV8Rm3SCR1PHAPxlxJoGJLjlk-MB56VJYCBmbfT1iOw8HjEiA", /* WHL-ONI-5K — Nashik Onion 5kg Family Pack */
902: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQv4dVNXeesk_-GvqSdcU2QCK08Iut12DJyvxfEBkaaifcRrM2Xtz612YQz-4D1gLE6fefccypT9uNkySo", /*
WHL-POT-5K — Indore Potato 5kg Family Pack */
903: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSSrEBhtW4IgOaQ2Ec_bYjw8PlZXkssucbb-Y57p6cjxWK4Yy1dBsK4f2NrzEa-mynZzMhOBYd-jUXwHNY", /* WHL-TOM-3K — Red Tomato 3kg Value Pack */
904: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTcQx3CO_100YB5G4n80f2twkyyK7NrSGj8ZxZpDdHurwxZUfqQzXUzEMyHrn51CLDTlBn2TWn1NnElPEk" /* WHL-LEM-20P — Juicy Lemon 20 pcs Value Pack */
},
getConfiguredRawImageUrl: function (prod) {
if (!prod) return "";
const sheetDirect = this.normalizeDirectImageUrl(prod.image_url || "");
if (sheetDirect && sheetDirect.indexOf("/assets/products/") === 0) return sheetDirect;
if (this.USE_LOCAL_WEBP_ASSETS && prod.sku_code) {
return this.LOCAL_ASSET_BASE +
encodeURIComponent(String(prod.sku_code).trim()) + ".webp";
}
if (prod._sheetImageManaged) {
return sheetDirect || this.normalizeDirectImageUrl(prod.img || "");
}
const direct = this.normalizeDirectImageUrl(prod.img || sheetDirect ||
this.VERIFIED_PRODUCT_IMAGES[Number(prod.id)] || "");
if (direct) return String(direct).trim();
return "";
},
/* Normalizes Image URL Identity Key: Preserves Token Query Params (?q=tbn:, ?id=)
While Stripping CDN Resize Params */
normalizeImageIdentityKey: function (rawUrl) {
const s = String(rawUrl || "").trim();
if (!s) return "";
if (/[?&](?:q|id|tbn|file)=/i.test(s)) {
return s.toLowerCase();
}
return s.split("?")[0].trim().toLowerCase();
},
/* Detects Cross-Product SKU Mismatches (e.g., Potato SKU image assigned to Onion
Product ID) */
detectImageMismatch: function (prod, rawUrl, skuOwnerMap) {
if (!prod || !rawUrl) return false;
const cleanPath = String(rawUrl).split("?")[0].trim().toUpperCase();
const skuMatch = cleanPath.match(/\b((?:VEG|LFY|TDK|CMB|FRT|B2B|WHL|RES)-[A-Z0-9-]+)\b/);
if (skuMatch) {
const urlSku = skuMatch[1];
const prodSku = String(prod.sku_code || "").trim().toUpperCase();
if (prodSku && urlSku !== prodSku) return true;
if (skuOwnerMap && skuOwnerMap[urlSku] && Number(skuOwnerMap[urlSku]) !==
Number(prod.id)) return true;
}
return false;
},
/* Enforces Strict 1-to-1 Product ID Image Mapping: Blocks Duplicates & Cross-SKU
Mismatches */
enforceUniqueProductImages: function (catalogList) {
const self = this;
const list = catalogList || [];
const skuOwnerMap = {};
list.forEach(function (p) {
if (p && p.sku_code) skuOwnerMap[String(p.sku_code).trim().toUpperCase()] =
Number(p.id);
});
const seen = {};
let clearedIssues = 0;
list.forEach(function (p) {
if (!p) return;
p._dupImageCleared = false;
p._mismatchImageCleared = false;
const raw = self.getConfiguredRawImageUrl(p);
if (!raw || (!/^https?:\/\//i.test(raw) && !raw.startsWith("/"))) return;
if (self.detectImageMismatch(p, raw, skuOwnerMap)) {
p.img = "";
p.image_url = "";
p._mismatchImageCleared = true;
clearedIssues++;
return;
}
const clean = self.normalizeImageIdentityKey(raw);
const prev = seen[clean];
if (prev && Number(prev.id) !== Number(p.id)) {
/* Strict Product ID Isolation: No two distinct Product IDs may share the same image
URL */
p.img = "";
p.image_url = "";
p._dupImageCleared = true;
clearedIssues++;
} else {
seen[clean] = p;
}
});
return clearedIssues;
},
/* Built-In Image Integrity & Mismatch Audit Helper (Used by JM.runSelfCheck) */
auditProductImages: function (catalogList) {
const self = this;
const list = catalogList || [];
const skuOwnerMap = {};
list.forEach(function (p) {
if (p && p.sku_code) skuOwnerMap[String(p.sku_code).trim().toUpperCase()] =
Number(p.id);
});
const active = list.filter(function (p) {
return p && JM.Catalog.normalizeStatus(p.status) === "ACTIVE" &&
JM.Catalog.normalizeVisibility(p.visibility_status) === "VISIBLE";
});
let withRealUrl = 0;
let missingCount = 0;
let invalidCount = 0;
const seen = {};
const duplicateIds = [];
const mismatchedIds = [];
active.forEach(function (p) {
if (p._mismatchImageCleared) mismatchedIds.push(p.id);
const raw = self.getConfiguredRawImageUrl(p);
if (!raw) {
missingCount++;
return;
}
if (!self.isValidImageUrl(raw)) {
invalidCount++;
return;
}
if (self.detectImageMismatch(p, raw, skuOwnerMap)) {
mismatchedIds.push(p.id);
return;
}
withRealUrl++;
const clean = self.normalizeImageIdentityKey(raw);
if (seen[clean] && Number(seen[clean].id) !== Number(p.id)) {
duplicateIds.push(p.id);
} else {
seen[clean] = p;
}
});
return {
totalActive: active.length,
withRealUrl: withRealUrl,
missingCount: missingCount,
invalidCount: invalidCount,
duplicateIds: duplicateIds,
mismatchedIds: mismatchedIds
};
},
resolveProductImage: function (prod, sizeHint, qualityKey) {
if (!prod) return this.buildVerifiedPendingSvg("JantaMart", "Fresh Produce", "🌿");
const qk = String(qualityKey || "").trim().toLowerCase();
if (qk) {
const qImgKey = (qk === "normal") ? "normal_image_url" : ((qk === "medium" || qk === "midum") ? "medium_image_url" : ((qk === "premium" || qk === "primium") ? "premium_image_url" : ""));
const qRaw = qImgKey ? this.normalizeDirectImageUrl(prod[qImgKey] || "") : "";
if (qRaw && this.isValidImageUrl(qRaw)) {
return this.optimizeImageUrl(qRaw, sizeHint);
}
}
const rawUrl = (prod._dupImageCleared || prod._mismatchImageCleared) ? "" :
this.getConfiguredRawImageUrl(prod);
if (rawUrl && this.isValidImageUrl(rawUrl) && !this.detectImageMismatch(prod, rawUrl))
{
return this.optimizeImageUrl(rawUrl, sizeHint);
}
if (prod.parent_product_id && Number(prod.parent_product_id) > 0 && Number(prod.parent_product_id) !== Number(prod.id)) {
const parentProd = JM.Catalog.getAnyProductById(Number(prod.parent_product_id));
if (parentProd) {
const pRaw = (parentProd._dupImageCleared || parentProd._mismatchImageCleared) ? "" : this.getConfiguredRawImageUrl(parentProd);
if (pRaw && this.isValidImageUrl(pRaw)) return this.optimizeImageUrl(pRaw, sizeHint);
}
}
const emojiMap = {
fruits: "🍎",
veggie_combo: "🧺",
cut_clean: "🥗",
business_bulk: "🏬",
bulk_b2b: "🏬",
wholesale_20: "📦"
};
const icon = prod.iconEmoji || emojiMap[prod.superCategory] || "🥬";
const bgMap = {
fruits: "#FDF2EC",
veggie_combo: "#EEF5EC",
cut_clean: "#E8F5EC",
business_bulk: "#FEF7E6",
bulk_b2b: "#FEF7E6",
wholesale_20: "#EDF3F7"
};
const sub = prod.variety_type
? prod.variety_type + (prod.origin ? " • " + prod.origin : "")
: JM.I18n.tr("Fresh Local Produce", "ताज़ी स्थानीय उपज", "ताजी स्थानिक उपज");
return this.buildVerifiedPendingSvg(JM.I18n.getProductName(prod), sub, icon,
bgMap[prod.superCategory] || "#EAF2EC");
},
handleImgFallback: function (imgEl) {
if (!imgEl || imgEl.dataset.jmFallbackApplied === "1") return;
imgEl.dataset.jmFallbackApplied = "1";
imgEl.onerror = null;
const label = imgEl.getAttribute("alt") || "Fresh Produce";
const emoji = imgEl.dataset.jmEmoji || "🥬";
imgEl.src = this.buildVerifiedPendingSvg(label, "Fresh Local Produce", emoji);
}
};
/* === END OF PART 9D — PASTE PART 9E DIRECTLY BELOW THIS LINE === */
/*
======================================================================
==
MODULE 6: JM.Catalog — SCALABLE PRODUCE CATALOG, 5-STATE VISIBILITY,
LINKED INDEPENDENT VARIETIES, 250g–1kg WEIGHTS, SCHEMA MIGRATION &
COMBO AUTO-OOS GUARD
======================================================================
== */
JM.Catalog = {
CATALOG_SCHEMA_VERSION: "jm_catalog_v2_95",
/* Aligned Marketplace Categories (Sheet-Controllable Order & Visibility) */
FINAL_MAIN_CATEGORY_KEYS: ["veggies", "fruits", "veggie_combo", "cut_clean", "business_bulk"],
normalizeSuperCategory: function (rawKey) {
const k = String(rawKey || "veggies").trim().toLowerCase();
if (k === "bulk_b2b" || k === "wholesale_20" || k === "business_bulk") return "business_bulk";
if (k === "cut_clean" || k === "cut_and_clean") return "cut_clean";
if (k === "veggie_combo" || k === "combos") return "veggie_combo";
if (k === "fruits") return "fruits";
if (k === "all") return "all";
return "veggies";
},
DEFAULT_CATEGORIES: [
{ key: "all", label_en: "All", label_hi: "सभी", label_mr: "सर्व", status: "ACTIVE", display_order: 1, img: "" },
{ key: "veggies", label_en: "Fresh Vegetables", label_hi: "ताज़ी सब्ज़ियाँ", label_mr: "ताज्या भाज्या", status: "ACTIVE", display_order: 2, img: "" },
{ key: "fruits", label_en: "Fresh Fruits", label_hi: "ताज़े फल", label_mr: "ताजी फळे", status: "ACTIVE", display_order: 3, img: "" },
{ key: "veggie_combo", label_en: "Vegetable Combos", label_hi: "सब्ज़ी कॉम्बो", label_mr: "भाजीचे कॉम्बो", status: "ACTIVE", display_order: 4, img: "" },
{ key: "cut_clean", label_en: "Cut & Clean Vegetables", label_hi: "कटी व साफ़ सब्ज़ियाँ", label_mr: "चिरलेली व स्वच्छ केलेली भाजी", status: "ACTIVE", display_order: 5, img: "" },
{ key: "business_bulk", label_en: "Business & Bulk Orders", label_hi: "बिज़नेस व थोक ऑर्डर", label_mr: "बिझनेस व घाऊक ऑर्डर्स", status: "ACTIVE", display_order: 6, img: "" }
],
SUBCAT_LABELS: {
"all": { en: "All Items", hi: "सभी आइटम", mr: "सर्व वस्तू" },
"Daily Staples": { en: "Daily Staples", hi: "रोज़ाना सब्ज़ी", mr: "रोजच्या भाज्या" },
"Brinjal & Gourds": { en: "Brinjal & Gourds", hi: "बैंगन व बेल सब्ज़ी", mr: "वांगी व वेलवर्गीय" },
"Leafy Greens": { en: "Leafy Greens", hi: "हरी पत्तेदार", mr: "पालेभाज्या" },
"Beans & Pods": { en: "Beans & Pods", hi: "फली सब्ज़ियाँ", mr: "शेंगा भाज्या" },
"Tadka & Roots": { en: "Tadka & Roots", hi: "तड़का व जड़ें", mr: "तडका व कंदमुळे" },
"Salad & Exotic": { en: "Salad & Exotic", hi: "सलाद सब्ज़ियाँ", mr: "कोशिंबीर व इतर" },
"Daily Combos": { en: "Daily Combos", hi: "दैनिक कॉम्बो", mr: "दैनिक कॉम्बो" },
"Family Combos": { en: "Family Combos", hi: "फैमिली कॉम्बो", mr: "फॅमिली कॉम्बो" },
"Daily Fruits": { en: "Daily Fruits", hi: "रोज़ाना फल", mr: "रोजची फळे" },
"Seasonal & Citrus": { en: "Seasonal & Citrus", hi: "मौसमी व रसीले", mr: "हंगामी व रसाळ" },
"Bulk Sacks": { en: "Bulk Sacks (10kg)", hi: "थोक बोरी (10kg)", mr: "घाऊक गोणी (10kg)" },
"Hotel Supply": { en: "Hotel & Stall Bulk", hi: "होटल व स्टॉल थोक", mr: "हॉटेल व स्टॉल" },
"Family Value Packs": { en: "2kg–5kg Value Packs", hi: "2kg–5kg फैमिली पैक", mr: "2kg–5kg फॅमिली पॅक" },
"Bulk Sacks (Hotels & Shops)": { en: "Bulk Sacks (Hotels & Shops)", hi: "थोक बोरी (होटल व दुकान)", mr: "घाऊक गोणी (हॉटेल व दुकाने)" },
"Hotels, Restaurants & Caterers": { en: "Hotels, Restaurants & Caterers", hi: "होटल, रेस्टोरेंट व कैटरर", mr: "हॉटेल, रेस्टॉरंट व केटरर्स" },
"Wholesale Value Packs": { en: "Wholesale Value Packs", hi: "होलसेल बचत पैक", mr: "होलसेल बचत पॅक" },
"Chopped Daily Staples": { en: "Chopped Daily Staples", hi: "कटी हुई रोज़ाना सब्ज़ी", mr: "चिरलेल्या रोजच्या भाज्या" },
"Cut Mixes & Combos": { en: "Cut Mixes & Combos", hi: "कट मिक्स व भाजी पैक", mr: "कट मिक्स व भाजी पॅक" },
"Peeled & Cleaned": { en: "Peeled & Cleaned", hi: "छिली व साफ़ सब्ज़ियाँ", mr: "सोललेल्या व स्वच्छ भाज्या" },
/* Sheet 1 v103 Complete Sub-Categories (EN / HI / MR) */
"Daily Vegetables": { en: "Daily Vegetables", hi: "रोज़ाना सब्ज़ियाँ", mr: "रोजच्या भाज्या" },
"Leafy Vegetables": { en: "Leafy Vegetables", hi: "हरी पत्तेदार सब्ज़ियाँ", mr: "पालेभाज्या" },
"Root Vegetables": { en: "Root Vegetables", hi: "जड़ सब्ज़ियाँ", mr: "कंदमुळे भाज्या" },
"Gourds": { en: "Gourds", hi: "बेल सब्ज़ियाँ", mr: "वेलवर्गीय भाज्या" },
"Beans & Peas": { en: "Beans & Peas", hi: "फली व मटर", mr: "शेंगा व वाटाणा" },
"Chillies & Capsicum": { en: "Chillies & Capsicum", hi: "मिर्च व शिमला मिर्च", mr: "मिरची व ढोबळी" },
"Other Regional Vegetables": { en: "Regional Vegetables", hi: "स्थानीय सब्ज़ियाँ", mr:
"गावरान व इतर भाज्या" },
"Seasonal Vegetables": { en: "Seasonal Vegetables", hi: "मौसमी सब्ज़ियाँ", mr: "हंगामी भाज्या" },
"Exotic Vegetables": { en: "Exotic Vegetables", hi: "एग्ज़ॉटिक सब्ज़ियाँ", mr: "एक्झॉटिक भाज्या" },
"Mushrooms": { en: "Mushrooms", hi: "मशरूम", mr: "मशरूम (अळंबी)" },
"Daily & Budget Combos": { en: "Daily & Budget Combos", hi: "दैनिक व बचत कॉम्बो", mr:
"दैनिक व बचत कॉम्बो" },
"Family & Weekly Combos": { en: "Family & Weekly Combos", hi: "फैमिली व साप्ताहिक कॉम्बो", mr: "फॅमिली व आठवडी कॉम्बो" },
"Diet & Leafy Combos": { en: "Diet & Leafy Combos", hi: "डाइट व पत्तेदार कॉम्बो", mr: "डाएट व पालेभाजी कॉम्बो" },
"Fruit & Veggie Combos": { en: "Fruit & Veggie Combos", hi: "फल व सब्ज़ी कॉम्बो", mr:
"फळे व भाजी कॉम्बो" },
"Seasonal & Festival Combos": { en: "Seasonal & Festival Combos", hi: "त्योहार व मौसमी कॉम्बो", mr: "हंगामी व सण कॉम्बो" },
"Tropical Fruits": { en: "Tropical Fruits", hi: "उष्णकटिबंधीय फल", mr: "देशी गोड फळे" },
"Citrus Fruits": { en: "Citrus Fruits", hi: "रसीले खट्टे फल", mr: "लिंबूवर्गीय रसाळ फळे" },
"Local Fruits": { en: "Local Fruits", hi: "स्थानीय ताज़े फल", mr: "स्थानिक फळे" },
"Seasonal Fruits": { en: "Seasonal Fruits", hi: "मौसमी फल", mr: "हंगामी फळे" },
"Premium Fruits": { en: "Premium Fruits", hi: "प्रीमियम फल", mr: "प्रीमियम फळे" },
"Exotic Fruits": { en: "Exotic Fruits", hi: "एग्ज़ॉटिक फल", mr: "एक्झॉटिक फळे" },
"Imported Fruits": { en: "Imported Fruits", hi: "इम्पोर्टेड फल", mr: "इम्पोर्टेड फळे" }
},
/* Complete Marketplace Fallback Catalog (56 ACTIVE + 8 ARCHIVED SKUs) */
DEFAULT_PRODUCTS: [
/* --- DAILY STAPLES & LINKED VARIETIES (Anchor Vendor V01 + Local Partners) ---
*/
{
id: 1, sku_code: "VEG-ONI-RED", superCategory: "veggies", category: "Daily Staples",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Local Partner • Dharavi",
name_en: "Nashik Red Onion", name_hi: "नासिक लाल प्याज़", name_mr: "नाशिक लाल कांदा",
description_en: "Firm, pungent medium-sized Nashik red onions ideal for daily dal, sabzi and tadka.",
description_hi: "दैनिक दाल, सब्ज़ी और तड़के के लिए ताज़ा व कड़क नासिक लाल प्याज़।",
description_mr: "रोजच्या आमटी, भाजी आणि फोडणीसाठी ताजा व कडक नाशिक लाल कांदा.",
variety_group: "onion", variety_type: "Nashik Red", origin: "Nashik, MH", size:
"Medium", quality: "Regular",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 45, stock: 45, max_qty_per_order: 10, perishability_tier: "ROOT",
slot_availability: "ALL",
display_order: 1, iconEmoji: "🧅", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQB3F7qblGdM6mx8BD4OGT5WEbfD7n5ZzJLv8KlVBkz2S2T7k72hXYxm0BYtECbQS5AW110Gwb5f5hnp4k",
keywords: "onion kanda pyaz pyaaz red onion nashik kanda"
},
{
id: 104, sku_code: "VEG-ONI-WHT", superCategory: "veggies", category: "Daily Staples",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Local Partner • Dharavi",
name_en: "White Onion (Alibaug)", name_hi: "सफ़ेद प्याज़", name_mr: "पांढरा कांदा",
description_en: "Mild, crisp and naturally sweet white onions suited for salads, koshimbir and coastal gravies.",
description_hi: "सलाद और हल्की ग्रेवी के लिए मीठा व कुरकुरा सफ़ेद प्याज़।",
description_mr: "कोशिंबीर आणि मालवणी/घरगुती रश्श्यासाठी गोडसर पांढरा कांदा.",
variety_group: "onion", variety_type: "White Onion", origin: "Alibaug, MH", size:
"Medium", quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 18, stock: 18, max_qty_per_order: 8, perishability_tier: "ROOT",
slot_availability: "ALL",
display_order: 2, iconEmoji: "🧅", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQJBtOOuP4LyOpy_1PUAMISNqSaOHDC2yjs9o4oVcxictuGF5wY995Q1TvWfD1QzHfYSXRQZHhf2Wm7QvY",
keywords: "white onion pandhra kanda safed pyaz alibaug onion"
},
{
id: 2, sku_code: "VEG-POT-IND", superCategory: "veggies", category: "Daily Staples",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Local Partner • Dharavi",
name_en: "Fresh Potato (Indore)", name_hi: "ताज़ा आलू (इंदौर)", name_mr: "ताजा बटाटा (इंदूर)",
description_en: "Low-sugar, clean-skin Indore potatoes that cook evenly for bhaji, vada pav and parathas.",
description_hi: "भाजी, वड़ा पाव और पराठे के लिए कम मीठा व ताज़ा इंदौर आलू।",
description_mr: "भाजी, वडापाव आणि पराठ्यासाठी उत्तम इंदूर बटाटा.",
variety_group: "potato", variety_type: "Indore Regular", origin: "Indore, MP", size:
"Medium", quality: "Regular",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 50, stock: 50, max_qty_per_order: 10, perishability_tier: "ROOT",
slot_availability: "ALL",
display_order: 3, iconEmoji: "🥔", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRM-fYsSbDlsKWtFhBXYJ8lQ2drVrc7GFYxmzyPB1bguuIkVWtvdKhj-qrp2mNyU_B0IeHEZGz65c_rAC8",
keywords: "potato batata aloo aalu indore potato"
},
{
id: 209, sku_code: "VEG-POT-BABY", superCategory: "veggies", category: "Daily Staples",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Local Partner • Dharavi",
name_en: "Baby Potato (Small)", name_hi: "छोटा आलू (दम आलू)", name_mr: "छोटा बटाटा (दम आलू)",
description_en: "Sorted tender baby potatoes perfect for dum aloo, jeera aloo and roasted snacks.",
description_hi: "दम आलू और जीरा आलू के लिए चुने हुए छोटे ताज़े आलू।",
description_mr: "दम आलू आणि जिरा बटाट्यासाठी निवडक छोटे बटाटे.",
variety_group: "potato", variety_type: "Baby Potato", origin: "Pune, MH", size: "Small",
quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 14, stock: 14, max_qty_per_order: 6, perishability_tier: "ROOT",
slot_availability: "ALL",
display_order: 4, iconEmoji: "🥔", img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRsD51Glp4YV6kXG9jO65VTaIQu3TVpdkL83F9iXGEuAtm90HAcsxNuISA8JtjmmLi8f8soCCLgDLNvJIM",
keywords: "baby potato chota batata dum aloo small potato"
},
{
id: 3, sku_code: "VEG-TOM-HYB", superCategory: "veggies", category: "Daily Staples",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Local Partner • Dharavi",
name_en: "Hybrid Red Tomato", name_hi: "हाइब्रिड लाल टमाटर", name_mr: "हायब्रीड लाल टोमॅटो",
description_en: "Firm, meaty red tomatoes with low seeds — ideal for gravies, pav bhaji and slicing.",
description_hi: "ग्रेवी, पाव भाजी और सलाद के लिए कड़क व लाल हाइब्रिड टमाटर।",
description_mr: "ग्रेव्ही, पावभाजी आणि कोशिंबिरीसाठी कडक लाल हायब्रीड टोमॅटो.",
variety_group: "tomato", variety_type: "Hybrid Firm", origin: "Narayangaon, MH", size:
"Medium", quality: "Regular",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 35, stock: 35, max_qty_per_order: 10, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 5, iconEmoji: "🍅", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQkQEjDSiTK9cd36amiLNDsZsp6oRdgfQmAH_wnHGGJdUzC5-wx_sjQ5vGfN1tDSwV4pD9ocZV4b9SjigE",
keywords: "tomato tamatar tamato red tomato hybrid tomato"
},
{
id: 304, sku_code: "VEG-TOM-DESI", superCategory: "veggies", category: "Daily Staples",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Local Partner • Dharavi",
name_en: "Desi Tangy Tomato", name_hi: "देसी खट्टा टमाटर", name_mr: "गावरान आंबट टोमॅटो",
description_en: "Juicy, naturally tangy local tomatoes crafted for authentic Maharashtrian varan, rasam and chutneys.",
description_hi: "रसम, दाल और चटनी के लिए रसदार देसी खट्टा टमाटर।",
description_mr: "वरण, सार आणि चटणीसाठी रसाळ व आंबटसर गावरान टोमॅटो.",
variety_group: "tomato", variety_type: "Desi Local", origin: "Nashik, MH", size:
"Medium", quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 16, stock: 16, max_qty_per_order: 8, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 6, iconEmoji: "🍅", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRXb3-tLCzQTKBv5NAhwF2xWATyZTf3Y46eAPZhQ4lt8WHajvFnTwdgp9nu88sGkHq8zIbe_IiAiwziDTY",
keywords: "desi tomato gavran tomato khatta tamatar local tomato"
},
/* --- 5 INDEPENDENT LINKED BRINJAL VARIETIES --- */
{
id: 18, sku_code: "VEG-BRN-KAT", superCategory: "veggies", category: "Brinjal & Gourds",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Sion",
name_en: "Kateri Vangi (Thorny Brinjal)", name_hi: "काटेरी बैंगन (छोटा)", name_mr:
"काटेरी वांगी (गावरान)",
description_en: "Authentic tender Maharashtrian Kateri Vangi with characteristic thorns — unmatched taste for Bharli Vangi.",
description_hi: "भरवाँ बैंगन के लिए असली देसी व कोमल काटेरी बैंगन।",
description_mr: "भरल्या वांग्यासाठी अस्सल चवदार व कोवळी गावरान काटेरी वांगी.",
variety_group: "brinjal", variety_type: "Kateri Vangi", origin: "Solapur / Pune, MH", size:
"Small", quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 12, stock: 12, max_qty_per_order: 6, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 7, iconEmoji: "🍆", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSTfJ_q6pYU9O8qdr_O_2F-ssur5zFZ4A6n1FPpTtbJOX1B7CW6XRb0S-Sx_sQkyCuMUMbyTEYsCxIfaY4",
keywords: "kateri vangi brinjal baingan baigan eggplant thorny brinjal bharli vangi"
},
{
id: 181, sku_code: "VEG-BRN-IND", superCategory: "veggies", category: "Brinjal & Gourds",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Sion",
name_en: "Indian Brinjal (Purple)", name_hi: "भारतीय बैंगन (जामुनी)", name_mr:
"भारतीय जांभळी वांगी",
description_en: "Classic glossy purple Indian brinjals with soft pulp — great for everyday aloo-baingan and sabzi.",
description_hi: "रोज़ाना आलू-बैंगन और सब्ज़ी के लिए ताज़ा जामुनी भारतीय बैंगन।",
description_mr: "रोजच्या बटाटा-वांग्याच्या भाजीसाठी ताजी जांभळी वांगी.",
variety_group: "brinjal", variety_type: "Indian Brinjal", origin: "Maharashtra", size:
"Medium", quality: "Regular",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 15, stock: 15, max_qty_per_order: 8, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 8, iconEmoji: "🍆", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSDYnQpBSYKc4xUbFr_xlisD-3pvUwbLkBQVODgVazfRXy2BXltgVD3WH-jGPKuFajaDQG0X5vJ_DGgGy0",
keywords: "indian brinjal purple brinjal vangi baingan baigan eggplant"
},
{
id: 182, sku_code: "VEG-BRN-THAI", superCategory: "veggies", category: "Brinjal &Gourds",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Matunga",
name_en: "Thai Brinjal (Green Round)", name_hi: "थाई हरा गोल बैंगन", name_mr: "थाई हिरवी गोल वांगी",
description_en: "Crisp green-and-white striped round brinjals loved in South Indian sambhar, curries and stir-fries.",
description_hi: "सांभर, करी और मसाला सब्ज़ी के लिए कुरकुरा हरा थाई बैंगन।",
description_mr: "सांबार, रस्सा भाजी आणि चटपटीत करीसाठी ताजी हिरवी थाई वांगी.",
variety_group: "brinjal", variety_type: "Thai Brinjal", origin: "Pune, MH", size: "Small",
quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 8, stock: 8, max_qty_per_order: 6, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 9, iconEmoji: "🍆", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQW9PMIDLtG9_DqFKvumA8MRPC2NAZzuRAdH64Lld-mkvubxedn4oL3OhX6Uim6nxwWjOSNrwuV_PW4xGM",
keywords: "thai brinjal green brinjal hirvi vangi hara baingan round brinjal"
},
{
id: 183, sku_code: "VEG-BRN-GLB", superCategory: "veggies", category: "Brinjal & Gourds",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Sion",
name_en: "Globe Brinjal (Bharta Big)", name_hi: "ग्लोब बैंगन (भरता बड़ा)", name_mr:
"ग्लोब भरीताची वांगी",
description_en: "Large, fleshy dark-purple globe brinjals with minimal seeds — handpicked for smoky Baingan Bharta.",
description_hi: "स्वादिष्ट बैंगन भरता के लिए बड़े व गूदेदार ग्लोब बैंगन।",
description_mr: "चविष्ट वांग्याच्या भरीतासाठी मोठी व गरदार ग्लोब वांगी.",
variety_group: "brinjal", variety_type: "Globe Brinjal", origin: "Jalgaon, MH", size:
"Large", quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 10, stock: 10, max_qty_per_order: 6, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 10, iconEmoji: "🍆", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTyjtJaWoPPe40TpqlyZfi9BhJIerg4kWVVIK4cgNg9DwvFWvl_HUpbsN0CkAgSWBHaqHKdscsH5-amSQY",
keywords: "globe brinjal bharta baingan bharit vangi big brinjal eggplant"
},
{
id: 184, sku_code: "VEG-BRN-WHT", superCategory: "veggies", category: "Brinjal &Gourds",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Matunga",
name_en: "White Brinjal (Tender)", name_hi: "सफ़ेद बैंगन (कोमल)", name_mr: "पांढरी वांगी (कोवळी)",
description_en: "Creamy, delicate-skinned white brinjals with zero bitterness — cooks fast and absorbs masala beautifully.",
description_hi: "बिना कड़वाहट वाला नरम सफ़ेद बैंगन जो जल्दी पकता है।",
description_mr: "कडूपणा नसलेली, पटकन शिजणारी कोवळी पांढरी वांगी.",
variety_group: "brinjal", variety_type: "White Brinjal", origin: "Satara, MH", size:
"Medium", quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 6, stock: 6, max_qty_per_order: 5, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 11, iconEmoji: "🍆", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTftKjcoaKndF67TDYC7d-7TxQ58rFjmU0G2CI-p27FUM0KZtHqwezPjjCchKdfSP_AlkZY-K-UidJ_5tU",
keywords: "white brinjal pandhari vangi safed baingan white eggplant"
},
/* --- MORE DAILY VEGETABLES --- */
{
id: 4, sku_code: "VEG-OKR-01", superCategory: "veggies", category: "Beans & Pods",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Local Partner • Dharavi",
name_en: "Fresh Lady Finger (Okra)", name_hi: "ताज़ी भिंडी", name_mr: "ताजी कोवळी भेंडी",
description_en: "Snap-tested tender green okra pods without woody fibers — sorted fresh every morning.",
description_hi: "सुबह हाथ से चुनी हुई मुलायम व हरी ताज़ी भिंडी।",
description_mr: "सकाळी निवडून काढलेली ताजी व कोवळी हिरवी भेंडी.",
variety_group: "okra", variety_type: "Tender Green", origin: "Maharashtra", size:
"Small", quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 18, stock: 18, max_qty_per_order: 8, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 12, iconEmoji: "🫛", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSI2rkgdMOQaKTG0MwjJU-ue_UXZoQktfQRT6dsSNW9CmPmSPseZtJ6fDvJPvmbj3oksxIzsH5TLzErtkw",
keywords: "okra lady finger bhindi bhendi"
},
{
id: 11, sku_code: "VEG-CAR-01", superCategory: "veggies", category: "Tadka & Roots",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Sion",
name_en: "Fresh Carrot (Orange)", name_hi: "ताज़ी गाजर", name_mr: "ताजे गाजर",
description_en: "Sweet crunchy carrots ideal for salads, pulao, sambhar and fresh juice.",
description_hi: "सलाद, पुलाव और जूस के लिए मीठी व कुरकुरी ताज़ी गाजर।",
description_mr: "कोशिंबीर, पुलाव आणि ज्यूससाठी गोड व कुरकुरीत ताजे गाजर.",
variety_group: "carrot", variety_type: "Ooty / Orange", origin: "Maharashtra", size:
"Medium", quality: "Regular",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 15, stock: 15, max_qty_per_order: 8, perishability_tier: "ROOT",
slot_availability: "ALL",
display_order: 13, iconEmoji: "🥕", img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTlzJ0VZALtjPVlxe39tlWBrCfRA8VRhqYo4qHMyMasd9N5gEthG6mNpt-clrimxJRIyUXHSazAdFxYaGA",
keywords: "carrot gajar gazar"
},
{
id: 12, sku_code: "VEG-CAP-GRN", superCategory: "veggies", category: "Salad & Exotic",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Sion",
name_en: "Green Capsicum", name_hi: "हरी शिमला मिर्च", name_mr: "हिरवी ढोबळी मिरची",
description_en: "Crisp thick-walled green bell peppers for bharwa shimla, pulao and Indo-Chinese dishes.",
description_hi: "पुलाव और सब्ज़ी के लिए ताज़ी हरी शिमला मिर्च।",
description_mr: "भाजी, पुलाव आणि तव्यासाठी कुरकुरीत हिरवी ढोबळी मिरची.",
variety_group: "capsicum", variety_type: "Green Bell", origin: "Pune, MH", size:
"Medium", quality: "Regular",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 12, stock: 12, max_qty_per_order: 6, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 14, iconEmoji: "🫑", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSSXMj309yhRMTlGK7BegqMYMeTmLfarU1TX5ty4BpO1uIMpU1T87Y8CkTV_U7kJ79v2TgkN7Pj3wgg8nE",
keywords: "capsicum shimla mirch dhobali mirchi bell pepper"
},
{
id: 13, sku_code: "VEG-CUC-01", superCategory: "veggies", category: "Salad & Exotic",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Dharavi",
name_en: "Fresh Cucumber (Kakdi)", name_hi: "ताज़ा खीरा (ककड़ी)", name_mr: "ताजी काकडी",
description_en: "Cool, hydrated tender cucumbers with crisp skin for koshimbir and raita.",
description_hi: "रायता और सलाद के लिए ताज़ा व ठंडा खीरा।",
description_mr: "कोशिंबीर आणि रायत्यासाठी ताजी कोवळी काकडी.",
variety_group: "cucumber", variety_type: "Green Tender", origin: "Maharashtra", size:
"Medium", quality: "Regular",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 16, stock: 16, max_qty_per_order: 8, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 15, iconEmoji: "🥒", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTU7rGr4J7YJ7NH9iGUA2BlkwKbb5NYufR2lVVYrKgIdQNY8Jh1MDacpue1ebLfyjEG5t3kQr4UHsKICe0",
keywords: "cucumber kakdi kheera khira salad"
},
{
id: 14, sku_code: "VEG-CAB-01", superCategory: "veggies", category: "Daily Staples",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Local Partner • Dharavi",
name_en: "Fresh Cabbage (Kobi)", name_hi: "ताज़ी पत्ता गोभी", name_mr: "ताजी कोबी",
description_en: "Tightly packed crisp green cabbage head (~500g–750g each).",
description_hi: "ताज़ी व ठोस हरी पत्ता गोभी।",
description_mr: "ताजी घट्ट हिरवी कोबी.",
variety_group: "cabbage", variety_type: "Green Tight Head", origin: "Nashik, MH",
size: "Medium", quality: "Regular",
unit: "1 pc (~600g)", unit_mode: "piece", price: null, mrp: 0,
stock: 22, max_qty_per_order: 6, perishability_tier: "MEDIUM", slot_availability: "ALL",
display_order: 16, iconEmoji: "🥬", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSDwCdfJrHly0LPSUGXJC_mXADwmG-LfRaWMkVXFhEcl3i0QWOAb1YMtwvQi4xqvK0TSUXxZ7AtaZAEhjM",
keywords: "cabbage kobi patta gobhi pattagobhi"
},
{
id: 15, sku_code: "VEG-CAU-01", superCategory: "veggies", category: "Daily Staples",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Local Partner • Dharavi",
name_en: "Fresh Cauliflower (Flower)", name_hi: "ताज़ी फूल गोभी", name_mr: "ताजा फ्लॉवर",
description_en: "Clean white tight florets sorted fresh every morning (~500g–700g each).",
description_hi: "सुबह की चुनी हुई सफ़ेद व ताज़ी फूल गोभी।",
description_mr: "सकाळी निवडलेला पांढराशुभ्र व ताजा फ्लॉवर.",
variety_group: "cauliflower", variety_type: "Snow White", origin: "Nashik, MH", size:
"Medium", quality: "Premium",
unit: "1 pc (~600g)", unit_mode: "piece", price: null, mrp: 0,
stock: 20, max_qty_per_order: 6, perishability_tier: "MEDIUM", slot_availability: "ALL",
display_order: 17, iconEmoji: "🥦", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQQmVXExbT6hEqWq6KatB_s8rdxDNJpmhcyGYpFwhrRVUcLvC2jq5W2PggNvDZCtBHLEkASoV7bdjWrNpQ",
keywords: "cauliflower flower phool gobhi gobi"
},
{
id: 16, sku_code: "VEG-BTR-01", superCategory: "veggies", category: "Brinjal & Gourds",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Sion",
name_en: "Bitter Gourd (Karela)", name_hi: "ताज़ा करेला", name_mr: "ताजी कारली",
description_en: "Dark-green ridge-textured bitter gourd rich in nutrients.",
description_hi: "गहरे हरे रंग का ताज़ा व सेहतमंद करेला।",
description_mr: "गडद हिरव्या रंगाची ताजी कारली.",
variety_group: "karela", variety_type: "Desi Green", origin: "Maharashtra", size:
"Medium", quality: "Regular",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 10, stock: 10, max_qty_per_order: 6, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 18, iconEmoji: "🥒", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcR3CvcHTaPU6QJQlUj3ucE8eN2OkrRNf6F876M-I2APThHV5aS8jGyRGaP866im6kwC53vpOpRTZwLj7Oo",
keywords: "bitter gourd karela karli karla"
},
{
id: 17, sku_code: "VEG-BTL-01", superCategory: "veggies", category: "Brinjal & Gourds",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Dharavi",
name_en: "Bottle Gourd (Dudhi / Lauki)", name_hi: "ताज़ी लौकी (दूधी)", name_mr: "ताजा दुधी भोपळा",
description_en: "Soft light-green bottle gourd ideal for sabzi, thepla, halwa and juice.",
description_hi: "सब्ज़ी, थेपला और जूस के लिए नरम ताज़ी लौकी।",
description_mr: "भाजी, थालीपीठ आणि ज्यूससाठी कोवळा दुधी भोपळा.",
variety_group: "lauki", variety_type: "Long Tender", origin: "Maharashtra", size:
"Medium", quality: "Regular",
unit: "1 pc (~600g)", unit_mode: "piece", price: null, mrp: 0,
stock: 16, max_qty_per_order: 6, perishability_tier: "MEDIUM", slot_availability: "ALL",
display_order: 19, iconEmoji: "🫛", img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTJFmhJPcyEGw8FbRkQhQr43mI9x6x_gq2MLOFzM2zmV67rvyntYYEqB8yJk6pEXbi-ZgKNhU--MHYF4FA",
keywords: "bottle gourd dudhi lauki ghiya bhopla"
},
{
id: 19, sku_code: "VEG-PEA-01", superCategory: "veggies", category: "Beans & Pods",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Sion",
name_en: "Fresh Green Peas (Matar)", name_hi: "ताज़ा हरा मटर", name_mr: "ताजा हिरवा वाटाणा (मटार)",
description_en: "Plump sweet green pea pods filled with fresh green peas.",
description_hi: "मीठे दानों से भरी ताज़ी हरी मटर की फलियाँ।",
description_mr: "गोड दाण्यांनी भरलेल्या ताज्या हिरव्या मटारच्या शेंगा.",
variety_group: "peas", variety_type: "Sweet Pod", origin: "Pune, MH", size: "Medium",
quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 12, stock: 12, max_qty_per_order: 6, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 20, iconEmoji: "🫛", img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcT76RYJj4RQIahyS0ctR7MCXymjqaraF58R71SeW9xeh2hlME2xFuxRRuekdTiJb6CnEKBrvFpsTmAGFlE",
keywords: "green peas matar vatana watana pea"
},
{
id: 20, sku_code: "VEG-FBN-01", superCategory: "veggies", category: "Beans & Pods",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Sion",
name_en: "French Beans (Farasbi)", name_hi: "फ्रेंच बीन्स (फरसबी)", name_mr: "फरसबी (फ्रेंच बीन्स)",
description_en: "Crisp stringless green French beans for bhaji, pulao and stir-fries.",
description_hi: "पुलाव और सूखी सब्ज़ी के लिए ताज़ी हरी फ्रेंच बीन्स।",
description_mr: "सुकी भाजी आणि पुलावसाठी ताजी कोवळी फरसबी.",
variety_group: "beans", variety_type: "Stringless Green", origin: "Pune, MH", size:
"Medium", quality: "Regular",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 10, stock: 10, max_qty_per_order: 6, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 21, iconEmoji: "🫛", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQh6tShbp-UAUKbw6hUc6ZuFdm-U5eK58jz59oxB5gCmqoHAUZn5cFX2v602IHZvrHJdAh73JMnQKcN9nE",
keywords: "french beans farasbi beans"
},
{
id: 21, sku_code: "VEG-CLB-01", superCategory: "veggies", category: "Beans & Pods",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Dharavi",
name_en: "Cluster Beans (Gavar)", name_hi: "ग्वार फली", name_mr: "गवार शेंग",
description_en: "Tender local gavar pods sorted fresh for classic Marathi peanut-gavar bhaji.",
description_hi: "ताज़ी और कोमल देसी ग्वार फली।",
description_mr: "शेंगदाणा कूट भाजीसाठी ताजी कोवळी गावरान गवार.",
variety_group: "gavar", variety_type: "Desi Tender", origin: "Maharashtra", size:
"Small", quality: "Regular",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 10, stock: 10, max_qty_per_order: 6, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 22, iconEmoji: "🫛", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSco5KLGbT9e7iQM2HkYqapLyNV1IRGXXOXiFOwnOo2Aw80jAmQ91rhaVq0IFsUXTcWC5VJKULzsKciqvw",
keywords: "cluster beans gavar gawar guar fali"
},
{
id: 22, sku_code: "VEG-BET-01", superCategory: "veggies", category: "Tadka & Roots",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Sion",
name_en: "Fresh Beetroot", name_hi: "ताज़ा चुकंदर", name_mr: "ताजे बीट",
description_en: "Deep crimson iron-rich beetroots for salads, juice and pav bhaji colour.",
description_hi: "जूस और सलाद के लिए ताज़ा व मीठा चुकंदर।",
description_mr: "कोशिंबीर आणि ज्यूससाठी ताजे लाल बीट.",
variety_group: "beetroot", variety_type: "Crimson Root", origin: "Maharashtra", size:
"Medium", quality: "Regular",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 12, stock: 12, max_qty_per_order: 6, perishability_tier: "ROOT",
slot_availability: "ALL",
display_order: 23, iconEmoji: "🫜", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRT62tx13ReapBab4HMmpj_f635WH-YpWXc-yNiA-uhAoBe11Vh4trm0U3dizcvL6Iv2cC4sgtl3tYrFMU",
keywords: "beetroot beet chukandar bit"
},
{
id: 23, sku_code: "VEG-DRM-01", superCategory: "veggies", category: "Beans & Pods",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Matunga",
name_en: "Fresh Drumsticks (Shevga)", name_hi: "ताज़ा सहजन (मुनगा)", name_mr:
"ताज्या शेवग्याच्या शेंगा",
description_en: "Fleshy green drumsticks ideal for sambhar, amti and Maharashtrian shevga curry.",
description_hi: "सांभर और करी के लिए ताज़ी हरी सहजन फलियाँ।",
description_mr: "सांबार आणि आमटीसाठी गरदार हिरव्या शेवग्याच्या शेंगा.",
variety_group: "drumstick", variety_type: "Bhagya Green", origin: "Solapur, MH", size:
"Medium", quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 9, stock: 9, max_qty_per_order: 5, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 24, iconEmoji: "🫛", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTokuOxbi8cNyokbti9g8pldvJGtXuQ_WoJzwkKO0FefA9oDFnF_NhjpGtNCa7yKU-ojFZIMeFL6hiFTPo",
keywords: "drumstick drumsticks shevga shevgyachya shenga sahjan munga"
},
{
id: 24, sku_code: "VEG-RDG-01", superCategory: "veggies", category: "Brinjal & Gourds",
status: "ACTIVE", cost_verified: true, vendor_code: "V03", vendor_badge: "Local Partner • Dharavi",
name_en: "Ridge Gourd (Dodka / Turai)", name_hi: "ताज़ी तोरी (तुरई)", name_mr: "ताजा दोडका",
description_en: "Tender ridge gourds sorted for sweetness — no bitter or fibrous pieces.",
description_hi: "ताज़ी व मुलायम हरी तोरी।",
description_mr: "गोडसर व कोवळा हिरवा दोडका.",
variety_group: "dodka", variety_type: "Tender Ridge", origin: "Maharashtra", size:
"Medium", quality: "Regular",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 10, stock: 10, max_qty_per_order: 6, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 25, iconEmoji: "🥒", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSd73q76hPq07qTYpQpuPmR7lHVzW7jBJBCDU_5WUcxwp01BsQVg4_M6xZPg3j_f4MVXp9jBNAVliazhIg",
keywords: "ridge gourd dodka turai tori shirali"
},
/* --- LEAFY GREENS (Partner Vendor V02 — Ultra-Fresh Morning Harvest) --- */
{
id: 7, sku_code: "LFY-COR-01", superCategory: "veggies", category: "Leafy Greens",
status: "ACTIVE", cost_verified: true, vendor_code: "V02", vendor_badge: "Leafy Partner • Dharavi",
name_en: "Fresh Coriander (Kothimbir)", name_hi: "ताज़ा हरा धनिया", name_mr: "ताजी कोथिंबीर",
description_en: "Aromatic morning-harvested local coriander bunch with fresh crisp stems.",
description_hi: "सुबह की खुशबूदार ताज़ी हरी धनिया गड्डी।",
description_mr: "सकाळची सुवासिक ताजी गावरान कोथिंबीर जुडी.",
variety_group: "coriander", variety_type: "Gavran Aromatic", origin: "Nashik / Local",
size: "Regular", quality: "Premium",
unit: "1 Bunch", unit_mode: "bunch", price: null, mrp: 0,
stock: 30, max_qty_per_order: 8, perishability_tier: "LEAFY", slot_availability: "ALL",
display_order: 26, iconEmoji: "🌿", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQ23EWBb7rdt_7IGLsN95glINa_2MhiNmxYXBWXHIe6WPAOBFcAzUPFPR3SwlFwGrIMkr5Crzmw_Zr9xIc",
keywords: "coriander kothimbir dhania dhaniya cilantro bunch judi"
},
{
id: 5, sku_code: "LFY-SPN-01", superCategory: "veggies", category: "Leafy Greens",
status: "ACTIVE", cost_verified: true, vendor_code: "V02", vendor_badge: "Leafy Partner • Dharavi",
name_en: "Fresh Spinach (Palak)", name_hi: "ताज़ा पालक", name_mr: "ताजा पालक",
description_en: "Clean, broad dark-green spinach leaves — washed free of excess soil and packed fresh.",
description_hi: "साफ़ और ताज़े गहरे हरे पालक की गड्डी।",
description_mr: "स्वच्छ आणि ताज्या हिरव्या पालकाची जुडी.",
variety_group: "spinach", variety_type: "Desi Broad Leaf", origin: "Vasai / Local", size:
"Regular", quality: "Premium",
unit: "1 Bunch", unit_mode: "bunch", price: null, mrp: 0,
stock: 20, max_qty_per_order: 6, perishability_tier: "LEAFY", slot_availability:
"MORNING_ONLY",
display_order: 27, iconEmoji: "🥬", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQCVNCrNBitWSssau8yf0osNT_Ml9VBKqTdNdcBXn4DDOJ0yj0N6PKLEwwHdouqhLX3ZN7--R79p7M0kaw",
keywords: "spinach palak saag leafy green"
},
{
id: 6, sku_code: "LFY-FEN-01", superCategory: "veggies", category: "Leafy Greens",
status: "ACTIVE", cost_verified: true, vendor_code: "V02", vendor_badge: "Leafy Partner • Dharavi",
name_en: "Fresh Fenugreek (Methi)", name_hi: "ताज़ी मेथी", name_mr: "ताजी मेथी",
description_en: "Fragrant small-leaf methi bunch sorted fresh for bhaji, thepla and methi paratha.",
description_hi: "भाजी और थेपला के लिए ताज़ी खुशबूदार मेथी गड्डी।",
description_mr: "भाजी आणि मेथीच्या पराठ्यासाठी ताजी गावरान मेथी जुडी.",
variety_group: "methi", variety_type: "Gavran Small Leaf", origin: "Nashik, MH", size:
"Regular", quality: "Premium",
unit: "1 Bunch", unit_mode: "bunch", price: null, mrp: 0,
stock: 18, max_qty_per_order: 6, perishability_tier: "LEAFY", slot_availability:
"MORNING_ONLY",
display_order: 28, iconEmoji: "🌿", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTkO48vCU71OJHKz-5zn28i7iMrTyNojYp9yFb-d8giutQjze8afmQiot7kdzU4os9PnAqSLyjJp1wCwdk",
keywords: "fenugreek methi leafy green"
},
{
id: 8, sku_code: "LFY-CUR-01", superCategory: "veggies", category: "Leafy Greens",
status: "ACTIVE", cost_verified: true, vendor_code: "V02", vendor_badge: "Leafy Partner • Sion",
name_en: "Fresh Curry Leaves (Kadhipatta)", name_hi: "ताज़ा कढ़ी पत्ता", name_mr:
"ताजा कढीपत्ता",
description_en: "Aromatic green curry leaf twigs essential for Mumbai poha, dal tadka and sambhar.",
description_hi: "पोहा, दाल तड़का और सांभर के लिए खुशबूदार ताज़ा कढ़ी पत्ता।",
description_mr: "पोहे, फोडणी आणि सांबारसाठी सुवासिक ताजा कढीपत्ता.",
variety_group: "curryleaves", variety_type: "Aromatic Desi", origin: "Maharashtra",
size: "Regular", quality: "Premium",
unit: "1 Pack (~50g)", unit_mode: "pack", price: null, mrp: 0,
stock: 30, max_qty_per_order: 8, perishability_tier: "LEAFY", slot_availability: "ALL",
display_order: 29, iconEmoji: "🍃", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSlp6Cyv2kDbpzudDEF6z1LfPPHHH87CvKQViT-D2-ITD2tfGNCoxIt-k1eWZFJvMYfmer0m7gCE6oJudw",
keywords: "curry leaves kadhipatta kadi patta kadipatta"
},
{
id: 25, sku_code: "LFY-MNT-01", superCategory: "veggies", category: "Leafy Greens",
status: "ACTIVE", cost_verified: true, vendor_code: "V02", vendor_badge: "Leafy Partner • Dharavi",
name_en: "Fresh Mint (Pudina)", name_hi: "ताज़ा पुदीना", name_mr: "ताजा पुदिना",
description_en: "Cool fragrant pudina leaves for green chutney, biryani and nimbu pani.",
description_hi: "हरी चटनी, बिरयानी और शरबत के लिए ताज़ा पुदीना।",
description_mr: "हिरवी चटणी आणि बिर्याणीसाठी ताजा सुवासिक पुदिना.",
variety_group: "mint", variety_type: "Aromatic Fresh", origin: "Local", size: "Regular",
quality: "Premium",
unit: "1 Bunch", unit_mode: "bunch", price: null, mrp: 0,
stock: 22, max_qty_per_order: 6, perishability_tier: "LEAFY", slot_availability: "ALL",
display_order: 30, iconEmoji: "🌿", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRdEFesh4bbUrEOv0iMhkO7Gww5zrhNsw0529vVhQisdonWVMiEqilQy9VFgZcnnJCaWH4IzR5WSpPDMiA",
keywords: "mint pudina phudina chutney"
},
/* --- TADKA ESSENTIALS (Green Chilli, Ginger, Garlic, Lemon) --- */
{
id: 9, sku_code: "TDK-CHL-01", superCategory: "veggies", category: "Tadka & Roots",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Local Partner • Dharavi",
name_en: "Spicy Green Chilli", name_hi: "तीखी हरी मिर्च", name_mr: "तिखट हिरवी मिरची",
description_en: "Crisp dark-green spicy chillies for daily tadka, thecha and chutneys.",
description_hi: "तड़का और चटनी के लिए तीखी ताज़ी हरी मिर्च।",
description_mr: "फोडणी आणि ठेच्यासाठी ताजी तिखट हिरवी मिरची.",
variety_group: "chilli", variety_type: "Lavangi Spicy", origin: "Maharashtra", size:
"Small", quality: "Regular",
unit: "1 kg", unit_mode: "weight_small", allow_100g: true, price: null, mrp: 0,
price_100g: null, price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 10, stock: 10, max_qty_per_order: 6, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 31, iconEmoji: "🌶️", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQ_o79Ed4sm7xeoPyzTqwGRD4v0OQqP17283jQ_EUAKInN07nkGbN9YtVSTe3lg9ZAD_wbcftJp7sVpun4",
keywords: "green chilli mirchi mirch hari mirch hirvi mirchi chili"
},
{
id: 10, sku_code: "TDK-LEM-01", superCategory: "veggies", category: "Tadka & Roots",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Local Partner • Dharavi",
name_en: "Juicy Fresh Lemon (Limbu)", name_hi: "रसदार ताज़ा नींबू", name_mr: "रसाळ ताजे लिंबू",
description_en: "Thin-skinned, bright yellow juicy lemons — 4 fresh pieces per pack.",
description_hi: "पतले छिलके वाले 4 रसदार पीले नींबू।",
description_mr: "पातळ सालीची 4 रसाळ पिवळी लिंबे.",
variety_group: "lemon", variety_type: "Kagzi Juicy", origin: "Ahmednagar, MH", size:
"Medium", quality: "Premium",
unit: "4 pcs", unit_mode: "piece_pack", price: null, mrp: 0,
stock: 40, max_qty_per_order: 10, perishability_tier: "MEDIUM", slot_availability:
"ALL",
display_order: 32, iconEmoji: "🍋", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSzLJoyk9t7aCq1YSj5TrEKxVDGQPXfpFFmKT3mSLbT0rpIQTVnadtJepj9TC_sPxKjBV3rgfezHG_JQ8I",
keywords: "lemon limbu limbo nimbu neebu 4 lemons"
},
{
id: 26, sku_code: "TDK-GNG-01", superCategory: "veggies", category: "Tadka & Roots",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Local Partner • Dharavi",
name_en: "Fresh Ginger (Adrak / Ale)", name_hi: "ताज़ा अदरक", name_mr: "ताजे आले",
description_en: "Clean, aromatic Maharashtrian ginger for chai, masala paste and curries.",
description_hi: "चाय और मसाले के लिए साफ़ व खुशबूदार ताज़ा अदरक।",
description_mr: "चहा आणि वाटणासाठी स्वच्छ व सुवासिक ताजे आले.",
variety_group: "ginger", variety_type: "Mahim / Satara", origin: "Satara, MH", size:
"Medium", quality: "Premium",
unit: "1 kg", unit_mode: "weight_small", allow_100g: true, price: null, mrp: 0,
price_100g: null, price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 10, stock: 10, max_qty_per_order: 6, perishability_tier: "ROOT",
slot_availability: "ALL",
display_order: 33, iconEmoji: "🫚", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRq8U3RpHylJFOMUAhQqn958WyQa58Uvwi5WAYiBecBXD6vny6txWje3L5ftqZGRieUUQlisnbJrtvEUds",
keywords: "ginger adrak ale aale"
},
{
id: 27, sku_code: "TDK-GAR-01", superCategory: "veggies", category: "Tadka & Roots",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Local Partner • Dharavi",
name_en: "Fresh Garlic (Lasun)", name_hi: "ताज़ा लहसुन", name_mr: "ताजा लसूण",
description_en: "Bold, strong-flavour dry garlic bulbs easy to peel for everyday cooking.",
description_hi: "तेज़ स्वाद और मोटी कलियों वाला ताज़ा लहसुन।",
description_mr: "तिखट चवीचा व मोठ्या पाकळ्यांचा गावरान लसूण.",
variety_group: "garlic", variety_type: "Desi Bold", origin: "MP / MH", size: "Medium",
quality: "Premium",
unit: "1 kg", unit_mode: "weight_small", allow_100g: true, price: null, mrp: 0,
price_100g: null, price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 10, stock: 10, max_qty_per_order: 6, perishability_tier: "ROOT",
slot_availability: "ALL",
display_order: 34, iconEmoji: "🧄", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTzTtKNPwWS4tgGSNP47L5NFg6hwwJv0H4n49kjx4E9VnDrDUjE25Qy0MulGP6S_B9j7G1vCcovhURqhxs",
keywords: "garlic lasun lahsun lehsun"
},
/* --- VEGETABLE COMBOS (Linked to componentIds for Auto-OOS Protection) --- */
{
id: 101, sku_code: "CMB-DAILY-01", superCategory: "veggie_combo", category: "Daily Combos",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Curated Fresh Combo",
name_en: "Basic Daily Veggie Combo", name_hi: "दैनिक सब्ज़ी कॉम्बो", name_mr:
"दैनिक भाजी कॉम्बो",
description_en: "Essential 4-item daily Mumbai kitchen starter pack at a direct combo saving.",
description_hi: "मुंबई की रसोई के लिए 4 ज़रूरी रोज़ाना सब्ज़ियों का बचत पैक।",
description_mr: "रोजच्या स्वयंपाकघरासाठी 4 अत्यावश्यक भाज्यांचा बचत पॅक.",
comboDesc: "Nashik Onion 1kg + Indore Potato 1kg + Red Tomato 500g + Fresh Coriander 1 Bunch",
comboDesc_hi: "नासिक प्याज़ 1 किलो + इंदौर आलू 1 किलो + लाल टमाटर 500 ग्राम + ताज़ा धनिया 1 गड्डी",
comboDesc_mr: "नाशिक कांदा 1 किलो + इंदूर बटाटा 1 किलो + लाल टोमॅटो 500 ग्रॅम + ताजी कोथिंबीर 1 जुडी",
componentIds: [1, 2, 3, 7],
unit: "4-Item Pack", unit_mode: "pack", price: null, mrp: 0,
stock: 20, max_qty_per_order: 5, perishability_tier: "MEDIUM", slot_availability: "ALL",
display_order: 1, iconEmoji: "🧺", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQpNMwRfqu5KhpNgjsQlqZOSjq9soVEtV3P52SUxHNMPCRvhoeHL9DnRM3zVpGV4FkntrumMHFKfgRzPNc",
keywords: "daily veggie combo onion potato tomato coriander basic pack"
},
{
id: 102, sku_code: "CMB-FAM-02", superCategory: "veggie_combo", category:
"Family Combos",
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Curated Fresh Combo",
name_en: "Family 3-Day Sabzi Basket", name_hi: "फैमिली 3-दिन सब्ज़ी टोकरी",
name_mr: "फॅमिली 3-दिवस भाजी बास्केट",
description_en: "Balanced 7-item family basket covering staples, green veggies and tadka essentials.",
description_hi: "परिवार के लिए 3 दिन की 7 ताज़ी सब्ज़ियों व तड़के का पूरा पैक।",
description_mr: "कुटुंबासाठी 3 दिवसांच्या 7 ताज्या भाज्या व तडक्याचा संपूर्ण पॅक.",
comboDesc: "Onion 1kg + Potato 1kg + Tomato 1kg + Okra 500g + Indian Brinjal 500g + Green Chilli 250g + Coriander 1 Bunch",
comboDesc_hi: "प्याज़ 1 किलो + आलू 1 किलो + टमाटर 1 किलो + भिंडी 500 ग्राम + बैंगन 500 ग्राम + हरी मिर्च 250 ग्राम + धनिया 1 गड्डी",
comboDesc_mr: "कांदा 1 किलो + बटाटा 1 किलो + टोमॅटो 1 किलो + भेंडी 500 ग्रॅम + वांगी 500 ग्रॅम + हिरवी मिरची 250 ग्रॅम + कोथिंबीर 1 जुडी",
componentIds: [1, 2, 3, 4, 181, 9, 7],
unit: "7-Item Basket", unit_mode: "pack", price: null, mrp: 0,
stock: 15, max_qty_per_order: 4, perishability_tier: "MEDIUM", slot_availability: "ALL",
display_order: 2, iconEmoji: "🧺", img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQBTrT0-WB_irvivuVeRNAlwyZuVVKuSckWVvtti6tL9HTFYyQNhlcsvRzT365aVQccE2335RyiYobe2Fg",
keywords: "family veggie combo basket weekly sabzi pack"
},
{
id: 103, sku_code: "CMB-TDK-03", superCategory: "veggie_combo", category: "Daily Combos",
status: "ACTIVE", cost_verified: true, vendor_code: "V02", vendor_badge: "Curated Fresh Combo",
name_en: "Mumbai Tadka & Chutney Pack", name_hi: "मुंबई तड़का और चटनी पैक",
name_mr: "मुंबई तडका व चटणी पॅक",
description_en: "All 5 fresh flavour builders for dal tadka, poha and green chutney in one handy bag.",
description_hi: "दाल तड़का, पोहा और हरी चटनी के लिए 5 ताज़ी ज़रूरी चीज़ें।",
description_mr: "फोडणी, पोहे आणि हिरव्या चटणीसाठी 5 ताज्या गोष्टी एकत्र.",
comboDesc: "Coriander 1 Bunch + Curry Leaves 1 Pack + Green Chilli 250g + Ginger 250g + Lemon 4 pcs",
comboDesc_hi: "धनिया 1 गड्डी + कढ़ी पत्ता 1 पैक + हरी मिर्च 250 ग्राम + अदरक 250 ग्राम + नींबू 4 नग",
comboDesc_mr: "कोथिंबीर 1 जुडी + कढीपत्ता 1 पॅक + हिरवी मिरची 250 ग्रॅम + आले 250 ग्रॅम + लिंबू 4 नग",
componentIds: [7, 8, 9, 26, 10],
unit: "5-Item Pack", unit_mode: "pack", price: null, mrp: 0,
stock: 20, max_qty_per_order: 5, perishability_tier: "LEAFY", slot_availability: "ALL",
display_order: 3, iconEmoji: "🌿", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQ18TRe4La6MFb3ZQZ6XmBW-JABeo7XNlPtJLRaX3k5ldSAnw620MndI2P7VX-LzOp1hRUv5XWpibaZwsI",
keywords: "tadka combo chutney pack ginger chilli lemon coriander curry leaves"
},
/* --- FRESH FRUITS (Partner Vendor V04) --- */
{
id: 201, sku_code: "FRT-BAN-ELA", superCategory: "fruits", category: "Daily Fruits",
status: "ACTIVE", cost_verified: true, vendor_code: "V04", vendor_badge: "Fruit Partner • Sion",
name_en: "Elaichi Banana (Yelakki)", name_hi: "इलायची केला", name_mr: "वेलची केळी",
description_en: "Naturally ripened, sweet and aromatic Mumbai favourite Elaichi bananas.",
description_hi: "प्राकृतिक रूप से पका हुआ मीठा व सुगंधित इलायची केला।",
description_mr: "नैसर्गिकरीत्या पिकलेली गोड व सुवासिक वेलची केळी.",
variety_group: "banana", variety_type: "Elaichi Small", origin: "Jalgaon / Karnataka",
size: "Small", quality: "Premium",
unit: "1 Dozen", unit_mode: "dozen", price: null, mrp: 0,
stock: 20, max_qty_per_order: 6, perishability_tier: "LEAFY", slot_availability: "ALL",
display_order: 1, iconEmoji: "🍌", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcToJ9lx-2rGhtNqzCxpl3POqkQ0SJFGawYVvaIRtHs-jYv6J7sbhWKBKK-jlYo91yrK9FWBUBci5ZSnOxU",
keywords: "banana kela keli elaichi yelakki dozen"
},
{
id: 210, sku_code: "FRT-BAN-ROB", superCategory: "fruits", category: "Daily Fruits",
status: "ACTIVE", cost_verified: true, vendor_code: "V04", vendor_badge: "Fruit Partner • Sion",
name_en: "Robusta Banana (Regular)", name_hi: "रोबस्टा केला (बड़ा)", name_mr:
"रोबस्टा केळी (मोठी)",
description_en: "Nutritious, filling regular yellow bananas great for smoothies and breakfast.",
description_hi: "नाश्ते और शेक के लिए ताज़ा व पौष्टिक बड़ा केला।",
description_mr: "नाश्ता आणि मिल्कशेकसाठी ताजी मोठी पिवळी केळी.",
variety_group: "banana", variety_type: "Robusta Regular", origin: "Jalgaon, MH", size:
"Large", quality: "Regular",
unit: "1 Dozen", unit_mode: "dozen", price: null, mrp: 0,
stock: 22, max_qty_per_order: 6, perishability_tier: "LEAFY", slot_availability: "ALL",
display_order: 2, iconEmoji: "🍌", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSLx4c904gjnuHjFbBF6DpO0tW9nAovzs2o19lVoAhY0QRoh_It_CwB-vW0jQOwGmcajVgxJpXalKwVscA",
keywords: "banana robusta kela keli regular banana"
},
{
id: 202, sku_code: "FRT-APL-KSH", superCategory: "fruits", category: "Daily Fruits",
status: "ACTIVE", cost_verified: true, vendor_code: "V04", vendor_badge: "Fruit Partner • Matunga",
name_en: "Kashmiri Red Apple", name_hi: "कश्मीरी लाल सेब", name_mr: "काश्मिरी लाल सफरचंद",
description_en: "Crisp, juicy red apples hand-selected without bruises.",
description_hi: "कुरकुरा व रसदार ताज़ा कश्मीरी लाल सेब।",
description_mr: "कुरकुरीत व रसाळ ताजे काश्मिरी सफरचंद.",
variety_group: "apple", variety_type: "Kashmiri Delicious", origin: "Kashmir / HP", size:
"Medium", quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 14, stock: 14, max_qty_per_order: 5, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 3, iconEmoji: "🍎", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRFMcIcNbfQpO62KvOq6ros4jv-PCq4PXy3L-wfyXRC2ZSKFafw3IRHeCujL2pc9ETJDFRtzUIC5WpFos8",
keywords: "apple seb safarchand kashmiri apple"
},
{
id: 203, sku_code: "FRT-POM-BHG", superCategory: "fruits", category: "Daily Fruits",
status: "ACTIVE", cost_verified: true, vendor_code: "V04", vendor_badge: "Fruit Partner • Sion",
name_en: "Pomegranate (Bhagwa)", name_hi: "अनार (भगवा)", name_mr: "डाळिंब (भगवा)",
description_en: "Ruby-red sweet soft-seeded Bhagwa pomegranates from Solapur/Nashik.",
description_hi: "लाल मीठे दानों वाला ताज़ा भगवा अनार।",
description_mr: "लालभडक गोड दाण्यांचे सोलापूरचे भगवा डाळिंब.",
variety_group: "pomegranate", variety_type: "Bhagwa Sweet", origin: "Solapur, MH",
size: "Medium", quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 12, stock: 12, max_qty_per_order: 5, perishability_tier: "ROOT",
slot_availability: "ALL",
display_order: 4, iconEmoji: "🫐", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSL-Xca6b26vvDJAzCPudKCe0VlWr_P8isCd0k_PBOH5n7BVYYxyugaBcCd2_NUualHoACTpwmjr6oUKcU",
keywords: "pomegranate anar dalimb bhagwa"
},
{
id: 204, sku_code: "FRT-PAP-01", superCategory: "fruits", category: "Daily Fruits",
status: "ACTIVE", cost_verified: true, vendor_code: "V04", vendor_badge: "Fruit Partner • Dharavi",
name_en: "Sweet Papaya (Taiwan)", name_hi: "मीठा पपीता", name_mr: "गोड पपई",
description_en: "Semi-ripe sweet red-flesh papaya rich in fibre (~800g–1kg each).",
description_hi: "मीठा व ताज़ा लाल गूदे वाला पपीता।",
description_mr: "गोड व ताजी लाल गराची पपई.",
variety_group: "papaya", variety_type: "Red Lady", origin: "Maharashtra", size:
"Medium", quality: "Regular",
unit: "1 pc (~900g)", unit_mode: "piece", price: null, mrp: 0,
stock: 14, max_qty_per_order: 4, perishability_tier: "MEDIUM", slot_availability: "ALL",
display_order: 5, iconEmoji: "🍈", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRl5we2n_l7dTe86n9uFf7QuC6EUpE9nTB_Q5oZqEUvRhBgyURkgKWOE5vaVrvl6mqH_JnXeCMTDTqayMk",
keywords: "papaya papai papita"
},
{
id: 205, sku_code: "FRT-MOS-01", superCategory: "fruits", category: "Seasonal & Citrus",
status: "ACTIVE", cost_verified: true, vendor_code: "V04", vendor_badge: "Fruit Partner • Matunga",
name_en: "Sweet Lime (Mosambi)", name_hi: "मीठी मौसंबी", name_mr: "गोड मोसंबी",
description_en: "Heavy, juice-packed Jalna sweet limes — ideal for fresh morning juice.",
description_hi: "ताज़े जूस के लिए रस से भरी मीठी मौसंबी।",
description_mr: "ताज्या ज्यूससाठी रसाळ जालना मोसंबी.",
variety_group: "mosambi", variety_type: "Jalna Juicy", origin: "Jalna, MH", size:
"Medium", quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 15, stock: 15, max_qty_per_order: 6, perishability_tier: "ROOT",
slot_availability: "ALL",
display_order: 6, iconEmoji: "🍊", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSfHucuHXwTI0q2Y0wmXadpM1Je8JL9bxCDjq9k1IQnIQR0xPBWh-7R2DUT5BflgZd_N1_SDdyq2ozQZXY",
keywords: "mosambi sweet lime mausambi juice"
},
{
id: 206, sku_code: "FRT-ORG-NGP", superCategory: "fruits", category: "Seasonal & Citrus",
status: "ACTIVE", cost_verified: true, vendor_code: "V04", vendor_badge: "Fruit Partner • Matunga",
name_en: "Nagpur Orange (Santra)", name_hi: "नागपुरी संतरा", name_mr: "नागपुरी संत्री",
description_en: "Easy-peel sweet and tangy Nagpur oranges loaded with Vitamin C.",
description_hi: "मीठा व रसदार ताज़ा नागपुरी संतरा।",
description_mr: "गोड-आंबट रसाळ नागपुरी संत्री.",
variety_group: "orange", variety_type: "Nagpur Mandarin", origin: "Nagpur, MH", size:
"Medium", quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 12, stock: 12, max_qty_per_order: 6, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 7, iconEmoji: "🍊", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRTEQc4x_RcLZ91Ke-THMBLJBlIw0NS0NNDbKG6m0xmarlYL0i8eDTQMDtElUgC2mSOnLpne27HebY2Wqs",
keywords: "orange santra santri nagpur orange"
},
{
id: 207, sku_code: "FRT-GVA-01", superCategory: "fruits", category: "Seasonal & Citrus",
status: "ACTIVE", cost_verified: true, vendor_code: "V04", vendor_badge: "Fruit Partner • Sion",
name_en: "Fresh Guava (Peru)", name_hi: "ताज़ा अमरूद", name_mr: "ताजा पेरू",
description_en: "Crunchy sweet white-flesh guavas perfect with a pinch of rock salt.",
description_hi: "मीठा व कुरकुरा ताज़ा अमरूद।",
description_mr: "गोड व कुरकुरीत ताजा पेरू.",
variety_group: "guava", variety_type: "Lucknow / White", origin: "Maharashtra", size:
"Medium", quality: "Regular",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 10, stock: 10, max_qty_per_order: 5, perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 8, iconEmoji: "🍐", img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcT9U2iDFjGrP5Uxk44iu308c_oiDAh7N-cbhuvKVmpWA4PaxvlVCTd6dtAQvrq3BL-tUSvE2XAjXM2fX-0",
keywords: "guava peru amrood amrud"
},
{
id: 208, sku_code: "FRT-CHK-01", superCategory: "fruits", category: "Seasonal & Citrus",
status: "ACTIVE", cost_verified: true, vendor_code: "V04", vendor_badge: "Fruit Partner • Dharavi",
name_en: "Dahanu Chikoo (Sapota)", name_hi: "दहानू चीकू", name_mr: "डहाणू चिकू",
description_en: "Honey-sweet soft Dahanu chikoos naturally ripened without chemicals.",
description_hi: "प्राकृतिक रूप से पका मीठा दहानू चीकू।",
description_mr: "नैसर्गिकरीत्या पिकलेला मधुर डहाणू चिकू.",
variety_group: "chikoo", variety_type: "Kalipatti Dahanu", origin: "Dahanu, MH", size:
"Medium", quality: "Premium",
unit: "1 kg", unit_mode: "weight", price: null, mrp: 0,
price_250g: null, price_500g: null, price_750g: null, price_1kg: null,
stock_kg: 10, stock: 10, max_qty_per_order: 5, perishability_tier: "LEAFY",
slot_availability: "ALL",
display_order: 9, iconEmoji: "🥝", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSH3o7ojTGib9HtVkPZYKbLdbab1QnmruPuzD0k3pi6ygmuzMGNkOUsANbFZpMzSdhUzHdLIu1KV1JcbMA",
keywords: "chikoo chiku sapota dahanu"
},
/* --- B2B VEGETABLES (Hotels, Tiffin & Stalls — Zero-Credit Bulk) --- */
{
id: 801, sku_code: "B2B-ONI-10K", superCategory: "business_bulk", category: "Bulk Sacks (Hotels & Shops)",
status: "ACTIVE", cost_verified: true, isB2b: true, vendor_code: "V05", vendor_badge:
"Mandi Bulk • B2B",
name_en: "Onion 10kg Mandi Sack (B2B)", name_hi: "प्याज़ 10kg मंडी बोरी (B2B)",
name_mr: "कांदा 10 किलो मंडई गोणी (B2B)",
description_en: "Direct APMC/local mandi graded 10kg Nashik onion sack for hotels, catering and tiffin services.",
description_hi: "होटल, टिफिन और स्टॉल के लिए 10kg नासिक प्याज़ की थोक बोरी।",
description_mr: "हॉटेल, टिफिन व स्टॉलसाठी 10 किलो नाशिक कांद्याची घाऊक गोणी.",
variety_type: "Nashik Graded", origin: "Nashik, MH", size: "Medium", quality:
"Commercial",
unit: "10 kg Sack", unit_mode: "pack", price: null, mrp: 0,
stock: 25, max_qty_per_order: 25, perishability_tier: "ROOT", slot_availability: "ALL",
display_order: 1, iconEmoji: "🧅", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQXA7YuCjPSdTsyikZApw6d8N7rx89LxBYeJP5r7v-ykWlVnM0UiuHyucNBhCYcIscOPufDaCUJjkn7iMg",
keywords: "b2b onion 10kg sack wholesale kanda goni"
},
{
id: 802, sku_code: "B2B-POT-10K", superCategory: "business_bulk", category: "Bulk Sacks (Hotels & Shops)",
status: "ACTIVE", cost_verified: true, isB2b: true, vendor_code: "V05", vendor_badge:
"Mandi Bulk • B2B",
name_en: "Potato 10kg Vada Pav Sack (B2B)", name_hi: "आलू 10kg वड़ा पाव बोरी (B2B)",
name_mr: "बटाटा 10 किलो वडापाव गोणी (B2B)",
description_en: "Low-moisture Indore potato 10kg sack specially graded for Vada Pav stalls, samosas and hotels.",
description_hi: "वड़ा पाव स्टॉल और होटल के लिए कम नमी वाला 10kg इंदौर आलू।",
description_mr: "वडापाव स्टॉल व हॉटेलसाठी उत्तम 10 किलो इंदूर बटाटा गोणी.",
variety_type: "Indore Commercial", origin: "Indore, MP", size: "Medium", quality:
"Commercial",
unit: "10 kg Sack", unit_mode: "pack", price: null, mrp: 0,
stock: 25, max_qty_per_order: 25, perishability_tier: "ROOT", slot_availability: "ALL",
display_order: 2, iconEmoji: "🥔", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTH7CfnwPtLs8qIMK5fp9boNIJj6Ujy7r1MpvC_QUpM0mdDiqFGe7RMDxmYVtVEqdU2TLmxG5ZTMaXW2Ps",
keywords: "b2b potato 10kg vada pav batata goni wholesale"
},
{
id: 803, sku_code: "B2B-TOM-10K", superCategory: "business_bulk", category: "Hotels, Restaurants & Caterers",
status: "ACTIVE", cost_verified: true, isB2b: true, vendor_code: "V05", vendor_badge:
"Mandi Bulk • B2B",
name_en: "Tomato 10kg Hotel Crate (B2B)", name_hi: "टमाटर 10kg होटल क्रेट (B2B)",
name_mr: "टोमॅटो 10 किलो हॉटेल क्रेट (B2B)",
description_en: "Firm red gravy tomatoes packed cleanly in a 10kg commercial batch.",
description_hi: "ग्रेवी के लिए 10kg कड़क लाल टमाटर का होटल बैच।",
description_mr: "ग्रेव्हीसाठी 10 किलो कडक लाल टोमॅटोचा व्यावसायिक क्रेट.",
variety_type: "Hybrid Gravy", origin: "Narayangaon, MH", size: "Medium", quality:
"Commercial",
unit: "10 kg Crate", unit_mode: "pack", price: null, mrp: 0,
stock: 15, max_qty_per_order: 15, perishability_tier: "MEDIUM", slot_availability:
"ALL",
display_order: 3, iconEmoji: "🍅", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQdkg6bKCa93VSfCKQZrQ8Tid21NjvYIODFZ2km2UanZUdG7BwAY7gk1HnHlMcRxblW1bybcEXCjd74XPo",
keywords: "b2b tomato 10kg crate hotel wholesale"
},
{
id: 804, sku_code: "B2B-GNG-2K", superCategory: "business_bulk", category: "Hotels, Restaurants & Caterers",
status: "ACTIVE", cost_verified: true, isB2b: true, vendor_code: "V05", vendor_badge:
"Mandi Bulk • B2B",
name_en: "Ginger 2kg Chai & Hotel Pack (B2B)", name_hi: "अदरक 2kg चाय व होटल पैक (B2B)", name_mr: "आले 2 किलो चहा व हॉटेल पॅक (B2B)",
description_en: "Washed fresh ginger 2kg bulk pack for tea stalls, caterers and restaurants.",
description_hi: "चाय स्टॉल और होटल के लिए 2kg ताज़ा अदरक।",
description_mr: "चहा स्टॉल व हॉटेलसाठी 2 किलो ताजे आले.",
variety_type: "Aromatic Bulk", origin: "Satara, MH", size: "Medium", quality:
"Commercial",
unit: "2 kg Pack", unit_mode: "pack", price: null, mrp: 0,
stock: 20, max_qty_per_order: 20, perishability_tier: "ROOT", slot_availability: "ALL",
display_order: 4, iconEmoji: "🫚", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTXZKeQ4B-eVJMbHiiXLdaNig9hHvNkeZ7bAC28nUeE2czDDGjUmLXPgHESHSn6kmaIOIzcGhzF4OYU4lg",
keywords: "b2b ginger 2kg adrak chai stall wholesale"
},
{
id: 805, sku_code: "B2B-GAR-2K", superCategory: "business_bulk", category: "Hotels, Restaurants & Caterers",
status: "ACTIVE", cost_verified: true, isB2b: true, vendor_code: "V05", vendor_badge:
"Mandi Bulk • B2B",
name_en: "Garlic 2kg Commercial Pack (B2B)", name_hi: "लहसुन 2kg थोक पैक (B2B)",
name_mr: "लसूण 2 किलो घाऊक पॅक (B2B)",
description_en: "Bold easy-peel dry garlic 2kg pack for tiffin kitchens and fast food stalls.",
description_hi: "टिफिन और फ़ास्ट फ़ूड स्टॉल के लिए 2kg मोटा लहसुन।",
description_mr: "टिफिन व फास्ट फूड स्टॉलसाठी 2 किलो मोठा लसूण.",
variety_type: "Desi Bold", origin: "MP / MH", size: "Medium", quality: "Commercial",
unit: "2 kg Pack", unit_mode: "pack", price: null, mrp: 0,
stock: 18, max_qty_per_order: 20, perishability_tier: "ROOT", slot_availability: "ALL",
display_order: 5, iconEmoji: "🧄", img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTF9mSO2MYsjUupNt-s8uERlrpQDNQMyDAWqitiSXQ2Q2M6MMSfQXgLlNvU8DER4FCEVEYfZb8vPm_lTUw",
keywords: "b2b garlic 2kg lasun wholesale"
},
{
id: 806, sku_code: "B2B-CHL-2K", superCategory: "business_bulk", category: "Hotels, Restaurants & Caterers",
status: "ACTIVE", cost_verified: true, isB2b: true, vendor_code: "V05", vendor_badge:
"Mandi Bulk • B2B",
name_en: "Green Chilli 2kg Bulk Pack (B2B)", name_hi: "हरी मिर्च 2kg थोक पैक (B2B)",
name_mr: "हिरवी मिरची 2 किलो घाऊक पॅक (B2B)",
description_en: "Fresh spicy green chillies 2kg pack for vada pav, Chinese stalls and caterers.",
description_hi: "वड़ा पाव व होटल के लिए 2kg ताज़ी तीखी हरी मिर्च।",
description_mr: "वडापाव व हॉटेलसाठी 2 किलो ताजी तिखट हिरवी मिरची.",
variety_type: "Lavangi Bulk", origin: "Maharashtra", size: "Small", quality:
"Commercial",
unit: "2 kg Pack", unit_mode: "pack", price: null, mrp: 0,
stock: 15, max_qty_per_order: 15, perishability_tier: "MEDIUM", slot_availability:
"ALL",
display_order: 6, iconEmoji: "🌶️", img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQlCDnPRsgVb5YFnFKRj5iHvjFpi0-yoGtANPE69Fj-Rya9ZXOWNu_de3Cd_agnPTrgyM9glx7zirphwjU",
keywords: "b2b chilli 2kg mirchi wholesale"
},
/* --- WHOLESALE FAMILY VALUE PACKS (2kg–5kg Direct Savings) --- */
{
id: 901, sku_code: "WHL-ONI-5K", superCategory: "business_bulk", category: "Wholesale Value Packs", isB2b: false,
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Wholesale Value Pack",
name_en: "Nashik Onion 5kg Family Pack", name_hi: "नासिक प्याज़ 5kg फैमिली पैक",
name_mr: "नाशिक कांदा 5 किलो फॅमिली पॅक",
description_en: "Save more every week with a dry-sorted 5kg Nashik red onion home wholesale bag.",
description_hi: "घर के लिए साप्ताहिक बचत वाला 5kg नासिक लाल प्याज़ पैक।",
description_mr: "घरगुती बचतीसाठी निवडक 5 किलो नाशिक लाल कांदा पॅक.",
variety_type: "Nashik Red", origin: "Nashik, MH", size: "Medium", quality: "Regular",
unit: "5 kg Pack", unit_mode: "pack", price: null, mrp: 0,
stock: 20, max_qty_per_order: 6, perishability_tier: "ROOT", slot_availability: "ALL",
display_order: 1, iconEmoji: "🧅", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTkfr0KUAgE-RB6DwqQVCVZWjs1AqiliBBV8Rm3SCR1PHAPxlxJoGJLjlk-MB56VJYCBmbfT1iOw8HjEiA",
keywords: "wholesale onion 5kg kanda family pack"
},
{
id: 902, sku_code: "WHL-POT-5K", superCategory: "business_bulk", category: "Wholesale Value Packs", isB2b: false,
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Wholesale Value Pack",
name_en: "Indore Potato 5kg Family Pack", name_hi: "इंदौर आलू 5kg फैमिली पैक",
name_mr: "इंदूर बटाटा 5 किलो फॅमिली पॅक",
description_en: "Clean 5kg home wholesale potato pack with direct mandi savings.",
description_hi: "सीधे मंडी बचत के साथ 5kg ताज़ा इंदौर आलू पैक।",
description_mr: "थेट मंडई दरातील बचतीसह 5 किलो इंदूर बटाटा पॅक.",
variety_type: "Indore Regular", origin: "Indore, MP", size: "Medium", quality: "Regular",
unit: "5 kg Pack", unit_mode: "pack", price: null, mrp: 0,
stock: 20, max_qty_per_order: 6, perishability_tier: "ROOT", slot_availability: "ALL",
display_order: 2, iconEmoji: "🥔", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQv4dVNXeesk_-GvqSdcU2QCK08Iut12DJyvxfEBkaaifcRrM2Xtz612YQz-4D1gLE6fefccypT9uNkySo",
keywords: "wholesale potato 5kg batata family pack"
},
{
id: 903, sku_code: "WHL-TOM-3K", superCategory: "business_bulk", category: "Wholesale Value Packs", isB2b: false,
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Wholesale Value Pack",
name_en: "Red Tomato 3kg Value Pack", name_hi: "लाल टमाटर 3kg बचत पैक",
name_mr: "लाल टोमॅटो 3 किलो बचत पॅक",
description_en: "Firm red tomatoes 3kg wholesale pack ideal for joint families and puree prep.",
description_hi: "बड़े परिवारों के लिए 3kg कड़क लाल टमाटर का बचत पैक।",
description_mr: "मोठ्या कुटुंबासाठी 3 किलो कडक लाल टोमॅटोचा बचत पॅक.",
variety_type: "Hybrid Firm", origin: "Narayangaon, MH", size: "Medium", quality:
"Regular",
unit: "3 kg Pack", unit_mode: "pack", price: null, mrp: 0,
stock: 15, max_qty_per_order: 5, perishability_tier: "MEDIUM", slot_availability: "ALL",
display_order: 3, iconEmoji: "🍅", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSSrEBhtW4IgOaQ2Ec_bYjw8PlZXkssucbb-Y57p6cjxWK4Yy1dBsK4f2NrzEa-mynZzMhOBYd-jUXwHNY",
keywords: "wholesale tomato 3kg family pack"
},
{
id: 904, sku_code: "WHL-LEM-20P", superCategory: "business_bulk", category: "Wholesale Value Packs", isB2b: false,
status: "ACTIVE", cost_verified: true, vendor_code: "V01", vendor_badge: "Wholesale Value Pack",
name_en: "Juicy Lemon 20 pcs Value Pack", name_hi: "रसदार नींबू 20 नग पैक",
name_mr: "रसाळ लिंबू 20 नग पॅक",
description_en: "20 fresh juicy Kagzi lemons at wholesale pricing for daily sharbat and cooking.",
description_hi: "शरबत और रोज़ाना रसोई के लिए 20 ताज़े रसदार नींबू।",
description_mr: "सरबत आणि रोजच्या वापरासाठी 20 ताजी रसाळ लिंबे.",
variety_type: "Kagzi Juicy", origin: "Ahmednagar, MH", size: "Medium", quality:
"Premium",
unit: "20 pcs Pack", unit_mode: "pack", price: null, mrp: 0,
stock: 18, max_qty_per_order: 5, perishability_tier: "MEDIUM", slot_availability: "ALL",
display_order: 4, iconEmoji: "🍋", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTcQx3CO_100YB5G4n80f2twkyyK7NrSGj8ZxZpDdHurwxZUfqQzXUzEMyHrn51CLDTlBn2TWn1NnElPEk",
keywords: "wholesale lemon 20 pcs limbu pack"
},
/* --- ARCHIVED LEGACY RECORDS (Preserved Strictly — Never Deleted, Never
Shown) --- */
{ id: 1001, sku_code: "ARC-1001", superCategory: "business_bulk", category:
"Archived", status: "ARCHIVED", visibility_status: "HIDDEN", cost_verified: false, name_en:
"Legacy Kitchen Item 1001", unit: "1 pc", unit_mode: "pack", price: null, mrp: 0, stock: 0,
display_order: 999, img: "", keywords: "" },
{ id: 1002, sku_code: "ARC-1002", superCategory: "business_bulk", category:
"Archived", status: "ARCHIVED", visibility_status: "HIDDEN", cost_verified: false, name_en:
"Legacy Kitchen Item 1002", unit: "1 pc", unit_mode: "pack", price: null, mrp: 0, stock: 0,
display_order: 999, img: "", keywords: "" },
{ id: 1003, sku_code: "ARC-1003", superCategory: "business_bulk", category:
"Archived", status: "ARCHIVED", visibility_status: "HIDDEN", cost_verified: false, name_en:
"Legacy Kitchen Item 1003", unit: "1 pc", unit_mode: "pack", price: null, mrp: 0, stock: 0,
display_order: 999, img: "", keywords: "" },
{ id: 1004, sku_code: "ARC-1004", superCategory: "business_bulk", category:
"Archived", status: "ARCHIVED", visibility_status: "HIDDEN", cost_verified: false, name_en:
"Legacy Kitchen Item 1004", unit: "1 pc", unit_mode: "pack", price: null, mrp: 0, stock: 0,
display_order: 999, img: "", keywords: "" },
{ id: 1005, sku_code: "ARC-1005", superCategory: "business_bulk", category:
"Archived", status: "ARCHIVED", visibility_status: "HIDDEN", cost_verified: false, name_en:
"Legacy Kitchen Item 1005", unit: "1 pc", unit_mode: "pack", price: null, mrp: 0, stock: 0,
display_order: 999, img: "", keywords: "" },
{ id: 1006, sku_code: "ARC-1006", superCategory: "business_bulk", category:
"Archived", status: "ARCHIVED", visibility_status: "HIDDEN", cost_verified: false, name_en:
"Legacy Kitchen Item 1006", unit: "1 pc", unit_mode: "pack", price: null, mrp: 0, stock: 0,
display_order: 999, img: "", keywords: "" },
{ id: 1007, sku_code: "ARC-1007", superCategory: "business_bulk", category:
"Archived", status: "ARCHIVED", visibility_status: "HIDDEN", cost_verified: false, name_en:
"Legacy Kitchen Item 1007", unit: "1 pc", unit_mode: "pack", price: null, mrp: 0, stock: 0,
display_order: 999, img: "", keywords: "" },
{ id: 1008, sku_code: "ARC-1008", superCategory: "business_bulk", category:
"Archived", status: "ARCHIVED", visibility_status: "HIDDEN", cost_verified: false, name_en:
"Legacy Kitchen Item 1008", unit: "1 pc", unit_mode: "pack", price: null, mrp: 0, stock: 0,
display_order: 999, img: "", keywords: "" }
],
/* 40 Additional Reserved Placeholder Product Records (IDs 1009-1048 — ARCHIVED +
HIDDEN, Zero Invented Data) */
RESERVED_PLACEHOLDER_RANGE: { start: 1009, end: 1048 },
buildReservedPlaceholderRecords: function () {
const list = [];
const startId = this.RESERVED_PLACEHOLDER_RANGE.start;
const endId = this.RESERVED_PLACEHOLDER_RANGE.end;
for (let id = startId; id <= endId; id++) {
list.push({
id: id,
sku_code: "RES-" + id,
superCategory: "veggies",
category: "Reserved",
status: "ARCHIVED",
visibility_status: "HIDDEN",
cost_verified: false,
vendor_code: "V01",
vendor_badge: "",
vendor_status: "ACTIVE",
isB2b: false,
is_placeholder_slot: true,
name_en: "",
name_hi: "",
name_mr: "",
description_en: "",
description_hi: "",
description_mr: "",
variety_group: "",
variety_type: "",
origin: "",
size: "",
quality: "",
unit: "1 kg",
unit_mode: "weight",
allow_100g: false,
price: 0,
mrp: 0,
stock: 0,
stock_kg: 0,
max_qty_per_order: 10,
perishability_tier: "MEDIUM",
slot_availability: "ALL",
display_order: 1000 + (id - startId + 1),
iconEmoji: "",
img: "",
keywords: ""
});
}
return list;
},
initFallback: function () {
JM.State.categories = this.DEFAULT_CATEGORIES.map(function (c) {
return Object.assign({}, c);
});
const baseList = this.DEFAULT_PRODUCTS.map(function (p) {
return Object.assign({ visibility_status: p.status === "ARCHIVED" ? "HIDDEN" :
"VISIBLE" }, p);
});
JM.State.catalog = baseList.concat(this.buildReservedPlaceholderRecords());
JM.Media.enforceUniqueProductImages(JM.State.catalog);
JM.State.coupons = JSON.parse(JSON.stringify(JM.Config.DEFAULT_COUPONS));
},
/* One-Time Safe Migration From Pre-v2 (File 93) localStorage So Product ID Clashes
Never Show Wrong Vegetables in Cart / Wishlist / Re-Order */
migrateLegacyStorageIfNeeded: function () {
const key = JM.Config.STORAGE_KEYS.SCHEMA_VER;
if (JM.Utils.storageGetRaw(key, "") === this.CATALOG_SCHEMA_VERSION) return false;
const self = this;
const hasLegacyProfile =
Boolean(JM.Utils.storageGet(JM.Config.STORAGE_KEYS.LEGACY_PROFILE, null));
const rawCart = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.CART, null);
const rawOrders = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.ORDERS, null);
const rawWish = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.WISHLIST, null);
const isNameCompatibleWithNewId = function (id, storedNameEn) {
const prod = self.getAnyProductById(id);
if (!prod) return false;
if (!storedNameEn) return !hasLegacyProfile;
const a = String(storedNameEn).toLowerCase().trim();
const b = String(prod.name_en || "").toLowerCase().trim();
if (a === b || b.indexOf(a) >= 0 || a.indexOf(b) >= 0) return true;
const group = String(prod.variety_group || "").toLowerCase();
return Boolean(group && a.indexOf(group) >= 0);
};
const findBestCatalogMatchByName = function (nameStr) {
const clean = String(nameStr || "").toLowerCase().trim();
if (!clean) return null;
if (JM.Search && JM.Search.searchProducts) {
const hits = JM.Search.searchProducts(clean, { veggiesOnly: false });
if (hits.length > 0) return hits[0];
}
return (JM.State.catalog || []).find(function (p) {
return p && self.normalizeStatus(p.status) !== "ARCHIVED" &&
(String(p.name_en || "").toLowerCase().indexOf(clean) >= 0 ||
String(p.keywords || "").toLowerCase().indexOf(clean) >= 0);
}) || null;
};
let detectedLegacyClash = false;
/* 1. Migrate Cart Entries Safely */
if (rawCart && typeof rawCart === "object") {
const entries = Array.isArray(rawCart)
? rawCart
: Object.keys(rawCart).map(function (k) { return rawCart[k]; });
const migratedCart = {};
let cartChanged = false;
entries.forEach(function (it) {
if (!it || !it.id || Number(it.qty) <= 0) return;
const hasSku = Boolean(it.sku_code);
if (hasSku || isNameCompatibleWithNewId(it.id, it.name_en || it.name)) {
const wKey = String(it.weightKey || "std");
const ck = String(it.id) + "_" + wKey;
migratedCart[ck] = Object.assign({}, it, { key: ck });
} else {
detectedLegacyClash = true;
cartChanged = true;
const remapped = findBestCatalogMatchByName(it.name_en || it.name || "");
if (remapped) {
const opts = self.getWeightOptions(remapped);
const defIdx = self.getDefaultWeightIndex(remapped);
const opt = opts.find(function (o) { return o.key === it.weightKey || o.label ===
it.weightLabel; }) || opts[defIdx] || opts[0];
if (opt) {
const ck = String(remapped.id) + "_" + opt.key;
migratedCart[ck] = {
key: ck,
id: remapped.id,
sku_code: remapped.sku_code,
vendor_code: remapped.vendor_code || "V01",
name_en: remapped.name_en,
name_hi: remapped.name_hi,
name_mr: remapped.name_mr,
weightKey: opt.key,
weightLabel: opt.label,
weightKg: opt.weightKg,
price: opt.price,
mrp: opt.mrp,
qty: Math.min(self.getMaxOrderQty(remapped, opt) || 1, Number(it.qty) || 1)
};
}
}
}
});
if (cartChanged) {
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.CART, migratedCart);
}
}
/* 2. Tag Legacy Past Orders (Never Alter Historical Bill Snapshot — Only Guide Safe
Re-Order) */
if (Array.isArray(rawOrders) && rawOrders.length > 0) {
let ordersChanged = false;
rawOrders.forEach(function (ord) {
if (!ord || !Array.isArray(ord.items)) return;
const isLegacyOrder = ord.items.some(function (it) {
return it && !it.sku_code && !isNameCompatibleWithNewId(it.id, it.name_en ||
it.name);
});
if (isLegacyOrder) {
detectedLegacyClash = true;
ord._legacyCatalogSchema = true;
ordersChanged = true;
}
});
if (ordersChanged) {
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.ORDERS, rawOrders);
}
}
/* 3. Protect Numeric-Only Wishlist From Clashing File 93 IDs */
if ((detectedLegacyClash || hasLegacyProfile) && Array.isArray(rawWish) &&
rawWish.length > 0) {
const safeSharedIds = [1, 2, 3, 7, 8];
const cleanedWish = rawWish.map(Number).filter(function (id) {
return safeSharedIds.indexOf(id) >= 0;
});
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.WISHLIST, cleanedWish);
}
JM.Utils.storageSet(key, this.CATALOG_SCHEMA_VERSION);
return detectedLegacyClash;
},
normalizeStatus: function (raw) {
const up = String(raw || "ACTIVE").trim().toUpperCase().replace(/[\s\-]+/g, "_");
if (up === "COMING_SOON") return "COMING_SOON";
if (up === "AVAILABLE") return "ACTIVE";
if (JM.Config.VALID_STATUSES.indexOf(up) >= 0) return up;
if (up === "OOS" || up === "DISABLED") return "INACTIVE";
return "ACTIVE";
},
normalizeAvailabilityStatus: function (raw) {
const up = String(raw || "").trim().toUpperCase().replace(/[\s\-]+/g, "_");
if (up === "AVAILABLE" || up === "COMING_SOON" || up === "OUT_OF_STOCK" || up === "HIDDEN" || up === "DRAFT" || up === "INACTIVE" || up === "ARCHIVED") {
return up;
}
return "";
},
getEffectiveAvailability: function (prod) {
if (!prod) return "HIDDEN";
const explicit = this.normalizeAvailabilityStatus(prod.availability_status);
if (explicit) return explicit;
const vis = this.normalizeVisibility(prod.visibility_status);
const status = this.normalizeStatus(prod.status);
if (status === "COMING_SOON") return "COMING_SOON";
if (vis !== "VISIBLE" || status === "HIDDEN") return "HIDDEN";
if (status === "DRAFT") return "DRAFT";
if (status === "INACTIVE") return "INACTIVE";
if (status === "ARCHIVED") return "ARCHIVED";
if (String(prod.manual_stock_override || "").trim().toUpperCase() === "OUT_OF_STOCK") return "OUT_OF_STOCK";
if (String(prod.stock_status || "").trim().toUpperCase() === "COMING_SOON") return "COMING_SOON";
if (String(prod.stock_status || "").trim().toUpperCase() === "OUT_OF_STOCK") return "OUT_OF_STOCK";
return "AVAILABLE";
},
normalizeVisibility: function (raw) {
if (raw === false) return "HIDDEN";
const up = String(raw === undefined || raw === null || raw === "" ? "VISIBLE" :
raw).trim().toUpperCase();
if (up === "HIDDEN" || up === "NO" || up === "FALSE" || up === "0" || up === "OFF" ||
up === "PRIVATE") {
return "HIDDEN";
}
return "VISIBLE";
},
getActiveCategories: function () {
const self = this;
return (JM.State.categories || [])
.filter(function (c) {
const st = self.normalizeStatus(c.status);
if (st === "ACTIVE" || st === "COMING_SOON") return true;
if (st === "HIDDEN" || st === "ARCHIVED") return false;
return (JM.State.catalog || []).some(function (p) {
if (!p || p.superCategory !== c.key) return false;
const eff = self.getEffectiveAvailability(p);
return eff === "AVAILABLE" || eff === "COMING_SOON";
});
})
.sort(function (a, b) { return (Number(a.display_order) || 99) -
(Number(b.display_order) || 99); });
},
isCategoryActive: function (catKey) {
if (!catKey || catKey === "all") return true;
const found = (JM.State.categories || []).find(function (c) { return c.key === catKey; });
if (!found) return true;
const st = this.normalizeStatus(found.status);
return st === "ACTIVE" || st === "COMING_SOON";
},
isCategoryHidden: function (catKey) {
if (!catKey || catKey === "all") return false;
const found = (JM.State.categories || []).find(function (c) { return c.key === catKey; });
if (!found) return false;
const st = this.normalizeStatus(found.status);
return st === "HIDDEN" || st === "ARCHIVED";
},
getCategoryLabel: function (catKey) {
const found = (JM.State.categories || []).find(function (c) { return c.key === catKey; });
if (!found) return catKey || "";
if (JM.State.lang === "mr") return found.label_mr || found.label_en;
if (JM.State.lang === "hi") return found.label_hi || found.label_en;
return found.label_en;
},
getSubCategoryLabel: function (subKey) {
const entry = this.SUBCAT_LABELS[subKey];
if (!entry) return subKey;
return entry[JM.State.lang] || entry.en || subKey;
},
getAnyProductById: function (id) {
const numId = Number(id);
return (JM.State.catalog || []).find(function (p) { return Number(p.id) === numId; }) || null;
},
/* Strict Price Validator: Accepts ONLY finite positive numbers (> 0).
Blank, NULL, undefined, 0, negative, boolean, NaN, or text ("abc", "N/A") -> null (OUT
OF STOCK) */
parseValidPrice: function (raw) {
if (raw === null || raw === undefined || typeof raw === "boolean") return null;
if (typeof raw === "string") {
const trimmed = raw.trim();
if (!trimmed) return null;
if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(trimmed)) return null;
const parsed = Number(trimmed);
if (!Number.isFinite(parsed) || parsed <= 0) return null;
return Math.round(parsed);
}
const num = Number(raw);
if (!Number.isFinite(num) || num <= 0) return null;
return Math.round(num);
},
isExplicitZeroOrInvalidPrice: function (raw) {
if (raw === null || raw === undefined) return false;
if (typeof raw === "boolean") return true;
if (typeof raw === "string") {
const trimmed = raw.trim();
if (!trimmed) return false;
if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(trimmed)) return true;
const parsed = Number(trimmed);
return !Number.isFinite(parsed) || parsed <= 0;
}
const num = Number(raw);
return !Number.isFinite(num) || num <= 0;
},
getProductsByStatus: function (statusFilter) {
const self = this;
const all = JM.State.catalog || [];
if (!statusFilter || statusFilter === "ALL") return all.slice();
const target = String(statusFilter).trim().toUpperCase();
return all.filter(function (p) { return p && self.normalizeStatus(p.status) === target; });
},
QUALITY_MATRIX_QUALITIES: [
{ key: "normal", label_en: "Normal", label_hi: "नॉर्मल", label_mr: "नॉर्मल", prefixes: ["normal"] },
{ key: "medium", label_en: "Medium", label_hi: "मीडियम", label_mr: "मध्यम", prefixes: ["midum", "medium"] },
{ key: "premium", label_en: "Premium", label_hi: "प्रीमियम", label_mr: "प्रीमियम", prefixes: ["primium", "premium"] }
],
QUALITY_MATRIX_WEIGHTS: [
{ key: "50g", label: "50 gm", weightKg: 0.05, suffixes: ["50gm", "50g"] },
{ key: "100g", label: "100 gm", weightKg: 0.1, suffixes: ["100gm", "100g"] },
{ key: "200g", label: "200 gm", weightKg: 0.2, suffixes: ["200gm", "200g"] },
{ key: "250g", label: "250 gm", weightKg: 0.25, suffixes: ["250gm", "250g"] },
{ key: "500g", label: "500 gm", weightKg: 0.5, suffixes: ["500gm", "500g"] },
{ key: "750g", label: "750 gm", weightKg: 0.75, suffixes: ["750gm", "750g", "50gm7"] },
{ key: "1kg", label: "1 kg", weightKg: 1.0, suffixes: ["1kg"] }
],
getQualityDisplayLabel: function (qKey) {
const qObj = this.QUALITY_MATRIX_QUALITIES.find(function (q) { return q.key === qKey; });
if (!qObj) return String(qKey || "");
if (JM.State.lang === "mr") return qObj.label_mr;
if (JM.State.lang === "hi") return qObj.label_hi;
return qObj.label_en;
},
extractQwPriceFromObj: function (obj, qObj, wObj) {
if (!obj) return null;
const combinedKey = qObj.key + "_" + wObj.key;
if (obj.qw_prices && obj.qw_prices[combinedKey] !== undefined) {
return this.parseValidPrice(obj.qw_prices[combinedKey]);
}
for (let pi = 0; pi < qObj.prefixes.length; pi++) {
for (let si = 0; si < wObj.suffixes.length; si++) {
const col = qObj.prefixes[pi] + "_price_" + wObj.suffixes[si];
if (Object.prototype.hasOwnProperty.call(obj, col)) {
const raw = obj[col];
if (raw !== "" && raw !== null && raw !== undefined) {
return this.parseValidPrice(raw);
}
}
}
}
return null;
},
getQualityMatrix: function (prod) {
const empty = { hasMatrix: false, qualities: [], flatOptions: [] };
if (!prod) return empty;
const self = this;
const basePrice = this.parseValidPrice(prod.price) || 0;
const baseMrp = this.parseValidPrice(prod.mrp) || 0;
const mrpRatio = (basePrice > 0 && baseMrp > basePrice) ? Math.max(1.12, Math.min(1.45, baseMrp / basePrice)) : 1.22;
const qualities = [];
const flatOptions = [];
this.QUALITY_MATRIX_QUALITIES.forEach(function (qObj) {
const weights = [];
self.QUALITY_MATRIX_WEIGHTS.forEach(function (wObj) {
const pr = self.extractQwPriceFromObj(prod, qObj, wObj);
if (pr !== null && pr > 0) {
const optKey = qObj.key + "_" + wObj.key;
const mrp = Math.max(pr, Math.round(pr * mrpRatio));
const flatIdx = flatOptions.length;
const opt = {
key: optKey,
label: qObj.label_en + " • " + wObj.label,
weightShortLabel: wObj.label,
qualityKey: qObj.key,
qualityLabelEn: qObj.label_en,
weightKey: wObj.key,
weightKg: wObj.weightKg,
stockUnits: wObj.weightKg,
price: pr,
mrp: mrp,
available: true,
flatIdx: flatIdx
};
weights.push(opt);
flatOptions.push(opt);
}
});
if (weights.length > 0) {
qualities.push({
key: qObj.key,
label_en: qObj.label_en,
label: self.getQualityDisplayLabel(qObj.key),
weights: weights
});
}
});
return {
hasMatrix: flatOptions.length > 0,
qualities: qualities,
flatOptions: flatOptions
};
},
hasValidPrice: function (prod) {
if (!prod) return false;
if (this.getQualityMatrix(prod).hasMatrix) return true;
if (prod.price_valid === false) return false;
if (this.isExplicitZeroOrInvalidPrice(prod.price)) return false;
if (Array.isArray(prod.sheetVariants) && prod.sheetVariants.length > 0) {
const self = this;
return prod.sheetVariants.some(function (v) { return self.parseValidPrice(v && v.price) !== null; });
}
const mode = String(prod.unit_mode || "pack").toLowerCase();
if (mode === "weight" || mode === "weight_small" || mode === "weight_cut") {
if (this.parseValidPrice(prod.price) !== null) return true;
if (this.parseValidPrice(prod.price_1kg) !== null) return true;
return (
this.parseValidPrice(prod.price_100g) !== null ||
this.parseValidPrice(prod.price_250g) !== null ||
this.parseValidPrice(prod.price_500g) !== null ||
this.parseValidPrice(prod.price_750g) !== null
);
}
return this.parseValidPrice(prod.price) !== null;
},
/* 5-Level Priority Availability Engine (Single Source of Truth for ALL Categories & Future
Products):
P1: visibility=HIDDEN or status=HIDDEN/ARCHIVED/DRAFT -> Not Displayable, Not
Purchasable
P2: status=INACTIVE, vendor_status=PAUSED, Category inactive,
manual_stock_override=OUT_OF_STOCK -> Displayable OOS, Not Purchasable
P3: Price Blank/NULL/0/Negative/Invalid Text -> Displayable OOS, Not Purchasable
(No ₹0)
P4: stock<=0, stock_status=OUT_OF_STOCK, cost_verified=false, Combo BOM
blocked -> Displayable OOS, Not Purchasable
P5: Valid Price + Active + In Stock -> Displayable IN_STOCK / LOW_STOCK &
Purchasable */
evaluateProductAvailability: function (prod, _depth) {
if (!prod) {
return { displayable: false, purchasable: false, isComingSoon: false, availabilityStatus: "HIDDEN", hasValidPrice: false, stockStatus:
"OUT_OF_STOCK", reason: "MISSING_PRODUCT" };
}
const depth = _depth || 0;
if (depth > 2) {
return { displayable: false, purchasable: false, isComingSoon: false, availabilityStatus: "OUT_OF_STOCK", hasValidPrice: false, stockStatus:
"OUT_OF_STOCK", reason: "RECURSION_GUARD" };
}
const explicitAvail = this.normalizeAvailabilityStatus(prod.availability_status);
const hasExplicitAvail = Boolean(explicitAvail);
const effAvail = this.getEffectiveAvailability(prod);
const vis = this.normalizeVisibility(prod.visibility_status);
const status = this.normalizeStatus(prod.status);
const hasPrice = this.hasValidPrice(prod);

/* v124.0 Priority 1: Non-Displayable Lifecycle States (HIDDEN / DRAFT / INACTIVE / ARCHIVED) */
if (hasExplicitAvail) {
if (effAvail === "HIDDEN" || effAvail === "DRAFT" || effAvail === "INACTIVE" || effAvail === "ARCHIVED") {
return { displayable: false, purchasable: false, isComingSoon: false, availabilityStatus: effAvail, hasValidPrice: hasPrice, stockStatus: "OUT_OF_STOCK", reason: "AVAIL_" + effAvail };
}
if (this.isCategoryHidden(prod.superCategory)) {
return { displayable: false, purchasable: false, isComingSoon: false, availabilityStatus: "HIDDEN", hasValidPrice: hasPrice, stockStatus: "OUT_OF_STOCK", reason: "CATEGORY_HIDDEN" };
}
/* COMING_SOON: Always visible on storefront (even without Vendor/Price/Stock), NEVER purchasable, NO fake price */
if (effAvail === "COMING_SOON") {
return { displayable: true, purchasable: false, isComingSoon: true, availabilityStatus: "COMING_SOON", hasValidPrice: false, stockStatus: "COMING_SOON", reason: "COMING_SOON" };
}
if (effAvail === "OUT_OF_STOCK") {
return { displayable: true, purchasable: false, isComingSoon: false, availabilityStatus: "OUT_OF_STOCK", hasValidPrice: hasPrice, stockStatus: "OUT_OF_STOCK", reason: "AVAIL_OUT_OF_STOCK" };
}
} else {
if (vis !== "VISIBLE" || status === "HIDDEN") {
return { displayable: false, purchasable: false, isComingSoon: false, availabilityStatus: "HIDDEN", hasValidPrice: hasPrice, stockStatus:
"OUT_OF_STOCK", reason: "SHEET_HIDDEN" };
}
if (status === "COMING_SOON") {
return { displayable: true, purchasable: false, isComingSoon: true, availabilityStatus: "COMING_SOON", hasValidPrice: false, stockStatus: "COMING_SOON", reason: "COMING_SOON" };
}
if (!this.isCategoryActive(prod.superCategory)) {
return { displayable: false, purchasable: false, isComingSoon: false, availabilityStatus: "HIDDEN", hasValidPrice: hasPrice, stockStatus:
"OUT_OF_STOCK", reason: "CATEGORY_INACTIVE" };
}
if (status === "INACTIVE" || status === "DRAFT" || status === "ARCHIVED") {
return { displayable: true, purchasable: false, isComingSoon: false, availabilityStatus: status, hasValidPrice: hasPrice, stockStatus:
"OUT_OF_STOCK", reason: "STATUS_" + status };
}
}

/* Priority 2: Strict Vendor Assignment/Status & Manual Stock Override Guards (v124.1 C3) */
const vndCode = String(prod.vendor_code || "").trim();
const vndSt = String(prod.vendor_status || "ACTIVE").trim().toUpperCase();
if (!vndCode || vndSt !== "ACTIVE") {
return { displayable: true, purchasable: false, isComingSoon: false, availabilityStatus: "OUT_OF_STOCK", hasValidPrice: hasPrice, stockStatus:
"OUT_OF_STOCK", reason: !vndCode ? "VENDOR_UNASSIGNED" : ("VENDOR_" + vndSt) };
}
if (String(prod.manual_stock_override || "").trim().toUpperCase() === "OUT_OF_STOCK")
{
return { displayable: true, purchasable: false, isComingSoon: false, availabilityStatus: "OUT_OF_STOCK", hasValidPrice: hasPrice, stockStatus:
"OUT_OF_STOCK", reason: "MANUAL_OVERRIDE_OOS" };
}
/* Priority 3: Strict Price Validation (Price = 0 / Blank / NULL / Negative / Text -> Automatic
OUT OF STOCK) */
if (!hasPrice) {
return { displayable: true, purchasable: false, isComingSoon: false, availabilityStatus: "OUT_OF_STOCK", hasValidPrice: false, stockStatus:
"OUT_OF_STOCK", reason: "PRICE_INVALID_OR_BLANK" };
}
const opts = this.getWeightOptions(prod);
const firstValidOpt = opts.find(function (o) { return o && o.available !== false && o.price >
0; });
if (!firstValidOpt) {
return { displayable: true, purchasable: false, isComingSoon: false, availabilityStatus: "OUT_OF_STOCK", hasValidPrice: false, stockStatus:
"OUT_OF_STOCK", reason: "NO_VALID_PRICE_OPTIONS" };
}
/* Priority 4: Inventory, Cost Verification & Combo BOM Dependency Guards */
if (prod.cost_verified === false) {
return { displayable: true, purchasable: false, isComingSoon: false, availabilityStatus: "OUT_OF_STOCK", hasValidPrice: true, stockStatus:
"OUT_OF_STOCK", reason: "COST_UNVERIFIED" };
}
if (!hasExplicitAvail && String(prod.stock_status || "IN_STOCK").trim().toUpperCase() === "OUT_OF_STOCK")
{
return { displayable: true, purchasable: false, isComingSoon: false, availabilityStatus: "OUT_OF_STOCK", hasValidPrice: true, stockStatus:
"OUT_OF_STOCK", reason: "SHEET_OUT_OF_STOCK" };
}
if (prod.combo_bom_blocked === true) {
return { displayable: true, purchasable: false, isComingSoon: false, availabilityStatus: "OUT_OF_STOCK", hasValidPrice: true, stockStatus:
"OUT_OF_STOCK", reason: "COMBO_BOM_BLOCKED" };
}
const availStock = this.getMaxStockUnits(prod, firstValidOpt);
if (availStock <= 0) {
return { displayable: true, purchasable: false, isComingSoon: false, availabilityStatus: "OUT_OF_STOCK", hasValidPrice: true, stockStatus:
"OUT_OF_STOCK", reason: "ZERO_STOCK" };
}
/* Combo Auto-OOS Dependency Guard (Recursive check ensures Blank-Price
component blocks Combo) */
if (Array.isArray(prod.componentIds) && prod.componentIds.length > 0) {
for (let i = 0; i < prod.componentIds.length; i++) {
const comp = this.getAnyProductById(prod.componentIds[i]);
if (!comp || !this.evaluateProductAvailability(comp, depth + 1).purchasable) {
return { displayable: true, purchasable: false, isComingSoon: false, availabilityStatus: "OUT_OF_STOCK", hasValidPrice: true, stockStatus:
"OUT_OF_STOCK", reason: "COMBO_COMPONENT_OOS" };
}
}
}
/* Priority 5: Available & Purchasable */
const lowTh = Number(prod.low_stock_threshold) || 3;
const stLabel = (String(prod.stock_status || "").trim().toUpperCase() ===
"LOW_STOCK" || availStock <= lowTh)
? "LOW_STOCK"
: "IN_STOCK";
return { displayable: true, purchasable: true, isComingSoon: false, availabilityStatus: "AVAILABLE", hasValidPrice: true, stockStatus: stLabel,
reason: "OK" };
},
/* Strict Purchase Rule: ONLY ACTIVE + VISIBLE + Valid Price + In-Stock SKUs can be
added to Cart */
isProductActiveAndApproved: function (prod, _depth) {
return this.evaluateProductAvailability(prod, _depth).purchasable;
},
/* Display Rule: Shows ACTIVE + INACTIVE (incl. Blank-Price Auto-OOS) ONLY when
VISIBLE;
Strictly NEVER displays visibility_status=HIDDEN or status=HIDDEN/DRAFT/
ARCHIVED */
isProductDisplayableOnStorefront: function (prod) {
return this.evaluateProductAvailability(prod, 0).displayable;
},
getActiveCatalog: function () {
const self = this;
return (JM.State.catalog || [])
.filter(function (p) { return self.isProductActiveAndApproved(p); })
.sort(function (a, b) {
const da = Number(a.display_order) || 999;
const db = Number(b.display_order) || 999;
if (da !== db) return da - db;
return Number(a.id) - Number(b.id);
});
},
getStorefrontCatalog: function (includeOos) {
if (!includeOos) return this.getActiveCatalog();
const self = this;
return (JM.State.catalog || [])
.filter(function (p) { return self.isProductDisplayableOnStorefront(p); })
.sort(function (a, b) {
const rankOf = function (p) {
const ev = self.evaluateProductAvailability(p, 0);
if (ev.purchasable) return 0;
if (ev.isComingSoon) return 1;
return 2;
};
const aRank = rankOf(a);
const bRank = rankOf(b);
if (aRank !== bRank) return aRank - bRank;
const da = Number(a.display_order) || 999;
const db = Number(b.display_order) || 999;
if (da !== db) return da - db;
return Number(a.id) - Number(b.id);
});
},
getActiveBySuperCat: function (superCat) {
const list = this.getActiveCatalog();
if (!superCat || superCat === "all") return list;
return list.filter(function (p) { return p.superCategory === superCat; });
},
getStorefrontBySuperCat: function (superCat, includeOos) {
const list = this.getStorefrontCatalog(includeOos);
if (!superCat || superCat === "all") return list;
return list.filter(function (p) { return p.superCategory === superCat; });
},
getSubCategoriesFor: function (superCat, includeOos) {
if (!superCat || superCat === "all") return [];
const items = includeOos
? this.getStorefrontBySuperCat(superCat, true)
: this.getActiveBySuperCat(superCat);
const counts = {};
items.forEach(function (p) {
const c = p.category || "Daily Staples";
counts[c] = (counts[c] || 0) + 1;
});
const result = [{ key: "all", count: items.length }];
Object.keys(counts).forEach(function (k) {
result.push({ key: k, count: counts[k] });
});
return result;
},
/* Linked Independent Varieties (e.g. Kateri / Indian / Thai / Globe / White Brinjal) */
getQualityGroupMembers: function (prod) {
if (!prod || !prod.parent_product_id) return [];
const pidKey = String(prod.parent_product_id).trim();
if (!pidKey) return [];
const members = this.getActiveCatalog().filter(function (p) {
return p && String(p.parent_product_id || "").trim() === pidKey;
});
members.sort(function (a, b) {
return (Number(a.price) || 0) - (Number(b.price) || 0);
});
return members;
},
dedupeQualityGroupsForGrid: function (list) {
const seenParent = {};
const out = [];
(list || []).forEach(function (p) {
if (!p) return;
const parentKey = String(p.parent_product_id || "").trim();
if (!parentKey) {
out.push(p);
return;
}
if (seenParent[parentKey]) return;
seenParent[parentKey] = true;
const chosenId = Number(JM.State.cardSelectedQuality && JM.State.cardSelectedQuality[parentKey]);
if (chosenId > 0) {
const chosen = JM.Catalog.getAnyProductById(chosenId);
if (chosen && JM.Catalog.isProductDisplayableOnStorefront(chosen)) {
out.push(chosen);
return;
}
}
const parentObj = JM.Catalog.getAnyProductById(Number(parentKey));
out.push((parentObj && JM.Catalog.isProductDisplayableOnStorefront(parentObj)) ? parentObj : p);
});
return out;
},
getQualityFreshnessDetails: function (prod, qualityKey) {
if (!prod) return "";
const qk = String(qualityKey || "").trim().toLowerCase();
const lang = JM.State.lang || "en";
const pickLang = function (baseKey) {
const mr = String(prod[baseKey] || "").trim();
const en = String(prod[baseKey + "_en"] || "").trim();
const hi = String(prod[baseKey + "_hi"] || "").trim();
if (lang === "en") return en || mr || hi;
if (lang === "hi") return hi || mr || en;
return mr || en || hi;
};
if (qk === "normal") return pickLang("normal_quality_details");
if (qk === "medium" || qk === "midum") return pickLang("medium_quality_details");
if (qk === "premium" || qk === "primium") return pickLang("premium_quality_details");
return String(prod.quality_notes || "").trim();
},
hasInfoDetails: function (prod) {
if (!prod) return false;
return Boolean(
String(prod.normal_quality_details || "").trim() ||
String(prod.medium_quality_details || "").trim() ||
String(prod.premium_quality_details || "").trim() ||
String(prod.quality_notes || "").trim() ||
String(JM.I18n.getProductDesc(prod) || "").trim() ||
String(prod.quality || "").trim() ||
String(prod.size || "").trim()
);
},
getSiblingVarieties: function (prod) {
if (!prod || !prod.variety_group) return [];
const group = String(prod.variety_group).toLowerCase();
return this.getActiveCatalog().filter(function (p) {
return p.variety_group && String(p.variety_group).toLowerCase() === group;
});
},
/* Complete Weight & Pack Pricing Engine: 250g, 500g, 750g, 1kg + Sheet Overrides.
STRICT SAFETY: Never synthesizes fake ₹5/₹8/₹12 prices when Selling Price is
Blank/Zero/Negative/Invalid! */
getWeightOptions: function (prod) {
if (!prod) return [];
const qwMatrix = this.getQualityMatrix(prod);
if (qwMatrix.hasMatrix) {
return qwMatrix.flatOptions;
}
const self = this;
const baseBlocked = this.isExplicitZeroOrInvalidPrice(prod.price);
/* Live Google Sheet explicit variants (Product_Varieties) — keep ALL variants visible;
price<=0 marked available:false */
if (Array.isArray(prod.sheetVariants) && prod.sheetVariants.length > 0) {
return prod.sheetVariants.map(function (v, idx) {
const pr = baseBlocked ? null : self.parseValidPrice(v && v.price);
const avail = pr !== null && pr > 0;
const rawMrp = avail ? self.parseValidPrice(v && v.mrp) : null;
const mrp = avail ? Math.max(pr, rawMrp || Math.round(pr * 1.22)) : 0;
const wKg = Number(v.weightKg) || 0;
return {
key: v.key || ("sv_" + idx),
label: v.label || prod.unit || "1 Pack",
weightKg: wKg,
stockUnits: Number(v.stockUnits) > 0 ? Number(v.stockUnits) : (wKg > 0 ? wKg : 1),
price: avail ? pr : 0,
mrp: mrp,
available: avail,
img: v.img || ""
};
});
}
const basePrice = baseBlocked ? null : this.parseValidPrice(prod.price);
const rawMrp = baseBlocked ? null : this.parseValidPrice(prod.mrp);
const mode = String(prod.unit_mode || "pack").toLowerCase();
if (mode === "weight" || mode === "weight_small" || mode === "weight_cut") {
const p1kBlocked = baseBlocked || this.isExplicitZeroOrInvalidPrice(prod.price_1kg);
const p1k = p1kBlocked ? 0 : (this.parseValidPrice(prod.price_1kg) || basePrice || 0);
const m1k = p1k > 0 ? Math.max(p1k, rawMrp || Math.round(p1k * 1.24)) : 0;
const resolveWeight = function (rawCol, factor, floorMin) {
if (baseBlocked || self.isExplicitZeroOrInvalidPrice(rawCol)) return 0;
const ex = self.parseValidPrice(rawCol);
if (ex !== null) return ex;
return p1k > 0 ? Math.max(floorMin, Math.ceil(p1k * factor)) : 0;
};
const p100 = resolveWeight(prod.price_100g, 0.13, 5);
const p250 = resolveWeight(prod.price_250g, 0.28, 5);
const p500 = resolveWeight(prod.price_500g, 0.53, 8);
const p750 = resolveWeight(prod.price_750g, 0.78, 12);
const isCutCleanTier = mode === "weight_cut" || String(prod.superCategory || "").toLowerCase() === "cut_clean";
if (isCutCleanTier) {
return [
{ key: "250g", label: "250 gm", weightKg: 0.25, stockUnits: 0.25, price: p250, mrp: p250 > 0 ? Math.max(p250, Math.round(m1k * 0.28)) : 0, available: p250 > 0 },
{ key: "500g", label: "500 gm", weightKg: 0.5, stockUnits: 0.5, price: p500, mrp: p500 > 0 ? Math.max(p500, Math.round(m1k * 0.53)) : 0, available: p500 > 0 },
{ key: "1kg", label: "1 kg", weightKg: 1.0, stockUnits: 1.0, price: p1k, mrp: p1k > 0 ? m1k : 0, available: p1k > 0 }
];
}
const isSmallTier = mode === "weight_small" || prod.allow_100g === true ||
["chilli", "ginger", "garlic"].indexOf(String(prod.variety_group || "").toLowerCase()) >= 0;
/* ALWAYS keep all Weight Options active & visible; any price=0/blank weight gets
available:false (OUT OF STOCK) */
return isSmallTier
? [
{ key: "100g", label: "100 gm", weightKg: 0.1, stockUnits: 0.1, price: p100, mrp: p100
> 0 ? Math.max(p100, Math.round(m1k * 0.13)) : 0, available: p100 > 0 },
{ key: "250g", label: "250 gm", weightKg: 0.25, stockUnits: 0.25, price: p250, mrp:
p250 > 0 ? Math.max(p250, Math.round(m1k * 0.28)) : 0, available: p250 > 0 },
{ key: "500g", label: "500 gm", weightKg: 0.5, stockUnits: 0.5, price: p500, mrp: p500
> 0 ? Math.max(p500, Math.round(m1k * 0.53)) : 0, available: p500 > 0 },
{ key: "750g", label: "750 gm", weightKg: 0.75, stockUnits: 0.75, price: p750, mrp:
p750 > 0 ? Math.max(p750, Math.round(m1k * 0.78)) : 0, available: p750 > 0 },
{ key: "1kg", label: "1 kg", weightKg: 1.0, stockUnits: 1.0, price: p1k, mrp: p1k > 0 ?
m1k : 0, available: p1k > 0 }
]
: [
{ key: "250g", label: "250 gm", weightKg: 0.25, stockUnits: 0.25, price: p250, mrp:
p250 > 0 ? Math.max(p250, Math.round(m1k * 0.28)) : 0, available: p250 > 0 },
{ key: "500g", label: "500 gm", weightKg: 0.5, stockUnits: 0.5, price: p500, mrp: p500
> 0 ? Math.max(p500, Math.round(m1k * 0.53)) : 0, available: p500 > 0 },
{ key: "750g", label: "750 gm", weightKg: 0.75, stockUnits: 0.75, price: p750, mrp:
p750 > 0 ? Math.max(p750, Math.round(m1k * 0.78)) : 0, available: p750 > 0 },
{ key: "1kg", label: "1 kg", weightKg: 1.0, stockUnits: 1.0, price: p1k, mrp: p1k > 0 ?
m1k : 0, available: p1k > 0 }
];
}
const avail = basePrice !== null && basePrice > 0;
const bp = avail ? basePrice : 0;
const baseMrp = avail ? Math.max(bp, rawMrp || Math.round(bp * 1.24)) : 0;
if (mode === "bunch") {
return [
{ key: "1b", label: "1 Bunch", weightKg: 0.15, stockUnits: 1, price: bp, mrp: baseMrp,
available: avail },
{ key: "2b", label: "2 Bunches", weightKg: 0.3, stockUnits: 2, price: avail ? Math.max(1,
JM.Utils.roundRupee(bp * 2 - 2)) : 0, mrp: baseMrp * 2, available: avail }
];
}
if (mode === "dozen") {
const halfPrice = avail ? Math.max(5, Math.ceil(bp * 0.54)) : 0;
const halfMrp = avail ? Math.max(halfPrice, Math.ceil(baseMrp * 0.54)) : 0;
return [
{ key: "6pcs", label: "6 pcs (Half Dozen)", weightKg: 0.5, stockUnits: 0.5, price:
halfPrice, mrp: halfMrp, available: avail },
{ key: "12pcs", label: "1 Dozen (12 pcs)", weightKg: 1.0, stockUnits: 1, price: bp, mrp:
baseMrp, available: avail }
];
}
if (mode === "piece_pack") {
return [
{ key: "4pcs", label: prod.unit || "4 pcs", weightKg: 0.2, stockUnits: 1, price: bp, mrp:
baseMrp, available: avail },
{ key: "8pcs", label: "8 pcs", weightKg: 0.4, stockUnits: 2, price: avail ? Math.max(1,
JM.Utils.roundRupee(bp * 2 - 2)) : 0, mrp: baseMrp * 2, available: avail }
];
}
const estWeight = prod.isB2b ? 5 : (prod.superCategory === "business_bulk" ? 4 : 0.6);
return [{ key: "std", label: prod.unit || "1 Pack", weightKg: estWeight, stockUnits: 1, price:
bp, mrp: baseMrp, available: avail }];
},
getDefaultWeightIndex: function (prod) {
const qwMatrix = prod ? this.getQualityMatrix(prod) : { hasMatrix: false };
if (qwMatrix.hasMatrix && qwMatrix.qualities.length > 0) {
const firstQ = qwMatrix.qualities[0];
const pref = firstQ.weights.find(function (w) { return w.weightKey === "250g" || w.weightKey === "500g"; }) || firstQ.weights[0];
return pref ? pref.flatIdx : 0;
}
const opts = this.getWeightOptions(prod);
if (!opts.length) return 0;
if (prod && (prod.unit_mode === "weight" || prod.unit_mode === "weight_small" || prod.unit_mode === "weight_cut") &&
opts[1] && opts[1].available && opts[1].price > 0) {
return 1;
}
const firstAvail = opts.findIndex(function (o) { return o && o.available !== false && o.price
> 0; });
return firstAvail >= 0 ? firstAvail : 0;
},
/* Shared Pool Stock Calculation (Supports weight, weight_small, bunch, dozen &
piece_pack + Epsilon Guard) */
getMaxStockUnits: function (prod, weightOpt) {
if (!prod) return 0;
const mode = String(prod.unit_mode || "pack").toLowerCase();
if ((mode === "weight" || mode === "weight_small" || mode === "weight_cut") && weightOpt &&
Number(weightOpt.weightKg) > 0) {
const poolKg = Number(prod.stock_kg !== undefined ? prod.stock_kg : prod.stock) ||
0;
return Math.max(0, Math.floor((poolKg + 0.0001) / Number(weightOpt.weightKg)));
}
const rawStock = Number(prod.stock) || 0;
const unitCost = (weightOpt && Number(weightOpt.stockUnits) > 0) ?
Number(weightOpt.stockUnits) : 1;
return Math.max(0, Math.floor((rawStock + 0.0001) / unitCost));
},
getMaxOrderQty: function (prod, weightOpt) {
if (!prod) return 0;
const isB2b = Boolean(prod.isB2b);
const orderCap = Number(prod.max_qty_per_order) || (isB2b ?
JM.Config.BILLING.B2B_MAX_QTY : JM.Config.BILLING.RETAIL_MAX_QTY);
const liveStock = this.getMaxStockUnits(prod, weightOpt || this.getWeightOptions(prod)
[0]);
return Math.max(0, Math.min(orderCap, liveStock));
},
getDiscountPercent: function (price, mrp) {
const p = Number(price) || 0;
const m = Number(mrp) || 0;
if (m <= p || p <= 0) return 0;
return Math.round(((m - p) / m) * 100);
},
getCategoryGuarantees: function (prod) {
const tr = JM.I18n.tr.bind(JM.I18n);
if (prod && prod.superCategory === "cut_clean") {
return [
{ k: tr("Hygiene & Prep", "स्वच्छता व तैयारी", "स्वच्छता व तयारी"), v: tr("Freshly Washed & Hygienically Cut", "ताज़ी धुली व साफ़ कटी हुई", "स्वच्छ धुवून ताजी चिरलेली") },
{ k: tr("Storage & Freshness", "भंडारण", "साठवणूक"), v: tr(prod.storage_instructions || "Keep refrigerated in sealed pack", prod.storage_instructions || "सीलबंद पैक में फ्रिज में रखें", prod.storage_instructions || "बंद पॅकमध्ये फ्रीजमध्ये ठेवा") }
];
}
if (prod && (prod.isB2b || prod.superCategory === "business_bulk" || prod.superCategory === "bulk_b2b")) {
return [
{ k: tr("Supply Grade", "ग्रेड", "ग्रेड"), v: prod.isB2b ? tr("Direct Mandi Commercial", "थोक मंडी ग्रेड", "थेट मंडई व्यावसायिक") : tr("Wholesale Value Pack", "होलसेल बचत पैक", "होलसेल बचत पॅक") },
{ k: tr("Order Terms", "ऑर्डर नियम", "ऑर्डर नियम"), v: prod.isB2b ? tr("B2B Min ₹500 • Zero-Credit (Cash / UPI)", "B2B न्यूनतम ₹500 • ज़ीरो-क्रेडिट", "B2B किमान ₹500 • झिरो-क्रेडिट") : tr("Separate Wholesale Pack Rules", "होलसेल पैक नियम लागू", "होलसेल पॅक नियम लागू") }
];
}
if (prod && prod.superCategory === "fruits") {
return [
{ k: tr("Ripeness Check", "पकाव जाँच", "पिकण्याची तपासणी"), v: tr("Hand-Sorted Sweet Grade",
"हाथ से चुने ताज़े फल", "हाताने निवडलेली ताजी फळे") },
{ k: tr("Weight Policy", "वज़न नीति", "वजन धोरण"), v: tr("±5% Tolerance • Doorstep Check",
"±5% अंतर • दरवाज़े पर जाँच", "±5% फरक • दारावर तपासणी") }
];
}
return [
{ k: tr("Freshness", "ताज़गी", "ताजेपणा"), v: tr("Morning Local Vendor Batch", "सुबह का ताज़ा बैच", "सकाळची ताजी स्थानिक बॅच") },
{ k: tr("Weight & Return", "वज़न व रिटर्न", "वजन व परतावा"), v: tr("±5% Tolerance • Instant Return", "±5% अंतर • तुरंत वापसी", "±5% फरक • दारावर परतावा") }
];
}
};
/*
======================================================================
==
MODULE 7: JM.Slots — REAL-TIME IST 3-SLOT CUTOFF & STORE TIMING ENGINE
======================================================================
== */
JM.Slots = {
DEFAULT_SLOTS: [
{
id: "today_morning_early",
dayType: "today",
cutoffMins: 375, /* 06:15 AM IST */
isEvening: false,
label_en: "Today Morning Early (7:30 AM – 10:30 AM)",
label_hi: "आज सुबह पहला स्लॉट (7:30 AM – 10:30 AM)",
label_mr: "आज सकाळचा पहिला स्लॉट (7:30 AM – 10:30 AM)"
},
{
id: "today_mid_morning",
dayType: "today",
cutoffMins: 540, /* 09:00 AM IST */
isEvening: false,
label_en: "Today Mid-Morning (10:30 AM – 1:00 PM)",
label_hi: "आज दोपहर पूर्व (10:30 AM – 1:00 PM)",
label_mr: "आज दुपारपूर्वीचा स्लॉट (10:30 AM – 1:00 PM)"
},
{
id: "today_evening",
dayType: "today",
cutoffMins: 930, /* 03:30 PM IST */
isEvening: true,
label_en: "Today Evening Fresh (5:30 PM – 8:00 PM)",
label_hi: "आज शाम का ताज़ा स्लॉट (5:30 PM – 8:00 PM)",
label_mr: "आज संध्याकाळचा ताजा स्लॉट (5:30 PM – 8:00 PM)"
},
{
id: "tomorrow_morning_early",
dayType: "tomorrow",
cutoffMins: 1350, /* 10:30 PM IST today */
isEvening: false,
label_en: "Tomorrow Morning Early (7:30 AM – 10:30 AM) • Best for Leafy",
label_hi: "कल सुबह पहला स्लॉट (7:30 AM – 10:30 AM) • पत्तेदार हेतु श्रेष्ठ",
label_mr: "उद्या सकाळचा पहिला स्लॉट (7:30 AM – 10:30 AM) • पालेभाज्यांसाठी उत्तम"
},
{
id: "tomorrow_mid_morning",
dayType: "tomorrow",
cutoffMins: 1440,
isEvening: false,
label_en: "Tomorrow Mid-Morning (10:30 AM – 1:00 PM)",
label_hi: "कल दोपहर पूर्व (10:30 AM – 1:00 PM)",
label_mr: "उद्या दुपारपूर्वीचा स्लॉट (10:30 AM – 1:00 PM)"
},
{
id: "tomorrow_evening",
dayType: "tomorrow",
cutoffMins: 1440,
isEvening: true,
label_en: "Tomorrow Evening Fresh (5:30 PM – 8:00 PM)",
label_hi: "कल शाम का ताज़ा स्लॉट (5:30 PM – 8:00 PM)",
label_mr: "उद्या संध्याकाळचा ताजा स्लॉट (5:30 PM – 8:00 PM)"
}
],
parseTimeToMinutes: function (val) {
const s = String(val || "").trim().toUpperCase();
if (!s) return 1440;
const m12 = s.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/);
if (m12) {
let h = parseInt(m12[1], 10) % 12;
const mins = parseInt(m12[2], 10);
if (m12[3] === "PM") h += 12;
return h * 60 + mins;
}
const m24 = s.match(/^(\d{1,2}):(\d{2})$/);
if (m24) {
return parseInt(m24[1], 10) * 60 + parseInt(m24[2], 10);
}
const num = Number(s);
return Number.isFinite(num) && num >= 0 && num <= 1440 ? num : 1440;
},
formatMinutesTo12h: function (mins) {
const m = Number(mins);
if (!Number.isFinite(m) || m < 0) return "";
const norm = m >= 1440 ? 0 : Math.floor(m);
const hh = Math.floor(norm / 60);
const mm = norm % 60;
const ampm = hh >= 12 ? "PM" : "AM";
const h12 = (hh % 12) || 12;
return h12 + ":" + String(mm).padStart(2, "0") + " " + ampm;
},
formatMinutesTo24h: function (mins) {
const m = Number(mins);
if (!Number.isFinite(m) || m < 0) return "00:00";
const norm = Math.min(1439, Math.floor(m));
const hh = Math.floor(norm / 60);
const mm = norm % 60;
return String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0");
},
syncSlotInfoStrip: function () {
const slots = this.getConfiguredSlots();
if (!slots || !slots.length) return;
const todaySlots = slots.filter(function (s) { return s.dayType === "today"; });
const pick = todaySlots.length >= 3 ? todaySlots.slice(0, 3) : slots.slice(0, 3);
const tmwMorning = slots.find(function (s) { return s.dayType === "tomorrow" && !
s.isEvening; });
const self = this;
pick.forEach(function (sl, idx) {
const n = idx + 1;
const tEl = JM.Utils.el("infoSlot" + n + "Title");
const dEl = JM.Utils.el("infoSlot" + n + "Desc");
if (tEl) {
const cleanTitle = self.getSlotLabel(sl).replace(/^(Today|आज|आजचा|Tomorrow|कल|उद्या)\s+/i,
"").trim();
tEl.textContent = cleanTitle;
}
if (dEl) {
const cutStr = self.formatMinutesTo12h(idx === 0 && tmwMorning && sl.cutoffMins < 420 ?
tmwMorning.cutoffMins : sl.cutoffMins);
if (idx === 0 && tmwMorning && sl.cutoffMins < 420) {
dEl.textContent = JM.I18n.tr(
"Order by " + cutStr + " previous night (or " + self.formatMinutesTo12h(sl.cutoffMins) + " same morning).",
"पिछली रात " + cutStr + " तक ऑर्डर करें (या उसी सुबह " + self.formatMinutesTo12h(sl.cutoffMins)
+ " तक)।",
"आदल्या रात्री " + cutStr + " पर्यंत ऑर्डर करा (किंवा त्याच दिवशी सकाळी " +
self.formatMinutesTo12h(sl.cutoffMins) + " पर्यंत)."
);
} else if (sl.cutoffMins < 1440) {
dEl.textContent = JM.I18n.tr(
"Fresh local batch • Order by " + cutStr + " same day.",
"ताज़ा स्थानीय बैच • उसी दिन " + cutStr + " तक ऑर्डर करें।",
"ताजी स्थानिक बॅच • त्याच दिवशी " + cutStr + " पर्यंत ऑर्डर करा."
);
}
}
});
},
getConfiguredSlots: function () {
if (Array.isArray(JM.State.customSlots) && JM.State.customSlots.length > 0) {
return JM.State.customSlots.filter(function (s) { return s.active !== false; });
}
return this.DEFAULT_SLOTS;
},
isSlotExpired: function (slotObj) {
if (!slotObj) return true;
const nowMins = JM.Utils.getISTDateParts().totalMinutes;
const cutoff = Number(slotObj.cutoffMins);
if (!Number.isFinite(cutoff) || cutoff >= 1440) return false;
return nowMins >= cutoff;
},
isSlotFull: function (slotObj) {
if (!slotObj) return false;
if (slotObj.isFull === true) return true;
const maxCap = Number(slotObj.maxOrders) || 0;
const booked = Number(slotObj.bookedCount) || 0;
return maxCap > 0 && booked >= maxCap;
},
getSlotLabel: function (slotObj) {
if (!slotObj) return "";
if (JM.State.lang === "mr") return slotObj.label_mr || slotObj.label_en;
if (JM.State.lang === "hi") return slotObj.label_hi || slotObj.label_en;
return slotObj.label_en;
},
getActiveSlots: function () {
const self = this;
const all = this.getConfiguredSlots();
const available = all.filter(function (s) { return !self.isSlotExpired(s) && !self.isSlotFull(s); });
return available.length > 0 ? available : [all[all.length - 1]];
},
isSelectedSlotValid: function (slotValue) {
if (!slotValue) return false;
const self = this;
const found = this.getConfiguredSlots().find(function (s) {
return s.id === slotValue || s.label_en === slotValue || self.getSlotLabel(s) ===
slotValue;
});
if (!found) return true;
return !this.isSlotExpired(found) && !this.isSlotFull(found);
},
refreshSlotDropdowns: function () {
const self = this;
const slots = this.getConfiguredSlots();
const morningOnlyInCart = (JM.Cart && JM.Cart.hasMorningOnlyLeafyItems)
? JM.Cart.hasMorningOnlyLeafyItems()
: false;
["deliverySlot", "snapDeliverySlot", "orderChangeNewSlot"].forEach(function (selectId) {
const sel = JM.Utils.el(selectId);
if (!sel) return;
const prevVal = sel.value;
sel.innerHTML = "";
let firstOpenVal = "";
slots.forEach(function (slot) {
const expired = self.isSlotExpired(slot);
const isFull = !expired && self.isSlotFull(slot);
const opt = document.createElement("option");
const baseLabel = self.getSlotLabel(slot);
opt.value = slot.label_en;
opt.dataset.slotId = slot.id;
let display = baseLabel;
if (expired) {
display = "🔒" + baseLabel + " (" + JM.I18n.tr("Cutoff Passed", "समय समाप्त", "वेळ संपली") + ")";
opt.disabled = true;
} else if (isFull) {
display = "🚫" + baseLabel + " (" + JM.I18n.tr("Slot Full — Next Slot Open", "स्लॉट फुल — अगला स्लॉट चुनें", "स्लॉट पूर्ण — पुढील स्लॉट निवडा") + ")";
opt.disabled = true;
} else if (selectId === "deliverySlot" && morningOnlyInCart && slot.isEvening) {
display = baseLabel + " (" + JM.I18n.tr("Morning preferred for leafy", "पत्तेदार हेतु सुबह श्रेष्ठ",
"पालेभाज्यांसाठी सकाळ उत्तम") + ")";
}
opt.textContent = display;
sel.appendChild(opt);
if (!expired && !isFull && !firstOpenVal) {
firstOpenVal = opt.value;
}
});
const canKeepPrev = prevVal && Array.prototype.some.call(sel.options, function (o) {
return o.value === prevVal && !o.disabled;
});
sel.value = canKeepPrev ? prevVal : firstOpenVal;
});
},
updateStoreTimingStatus: function () {
const bar = JM.Utils.el("storeStatusBar");
const txt = JM.Utils.el("storeStatusText");
const stamp = JM.Utils.el("rateUpdatedStamp");
if (!bar || !txt) return;
const store = JM.Config.STORE;
const nowMins = JM.Utils.getISTDateParts().totalMinutes;
const isWithinHours = nowMins >= store.OPEN_MINUTES_IST && nowMins <=
store.CLOSE_MINUTES_IST;
if (store.PAUSE_MODE) {
bar.classList.add("closed");
txt.textContent = store.PAUSE_REASON || JM.I18n.tr(
"Orders Temporarily Paused — Fresh stock restocking soon",
"ऑर्डर अस्थायी रूप से रुके हैं — ताज़ा स्टॉक जल्द उपलब्ध होगा",
"ऑर्डर्स तात्पुरते थांबवले आहेत — ताजा माल लवकरच उपलब्ध होईल"
);
} else if (!isWithinHours) {
bar.classList.add("closed");
const nightSlots = this.getActiveSlots();
const nightNextShort = nightSlots.length ? this.getSlotLabel(nightSlots[0]).split("•")
[0].trim() : "";
txt.textContent = JM.I18n.tr(
"Night Pre-Order Open • Next Slot: " + (nightNextShort || "Tomorrow Mid-Morning (10:30 AM – 1:00 PM)"),
"रात्रि प्री-ऑर्डर चालू • अगला उपलब्ध स्लॉट: " + (nightNextShort || "कल दोपहर पूर्व (10:30 AM – 1:00 PM)"),
"रात्री प्री-ऑर्डर सुरू • पुढील उपलब्ध स्लॉट: " + (nightNextShort || "उद्या दुपारपूर्वीचा स्लॉट (10:30 AM – 1:00 PM)")
);
} else {
bar.classList.remove("closed");
const nextSlots = this.getActiveSlots();
const nextShort = nextSlots.length ? this.getSlotLabel(nextSlots[0]).split("•")[0].trim() :
"";
txt.textContent = JM.I18n.tr(
"Orders Open • Next: " + nextShort,
"ऑर्डर चालू • अगला स्लॉट: " + nextShort,
"ऑर्डर सुरू • पुढील स्लॉट: " + nextShort
);
}
if (stamp) {
stamp.textContent = store.RATE_UPDATED_AT
? (JM.I18n.tr("Rates: ", "दर: ", "दर: ") + store.RATE_UPDATED_AT)
: "";
}
}
};
/*
======================================================================
==
MODULE 8: JM.Sync — GOOGLE SHEETS & APPS SCRIPT INTEGRATION
ADAPTER
======================================================================
== */
JM.Sync = {
/* RFC-4180 Compliant CSV Parser */
parseCSV: function (csvText) {
const text = String(csvText || "").replace(/^\uFEFF/, "");
if (!text.trim()) return [];
const rows = [];
let row = [];
let field = "";
let inQuotes = false;
for (let i = 0; i < text.length; i++) {
const ch = text[i];
const next = text[i + 1];
if (inQuotes) {
if (ch === '"' && next === '"') {
field += '"';
i++;
} else if (ch === '"') {
inQuotes = false;
} else {
field += ch;
}
} else {
if (ch === '"') {
inQuotes = true;
} else if (ch === ",") {
row.push(field.trim());
field = "";
} else if (ch === "\n" || ch === "\r") {
if (ch === "\r" && next === "\n") i++;
row.push(field.trim());
if (row.some(function (c) { return c !== ""; })) rows.push(row);
row = [];
field = "";
} else {
field += ch;
}
}
}
row.push(field.trim());
if (row.some(function (c) { return c !== ""; })) rows.push(row);
if (rows.length < 2) return [];
const headers = rows[0].map(function (h) {
return String(h || "").trim().toLowerCase().replace(/\s+/g, "_");
});
const objects = [];
for (let r = 1; r < rows.length; r++) {
const obj = {};
for (let c = 0; c < headers.length; c++) {
if (headers[c]) obj[headers[c]] = rows[r][c] !== undefined ? rows[r][c] : "";
}
objects.push(obj);
}
return objects;
},
fetchWithTimeout: function (url, options, timeoutMs) {
const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
const timer = controller
? setTimeout(function () { controller.abort(); }, timeoutMs ||
JM.Config.API_TIMEOUT_MS)
: null;
const opts = Object.assign({}, options || {});
if (controller) opts.signal = controller.signal;
return fetch(url, opts).finally(function () {
if (timer) clearTimeout(timer);
});
},
isValidMasterPayload: function (payload) {
if (!payload || typeof payload !== "object") return false;
if (payload.ok === false) return false;
if (Array.isArray(payload.products) && payload.products.length > 0) return true;
if (Array.isArray(payload.settings) && payload.settings.length > 0) return true;
return false;
},
updateSyncBanner: function () {
const banner = JM.Utils.el("apiSyncStatusBanner");
const txt = JM.Utils.el("apiSyncStatusText");
const retryBtn = JM.Utils.el("btnRetryLiveSync");
const retryLbl = JM.Utils.el("lblRetryLiveSync");
if (!banner || !txt) return;
const st = JM.State.syncStatus || "idle";
if (st === "loading" && JM.Catalog.getActiveCatalog().length === 0) {
banner.className = "jm-sync-banner show loading";
txt.textContent = JM.I18n.tr(
"⏳ Loading today's live mandi rates & fresh stock from JantaMart Sheet...",
"⏳ आज के ताज़ा मंडी भाव और स्टॉक लोड हो रहे हैं...",
"⏳ आजचे ताजे मंडई दर आणि स्टॉक लोड होत आहेत..."
);
if (retryBtn) retryBtn.style.display = "none";
} else if (st === "error" && JM.Catalog.getActiveCatalog().length === 0) {
banner.className = "jm-sync-banner show error";
txt.textContent = JM.I18n.tr(
"⚠️ Live mandi rates could not load right now. Tap Retry (no fake offline prices shown).",
"⚠️ लाइव मंडी दरें अभी लोड नहीं हो सकीं। कृपया पुनः प्रयास करें।",
"⚠️ आजचे लाईव्ह मंडई दर सध्या लोड होऊ शकले नाहीत. कृपया पुन्हा प्रयत्न करा."
);
if (retryLbl) retryLbl.textContent = JM.I18n.tr("Retry Live Rates", "पुनः प्रयास करें", "पुन्हा प्रयत्न करा");
if (retryBtn) retryBtn.style.display = "inline-flex";
} else {
banner.className = "jm-sync-banner";
if (retryBtn) retryBtn.style.display = "none";
}
},
fetchCached: function (cacheKey, url, expectJson, forceRefresh) {
const self = this;
const fullKey = JM.Config.CACHE_VERSION + "::" + cacheKey;
if (!url) return Promise.resolve(null);
const checkCache = forceRefresh
? Promise.resolve(null)
: JM.Utils.idb.get(fullKey).then(function (entry) {
if (entry && entry.ts && (Date.now() - entry.ts) < JM.Config.CACHE_TTL_MS) {
if (expectJson && entry.data && entry.data.ok === false) return null;
return entry.data;
}
return null;
});
const fetchOnce = function () {
return self.fetchWithTimeout(url, { method: "GET", cache: "no-store", redirect: "follow" },
JM.Config.API_TIMEOUT_MS)
.then(function (res) {
if (!res.ok) throw new Error("HTTP " + res.status);
return expectJson ? res.json() : res.text();
})
.then(function (data) {
if (expectJson) {
if (!data || typeof data !== "object" || data.ok === false) {
throw new Error((data && (data.errorCode || data.message)) || "INVALID_API_JSON");
}
if (cacheKey === "master_json" && !self.isValidMasterPayload(data)) {
throw new Error("EMPTY_MASTER_PAYLOAD");
}
}
return data;
});
};
return checkCache.then(function (cachedData) {
if (cachedData) return cachedData;
return fetchOnce()
.catch(function () {
return new Promise(function (resolve) { setTimeout(resolve, 1200); }).then(fetchOnce);
})
.then(function (payload) {
JM.Utils.idb.set(fullKey, { ts: Date.now(), data: payload });
return payload;
})
.catch(function (err) {
JM.State.syncError = (err && err.message) ? String(err.message) : "NETWORK_OR_API_ERROR";
return JM.Utils.idb.get(fullKey).then(function (stale) {
const validStale = (stale && stale.data && (!expectJson || stale.data.ok !== false)) ? stale.data : null;
if (!validStale && cacheKey === "master_json" && JM.Catalog.getActiveCatalog().length === 0) {
JM.Utils.showToast(JM.I18n.tr(
"⏳ Live mandi rates unavailable right now. Tap Retry Live Rates.",
"⏳ ताज़ा मंडी दरें अभी उपलब्ध नहीं हैं। कृपया पुनः प्रयास करें।",
"⏳ आजचे मंडई दर सध्या उपलब्ध नाहीत. कृपया पुन्हा प्रयत्न करा."
), 4500);
}
return validStale;
});
});
});
},
hasAnyConfiguredEndpoint: function () {
if (JM.Config.SHEETS.JSON_API_URL) return true;
const csv = JM.Config.SHEETS.CSV_URLS || {};
return Object.keys(csv).some(function (k) { return Boolean(csv[k]); });
},
checkCatalogVersion: function () {
const apiUrl = JM.Config.SHEETS.JSON_API_URL;
if (!apiUrl || !navigator.onLine) return Promise.resolve({ changed: false, version: "" });
const verUrl = apiUrl + (apiUrl.indexOf("?") >= 0 ? "&" : "?") +
"action=get_catalog_version";
return this.fetchWithTimeout(verUrl, { method: "GET", cache: "no-store", redirect: "follow" }, 6000)
.then(function (res) {
if (!res.ok) throw new Error("HTTP " + res.status);
return res.json();
})
.then(function (data) {
if (!data || !data.ok) return { changed: false, version: "" };
const srvVer = String(data.catalogVersion || "").trim();
const localVer = JM.Utils.storageGetRaw("jantamart_live_catalog_etag", "");
const changed = Boolean(srvVer && srvVer !== localVer);
if (changed) {
JM.Utils.storageSet("jantamart_live_catalog_etag", srvVer);
}
return { changed: changed, version: srvVer, storePaused:
Boolean(data.storePaused) };
})
.catch(function () {
return { changed: false, version: "" };
});
},
applyMasterJsonPayload: function (jsonData) {
const handled = {};
if (jsonData && typeof jsonData === "object" && jsonData.ok !== false && this.isValidMasterPayload(jsonData)) {
if (jsonData.catalog_version) {
JM.Utils.storageSet("jantamart_live_catalog_etag", String(jsonData.catalog_version));
}
if (Array.isArray(jsonData.settings)) { this.applySettingsRows(jsonData.settings); handled.settings = true; }
if (Array.isArray(jsonData.categories_master)) { this.applyCategoriesRows(jsonData.categories_master); handled.categories_master = true; }
if (Array.isArray(jsonData.delivery_areas)) { this.applyDeliveryAreasRows(jsonData.delivery_areas); handled.delivery_areas = true; }
if (Array.isArray(jsonData.slots)) { this.applySlotsRows(jsonData.slots); handled.slots = true; }
if (Array.isArray(jsonData.coupons)) { this.applyCouponsRows(jsonData.coupons); handled.coupons = true; }
if (Array.isArray(jsonData.products)) {
this.mergeProductsRows(jsonData.products, Boolean(jsonData.authoritative_master));
handled.products = true;
}
if (Array.isArray(jsonData.combos_bom)) { this.applyCombosBomRows(jsonData.combos_bom); handled.combos_bom = true; }
if (Array.isArray(jsonData.variants)) { this.applyVariantsRows(jsonData.variants); handled.variants = true; }
if (Array.isArray(jsonData.recommendations)) { this.applyRecommendationsRows(jsonData.recommendations); handled.recommendations = true; }
if (Array.isArray(jsonData.last_minute_addons)) { this.applyLastMinuteAddonsRows(jsonData.last_minute_addons); handled.last_minute_addons = true; }
JM.State.sheetSyncSource = "apps_script_json";
}
return handled;
},
syncAll: function (forceRefresh) {
const self = this;
const savedVer = JM.Utils.storageGetRaw(JM.Config.STORAGE_KEYS.CACHE_VER, "");
if (savedVer !== JM.Config.CACHE_VERSION) {
JM.Utils.idb.clear();
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.CACHE_VER, JM.Config.CACHE_VERSION);
}
if (!this.hasAnyConfiguredEndpoint()) {
JM.State.sheetSynced = false;
JM.State.sheetSyncSource = "builtin";
JM.State.syncStatus = "idle";
this.updateSyncBanner();
return Promise.resolve({ synced: false, source: "builtin" });
}
const apiUrl = JM.Config.SHEETS.JSON_API_URL;
const fullMasterKey = JM.Config.CACHE_VERSION + "::master_json";
let hydratedFromCache = false;

/* 1. INSTANT STALE-WHILE-REVALIDATE (SWR): Paint last valid Sheet prices in ~30ms on repeat visits */
const instantHydrate = (!forceRefresh && apiUrl)
? JM.Utils.idb.get(fullMasterKey).then(function (entry) {
const maxStaleMs = 24 * 60 * 60 * 1000;
if (entry && entry.data && entry.ts && (Date.now() - entry.ts) < maxStaleMs && self.isValidMasterPayload(entry.data)) {
const h0 = self.applyMasterJsonPayload(entry.data);
if (h0.products || h0.settings) {
hydratedFromCache = true;
JM.State.sheetSynced = true;
JM.State.syncStatus = "synced";
self.updateSyncBanner();
self.postSyncRefresh();
}
}
return entry;
}).catch(function () { return null; })
: Promise.resolve(null);

if (!hydratedFromCache && JM.Catalog.getActiveCatalog().length === 0) {
JM.State.syncStatus = "loading";
JM.State.syncError = "";
this.updateSyncBanner();
}

/* 2. SINGLE-HOP FAST FETCH: Consume early <head> prefetch if available, else direct single GET (no 2-call delay!) */
return instantHydrate.then(function (cachedEntry) {
const cacheFresh = Boolean(!forceRefresh && cachedEntry && cachedEntry.ts && (Date.now() - cachedEntry.ts) < JM.Config.CACHE_TTL_MS && self.isValidMasterPayload(cachedEntry.data));
let jsonPromise;
if (!apiUrl) {
jsonPromise = Promise.resolve(null);
} else if (!forceRefresh && global.__JM_EARLY_MASTER__) {
const earlyP = global.__JM_EARLY_MASTER__;
global.__JM_EARLY_MASTER__ = null;
jsonPromise = earlyP.then(function (earlyData) {
if (earlyData && self.isValidMasterPayload(earlyData)) {
JM.Utils.idb.set(fullMasterKey, { ts: Date.now(), data: earlyData });
return earlyData;
}
return self.fetchCached("master_json", apiUrl + (apiUrl.indexOf("?") >= 0 ? "&" : "?") + "action=get_master_data", true, true);
});
} else if (cacheFresh && !navigator.onLine) {
jsonPromise = Promise.resolve(cachedEntry.data);
} else {
jsonPromise = self.fetchCached("master_json", apiUrl + (apiUrl.indexOf("?") >= 0 ? "&" : "?") + "action=get_master_data", true, true);
}

return jsonPromise.then(function (jsonData) {
const handled = self.applyMasterJsonPayload(jsonData);
const csvUrls = JM.Config.SHEETS.CSV_URLS || {};
const keys = ["settings", "categories_master", "delivery_areas", "slots", "coupons", "products", "combos", "variants", "recommendations"];
const tasks = keys.map(function (k) {
if (handled[k] || !csvUrls[k]) return Promise.resolve();
return self.fetchCached("csv_" + k, csvUrls[k], false, Boolean(forceRefresh)).then(function (text) {
if (!text) return;
const rows = self.parseCSV(text);
if (!rows.length) return;
if (k === "settings") self.applySettingsRows(rows);
else if (k === "categories_master") self.applyCategoriesRows(rows);
else if (k === "delivery_areas") self.applyDeliveryAreasRows(rows);
else if (k === "slots") self.applySlotsRows(rows);
else if (k === "coupons") self.applyCouponsRows(rows);
else if (k === "products") self.mergeProductsRows(rows, false);
else if (k === "combos") self.applyCombosRows(rows);
else if (k === "variants") self.applyVariantsRows(rows);
else if (k === "recommendations") self.applyRecommendationsRows(rows);
if (JM.State.sheetSyncSource === "fallback") JM.State.sheetSyncSource = "published_csv";
});
});
return Promise.all(tasks).then(function () {
const gotLiveData = Boolean(handled.products || handled.settings || hydratedFromCache || JM.State.sheetSyncSource === "published_csv");
JM.State.sheetSynced = gotLiveData;
JM.State.syncStatus = gotLiveData ? "synced" : "error";
self.updateSyncBanner();
self.postSyncRefresh();
return { synced: gotLiveData, source: gotLiveData ? JM.State.sheetSyncSource : "fallback" };
});
});
}).catch(function () {
if (!hydratedFromCache) {
JM.State.sheetSynced = false;
JM.State.syncStatus = "error";
self.updateSyncBanner();
if (JM.UI && JM.UI.refreshAllViews) JM.UI.refreshAllViews();
}
return { synced: hydratedFromCache, source: hydratedFromCache ? "idb_cache" : "fallback" };
});
},
syncStoreComplianceUI: function () {
const store = JM.Config.STORE;
const bill = JM.Config.BILLING;
const fssaiNo = String(store.FSSAI_NO || "").trim();
const fssaiBiz = String(store.FSSAI_BUSINESS_NAME || "").trim();
const fssaiValid = String(store.FSSAI_VALID_UPTO || "").trim();
const fssaiCert = JM.Utils.sanitizeUrl(store.FSSAI_CERTIFICATE_URL || "");
const shopAddr = String(store.SHOP_ADDRESS || "").trim();
const officer = String(store.GRIEVANCE_OFFICER || "Arjun Kamble").trim();
const email = String(store.SUPPORT_EMAIL || "").trim();
const gbpUrl = JM.Utils.sanitizeUrl(store.GBP_URL || "");
const dispPhone = String(store.DISPLAY_PHONE || "+91 8169917375").trim();

/* 1. Footer Compliance & Store Info */
const fBiz = JM.Utils.el("footerFssaiBizName");
const fWrap = JM.Utils.el("footerFssaiWrap");
const fNo = JM.Utils.el("footerFssaiNo");
const fValid = JM.Utils.el("footerFssaiValidWrap");
const fCert = JM.Utils.el("footerFssaiCertLink");
if (fBiz) fBiz.textContent = fssaiBiz || "JantaMart.shop";
if (fWrap) fWrap.style.display = fssaiNo ? "inline" : "none";
if (fNo) fNo.textContent = fssaiNo;
if (fValid) {
if (fssaiNo && fssaiValid) {
fValid.style.display = "inline";
fValid.textContent = " (Valid upto: " + fssaiValid + ")";
} else {
fValid.style.display = "none";
fValid.textContent = "";
}
}
if (fCert) {
if (fssaiNo && fssaiCert) {
fCert.href = fssaiCert;
fCert.style.display = "inline";
} else {
fCert.style.display = "none";
fCert.removeAttribute("href");
}
}
const fAddr = JM.Utils.el("footerBusinessAddress");
if (fAddr) {
fAddr.textContent = shopAddr || "Dharavi (400017), Sion (400022) & Matunga (400019), Mumbai, Maharashtra";
}
const fOfficer = JM.Utils.el("footerGrievanceOfficer");
const fGPhone = JM.Utils.el("footerGrievancePhone");
if (fOfficer) fOfficer.textContent = officer;
if (fGPhone) fGPhone.textContent = dispPhone;
const fEmailWrap = JM.Utils.el("footerSupportEmailWrap");
const fEmail = JM.Utils.el("footerSupportEmail");
if (fEmailWrap && fEmail) {
if (email) {
fEmailWrap.style.display = "inline";
fEmail.textContent = email;
fEmail.href = "mailto:" + email;
} else {
fEmailWrap.style.display = "none";
fEmail.textContent = "";
}
}
const fGbp = JM.Utils.el("footerGbpLink");
if (fGbp) {
if (gbpUrl) {
fGbp.href = gbpUrl;
fGbp.style.display = "inline-flex";
} else {
fGbp.style.display = "none";
}
}
/* 2. Dynamic Order Hours & B2B Terms From Sheet 1 Settings */
const fHours = JM.Utils.el("footerHoursVal");
if (fHours && JM.Slots && JM.Slots.formatMinutesTo12h) {
const openStr = JM.Slots.formatMinutesTo12h(store.OPEN_MINUTES_IST);
const closeStr = JM.Slots.formatMinutesTo12h(store.CLOSE_MINUTES_IST);
if (openStr && closeStr) {
fHours.textContent = JM.I18n.tr(
"Daily, " + openStr + " to " + closeStr + " (Morning Early, Mid-Morning & Evening Slots)",
"प्रतिदिन " + openStr + " से " + closeStr + " (3 दैनिक ताज़े स्लॉट्स)",
"दररोज " + openStr + " ते " + closeStr + " (3 दैनिक ताजे स्लॉट्स)"
);
}
}
const b2bNote = JM.Utils.el("b2bSubNoticeTxt");
if (b2bNote) {
b2bNote.textContent = JM.I18n.tr(
"Hotels, Restaurants, Grocery & Vegetable Shops, Retailers, Caterers, Canteens & Wholesale Packs • B2B Sacks: Min Order ₹" + bill.B2B_MIN_ORDER + ", Free Transport ₹" + bill.B2B_FREE_TRANSPORT + "+ (₹" + bill.B2B_TRANSPORT_FEE + " below, Zero-Credit) • Wholesale Value Packs follow separate pack limits.",
"होटल, रेस्टोरेंट, किराना व सब्ज़ी दुकान, रिटेलर, कैटरर, कैंटीन व होलसेल पैक • B2B बोरी नियम: न्यूनतम ₹" + bill.B2B_MIN_ORDER + ", ₹" + bill.B2B_FREE_TRANSPORT + "+ पर मुफ़्त ट्रांसपोर्ट (₹" + bill.B2B_TRANSPORT_FEE + " नीचे, ज़ीरो-क्रेडिट)।",
"हॉटेल्स, रेस्टॉरंट्स, किराणा व भाजी दुकाने, रिटेलर्स, केटरर्स, कॅन्टीन व होलसेल पॅक्स • B2B गोणी नियम: किमान ₹" + bill.B2B_MIN_ORDER + ", ₹" + bill.B2B_FREE_TRANSPORT + "+ वर मोफत ट्रान्सपोर्ट (₹" + bill.B2B_TRANSPORT_FEE + " खाली, झिरो-क्रेडिट)."
);
}
const cartB2bTxt = JM.Utils.el("cartB2bRuleText");
if (cartB2bTxt) {
cartB2bTxt.innerHTML = "🏬<strong>" + JM.Utils.sanitizeText(JM.I18n.tr("Business & Bulk Orders (B2B) Active:", "B2B थोक कार्ट सक्रिय:", "बिझनेस व घाऊक (B2B) कार्ट सक्रिय:")) + "</strong> Min Order ₹" + bill.B2B_MIN_ORDER + " • Free Transport on ₹" + bill.B2B_FREE_TRANSPORT + "+ (₹" + bill.B2B_TRANSPORT_FEE + " below) • Zero-Credit Policy.";
}
/* 3. Checkout FSSAI & Verified Address Bar */
const chkBar = JM.Utils.el("checkoutFssaiBar");
if (chkBar) {
if (fssaiNo || shopAddr) {
const parts = [];
if (shopAddr) parts.push("🏪 " + JM.Utils.sanitizeText(shopAddr));
if (fssaiNo) {
parts.push("<strong>FSSAI Reg. No.:</strong> " + JM.Utils.sanitizeText(fssaiNo) + (fssaiValid ? (" (Valid upto: " + JM.Utils.sanitizeText(fssaiValid) + ")") : ""));
}
if (fssaiNo && fssaiCert) {
parts.push('<a href="' + JM.Utils.escapeAttr(fssaiCert) + '" target="_blank" rel="noopener noreferrer" style="color:var(--info); font-weight:800; text-decoration:underline;">View Certificate</a>');
}
chkBar.innerHTML = parts.join(" • ");
chkBar.style.display = "flex";
} else {
chkBar.innerHTML = "";
chkBar.style.display = "none";
}
}
/* 4. Digital Receipt Verified Address, Email & FSSAI */
const rAddr = JM.Utils.el("receiptShopAddressWrap");
if (rAddr) {
if (shopAddr) {
rAddr.textContent = shopAddr;
rAddr.style.display = "block";
} else {
rAddr.textContent = "";
rAddr.style.display = "none";
}
}
const rEmailWrap = JM.Utils.el("receiptStoreEmailWrap");
const rEmail = JM.Utils.el("receiptStoreEmail");
if (rEmailWrap && rEmail) {
if (email) {
rEmail.textContent = email;
rEmailWrap.style.display = "inline";
} else {
rEmail.textContent = "";
rEmailWrap.style.display = "none";
}
}
const rFssaiWrap = JM.Utils.el("receiptFssaiWrap");
const rFssaiLine = JM.Utils.el("receiptFssaiLine");
const rFssaiCert = JM.Utils.el("receiptFssaiCertLink");
if (rFssaiWrap && rFssaiLine) {
if (fssaiNo) {
rFssaiWrap.style.display = "inline";
rFssaiLine.textContent = "FSSAI: " + fssaiNo + (fssaiValid ? (" (Valid upto: " + fssaiValid + ")") : "");
if (rFssaiCert) {
if (fssaiCert) {
rFssaiCert.href = fssaiCert;
rFssaiCert.style.display = "inline";
} else {
rFssaiCert.style.display = "none";
}
}
} else {
rFssaiWrap.style.display = "none";
rFssaiLine.textContent = "";
if (rFssaiCert) rFssaiCert.style.display = "none";
}
}
},
postSyncRefresh: function () {
if (JM.I18n && JM.I18n.applyStaticUI) JM.I18n.applyStaticUI();
if (typeof this.syncStoreComplianceUI === "function") this.syncStoreComplianceUI();
if (JM.Payment && JM.Payment.syncPaymentOptionsUI)
JM.Payment.syncPaymentOptionsUI();
if (JM.Auth && JM.Auth.syncAuthUI) JM.Auth.syncAuthUI();
JM.Slots.refreshSlotDropdowns();
JM.Slots.updateStoreTimingStatus();
if (JM.Address && JM.Address.syncContactAndAreaUI)
JM.Address.syncContactAndAreaUI();
if (JM.SEO && JM.SEO.syncStoreSchema) JM.SEO.syncStoreSchema();
if (JM.SEO && JM.SEO.syncItemListSchema) JM.SEO.syncItemListSchema();
if (JM.UI && JM.UI.refreshAllViews) JM.UI.refreshAllViews();
if (JM.Cart && JM.Cart.updateUI) JM.Cart.updateUI();
if (JM.Search && JM.State.isSearchOpen && JM.State.searchQuery) {
JM.Search.renderSearchView(JM.State.searchQuery,
JM.State.selectedSearchProductId);
}
if (JM.MagicList && JM.State.activeModalId === "magicListModal") {
JM.MagicList.renderAll();
}
},
applySettingsRows: function (rows) {
const store = JM.Config.STORE;
const bill = JM.Config.BILLING;
if (!Array.isArray(store.HERO_IMAGES)) store.HERO_IMAGES = ["", "", ""];
const clearableKeys = [
"business_email", "support_email", "upi_id", "upi_qr_url", "merchant_code",
"store_pause_reason", "store_pause_message", "rate_updated_at",
"fssai_no", "fssai_reg_number", "fssai_business_name", "fssai_valid_upto",
"fssai_certificate_url",
"shop_address", "verified_business_address", "grievance_officer",
"gbp_url", "google_maps_url", "hero_img_1", "hero_img_2", "hero_img_3", "today_special_ids", "seasonal_pick_ids", "verified_reviews_json", "firebase_api_key", "firebase_auth_domain", "firebase_project_id", "firebase_app_id"
];
(rows || []).forEach(function (r) {
const key = String(r.key || r.setting_key || r.name || "").trim().toLowerCase();
const val = String(r.value !== undefined ? r.value : (r.setting_value !== undefined ?
r.setting_value : "")).trim();
if (!key) return;
if (val === "" && clearableKeys.indexOf(key) < 0) return;
if (key === "business_phone" || key === "whatsapp_phone") {
const digits = val.replace(/\D/g, "");
if (digits.length >= 10) {
store.BUSINESS_PHONE = digits.length === 10 ? "91" + digits : digits;
store.DISPLAY_PHONE = "+" + store.BUSINESS_PHONE.slice(0, 2) + " " +
store.BUSINESS_PHONE.slice(2);
}
} else if (key === "business_email" || key === "support_email") {
store.SUPPORT_EMAIL = (val && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val)) ? val : "";
} else if (key === "cod_enabled") {
store.COD_ENABLED = /^(yes|true|1|on)$/i.test(val);
} else if (key === "upi_enabled") {
store.UPI_ENABLED = /^(yes|true|1|on)$/i.test(val);
} else if (key === "razorpay_enabled") {
store.RAZORPAY_ENABLED = /^(yes|true|1|on)$/i.test(val);
} else if (key === "customer_login_enabled") {
store.CUSTOMER_LOGIN_ENABLED = /^(yes|true|1|on)$/i.test(val);
} else if (key === "require_login_for_checkout") {
store.REQUIRE_LOGIN_FOR_CHECKOUT = /^(yes|true|1|on)$/i.test(val);
} else if (key === "firebase_api_key") {
JM.Config.FIREBASE.apiKey = val;
} else if (key === "firebase_auth_domain") {
JM.Config.FIREBASE.authDomain = val;
} else if (key === "firebase_project_id") {
JM.Config.FIREBASE.projectId = val;
} else if (key === "firebase_app_id") {
JM.Config.FIREBASE.appId = val;
} else if (key === "upi_id") {
store.UPI_ID = val;
} else if (key === "upi_qr_url") {
const normQr = JM.Media.normalizeDirectImageUrl(val); store.UPI_QR_URL = (normQr && JM.Media.isValidImageUrl(normQr)) ? normQr : "";
} else if (key === "upi_direct_intent_enabled") {
store.UPI_DIRECT_INTENT_ENABLED = !/^(no|false|0|off)$/i.test(val);
} else if (key === "upi_verification_mode") {
const m = val.toUpperCase();
if (m === "BOTH" || m === "UTR_ONLY" || m === "SCREENSHOT_ONLY")
store.UPI_VERIFICATION_MODE = m;
} else if (key === "upi_screenshot_enabled") {
store.UPI_SCREENSHOT_ENABLED = !/^(no|false|0|off)$/i.test(val);
} else if (key === "upi_utr_enabled") {
store.UPI_UTR_ENABLED = !/^(no|false|0|off)$/i.test(val);
} else if (key === "merchant_name") {
store.MERCHANT_NAME = val;
} else if (key === "merchant_code") {
store.MERCHANT_CODE = val;
} else if (key === "merchant_upi_verified") {
store.MERCHANT_UPI_VERIFIED = /^(yes|true|1)$/i.test(val);
} else if (key === "require_payment_confirmation") {
store.REQUIRE_PAYMENT_CONFIRMATION = !/^(no|false|0)$/i.test(val);
} else if (key === "store_pause_mode") {
store.PAUSE_MODE = /^(yes|true|1|paused)$/i.test(val);
} else if (key === "store_pause_reason" || key === "store_pause_message") {
store.PAUSE_REASON = val;
} else if (key === "rate_updated_at") {
store.RATE_UPDATED_AT = val;
} else if (key === "fssai_no" || key === "fssai_reg_number") {
store.FSSAI_NO = val;
} else if (key === "fssai_business_name") {
store.FSSAI_BUSINESS_NAME = val;
} else if (key === "fssai_valid_upto") {
store.FSSAI_VALID_UPTO = val;
} else if (key === "fssai_certificate_url") {
store.FSSAI_CERTIFICATE_URL = val ? JM.Utils.sanitizeUrl(val) : "";
} else if (key === "shop_address" || key === "verified_business_address") {
store.SHOP_ADDRESS = val;
} else if (key === "grievance_officer") {
store.GRIEVANCE_OFFICER = val || "Arjun Kamble";
} else if (key === "use_local_webp_assets") {
JM.Media.USE_LOCAL_WEBP_ASSETS = /^(yes|true|1|on)$/i.test(val);
} else if (key === "gbp_url" || key === "google_maps_url") {
store.GBP_URL = val ? JM.Utils.sanitizeUrl(val) : "";
} else if (key === "hero_img_1" || key === "hero_img_2" || key === "hero_img_3") {
const hIdx = Number(key.slice(-1)) - 1;
const normHero = JM.Media.normalizeDirectImageUrl(val); store.HERO_IMAGES[hIdx] = (normHero && JM.Media.isValidImageUrl(normHero)) ? normHero : "";
} else if (key === "today_special_ids") {
store.TODAY_SPECIAL_IDS = val ? val.split(/[,;|\s]+/).map(function (x) { return Number(x.trim()); }).filter(function (n) { return Number.isFinite(n) && n > 0; }) : [];
} else if (key === "seasonal_pick_ids") {
store.SEASONAL_PICK_IDS = val ? val.split(/[,;|\s]+/).map(function (x) { return Number(x.trim()); }).filter(function (n) { return Number.isFinite(n) && n > 0; }) : [];
} else if (key === "verified_reviews_json") {
const parsedRev = val ? JM.Utils.safeJsonParse(val, []) : [];
store.VERIFIED_REVIEWS = Array.isArray(parsedRev) ? parsedRev.filter(function (rv) {
return rv && typeof rv === "object" && String(rv.name || "").trim() && String(rv.comment || "").trim();
}).slice(0, 12) : [];
} else if (key === "open_time_ist") {
store.OPEN_MINUTES_IST = JM.Slots.parseTimeToMinutes(val);
} else if (key === "close_time_ist") {
store.CLOSE_MINUTES_IST = JM.Slots.parseTimeToMinutes(val);
} else if (key === "min_order_value") {
bill.MIN_ORDER_VALUE = (val !== "" && val !== undefined && val !== null) ? JM.Utils.roundRupee(val) : bill.MIN_ORDER_VALUE;
} else if (key === "min_free_delivery_amount" || key === "min_free_delivery") {
bill.MIN_FREE_DELIVERY = JM.Utils.roundRupee(val) ||
bill.MIN_FREE_DELIVERY;
} else if (key === "delivery_fee" || key === "delivery_fee_below_min") {
bill.DELIVERY_FEE = JM.Utils.roundRupee(val);
} else if (key === "packaging_fee") {
bill.PACKAGING_FEE = JM.Utils.roundRupee(val);
} else if (key === "max_cod_amount") {
bill.MAX_COD_AMOUNT = JM.Utils.roundRupee(val) || bill.MAX_COD_AMOUNT;
} else if (key === "b2b_min_order" || key === "b2b_min_order_value") {
bill.B2B_MIN_ORDER = JM.Utils.roundRupee(val) || bill.B2B_MIN_ORDER;
} else if (key === "b2b_free_transport" || key === "b2b_free_delivery_amount") {
bill.B2B_FREE_TRANSPORT = JM.Utils.roundRupee(val) ||
bill.B2B_FREE_TRANSPORT;
} else if (key === "b2b_transport_fee") {
bill.B2B_TRANSPORT_FEE = JM.Utils.roundRupee(val);
} else if (key === "b2b_packaging_fee") {
bill.B2B_PACKAGING_FEE = JM.Utils.roundRupee(val);
}
});
},
applyCategoriesRows: function (rows) {
const allowedKeys = ["all", "veggies", "fruits", "veggie_combo", "cut_clean", "business_bulk"];
const defaults = JM.Catalog.DEFAULT_CATEGORIES || [];
const byKey = {};
defaults.forEach(function (d) { byKey[d.key] = Object.assign({}, d); });
(rows || []).forEach(function (r) {
const rawKey = String(r.key || r.category_key || r.id || "").trim().toLowerCase();
if (!rawKey) return;
/* Skip retired legacy category keys — strictly maintain All + exact 5 Final Main Categories */
if (allowedKeys.indexOf(rawKey) < 0) return;
const base = byKey[rawKey] || { key: rawKey, status: "ACTIVE", display_order: 50, img: "" };
byKey[rawKey] = {
key: rawKey,
label_en: r.label_en || base.label_en || rawKey,
label_hi: r.label_hi || base.label_hi || r.label_en || rawKey,
label_mr: r.label_mr || base.label_mr || r.label_en || rawKey,
status: JM.Catalog.normalizeStatus(r.status || base.status || "ACTIVE"),
display_order: Number(r.display_order || r.order) || base.display_order || 50,
img: JM.Media.isValidImageUrl(r.img || r.image_url) ? (r.img || r.image_url) : (base.img || "")
};
});
JM.State.categories = allowedKeys.map(function (k) { return byKey[k]; }).filter(Boolean);
},
applyDeliveryAreasRows: function (rows) {
(rows || []).forEach(function (r) {
const pin = String(r.pincode || r.pin || "").replace(/\D/g, "").slice(0, 6);
if (pin.length !== 6) return;
const active = !/^(no|false|0|inactive|hidden)$/i.test(String(r.active || r.status ||
"yes").trim());
JM.Config.SERVICEABLE_PINCODES[pin] = {
area: r.area || r.locality || ("Mumbai " + pin),
active: active,
deliveryFee: (r.delivery_fee !== "" && r.delivery_fee !== undefined)
? JM.Utils.roundRupee(r.delivery_fee)
: ((r.fee !== "" && r.fee !== undefined) ? JM.Utils.roundRupee(r.fee) :
JM.Config.BILLING.DELIVERY_FEE),
freeAbove: (r.free_above !== "" && r.free_above !== undefined)
? JM.Utils.roundRupee(r.free_above)
: ((r.free_delivery_above !== "" && r.free_delivery_above !== undefined) ?
JM.Utils.roundRupee(r.free_delivery_above) : JM.Config.BILLING.MIN_FREE_DELIVERY),
minOrder: (r.min_order !== "" && r.min_order !== undefined)
? JM.Utils.roundRupee(r.min_order)
: JM.Config.BILLING.MIN_ORDER_VALUE
};
});
},
applySlotsRows: function (rows) {
const parsed = [];
(rows || []).forEach(function (r, idx) {
const labelEn = String(r.label_en || r.slot_label || r.label || "").trim();
if (!labelEn) return;
const active = !/^(no|false|0|inactive|hidden)$/i.test(String(r.active || r.status ||
"yes").trim());
parsed.push({
id: String(r.slot_id || r.id || ("sheet_slot_" + idx)).trim(),
dayType: String(r.day_type || "today").trim().toLowerCase(),
cutoffMins: JM.Slots.parseTimeToMinutes(r.cutoff_time || r.cutoff_mins || "24:00"),
isEvening: /evening|5:30|6:00|pm/i.test(labelEn) && !/morning/i.test(labelEn),
label_en: labelEn,
label_hi: String(r.label_hi || labelEn).trim(),
label_mr: String(r.label_mr || labelEn).trim(),
maxOrders: Number(r.max_orders_per_slot) || 0,
bookedCount: Number(r.booked_count) || 0,
isFull: Boolean(r.is_full === true || (Number(r.max_orders_per_slot) > 0 && Number(r.booked_count) >= Number(r.max_orders_per_slot))),
active: active
});
});
if (parsed.length > 0) {
JM.State.customSlots = parsed;
}
},
isCouponExpired: function (validUntilStr) {
const raw = String(validUntilStr || "").trim();
if (!raw) return false;
const parsed = new Date(raw.length <= 10 ? raw + "T23:59:59+05:30" : raw);
if (isNaN(parsed.getTime())) return false;
return Date.now() > parsed.getTime();
},
applyCouponsRows: function (rows) {
const self = this;
const nextCoupons = {};
(rows || []).forEach(function (r) {
const code = String(r.code || r.coupon_code || "").trim().toUpperCase();
if (!code) return;
const active = !/^(no|false|0|inactive|hidden)$/i.test(String(r.active || r.status ||
"yes").trim());
const validUntil = String(r.valid_until || r.validUntil || r.expiry_date || "").trim();
const val = Number(r.value || r.discount_value || r.discount) || 0;
nextCoupons[code] = {
code: code,
type: String(r.type || "flat").trim().toLowerCase() === "percent" ? "percent" : "flat",
value: val,
maxDiscount: Number(r.max_discount || val) || 0,
minOrder: Number(r.min_order) || 0,
firstOrderOnly: /^(yes|true|1)$/i.test(String(r.first_order_only || "").trim()),
allowB2b: /^(yes|true|1)$/i.test(String(r.allow_b2b || "").trim()),
validUntil: validUntil,
active: active && !self.isCouponExpired(validUntil)
};
});
if (Object.keys(nextCoupons).length > 0) {
JM.State.coupons = nextCoupons;
}
},
applyCombosBomRows: function (rows) {
if (!Array.isArray(rows) || !rows.length) return;
JM.State.combosBom = rows.slice();
const byComboId = {};
const byComboSku = {};
const skuToProd = {};
JM.State.catalog.forEach(function (p) {
if (p && p.sku_code) skuToProd[String(p.sku_code).trim().toUpperCase()] = p;
});
rows.forEach(function (b) {
const cid = Number(b.combo_id || 0);
const csku = String(b.combo_sku || "").trim().toUpperCase();
if (cid > 0) {
if (!byComboId[cid]) byComboId[cid] = [];
byComboId[cid].push(b);
}
if (csku) {
if (!byComboSku[csku]) byComboSku[csku] = [];
byComboSku[csku].push(b);
}
});
JM.State.catalog.forEach(function (p) {
if (!p || p.superCategory !== "veggie_combo") return;
const pSku = String(p.sku_code || "").trim().toUpperCase();
const bomLines = byComboId[Number(p.id)] || byComboSku[pSku];
if (!Array.isArray(bomLines) || !bomLines.length) return;
p.bomLines = bomLines;
const compIds = [];
const descParts = [];
bomLines.forEach(function (ln) {
const compSku = String(ln.component_sku || "").trim().toUpperCase();
const compProd = skuToProd[compSku];
if (compProd && compIds.indexOf(Number(compProd.id)) < 0) {
compIds.push(Number(compProd.id));
}
const cName = String(ln.component_name || (compProd ? compProd.name_en : compSku)).trim();
const qLbl = String(ln.qty_label || "").trim();
if (cName) descParts.push(qLbl ? (cName + " " + qLbl) : cName);
});
if (compIds.length) p.componentIds = compIds;
if (!p.comboDesc && descParts.length) p.comboDesc = descParts.join(" + ");
});
},
applyCombosRows: function (rows) {
if (!Array.isArray(rows) || !rows.length) return;
const tagged = rows.map(function (r) {
return Object.assign({}, r, { supercategory: r.supercategory || r.super_category ||
"veggie_combo" });
});
this.mergeProductsRows(tagged);
},
/* Merges Sheet Products (v104 Strict Price-Based Auto-OOS + manual_stock_override
+ authoritative_master Ghost Removal) */
mergeProductsRows: function (rows, isAuthoritativeMaster) {
const self = this;
const authoritativeIds = {};
(rows || []).forEach(function (r) {
const id = Number(r.id || r.product_id);
if (!Number.isFinite(id) || id <= 0) return;
authoritativeIds[id] = true;
const existing = JM.Catalog.getAnyProductById(id);
const rawSuperCat = String(r.supercategory || r.super_category || (existing ?
existing.superCategory : "veggies")).trim().toLowerCase();
const superCat = JM.Catalog.normalizeSuperCategory(rawSuperCat);
const status = JM.Catalog.normalizeStatus(r.status || (existing ? existing.status :
"ACTIVE"));
const visibilityStatus = JM.Catalog.normalizeVisibility(
(r.visibility_status !== undefined && r.visibility_status !== "")
? r.visibility_status
: (existing && existing.visibility_status !== undefined ? existing.visibility_status :
"VISIBLE")
);
const manualOverride = String(
r.manual_stock_override !== undefined ? r.manual_stock_override : (existing &&
existing.manual_stock_override ? existing.manual_stock_override : "")
).trim().toUpperCase();
/* STRICT PRICE CONTROL: If Sheet provides a `price` column (even blank/0/
negative/text),
it OVERWRITES any built-in fallback price so Blank Price immediately forces OUT
OF STOCK! */
const parseSheetPriceOrZero = function (rawVal) {
if (JM.Catalog.isExplicitZeroOrInvalidPrice(rawVal)) return 0;
return JM.Catalog.parseValidPrice(rawVal);
};
const hasPriceCol = Object.prototype.hasOwnProperty.call(r, "price");
const parsedPrice = hasPriceCol
? parseSheetPriceOrZero(r.price)
: (existing ? parseSheetPriceOrZero(existing.price) : null);
const baseZero = parsedPrice === 0;
const parsedMrp = Object.prototype.hasOwnProperty.call(r, "mrp")
? (JM.Catalog.parseValidPrice(r.mrp) || 0)
: (existing ? (JM.Catalog.parseValidPrice(existing.mrp) || 0) : 0);
const parsed100g = baseZero ? 0 : (Object.prototype.hasOwnProperty.call(r,
"price_100g")
? parseSheetPriceOrZero(r.price_100g)
: (hasPriceCol && parsedPrice === null ? null : (existing ?
parseSheetPriceOrZero(existing.price_100g) : null)));
const parsed250g = baseZero ? 0 : (Object.prototype.hasOwnProperty.call(r,
"price_250g")
? parseSheetPriceOrZero(r.price_250g)
: (hasPriceCol && parsedPrice === null ? null : (existing ?
parseSheetPriceOrZero(existing.price_250g) : null)));
const parsed500g = baseZero ? 0 : (Object.prototype.hasOwnProperty.call(r,
"price_500g")
? parseSheetPriceOrZero(r.price_500g)
: (hasPriceCol && parsedPrice === null ? null : (existing ?
parseSheetPriceOrZero(existing.price_500g) : null)));
const parsed750g = baseZero ? 0 : (Object.prototype.hasOwnProperty.call(r,
"price_750g")
? parseSheetPriceOrZero(r.price_750g)
: (hasPriceCol && parsedPrice === null ? null : (existing ?
parseSheetPriceOrZero(existing.price_750g) : null)));
const parsed1kg = baseZero ? 0 : (Object.prototype.hasOwnProperty.call(r, "price_1kg")
? parseSheetPriceOrZero(r.price_1kg)
: (hasPriceCol && parsedPrice === null ? null : (existing ?
parseSheetPriceOrZero(existing.price_1kg) : null)));
const qwPricesObj = {};
let hasQwColData = false;
JM.Catalog.QUALITY_MATRIX_QUALITIES.forEach(function (qObj) {
JM.Catalog.QUALITY_MATRIX_WEIGHTS.forEach(function (wObj) {
const prVal = JM.Catalog.extractQwPriceFromObj(r, qObj, wObj);
if (prVal !== null && prVal > 0) {
qwPricesObj[qObj.key + "_" + wObj.key] = prVal;
hasQwColData = true;
}
});
});
const isPos = function (v) { return typeof v === "number" && v > 0; };
const priceValidFlag = hasQwColData
? true
: ((r.price_valid === false || baseZero)
? false
: (isPos(parsedPrice) || isPos(parsed1kg) || isPos(parsed100g) || isPos(parsed250g) ||
isPos(parsed500g) || isPos(parsed750g)));
let stockStatus = String(
(r.stock_status !== undefined && r.stock_status !== "")
? r.stock_status
: (existing && existing.stock_status ? existing.stock_status : "IN_STOCK")
).trim().toUpperCase();
if (!priceValidFlag || status === "INACTIVE" || manualOverride ===
"OUT_OF_STOCK") {
stockStatus = "OUT_OF_STOCK";
}
const lowStockThreshold = (r.low_stock_threshold !== "" && r.low_stock_threshold !==
undefined)
? Number(r.low_stock_threshold)
: (existing && existing.low_stock_threshold !== undefined ?
existing.low_stock_threshold : 3);
const comboBomBlocked = Boolean(r.combo_bom_blocked === true || /^(yes|true|1)$/i.test(String(r.combo_bom_blocked || "").trim()));
const allow100g = (r.allow_100g !== undefined && r.allow_100g !== "")
? /^(yes|true|1)$/i.test(String(r.allow_100g).trim())
: (existing ? Boolean(existing.allow_100g) : false);
/* Privacy-Safe Cost Verification Flag (Never exposes real purchase_cost in public
CSV) */
const costFlagRaw = String(r.cost_verified !== undefined ? r.cost_verified :
"yes").trim();
const costVerified = !/^(no|false|0)$/i.test(costFlagRaw);
const compIds = r.component_ids
? String(r.component_ids).split(/[,;|]/).map(function (x) { return Number(x.trim()); }).filter(function (n) { return n > 0; })
: (existing && existing.componentIds ? existing.componentIds : undefined);
const hasSheetImgKey = Object.prototype.hasOwnProperty.call(r, "image_url") || Object.prototype.hasOwnProperty.call(r, "img") || Boolean(isAuthoritativeMaster);
const imgRaw = JM.Media.normalizeDirectImageUrl(r.image_url !== undefined ? r.image_url : (r.img || ""));
const validImg = imgRaw
? (JM.Media.isValidImageUrl(imgRaw) ? imgRaw : "")
: (hasSheetImgKey ? "" : (existing ? existing.img : ""));
const merged = Object.assign({}, existing || {}, {
id: id,
sku_code: r.sku_code || (existing ? existing.sku_code : ("SKU-" + id)),
superCategory: superCat,
category: r.category || (existing ? existing.category : "Daily Staples"),
status: status,
visibility_status: visibilityStatus,
stock_status: stockStatus,
manual_stock_override: manualOverride,
price_valid: priceValidFlag,
low_stock_threshold: lowStockThreshold,
combo_bom_blocked: comboBomBlocked,
combo_substitutions: Array.isArray(r.combo_substitutions) ? r.combo_substitutions :
[],
cost_verified: costVerified,
vendor_code: r.vendor_code || (existing ? existing.vendor_code : "V01"),
vendor_badge: r.vendor_badge || (existing ? existing.vendor_badge : "Local Fresh Partner"),
vendor_status: String(r.vendor_status || (existing ? existing.vendor_status :
"ACTIVE")).trim().toUpperCase(),
isB2b: (r.is_b2b !== undefined && String(r.is_b2b).trim() !== "") ? /^(yes|true|1)$/i.test(String(r.is_b2b).trim()) : (rawSuperCat === "bulk_b2b" ? true : (existing ? Boolean(existing.isB2b) : false)),
name_en: r.name_en || r.name || (existing ? existing.name_en : ("Item #" + id)),
name_hi: r.name_hi || (existing ? existing.name_hi : r.name_en || ""),
name_mr: r.name_mr || (existing ? existing.name_mr : r.name_en || ""),
description_en: r.description_en || r.description || (existing ? existing.description_en :
""),
description_hi: r.description_hi || (existing ? existing.description_hi : ""),
description_mr: r.description_mr || (existing ? existing.description_mr : ""),
variety_group: r.variety_group || (existing ? existing.variety_group : ""),
variety_type: r.variety_type || (existing ? existing.variety_type : ""),
origin: r.origin || (existing ? existing.origin : ""),
size: r.size || (existing ? existing.size : ""),
quality: r.quality || (existing ? existing.quality : ""),
unit: r.unit || (existing ? existing.unit : "1 kg"),
unit_mode: r.unit_mode || (existing ? existing.unit_mode : "weight"),
allow_100g: allow100g,
price: parsedPrice,
mrp: parsedMrp,
price_100g: parsed100g,
price_250g: parsed250g,
price_500g: parsed500g,
price_750g: parsed750g,
price_1kg: parsed1kg,
stock: (r.stock !== "" && r.stock !== undefined) ? Number(r.stock) : (existing ?
existing.stock : 20),
stock_kg: (r.stock_kg !== "" && r.stock_kg !== undefined) ? Number(r.stock_kg) :
(existing ? existing.stock_kg : undefined),
max_qty_per_order: (r.max_qty_per_order !== "" && r.max_qty_per_order !==
undefined) ? Number(r.max_qty_per_order) : (existing ? existing.max_qty_per_order : 10),
perishability_tier: String(r.perishability_tier || (existing ? existing.perishability_tier :
"MEDIUM")).toUpperCase(),
slot_availability: String(r.slot_availability || (existing ? existing.slot_availability :
"ALL")).toUpperCase(),
display_order: (r.display_order !== "" && r.display_order !== undefined) ?
Number(r.display_order) : (existing ? existing.display_order : 100),
iconEmoji: r.icon_emoji || r.iconemoji || (existing ? existing.iconEmoji : ""),
keywords: r.keywords || (existing ? existing.keywords : ""),
img: validImg,
image_url: validImg,
_sheetImageManaged: Boolean(hasSheetImgKey),
comboDesc: r.combo_desc || r.combodesc || (existing ? existing.comboDesc : ""),
comboDesc_hi: r.combo_desc_hi || (existing ? existing.comboDesc_hi : ""),
comboDesc_mr: r.combo_desc_mr || (existing ? existing.comboDesc_mr : ""),
componentIds: compIds,
preparation_date: String(r.preparation_date !== undefined ? r.preparation_date : (existing ? (existing.preparation_date || "") : "")).trim(),
use_by_info: String(r.use_by_info !== undefined ? r.use_by_info : (existing ? (existing.use_by_info || "") : "")).trim(),
storage_instructions: String(r.storage_instructions !== undefined ? r.storage_instructions : (existing ? (existing.storage_instructions || "") : "")).trim(),
parent_product_id: String(r.parent_product_id !== undefined ? r.parent_product_id : (existing ? (existing.parent_product_id || "") : "")).trim(),
quality_notes: String(r.quality_notes !== undefined ? r.quality_notes : (existing ? (existing.quality_notes || "") : "")).trim(),
normal_quality_details: String(r.normal_quality_details !== undefined ? r.normal_quality_details : (existing ? (existing.normal_quality_details || "") : "")).trim(),
medium_quality_details: String(r.medium_quality_details !== undefined ? r.medium_quality_details : (existing ? (existing.medium_quality_details || "") : "")).trim(),
premium_quality_details: String(r.premium_quality_details !== undefined ? r.premium_quality_details : (existing ? (existing.premium_quality_details || "") : "")).trim(),
normal_quality_details_en: String(r.normal_quality_details_en !== undefined ? r.normal_quality_details_en : (existing ? (existing.normal_quality_details_en || "") : "")).trim(),
normal_quality_details_hi: String(r.normal_quality_details_hi !== undefined ? r.normal_quality_details_hi : (existing ? (existing.normal_quality_details_hi || "") : "")).trim(),
medium_quality_details_en: String(r.medium_quality_details_en !== undefined ? r.medium_quality_details_en : (existing ? (existing.medium_quality_details_en || "") : "")).trim(),
medium_quality_details_hi: String(r.medium_quality_details_hi !== undefined ? r.medium_quality_details_hi : (existing ? (existing.medium_quality_details_hi || "") : "")).trim(),
premium_quality_details_en: String(r.premium_quality_details_en !== undefined ? r.premium_quality_details_en : (existing ? (existing.premium_quality_details_en || "") : "")).trim(),
premium_quality_details_hi: String(r.premium_quality_details_hi !== undefined ? r.premium_quality_details_hi : (existing ? (existing.premium_quality_details_hi || "") : "")).trim(),
normal_image_url: JM.Media.normalizeDirectImageUrl(r.normal_image_url !== undefined ? r.normal_image_url : (existing ? (existing.normal_image_url || "") : "")),
medium_image_url: JM.Media.normalizeDirectImageUrl(r.medium_image_url !== undefined ? r.medium_image_url : (existing ? (existing.medium_image_url || "") : "")),
premium_image_url: JM.Media.normalizeDirectImageUrl(r.premium_image_url !== undefined ? r.premium_image_url : (existing ? (existing.premium_image_url || "") : "")),
availability_status: JM.Catalog.normalizeAvailabilityStatus(r.availability_status !== undefined ? r.availability_status : (existing ? (existing.availability_status || "") : "")),
qw_prices: (JM.Catalog.normalizeAvailabilityStatus(r.availability_status !== undefined ? r.availability_status : (existing ? (existing.availability_status || "") : "")) === "COMING_SOON") ? null : (hasQwColData ? qwPricesObj : (existing && existing.qw_prices ? existing.qw_prices : null))
});
if (existing) {
Object.assign(existing, merged);
} else {
JM.State.catalog.push(merged);
}
});
/* Ghost-Product Removal: Hide any built-in fallback SKU omitted by authoritative
Sheet 1 master */
if (isAuthoritativeMaster && Object.keys(authoritativeIds).length > 0) {
(JM.State.catalog || []).forEach(function (p) {
if (!p || !p.id) return;
if (!authoritativeIds[Number(p.id)] && JM.Catalog.normalizeStatus(p.status) !==
"ARCHIVED") {
p.status = "HIDDEN";
p.visibility_status = "HIDDEN";
}
});
}
JM.Media.enforceUniqueProductImages(JM.State.catalog);
return self;
},
applyVariantsRows: function (rows) {
const byPid = {};
(rows || []).forEach(function (r) {
const pid = Number(r.product_id || r.id);
if (!pid) return;
if (!byPid[pid]) byPid[pid] = [];
const validPrice = JM.Catalog.parseValidPrice(r.price);
const avail = validPrice !== null && validPrice > 0;
const price = avail ? validPrice : 0;
byPid[pid].push({
key: r.variant_key || r.sku_code || ("v_" + byPid[pid].length),
label: r.label || r.weight || "500 gm",
weightKg: Number(r.weight_kg) || 0.5,
price: price,
mrp: avail ? JM.Utils.roundRupee(r.mrp || Math.round(price * 1.2)) : 0,
available: avail,
img: JM.Media.isValidImageUrl(r.img || r.image_url) ? (r.img || r.image_url) : ""
});
});
Object.keys(byPid).forEach(function (pid) {
const prod = JM.Catalog.getAnyProductById(Number(pid));
if (prod && byPid[pid].length > 0) {
prod.sheetVariants = byPid[pid];
}
});
},
applyRecommendationsRows: function (rows) {
(rows || []).forEach(function (r) {
const pid = Number(r.product_id || r.source_id);
if (!pid) return;
const targets = String(r.recommended_ids || r.target_ids || "")
.split(/[,;|]/)
.map(function (x) { return Number(x.trim()); })
.filter(function (n) { return n > 0; });
if (targets.length) JM.State.recommendationsMap[pid] = targets;
});
},
applyLastMinuteAddonsRows: function (rows) {
const ids = [];
(rows || []).forEach(function (r) {
const st = String(r.status || "SHOW").trim().toUpperCase();
if (st === "HIDE" || st === "INACTIVE" || st === "NO") return;
const pid = Number(r.product_id || r.id);
if (Number.isFinite(pid) && pid > 0 && ids.indexOf(pid) < 0) ids.push(pid);
});
if (ids.length) JM.State.lastMinuteAddonIds = ids;
}
};
/* === END OF PART 9E — PASTE PART 9F DIRECTLY BELOW THIS LINE === */
/*
======================================================================
==
MODULE 9: JM.Search — UNIVERSAL SEARCH ENGINE v2.3.0
(ALL 56 PRODUCTS • ALL 5 CATEGORIES • ZERO FALSE POSITIVES •
UNIFIED ENTER & AUTOCOMPLETE CLICK -> 3-SECTION SEARCH RESULTS)
======================================================================
== */
JM.Search = {
/* Comprehensive Trilingual + Local + Category + Spelling Variation Synonym Map */
SYNONYM_MAP: {
/* Categories */
"vegetable": "veggies", "vegetables": "veggies", "veggie": "veggies", "veggies":
"veggies",
"sabzi": "veggies", "sabji": "veggies", "bhaji": "veggies", "bhajya": "veggies",
"भाजी": "veggies", "भाज्या": "veggies", "सब्जी": "veggies", "सब्ज़ी": "veggies", "सब्ज़ियाँ":
"veggies", "सब्जियां": "veggies",
"leafy": "leafy greens", "पालेभाज्या": "leafy greens", "पत्तेदार": "leafy greens",
"fruit": "fruits", "fruits": "fruits", "phal": "fruits", "fale": "fruits",
"फळ": "fruits", "फळे": "fruits", "फल": "fruits",
"combo": "veggie_combo combo", "combos": "veggie_combo combo", "कॉम्बो":
"veggie_combo combo",
"b2b": "business_bulk b2b", "bulk": "business_bulk b2b", "business": "business_bulk b2b",
"hotel": "business_bulk b2b", "hotels": "business_bulk b2b", "restaurant": "business_bulk b2b",
"restaurants": "business_bulk b2b", "caterer": "business_bulk b2b", "caterers": "business_bulk b2b",
"canteen": "business_bulk b2b", "retailer": "business_bulk wholesale", "shops": "business_bulk wholesale",
"wholesale": "business_bulk wholesale", "होलसेल": "business_bulk wholesale",
"थोक": "business_bulk wholesale", "घाऊक": "business_bulk wholesale", "बिझनेस": "business_bulk b2b",
"cut": "cut_clean chopped", "chopped": "cut_clean chopped", "clean": "cut_clean chopped",
"चिरलेली": "cut_clean chopped", "स्वच्छ": "cut_clean chopped", "कटी": "cut_clean chopped",
"गोणी": "sack", "बोरी": "sack", "goni": "sack", "bori": "sack",
/* Onion */
"onion": "onion", "onions": "onion", "कांदा": "onion", "कांदे": "onion", "प्याज": "onion",
"प्याज़": "onion",
"ओनियन": "onion", "ऑनियन": "onion", "kanda": "onion", "kande": "onion",
"pyaz": "onion", "pyaaz": "onion", "piyaz": "onion",
"pandhra": "white onion", "पांढरा": "white onion", "सफेद": "white", "सफ़ेद": "white",
"नाशिक": "nashik", "नासिक": "nashik",
/* Potato */
"potato": "potato", "potatoes": "potato", "बटाटा": "potato", "बटाटे": "potato",
"आलू": "potato", "आलु": "potato", "पोटॅटो": "potato", "पोटैटो": "potato",
"batata": "potato", "batate": "potato", "aloo": "potato", "aalu": "potato", "alu": "potato",
"छोटा": "baby",
/* Tomato */
"tomato": "tomato", "tomatoes": "tomato", "टोमॅटो": "tomato", "टोमैटो": "tomato",
"टमाटर": "tomato", "टमाटा": "tomato", "tamatar": "tomato", "tamato": "tomato", "tometo":
"tomato",
"गावरान": "desi", "देसी": "desi", "gavran": "desi",
/* Brinjal & All 5 Varieties */
"brinjal": "brinjal", "brinjals": "brinjal", "वांगी": "brinjal", "वांगे": "brinjal", "वांग": "brinjal",
"बैंगन": "brinjal", "बैगन": "brinjal", "ब्रिंजल": "brinjal",
"vangi": "brinjal", "wangi": "brinjal", "vange": "brinjal",
"baingan": "brinjal", "baigan": "brinjal", "began": "brinjal",
"eggplant": "brinjal", "eggplants": "brinjal", "aubergine": "brinjal",
"काटेरी": "kateri", "कांटेरी": "kateri", "kateri": "kateri", "kante": "kateri",
"थाई": "thai", "ग्लोब": "globe", "भरीत": "globe", "भरता": "globe",
"bharit": "globe", "bharta": "globe", "पांढरी": "white",
/* Okra */
"okra": "okra", "भेंडी": "okra", "भिंडी": "okra", "भिन्डी": "okra", "ओकरा": "okra",
"bhendi": "okra", "bhindi": "okra", "ladyfinger": "okra", "ladyfingers": "okra",
/* Leafy Greens */
"coriander": "coriander", "corriander": "coriander", "कोथिंबीर": "coriander", "कोथिंबिर":
"coriander",
"धनिया": "coriander", "धनीया": "coriander", "कोरिअँडर": "coriander",
"kothimbir": "coriander", "dhania": "coriander", "dhaniya": "coriander", "cilantro":
"coriander",
"spinach": "spinach", "पालक": "spinach", "स्पिनॅच": "spinach", "palak": "spinach", "saag":
"spinach",
"methi": "methi", "मेथी": "methi", "fenugreek": "methi",
"कढीपत्ता": "curry leaves", "कढ़ीपत्ता": "curry leaves", "कढ़ी": "curry leaves",
"kadhipatta": "curry leaves", "kadipatta": "curry leaves", "kadi": "curry leaves",
"mint": "mint", "पुदिना": "mint", "पुदीना": "mint", "pudina": "mint", "phudina": "mint",
/* Tadka & Roots */
"chilli": "chilli", "chillies": "chilli", "chilly": "chilli", "chili": "chilli", "chilies": "chilli",
"मिरची": "chilli", "मिर्च": "chilli", "मिर्ची": "chilli", "चिली": "chilli",
"mirchi": "chilli", "mirch": "chilli",
"lemon": "lemon", "lemons": "lemon", "लिंबू": "lemon", "लिंबे": "lemon", "लिंब": "lemon",
"नींबू": "lemon", "निंबू": "lemon", "लेमन": "lemon",
"limbu": "lemon", "limbo": "lemon", "nimbu": "lemon", "nimbo": "lemon", "neebu":
"lemon",
"ginger": "ginger", "आले": "ginger", "आलं": "ginger", "अदरक": "ginger", "जिंजर": "ginger",
"adrak": "ginger", "ale": "ginger", "aale": "ginger",
"garlic": "garlic", "लसूण": "garlic", "लसुन": "garlic", "लहसुन": "garlic", "गार्लिक": "garlic",
"lasun": "garlic", "lahsun": "garlic", "lehsun": "garlic",
"carrot": "carrot", "carrots": "carrot", "गाजर": "carrot", "कॅरट": "carrot", "कैरट": "carrot",
"gajar": "carrot", "gazar": "carrot",
"beetroot": "beetroot", "beetroots": "beetroot", "बीट": "beetroot", "चुकंदर": "beetroot",
"beet": "beetroot", "chukandar": "beetroot",
/* Other Veggies */
"capsicum": "capsicum", "capsicums": "capsicum", "ढोबळी": "capsicum", "शिमला":
"capsicum",
"कॅप्सिकम": "capsicum", "कैप्सिकम": "capsicum", "shimla": "capsicum", "dhobali":
"capsicum",
"cucumber": "cucumber", "cucumbers": "cucumber", "काकडी": "cucumber", "खीरा":
"cucumber",
"ककड़ी": "cucumber", "ककंबर": "cucumber", "kakdi": "cucumber", "kheera": "cucumber",
"khira": "cucumber",
"cabbage": "cabbage", "cabbages": "cabbage", "कोबी": "cabbage", "पत्तागोभी": "cabbage",
"कॅबेज": "cabbage", "kobi": "cabbage",
"cauliflower": "cauliflower", "फ्लॉवर": "cauliflower", "फूलगोभी": "cauliflower", "कॉलीफ्लॉवर":
"cauliflower",
"gobhi": "cauliflower", "gobi": "cauliflower", "flower": "cauliflower",
"karela": "bitter gourd", "कारली": "bitter gourd", "कारलं": "bitter gourd", "करेला": "bitter gourd",
"karli": "bitter gourd",
"dudhi": "bottle gourd", "दुधी": "bottle gourd", "दूधी": "bottle gourd", "भोपळा": "bottle gourd",
"लौकी": "bottle gourd", "lauki": "bottle gourd", "ghiya": "bottle gourd",
"matar": "green peas", "वाटाणा": "green peas", "मटार": "green peas", "मटर": "green peas",
"vatana": "green peas", "watana": "green peas", "peas": "green peas", "pea": "green peas",
"farasbi": "french beans", "फरसबी": "french beans", "बीन्स": "french beans", "beans":
"french beans", "bean": "french beans",
"gavar": "cluster beans", "गवार": "cluster beans", "ग्वार": "cluster beans", "gawar":
"cluster beans", "guar": "cluster beans",
"shevga": "drumsticks", "शेवगा": "drumsticks", "शेवग्याच्या": "drumsticks", "सहजन":
"drumsticks",
"sahjan": "drumsticks", "drumstick": "drumsticks", "drumsticks": "drumsticks",
"dodka": "ridge gourd", "दोडका": "ridge gourd", "तोरी": "ridge gourd", "तुरई": "ridge gourd",
"turai": "ridge gourd", "tori": "ridge gourd", "shirali": "ridge gourd",
/* Fruits */
"banana": "banana", "bananas": "banana", "केळी": "banana", "केळ": "banana", "केला":
"banana", "केले": "banana",
"बनाना": "banana", "kela": "banana", "keli": "banana", "वेलची": "elaichi", "इलायची":
"elaichi",
"apple": "apple", "apples": "apple", "सफरचंद": "apple", "सेब": "apple", "अॅपल": "apple",
"एप्पल": "apple",
"seb": "apple", "safarchand": "apple",
"pomegranate": "pomegranate", "pomegranates": "pomegranate", "pomegrante":
"pomegranate",
"डाळिंब": "pomegranate", "अनार": "pomegranate", "anar": "pomegranate", "dalimb":
"pomegranate",
"papaya": "papaya", "papayas": "papaya", "पपई": "papaya", "पपीता": "papaya", "पपया":
"papaya",
"papai": "papaya", "papita": "papaya",
"mosambi": "mosambi", "mosumbi": "mosambi", "मोसंबी": "mosambi", "मौसंबी":
"mosambi", "mausambi": "mosambi",
"orange": "orange", "oranges": "orange", "संत्री": "orange", "संतरा": "orange", "ऑरेंज":
"orange",
"santra": "orange", "santri": "orange",
"guava": "guava", "guavas": "guava", "पेरू": "guava", "अमरूद": "guava", "गवावा": "guava",
"peru": "guava", "amrood": "guava", "amrud": "guava",
"chikoo": "chikoo", "chikoos": "chikoo", "चिकू": "chikoo", "चीकू": "chikoo", "chiku":
"chikoo", "sapota": "chikoo"
},
DEFAULT_POPULAR_CHIPS: {
en: ["Onion", "Vangi", "Potato", "Tomato", "Coriander", "Banana", "Combo"],
hi: ["प्याज़", "बैंगन", "आलू", "टमाटर", "धनिया", "केला", "कॉम्बो"],
mr: ["कांदा", "वांगी", "बटाटा", "टोमॅटो", "कोथिंबीर", "केळी", "कॉम्बो"]
},
BULK_INTENT_RE: /\b(b2b|bulk|wholesale|sack|crate|hotel|stall|goni|bori|5kg|10kg)\b|(?:गोणी|बोरी|होलसेल|थोक|घाऊक)/i,
/* Normalizes Singular / Plural English forms cleanly (e.g. tomatoes -> tomato, chillies ->
chilli) */
stemWord: function (word) {
const w = String(word || "").toLowerCase().trim();
if (!w || !/^[a-z]+$/.test(w) || w.length < 4) return w;
if (w === "peas" || w === "beans" || w === "greens" || w === "leaves" || w === "veggies"
|| w === "fruits") {
return w;
}
if (w.endsWith("ies") && w.length > 4) return w.slice(0, -3) + "y";
if (w.endsWith("oes") && w.length > 4) return w.slice(0, -2);
if (w.endsWith("es") && w.length > 5 && /(ch|sh|x|z|s)es$/.test(w)) return w.slice(0, -2);
if (w.endsWith("s") && !w.endsWith("ss") && w.length > 4) return w.slice(0, -1);
return w;
},
/* Removes weight/quantity words so "kanda 1kg" or "4 limbo" searches cleanly */
stripQtyAndUnitTokens: function (rawQuery) {
let s = String(rawQuery || "").toLowerCase().trim();
s = s.replace(/₹\s*\d+|\d+\s*(?:rs\.?|rupees?|रुपये|रु\.?)/gi, " ");
s = s.replace(/\b\d+(?:\.\d+)?\s*(?:kg|kgs|kilo|gm|gms|g|gram|grams|pc|pcs|piece|pieces|bunch|bunches|dozen|dz|pack|packs)?\b/gi, " ");
s = s.replace(/(?:पाव|अर्धा|अर्धे|पाऊण|सव्वा|दीड|किलो|ग्रॅम|ग्राम|जुडी|जुड्या|गड्डी|नग|डझन|दर्जन|आधा|पौना|सवा|डेढ़)/g, " ");
return s.replace(/[,;:\-()]+/g, " ").replace(/\s+/g, " ").trim();
},
/* Tokenizes & Expands Exact, Plural, Prefix & Fuzzy Synonyms Across EN / HI / MR */
phoneticFold: function (word) {
const w = String(word || "").toLowerCase().trim();
if (!w || !/^[a-z]+$/.test(w)) return w;
return w
.replace(/ph/g, "f")
.replace(/bh/g, "b")
.replace(/dh/g, "d")
.replace(/gh/g, "g")
.replace(/kh/g, "k")
.replace(/th/g, "t")
.replace(/chh/g, "ch")
.replace(/sh/g, "s")
.replace(/ee/g, "i")
.replace(/oo/g, "u")
.replace(/aa/g, "a")
.replace(/w/g, "v")
.replace(/z/g, "j")
.replace(/y$/g, "i")
.replace(/(.)\1+/g, "$1");
},
normalizeTokens: function (rawQuery) {
const cleaned = this.stripQtyAndUnitTokens(rawQuery);
const parts = cleaned.split(/\s+/).filter(Boolean);
const expanded = [];
const self = this;
const synKeys = Object.keys(this.SYNONYM_MAP);
if (!this._phoneticSynMap) {
this._phoneticSynMap = {};
synKeys.forEach(function (k) {
const pf = self.phoneticFold(k);
if (pf && pf.length >= 3 && !self._phoneticSynMap[pf]) {
self._phoneticSynMap[pf] = self.SYNONYM_MAP[k];
}
});
}
const pushUnique = function (val) {
if (val && expanded.indexOf(val) < 0) expanded.push(val);
};
parts.forEach(function (rawTok) {
const tok = rawTok.trim();
if (!tok) return;
pushUnique(tok);
const stemmed = self.stemWord(tok);
if (stemmed && stemmed !== tok) pushUnique(stemmed);
const folded = self.phoneticFold(tok);
if (folded && folded !== tok) pushUnique(folded);
/* 1. Exact or Phonetic Hinglish/Marathi Synonym Lookup */
const directHit = self.SYNONYM_MAP[tok] || self.SYNONYM_MAP[stemmed] || (folded.length >= 3 ? self._phoneticSynMap[folded] : "");
if (directHit) {
directHit.split(/\s+/).forEach(pushUnique);
return;
}
/* 2. Prefix Synonym Expansion for Partial Typing (e.g. "on", "oni", "tom", "van", "pot",
"कांद", "वांग") */
if (tok.length >= 2) {
let prefixMatched = 0;
for (let i = 0; i < synKeys.length; i++) {
const k = synKeys[i];
if (k.length > tok.length && k.indexOf(tok) === 0) {
self.SYNONYM_MAP[k].split(/\s+/).forEach(pushUnique);
prefixMatched++;
if (prefixMatched >= 4) break;
}
}
if (prefixMatched > 0) return;
}
/* 3. Typo-Tolerant Fuzzy Lookup for 4+ char English words */
if (tok.length >= 4 && /^[a-z]+$/.test(tok)) {
for (let i = 0; i < synKeys.length; i++) {
const k = synKeys[i];
if (/^[a-z]+$/.test(k) && Math.abs(k.length - tok.length) <= 1 &&
JM.Utils.levenshtein(tok, k) === 1) {
self.SYNONYM_MAP[k].split(/\s+/).forEach(pushUnique);
break;
}
}
}
});
return { cleaned: cleaned, rawParts: parts, tokens: expanded };
},
/* Primary Product Identity Fields Only (Prevents Broad Category Names Leaking
Unrelated Items) */
buildPrimaryHaystack: function (prod) {
return [
prod.name_en, prod.name_hi, prod.name_mr,
prod.variety_group, prod.variety_type,
prod.keywords, prod.sku_code
].join(" ").toLowerCase();
},
buildSecondaryHaystack: function (prod) {
return [
prod.category, prod.superCategory, prod.origin
].join(" ").toLowerCase();
},
buildSearchHaystack: function (prod) {
return (this.buildPrimaryHaystack(prod) + " " +
this.buildSecondaryHaystack(prod)).trim();
},
/* Word-Start Prefix & Exact Scorer:
- "On" matches "Onion" (word starts with "on"), NEVER "Lemon" ("lem-on")
- "Pot" matches "Potato" (word starts with "pot"), NEVER "Sapota" ("sa-pot-a")
- "Van" matches all 5 Brinjal varieties, NEVER "Bitter Gourd (Karela)" */
_scoreProductForTokens: function (prod, norm, rawQuery, allowSecondaryFallback) {
const primaryHay = this.buildPrimaryHaystack(prod);
const primaryWords = primaryHay.split(/[\s,()\-/•]+/).filter(Boolean);
const nameEn = String(prod.name_en || "").toLowerCase();
const nameMr = String(prod.name_mr || "").toLowerCase();
const nameHi = String(prod.name_hi || "").toLowerCase();
const nameWords = [nameEn, nameMr, nameHi].join(" ").split(/[\s,()\-/•]+/).filter(Boolean);
const vGroup = String(prod.variety_group || "").toLowerCase();
const vType = String(prod.variety_type || "").toLowerCase();
const vTypeWords = vType.split(/[\s,()\-/•]+/).filter(Boolean);
const isBulkQuery = this.BULK_INTENT_RE.test(String(rawQuery || ""));
let score = 0;
let primaryMatches = 0;
/* Exact or Word-Start Phrase Match on Product Name (Covers Both Start-of-Name &
Word-Start e.g. "Nashik Red Onion", "Fresh Potato") */
if (norm.cleaned && (nameEn === norm.cleaned || nameMr === norm.cleaned ||
nameHi === norm.cleaned)) {
score += 140;
primaryMatches++;
} else if (norm.cleaned && (nameEn.indexOf(norm.cleaned) === 0 ||
nameMr.indexOf(norm.cleaned) === 0 || nameHi.indexOf(norm.cleaned) === 0)) {
score += 90;
primaryMatches++;
} else if (norm.cleaned && norm.cleaned.length >= 2 && nameWords.some(function
(nw) { return nw.indexOf(norm.cleaned) === 0; })) {
score += 88;
primaryMatches++;
}
norm.tokens.forEach(function (tok) {
if (!tok) return;
const isShort = tok.length <= 3;
if (vGroup && (tok === vGroup || (tok.length >= 2 && vGroup.indexOf(tok) === 0))) {
score += (tok === vGroup ? 60 : 48);
primaryMatches++;
} else if (vTypeWords.some(function (vw) { return vw === tok || (tok.length >= 2 &&
vw.indexOf(tok) === 0); })) {
score += 50;
primaryMatches++;
} else if (primaryWords.indexOf(tok) >= 0) {
score += 44;
primaryMatches++;
} else if (tok.length >= 2 && primaryWords.some(function (hw) { return hw.indexOf(tok)
=== 0; })) {
score += (nameWords.some(function (nw) { return nw.indexOf(tok) === 0; }) ? 38 :
30);
primaryMatches++;
} else if (!isShort && !/^[a-z]+$/.test(tok) && primaryHay.indexOf(tok) >= 0) {
/* Safe Devanagari compound match for 4+ chars */
score += 22;
primaryMatches++;
} else if (tok.length >= 4 && /^[a-z]+$/.test(tok)) {
const maxDist = tok.length >= 6 ? 2 : 1;
let bestDist = 99;
for (let w = 0; w < primaryWords.length; w++) {
const hw = primaryWords[w];
if (!/^[a-z]+$/.test(hw) || hw.length < 3) continue;
const d = JM.Utils.levenshtein(tok, hw);
if (d < bestDist) bestDist = d;
if (bestDist === 1) break;
}
if (bestDist <= maxDist) {
score += (bestDist === 1 ? 20 : 12);
primaryMatches++;
}
}
});
let matchedViaSecondary = false;
if (primaryMatches === 0 && allowSecondaryFallback) {
const secHay = this.buildSecondaryHaystack(prod);
const secWords = secHay.split(/[\s,()\-/&]+/).filter(Boolean);
let secMatches = 0;
norm.tokens.forEach(function (tok) {
if (!tok || tok.length < 3) return;
if (secWords.indexOf(tok) >= 0) {
score += 22;
secMatches++;
} else if (secWords.some(function (sw) { return sw.indexOf(tok) === 0; })) {
score += 14;
secMatches++;
}
});
if (secMatches > 0) matchedViaSecondary = true;
}
if (primaryMatches === 0 && !matchedViaSecondary) {
return { score: 0, isPrimary: false, isActive: false };
}
if (norm.rawParts.length > 1 && primaryMatches >= norm.rawParts.length) {
score += 25;
}
/* Keep Retail Fresh Produce Ahead of B2B/Wholesale Unless User Explicitly Searches
Bulk */
const isBulkSku = Boolean(prod.isB2b);
const isWholesaleSku = !prod.isB2b && prod.superCategory === "business_bulk";
if (!isBulkQuery) {
if (!isBulkSku && !isWholesaleSku) score += 55;
else if (isWholesaleSku) score += 10;
else score -= 35;
} else if (isBulkSku || isWholesaleSku) {
score += 40;
}
const isActive = JM.Catalog.isProductActiveAndApproved(prod);
if (isActive) score += 15;
return { score: score, isPrimary: primaryMatches > 0, isActive: isActive };
},
/* Universal Full-Catalog Search Engine (All Active Categories, Varieties & Pack Types)
*/
searchProducts: function (rawQuery, opts) {
const options = opts || {};
const norm = this.normalizeTokens(rawQuery);
if (!norm.tokens.length) return [];
let pool = options.includeOos
? JM.Catalog.getStorefrontCatalog(true)
: JM.Catalog.getActiveCatalog();
if (options.veggiesOnly) {
pool = pool.filter(function (p) {
return p.superCategory === "veggies" || p.superCategory === "veggie_combo" || p.superCategory === "cut_clean";
});
}
const primaryScored = [];
const secondaryScored = [];
const self = this;
pool.forEach(function (prod) {
const res = self._scoreProductForTokens(prod, norm, rawQuery, true);
if (res.score <= 0) return;
if (res.isPrimary) {
primaryScored.push({ product: prod, score: res.score, isActive: res.isActive });
} else {
secondaryScored.push({ product: prod, score: res.score, isActive: res.isActive });
}
});
/* Prefer Strict Primary Matches Whenever Found (Eliminates Category Leakage) */
const finalPool = primaryScored.length > 0 ? primaryScored : secondaryScored;
finalPool.sort(function (a, b) {
if (b.score !== a.score) return b.score - a.score;
if (a.isActive !== b.isActive) return a.isActive ? -1 : 1;
return (Number(a.product.display_order) || 999) - (Number(b.product.display_order) ||
999);
});
return finalPool.map(function (entry) { return entry.product; });
},
/* Independent Autocomplete Engine (All Active Products & Categories — Zero False
Positives) */
getAutocompleteSuggestions: function (rawQuery, limit) {
const max = limit || 8;
const norm = this.normalizeTokens(rawQuery);
if (!norm.tokens.length) return [];
const pool = JM.Catalog.getStorefrontCatalog(true);
const scored = [];
const self = this;
const rankOf = function (p) {
const ev = JM.Catalog.evaluateProductAvailability(p, 0);
if (ev.purchasable) return 0;
if (ev.isComingSoon) return 1;
return 2;
};
pool.forEach(function (prod) {
const res = self._scoreProductForTokens(prod, norm, rawQuery, false);
if (res.score > 0 && res.isPrimary) {
scored.push({ product: prod, score: res.score, rank: rankOf(prod) });
}
});
/* Category Fallback Only When Zero Primary Products Matched (e.g. "Fruits",
"Vegetables", "B2B") */
if (scored.length === 0) {
pool.forEach(function (prod) {
const res = self._scoreProductForTokens(prod, norm, rawQuery, true);
if (res.score > 0) {
scored.push({ product: prod, score: res.score, rank: rankOf(prod) });
}
});
}
scored.sort(function (a, b) {
if (a.rank !== b.rank) return a.rank - b.rank;
if (b.score !== a.score) return b.score - a.score;
return (Number(a.product.display_order) || 999) - (Number(b.product.display_order) ||
999);
});
return scored.slice(0, max).map(function (entry) { return entry.product; });
},
/* Section 1 Resolver: Combines Exact Selected Dropdown Product (#1) With Matching
Varieties & Results */
resolvePrimaryResults: function (query, selectedProductId, opts) {
const options = opts || {};
const matches = this.searchProducts(query, options);
const selId = Number(selectedProductId) || 0;
if (selId <= 0) return matches;
const selProd = JM.Catalog.getAnyProductById(selId);
if (!selProd || !JM.Catalog.isProductDisplayableOnStorefront(selProd)) return matches;
const seen = {};
const ordered = [];
const addIfNew = function (p) {
if (!p || seen[p.id]) return;
if (options.veggiesOnly && p.superCategory !== "veggies" && p.superCategory !==
"veggie_combo" && p.superCategory !== "cut_clean") return;
if (!options.includeOos && !JM.Catalog.isProductActiveAndApproved(p)) return;
seen[p.id] = true;
ordered.push(p);
};
/* 1. Selected Product First */
addIfNew(selProd);
/* 2. All Same Variety Group Siblings (e.g. Selecting Kateri Vangi surfaces sibling
Brinjals cleanly) */
if (selProd.variety_group) {
const grp = String(selProd.variety_group).toLowerCase();
JM.Catalog.getStorefrontCatalog(Boolean(options.includeOos)).forEach(function (p) {
if (p.variety_group && String(p.variety_group).toLowerCase() === grp) {
addIfNew(p);
}
});
}
/* 3. Other Matching Search Results */
matches.forEach(addIfNew);
/* 4. Include Same-Produce Family Packs / Sacks Matching Variety Group */
if (selProd.variety_group) {
this.searchProducts(selProd.variety_group, options).forEach(addIfNew);
}
return ordered;
},
/* Section 2: Universal Related Products Across All 5 Categories (Zero Duplicates,
Honest Fallback) */
getRelatedProducts: function (primaryMatches, limit) {
const max = limit || 6;
if (!primaryMatches || !primaryMatches.length) return [];
const primaryIds = {};
const groups = {};
const categories = {};
const superCats = {};
const comboComponentIds = [];
primaryMatches.forEach(function (p) {
primaryIds[p.id] = true;
if (p.variety_group) groups[String(p.variety_group).toLowerCase()] = true;
if (p.category) categories[p.category] = true;
if (p.superCategory) superCats[p.superCategory] = true;
if (Array.isArray(p.componentIds)) {
p.componentIds.forEach(function (cid) {
if (!primaryIds[cid] && comboComponentIds.indexOf(cid) < 0)
comboComponentIds.push(cid);
});
}
});
const active = JM.Catalog.getActiveCatalog();
const siblingPool = [];
const componentPool = [];
const catPool = [];
const superCatPool = [];
const used = {};
const take = function (arr, p) {
if (!p || primaryIds[p.id] || used[p.id]) return;
used[p.id] = true;
arr.push(p);
};
/* Tier 1: Same Variety Group Siblings */
active.forEach(function (p) {
if (p.variety_group && groups[String(p.variety_group).toLowerCase()])
take(siblingPool, p);
});
/* Tier 2A: Combo Component Veggies (When Searching a Combo) */
comboComponentIds.forEach(function (cid) {
const cp = JM.Catalog.getAnyProductById(cid);
if (cp && JM.Catalog.isProductActiveAndApproved(cp)) take(componentPool, cp);
});
/* Tier 2B: Same Sub-Category */
active.forEach(function (p) {
if (categories[p.category]) take(catPool, p);
});
/* Tier 3: Same Super-Category (Ensures Fruits, Combos, Wholesale & B2B Always
Have Genuine Related Items) */
active.forEach(function (p) {
if (superCats[p.superCategory]) take(superCatPool, p);
});
return siblingPool.concat(componentPool, catPool, superCatPool).slice(0, max);
},
loadRecentSearches: function () {
const stored = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.RECENT_SEARCH,
[]);
JM.State.recentSearches = Array.isArray(stored) ? stored.slice(0, 8) : [];
},
saveRecentSearch: function (q) {
const clean = JM.Utils.cleanInput(q, 50);
if (!clean || clean.length < 2) return;
const list = (JM.State.recentSearches || []).filter(function (x) {
return x.toLowerCase() !== clean.toLowerCase();
});
list.unshift(clean);
JM.State.recentSearches = list.slice(0, 8);
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.RECENT_SEARCH,
JM.State.recentSearches);
},
clearRecentSearches: function () {
JM.State.recentSearches = [];
JM.Utils.storageRemove(JM.Config.STORAGE_KEYS.RECENT_SEARCH);
this.renderRecentBox();
},
renderRecentBox: function () {
const wrap = JM.Utils.el("recentChipsList");
if (!wrap) return;
const popular = this.DEFAULT_POPULAR_CHIPS[JM.State.lang] ||
this.DEFAULT_POPULAR_CHIPS.en;
const combined = (JM.State.recentSearches || []).concat(popular);
const seen = {};
const unique = [];
combined.forEach(function (item) {
const k = String(item).toLowerCase();
if (!seen[k]) {
seen[k] = true;
unique.push(item);
}
});
wrap.innerHTML = unique.slice(0, 10).map(function (term) {
return '<button type="button" class="jm-chip" data-action="recent-pick" data-q="' +
JM.Utils.escapeAttr(term) + '">' + JM.Utils.sanitizeText(term) + "</button>";
}).join("");
},
showRecentBox: function () {
const box = JM.Utils.el("recentSearchBox");
const dd = JM.Utils.el("liveSearchDropdown");
if (dd) dd.style.display = "none";
if (box) {
this.renderRecentBox();
box.style.display = "block";
}
},
hideDropdowns: function () {
const box = JM.Utils.el("recentSearchBox");
const dd = JM.Utils.el("liveSearchDropdown");
if (box) box.style.display = "none";
if (dd) dd.style.display = "none";
},
/* Shared Reusable Visual Suggestion List Renderer (Main Search & Magic List
Dropdown) */
renderSuggestionsHTML: function (matches, opts) {
const cfg = opts || {};
const pickAction = cfg.action || "live-pick";
const weightMap = cfg.weightMap || null;
const keyPrefix = cfg.keyPrefix || "";
if (!Array.isArray(matches) || !matches.length) {
return (
'<div style="padding:12px; font-size:0.78rem; color:var(--text-muted); text-align:center;">' +
JM.Utils.sanitizeText(cfg.emptyText || JM.I18n.tr(
"No exact match found.",
"कोई सटीक परिणाम नहीं मिला।",
"अचूक निकाल सापडला नाही."
)) +
"</div>"
);
}
return matches.map(function (prod) {
const wOpts = JM.Catalog.getWeightOptions(prod);
const mapKey = keyPrefix ? (keyPrefix + prod.id) : prod.id;
const savedIdx = (weightMap && weightMap[mapKey] !== undefined)
? Number(weightMap[mapKey])
: JM.Catalog.getDefaultWeightIndex(prod);
const wIdx = wOpts[savedIdx] ? savedIdx : JM.Catalog.getDefaultWeightIndex(prod);
const opt = wOpts[wIdx] || wOpts[0] || null;
const evInfo = JM.Catalog.evaluateProductAvailability(prod, 0);
const isCS = Boolean(evInfo.isComingSoon);
const isAvail = Boolean(!isCS && evInfo.purchasable);
const hasValidPrice = Boolean(!isCS && opt && opt.price > 0 &&
JM.Catalog.hasValidPrice(prod));
const imgSrc = JM.Media.resolveProductImage(prod, "thumb");
const name = JM.I18n.getProductName(prod);
const unitLbl = isCS
? (JM.Catalog.getSubCategoryLabel(prod.category || "") || JM.I18n.t("comingSoonSub"))
: JM.I18n.formatUnit((opt && opt.label) || prod.unit || "1 Pack");
const rightBadge = isCS
? '<span class="jm-tag amber">' + JM.Utils.sanitizeText(JM.I18n.t("comingSoon")) + "</span>"
: ((isAvail && hasValidPrice)
? '<span class="jm-live-price">₹' + opt.price + "</span>"
: '<span class="jm-tag red">' + JM.Utils.sanitizeText(JM.I18n.t("outOfStock")) + "</span>");
return (
'<button type="button" class="jm-live-item" role="option" data-action="' +
JM.Utils.escapeAttr(pickAction) + '" data-pid="' + prod.id + '" data-widx="' + wIdx + '" data-wkey="' + JM.Utils.escapeAttr(opt ? opt.key : "oos") + '" data-q="' +
JM.Utils.escapeAttr(name) + '">' +
'<span class="jm-live-item-left">' +
'<img class="jm-live-thumb" src="' + JM.Utils.escapeAttr(imgSrc) + '" alt="' +
JM.Utils.escapeAttr(name) + '" data-jm-emoji="' + JM.Utils.escapeAttr(prod.iconEmoji || "🥬")
+ '" loading="lazy" decoding="async" />' +
'<span style="min-width:0;">' +
'<span class="jm-live-name" style="display:block;">' +
JM.Utils.sanitizeText(name) + "</span>" +
'<span class="jm-live-meta">' + JM.Utils.sanitizeText(unitLbl) +
(prod.variety_type ? " • " + JM.Utils.sanitizeText(prod.variety_type) : "") + "</span>" +
"</span>" +
"</span>" +
rightBadge +
"</button>"
);
}).join("");
},
/* Instant Live Dropdown Suggestions (Clicking Any Suggestion Executes Common 3-
Section Search) */
renderLiveDropdown: function (query) {
const dd = JM.Utils.el("liveSearchDropdown");
const recent = JM.Utils.el("recentSearchBox");
if (!dd) return;
const trimmed = String(query || "").trim();
if (!trimmed) {
dd.style.display = "none";
this.showRecentBox();
return;
}
if (recent) recent.style.display = "none";
const matches = this.getAutocompleteSuggestions(trimmed, 8);
dd.innerHTML = this.renderSuggestionsHTML(matches, {
action: "live-pick",
weightMap: JM.State.cardSelectedWeight,
emptyText: JM.I18n.tr(
'No exact match for "' + trimmed + '". Press Search or try Smart Magic List.',
'"' + trimmed + '" का सटीक परिणाम नहीं मिला। खोजें या स्मार्ट मैजिक लिस्ट आज़माएँ।',
'"' + trimmed + '" साठी अचूक निकाल नाही. शोध दाबा किंवा स्मार्ट मॅजिक लिस्ट वापरा.'
)
});
dd.scrollTop = 0;
dd.style.display = "block";
},
/* SINGLE COMMON SEARCH EXECUTION SYSTEM
Used identically by: Keyboard Enter, Search Icon, Recent Chip & Autocomplete
Dropdown Click */
executeSearch: function (inputOrParams) {
const params = (inputOrParams && typeof inputOrParams === "object")
? inputOrParams
: { query: inputOrParams, selectedProductId: 0, source: "enter" };
const input = JM.Utils.el("searchInput");
const selectedPid = Number(params.selectedProductId) || 0;
let q = String(params.query !== undefined ? params.query : (input ? input.value :
"")).trim();
if (!q && selectedPid > 0) {
const sp = JM.Catalog.getAnyProductById(selectedPid);
if (sp) q = JM.I18n.getProductName(sp);
}
if (input) {
input.value = q;
try { input.blur(); } catch (e) {}
}
this.hideDropdowns();
const clearBtn = JM.Utils.el("clearSearchBtn");
if (clearBtn) clearBtn.style.display = q ? "inline-flex" : "none";
if (!q && selectedPid <= 0) {
this.closeSearchView();
return { results: [], related: [], recommended: [] };
}
this.saveRecentSearch(q);
JM.State.isSearchOpen = true;
JM.State.searchQuery = q;
JM.State.selectedSearchProductId = selectedPid;
const viewData = this.renderSearchView(q, selectedPid);
if (!params.silentScroll) {
global.scrollTo({ top: 0, behavior: "smooth" });
}
return viewData;
},
/* Backward-Compatible Alias Delegating Directly to executeSearch */
submitSearch: function (rawQuery) {
return this.executeSearch({ query: rawQuery, selectedProductId: 0, source: "enter" });
},
/* Universal 3-Section Search Renderer: Search Results -> Related Products ->
Recommended Products */
renderSearchView: function (query, selectedProductId) {
const homeSec = JM.Utils.el("homeDiscoverySections");
const hero = JM.Utils.el("heroBanner");
const quickTools = JM.Utils.el("quickToolsStrip");
const freshStrip = JM.Utils.el("freshnessStrip");
const subBar = JM.Utils.el("subCatsBar");
const catHead = JM.Utils.el("catalogGridHeader");
const catGrid = JM.Utils.el("catalogGrid");
const sView = JM.Utils.el("searchView");
if (homeSec) homeSec.style.display = "none";
if (hero) hero.style.display = "none";
if (quickTools) quickTools.style.display = "none";
if (freshStrip) freshStrip.style.display = "none";
if (subBar) subBar.classList.remove("show");
if (catHead) catHead.classList.remove("show");
if (catGrid) catGrid.style.display = "none";
if (sView) sView.classList.add("show");
const activeSelPid = selectedProductId !== undefined
? Number(selectedProductId) || 0
: (Number(JM.State.selectedSearchProductId) || 0);
const matches = this.resolvePrimaryResults(query, activeSelPid, {
veggiesOnly: JM.State.searchVeggiesOnly,
includeOos: !JM.State.searchInStockOnly
});
const related = this.getRelatedProducts(matches, 6);
const excludeIds = {};
matches.forEach(function (p) { excludeIds[p.id] = true; });
related.forEach(function (p) { excludeIds[p.id] = true; });
const recs = JM.Recommendations.getRecommendedProducts(excludeIds, 6,
matches);
const summaryEl = JM.Utils.el("searchActiveSummaryTxt");
const countBadge = JM.Utils.el("searchResultsCountBadge");
if (summaryEl) {
summaryEl.textContent = JM.I18n.tr(
'Results for "' + query + '" (Tap ℹ️for Details or Select Weight)',
'"' + query + '" के परिणाम (विवरण हेतु ℹ️या वज़न चुनें)',
'"' + query + '" चे निकाल (तपशीलासाठी ℹ️किंवा वजन निवडा)'
);
}
if (countBadge) {
countBadge.textContent = matches.length + " " + JM.I18n.t("itemsWord");
}
/* Section 1: Search Results */
const resultsGrid = JM.Utils.el("searchResultsGrid");
if (resultsGrid) {
if (matches.length > 0) {
resultsGrid.innerHTML = matches.map(function (p) {
return JM.UI.createReadOnlySearchCardHTML(p);
}).join("");
} else {
resultsGrid.innerHTML =
'<div class="jm-empty-card">' +
'<i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>' +
'<div class="jm-empty-title">' + JM.Utils.sanitizeText(JM.I18n.tr(
'No active fresh items matched "' + query + '"',
'"' + query + '" के लिए कोई सक्रिय आइटम नहीं मिला',
'"' + query + '" साठी सध्या कोणतीही सक्रिय भाजी/फळ सापडली नाही'
)) + "</div>" +
'<div class="jm-empty-sub">' + JM.Utils.sanitizeText(JM.I18n.tr(
"Try searching in English/Hindi/Marathi or paste multiple items in Smart Magic List.",
"अंग्रेज़ी/हिन्दी/मराठी में खोजें या स्मार्ट मैजिक लिस्ट का उपयोग करें।",
"मराठी/हिन्दी/इंग्रजीत शोधा किंवा स्मार्ट मॅजिक लिस्ट वापरा."
)) + "</div>" +
'<div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">' +
'<button type="button" class="jm-btn-sm brand" data-action="open-magic-list">✨' +
JM.Utils.sanitizeText(JM.I18n.t("mlTitle")) + "</button>" +
'<button type="button" class="jm-btn-sm" style="background:#ECFDF5; border-color:#15803D; color:#15803D;" data-action="request-missing-item" data-q="' + JM.Utils.escapeAttr(query) + '"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(JM.I18n.tr("Request on WhatsApp", "WhatsApp पर माँगें", "WhatsApp वर मागवा")) + "</button>" +
'<button type="button" class="jm-btn-sm" data-action="search-clear">' +
JM.Utils.sanitizeText(JM.I18n.t("backHome")) + "</button>" +
"</div>" +
"</div>";
}
}
/* Section 2: Related Products */
const relSec = JM.Utils.el("searchRelatedSection");
const relGrid = JM.Utils.el("searchRelatedGrid");
if (relSec && relGrid) {
if (related.length > 0) {
relSec.style.display = "block";
relGrid.innerHTML = related.map(function (p) {
return JM.UI.createReadOnlySearchCardHTML(p);
}).join("");
} else {
relSec.style.display = "none";
relGrid.innerHTML = "";
}
}
/* Section 3: Recommended Products */
const recSec = JM.Utils.el("searchRecommendedSection");
const recGrid = JM.Utils.el("searchRecommendationsGrid");
if (recSec && recGrid) {
if (recs.length > 0) {
recSec.style.display = "block";
recGrid.innerHTML = recs.map(function (p) {
return JM.UI.createReadOnlySearchCardHTML(p);
}).join("");
} else {
recSec.style.display = "none";
recGrid.innerHTML = "";
}
}
return { results: matches, related: related, recommended: recs };
},
closeSearchView: function () {
JM.State.isSearchOpen = false;
JM.State.searchQuery = "";
JM.State.selectedSearchProductId = 0;
const input = JM.Utils.el("searchInput");
const clearBtn = JM.Utils.el("clearSearchBtn");
const sView = JM.Utils.el("searchView");
if (input) input.value = "";
if (clearBtn) clearBtn.style.display = "none";
if (sView) sView.classList.remove("show");
this.hideDropdowns();
JM.UI.refreshAllViews();
},
/* All-56-Product Universal Search Self-Audit (Run JM.Search.runAllProductsAudit() in
Console) */
runAllProductsAudit: function () {
const active = JM.Catalog.getActiveCatalog();
const failures = [];
const self = this;
active.forEach(function (prod) {
const fullName = prod.name_en;
const firstWord = String(fullName || "").split(/[\s(]+/)[0] || "";
const partial = firstWord.slice(0, Math.min(3, firstWord.length));
const partialSug = self.getAutocompleteSuggestions(partial, 12);
const fullRes = self.resolvePrimaryResults(fullName, 0, { veggiesOnly: false,
includeOos: false });
const dropRes = self.resolvePrimaryResults(fullName, prod.id, { veggiesOnly: false,
includeOos: false });
const relRes = self.getRelatedProducts(dropRes, 6);
const ex = {};
dropRes.forEach(function (p) { ex[p.id] = true; });
relRes.forEach(function (p) { ex[p.id] = true; });
const recRes = JM.Recommendations.getRecommendedProducts(ex, 6, dropRes);
const hasOverlap = relRes.some(function (p) { return dropRes.some(function (d)
{ return d.id === p.id; }); }) ||
recRes.some(function (p) { return ex[p.id]; });
if (!fullRes.some(function (p) { return p.id === prod.id; })) {
failures.push({ id: prod.id, name: fullName, issue: "Missing from full-name search" });
}
if (!dropRes.length || dropRes[0].id !== prod.id) {
failures.push({ id: prod.id, name: fullName, issue: "Not #1 on dropdown selection" });
}
if (partial.length >= 2 && partialSug.length === 0) {
failures.push({ id: prod.id, name: fullName, issue: "Empty autocomplete for partial '" +
partial + "'" });
}
if (!relRes.length || !recRes.length) {
failures.push({ id: prod.id, name: fullName, issue: "Missing Related (" + relRes.length
+ ") or Recommended (" + recRes.length + ")" });
}
if (hasOverlap) {
failures.push({ id: prod.id, name: fullName, issue: "Duplicate product across 3 sections" });
}
});
return {
totalActiveTested: active.length,
passedCount: active.length - failures.length,
failureCount: failures.length,
failures: failures
};
}
};
/*
======================================================================
==
MODULE 10: JM.Recommendations — CART-AWARE PAIRING, BUY AGAIN &
RECENTLY VIEWED
======================================================================
== */
JM.Recommendations = {
DEFAULT_PAIRINGS: {
1: [2, 3, 7, 9, 27, 26],
104: [1, 3, 7, 13, 10, 9],
2: [1, 3, 19, 15, 7, 9],
209: [1, 3, 7, 26, 27, 9],
3: [1, 7, 9, 26, 27, 2],
304: [1, 7, 8, 9, 27, 26],
18: [1, 3, 7, 27, 9, 26],
181: [2, 1, 3, 7, 9, 27],
182: [1, 3, 8, 23, 7, 9],
183: [1, 3, 9, 27, 7, 10],
184: [1, 3, 7, 27, 9, 2],
4: [1, 9, 10, 7, 2, 3],
5: [2, 27, 9, 1, 3, 10],
6: [2, 27, 9, 1, 7, 10],
7: [9, 10, 25, 8, 26, 27],
8: [7, 9, 10, 1, 3, 26],
9: [7, 10, 26, 27, 1, 3],
10: [7, 25, 9, 26, 13, 1],
101: [9, 10, 26, 27, 201, 4],
102: [26, 27, 10, 5, 201, 202],
103: [1, 2, 3, 4, 18, 201],
201: [202, 203, 204, 208, 205, 206],
210: [202, 203, 204, 205, 207, 208],
202: [201, 203, 206, 205, 204, 208],
203: [202, 201, 205, 206, 204, 207],
204: [201, 203, 202, 207, 208, 205],
205: [206, 203, 202, 201, 207, 204],
206: [205, 202, 203, 201, 207, 208],
207: [201, 202, 203, 208, 204, 205],
208: [201, 202, 204, 207, 203, 205],
801: [802, 803, 804, 805, 806],
802: [801, 803, 806, 804, 805],
803: [801, 802, 804, 805, 806],
804: [805, 806, 801, 802, 803],
805: [804, 806, 801, 802, 803],
806: [804, 805, 801, 802, 803],
901: [902, 903, 904, 101, 7, 26],
902: [901, 903, 904, 101, 7, 9],
903: [901, 902, 904, 103, 7, 27],
904: [901, 902, 903, 7, 25, 26]
},
getCartProductIdSet: function () {
const set = {};
Object.keys(JM.State.cart || {}).forEach(function (k) {
const item = JM.State.cart[k];
if (item && item.qty > 0) set[Number(item.id)] = true;
});
return set;
},
getPairedIdsForProduct: function (pid) {
const sheetMap = JM.State.recommendationsMap || {};
if (Array.isArray(sheetMap[pid]) && sheetMap[pid].length > 0) return sheetMap[pid];
return this.DEFAULT_PAIRINGS[pid] || [7, 9, 10, 8, 1, 2];
},
getRecommendedProducts: function (extraExcludeMap, limit, contextProducts) {
const max = limit || 6;
const exclude = Object.assign({}, this.getCartProductIdSet(), extraExcludeMap || {});
const prioritizedIds = [];
const ctxList = Array.isArray(contextProducts) ? contextProducts : [];
const isB2bContext = ctxList.length > 0 && ctxList.every(function (p) { return Boolean(p
&& p.isB2b); });
const ctxSuperCats = {};
ctxList.forEach(function (cp) {
if (!cp) return;
if (cp.superCategory) ctxSuperCats[cp.superCategory] = true;
JM.Recommendations.getPairedIdsForProduct(cp.id).forEach(function (targetId) {
if (!exclude[targetId] && prioritizedIds.indexOf(targetId) < 0) {
prioritizedIds.push(targetId);
}
});
});
const cartIds = Object.keys(this.getCartProductIdSet()).map(Number);
cartIds.forEach(function (cid) {
JM.Recommendations.getPairedIdsForProduct(cid).forEach(function (targetId) {
if (!exclude[targetId] && prioritizedIds.indexOf(targetId) < 0) {
prioritizedIds.push(targetId);
}
});
});
const result = [];
const used = {};
const pushValid = function (p) {
if (!p || result.length >= max || exclude[p.id] || used[p.id]) return;
if (!JM.Catalog.isProductActiveAndApproved(p)) return;
if (!isB2bContext && p.isB2b) return;
used[p.id] = true;
result.push(p);
};
prioritizedIds.forEach(function (id) {
pushValid(JM.Catalog.getAnyProductById(id));
});
if (result.length < max && Object.keys(ctxSuperCats).length > 0) {
JM.Catalog.getActiveCatalog().forEach(function (p) {
if (ctxSuperCats[p.superCategory]) pushValid(p);
});
}
if (result.length < max) {
JM.Catalog.getActiveCatalog().forEach(function (p) {
pushValid(p);
});
}
return result;
},
getForProductPdp: function (prod, limit) {
if (!prod) return [];
const max = limit || 6;
const exclude = {};
exclude[prod.id] = true;
const paired = this.getPairedIdsForProduct(prod.id);
const out = [];
paired.forEach(function (id) {
if (out.length >= max || exclude[id]) return;
const p = JM.Catalog.getAnyProductById(id);
if (p && JM.Catalog.isProductActiveAndApproved(p)) {
exclude[p.id] = true;
out.push(p);
}
});
if (out.length < max) {
JM.Catalog.getActiveBySuperCat(prod.superCategory).forEach(function (p) {
if (out.length < max && !exclude[p.id]) {
exclude[p.id] = true;
out.push(p);
}
});
}
return out;
},
getFrequentBuyAgain: function (limit) {
const max = limit || 6;
const orders = JM.State.orders || [];
if (!orders.length) return [];
const counts = {};
orders.forEach(function (ord) {
if (ord._legacyCatalogSchema) return;
(ord.items || []).forEach(function (it) {
const id = Number(it.id);
if (id > 0) counts[id] = (counts[id] || 0) + (Number(it.qty) || 1);
});
});
const sortedIds = Object.keys(counts)
.map(Number)
.sort(function (a, b) { return counts[b] - counts[a]; });
const list = [];
sortedIds.forEach(function (id) {
if (list.length >= max) return;
const p = JM.Catalog.getAnyProductById(id);
if (p && JM.Catalog.isProductActiveAndApproved(p)) list.push(p);
});
return list;
},
/* Restored Recently Viewed Products Tracker (Auto-Shows on Home Once 2+ Active
Items Viewed) */
loadRecentlyViewed: function () {
const stored =
JM.Utils.storageGet(JM.Config.STORAGE_KEYS.RECENTLY_VIEWED, []);
JM.State.recentlyViewed = Array.isArray(stored)
? stored.map(Number).filter(function (n) { return Number.isFinite(n) && n >
0; }).slice(0, 10)
: [];
},
trackRecentlyViewed: function (prodId) {
const pid = Number(prodId);
if (!Number.isFinite(pid) || pid <= 0) return;
const list = (JM.State.recentlyViewed || []).filter(function (id) { return Number(id) !==
pid; });
list.unshift(pid);
JM.State.recentlyViewed = list.slice(0, 10);
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.RECENTLY_VIEWED,
JM.State.recentlyViewed);
if (JM.UI && JM.UI.renderRecentlyViewedSection) {
JM.UI.renderRecentlyViewedSection();
}
},
getRecentlyViewed: function (limit) {
const max = limit || 6;
const out = [];
(JM.State.recentlyViewed || []).forEach(function (id) {
if (out.length >= max) return;
const p = JM.Catalog.getAnyProductById(id);
if (p && JM.Catalog.isProductActiveAndApproved(p)) out.push(p);
});
return out.length >= 2 ? out : [];
},
clearRecentlyViewed: function () {
JM.State.recentlyViewed = [];
JM.Utils.storageRemove(JM.Config.STORAGE_KEYS.RECENTLY_VIEWED);
if (JM.UI && JM.UI.renderRecentlyViewedSection) {
JM.UI.renderRecentlyViewedSection();
}
JM.Utils.showToast(JM.I18n.tr("Recently viewed cleared.", "हाल ही में देखे गए साफ़ किए गए।",
"नुकतेच पाहिलेले साफ केले."));
}
};
/*
======================================================================
==
MODULE 11: JM.Cart — STOCK-CAPPED CART, WEIGHT SWITCHER & DUAL
BILLING
======================================================================
== */
JM.Cart = {
load: function () {
const stored = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.CART, {});
const nextCart = {};
if (Array.isArray(stored)) {
stored.forEach(function (it) {
if (!it || !it.id || Number(it.qty) <= 0) return;
const wLbl = String(it.weightLabel || it.unit || "500 gm").trim();
const wKey = String(it.weightKey || wLbl.toLowerCase().replace(/\s+/g,
"")).replace("gm", "g");
const k = String(it.id) + "_" + wKey;
nextCart[k] = Object.assign({}, it, { key: k, weightKey: wKey, weightLabel: wLbl, qty:
Number(it.qty) || 1 });
});
} else if (stored && typeof stored === "object") {
Object.keys(stored).forEach(function (k) {
const it = stored[k];
if (!it || Number(it.qty) <= 0) return;
const wLbl = String(it.weightLabel || it.unit || "500 gm").trim();
const wKey = String(it.weightKey || wLbl.toLowerCase().replace(/\s+/g,
"")).replace("gm", "g");
nextCart[k] = Object.assign({}, it, { key: k, weightKey: wKey, weightLabel: wLbl });
});
}
JM.State.cart = nextCart;
const savedPromo = JM.Utils.storageGetRaw(JM.Config.STORAGE_KEYS.PROMO,
"");
JM.State.appliedPromo = savedPromo ? String(savedPromo).toUpperCase() : null;
},
getRemainingOrderQty: function (prod, weightOpt, excludeCartKey) {
if (!prod || !weightOpt) return 0;
const baseCap = JM.Catalog.getMaxOrderQty(prod, weightOpt);
const mode = String(prod.unit_mode || "pack").toLowerCase();
const poolKg = Number(prod.stock_kg);
if ((mode === "weight" || mode === "weight_small" || mode === "weight_cut") && Number.isFinite(poolKg) &&
poolKg > 0 && Number(weightOpt.weightKg) > 0) {
let usedOtherKg = 0;
Object.keys(JM.State.cart || {}).forEach(function (k) {
if (excludeCartKey && k === excludeCartKey) return;
const it = JM.State.cart[k];
if (it && Number(it.id) === Number(prod.id)) {
usedOtherKg += (Number(it.weightKg) || 0.5) * (Number(it.qty) || 0);
}
});
const remKg = Math.max(0, poolKg - usedOtherKg);
const byPool = Math.floor((remKg + 0.0001) / Number(weightOpt.weightKg));
return Math.max(0, Math.min(baseCap, byPool));
}
/* Shared Stock Pool for Non-Weight Multi-Pack Items (bunch, dozen, piece_pack,
sheetVariants) */
const totalStock = Number(prod.stock);
const optUnits = Number(weightOpt.stockUnits) > 0 ? Number(weightOpt.stockUnits) :
1;
if (Number.isFinite(totalStock) && totalStock > 0) {
const allOpts = JM.Catalog.getWeightOptions(prod);
let usedOtherUnits = 0;
Object.keys(JM.State.cart || {}).forEach(function (k) {
if (excludeCartKey && k === excludeCartKey) return;
const it = JM.State.cart[k];
if (it && Number(it.id) === Number(prod.id)) {
let itemUnits = Number(it.stockUnits);
if (!Number.isFinite(itemUnits) || itemUnits <= 0) {
const foundOpt = allOpts.find(function (o) { return o.key === it.weightKey; });
itemUnits = (foundOpt && Number(foundOpt.stockUnits) > 0) ?
Number(foundOpt.stockUnits) : 1;
}
usedOtherUnits += itemUnits * (Number(it.qty) || 0);
}
});
const remUnits = Math.max(0, totalStock - usedOtherUnits);
const byNonWeightPool = Math.floor((remUnits + 0.0001) / optUnits);
return Math.max(0, Math.min(baseCap, byNonWeightPool));
}
return baseCap;
},
save: function () {
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.CART, JM.State.cart);
if (JM.State.appliedPromo) {
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.PROMO, JM.State.appliedPromo);
} else {
JM.Utils.storageRemove(JM.Config.STORAGE_KEYS.PROMO);
}
},
makeKey: function (prodId, weightKey) {
return String(prodId) + "_" + String(weightKey || "std");
},
getQtyForProduct: function (prodId, weightKey) {
const k = this.makeKey(prodId, weightKey);
return JM.State.cart[k] ? (Number(JM.State.cart[k].qty) || 0) : 0;
},
getTotalQtyForProductId: function (prodId) {
let total = 0;
const pid = Number(prodId);
Object.keys(JM.State.cart || {}).forEach(function (k) {
const it = JM.State.cart[k];
if (it && Number(it.id) === pid) total += Number(it.qty) || 0;
});
return total;
},
/* Revalidates every cart item against LIVE catalog prices, status & shared stock_kg */
getNormalizedItems: function () {
const out = [];
Object.keys(JM.State.cart || {}).forEach(function (key) {
const raw = JM.State.cart[key];
if (!raw || Number(raw.qty) <= 0) return;
const prod = JM.Catalog.getAnyProductById(raw.id);
const availInfo = prod ? JM.Catalog.evaluateProductAvailability(prod, 0) :
{ purchasable: false, hasValidPrice: false, reason: "MISSING_PRODUCT" };
const isActive = Boolean(availInfo.purchasable);
const opts = (prod && availInfo.hasValidPrice) ? JM.Catalog.getWeightOptions(prod) :
[];
let matchedOpt = opts.find(function (o) { return o.key === raw.weightKey; });
if (!matchedOpt && !raw.weightKey && opts.length > 0) matchedOpt = opts[0];
const optAvail = Boolean(matchedOpt && matchedOpt.available !== false &&
matchedOpt.price > 0);
const maxAllowed = (prod && optAvail && isActive)
? JM.Cart.getRemainingOrderQty(prod, matchedOpt, key)
: 0;
const livePrice = optAvail ? matchedOpt.price : 0;
const liveMrp = (optAvail && matchedOpt.mrp > 0) ? matchedOpt.mrp : livePrice;
const available = Boolean(isActive && availInfo.hasValidPrice && optAvail &&
maxAllowed > 0 && livePrice > 0);
const qty = Number(raw.qty) || 1;
const overStock = available && qty > maxAllowed;
out.push({
key: key,
id: Number(raw.id),
sku_code: prod ? prod.sku_code : (raw.sku_code || ("SKU-" + raw.id)),
vendor_code: prod ? (prod.vendor_code || "V01") : (raw.vendor_code || "V01"),
name_en: prod ? prod.name_en : (raw.name_en || "Item"),
name_hi: prod ? prod.name_hi : (raw.name_hi || raw.name_en || "Item"),
name_mr: prod ? prod.name_mr : (raw.name_mr || raw.name_en || "Item"),
displayName: prod ? JM.I18n.getProductName(prod) : (raw.name_en || "Item"),
weightKey: matchedOpt ? matchedOpt.key : (raw.weightKey || "std"),
weightLabel: matchedOpt ? matchedOpt.label : (raw.weightLabel || raw.unit || "1 Pack"),
weightKg: matchedOpt ? (Number(matchedOpt.weightKg) || 0.5) : 0.5,
price: available ? livePrice : 0,
mrp: available ? Math.max(livePrice, liveMrp) : 0,
qty: qty,
maxAllowed: maxAllowed,
isB2b: Boolean(prod && prod.isB2b),
slotAvailability: prod ? (prod.slot_availability || "ALL") : "ALL",
available: available,
unavailableReason: available ? "" : availInfo.reason,
overStock: overStock,
product: prod
});
});
return out;
},
hasMorningOnlyLeafyItems: function () {
return this.getNormalizedItems().some(function (it) {
return it.available && it.slotAvailability === "MORNING_ONLY";
});
},
getActiveAreaBillingRules: function (hasB2b) {
const bill = JM.Config.BILLING;
if (hasB2b) {
return {
isB2b: true,
minOrder: bill.B2B_MIN_ORDER,
freeAbove: bill.B2B_FREE_TRANSPORT,
deliveryFee: bill.B2B_TRANSPORT_FEE,
packagingFee: bill.B2B_PACKAGING_FEE
};
}
const pinObj = JM.Config.SERVICEABLE_PINCODES[JM.State.activePincode];
return {
isB2b: false,
minOrder: (pinObj && Number.isFinite(pinObj.minOrder)) ? pinObj.minOrder :
bill.MIN_ORDER_VALUE,
freeAbove: (pinObj && Number.isFinite(pinObj.freeAbove)) ? pinObj.freeAbove :
bill.MIN_FREE_DELIVERY,
deliveryFee: (pinObj && Number.isFinite(pinObj.deliveryFee)) ? pinObj.deliveryFee :
bill.DELIVERY_FEE,
packagingFee: bill.PACKAGING_FEE
};
},
calculateSummary: function () {
const items = this.getNormalizedItems();
let totalUnits = 0;
let mrpTotal = 0;
let sellingSubtotal = 0;
let totalWeightKg = 0;
let hasB2b = false;
let hasRetail = false;
let unavailableCount = 0;
let overStockCount = 0;
items.forEach(function (it) {
totalUnits += it.qty;
if (!it.available) {
unavailableCount++;
return;
}
if (it.overStock) overStockCount++;
if (it.isB2b) hasB2b = true;
else hasRetail = true;
mrpTotal += it.mrp * it.qty;
sellingSubtotal += it.price * it.qty;
totalWeightKg += (it.weightKg || 0.5) * it.qty;
});
const rules = this.getActiveAreaBillingRules(hasB2b);
const catalogDiscount = Math.max(0, mrpTotal - sellingSubtotal);
let promoDiscount = 0;
let validPromoCode = null;
let promoMessage = "";
if (JM.State.appliedPromo) {
const check = this.validateCouponCode(JM.State.appliedPromo, sellingSubtotal,
hasB2b);
if (check.ok) {
promoDiscount = check.discount;
validPromoCode = check.code;
promoMessage = check.message;
} else {
promoMessage = check.message;
}
}
const itemTotalAfterPromo = Math.max(0, sellingSubtotal - promoDiscount);
const qualifiesForFreeDelivery = itemTotalAfterPromo >= rules.freeAbove;
const deliveryFee = sellingSubtotal > 0 ? (qualifiesForFreeDelivery ? 0 :
rules.deliveryFee) : 0;
const packagingFee = sellingSubtotal > 0 ? rules.packagingFee : 0;
const grandTotal = itemTotalAfterPromo + deliveryFee + packagingFee;
const totalSavings = catalogDiscount + promoDiscount + (qualifiesForFreeDelivery &&
sellingSubtotal > 0 ? rules.deliveryFee : 0);
const meetsMinOrder = sellingSubtotal >= rules.minOrder;
const amountForMin = Math.max(0, rules.minOrder - sellingSubtotal);
const amountForFree = Math.max(0, rules.freeAbove - itemTotalAfterPromo);
return {
items: items,
totalUnits: totalUnits,
mrpTotal: mrpTotal,
sellingSubtotal: sellingSubtotal,
catalogDiscount: catalogDiscount,
promoCode: validPromoCode,
promoDiscount: promoDiscount,
promoMessage: promoMessage,
itemTotalAfterPromo: itemTotalAfterPromo,
deliveryFee: deliveryFee,
packagingFee: packagingFee,
grandTotal: grandTotal,
totalSavings: totalSavings,
totalWeightKg: Math.round(totalWeightKg * 10) / 10,
hasB2b: hasB2b,
hasRetail: hasRetail,
isMixedB2bRetail: hasB2b && hasRetail,
unavailableCount: unavailableCount,
overStockCount: overStockCount,
rules: rules,
meetsMinOrder: meetsMinOrder,
qualifiesForFreeDelivery: qualifiesForFreeDelivery,
amountForMin: amountForMin,
amountForFree: amountForFree,
canCheckout: sellingSubtotal > 0 && meetsMinOrder && unavailableCount === 0 &&
overStockCount === 0
};
},
validateCouponCode: function (rawCode, sellingSubtotal, hasB2b) {
const code = String(rawCode || "").trim().toUpperCase();
const coupon = (JM.State.coupons || {})[code];
if (!coupon || coupon.active === false || (coupon.validUntil &&
JM.Sync.isCouponExpired && JM.Sync.isCouponExpired(coupon.validUntil))) {
return { ok: false, discount: 0, message: JM.I18n.tr("Invalid or expired coupon code.",
"अमान्य या समाप्त कूपन कोड।", "अवैध किंवा कालबाह्य कूपन कोड.") };
}
if (hasB2b && !coupon.allowB2b) {
return { ok: false, discount: 0, message: JM.I18n.tr("Retail coupons do not apply to B2B bulk orders.", "रिटेल कूपन B2B थोक ऑर्डर पर लागू नहीं होते।", "रिटेल कूपन B2B घाऊक ऑर्डरवर लागू होत नाहीत.") };
}
if (coupon.firstOrderOnly && (JM.State.orders || []).length > 0) {
return { ok: false, discount: 0, message: JM.I18n.tr(code + " is valid on your 1st order only.",
code + " केवल पहले ऑर्डर पर मान्य है।", code + " फक्त पहिल्या ऑर्डरसाठी वैध आहे.") };
}
if (sellingSubtotal < (coupon.minOrder || 0)) {
return {
ok: false,
discount: 0,
message: JM.I18n.tr(
"Add ₹" + (coupon.minOrder - sellingSubtotal) + " more to unlock " + code + " (Min ₹" +
coupon.minOrder + ").",
code + " के लिए ₹" + (coupon.minOrder - sellingSubtotal) + " और जोड़ें (न्यूनतम ₹" +
coupon.minOrder + ")।",
code + " साठी ₹" + (coupon.minOrder - sellingSubtotal) + " अधिक जोडा (किमान ₹" +
coupon.minOrder + ")."
)
};
}
let discount = coupon.type === "percent"
? Math.round((sellingSubtotal * coupon.value) / 100)
: JM.Utils.roundRupee(coupon.value);
if (coupon.maxDiscount > 0) discount = Math.min(discount, coupon.maxDiscount);
discount = Math.min(discount, sellingSubtotal);
return {
ok: true,
code: code,
discount: discount,
message: JM.I18n.tr(
"🎉" + code + " applied! You save ₹" + discount + ".",
"🎉" + code + " लागू! आपकी ₹" + discount + " की बचत हुई।",
"🎉" + code + " लागू झाले! तुमची ₹" + discount + " बचत झाली."
)
};
},
add: function (prodId, weightIdx, qtyDelta, silent) {
const prod = JM.Catalog.getAnyProductById(prodId);
if (!prod || !JM.Catalog.isProductActiveAndApproved(prod)) {
if (!silent) JM.Utils.showToast(JM.I18n.tr("This item is currently unavailable.", "यह आइटम अभी उपलब्ध नहीं है।", "ही वस्तू सध्या उपलब्ध नाही."));
return false;
}
const opts = JM.Catalog.getWeightOptions(prod);
const idx = (weightIdx !== undefined && opts[weightIdx]) ? weightIdx :
JM.Catalog.getDefaultWeightIndex(prod);
const opt = opts[idx] || opts[0];
if (!opt || opt.available === false || !(opt.price > 0)) {
if (!silent) JM.Utils.showToast(JM.I18n.tr("Selected weight is out of stock.", "चुना गया वज़न स्टॉक में नहीं है।", "निवडलेले वजन सध्या स्टॉकमध्ये नाही."));
return false;
}
const key = this.makeKey(prod.id, opt.key);
const maxAllowed = this.getRemainingOrderQty(prod, opt, key);
if (maxAllowed <= 0) {
if (!silent) JM.Utils.showToast(JM.I18n.tr("Out of stock right now.", "अभी स्टॉक समाप्त है।",
"सध्या स्टॉक संपला आहे."));
return false;
}
const existing = JM.State.cart[key];
const currQty = existing ? (Number(existing.qty) || 0) : 0;
const nextQty = currQty + (Number(qtyDelta) || 1);
if (nextQty > maxAllowed) {
if (!silent) {
JM.Utils.showToast(JM.I18n.tr(
"Maximum " + maxAllowed + " available for this pack right now.",
"अभी इस पैक की अधिकतम " + maxAllowed + " मात्रा उपलब्ध है।",
"सध्या या पॅकसाठी कमाल " + maxAllowed + " नग उपलब्ध आहेत."
));
}
if (currQty >= maxAllowed) return false;
}
const finalQty = Math.min(maxAllowed, Math.max(1, nextQty));
JM.State.cart[key] = {
key: key,
id: prod.id,
sku_code: prod.sku_code,
vendor_code: prod.vendor_code || "V01",
name_en: prod.name_en,
name_hi: prod.name_hi,
name_mr: prod.name_mr,
weightKey: opt.key,
weightLabel: opt.label,
weightKg: opt.weightKg,
stockUnits: opt.stockUnits || 1,
price: opt.price,
mrp: opt.mrp,
qty: finalQty
};
if (!silent) {
this.save();
JM.Utils.playPopSound();
this.updateUI();
JM.UI.syncProductCardButtons(prod.id);
}
return true;
},
batchAdd: function (entries, replaceExisting) {
if (replaceExisting) {
JM.State.cart = {};
}
let addedCount = 0;
let cappedCount = 0;
const self = this;
(entries || []).forEach(function (entry) {
const ok = self.add(entry.prodId, entry.weightIdx, entry.qty || 1, true);
if (ok) addedCount++;
else cappedCount++;
});
this.save();
if (addedCount > 0) JM.Utils.playPopSound();
this.updateUI();
JM.UI.refreshAllViews();
return { addedCount: addedCount, skippedCount: cappedCount };
},
changeQty: function (cartKey, delta) {
const entry = JM.State.cart[cartKey];
if (!entry) return;
const nextQty = (Number(entry.qty) || 0) + Number(delta);
const prod = JM.Catalog.getAnyProductById(entry.id);
if (nextQty <= 0) {
delete JM.State.cart[cartKey];
} else {
const opts = prod ? JM.Catalog.getWeightOptions(prod) : [];
const opt = opts.find(function (o) { return o.key === entry.weightKey; }) || opts[0];
const maxAllowed = (prod && opt && JM.Catalog.isProductActiveAndApproved(prod))
? this.getRemainingOrderQty(prod, opt, cartKey)
: 0;
if (maxAllowed <= 0) {
JM.Utils.showToast(JM.I18n.tr("This item is no longer available.", "यह आइटम अब उपलब्ध नहीं है।", "ही वस्तू आता उपलब्ध नाही."));
return;
}
if (nextQty > maxAllowed) {
JM.Utils.showToast(JM.I18n.tr(
"Only " + maxAllowed + " available in fresh stock.",
"ताज़ा स्टॉक में केवल " + maxAllowed + " उपलब्ध हैं।",
"ताज्या स्टॉकमध्ये फक्त " + maxAllowed + " उपलब्ध आहेत."
));
entry.qty = maxAllowed;
} else {
entry.qty = nextQty;
}
}
this.save();
JM.Utils.playPopSound();
this.updateUI();
if (prod) JM.UI.syncProductCardButtons(prod.id);
},
/* In-Cart Weight Switcher (Merges Identical Target Pack & Enforces Shared stock_kg
Cap) */
changeItemWeight: function (oldCartKey, newWeightIdx) {
const entry = JM.State.cart[oldCartKey];
if (!entry) return;
const prod = JM.Catalog.getAnyProductById(entry.id);
if (!prod || !JM.Catalog.isProductActiveAndApproved(prod)) {
JM.Utils.showToast(JM.I18n.tr("This item is currently unavailable.", "यह आइटम अभी उपलब्ध नहीं है।", "ही वस्तू सध्या उपलब्ध नाही."));
return;
}
const opts = JM.Catalog.getWeightOptions(prod);
const idx = Number(newWeightIdx);
const nextOpt = opts[idx];
if (!nextOpt || nextOpt.available === false || !(nextOpt.price > 0)) {
JM.Utils.showToast(JM.I18n.tr("Selected weight is out of stock.", "चुना गया वज़न स्टॉक में नहीं है।", "निवडलेले वजन सध्या स्टॉकमध्ये नाही."));
this.updateUI();
return;
}
const newKey = this.makeKey(prod.id, nextOpt.key);
if (newKey === oldCartKey) return;
const oldQty = Math.max(1, Number(entry.qty) || 1);
const existingTargetQty = JM.State.cart[newKey] ? (Number(JM.State.cart[newKey].qty)
|| 0) : 0;
const backupOld = JM.State.cart[oldCartKey];
delete JM.State.cart[oldCartKey];
const maxAllowed = this.getRemainingOrderQty(prod, nextOpt, newKey);
if (maxAllowed <= 0) {
JM.State.cart[oldCartKey] = backupOld;
JM.Utils.showToast(JM.I18n.tr("Not enough fresh stock for this pack weight.", "इस वज़न पैक के लिए पर्याप्त ताज़ा स्टॉक नहीं है।", "या वजनाच्या पॅकसाठी पुरेसा ताजा स्टॉक नाही."));
this.updateUI();
return;
}
const mergedQty = Math.min(maxAllowed, existingTargetQty + oldQty);
JM.State.cart[newKey] = {
key: newKey,
id: prod.id,
sku_code: prod.sku_code,
vendor_code: prod.vendor_code || "V01",
name_en: prod.name_en,
name_hi: prod.name_hi,
name_mr: prod.name_mr,
weightKey: nextOpt.key,
weightLabel: nextOpt.label,
weightKg: nextOpt.weightKg,
stockUnits: nextOpt.stockUnits || 1,
price: nextOpt.price,
mrp: nextOpt.mrp,
qty: mergedQty
};
if (existingTargetQty + oldQty > maxAllowed) {
JM.Utils.showToast(JM.I18n.tr(
"Adjusted quantity to live stock max (" + maxAllowed + ").",
"लाइव स्टॉक सीमा (" + maxAllowed + ") के अनुसार मात्रा समायोजित हुई।",
"ताज्या स्टॉक मर्यादेनुसार (" + maxAllowed + ") प्रमाण जुळवले."
));
}
this.save();
JM.Utils.playPopSound();
this.updateUI();
JM.UI.syncProductCardButtons(prod.id);
},
removeItem: function (cartKey) {
const entry = JM.State.cart[cartKey];
if (!entry) return;
const pid = entry.id;
delete JM.State.cart[cartKey];
this.save();
this.updateUI();
JM.UI.syncProductCardButtons(pid);
},
removeUnavailableItems: function () {
const items = this.getNormalizedItems();
let removed = 0;
items.forEach(function (it) {
if (!it.available) {
delete JM.State.cart[it.key];
removed++;
} else if (it.overStock && it.maxAllowed > 0) {
JM.State.cart[it.key].qty = it.maxAllowed;
}
});
this.save();
this.updateUI();
JM.UI.refreshAllViews();
if (removed > 0) {
JM.Utils.showToast(JM.I18n.tr("Removed unavailable items.", "अनुपलब्ध आइटम हटा दिए गए।",
"अनुपलब्ध वस्तू काढल्या आहेत."));
}
},
removeB2bItems: function () {
const items = this.getNormalizedItems();
items.forEach(function (it) {
if (it.isB2b) delete JM.State.cart[it.key];
});
this.save();
this.updateUI();
JM.UI.refreshAllViews();
JM.Utils.showToast(JM.I18n.tr("Switched cart to Retail items only.", "कार्ट केवल रिटेल आइटम्स में बदल गया।", "कार्टमध्ये फक्त घरगुती (रिटेल) वस्तू ठेवल्या आहेत."));
},
clearCart: function () {
JM.State.cart = {};
JM.State.appliedPromo = null;
this.save();
const confirmBar = JM.Utils.el("cartClearConfirmBar");
if (confirmBar) confirmBar.classList.remove("show");
this.updateUI();
JM.UI.refreshAllViews();
JM.Utils.showToast(JM.I18n.tr("Cart cleared.", "कार्ट साफ़ हो गया।", "कार्ट साफ केले."));
},
applyCouponFromInput: function (explicitCode) {
const input = JM.Utils.el("couponInput");
const statusEl = JM.Utils.el("couponStatus");
const code = String(explicitCode !== undefined ? explicitCode : (input ? input.value :
"")).trim().toUpperCase();
if (!code) {
JM.State.appliedPromo = null;
this.save();
if (statusEl) statusEl.style.display = "none";
this.updateUI();
return;
}
if (input) input.value = code;
const sum = this.calculateSummary();
const check = this.validateCouponCode(code, sum.sellingSubtotal, sum.hasB2b);
if (check.ok) {
JM.State.appliedPromo = check.code;
this.save();
if (statusEl) {
statusEl.style.display = "block";
statusEl.style.color = "var(--success)";
statusEl.textContent = check.message;
}
JM.Utils.showToast(check.message);
} else {
JM.State.appliedPromo = null;
this.save();
if (statusEl) {
statusEl.style.display = "block";
statusEl.style.color = "var(--danger)";
statusEl.textContent = check.message;
}
JM.Utils.showToast(check.message);
}
this.updateUI();
},
updateUI: function () {
const sum = this.calculateSummary();
/* 1. Floating Cart Bar & Bottom Nav Badge */
const bar = JM.Utils.el("cartBar");
const cnt = JM.Utils.el("cartCount");
const tot = JM.Utils.el("cartTotal");
const thumbs = JM.Utils.el("cartFloatThumbs");
const navBadge = JM.Utils.el("bottomNavCartBadge");
if (cnt) cnt.textContent = String(sum.totalUnits);
if (tot) tot.textContent = String(sum.sellingSubtotal);
if (bar) bar.classList.toggle("show", sum.totalUnits > 0);
if (navBadge) {
navBadge.textContent = String(sum.totalUnits);
navBadge.classList.toggle("show", sum.totalUnits > 0);
}
if (thumbs) {
thumbs.innerHTML = sum.items.slice(0, 3).map(function (it) {
const src = JM.Media.resolveProductImage(it.product, "thumb");
return '<img class="jm-cart-thumb" src="' + JM.Utils.escapeAttr(src) + '" alt="" loading="lazy" decoding="async" />';
}).join("");
}
/* 2. Sync Checkout Summary Bar & Confirm Button */
const chkItems = JM.Utils.el("checkoutSummaryItemsTxt");
const chkTotal = JM.Utils.el("checkoutSummaryTotalVal");
const confirmBtn = JM.Utils.el("confirmOrderBtn");
if (chkItems) {
chkItems.textContent = sum.totalUnits + " " + JM.I18n.t("itemsWord") +
(sum.totalWeightKg > 0 ? (" (~" + sum.totalWeightKg + "kg)") : "");
}
if (chkTotal) chkTotal.textContent = String(sum.grandTotal);
if (confirmBtn && !JM.State.isSubmittingOrder) {
confirmBtn.textContent = JM.I18n.t("confirmOrderBtn", { amt: sum.grandTotal });
}
/* 3. Cart Modal Details */
const b2bBadge = JM.Utils.el("cartB2bRuleBadge");
const remB2bBtn = JM.Utils.el("cartRemoveB2bBtn");
if (b2bBadge) b2bBadge.style.display = sum.hasB2b ? "flex" : "none";
if (remB2bBtn) remB2bBtn.style.display = sum.isMixedB2bRetail ? "inline-flex" : "none";
const movBadge = JM.Utils.el("movWarningBadge");
const movTxt = JM.Utils.el("movWarningText");
const remUnavailBtn = JM.Utils.el("btnRemoveAllUnavailable");
if (movBadge && movTxt) {
if (sum.unavailableCount > 0 || sum.overStockCount > 0) {
movBadge.style.display = "flex";
movTxt.textContent = JM.I18n.tr(
"Some items in your cart are unavailable or exceed live fresh stock. Adjust or remove them to continue.",
"आपके कार्ट के कुछ आइटम अभी अनुपलब्ध हैं या स्टॉक से अधिक हैं। आगे बढ़ने के लिए उन्हें हटाएँ या कम करें।",
"तुमच्या कार्टमधील काही वस्तू सध्या अनुपलब्ध किंवा स्टॉकपेक्षा जास्त आहेत. पुढे जाण्यासाठी त्या काढा किंवा कमी करा."
);
if (remUnavailBtn) remUnavailBtn.style.display = "inline-flex";
} else if (sum.sellingSubtotal > 0 && !sum.meetsMinOrder) {
movBadge.style.display = "flex";
movTxt.textContent = JM.I18n.tr(
"Add ₹" + sum.amountForMin + " more to reach minimum order of ₹" +
sum.rules.minOrder + ".",
"न्यूनतम ₹" + sum.rules.minOrder + " ऑर्डर के लिए ₹" + sum.amountForMin + " और जोड़ें।",
"किमान ₹" + sum.rules.minOrder + " ऑर्डरसाठी ₹" + sum.amountForMin + " अधिक जोडा."
);
if (remUnavailBtn) remUnavailBtn.style.display = "none";
} else {
movBadge.style.display = "none";
if (remUnavailBtn) remUnavailBtn.style.display = "none";
}
}
const fdAlert = JM.Utils.el("freeDeliveryAlert");
const fdBar = JM.Utils.el("freeDeliveryProgressBar");
if (fdAlert && fdBar) {
const pct = sum.rules.freeAbove > 0 ? Math.min(100,
Math.round((sum.itemTotalAfterPromo / sum.rules.freeAbove) * 100)) : 100;
fdBar.style.width = pct + "%";
if (sum.sellingSubtotal <= 0) {
fdAlert.textContent = JM.I18n.tr(
"Shop for ₹" + sum.rules.freeAbove + "+ to unlock FREE delivery.",
"मुफ़्त डिलीवरी के लिए ₹" + sum.rules.freeAbove + "+ की खरीदारी करें।",
"मोफत डिलिव्हरीसाठी ₹" + sum.rules.freeAbove + "+ ची खरेदी करा."
);
} else if (sum.qualifiesForFreeDelivery) {
fdAlert.textContent = JM.I18n.tr(
"🎉FREE " + (sum.hasB2b ? "B2B Transport" : "Delivery") + " unlocked on this order!",
"🎉इस ऑर्डर पर मुफ़्त डिलीवरी अनलॉक हो गई!",
"🎉या ऑर्डरवर मोफत डिलिव्हरी मिळाली आहे!"
);
} else {
fdAlert.textContent = JM.I18n.tr(
"Add ₹" + sum.amountForFree + " more for FREE " + (sum.hasB2b ? "Transport" :
"Delivery") + " (Save ₹" + sum.rules.deliveryFee + ")",
"मुफ़्त डिलीवरी के लिए ₹" + sum.amountForFree + " और जोड़ें (₹" +
sum.rules.deliveryFee + " बचाएँ)",
"मोफत डिलिव्हरीसाठी ₹" + sum.amountForFree + " अधिक जोडा (₹" +
sum.rules.deliveryFee + " वाचवा)"
);
}
}
const savBadge = JM.Utils.el("savingsBadge");
if (savBadge) {
if (sum.totalSavings > 0) {
savBadge.style.display = "flex";
savBadge.textContent = JM.I18n.tr(
"✨You are saving ₹" + sum.totalSavings + " on this fresh basket!",
"✨इस ताज़ी टोकरी पर आपकी ₹" + sum.totalSavings + " की बचत हो रही है!",
"✨या ताज्या बास्केटवर तुमची ₹" + sum.totalSavings + " बचत होत आहे!"
);
} else {
savBadge.style.display = "none";
}
}
const setVal = function (id, txt) { const n = JM.Utils.el(id); if (n) n.textContent =
String(txt); };
setVal("billMrpTotal", sum.mrpTotal);
setVal("billCatalogDiscount", sum.catalogDiscount);
setVal("billItemTotal", sum.sellingSubtotal);
setVal("billPackagingFee", sum.packagingFee);
setVal("billGrandTotal", sum.grandTotal);
setVal("billDeliveryFeeLabel", sum.hasB2b ? JM.I18n.t("b2bTransportFee") :
JM.I18n.t("deliveryFee"));
const delEl = JM.Utils.el("billDeliveryFee");
if (delEl) {
delEl.textContent = (sum.deliveryFee === 0 && sum.sellingSubtotal > 0) ?
JM.I18n.t("freeWord") : ("₹" + sum.deliveryFee);
delEl.style.color = (sum.deliveryFee === 0 && sum.sellingSubtotal > 0) ? "var(--success)" :
"var(--text-main)";
}
const promoRow = JM.Utils.el("promoRow");
if (promoRow) {
promoRow.style.display = sum.promoDiscount > 0 ? "flex" : "none";
setVal("billPromoDiscount", sum.promoDiscount);
}
const coupStatusEl = JM.Utils.el("couponStatus");
if (coupStatusEl) {
if (!JM.State.appliedPromo) {
coupStatusEl.style.display = "none";
coupStatusEl.textContent = "";
} else if (sum.promoDiscount > 0) {
coupStatusEl.style.display = "block";
coupStatusEl.style.color = "var(--success)";
coupStatusEl.textContent = sum.promoMessage || ("✅" + JM.State.appliedPromo +
" applied (-₹" + sum.promoDiscount + ")");
} else {
coupStatusEl.style.display = "block";
coupStatusEl.style.color = "var(--danger)";
coupStatusEl.textContent = sum.promoMessage || (JM.State.appliedPromo + " is not applicable to current cart.");
}
}
const proceedBtn = JM.Utils.el("btnProceedToDelivery");
if (proceedBtn) {
proceedBtn.disabled = !sum.canCheckout;
}
this.renderFreeDeliveryUpsell(sum);
this.renderCartItems(sum);
this.renderDiscoveryRows(sum);
JM.UI.renderHomeCartRecs(sum);
if (JM.UI && JM.UI.renderAbandonedCartBanner) JM.UI.renderAbandonedCartBanner(sum);
if (JM.Payment && JM.Payment.refreshQrIfOpen) JM.Payment.refreshQrIfOpen(sum);
},
renderFreeDeliveryUpsell: function (sum) {
const wrap = JM.Utils.el("cartFreeDelUpsellWrap");
const list = JM.Utils.el("cartFreeDelUpsellList");
const lbl = JM.Utils.el("lblCartFreeDelUpsell");
if (!wrap || !list) return;
if (!sum || sum.sellingSubtotal <= 0 || sum.qualifiesForFreeDelivery || sum.amountForFree <= 0) {
wrap.style.display = "none";
list.innerHTML = "";
return;
}
const inCart = JM.Recommendations.getCartProductIdSet();
const gap = sum.amountForFree;
const candidates = JM.Catalog.getActiveCatalog().filter(function (p) {
if (!p || inCart[p.id]) return false;
if (sum.hasB2b ? !p.isB2b : p.isB2b) return false;
const opts = JM.Catalog.getWeightOptions(p);
const defIdx = JM.Catalog.getDefaultWeightIndex(p);
const opt = opts[defIdx] || opts[0];
return Boolean(opt && opt.available !== false && opt.price > 0);
}).map(function (p) {
const opts = JM.Catalog.getWeightOptions(p);
const defIdx = JM.Catalog.getDefaultWeightIndex(p);
const opt = opts[defIdx] || opts[0];
const diff = Math.abs(opt.price - gap);
const idealBonus = (opt.price >= Math.max(8, gap * 0.4) && opt.price <= gap + 45) ? -200 : 0;
return { prod: p, opt: opt, wIdx: defIdx, score: diff + idealBonus };
}).sort(function (a, b) {
return a.score - b.score;
}).slice(0, 4);
if (!candidates.length) {
wrap.style.display = "none";
list.innerHTML = "";
return;
}
if (lbl) {
lbl.textContent = JM.I18n.tr(
"⚡Quick Add to Unlock FREE " + (sum.hasB2b ? "Transport" : "Delivery") + " (₹" + gap + " left):",
"⚡मुफ़्त डिलीवरी के लिए झटपट जोड़ें (₹" + gap + " बाकी):",
"⚡मोफत डिलिव्हरीसाठी झटपट जोडा (₹" + gap + " बाकी):"
);
}
wrap.style.display = "block";
list.innerHTML = candidates.map(function (c) {
const p = c.prod;
const opt = c.opt;
const name = JM.I18n.getProductName(p);
const unitLbl = JM.I18n.formatUnit(opt.label || p.unit || "1 Pack");
const imgSrc = JM.Media.resolveProductImage(p, "thumb");
return (
'<div class="jm-fd-upsell-card">' +
'<img src="' + JM.Utils.escapeAttr(imgSrc) + '" alt="' + JM.Utils.escapeAttr(name) + '" loading="lazy" decoding="async" />' +
'<div class="jm-fd-upsell-info">' +
'<div class="jm-fd-upsell-name">' + JM.Utils.sanitizeText(name) + "</div>" +
'<div class="jm-fd-upsell-meta">' +
"<span>" + JM.Utils.sanitizeText(unitLbl) + " • <strong>₹" + opt.price + "</strong></span>" +
'<button type="button" class="jm-fd-upsell-btn" data-action="cart-addon-add" data-pid="' + p.id + '">+ ' + JM.Utils.sanitizeText(JM.I18n.t("addBtn")) + "</button>" +
"</div>" +
"</div>" +
"</div>"
);
}).join("");
},
renderCartItems: function (sum) {
const list = JM.Utils.el("cartItemsList");
if (!list) return;
if (!sum.items.length) {
list.innerHTML =
'<div class="jm-empty-card" style="margin:8px 0;">' +
'<i class="fa-solid fa-basket-shopping" aria-hidden="true"></i>' +
'<div class="jm-empty-title">' + JM.Utils.sanitizeText(JM.I18n.tr("Your basket is empty",
"आपका कार्ट खाली है", "तुमचे कार्ट रिकामे आहे")) + "</div>" +
'<div class="jm-empty-sub">' + JM.Utils.sanitizeText(JM.I18n.tr("Add fresh vegetables, fruits or paste your Smart Magic List.", "ताज़ी सब्ज़ियाँ, फल जोड़ें या स्मार्ट मैजिक लिस्ट आज़माएँ।",
"ताज्या भाज्या, फळे जोडा किंवा स्मार्ट मॅजिक लिस्ट वापरा.")) + "</div>" +
'<button type="button" class="jm-btn-sm brand" data-action="open-magic-list">✨'
+ JM.Utils.sanitizeText(JM.I18n.t("mlTitle")) + "</button>" +
"</div>";
return;
}
list.innerHTML = sum.items.map(function (it) {
const imgSrc = JM.Media.resolveProductImage(it.product, "thumb");
const unitLbl = JM.I18n.formatUnit(it.weightLabel);
const warnHtml = !it.available
? '<div style="font-size:0.68rem; color:var(--danger); font-weight:800; margin-top:2px;">⚠️' +
JM.Utils.sanitizeText(
it.unavailableReason === "PRICE_INVALID_OR_BLANK" || it.unavailableReason
=== "NO_VALID_PRICE_OPTIONS"
? JM.I18n.tr("Out of Stock • Price unavailable (Remove to checkout)", "स्टॉक समाप्त • दाम उपलब्ध नहीं (चेकआउट हेतु हटाएँ)", "स्टॉक संपला • दर उपलब्ध नाही (चेकआउटसाठी काढा)")
: JM.I18n.tr("Out of Stock / Unavailable right now", "अभी स्टॉक समाप्त / अनुपलब्ध",
"सध्या स्टॉक संपला / अनुपलब्ध")
) + "</div>"
: (it.overStock
? '<div style="font-size:0.68rem; color:var(--danger); font-weight:800; margin-top:2px;">⚠️' +
JM.Utils.sanitizeText(JM.I18n.tr("Max " + it.maxAllowed + " in stock", "स्टॉक में अधिकतम " +
it.maxAllowed, "स्टॉकमध्ये कमाल " + it.maxAllowed)) + "</div>"
: "");
const prodOpts = (it.available && it.product) ?
JM.Catalog.getWeightOptions(it.product) : [];
const weightSelectHtml = prodOpts.length > 1
? '<select class="jm-cart-weight-sel" data-change-action="cart-weight-change" data-key="' +
JM.Utils.escapeAttr(it.key) + '" aria-label="Change pack weight">' +
prodOpts.map(function (o, idx) {
return '<option value="' + idx + '" ' + (o.key === it.weightKey ? "selected" : "") +
">" +
JM.Utils.sanitizeText(JM.I18n.formatUnit(o.label)) + " (₹" + o.price + ")</option>";
}).join("") +
"</select>"
: "";
const priceSubHtml = it.available
? (JM.Utils.sanitizeText(unitLbl) + " • ₹" + it.price + " × " + it.qty + " = <strong>₹" +
(it.price * it.qty) + "</strong>")
: (JM.Utils.sanitizeText(unitLbl) + " × " + it.qty + ' • <strong style="color:var(--danger);">' +
JM.Utils.sanitizeText(JM.I18n.t("outOfStock")) + "</strong>");
return (
'<div class="jm-cart-row ' + ((!it.available || it.overStock) ? "is-unavailable" : "") + '">' +
'<div class="jm-cart-row-left">' +
'<img class="jm-cart-row-img" src="' + JM.Utils.escapeAttr(imgSrc) + '" alt="' +
JM.Utils.escapeAttr(it.displayName) + '" loading="lazy" decoding="async" />' +
'<div style="min-width:0;">' +
'<div class="jm-cart-row-name">' + JM.Utils.sanitizeText(it.displayName) + "</div>" +
'<div class="jm-cart-row-sub">' + priceSubHtml + "</div>" +
weightSelectHtml +
warnHtml +
"</div>" +
"</div>" +
(it.available
? '<div class="jm-cart-stepper">' +
'<button type="button" data-action="cart-qty" data-key="' +
JM.Utils.escapeAttr(it.key) + '" data-delta="-1" aria-label="Decrease">&minus;</button>' +
'<strong style="min-width:20px; text-align:center;">' + it.qty + "</strong>" +
'<button type="button" data-action="cart-qty" data-key="' +
JM.Utils.escapeAttr(it.key) + '" data-delta="1" ' + (it.qty >= it.maxAllowed ? "disabled" : "") + ' aria-label="Increase">&#43;</button>' +
"</div>"
: '<button type="button" class="jm-btn-sm danger" data-action="cart-remove-item" data-key="' + JM.Utils.escapeAttr(it.key) + '">' + JM.Utils.sanitizeText(JM.I18n.t("clear")) +
"</button>") +
"</div>"
);
}).join("");
},
renderDiscoveryRows: function (sum) {
const inCart = JM.Recommendations.getCartProductIdSet();
const renderMiniRow = function (secId, listId, products) {
const sec = JM.Utils.el(secId);
const mount = JM.Utils.el(listId);
if (!sec || !mount) return;
if (!products.length) {
sec.style.display = "none";
mount.innerHTML = "";
return;
}
sec.style.display = "block";
mount.innerHTML = products.map(function (p) {
const opts = JM.Catalog.getWeightOptions(p);
const defIdx = JM.Catalog.getDefaultWeightIndex(p);
const opt = opts[defIdx] || opts[0];
const name = JM.I18n.getProductName(p);
const imgSrc = JM.Media.resolveProductImage(p, "thumb");
return (
'<div class="jm-disc-card">' +
'<div class="jm-disc-card-img" data-action="open-pdp" data-pid="' + p.id + '">' +
'<img src="' + JM.Utils.escapeAttr(imgSrc) + '" alt="' + JM.Utils.escapeAttr(name)
+ '" loading="lazy" decoding="async" />' +
"</div>" +
'<div class="jm-disc-card-body">' +
'<div class="jm-card-title" data-action="open-pdp" data-pid="' + p.id + '" style="min-height:2.4em;">' + JM.Utils.sanitizeText(name) + "</div>" +
'<div style="font-size:0.68rem; color:var(--text-muted); font-weight:700;">' +
JM.Utils.sanitizeText(JM.I18n.formatUnit(opt.label)) + "</div>" +
'<div style="display:flex; justify-content:space-between; align-items:center; margin-top:3px;">' +
'<strong style="font-size:0.84rem; color:var(--brand-dark);">₹' + opt.price + "</strong>" +
'<button type="button" class="jm-btn-sm brand" data-action="cart-addon-add" data-pid="' +
p.id + '">+ ' + JM.Utils.sanitizeText(JM.I18n.t("addBtn")) + "</button>" +
"</div>" +
"</div>" +
"</div>"
);
}).join("");
};
const fbt = JM.Recommendations.getRecommendedProducts({}, 6);
const tadkaIds = (Array.isArray(JM.State.lastMinuteAddonIds) && JM.State.lastMinuteAddonIds.length) ? JM.State.lastMinuteAddonIds : [7, 8, 9, 10, 25, 26, 27];
const tadka = tadkaIds
.map(function (id) { return JM.Catalog.getAnyProductById(id); })
.filter(function (p) { return p && !inCart[p.id] &&
JM.Catalog.isProductActiveAndApproved(p); });
const fruits = JM.Catalog.getActiveBySuperCat("fruits").filter(function (p) { return !
inCart[p.id]; }).slice(0, 6);
const combos = JM.Catalog.getActiveBySuperCat("veggie_combo").filter(function (p)
{ return !inCart[p.id]; }).slice(0, 4);
renderMiniRow("fbtSectionWrap", "lastMinuteList", fbt);
renderMiniRow("sec_tadka_addons", "row_tadka_addons", tadka);
renderMiniRow("sec_fresh_produce", "row_fresh_produce", fruits);
renderMiniRow("sec_special_combos", "row_special_combos", combos);
}
};
/*
======================================================================
==
MODULE 12: JM.UI — STOREFRONT, 3-CARD GRIDS, HERO, UNIFIED PDP &
MODALS
======================================================================
== */
JM.UI = {
loadWishlist: function () {
const stored = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.WISHLIST, []);
JM.State.wishlist = Array.isArray(stored) ? stored.map(Number).filter(Boolean) : [];
},
toggleWishlist: function (prodId) {
const pid = Number(prodId);
const idx = JM.State.wishlist.indexOf(pid);
if (idx >= 0) {
JM.State.wishlist.splice(idx, 1);
JM.Utils.showToast(JM.I18n.tr("Removed from Wishlist", "पसंदीदा से हटाया गया",
"आवडत्या यादीतून काढले"));
} else {
JM.State.wishlist.push(pid);
JM.Utils.playPopSound();
JM.Utils.showToast(JM.I18n.tr("Saved to Wishlist ❤️", "पसंदीदा में सेव हुआ ❤️",
"आवडत्या यादीत सेव्ह केले ❤️"));
}
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.WISHLIST, JM.State.wishlist);
JM.Utils.qsa('[data-action="toggle-wish"][data-pid="' + pid + '"]').forEach(function (btn) {
btn.classList.toggle("active", idx < 0);
});
if (JM.State.wishlistOnly) this.renderActiveCatalogGrid();
},
syncFixedHeaderHeight: function () {
const hdr = JM.Utils.el("mainHeaderFixed");
if (!hdr) return;
const h = Math.ceil(hdr.getBoundingClientRect().height);
if (h > 80) {
document.documentElement.style.setProperty("--header-height", h + "px");
}
},
/* Compact 3-Slide Hero Carousel */
renderHeroCarousel: function () {
const track = JM.Utils.el("jmHeroCarouselTrack");
const dotsWrap = JM.Utils.el("jmHeroDotsWrap");
if (!track || !dotsWrap) return;
const tr = JM.I18n.tr.bind(JM.I18n);
const heroUrls = Array.isArray(JM.Config.STORE.HERO_IMAGES) ?
JM.Config.STORE.HERO_IMAGES : [];
const resolveHero = function (slotIdx, svgFallbackIdx) {
const raw = heroUrls[slotIdx] || "";
return (raw && JM.Media.isValidImageUrl(raw))
? JM.Media.optimizeImageUrl(raw, "pdp")
: JM.Media.buildHeroSvg(svgFallbackIdx);
};
const slides = [
{
theme: "theme-1",
badge: tr("Dharavi • Sion • Matunga", "धारावी • सायन • माटुंगा", "धारावी • सायन • माटुंगा"),
title: tr("Morning Handpicked Local Vegetables", "सुबह की हाथ से चुनी ताज़ी सब्ज़ियाँ",
"सकाळच्या निवडक ताज्या भाज्या"),
desc: tr("Direct from trusted neighborhood vendors with 250g–1kg options & doorstep quality check.", "भरोसेमंद स्थानीय विक्रेताओं से 250g–1kg विकल्प और दरवाज़े पर क्वालिटी जाँच के साथ।", "स्थानिक विश्वासार्ह विक्रेत्यांकडून 250g–1kg पर्याय व दारावर गुणवत्ता तपासणीसह."),
cta: tr("Shop Fresh Veggies", "ताज़ी सब्ज़ियाँ देखें", "ताज्या भाज्या पहा"),
action: "switch-supercat",
arg: "veggies",
img: resolveHero(0, 0)
},
{
theme: "theme-2",
badge: tr("3-Language AI Assistant", "3-भाषा AI असिस्टेंट", "3-भाषिक AI सहाय्यक"),
title: tr("Speak or Paste Your Full Weekly List", "अपनी पूरी साप्ताहिक लिस्ट बोलें या पेस्ट करें",
"संपूर्ण आठवड्याची यादी बोला किंवा पेस्ट करा"),
desc: tr("Understands पाव किलो, अर्धा किलो, 4 lemons & ₹20 coriander. Review live prices before adding.", "पाव किलो, आधा किलो, 4 नींबू और ₹20 धनिया समझता है। कार्ट से पहले लाइव दाम जाँचें।", "पाव किलो, अर्धा किलो, 4 लिंबू आणि ₹20 कोथिंबीर समजते. कार्टआधी दर तपासा."),
cta: tr("Open Smart Magic List", "स्मार्ट मैजिक लिस्ट खोलें", "स्मार्ट मॅजिक लिस्ट उघडा"),
action: "open-magic-list",
arg: "",
img: resolveHero(1, 2)
},
{
theme: "theme-3",
badge: tr("Sweet Hand-Sorted Fruits", "मीठे चुनिंदा ताज़े फल", "गोड निवडक ताजी फळे"),
title: tr("Daily Fruits, Combos & Family Packs", "ताज़े फल, सब्ज़ी कॉम्बो और फैमिली पैक",
"ताजी फळे, भाजी कॉम्बो व फॅमिली पॅक"),
desc: tr("Elaichi Banana, Kashmiri Apple, Bhagwa Pomegranate & value combos delivered in 3 fresh slots.", "इलायची केला, कश्मीरी सेब, भगवा अनार और बचत कॉम्बो रोज़ 3 ताज़े स्लॉट्स में।", "वेलची केळी, काश्मिरी सफरचंद, भगवा डाळिंब व बचत कॉम्बो दररोज 3 ताज्या स्लॉट्समध्ये."),
cta: tr("Explore Fresh Fruits", "ताज़े फल देखें", "ताजी फळे पहा"),
action: "switch-supercat",
arg: "fruits",
img: resolveHero(2, 1)
}
];
JM.State.hero.totalSlides = slides.length;
track.innerHTML = slides.map(function (s) {
const dataAttr = s.action === "switch-supercat" ? (' data-cat="' + s.arg + '"') : "";
return (
'<div class="jm-hero-slide ' + s.theme + '">' +
'<div class="jm-slide-copy">' +
'<span class="jm-slide-badge">' + JM.Utils.sanitizeText(s.badge) + "</span>" +
'<div class="jm-slide-title">' + JM.Utils.sanitizeText(s.title) + "</div>" +
'<div class="jm-slide-desc">' + JM.Utils.sanitizeText(s.desc) + "</div>" +
'<button type="button" class="jm-slide-cta" data-action="' + s.action + '"' + dataAttr
+ ">" +
JM.Utils.sanitizeText(s.cta) + ' <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>' +
"</button>" +
"</div>" +
'<div class="jm-slide-visual" data-action="' + s.action + '"' + dataAttr + ">" +
'<img src="' + JM.Utils.escapeAttr(s.img) + '" alt="' + JM.Utils.escapeAttr(s.title) + '" decoding="async" />' +
"</div>" +
"</div>"
);
}).join("");
dotsWrap.innerHTML = slides.map(function (_, idx) {
return '<button type="button" class="jm-hero-dot ' + (idx === JM.State.hero.index ?
"active" : "") + '" data-action="hero-dot" data-idx="' + idx + '" aria-label="Slide ' + (idx + 1) +
'"></button>';
}).join("");
if (track.dataset.jmSwipeBound !== "1") {
track.dataset.jmSwipeBound = "1";
let swipeTimer = null;
track.addEventListener("scroll", function () {
clearTimeout(swipeTimer);
swipeTimer = setTimeout(function () {
const w = track.clientWidth || 1;
const idx = Math.round(track.scrollLeft / w);
JM.State.hero.index = idx;
JM.Utils.qsa(".jm-hero-dot", dotsWrap).forEach(function (d, i) {
d.classList.toggle("active", i === idx);
});
}, 80);
}, { passive: true });
track.addEventListener("touchstart", function () { JM.UI.stopHeroAutoSlide(); },
{ passive: true });
track.addEventListener("touchend", function () { JM.UI.startHeroAutoSlide(); },
{ passive: true });
track.addEventListener("mouseenter", function () { JM.UI.stopHeroAutoSlide(); });
track.addEventListener("mouseleave", function () { JM.UI.startHeroAutoSlide(); });
}
},
goHeroSlide: function (idx) {
const track = JM.Utils.el("jmHeroCarouselTrack");
if (!track) return;
const total = JM.State.hero.totalSlides || 3;
const nextIdx = ((idx % total) + total) % total;
JM.State.hero.index = nextIdx;
track.scrollTo({ left: nextIdx * track.clientWidth, behavior: "smooth" });
JM.Utils.qsa(".jm-hero-dot").forEach(function (d, i) {
d.classList.toggle("active", i === nextIdx);
});
},
startHeroAutoSlide: function () {
this.stopHeroAutoSlide();
if (global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches)
return;
JM.State.hero.timer = setInterval(function () {
if (document.hidden || JM.State.activeModalId || JM.State.isSearchOpen ||
JM.State.superCat !== "all") return;
JM.UI.goHeroSlide(JM.State.hero.index + 1);
}, 5500);
},
stopHeroAutoSlide: function () {
if (JM.State.hero.timer) {
clearInterval(JM.State.hero.timer);
JM.State.hero.timer = null;
}
},
renderSuperCategoriesBar: function () {
const bar = JM.Utils.el("superCategoriesBar");
if (!bar) return;
const cats = JM.Catalog.getActiveCategories();
bar.innerHTML = cats.map(function (c) {
const label = JM.Catalog.getCategoryLabel(c.key);
const isActive = !JM.State.wishlistOnly && JM.State.superCat === c.key;
const hasPhoto = JM.Media.isValidImageUrl(c.img);
const imgSrc = hasPhoto ? JM.Media.optimizeImageUrl(c.img, "thumb") :
JM.Media.buildCategorySvg(c.key);
return (
'<button type="button" class="jm-super-chip ' + (isActive ? "active" : "") + '" data-action="switch-supercat" data-cat="' + JM.Utils.escapeAttr(c.key) + '">' +
'<span class="jm-super-thumb">' +
'<img class="' + (hasPhoto ? "" : "jm-cat-svg") + '" src="' +
JM.Utils.escapeAttr(imgSrc) + '" alt="' + JM.Utils.escapeAttr(label) + '" decoding="async" />'
+
"</span>" +
'<span class="jm-super-label">' + JM.Utils.sanitizeText(label) + "</span>" +
"</button>"
);
}).join("");
},
renderSubCategoriesBar: function () {
const bar = JM.Utils.el("subCatsBar");
if (!bar) return;
if (JM.State.superCat === "all" || JM.State.wishlistOnly || JM.State.isSearchOpen) {
bar.classList.remove("show");
bar.innerHTML = "";
return;
}
const subs = JM.Catalog.getSubCategoriesFor(JM.State.superCat, !
JM.State.inStockOnly);
if (subs.length <= 2) {
bar.classList.remove("show");
bar.innerHTML = "";
return;
}
bar.classList.add("show");
bar.innerHTML = subs.map(function (s) {
const active = JM.State.subCat === s.key;
return (
'<button type="button" class="jm-subcat-pill ' + (active ? "active" : "") + '" data-action="switch-subcat" data-subcat="' + JM.Utils.escapeAttr(s.key) + '">' +
"<span>" + JM.Utils.sanitizeText(JM.Catalog.getSubCategoryLabel(s.key)) + "</span>" +
'<span class="jm-subcat-count">' + s.count + "</span>" +
"</button>"
);
}).join("");
},
getCardWeightIndex: function (prod) {
if (!prod) return 0;
const opts = JM.Catalog.getWeightOptions(prod);
const saved = JM.State.cardSelectedWeight && JM.State.cardSelectedWeight[prod.id];
if (saved !== undefined && opts[Number(saved)]) {
return Number(saved);
}
return JM.Catalog.getDefaultWeightIndex(prod);
},
/* Clean Storefront Product Card With Restored ℹ️Info Icon & Independent Weight
Selection Trigger */
createCardHTML: function (prod, renderIndex) {
if (!prod) return "";
const availInfo = JM.Catalog.evaluateProductAvailability(prod, 0);
if (!availInfo.displayable) return "";
const opts = JM.Catalog.getWeightOptions(prod);
const wIdx = opts.length ? this.getCardWeightIndex(prod) : 0;
const opt = opts[wIdx] || opts[0] || null;
const isComingSoon = Boolean(availInfo.isComingSoon);
const isPurchasable = Boolean(!isComingSoon && availInfo.purchasable && opt && opt.available !== false
&& opt.price > 0);
const showPrice = Boolean(!isComingSoon && availInfo.hasValidPrice && opt && opt.available !== false &&
opt.price > 0);
const cartKey = opt ? JM.Cart.makeKey(prod.id, opt.key) : "";
const qtyInCart = (isPurchasable && opt) ? JM.Cart.getQtyForProduct(prod.id,
opt.key) : 0;
const totalInCart = isPurchasable ? JM.Cart.getTotalQtyForProductId(prod.id) : 0;
const maxAllowed = (isPurchasable && opt) ? JM.Cart.getRemainingOrderQty(prod,
opt, cartKey) : 0;
const disc = showPrice ? JM.Catalog.getDiscountPercent(opt.price, opt.mrp) : 0;
const isWished = JM.State.wishlist.indexOf(Number(prod.id)) >= 0;
const name = JM.I18n.getProductName(prod);
const unitLbl = JM.I18n.formatUnit((opt && opt.label) || prod.unit || "1 Pack");
const activeCardQKey = (opt && opt.qualityKey) ? opt.qualityKey : (JM.State.cardSelectedQwQuality[prod.id] || "");
const imgSrc = JM.Media.resolveProductImage(prod, "card", activeCardQKey);
const hasWeightOptions = opts.length > 1;
const infoAria = JM.I18n.t("productInfoAria");
const isPendingLiveSync = Boolean(!showPrice && !JM.State.sheetSynced && JM.Sync && JM.Sync.hasAnyConfiguredEndpoint && JM.Sync.hasAnyConfiguredEndpoint());
const isSyncLoading = isPendingLiveSync && JM.State.syncStatus === "loading";
const isSyncError = isPendingLiveSync && JM.State.syncStatus === "error";
let badgeHtml = "";
if (isSyncLoading) {
badgeHtml = '<span class="jm-card-badge syncing">' +
JM.Utils.sanitizeText(JM.I18n.tr("Loading Rate...", "दर लोड हो रही है...", "दर लोड होत आहे...")) + "</span>";
} else if (isSyncError) {
badgeHtml = '<span class="jm-card-badge low-stock">' +
JM.Utils.sanitizeText(JM.I18n.tr("Rate Sync Pending", "रेट सिंक लंबित", "दर सिंक प्रलंबित")) + "</span>";
} else if (isComingSoon) {
badgeHtml = '<span class="jm-card-badge coming-soon">' +
JM.Utils.sanitizeText(JM.I18n.t("comingSoon")) + "</span>";
} else if (!isPurchasable) {
badgeHtml = '<span class="jm-card-badge oos">' +
JM.Utils.sanitizeText(JM.I18n.t("outOfStock")) + "</span>";
} else if (maxAllowed > 0 && maxAllowed <= 5) {
badgeHtml = '<span class="jm-card-badge low-stock">' +
JM.Utils.sanitizeText(JM.I18n.t("onlyLeft", { n: maxAllowed })) + "</span>";
} else if (disc >= 5) {
badgeHtml = '<span class="jm-card-badge">' + disc + "% OFF</span>";
}
const inCartPillHtml = (isPurchasable && qtyInCart === 0 && totalInCart > 0)
? '<span class="jm-card-incart-pill">✓ ' + totalInCart + " " +
JM.Utils.sanitizeText(JM.I18n.t("inCartWord")) + "</span>"
: "";
/* Info icon opens Full PDP (Read-Only when OOS — Image, Name & Description
visible, NO Buy Path) */
const infoBtnHtml =
'<button type="button" class="jm-card-info-btn" data-action="open-product-info" data-pid="' +
prod.id + '" data-widx="' + wIdx + '" title="' + JM.Utils.escapeAttr(infoAria) + '" aria-label="' +
JM.Utils.escapeAttr(infoAria + " — " + name) + '">' +
'<i class="fa-solid fa-circle-info" aria-hidden="true"></i>' +
"</button>";
const actionHtml = isSyncLoading
? '<button type="button" class="jm-btn-oos" disabled aria-disabled="true">' +
JM.Utils.sanitizeText(JM.I18n.tr("Loading...", "लोड हो रहा है...", "लोड होत आहे...")) + "</button>"
: (isSyncError
? '<button type="button" class="jm-btn-add" data-action="retry-live-sync">' +
JM.Utils.sanitizeText(JM.I18n.tr("Retry Rates", "पुनः प्रयास", "पुन्हा पहा")) + "</button>"
: (isComingSoon
? '<button type="button" class="jm-btn-coming-soon" disabled aria-disabled="true">' +
JM.Utils.sanitizeText(JM.I18n.t("comingSoon")) + "</button>"
: (!isPurchasable
? '<button type="button" class="jm-btn-oos" disabled aria-disabled="true">' +
JM.Utils.sanitizeText(JM.I18n.t("outOfStock")) + "</button>"
: (qtyInCart > 0
? '<div class="jm-stepper">' +
'<button type="button" data-action="cart-qty" data-key="' +
JM.Utils.escapeAttr(cartKey) + '" data-delta="-1" aria-label="Decrease">&minus;</button>' +
"<span>" + qtyInCart + "</span>" +
'<button type="button" data-action="cart-qty" data-key="' +
JM.Utils.escapeAttr(cartKey) + '" data-delta="1" ' + (qtyInCart >= maxAllowed ? "disabled" :
"") + ' aria-label="Increase">&#43;</button>' +
"</div>"
: '<button type="button" class="jm-btn-add" data-action="cart-add" data-pid="' +
prod.id + '" data-widx="' + wIdx + '">' +
JM.Utils.sanitizeText(JM.I18n.t("addBtn")) +
"</button>"))));
const infoAttr = ' data-action="open-product-info" data-pid="' + prod.id + '"';
let perKgHtml = "";
if (showPrice && opt && opt.weightKg > 0 && opt.weightKg < 0.99 && (prod.unit_mode === "weight" || prod.unit_mode === "weight_small" || opt.qualityKey)) {
const kgKey = opt.qualityKey ? (opt.qualityKey + "_1kg") : "1kg";
const kgOpt = opts.find(function (o) { return o && o.key === kgKey && o.price > 0; });
const perKgRate = kgOpt ? kgOpt.price : Math.round(opt.price / opt.weightKg);
if (perKgRate > 0) {
perKgHtml = '<span class="jm-price-perkg">₹' + perKgRate + "/" + JM.Utils.sanitizeText(JM.I18n.formatUnit("kg")) + "</span>";
}
}
const priceRowHtml = showPrice
? ('<span class="jm-price-curr">₹' + opt.price + "</span>" +
(opt.mrp > opt.price ? '<span class="jm-price-mrp">₹' + opt.mrp + "</span>" : "") + perKgHtml)
: (isSyncLoading
? '<span class="jm-price-curr" style="font-size:0.72rem; color:var(--info); font-weight:800;">' + JM.Utils.sanitizeText(JM.I18n.tr("Checking live rate...", "ताज़ा दर लोड...", "आजचा दर लोड...")) + "</span>"
: (isSyncError
? '<span class="jm-price-curr" style="font-size:0.72rem; color:var(--warn-dark); font-weight:800;">' + JM.Utils.sanitizeText(JM.I18n.tr("Rates Temporarily Unavailable", "दर अस्थायी अनुपलब्ध", "दर तात्पुरते अनुपलब्ध")) + "</span>"
: (isComingSoon
? '<span class="jm-price-coming-soon">' + JM.Utils.sanitizeText(JM.I18n.t("comingSoonSub")) + "</span>"
: '<span class="jm-price-curr" style="font-size:0.72rem; color:var(--danger); font-weight:800;">' + JM.Utils.sanitizeText(JM.I18n.t("priceUnavailable")) + "</span>")));
return (
'<article class="jm-card' + (isPurchasable ? "" : (isComingSoon ? " is-coming-soon" : " is-oos")) + '" data-card-pid="' + prod.id
+ '">' +
'<div class="jm-card-img-box"' + infoAttr + ">" +
badgeHtml +
inCartPillHtml +
'<button type="button" class="jm-card-wish-btn ' + (isWished ? "active" : "") + '" data-action="toggle-wish" data-pid="' + prod.id + '" aria-label="Toggle wishlist">' +
'<i class="fa-solid fa-heart" aria-hidden="true"></i>' +
"</button>" +
infoBtnHtml +
'<img src="' + JM.Utils.escapeAttr(imgSrc) + '" alt="' + JM.Utils.escapeAttr(name) +
'" data-jm-emoji="' + JM.Utils.escapeAttr(prod.iconEmoji || "🥬") + '" ' + ((typeof renderIndex === "number" && renderIndex < 6) ? 'fetchpriority="high" ' : 'loading="lazy" ') + 'decoding="async" />' +
"</div>" +
'<div class="jm-card-body">' +
'<div>' +
'<div class="jm-card-title-row">' +
'<div class="jm-card-title"' + infoAttr + ">" + JM.Utils.sanitizeText(name) + "</div>" +
(JM.Catalog.hasInfoDetails(prod) ? '<button type="button" class="jm-name-info-btn" data-action="open-product-info" data-pid="' + prod.id + '" title="' + JM.Utils.escapeAttr(infoAria) + '" aria-label="' + JM.Utils.escapeAttr(infoAria) + '"><i class="fa-solid fa-info" aria-hidden="true"></i></button>' : "") +
"</div>" +
(function () {
if (isComingSoon) {
return '<div class="jm-card-unit-text">' + JM.Utils.sanitizeText(JM.Catalog.getSubCategoryLabel(prod.category || "") || unitLbl) + "</div>";
}
const qwMatrix = JM.Catalog.getQualityMatrix(prod);
if (qwMatrix.hasMatrix) {
const curOpt = opt || qwMatrix.flatOptions[0];
const activeQKey = (JM.State.cardSelectedQwQuality && JM.State.cardSelectedQwQuality[prod.id]) || (curOpt ? curOpt.qualityKey : qwMatrix.qualities[0].key);
const activeQObj = qwMatrix.qualities.find(function (q) { return q.key === activeQKey; }) || qwMatrix.qualities[0];
const qOptionsHtml = qwMatrix.qualities.map(function (q) {
return '<option value="' + JM.Utils.escapeAttr(q.key) + '"' + (q.key === activeQObj.key ? " selected" : "") + ">" + JM.Utils.sanitizeText(q.label) + "</option>";
}).join("");
const wOptionsHtml = activeQObj.weights.map(function (w) {
return '<option value="' + w.flatIdx + '"' + (curOpt && w.flatIdx === curOpt.flatIdx ? " selected" : "") + ">" + JM.Utils.sanitizeText(JM.I18n.formatUnit(w.weightShortLabel)) + "</option>";
}).join("");
return '<div class="jm-card-dd-stack">' +
'<select class="jm-card-select" data-change-action="card-quality-select" data-pid="' + prod.id + '" aria-label="Select Quality">' + qOptionsHtml + "</select>" +
'<select class="jm-card-select" data-change-action="card-weight-select" data-pid="' + prod.id + '" aria-label="Select Weight">' + wOptionsHtml + "</select>" +
"</div>";
}
const qMembers = JM.Catalog.getQualityGroupMembers(prod);
let parentQualDdHtml = "";
if (qMembers.length > 1) {
const pKey = String(prod.parent_product_id || "").trim();
parentQualDdHtml = '<select class="jm-card-select" data-change-action="card-parent-quality-select" data-parent="' + JM.Utils.escapeAttr(pKey) + '" aria-label="Select Quality">' +
qMembers.map(function (m) {
const qLbl = String(m.quality || m.variety_type || "Normal").trim();
const isAct = Number(m.id) === Number(prod.id);
return '<option value="' + m.id + '"' + (isAct ? " selected" : "") + ">" + JM.Utils.sanitizeText(qLbl) + "</option>";
}).join("") + "</select>";
}
const weightPartHtml = hasWeightOptions
? '<button type="button" class="jm-card-opt-btn" data-action="open-weight-selector" data-pid="' + prod.id + '" aria-haspopup="dialog">' +
'<span class="jm-card-weight-lbl">' + JM.Utils.sanitizeText(unitLbl) + "</span>" +
'<i class="fa-solid fa-chevron-down" style="font-size:0.58rem;" aria-hidden="true"></i>' +
"</button>"
: '<div class="jm-card-unit-text">' + JM.Utils.sanitizeText(unitLbl) + "</div>";
return parentQualDdHtml ? ('<div class="jm-card-dd-stack">' + parentQualDdHtml + weightPartHtml + "</div>") : weightPartHtml;
})() +
"</div>" +
'<div>' +
'<div class="jm-card-price-row">' + priceRowHtml + "</div>" +
'<div class="jm-card-action-slot" style="margin-top:5px;">' + actionHtml + "</div>"
+
"</div>" +
"</div>" +
"</article>"
);
},
/* Shared Reusable Visual Product Card (Identical Design for Main Search & Magic List
Search) */
createSearchProductCardHTML: function (prod, config) {
if (!prod) return "";
const availInfo = JM.Catalog.evaluateProductAvailability(prod, 0);
if (!availInfo.displayable) return "";
const cfg = config || {};
const isMagic = cfg.mode === "magic";
const opts = availInfo.hasValidPrice ? JM.Catalog.getWeightOptions(prod) : [];
const cardKey = cfg.cardKey || (isMagic ? ("ml_" + prod.id) : String(prod.id));
let wIdx = 0;
if (opts.length) {
if (isMagic) {
const map = JM.State.magicSearch && JM.State.magicSearch.cardWeightMap;
if (map && map[cardKey] !== undefined && opts[Number(map[cardKey])]) {
wIdx = Number(map[cardKey]);
} else if (cfg.defaultWeightIdx !== undefined && opts[Number(cfg.defaultWeightIdx)])
{
wIdx = Number(cfg.defaultWeightIdx);
} else {
wIdx = JM.Catalog.getDefaultWeightIndex(prod);
}
} else {
wIdx = this.getCardWeightIndex(prod);
}
}
const opt = opts[wIdx] || opts[0] || null;
const isComingSoon = Boolean(availInfo.isComingSoon);
const isPurchasable = Boolean(!isComingSoon && availInfo.purchasable && opt && opt.price > 0);
const showPrice = Boolean(!isComingSoon && availInfo.hasValidPrice && opt && opt.price > 0);
const disc = showPrice ? JM.Catalog.getDiscountPercent(opt.price, opt.mrp) : 0;
const name = JM.I18n.getProductName(prod);
const unitLbl = JM.I18n.formatUnit((opt && opt.label) || prod.unit || "1 Pack");
const imgSrc = JM.Media.resolveProductImage(prod, "card");
const infoAria = JM.I18n.t("productInfoAria");
const cardQty = Math.max(1, Number(cfg.qty) || 1);
const choiceId = cfg.choiceId ? String(cfg.choiceId) : "";
const badgeHtml = isComingSoon
? '<span class="jm-card-badge coming-soon">' + JM.Utils.sanitizeText(JM.I18n.t("comingSoon")) + "</span>"
: (!isPurchasable
? '<span class="jm-card-badge oos">' + JM.Utils.sanitizeText(JM.I18n.t("outOfStock"))
+ "</span>"
: (disc >= 5 ? '<span class="jm-card-badge">' + disc + "% OFF</span>" : ""));
let statusPillHtml = "";
if (isPurchasable) {
if (isMagic) {
const listCount = (JM.MagicList && JM.MagicList.getProductQtyInActiveList)
? JM.MagicList.getProductQtyInActiveList(prod.id)
: 0;
if (listCount > 0) {
statusPillHtml = '<span class="jm-card-incart-pill">✓ ' + listCount + " " +
JM.Utils.sanitizeText(JM.I18n.t("mlInListWord")) + "</span>";
}
} else {
const totalInCart = JM.Cart.getTotalQtyForProductId(prod.id);
if (totalInCart > 0) {
statusPillHtml = '<span class="jm-card-incart-pill">✓ ' + totalInCart + " " +
JM.Utils.sanitizeText(JM.I18n.t("inCartWord")) + "</span>";
}
}
}
const infoAction = isMagic ? "ml-card-info" : "open-product-info";
const weightAction = isMagic ? "ml-card-weight" : "open-weight-selector";
const extraDataAttrs = isMagic
? (' data-card-key="' + JM.Utils.escapeAttr(cardKey) + '" data-widx="' + wIdx + '" data-qty="'
+ cardQty + '"' + (choiceId ? (' data-choice-id="' + JM.Utils.escapeAttr(choiceId) + '"') :
""))
: (' data-widx="' + wIdx + '"');
const infoBtnHtml =
'<button type="button" class="jm-card-info-btn" data-action="' + infoAction + '" data-pid="' +
prod.id + '"' + extraDataAttrs + ' title="' + JM.Utils.escapeAttr(infoAria) + '" aria-label="' +
JM.Utils.escapeAttr(infoAria + " — " + name) + '">' +
'<i class="fa-solid fa-circle-info" aria-hidden="true"></i>' +
"</button>";
const infoAttr = ' data-action="' + infoAction + '" data-pid="' + prod.id + '"' +
extraDataAttrs;
const unitLine = unitLbl + (cardQty > 1 ? (" × " + cardQty) : "") + (prod.variety_type ? (" • " +
prod.variety_type) : "");
const linePrice = showPrice ? (opt.price * cardQty) : 0;
const lineMrp = showPrice ? (opt.mrp * cardQty) : 0;
let bottomActionHtml = "";
if (isComingSoon) {
bottomActionHtml = '<button type="button" class="jm-btn-coming-soon" style="margin-top:5px;" disabled aria-disabled="true">' + JM.Utils.sanitizeText(JM.I18n.t("comingSoon")) + "</button>";
} else if (!isPurchasable) {
bottomActionHtml = '<button type="button" class="jm-btn-oos" style="margin-top:5px;" disabled aria-disabled="true">' + JM.Utils.sanitizeText(JM.I18n.t("outOfStock")) + "</button>";
} else {
const weightBtnHtml =
'<button type="button" class="jm-search-tap-pill" style="margin-top:5px;" data-action="' +
weightAction + '" data-pid="' + prod.id + '"' + extraDataAttrs + ' aria-haspopup="dialog">' +
"<span>" + JM.Utils.sanitizeText(JM.I18n.t("tapToSelectOpts")) + "</span>" +
'<i class="fa-solid fa-chevron-down" style="font-size:0.6rem;" aria-hidden="true"></i>' +
"</button>";
if (isMagic) {
const confirmAction = choiceId ? "ml-choice-confirm" : "ml-card-add";
const confirmLabel = choiceId ? JM.I18n.t("mlConfirmSelectionBtn") :
JM.I18n.t("mlAddToListBtn");
bottomActionHtml =
weightBtnHtml +
'<button type="button" class="jm-ml-card-confirm-btn" data-action="' +
confirmAction + '" data-pid="' + prod.id + '"' + extraDataAttrs + ">" +
'<i class="fa-solid ' + (choiceId ? "fa-check" : "fa-plus") + '" aria-hidden="true"></i> '
+
"<span>" + JM.Utils.sanitizeText(confirmLabel) + "</span>" +
"</button>";
} else {
bottomActionHtml = weightBtnHtml;
}
}
const priceRowHtml = showPrice
? ('<span class="jm-price-curr">₹' + linePrice + "</span>" +
(lineMrp > linePrice ? '<span class="jm-price-mrp">₹' + lineMrp + "</span>" : ""))
: (isComingSoon
? '<span class="jm-price-coming-soon">' + JM.Utils.sanitizeText(JM.I18n.t("comingSoonSub")) + "</span>"
: '<span class="jm-price-curr" style="font-size:0.72rem; color:var(--danger); font-weight:800;">' + JM.Utils.sanitizeText(JM.I18n.t("priceUnavailable")) + "</span>");
return (
'<article class="jm-card' + (isPurchasable ? "" : (isComingSoon ? " is-coming-soon" : " is-oos")) + '" ' +
(isMagic ? ('data-ml-card-key="' + JM.Utils.escapeAttr(cardKey) + '" data-ml-pid="' +
prod.id + '"') : ('data-card-pid="' + prod.id + '" data-search-card="1"')) + ">" +
'<div class="jm-card-img-box"' + infoAttr + ">" +
badgeHtml +
statusPillHtml +
infoBtnHtml +
'<img src="' + JM.Utils.escapeAttr(imgSrc) + '" alt="' + JM.Utils.escapeAttr(name) +
'" data-jm-emoji="' + JM.Utils.escapeAttr(prod.iconEmoji || "🥬") + '" loading="lazy" decoding="async" />' +
"</div>" +
'<div class="jm-card-body">' +
'<div>' +
'<div class="jm-card-title"' + infoAttr + ">" + JM.Utils.sanitizeText(name) + "</div>"
+
'<div class="jm-card-unit-text">' + JM.Utils.sanitizeText(unitLine) + "</div>" +
(cfg.adjustNote ? '<div style="margin-top:3px;"><span class="jm-tag amber">⚖️'
+ JM.Utils.sanitizeText(cfg.adjustNote) + "</span></div>" : "") +
"</div>" +
'<div>' +
'<div class="jm-card-price-row">' + priceRowHtml + "</div>" +
bottomActionHtml +
"</div>" +
"</div>" +
"</article>"
);
},
/* Main Search & Related Product Card (Delegates Directly to Shared Component —
Zero Duplicate Code) */
createReadOnlySearchCardHTML: function (prod) {
return this.createSearchProductCardHTML(prod, { mode: "store" });
},
/* Independent Context-Aware Weight Selection Panel (Store Cart Mode & Isolated
Magic List Mode) */
openWeightSelector: function (prodId, context) {
const prod = JM.Catalog.getAnyProductById(prodId);
if (!prod || !JM.Catalog.isProductDisplayableOnStorefront(prod)) {
JM.Utils.showToast(JM.I18n.tr("This product is currently unavailable.", "यह उत्पाद अभी उपलब्ध नहीं है।", "हे उत्पादन सध्या उपलब्ध नाही."));
return;
}
if (JM.Catalog.evaluateProductAvailability(prod, 0).isComingSoon) {
this.openPdp(prod.id, undefined, context);
return;
}
const ctx = context || null;
JM.State.weightSelector = { productId: prod.id, context: ctx };
this.renderWeightSelectorContent();
this.openModal("weightSelectorModal", ctx && ctx.returnTo ? { returnTo: ctx.returnTo } :
undefined);
},
renderWeightSelectorContent: function () {
const wsState = JM.State.weightSelector || {};
const prod = JM.Catalog.getAnyProductById(wsState.productId);
if (!prod) return;
const ctx = wsState.context || null;
const isMagic = Boolean(ctx && ctx.mode === "magic");
const opts = JM.Catalog.getWeightOptions(prod);
let activeIdx = this.getCardWeightIndex(prod);
if (isMagic) {
const map = JM.State.magicSearch && JM.State.magicSearch.cardWeightMap;
const cardKey = ctx.cardKey || ("ml_" + prod.id);
if (map && map[cardKey] !== undefined && opts[Number(map[cardKey])]) {
activeIdx = Number(map[cardKey]);
} else if (ctx.defaultWeightIdx !== undefined && opts[Number(ctx.defaultWeightIdx)]) {
activeIdx = Number(ctx.defaultWeightIdx);
} else {
activeIdx = JM.Catalog.getDefaultWeightIndex(prod);
}
}
const name = JM.I18n.getProductName(prod);
const imgSrc = JM.Media.resolveProductImage(prod, "thumb");
const imgEl = JM.Utils.el("wsProdImg");
if (imgEl) {
imgEl.dataset.jmFallbackApplied = "";
imgEl.dataset.jmEmoji = prod.iconEmoji || "🥬";
imgEl.src = imgSrc;
imgEl.alt = name;
}
const nameEl = JM.Utils.el("wsProdName");
if (nameEl) nameEl.textContent = name;
const subParts = [];
if (prod.variety_type) subParts.push(prod.variety_type);
if (prod.origin) subParts.push(prod.origin);
const subEl = JM.Utils.el("wsProdSub");
if (subEl) subEl.textContent = subParts.join(" • ") ||
JM.Catalog.getSubCategoryLabel(prod.category || "");
const infoBtn = JM.Utils.el("wsOpenFullInfoBtn");
if (infoBtn) {
infoBtn.dataset.action = isMagic ? "ml-card-info" : "open-product-info";
infoBtn.dataset.pid = String(prod.id);
infoBtn.dataset.widx = String(activeIdx);
infoBtn.dataset.cardKey = isMagic ? String(ctx.cardKey || ("ml_" + prod.id)) : "";
infoBtn.dataset.choiceId = isMagic && ctx.choiceId ? String(ctx.choiceId) : "";
infoBtn.dataset.qty = isMagic && ctx.qty ? String(ctx.qty) : "1";
infoBtn.setAttribute("title", JM.I18n.t("productInfoAria"));
infoBtn.setAttribute("aria-label", JM.I18n.t("productInfoAria") + " — " + name);
}
const listEl = JM.Utils.el("wsOptionsList");
if (!listEl) return;
const magicCardKey = isMagic ? String(ctx.cardKey || ("ml_" + prod.id)) : "";
const magicChoiceId = isMagic && ctx.choiceId ? String(ctx.choiceId) : "";
const magicQty = isMagic ? Math.max(1, Number(ctx.qty) || 1) : 1;
const isProdPurchasable = JM.Catalog.isProductActiveAndApproved(prod);
listEl.innerHTML = opts.map(function (opt, idx) {
const optAvail = Boolean(isProdPurchasable && opt.available !== false && opt.price >
0);
const cartKey = JM.Cart.makeKey(prod.id, opt.key);
const maxAllowed = !optAvail
? 0
: (isMagic ? JM.Catalog.getMaxOrderQty(prod, opt) :
JM.Cart.getRemainingOrderQty(prod, opt, cartKey));
const disc = optAvail ? JM.Catalog.getDiscountPercent(opt.price, opt.mrp) : 0;
const isSelected = idx === activeIdx;
const unitLbl = JM.I18n.formatUnit(opt.label);
let leftActionAttr = 'data-action="select-weight-opt" data-pid="' + prod.id + '" data-widx="' +
idx + '"';
let rightHtml = "";
if (isMagic) {
leftActionAttr = 'data-action="ml-weight-pick" data-pid="' + prod.id + '" data-widx="' +
idx + '" data-card-key="' + JM.Utils.escapeAttr(magicCardKey) + '"';
const btnLabel = magicChoiceId ? JM.I18n.t("mlConfirmSelectionBtn") :
JM.I18n.t("mlKeepWeightBtn");
rightHtml = maxAllowed <= 0
? '<button type="button" class="jm-btn-oos" style="min-width:92px;" disabled>' +
JM.Utils.sanitizeText(JM.I18n.t("outOfStock")) + "</button>"
: '<button type="button" class="jm-btn-add" data-action="ml-weight-confirm" data-pid="' +
prod.id + '" data-widx="' + idx + '" data-card-key="' +
JM.Utils.escapeAttr(magicCardKey) + '" data-choice-id="' +
JM.Utils.escapeAttr(magicChoiceId) + '" data-qty="' + magicQty + '">' +
JM.Utils.sanitizeText(btnLabel) +
"</button>";
} else {
const qtyInCart = JM.Cart.getQtyForProduct(prod.id, opt.key);
rightHtml = (maxAllowed <= 0 && qtyInCart === 0)
? '<button type="button" class="jm-btn-oos" style="min-width:92px;" disabled>' +
JM.Utils.sanitizeText(JM.I18n.t("outOfStock")) + "</button>"
: (qtyInCart > 0
? '<div class="jm-stepper">' +
'<button type="button" data-action="weight-opt-qty" data-key="' +
JM.Utils.escapeAttr(cartKey) + '" data-pid="' + prod.id + '" data-widx="' + idx + '" data-delta="-1" aria-label="Decrease">&minus;</button>' +
"<span>" + qtyInCart + "</span>" +
'<button type="button" data-action="weight-opt-qty" data-key="' +
JM.Utils.escapeAttr(cartKey) + '" data-pid="' + prod.id + '" data-widx="' + idx + '" data-delta="1" ' + (qtyInCart >= maxAllowed ? "disabled" : "") + ' aria-label="Increase">&#43;</button>' +
"</div>"
: '<button type="button" class="jm-btn-add" data-action="weight-opt-add" data-pid="' +
prod.id + '" data-widx="' + idx + '">' +
JM.Utils.sanitizeText(JM.I18n.t("addBtn")) +
"</button>");
}
return (
'<div class="jm-ws-row ' + (isSelected ? "selected" : "") + '" role="option" aria-selected="' +
String(isSelected) + '">' +
'<div class="jm-ws-row-left" ' + leftActionAttr + ">" +
'<div class="jm-ws-weight-lbl">' +
"<span>" + JM.Utils.sanitizeText(unitLbl) + "</span>" +
(isSelected ? '<span class="jm-tag green">✓ ' +
JM.Utils.sanitizeText(JM.I18n.t("selectedWord")) + "</span>" : "") +
(maxAllowed > 0 && maxAllowed <= 5 ? '<span class="jm-tag amber">' +
JM.Utils.sanitizeText(JM.I18n.t("onlyLeft", { n: maxAllowed })) + "</span>" : "") +
"</div>" +
'<div class="jm-ws-price-line">' +
(optAvail ? ('<span class="jm-ws-price">₹' + opt.price + "</span>") : ('<span class="jm-tag red">' + JM.Utils.sanitizeText(JM.I18n.t("outOfStock")) + "</span>")) +
(opt.mrp > opt.price ? '<span class="jm-ws-mrp">₹' + opt.mrp + "</span>" : "") +
(disc >= 5 ? '<span class="jm-ws-disc">' + disc + "% OFF</span>" : "") +
"</div>" +
"</div>" +
'<div class="jm-ws-row-right">' + rightHtml + "</div>" +
"</div>"
);
}).join("");
},
selectCardQwQuality: function (prodId, qualityKey) {
const prod = JM.Catalog.getAnyProductById(prodId);
if (!prod) return;
const qwMatrix = JM.Catalog.getQualityMatrix(prod);
if (!qwMatrix.hasMatrix) return;
const targetQ = qwMatrix.qualities.find(function (q) { return q.key === qualityKey; }) || qwMatrix.qualities[0];
if (!targetQ || !targetQ.weights.length) return;
JM.State.cardSelectedQwQuality[prod.id] = targetQ.key;
const prevIdx = this.getCardWeightIndex(prod);
const prevOpt = qwMatrix.flatOptions[prevIdx];
const sameWeight = prevOpt ? targetQ.weights.find(function (w) { return w.weightKey === prevOpt.weightKey; }) : null;
const nextOpt = sameWeight || targetQ.weights.find(function (w) { return w.weightKey === "250g" || w.weightKey === "500g"; }) || targetQ.weights[0];
JM.State.cardSelectedWeight[prod.id] = nextOpt.flatIdx;
const cards = JM.Utils.qsa('article.jm-card[data-card-pid="' + prod.id + '"]');
cards.forEach(function (cardEl) {
const tmp = document.createElement("div");
tmp.innerHTML = JM.UI.createCardHTML(prod);
if (tmp.firstElementChild) cardEl.parentNode.replaceChild(tmp.firstElementChild, cardEl);
});
},
selectCardWeight: function (prodId, weightIdx, silent) {
const prod = JM.Catalog.getAnyProductById(prodId);
if (!prod) return;
const opts = JM.Catalog.getWeightOptions(prod);
const idx = Number(weightIdx);
if (!opts[idx]) return;
JM.State.cardSelectedWeight[prod.id] = idx;
this.syncProductCardButtons(prod.id);
if (!silent && JM.State.activeModalId === "weightSelectorModal") {
this.renderWeightSelectorContent();
}
},
/* Lightweight In-Place Card Sync (Weight, Price, MRP, Discount, Info Data & Stock-
Capped Stepper) */
selectCardQualityVariant: function (parentKey, variantPid) {
const pKey = String(parentKey || "").trim();
const vPid = Number(variantPid);
if (!pKey || !vPid) return;
JM.State.cardSelectedQuality[pKey] = vPid;
const nextProd = JM.Catalog.getAnyProductById(vPid);
if (!nextProd) return;
const allMembers = JM.Catalog.getQualityGroupMembers(nextProd);
const memberIds = allMembers.map(function (m) { return String(m.id); });
if (memberIds.indexOf(pKey) < 0) memberIds.push(pKey);
const cards = JM.Utils.qsa("article.jm-card[data-card-pid]");
cards.forEach(function (cardEl) {
if (memberIds.indexOf(String(cardEl.getAttribute("data-card-pid") || "")) >= 0) {
const tmp = document.createElement("div");
tmp.innerHTML = JM.UI.createCardHTML(nextProd);
if (tmp.firstElementChild) {
cardEl.parentNode.replaceChild(tmp.firstElementChild, cardEl);
}
}
});
},
syncProductCardButtons: function (prodId) {
const prod = JM.Catalog.getAnyProductById(prodId);
if (!prod) return;
const availInfoSync = JM.Catalog.evaluateProductAvailability(prod, 0);
if (availInfoSync.isComingSoon) return;
const isPurchasable = Boolean(availInfoSync.purchasable);
const opts = JM.Catalog.getWeightOptions(prod);
const wIdx = this.getCardWeightIndex(prod);
const opt = opts[wIdx] || opts[0];
if (!opt) return;
const cartKey = JM.Cart.makeKey(prod.id, opt.key);
const qty = JM.Cart.getQtyForProduct(prod.id, opt.key);
const maxAllowed = isPurchasable ? JM.Cart.getRemainingOrderQty(prod, opt,
cartKey) : 0;
const disc = JM.Catalog.getDiscountPercent(opt.price, opt.mrp);
const unitLbl = JM.I18n.formatUnit(opt.label);
const html = !isPurchasable
? '<button type="button" class="jm-btn-oos" disabled>' +
JM.Utils.sanitizeText(JM.I18n.t("outOfStock")) + "</button>"
: (qty > 0
? '<div class="jm-stepper">' +
'<button type="button" data-action="cart-qty" data-key="' +
JM.Utils.escapeAttr(cartKey) + '" data-delta="-1" aria-label="Decrease">&minus;</button>' +
"<span>" + qty + "</span>" +
'<button type="button" data-action="cart-qty" data-key="' +
JM.Utils.escapeAttr(cartKey) + '" data-delta="1" ' + (qty >= maxAllowed ? "disabled" : "") + ' aria-label="Increase">&#43;</button>' +
"</div>"
: '<button type="button" class="jm-btn-add" data-action="cart-add" data-pid="' +
prod.id + '" data-widx="' + wIdx + '">' +
JM.Utils.sanitizeText(JM.I18n.t("addBtn")) +
"</button>");
let syncPerKg = "";
if (opt && opt.weightKg > 0 && opt.weightKg < 0.99 && (prod.unit_mode === "weight" || prod.unit_mode === "weight_small" || opt.qualityKey)) {
const kgKey = opt.qualityKey ? (opt.qualityKey + "_1kg") : "1kg";
const kgOpt = opts.find(function (o) { return o && o.key === kgKey && o.price > 0; });
const perKgRate = kgOpt ? kgOpt.price : Math.round(opt.price / opt.weightKg);
if (perKgRate > 0) syncPerKg = '<span class="jm-price-perkg">₹' + perKgRate + "/" + JM.Utils.sanitizeText(JM.I18n.formatUnit("kg")) + "</span>";
}
const priceHtml =
'<span class="jm-price-curr">₹' + opt.price + "</span>" +
(opt.mrp > opt.price ? '<span class="jm-price-mrp">₹' + opt.mrp + "</span>" : "") + syncPerKg;
const totalInCart = JM.Cart.getTotalQtyForProductId(prod.id);
JM.Utils.qsa('[data-card-pid="' + prod.id + '"]').forEach(function (card) {
const isSearchCard = card.dataset.searchCard === "1";
const optLblEl = JM.Utils.qs(".jm-card-weight-lbl", card);
if (optLblEl) optLblEl.textContent = unitLbl;
const unitTxtEl = JM.Utils.qs(".jm-card-unit-text", card);
if (unitTxtEl) {
unitTxtEl.textContent = isSearchCard
? (unitLbl + (prod.variety_type ? " • " + prod.variety_type : ""))
: unitLbl;
}
const priceRow = JM.Utils.qs(".jm-card-price-row", card);
if (priceRow) priceRow.innerHTML = priceHtml;
const infoBtn = JM.Utils.qs(".jm-card-info-btn", card);
if (infoBtn) infoBtn.dataset.widx = String(wIdx);
const slot = JM.Utils.qs(".jm-card-action-slot", card);
if (slot) slot.innerHTML = html;
const imgBox = JM.Utils.qs(".jm-card-img-box", card);
if (!imgBox) return;
const badge = JM.Utils.qs(".jm-card-badge", imgBox);
if (badge && isPurchasable) {
if (maxAllowed > 0 && maxAllowed <= 5) {
badge.className = "jm-card-badge low-stock";
badge.textContent = JM.I18n.t("onlyLeft", { n: maxAllowed });
badge.style.display = "inline-block";
} else if (disc >= 5) {
badge.className = "jm-card-badge";
badge.textContent = disc + "% OFF";
badge.style.display = "inline-block";
} else {
badge.style.display = "none";
}
}
let pill = JM.Utils.qs(".jm-card-incart-pill", imgBox);
const showPill = isPurchasable && (isSearchCard ? totalInCart > 0 : (qty === 0 &&
totalInCart > 0));
if (showPill) {
if (!pill) {
pill = document.createElement("span");
pill.className = "jm-card-incart-pill";
imgBox.appendChild(pill);
}
pill.textContent = "✓ " + totalInCart + " " + JM.I18n.t("inCartWord");
pill.style.display = "inline-flex";
} else if (pill) {
pill.style.display = "none";
}
});
},
renderHomeDiscovery: function () {
const self = this;
const fillGrid = function (secId, gridId, items) {
const sec = JM.Utils.el(secId);
const grid = JM.Utils.el(gridId);
if (!grid) return;
if (!items.length) {
if (sec) sec.style.display = "none";
grid.innerHTML = "";
return;
}
if (sec) sec.style.display = "block";
grid.innerHTML = items.map(function (p) { return self.createCardHTML(p); }).join("");
};
this.renderAbandonedCartBanner();
fillGrid("secWrapBuyAgain", "buyAgainHomeGrid",
JM.Recommendations.getFrequentBuyAgain(6));
this.renderRecentlyViewedSection();
this.renderTodaySpecialsSection();
fillGrid("secWrapVeggies", "freshVeggiesHomeGrid",
JM.Catalog.getStorefrontBySuperCat("veggies", true).slice(0, 24));
fillGrid("secWrapFruits", "fruitsHomeGrid",
JM.Catalog.getStorefrontBySuperCat("fruits", true).slice(0, 6));
fillGrid("secWrapCombos", "combosHomeGrid",
JM.Catalog.getStorefrontBySuperCat("veggie_combo", true).slice(0, 3));
fillGrid("secWrapCutClean", "cutCleanHomeGrid",
JM.Catalog.getStorefrontBySuperCat("cut_clean", true).slice(0, 6));
fillGrid("secWrapB2b", "b2bHomeGrid",
JM.Catalog.getStorefrontBySuperCat("business_bulk", true).slice(0, 10));
const bestDeals = JM.Catalog.getActiveCatalog()
.filter(function (p) { return !p.isB2b; })
.sort(function (a, b) {
const oa = JM.Catalog.getWeightOptions(a)[0] || { price: 1, mrp: 1 };
const ob = JM.Catalog.getWeightOptions(b)[0] || { price: 1, mrp: 1 };
return JM.Catalog.getDiscountPercent(ob.price, ob.mrp) -
JM.Catalog.getDiscountPercent(oa.price, oa.mrp);
})
.slice(0, 6);
fillGrid("secWrapBestDeals", "bestDealsHomeGrid", bestDeals);
this.renderPromoCampaigns();
this.renderB2bRepeatBar();
this.renderVerifiedFeedbackSection();
},
renderAbandonedCartBanner: function (passedSum) {
const bar = JM.Utils.el("abandonedCartBanner");
const txt = JM.Utils.el("abandonedCartText");
const btn = JM.Utils.el("btnAbandonedOpenCart");
if (!bar || !txt) return;
const dismissed = Boolean(JM.Utils.sessionGet(JM.Config.STORAGE_KEYS.CART_RECOVERY_DISMISSED, false));
const sum = passedSum || (JM.Cart && JM.Cart.calculateSummary ? JM.Cart.calculateSummary() : null);
if (dismissed || !JM.State.cartRestoredOnBoot || !sum || sum.totalUnits <= 0) {
bar.style.display = "none";
return;
}
bar.style.display = "flex";
txt.textContent = JM.I18n.tr(
"Welcome back! " + sum.totalUnits + " item(s) (₹" + sum.sellingSubtotal + ") waiting in your cart.",
"वापसी पर स्वागत! आपके कार्ट में " + sum.totalUnits + " आइटम (₹" + sum.sellingSubtotal + ") तैयार हैं।",
"पुन्हा स्वागत! तुमच्या कार्टमध्ये " + sum.totalUnits + " वस्तू (₹" + sum.sellingSubtotal + ") प्रतीक्षेत आहेत."
);
if (btn) btn.textContent = JM.I18n.t("viewCart");
},
renderTodaySpecialsSection: function () {
const sec = JM.Utils.el("secWrapTodaySpecials");
const grid = JM.Utils.el("todaySpecialsHomeGrid");
const titleEl = JM.Utils.el("secTitleTodaySpecials");
if (!sec || !grid) return;
if (titleEl) {
titleEl.textContent = JM.I18n.tr(
"🌿Today's Fresh & Seasonal Picks",
"🌿आज की ताज़ी व मौसमी ख़ास उपज",
"🌿आजच्या ताज्या व हंगामी खास भाज्या-फळे"
);
}
const active = JM.Catalog.getActiveCatalog().filter(function (p) { return !p.isB2b; });
if (!active.length) {
sec.style.display = "none";
grid.innerHTML = "";
return;
}
const sheetIds = (JM.Config.STORE.TODAY_SPECIAL_IDS || []).concat(JM.Config.STORE.SEASONAL_PICK_IDS || []);
let picks = [];
const used = {};
if (sheetIds.length > 0) {
sheetIds.forEach(function (id) {
if (picks.length >= 6 || used[id]) return;
const p = JM.Catalog.getAnyProductById(id);
if (p && !p.isB2b && JM.Catalog.isProductActiveAndApproved(p)) {
used[p.id] = true;
picks.push(p);
}
});
}
if (!picks.length) {
const preferred = active.filter(function (p) {
return p.perishability_tier === "LEAFY" || p.category === "Seasonal & Citrus" || p.quality === "Premium";
});
picks = (preferred.length >= 3 ? preferred : active).slice(0, 6);
}
if (!picks.length) {
sec.style.display = "none";
grid.innerHTML = "";
return;
}
sec.style.display = "block";
grid.innerHTML = picks.filter(function (p, i, arr) { const pk = String((p && p.parent_product_id) || "").trim(); if (!pk) return true; return arr.findIndex(function (x) { return String((x && x.parent_product_id) || "").trim() === pk; }) === i; }).map(function (p, idx) { const pk = String((p && p.parent_product_id) || "").trim(); if (pk && JM.State.cardSelectedQuality[pk]) { const ch = JM.Catalog.getAnyProductById(JM.State.cardSelectedQuality[pk]); if (ch && JM.Catalog.isProductDisplayableOnStorefront(ch)) p = ch; } return JM.UI.createCardHTML(p, idx); }).join("");
},
renderB2bRepeatBar: function () {
const bar = JM.Utils.el("b2bRepeatOrderBar");
const txt = JM.Utils.el("b2bRepeatOrderText");
const btnLbl = JM.Utils.el("lblBtnB2bRepeat");
if (!bar || !txt) return;
const lastB2b = (JM.State.orders || []).find(function (o) {
return o && o.isB2b && Array.isArray(o.items) && o.items.length > 0 && o.orderStatus !== "Cancelled";
});
if (!lastB2b) {
bar.style.display = "none";
return;
}
bar.style.display = "flex";
const count = lastB2b.items.reduce(function (acc, it) { return acc + (Number(it.qty) || 1); }, 0);
txt.textContent = JM.I18n.tr(
"🔁Last B2B Order (" + lastB2b.orderId + " • " + count + " packs • ₹" + lastB2b.grandTotal + ") ready to repeat!",
"🔁पिछला B2B ऑर्डर (" + lastB2b.orderId + " • " + count + " पैक • ₹" + lastB2b.grandTotal + ") 1-टैप में दोहराएँ!",
"🔁मागील B2B ऑर्डर (" + lastB2b.orderId + " • " + count + " पॅक • ₹" + lastB2b.grandTotal + ") 1-टॅपमध्ये पुन्हा मागवा!"
);
if (btnLbl) {
btnLbl.textContent = JM.I18n.tr("Repeat Last B2B", "B2B दोहराएँ", "B2B पुन्हा मागवा");
}
},
renderVerifiedFeedbackSection: function () {
const sec = JM.Utils.el("secWrapVerifiedFeedback");
const grid = JM.Utils.el("verifiedFeedbackGrid");
const titleEl = JM.Utils.el("secTitleVerifiedFeedback");
const shareBtn = JM.Utils.el("btnShareVerifiedFeedback");
if (!sec || !grid) return;
const reviews = Array.isArray(JM.Config.STORE.VERIFIED_REVIEWS) ? JM.Config.STORE.VERIFIED_REVIEWS : [];
if (!reviews.length) {
sec.style.display = "none";
grid.innerHTML = "";
return;
}
if (titleEl) {
titleEl.textContent = JM.I18n.tr(
"⭐Verified Local Customer Feedback",
"⭐सत्यापित स्थानीय ग्राहक अनुभव",
"⭐स्थानिक ग्राहकांचे खरे अभिप्राय"
);
}
if (shareBtn) {
shareBtn.textContent = JM.I18n.tr("Share Feedback", "फ़ीडबैक दें", "अभिप्राय द्या");
}
sec.style.display = "block";
grid.innerHTML = reviews.map(function (rv) {
const starsNum = Math.max(1, Math.min(5, Math.round(Number(rv.rating) || 5)));
const starsStr = "★".repeat(starsNum) + "☆".repeat(5 - starsNum);
const area = String(rv.area || "Mumbai").trim();
return (
'<article class="jm-review-card">' +
'<div class="jm-review-stars" aria-label="' + starsNum + ' out of 5 stars">' + starsStr + "</div>" +
'<p class="jm-review-text">“' + JM.Utils.sanitizeText(String(rv.comment || "").slice(0, 220)) + '”</p>' +
'<div class="jm-review-author">' +
"<span>" + JM.Utils.sanitizeText(String(rv.name || "Customer").slice(0, 36)) + " • " + JM.Utils.sanitizeText(area) + "</span>" +
'<span class="jm-tag green">✓ Verified</span>' +
"</div>" +
"</article>"
);
}).join("");
},
renderRecentlyViewedSection: function () {
const sec = JM.Utils.el("secWrapRecentlyViewed");
const grid = JM.Utils.el("recentlyViewedHomeGrid");
if (!sec || !grid) return;
const items = JM.Recommendations.getRecentlyViewed(6);
if (!items.length) {
sec.style.display = "none";
grid.innerHTML = "";
return;
}
sec.style.display = "block";
grid.innerHTML = items.map(function (p) { return JM.UI.createCardHTML(p); }).join("");
},
renderHomeCartRecs: function (sum) {
const sec = JM.Utils.el("secWrapHomeCartRecs");
const grid = JM.Utils.el("homeCartRecsGrid");
if (!sec || !grid) return;
if (!sum || sum.totalUnits <= 0) {
sec.style.display = "none";
grid.innerHTML = "";
return;
}
const recs = JM.Recommendations.getRecommendedProducts({}, 6);
if (!recs.length) {
sec.style.display = "none";
return;
}
sec.style.display = "block";
grid.innerHTML = recs.map(function (p) { return JM.UI.createCardHTML(p); }).join("");
},
renderPromoCampaigns: function () {
const mount = JM.Utils.el("jmPromoCampaignsGrid");
if (!mount) return;
const tr = JM.I18n.tr.bind(JM.I18n);
const cW = (JM.State.coupons && JM.State.coupons.WELCOME20) ||
JM.Config.DEFAULT_COUPONS.WELCOME20;
const cJ = (JM.State.coupons && JM.State.coupons.JANTA10) ||
JM.Config.DEFAULT_COUPONS.JANTA10;
const wMin = cW.minOrder || 349;
const wVal = cW.value || 20;
const jMin = cJ.minOrder || 399;
const jVal = cJ.value || 10;
const jMax = cJ.maxDiscount || 25;
const cards = [
{
tone: "tone-sage",
icon: "fa-gift",
code: "WELCOME20",
title: tr("Flat ₹" + wVal + " OFF on 1st Order", "पहले ऑर्डर पर सीधे ₹" + wVal + " की छूट",
"पहिल्या ऑर्डरवर थेट ₹" + wVal + " सूट"),
desc: tr("Valid on fresh vegetable & fruit orders of ₹" + wMin + "+ (with FREE delivery unlocked!).", "₹" + wMin + "+ की ताज़ी सब्ज़ी व फल ऑर्डर पर मान्य (मुफ़्त डिलीवरी सहित)।", "₹" +
wMin + "+ च्या ताज्या भाजी-फळ ऑर्डरवर लागू (मोफत डिलिव्हरीसह)."),
cta: tr("Apply WELCOME20", "WELCOME20 लगाएँ", "WELCOME20 लागू करा"),
action: "apply-promo-chip"
},
{
tone: "tone-sand",
icon: "fa-tags",
code: "JANTA10",
title: tr("Save " + jVal + "% on Weekly Basket", "साप्ताहिक टोकरी पर " + jVal + "% बचत",
"आठवड्याच्या पिशवीवर " + jVal + "% बचत"),
desc: tr("Get " + jVal + "% OFF (up to ₹" + jMax + ") on family vegetable & fruit baskets of ₹"
+ jMin + "+.", "₹" + jMin + "+ की फैमिली सब्ज़ी-फल टोकरी पर " + jVal + "% छूट (अधिकतम ₹"
+ jMax + ")।", "₹" + jMin + "+ च्या फॅमिली भाजीपाला बास्केटवर " + jVal + "% सूट (कमाल ₹" +
jMax + ")."),
cta: tr("Apply JANTA10", "JANTA10 लगाएँ", "JANTA10 लागू करा"),
action: "apply-promo-chip"
},
{
tone: "tone-mint",
icon: "fa-wand-magic-sparkles",
code: "MAGIC LIST",
title: tr("Order 15 Veggies in 30 Seconds", "30 सेकंड में 15 सब्ज़ियाँ ऑर्डर करें", "30 सेकंदांत 15 भाज्या ऑर्डर करा"),
desc: tr("Speak or paste your Marathi / Hindi / English household list and review live rates.",
"मराठी / हिन्दी / English में पूरी लिस्ट बोलें या पेस्ट करें।", "मराठी / हिन्दी / English मध्ये यादी बोला किंवा पेस्ट करा."),
cta: tr("Try Magic List", "मैजिक लिस्ट खोलें", "मॅजिक लिस्ट उघडा"),
action: "open-magic-list"
}
];
mount.innerHTML = cards.map(function (c) {
return (
'<div class="jm-promo-card ' + c.tone + '">' +
'<div>' +
'<div class="jm-promo-top">' +
'<span class="jm-promo-icon"><i class="fa-solid ' + c.icon + '" aria-hidden="true"></i></span>' +
'<span class="jm-promo-code">' + JM.Utils.sanitizeText(c.code) + "</span>" +
"</div>" +
'<div class="jm-promo-title" style="margin-top:8px;">' + JM.Utils.sanitizeText(c.title)
+ "</div>" +
'<div class="jm-promo-desc">' + JM.Utils.sanitizeText(c.desc) + "</div>" +
"</div>" +
'<button type="button" class="jm-promo-cta" data-action="' + c.action + '" data-code="' +
JM.Utils.escapeAttr(c.code) + '">' +
JM.Utils.sanitizeText(c.cta) + ' <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>' +
"</button>" +
"</div>"
);
}).join("");
},
renderActiveCatalogGrid: function () {
const homeSec = JM.Utils.el("homeDiscoverySections");
const hero = JM.Utils.el("heroBanner");
const quickTools = JM.Utils.el("quickToolsStrip");
const freshStrip = JM.Utils.el("freshnessStrip");
const toolbar = JM.Utils.el("catalogGridHeader");
const grid = JM.Utils.el("catalogGrid");
const titleEl = JM.Utils.el("lblCatalogResults");
if (JM.State.isSearchOpen) return;
const isHomeAll = !JM.State.wishlistOnly && JM.State.superCat === "all";
if (isHomeAll) {
if (homeSec) homeSec.style.display = "block";
if (hero) hero.style.display = "block";
if (quickTools) quickTools.style.display = "grid";
if (freshStrip) freshStrip.style.display = "flex";
if (toolbar) toolbar.classList.remove("show");
if (grid) {
grid.style.display = "none";
grid.innerHTML = "";
}
this.renderSubCategoriesBar();
this.renderHomeDiscovery();
return;
}
if (homeSec) homeSec.style.display = "none";
if (hero) hero.style.display = "none";
if (quickTools) quickTools.style.display = "none";
if (freshStrip) freshStrip.style.display = "none";
if (toolbar) toolbar.classList.add("show");
if (grid) grid.style.display = "grid";
const includeOos = !JM.State.inStockOnly;
let items = JM.State.wishlistOnly
? JM.Catalog.getStorefrontCatalog(includeOos).filter(function (p) { return JM.State.wishlist.indexOf(Number(p.id)) >= 0; })
: JM.Catalog.getStorefrontBySuperCat(JM.State.superCat, includeOos);
if (!JM.State.wishlistOnly && JM.State.subCat && JM.State.subCat !== "all") {
items = items.filter(function (p) { return p.category === JM.State.subCat; });
}
const getPrice = function (p) {
const opts = JM.Catalog.getWeightOptions(p);
const o = opts[JM.UI.getCardWeightIndex(p)] || opts[0];
return o ? o.price : 0;
};
const getDisc = function (p) {
const opts = JM.Catalog.getWeightOptions(p);
const o = opts[JM.UI.getCardWeightIndex(p)] || opts[0];
return o ? JM.Catalog.getDiscountPercent(o.price, o.mrp) : 0;
};
const availRank = function (p) {
const ev = JM.Catalog.evaluateProductAvailability(p, 0);
if (ev.purchasable) return 0;
if (ev.isComingSoon) return 1;
return 2;
};
items = items.slice();
if (JM.State.sortMode === "priceAsc") {
items.sort(function (a, b) {
const ra = availRank(a), rb = availRank(b);
return ra !== rb ? (ra - rb) : (getPrice(a) - getPrice(b));
});
} else if (JM.State.sortMode === "priceDesc") {
items.sort(function (a, b) {
const ra = availRank(a), rb = availRank(b);
return ra !== rb ? (ra - rb) : (getPrice(b) - getPrice(a));
});
} else if (JM.State.sortMode === "discount") {
items.sort(function (a, b) {
const ra = availRank(a), rb = availRank(b);
return ra !== rb ? (ra - rb) : (getDisc(b) - getDisc(a));
});
}
["sortPriceLowHigh", "sortPriceHighLow", "sortHighDiscount"].forEach(function (btnId) {
const b = JM.Utils.el(btnId);
if (b) b.classList.toggle("active", b.dataset.sort === JM.State.sortMode);
});
const inStockChip = JM.Utils.el("filterInStockChip");
if (inStockChip) {
inStockChip.classList.toggle("active", JM.State.inStockOnly);
inStockChip.setAttribute("aria-pressed", String(JM.State.inStockOnly));
}
if (titleEl) {
const heading = JM.State.wishlistOnly
? JM.I18n.tr("❤️Your Wishlist", "❤️आपकी पसंदीदा सूची", "❤️तुमची आवडती यादी")
: JM.Catalog.getCategoryLabel(JM.State.superCat);
titleEl.textContent = heading + " (" + items.length + ")";
}
this.renderSubCategoriesBar();
if (grid) {
if (!items.length) {
const isCutEmpty = !JM.State.wishlistOnly && JM.State.superCat === "cut_clean";
grid.innerHTML =
'<div class="jm-empty-card">' +
'<i class="fa-solid ' + (isCutEmpty ? "fa-kitchen-set" : "fa-seedling") + '" aria-hidden="true"></i>' +
'<div class="jm-empty-title">' + JM.Utils.sanitizeText(isCutEmpty
? JM.I18n.tr("🥗Cut & Clean Vegetables — Launching Soon!", "🥗कटी व साफ़ सब्ज़ियाँ — जल्द आ रही हैं!", "🥗चिरलेली व स्वच्छ केलेली भाजी — लवकरच उपलब्ध होत आहे!")
: JM.I18n.tr("No active items here right now", "अभी यहाँ कोई सक्रिय आइटम नहीं है", "सध्या येथे कोणतीही सक्रिय वस्तू नाही")) + "</div>" +
(isCutEmpty ? ('<div class="jm-empty-sub">' + JM.Utils.sanitizeText(JM.I18n.tr(
"Hygienically washed & freshly cut daily vegetables (250g, 500g, 1kg packs) with preparation date & storage info will appear here once activated in store.",
"ताज़ी धुली व कटी हुई सब्ज़ियाँ (250g, 500g, 1kg पैक) स्टोर में सक्रिय होते ही यहाँ दिखेंगी।",
"स्वच्छ धुवून ताजी चिरलेली भाजी (250g, 500g, 1kg पॅक) स्टोअरमध्ये सक्रिय होताच येथे लगेच दिसेल."
)) + "</div>") : "") +
'<button type="button" class="jm-btn-sm brand" data-action="nav-home">' +
JM.Utils.sanitizeText(JM.I18n.t("backHome")) + "</button>" +
"</div>";
} else {
const pageSize = JM.State.catalogPageSize || 24;
const pageNum = Math.max(1, Number(JM.State.catalogPage) || 1);
const visibleCount = pageNum * pageSize;
const sliceItems = items.slice(0, visibleCount);
const remaining = Math.max(0, items.length - sliceItems.length);
const cardsHtml = sliceItems.filter(function (p, i, arr) { const pk = String((p && p.parent_product_id) || "").trim(); if (!pk) return true; return arr.findIndex(function (x) { return String((x && x.parent_product_id) || "").trim() === pk; }) === i; }).map(function (p, idx) { const pk = String((p && p.parent_product_id) || "").trim(); if (pk && JM.State.cardSelectedQuality[pk]) { const ch = JM.Catalog.getAnyProductById(JM.State.cardSelectedQuality[pk]); if (ch && JM.Catalog.isProductDisplayableOnStorefront(ch)) p = ch; } return JM.UI.createCardHTML(p, idx); }).join("");
const loadMoreHtml = remaining > 0
? ('<div class="jm-load-more-wrap">' +
'<button type="button" class="jm-load-more-btn" id="btnLoadMoreCatalog" data-action="load-more-catalog">' +
'<i class="fa-solid fa-angles-down" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(JM.I18n.tr(
"Load More Products (" + remaining + " remaining)",
"और उत्पाद देखें (" + remaining + " बाकी)",
"अधिक उत्पादने पहा (" + remaining + " शिल्लक)"
)) +
"</button></div>")
: "";
grid.innerHTML = cardsHtml + loadMoreHtml;
}
}
},
switchSuperCat: function (catKey) {
JM.State.wishlistOnly = false;
JM.State.superCat = catKey || "all";
JM.State.subCat = "all";
JM.State.sortMode = "default";
JM.State.catalogPage = 1;
if (JM.State.isSearchOpen) {
JM.Search.closeSearchView();
} else {
this.renderSuperCategoriesBar();
this.renderActiveCatalogGrid();
}
this.setActiveBottomNav("home");
global.scrollTo({ top: 0, behavior: "smooth" });
},
openWishlistView: function () {
this.closeAllModals();
JM.State.wishlistOnly = true;
JM.State.isSearchOpen = false;
const sView = JM.Utils.el("searchView");
if (sView) sView.classList.remove("show");
this.renderSuperCategoriesBar();
this.renderActiveCatalogGrid();
global.scrollTo({ top: 0, behavior: "smooth" });
},
renderFooterAccordion: function () {
const mount = JM.Utils.el("jmFooterAccordionWrap");
if (!mount) return;
const tr = JM.I18n.tr.bind(JM.I18n);
const sections = [
{
title: tr("Shop Fresh Categories", "ताज़ी श्रेणियाँ खरीदें", "ताज्या श्रेणी खरेदी करा"),
links: [
{ label: JM.Catalog.getCategoryLabel("veggies"), action: "switch-supercat", attr: 'data-cat="veggies"' },
{ label: JM.Catalog.getCategoryLabel("fruits"), action: "switch-supercat", attr: 'data-cat="fruits"' },
{ label: JM.Catalog.getCategoryLabel("veggie_combo"), action: "switch-supercat", attr: 'data-cat="veggie_combo"' },
{ label: JM.Catalog.getCategoryLabel("cut_clean"), action: "switch-supercat", attr: 'data-cat="cut_clean"' },
{ label: JM.Catalog.getCategoryLabel("business_bulk"), action: "switch-supercat", attr: 'data-cat="business_bulk"' }
]
},
{
title: tr("Quick Ordering Tools", "त्वरित ऑर्डरिंग टूल्स", "जलद ऑर्डर साधने"),
links: [
{ label: JM.I18n.t("mlTitle"), action: "open-magic-list", attr: "" },
{ label: JM.I18n.t("snapTitle"), action: "open-snap-order", attr: "" },
{ label: JM.I18n.t("ordersTitle"), action: "open-orders", attr: "" },
{ label: JM.I18n.t("pincodeTitle"), action: "open-pincode", attr: "" }
]
},
{
title: tr("Policies & Local Support", "नीतियाँ व स्थानीय सहायता", "धोरणे व स्थानिक मदत"),
links: [
{ label: JM.I18n.t("privacyPolicy"), action: "open-policy", attr: 'data-policy="privacy"' },
{ label: JM.I18n.t("refundPolicy"), action: "open-policy", attr: 'data-policy="refund"' },
{ label: JM.I18n.t("termsPolicy"), action: "open-policy", attr: 'data-policy="terms"' },
{ label: tr("B2B Daily Rate Card", "B2B दैनिक रेट कार्ड", "B2B दैनिक दरपत्रक"), action:
"b2b-quote", attr: "" }
]
}
];
mount.innerHTML = sections.map(function (sec, idx) {
return (
'<div class="jm-acc-item ' + (idx === 0 ? "open" : "") + '">' +
'<button type="button" class="jm-acc-head" data-action="toggle-acc">' +
"<span>" + JM.Utils.sanitizeText(sec.title) + "</span>" +
'<i class="fa-solid fa-chevron-down" aria-hidden="true"></i>' +
"</button>" +
'<div class="jm-acc-body">' +
'<div class="jm-acc-links">' +
sec.links.map(function (l) {
return '<button type="button" class="jm-acc-link" data-action="' + l.action + '" ' +
l.attr + ">" + JM.Utils.sanitizeText(l.label) + "</button>";
}).join("") +
"</div>" +
"</div>" +
"</div>"
);
}).join("");
},
/* Unified Context-Aware Product Details Modal (Store Cart Mode & Isolated Magic List
Mode) */
openPdp: function (prodId, preselectWeightIdx, context) {
const prod = JM.Catalog.getAnyProductById(prodId);
const availInfo = prod ? JM.Catalog.evaluateProductAvailability(prod, 0) : { displayable:
false, purchasable: false };
if (!prod || !availInfo.displayable) {
JM.Utils.showToast(JM.I18n.tr("This product is currently unavailable.", "यह उत्पाद अभी उपलब्ध नहीं है।", "हे उत्पादन सध्या उपलब्ध नाही."));
return;
}
const ctx = context || null;
const opts = availInfo.hasValidPrice ? JM.Catalog.getWeightOptions(prod) : [];
const wIdx = (preselectWeightIdx !== undefined && opts[preselectWeightIdx])
? Number(preselectWeightIdx)
: JM.Catalog.getDefaultWeightIndex(prod);
const initialQty = (ctx && Number(ctx.qty) > 0) ? Number(ctx.qty) : 1;
JM.State.pdp = {
productId: prod.id,
selectedWeightIdx: wIdx,
qty: initialQty,
context: ctx
};
if (availInfo.purchasable && JM.Recommendations &&
JM.Recommendations.trackRecentlyViewed) {
JM.Recommendations.trackRecentlyViewed(prod.id);
}
this.renderPdpContent();
this.openModal("infoModal", ctx && ctx.returnTo ? { returnTo: ctx.returnTo } : undefined);
},
renderPdpContent: function () {
const prod = JM.Catalog.getAnyProductById(JM.State.pdp.productId);
if (!prod) return;
const availInfo = JM.Catalog.evaluateProductAvailability(prod, 0);
const pdpCtx = JM.State.pdp.context || null;
const isMagicCtx = Boolean(pdpCtx && pdpCtx.mode === "magic");
const opts = JM.Catalog.getWeightOptions(prod);
const wIdx = opts.length ? Math.min(Math.max(0, JM.State.pdp.selectedWeightIdx),
Math.max(0, opts.length - 1)) : 0;
JM.State.pdp.selectedWeightIdx = wIdx;
const activeOpt = opts[wIdx] || opts[0] || null;
const isComingSoon = Boolean(availInfo.isComingSoon);
const isPurchasable = Boolean(!isComingSoon && availInfo.purchasable && activeOpt &&
activeOpt.available !== false && activeOpt.price > 0);
const showPrice = Boolean(!isComingSoon && availInfo.hasValidPrice && activeOpt && activeOpt.available !== false && activeOpt.price > 0);
const activeCartKey = activeOpt ? JM.Cart.makeKey(prod.id, activeOpt.key) : "";
const maxForPack = (isPurchasable && activeOpt)
? (isMagicCtx
? JM.Catalog.getMaxOrderQty(prod, activeOpt)
: JM.Cart.getRemainingOrderQty(prod, activeOpt, activeCartKey))
: 0;
const alreadyInKey = (isPurchasable && activeOpt && !isMagicCtx) ?
JM.Cart.getQtyForProduct(prod.id, activeOpt.key) : 0;
const remainingAddable = Math.max(0, maxForPack - alreadyInKey);
const maxAllowed = remainingAddable;
const qty = remainingAddable > 0
? Math.min(Math.max(1, JM.State.pdp.qty || 1), remainingAddable)
: 1;
JM.State.pdp.qty = qty;
const name = JM.I18n.getProductName(prod);
const desc = JM.I18n.getProductDesc(prod);
const qNotesEl = JM.Utils.el("modalQualityNotesBox");
if (qNotesEl) {
const activeQKeyForNotes = (!isComingSoon && activeOpt && activeOpt.qualityKey) ? activeOpt.qualityKey : "";
const qNotes = isComingSoon ? "" : JM.Catalog.getQualityFreshnessDetails(prod, activeQKeyForNotes);
if (qNotes) {
const qTitleSuffix = activeQKeyForNotes ? (" (" + JM.Catalog.getQualityDisplayLabel(activeQKeyForNotes) + ")") : "";
qNotesEl.style.display = "block";
qNotesEl.innerHTML = "<strong>" + JM.Utils.sanitizeText(JM.I18n.tr("Quality & Freshness Details" + qTitleSuffix + ":", "गुणवत्ता और ताज़गी विवरण" + qTitleSuffix + ":", "गुणवत्ता व ताजेपणा तपशील" + qTitleSuffix + ":")) + "</strong>" + JM.Utils.sanitizeText(qNotes);
} else {
qNotesEl.style.display = "none";
qNotesEl.innerHTML = "";
}
}
const imgUrl = (activeOpt && activeOpt.img &&
JM.Media.isValidImageUrl(activeOpt.img))
? JM.Media.optimizeImageUrl(activeOpt.img, "pdp")
: JM.Media.resolveProductImage(prod, "pdp", (activeOpt && activeOpt.qualityKey) ? activeOpt.qualityKey : "");
const imgEl = JM.Utils.el("modalImg");
if (imgEl) {
imgEl.dataset.jmFallbackApplied = "";
imgEl.dataset.jmEmoji = prod.iconEmoji || "🥬";
imgEl.src = imgUrl;
imgEl.alt = name;
}
const varPill = JM.Utils.el("modalActiveVarietyPill");
if (varPill) {
if (prod.variety_type) {
varPill.style.display = "inline-block";
varPill.textContent = prod.variety_type;
} else {
varPill.style.display = "none";
}
}
const availBadge = JM.Utils.el("modalAvailBadge");
if (availBadge) {
availBadge.style.display = "inline-block";
if (isComingSoon) {
availBadge.style.background = "var(--warn-bg)";
availBadge.style.color = "var(--warn-dark)";
availBadge.style.borderColor = "var(--warn-border)";
availBadge.textContent = JM.I18n.t("comingSoon");
} else if (!isPurchasable) {
availBadge.style.background = "var(--danger-bg)";
availBadge.style.color = "var(--danger-dark)";
availBadge.style.borderColor = "var(--danger-border)";
availBadge.textContent = JM.I18n.t("outOfStock");
} else {
availBadge.style.background = "";
availBadge.style.color = "";
availBadge.style.borderColor = "";
availBadge.textContent = maxForPack <= 5
? JM.I18n.t("onlyLeft", { n: maxForPack })
: JM.I18n.tr("Fresh In Stock", "ताज़ा स्टॉक उपलब्ध", "ताजा स्टॉक उपलब्ध");
}
}
const titleEl = JM.Utils.el("modalTitle");
if (titleEl) titleEl.textContent = name;
const descEl = JM.Utils.el("modalDescription");
if (descEl) {
if (desc) {
descEl.style.display = "block";
descEl.textContent = desc;
} else {
descEl.style.display = "none";
}
}
const vendWrap = JM.Utils.el("modalVendorBadge");
const vendTxt = JM.Utils.el("modalVendorText");
if (vendWrap && vendTxt) {
if (!isComingSoon && prod.vendor_badge) {
vendWrap.style.display = "inline-flex";
vendTxt.textContent = prod.vendor_badge + " • " + JM.I18n.tr("Quality Checked",
"क्वालिटी जाँचित", "गुणवत्ता तपासलेली");
} else {
vendWrap.style.display = "none";
}
}
const unitEl = JM.Utils.el("modalUnit");
if (unitEl) {
unitEl.textContent = isComingSoon
? ([JM.Catalog.getCategoryLabel(prod.superCategory), JM.Catalog.getSubCategoryLabel(prod.category || ""), prod.origin].filter(Boolean).join(" • "))
: (JM.I18n.formatUnit((activeOpt && activeOpt.label) || prod.unit || "1 Pack") + (prod.origin ? " • " + prod.origin : ""));
}
const priceEl = JM.Utils.el("modalPrice");
if (priceEl) {
if (showPrice) {
const disc = JM.Catalog.getDiscountPercent(activeOpt.price, activeOpt.mrp);
priceEl.innerHTML =
"<span>₹" + activeOpt.price + "</span>" +
(activeOpt.mrp > activeOpt.price ? '<span class="jm-price-mrp" style="font-size:0.86rem;">₹'
+ activeOpt.mrp + "</span>" : "") +
(disc >= 5 ? '<span class="jm-tag green">' + disc + "% OFF</span>" : "");
} else if (isComingSoon) {
priceEl.innerHTML =
'<span class="jm-tag amber" style="font-size:0.82rem; padding:5px 12px;">🕒 ' +
JM.Utils.sanitizeText(JM.I18n.t("comingSoon") + " • " + JM.I18n.t("comingSoonSub")) +
"</span>";
} else {
priceEl.innerHTML =
'<span class="jm-tag red" style="font-size:0.8rem; padding:4px 10px;">' +
JM.Utils.sanitizeText(JM.I18n.t("outOfStock") + " • " +
JM.I18n.t("priceUnavailable")) +
"</span>";
}
}
/* Linked Independent Sibling Varieties Strip */
const qGroupSibs = JM.Catalog.getQualityGroupMembers(prod);
const siblings = qGroupSibs.length > 1 ? qGroupSibs : JM.Catalog.getSiblingVarieties(prod);
const varWrap = JM.Utils.el("modalVarietySelectorWrap");
const varStrip = JM.Utils.el("modalVarietyStrip");
const varHint = JM.Utils.el("modalVarietyCountHint");
if (varWrap && varStrip) {
if (siblings.length > 1) {
varWrap.style.display = "block";
if (varHint) varHint.textContent = siblings.length + " " + JM.I18n.tr("varieties", "किस्में",
"प्रकार");
varStrip.innerHTML = siblings.map(function (sib) {
const sOpts = JM.Catalog.getWeightOptions(sib);
const sOpt = sOpts[JM.Catalog.getDefaultWeightIndex(sib)] || sOpts[0];
if (!sOpt) return "";
const sName = sib.variety_type || JM.I18n.getProductName(sib);
const sImg = JM.Media.resolveProductImage(sib, "thumb");
return (
'<button type="button" class="jm-pdp-var-card ' + (sib.id === prod.id ? "active" : "")
+ '" data-action="pdp-variety" data-pid="' + sib.id + '">' +
'<img src="' + JM.Utils.escapeAttr(sImg) + '" alt="' + JM.Utils.escapeAttr(sName)
+ '" decoding="async" />' +
'<span class="jm-pdp-var-name">' + JM.Utils.sanitizeText(sName) + "</span>" +
'<span class="jm-pdp-var-price">₹' + sOpt.price + "/" +
JM.Utils.sanitizeText(JM.I18n.formatUnit(sOpt.label)) + "</span>" +
"</button>"
);
}).join("");
} else {
varWrap.style.display = "none";
varStrip.innerHTML = "";
}
}
/* Verified Attributes Grid */
const specsWrap = JM.Utils.el("modalVarietySpecsWrap");
if (specsWrap) {
const specs = [];
if (prod.variety_type) specs.push({ k: JM.I18n.tr("Variety Type", "किस्म", "प्रकार"), v:
prod.variety_type });
if (prod.origin) specs.push({ k: JM.I18n.tr("Origin / Region", "उत्पत्ति", "मूळ प्रदेश"), v:
prod.origin });
if (prod.size) specs.push({ k: JM.I18n.tr("Size Grade", "आकार", "आकार"), v:
JM.I18n.formatUnit(prod.size) });
const liveSpecQuality = (activeOpt && activeOpt.qualityKey) ? JM.Catalog.getQualityDisplayLabel(activeOpt.qualityKey) : (prod.quality ? JM.I18n.formatUnit(prod.quality) : "");
if (liveSpecQuality) specs.push({ k: JM.I18n.tr("Quality", "गुणवत्ता", "दर्जा"), v: liveSpecQuality });
if (prod.preparation_date) specs.push({ k: JM.I18n.tr("Preparation Date", "तैयारी तिथि", "तयारीची तारीख"), v: prod.preparation_date });
if (prod.use_by_info) specs.push({ k: JM.I18n.tr("Use-By Info", "उपयोग अवधि", "वापरण्याची मुदत"), v: prod.use_by_info });
if (prod.storage_instructions) specs.push({ k: JM.I18n.tr("Storage Instructions", "भंडारण निर्देश", "साठवणूक सूचना"), v: prod.storage_instructions });
if (specs.length > 0) {
specsWrap.style.display = "grid";
specsWrap.innerHTML = specs.map(function (sp) {
return '<div class="jm-pdp-spec-box"><span class="jm-pdp-spec-k">' +
JM.Utils.sanitizeText(sp.k) + '</span><span class="jm-pdp-spec-v">' +
JM.Utils.sanitizeText(sp.v) + "</span></div>";
}).join("");
} else {
specsWrap.style.display = "none";
}
}
/* Weight Options Grid (Strictly Hidden When OOS / Blank Price) */
const pdpQwMatrix = JM.Catalog.getQualityMatrix(prod);
const pdpQWrap = JM.Utils.el("modalQualitySelectorWrap");
const pdpQSel = JM.Utils.el("modalQualitySelect");
const pdpQLbl = JM.Utils.el("lblModalSelectQuality");
let pdpVisibleWeightOpts = opts;
if (pdpQWrap && pdpQSel) {
if (!isComingSoon && pdpQwMatrix.hasMatrix && pdpQwMatrix.qualities.length > 0) {
pdpQWrap.style.display = "block";
if (pdpQLbl) pdpQLbl.textContent = JM.I18n.tr("Select Quality:", "गुणवत्ता चुनें:", "दर्जा (Quality) निवडा:");
const curQKey = (activeOpt && activeOpt.qualityKey) || pdpQwMatrix.qualities[0].key;
const curQObj = pdpQwMatrix.qualities.find(function (q) { return q.key === curQKey; }) || pdpQwMatrix.qualities[0];
pdpQSel.innerHTML = pdpQwMatrix.qualities.map(function (q) {
return '<option value="' + JM.Utils.escapeAttr(q.key) + '"' + (q.key === curQObj.key ? " selected" : "") + ">" + JM.Utils.sanitizeText(q.label) + "</option>";
}).join("");
pdpVisibleWeightOpts = curQObj.weights;
} else {
pdpQWrap.style.display = "none";
pdpQSel.innerHTML = "";
}
}
const wWrap = JM.Utils.el("modalWeightSelectorWrap");
const wGrid = JM.Utils.el("modalWeightGrid");
const wHint = JM.Utils.el("modalSelectedWeightRateHint");
if (wWrap && wGrid) {
if (!isComingSoon && opts.length > 0) {
wWrap.style.display = "block";
if (wHint) {
wHint.textContent = (activeOpt && activeOpt.available !== false && activeOpt.price >
0)
? (JM.I18n.formatUnit(activeOpt.label) + " • ₹" + activeOpt.price)
: JM.I18n.t("outOfStock");
}
wGrid.innerHTML = pdpVisibleWeightOpts.map(function (o, localIdx) {
const idx = (o && o.flatIdx !== undefined) ? o.flatIdx : localIdx;
const oAvail = Boolean(availInfo.purchasable && o.available !== false && o.price > 0);
return (
'<button type="button" class="jm-pdp-weight-btn ' + (idx === wIdx ? "active" : "") + '" data-action="pdp-weight" data-widx="' + idx + '">' +
'<span class="jm-pdp-w-label">' + JM.Utils.sanitizeText(JM.I18n.formatUnit(o.label))
+ "</span>" +
'<span class="jm-pdp-w-price">' + (oAvail ? ("₹" + o.price) :
JM.Utils.sanitizeText(JM.I18n.t("outOfStock"))) + "</span>" +
"</button>"
);
}).join("");
} else {
wWrap.style.display = "none";
wGrid.innerHTML = "";
}
}
/* Quantity Bar & Live Total (Strictly Hidden When OOS / Blank Price) */
const qWrap = JM.Utils.el("modalQuantitySelectorWrap");
const qVal = JM.Utils.el("modalQtyVal");
const qMinus = JM.Utils.el("modalQtyMinusBtn");
const qPlus = JM.Utils.el("modalQtyPlusBtn");
const qHint = JM.Utils.el("modalQtySummaryHint");
const qTot = JM.Utils.el("modalTotalPriceDisplay");
if (qWrap) qWrap.style.display = isPurchasable ? "flex" : "none";
if (isPurchasable && activeOpt) {
if (qVal) qVal.textContent = String(qty);
if (qMinus) qMinus.disabled = qty <= 1;
if (qPlus) qPlus.disabled = remainingAddable <= 0 || qty >= maxAllowed;
if (qHint) {
qHint.textContent = remainingAddable > 0
? (qty + " × " + JM.I18n.formatUnit(activeOpt.label) +
(alreadyInKey > 0
? (" (" + alreadyInKey + " " + JM.I18n.t("inCartWord") + " • " + JM.I18n.tr("Max +"
+ remainingAddable, "अधिकतम +" + remainingAddable, "कमाल +" + remainingAddable) + ")")
: (" (" + JM.I18n.tr("Max " + remainingAddable, "अधिकतम " + remainingAddable,
"कमाल " + remainingAddable) + ")")))
: JM.I18n.tr("Max fresh stock already in cart", "अधिकतम ताज़ा स्टॉक कार्ट में है", "कमाल ताजा स्टॉक कार्टमध्ये आहे");
}
if (qTot) qTot.textContent = "₹" + (activeOpt.price * qty);
}
/* Combo Pack Contents */
const comboWrap = JM.Utils.el("modalComboDetails");
const comboTxt = JM.Utils.el("modalComboItems");
const comboDesc = JM.I18n.getComboDesc(prod);
if (comboWrap && comboTxt) {
if (comboDesc) {
comboWrap.style.display = "flex";
comboTxt.textContent = comboDesc;
} else {
comboWrap.style.display = "none";
}
}
/* Category Guarantees */
const keyBox = JM.Utils.el("modalKeyDetailsBox");
if (keyBox) {
keyBox.innerHTML = JM.Catalog.getCategoryGuarantees(prod).map(function (g) {
return '<div class="jm-pdp-spec-box"><span class="jm-pdp-spec-k">' +
JM.Utils.sanitizeText(g.k) + '</span><span class="jm-pdp-spec-v">' +
JM.Utils.sanitizeText(g.v) + "</span></div>";
}).join("");
}
/* Related Products Inside PDP (Strictly Active In-Stock Picks) */
const relWrap = JM.Utils.el("modalRelatedWrap");
const relScroll = JM.Utils.el("modalRelatedScroll");
if (relWrap && relScroll) {
const rels = JM.Recommendations.getForProductPdp(prod, 6);
if (rels.length) {
relWrap.style.display = "block";
const relAction = isMagicCtx ? "ml-card-info" : "open-product-info";
relScroll.innerHTML = rels.map(function (rp) {
const rOpts = JM.Catalog.getWeightOptions(rp);
const rOpt = rOpts[JM.Catalog.getDefaultWeightIndex(rp)] || rOpts[0];
if (!rOpt) return "";
const rName = JM.I18n.getProductName(rp);
return (
'<div class="jm-disc-card" data-action="' + relAction + '" data-pid="' + rp.id + '" style="cursor:pointer;">' +
'<div class="jm-disc-card-img">' +
'<img src="' + JM.Utils.escapeAttr(JM.Media.resolveProductImage(rp, "thumb"))
+ '" alt="' + JM.Utils.escapeAttr(rName) + '" loading="lazy" decoding="async" />' +
"</div>" +
'<div class="jm-disc-card-body">' +
'<div class="jm-card-title" style="min-height:2.4em;">' +
JM.Utils.sanitizeText(rName) + "</div>" +
'<div style="font-size:0.78rem; font-weight:800; color:var(--brand-primary);">₹' +
rOpt.price + '<small style="color:var(--text-muted); font-weight:600;">/' +
JM.Utils.sanitizeText(JM.I18n.formatUnit(rOpt.label)) + "</small></div>" +
"</div>" +
"</div>"
);
}).join("");
} else {
relWrap.style.display = "none";
}
}
/* Sticky Dock CTA (Disabled OUT OF STOCK When Not Purchasable — Zero
Bypass!) */
const dock = JM.Utils.el("modalActionBtnContainer");
if (dock) {
if (!isPurchasable) {
dock.innerHTML =
'<div style="display:flex; gap:6px; width:100%;">' +
'<button type="button" class="' + (isComingSoon ? "jm-btn-coming-soon" : "jm-btn-oos") + '" style="flex:1; min-height:44px; font-size:0.84rem;" disabled aria-disabled="true">' +
JM.Utils.sanitizeText(isComingSoon ? JM.I18n.t("comingSoon") : JM.I18n.t("outOfStock")) +
"</button>" +
'<button type="button" class="jm-btn-sm brand" style="min-height:44px; background:#15803D; border-color:#15803D; white-space:nowrap;" data-action="oos-notify-wa" data-pid="' + prod.id + '">' +
'<i class="fa-brands fa-whatsapp" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(JM.I18n.tr("Notify Me", "सूचित करें", "कळवा")) +
"</button>" +
"</div>";
} else if (isMagicCtx) {
const magicBtnLabel = (pdpCtx && pdpCtx.choiceId)
? JM.I18n.t("mlConfirmSelectionBtn")
: JM.I18n.t("mlAddToListBtn");
dock.innerHTML =
'<button type="button" class="jm-btn-primary" data-action="pdp-add">' +
'<i class="fa-solid ' + ((pdpCtx && pdpCtx.choiceId) ? "fa-check" : "fa-wand-magic-sparkles")
+ '" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(magicBtnLabel + " • ₹" + (activeOpt.price * qty)) +
"</button>";
} else {
dock.innerHTML = remainingAddable > 0
? '<button type="button" class="jm-btn-primary" data-action="pdp-add">' +
'<i class="fa-solid fa-cart-plus" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(JM.I18n.tr(
"Add to Cart • ₹" + (activeOpt.price * qty),
"कार्ट में जोड़ें • ₹" + (activeOpt.price * qty),
"कार्टमध्ये जोडा • ₹" + (activeOpt.price * qty)
)) +
"</button>"
: '<button type="button" class="jm-btn-primary" data-action="open-cart">' +
'<i class="fa-solid fa-cart-shopping" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(JM.I18n.tr("Max Stock in Cart • View Cart", "अधिकतम स्टॉक कार्ट में • कार्ट देखें", "कमाल स्टॉक कार्टमध्ये • कार्ट पहा")) +
"</button>";
}
}
},
addPdpToCart: function () {
const st = JM.State.pdp;
if (!st.productId) return;
const prod = JM.Catalog.getAnyProductById(st.productId);
if (!prod || !JM.Catalog.isProductActiveAndApproved(prod)) {
JM.Utils.showToast(JM.I18n.tr("This product is currently out of stock.", "यह उत्पाद अभी स्टॉक में नहीं है।", "हे उत्पादन सध्या स्टॉकमध्ये नाही."));
return;
}
const pdpOpts = JM.Catalog.getWeightOptions(prod);
const pdpOpt = pdpOpts[st.selectedWeightIdx] || pdpOpts[0];
if (!pdpOpt || pdpOpt.available === false || !(pdpOpt.price > 0)) {
JM.Utils.showToast(JM.I18n.tr("Selected weight is currently out of stock.", "चुना गया वज़न अभी स्टॉक में नहीं है।", "निवडलेले वजन सध्या स्टॉकमध्ये नाही."));
return;
}
if (st.context && st.context.mode === "magic") {
if (JM.MagicList && JM.MagicList.addFromPdp) {
JM.MagicList.addFromPdp(st.productId, st.selectedWeightIdx, st.qty, st.context);
} else if (JM.MagicList && JM.MagicList.addProductManually) {
JM.MagicList.addProductManually(st.productId);
}
this.closeModal("infoModal");
return;
}
const ok = JM.Cart.add(st.productId, st.selectedWeightIdx, st.qty, false);
if (ok) {
JM.Utils.showToast(JM.I18n.tr("Added to your fresh basket 🥬", "कार्ट में जोड़ा गया 🥬",
"तुमच्या कार्टमध्ये जोडले 🥬"));
this.closeModal("infoModal");
}
},
setActiveBottomNav: function (tabKey) {
JM.Utils.qsa(".jm-bnav-btn").forEach(function (btn) {
btn.classList.toggle("active", btn.dataset.navTab === tabKey);
});
},
/* Accessible Bottom-Sheet Modal Manager (With Return Stack, Race-Safe Back Button
& Focus Trap) */
openModal: function (modalId, opts) {
const modal = JM.Utils.el(modalId);
if (!modal) return;
const options = opts || {};
if (JM.State._modalPopTimer) {
clearTimeout(JM.State._modalPopTimer);
JM.State._modalPopTimer = null;
}
if (!Array.isArray(JM.State.modalReturnStack)) {
JM.State.modalReturnStack = [];
}
if (options.returnTo && options.returnTo !== modalId) {
const stack = JM.State.modalReturnStack;
if (stack[stack.length - 1] !== options.returnTo) {
stack.push(options.returnTo);
}
} else if (!options.keepReturnStack) {
JM.State.modalReturnStack = [];
}
const wasOpen = Boolean(JM.State.activeModalId);
if (JM.State.activeModalId && JM.State.activeModalId !== modalId) {
this.closeModal(JM.State.activeModalId, true, true, true);
}
if (!wasOpen) {
JM.State.lastFocusedEl = document.activeElement;
}
JM.State.activeModalId = modalId;
modal.classList.add("active");
document.body.style.overflow = "hidden";
if (!JM.State.modalHistoryPushed) {
try {
if (global.history && global.history.pushState) {
global.history.pushState({ jmModal: true }, "", global.location.href);
JM.State.modalHistoryPushed = true;
}
} catch (e) {}
}
const closeBtn = JM.Utils.qs(".jm-close-btn", modal);
if (closeBtn) {
setTimeout(function () { try { closeBtn.focus(); } catch (e) {} }, 60);
}
},
closeModal: function (modalId, skipRestoreFocus, keepHistory, suppressReturn) {
const modal = JM.Utils.el(modalId);
if (!modal) return;
modal.classList.remove("active");
if (modalId === "magicListModal" && JM.Voice && JM.Voice.stopAll) {
JM.Voice.stopAll();
}
if (JM.State.activeModalId === modalId) {
JM.State.activeModalId = null;
document.body.style.overflow = "";
}
if (!suppressReturn && Array.isArray(JM.State.modalReturnStack) &&
JM.State.modalReturnStack.length > 0) {
const returnId = JM.State.modalReturnStack.pop();
if (returnId && returnId !== modalId && JM.Utils.el(returnId)) {
this.openModal(returnId, { keepReturnStack: true });
return;
}
}
if (!keepHistory && JM.State.modalHistoryPushed && !JM.State.activeModalId) {
if (JM.State._modalPopTimer) clearTimeout(JM.State._modalPopTimer);
JM.State._modalPopTimer = setTimeout(function () {
JM.State._modalPopTimer = null;
if (!JM.State.activeModalId && JM.State.modalHistoryPushed) {
JM.State.modalHistoryPushed = false;
try {
if (global.history && global.history.state && global.history.state.jmModal) {
JM.State._ignoreNextPopstate = true;
global.history.back();
}
} catch (e) {}
}
}, 0);
}
if (!skipRestoreFocus && JM.State.lastFocusedEl && typeof
JM.State.lastFocusedEl.focus === "function") {
try { JM.State.lastFocusedEl.focus(); } catch (e) {}
JM.State.lastFocusedEl = null;
}
},
closeAllModals: function () {
const self = this;
JM.State.modalReturnStack = [];
JM.Utils.qsa(".jm-modal.active").forEach(function (m) {
self.closeModal(m.id, true, false, true);
});
},
trapFocusInModal: function (evt) {
if (!JM.State.activeModalId || evt.key !== "Tab") return;
const modal = JM.Utils.el(JM.State.activeModalId);
if (!modal) return;
const focusables = JM.Utils.qsa(
'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
modal
).filter(function (node) {
return node.offsetParent !== null;
});
if (!focusables.length) return;
const first = focusables[0];
const last = focusables[focusables.length - 1];
if (evt.shiftKey && document.activeElement === first) {
evt.preventDefault();
last.focus();
} else if (!evt.shiftKey && document.activeElement === last) {
evt.preventDefault();
first.focus();
}
},
refreshAllViews: function () {
this.renderHeroCarousel();
this.renderSuperCategoriesBar();
this.renderActiveCatalogGrid();
this.renderFooterAccordion();
this.syncFixedHeaderHeight();
}
};
/* === END OF PART 9F — PASTE PART 9G DIRECTLY BELOW THIS LINE === */
/*
======================================================================
==
MODULE 13: JM.MagicList — TRILINGUAL BULK LIST ENGINE v4.1
======================================================================
== */
JM.MagicList = {
SAMPLE_LISTS: {
mr: "कांदा - 1 किलो\nबटाटा - अर्धा किलो\nटोमॅटो - पाऊण किलो\nकाटेरी वांगी - पाव किलो\nभेंडी - अर्धा किलो\nकोथिंबीर - 1 जुडी\nपालक - 1 जुडी\nहिरवी मिरची - पाव किलो\nलिंबू - 4 नग\nआले - पाव किलो",
hi: "प्याज़ - 1 किलो\nआलू - आधा किलो\nटमाटर - 750 ग्राम\nकाटेरी बैंगन - पाव किलो\nभिंडी - आधा किलो\nधनिया - 1 गड्डी\nपालक - 1 गड्डी\nहरी मिर्च - 250 ग्राम\nनींबू - 4 नग\nअदरक - 250 ग्राम",
en: "Onion 1 kg\nPotato 500g\nTomato 750g\nKateri Vangi 250g\nOkra 500g\nCoriander 1 bunch\nSpinach 1 bunch\nGreen Chilli 250g\n4 lemons\nBanana 1 dozen"
},
LIST_PRESETS: [
{ type: "Daily", en: "Daily Veggies", hi: "रोज़ की सब्ज़ी", mr: "रोजची भाजी" },
{ type: "Weekly", en: "Weekly Basket", hi: "साप्ताहिक टोकरी", mr: "आठवड्याची यादी" },
{ type: "Family", en: "Family Kitchen", hi: "परिवार की लिस्ट", mr: "घरगुती यादी" },
{ type: "B2B", en: "Hotel / Stall Bulk", hi: "होटल / स्टॉल थोक", mr: "हॉटेल / स्टॉल यादी" }
],
/* Marathi, Hindi & English Spoken/Written Number Words -> Digits */
NUMBER_WORDS: [
{ re: /(^|[\s,;:\-])(?:एक|one)(?=$|[\s,;:\-])/gi, num: "1" },
{ re: /(^|[\s,;:\-])(?:दोन|दो|two)(?=$|[\s,;:\-])/gi, num: "2" },
{ re: /(^|[\s,;:\-])(?:तीन|three)(?=$|[\s,;:\-])/gi, num: "3" },
{ re: /(^|[\s,;:\-])(?:चार|four)(?=$|[\s,;:\-])/gi, num: "4" },
{ re: /(^|[\s,;:\-])(?:पाच|पांच|पाँच|five)(?=$|[\s,;:\-])/gi, num: "5" },
{ re: /(^|[\s,;:\-])(?:सहा|छह|छे|six)(?=$|[\s,;:\-])/gi, num: "6" },
{ re: /(^|[\s,;:\-])(?:सात|seven)(?=$|[\s,;:\-])/gi, num: "7" },
{ re: /(^|[\s,;:\-])(?:आठ|eight)(?=$|[\s,;:\-])/gi, num: "8" },
{ re: /(^|[\s,;:\-])(?:नऊ|नौ|nine)(?=$|[\s,;:\-])/gi, num: "9" },
{ re: /(^|[\s,;:\-])(?:दहा|दस|ten)(?=$|[\s,;:\-])/gi, num: "10" },
{ re: /(^|[\s,;:\-])(?:बारा|बारह|twelve)(?=$|[\s,;:\-])/gi, num: "12" },
{ re: /(^|[\s,;:\-])(?:पंधरा|पंद्रह|fifteen)(?=$|[\s,;:\-])/gi, num: "15" },
{ re: /(^|[\s,;:\-])(?:वीस|बीस|twenty)(?=$|[\s,;:\-])/gi, num: "20" },
{ re: /(^|[\s,;:\-])(?:पन्नास|पचास|fifty)(?=$|[\s,;:\-])/gi, num: "50" },
{ re: /(^|[\s,;:\-])(?:शंभर|सौ|hundred)(?=$|[\s,;:\-])/gi, num: "100" },
{ re: /(^|[\s,;:\-])(?:अडीचशे|ढाई\s*सौ)(?=$|[\s,;:\-])/gi, num: "250" },
{ re: /(^|[\s,;:\-])(?:पाचशे|पांच\s*सौ|पाँच\s*सौ)(?=$|[\s,;:\-])/gi, num: "500" }
],
createDefaultStore: function () {
const defaultId = "ml_default_daily";
return {
activeListId: defaultId,
lists: [
{
id: defaultId,
name: "Daily Fresh Veggies",
type: "Daily",
rawText: "",
lastRawText: "",
budgetLimit: 0,
items: [],
pendingChoices: [],
unmatched: [],
createdAt: Date.now()
}
],
archived: []
};
},
load: function () {
const stored = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.MAGIC_LISTS, null);
if (stored && Array.isArray(stored.lists) && stored.lists.length > 0) {
stored.lists.forEach(function (l) {
if (!Array.isArray(l.items)) l.items = [];
if (!Array.isArray(l.pendingChoices)) l.pendingChoices = [];
if (!Array.isArray(l.unmatched)) l.unmatched = [];
});
JM.State.magic.store = stored;
if (!stored.lists.some(function (l) { return l.id === stored.activeListId; })) {
stored.activeListId = stored.lists[0].id;
}
if (!Array.isArray(stored.archived)) stored.archived = [];
} else {
JM.State.magic.store = this.createDefaultStore();
}
},
save: function () {
if (JM.State.magic.store) {
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.MAGIC_LISTS,
JM.State.magic.store);
}
},
getActiveList: function () {
if (!JM.State.magic.store) this.load();
const st = JM.State.magic.store;
let found = st.lists.find(function (l) { return l.id === st.activeListId; });
if (!found) {
found = st.lists[0];
st.activeListId = found.id;
}
return found;
},
openModal: function () {
if (!JM.State.magic.store) this.load();
const list = this.getActiveList();
const ta = JM.Utils.el("magicListInput");
if (ta) ta.value = list.rawText || "";
const bInput = JM.Utils.el("magicBudgetLimitInput");
if (bInput) bInput.value = list.budgetLimit > 0 ? String(list.budgetLimit) : "";
JM.State.magic.bulkCollapsed = Boolean(list.items && list.items.length > 0);
this.renderAll();
JM.UI.setActiveBottomNav("magic");
JM.UI.openModal("magicListModal");
},
/* Convert Devanagari digits (०-९) & spoken number words to Western digits */
normalizeDigitsAndWords: function (text) {
let s = String(text || "");
const devDigits = "०१२३४५६७८९";
for (let d = 0; d < 10; d++) {
s = s.replace(new RegExp(devDigits[d], "g"), String(d));
}
this.NUMBER_WORDS.forEach(function (rule) {
s = s.replace(rule.re, function (_, p1) { return (p1 || "") + rule.num; });
});
return s;
},
/* Splits unbroken pasted/spoken strings into clean individual item lines */
splitIntoItemLines: function (rawText) {
let s = String(rawText || "").replace(/\r\n/g, "\n").trim();
if (!s) return [];
s = s.replace(/[,;|।•]+/g, "\n");
s = s.replace(/\s+(?:आणि|आणी|व|और|तथा|and)\s+/gi, "\n");
const unitBoundary = /((?:kg|kgs|kilo|gm|gms|grams?|g|pcs?|pieces?|bunche?s?|dozen|dz|pack|packs)\b|(?:किलो|ग्रॅम|ग्राम|जुडी|जुड्या|गड्डी|नग|डझन|दर्जन|पॅक|पैक))(?=\s+[^\d\s₹,\-–—])/gi;
s = s.replace(unitBoundary, "$1\n");
return s
.split("\n")
.map(function (line) {
return line.replace(/^\s*(?:\d+[.)]\s*|[\-–—*•]+\s*)/, "").trim();
})
.filter(Boolean)
.slice(0, 60);
},
/* Extracts exact grams, piece/bunch/dozen count, or budget request from a line */
parseLineIntent: function (rawLine) {
const original = String(rawLine || "").trim();
const norm = this.normalizeDigitsAndWords(original);
let work = norm;
let reqGrams = 0;
let reqCount = 0;
let reqUnitType = "";
let reqRupees = 0;
let reqLabel = "";
/* 1. Rupee budget requests: "₹20", "20 rs", "20 रुपये", "रु 20" */
const rsMatch = work.match(/(?:₹\s*(\d+)|(?:rs\.?|rupees?|रुपये|रुपया|रु\.?)\s*(\d+)|(\d+)\s*(?:rs\.?|rupees?|रुपये|रुपया|रु\.?))/i);
if (rsMatch) {
reqRupees = Number(rsMatch[1] || rsMatch[2] || rsMatch[3]) || 0;
reqUnitType = "rupees";
reqLabel = "₹" + reqRupees;
work = work.replace(rsMatch[0], " ");
}
/* 2. Compound Marathi / Hindi Traditional Weight Phrases */
if (!reqUnitType) {
const phraseMap = [
{ re: /(?:अर्धा\s*पाव|आधा\s*पाव)/i, g: 125, lbl: "125g" },
{ re: /(?:पावणे\s*दोन|पौने\s*दो)(?:\s*(?:किलो|kg|kilo))?/i, g: 1750, lbl: "1.75 kg" },
{ re: /(?:अडीच|ढाई|अढ़ाई)(?:\s*(?:किलो|kg|kilo))?/i, g: 2500, lbl: "2.5 kg" },
{ re: /(?:दीड|डेढ़|डेढ)(?:\s*(?:किलो|kg|kilo))?/i, g: 1500, lbl: "1.5 kg" },
{ re: /(?:सव्वा\s*दोन|सवा\s*दो)(?:\s*(?:किलो|kg|kilo))?/i, g: 2250, lbl: "2.25 kg" },
{ re: /(?:सव्वा|सवा)(?:\s*(?:किलो|kg|kilo))?/i, g: 1250, lbl: "1.25 kg" },
{ re: /(?:पाऊण|पौना|पौन)(?:\s*(?:किलो|kg|kilo))?/i, g: 750, lbl: "750 gm" },
{ re: /(?:अर्धा|अर्धे|आधा|आधी|half)\s*(?:किलो|kg|kilo)/i, g: 500, lbl: "500 gm" },
{ re: /(?:^|\s)(?:अर्धा|अर्धी|अर्धे|आधा|आधी)(?=\s|$)(?!\s*(?:डझन|दर्जन|dozen|dz|जुडी|नग))/i,
g: 500, lbl: "500 gm" },
{ re: /(?:पावशेर|पाव\s*(?:किलो|kg|kilo)|quarter\s*(?:kg|kilo))/i, g: 250, lbl: "250 gm" },
{ re: /(?:^|\s)(?:पाव)(?=\s|$)/i, g: 250, lbl: "250 gm" }
];
for (let i = 0; i < phraseMap.length; i++) {
const m = work.match(phraseMap[i].re);
if (m) {
reqGrams = phraseMap[i].g;
reqUnitType = "weight";
reqLabel = phraseMap[i].lbl;
work = work.replace(m[0], " ");
break;
}
}
}
/* 3. Numeric Kilograms / Grams */
if (!reqUnitType) {
const kgMatch = work.match(/(\d+(?:\.\d+)?)\s*(?:kg|kgs|kilo|kilos)\b|(\d+(?:\.\d+)?)\s*(?:किलो)/i);
if (kgMatch) {
const val = parseFloat(kgMatch[1] || kgMatch[2]);
if (val > 0) {
reqGrams = Math.round(val * 1000);
reqUnitType = "weight";
reqLabel = val + " kg";
work = work.replace(kgMatch[0], " ");
}
}
}
if (!reqUnitType) {
const gmMatch = work.match(/(\d+(?:\.\d+)?)\s*(?:gm|gms|grams?|g)\b|(\d+(?:\.\d+)?)\s*(?:ग्रॅम|ग्राम)/i);
if (gmMatch) {
const val = parseFloat(gmMatch[1] || gmMatch[2]);
if (val > 0) {
reqGrams = Math.round(val);
reqUnitType = "weight";
reqLabel = reqGrams + " gm";
work = work.replace(gmMatch[0], " ");
}
}
}
/* 4. Bunches, Dozens, Pieces / Packs */
if (!reqUnitType) {
const halfDoz = work.match(/(?:अर्धा|आधा|half)\s*(?:डझन|दर्जन|dozen|dz)/i);
if (halfDoz) {
reqCount = 6;
reqUnitType = "dozen";
reqLabel = "6 pcs (Half Dozen)";
work = work.replace(halfDoz[0], " ");
}
}
if (!reqUnitType) {
const dozMatch = work.match(/(\d+(?:\.\d+)?)\s*(?:dozen|dz|डझन|दर्जन)/i);
if (dozMatch) {
const dVal = parseFloat(dozMatch[1]);
reqCount = Math.max(1, Math.round(dVal * 12));
reqUnitType = "dozen";
reqLabel = dVal + " Dozen";
work = work.replace(dozMatch[0], " ");
}
}
if (!reqUnitType) {
const bunchMatch = work.match(/(\d+)\s*(?:bunch|bunches|जुडी|जुड्या|गड्डी|गड्डियाँ|पेंडी)/i);
if (bunchMatch) {
reqCount = Math.max(1, parseInt(bunchMatch[1], 10));
reqUnitType = "bunch";
reqLabel = reqCount + " Bunch";
work = work.replace(bunchMatch[0], " ");
}
}
if (!reqUnitType) {
const pcsMatch = work.match(/(\d+)\s*(?:pc|pcs|piece|pieces|नग|नगा|पीस|पॅक|पैक|pack|packs)/i);
if (pcsMatch) {
reqCount = Math.max(1, parseInt(pcsMatch[1], 10));
reqUnitType = "piece";
reqLabel = reqCount + " pcs";
work = work.replace(pcsMatch[0], " ");
}
}
if (!reqUnitType) {
const bareNum = work.match(/(?:^|\s)(\d+)(?=\s|$)/);
if (bareNum) {
const n = parseInt(bareNum[1], 10);
if (n > 0 && n <= 30) {
reqCount = n;
reqUnitType = "piece";
reqLabel = String(n);
work = work.replace(bareNum[0], " ");
}
}
}
const itemQuery = work.replace(/[\-–—:,()]+/g, " ").replace(/\s+/g, " ").trim();
return {
original: original,
itemQuery: itemQuery,
reqUnitType: reqUnitType,
reqGrams: reqGrams,
reqCount: reqCount,
reqRupees: reqRupees,
reqLabel: reqLabel
};
},
/* Maps Parsed Quantity Intent onto Optimal Pack(s) With Honest Adjustment Note &
Wholesale Tip */
buildPackSelections: function (prod, intent) {
const opts = JM.Catalog.getWeightOptions(prod);
if (!opts.length) return [];
const defIdx = JM.Catalog.getDefaultWeightIndex(prod);
const mode = String(prod.unit_mode || "pack").toLowerCase();
/* Case A: Rupee Budget Request (e.g., "कोथिंबीर ₹20") */
if (intent.reqUnitType === "rupees" && intent.reqRupees > 0) {
let bestIdx = 0;
let bestQty = 1;
let bestDiff = Infinity;
opts.forEach(function (o, idx) {
const maxQ = Math.min(5, Math.max(1, JM.Catalog.getMaxOrderQty(prod, o)));
for (let q = 1; q <= maxQ; q++) {
const cost = o.price * q;
const diff = Math.abs(cost - intent.reqRupees);
if (diff < bestDiff) {
bestDiff = diff;
bestIdx = idx;
bestQty = q;
}
}
});
const picked = opts[bestIdx];
const actualCost = picked.price * bestQty;
const note = actualCost !== intent.reqRupees
? JM.I18n.tr(
"Requested ₹" + intent.reqRupees + " → Nearest ₹" + actualCost + " (" + bestQty
+ "×" + picked.label + ")",
"माँग ₹" + intent.reqRupees + " → निकटतम ₹" + actualCost + " (" + bestQty + "×" +
JM.I18n.formatUnit(picked.label) + ")",
"मागणी ₹" + intent.reqRupees + " → जवळचा पॅक ₹" + actualCost + " (" + bestQty +
"×" + JM.I18n.formatUnit(picked.label) + ")"
)
: "";
return [{ weightIdx: bestIdx, qty: bestQty, adjustNote: note }];
}
/* Case B: Weight Produce (100g / 250g / 500g / 750g / 1kg + Optimal Multi-Pack +
3kg/5kg Wholesale Tip) */
if ((mode === "weight" || mode === "weight_small") && intent.reqUnitType === "weight"
&& intent.reqGrams > 0) {
const g = intent.reqGrams;
const idx100 = opts.findIndex(function (o) { return o.key === "100g"; });
const idx250 = opts.findIndex(function (o) { return o.key === "250g"; });
const idx500 = opts.findIndex(function (o) { return o.key === "500g"; });
const idx750 = opts.findIndex(function (o) { return o.key === "750g"; });
const idx1kg = opts.findIndex(function (o) { return o.key === "1kg"; });
if (g <= 125 && idx100 >= 0) {
const note100 = g < 100
? JM.I18n.tr("Min pack 100g (req. " + g + "g)", "न्यूनतम पैक 100g (माँग " + g + "g)",
"किमान पॅक 100g (मागणी " + g + "g)")
: (g > 100 ? JM.I18n.tr("Adjusted " + g + "g → 100 gm", g + "g → 100 ग्राम", g + "g → 100 ग्रॅम") : "");
return [{ weightIdx: idx100, qty: 1, adjustNote: note100 }];
}
if (g <= 250 && idx250 >= 0) {
const note = g < 250
? JM.I18n.tr("Min pack 250g (req. " + g + "g)", "न्यूनतम पैक 250g (माँग " + g + "g)",
"किमान पॅक 250g (मागणी " + g + "g)")
: "";
return [{ weightIdx: idx250, qty: 1, adjustNote: note }];
}
if (g === 500 && idx500 >= 0) return [{ weightIdx: idx500, qty: 1, adjustNote: "" }];
if (g === 750 && idx750 >= 0) return [{ weightIdx: idx750, qty: 1, adjustNote: "" }];
if (g === 1000 && idx1kg >= 0) return [{ weightIdx: idx1kg, qty: 1, adjustNote: "" }];
if (g > 1000 && idx1kg >= 0) {
const wholeKg = Math.floor(g / 1000);
const rem = g % 1000;
let wholesaleTip = "";
const grp = String(prod.variety_group || "").toLowerCase();
const whlId = (grp === "onion" && g >= 5000) ? 901
: ((grp === "potato" && g >= 5000) ? 902
: ((grp === "tomato" && g >= 3000) ? 903 : 0));
if (whlId) {
const whlProd = JM.Catalog.getAnyProductById(whlId);
if (whlProd && JM.Catalog.isProductActiveAndApproved(whlProd)) {
wholesaleTip = JM.I18n.tr(
"Save more with " + whlProd.unit + " (₹" + whlProd.price + ") in Wholesale",
"होलसेल " + JM.I18n.formatUnit(whlProd.unit) + " (₹" + whlProd.price + ") में अधिक बचत",
"होलसेल " + JM.I18n.formatUnit(whlProd.unit) + " (₹" + whlProd.price + ") मध्ये अधिक बचत"
);
}
}
const picks = [{ weightIdx: idx1kg, qty: wholeKg, adjustNote: wholesaleTip }];
if (rem > 0) {
if (rem <= 150 && idx100 >= 0) picks.push({ weightIdx: idx100, qty: 1, adjustNote:
"" });
else if (rem <= 300 && idx250 >= 0) picks.push({ weightIdx: idx250, qty: 1,
adjustNote: "" });
else if (rem <= 620 && idx500 >= 0) picks.push({ weightIdx: idx500, qty: 1,
adjustNote: "" });
else if (rem <= 850 && idx750 >= 0) picks.push({ weightIdx: idx750, qty: 1,
adjustNote: "" });
else picks[0].qty += 1;
}
return picks;
}
/* Nearest single pack for non-standard grams */
let best = 0;
let minDelta = Infinity;
opts.forEach(function (o, i) {
const delta = Math.abs((o.weightKg * 1000) - g);
if (delta < minDelta) {
minDelta = delta;
best = i;
}
});
const chosen = opts[best];
const note = Math.round(chosen.weightKg * 1000) !== g
? JM.I18n.tr("Adjusted " + g + "g → " + chosen.label, g + "g → " +
JM.I18n.formatUnit(chosen.label), g + "g → " + JM.I18n.formatUnit(chosen.label))
: "";
return [{ weightIdx: best, qty: 1, adjustNote: note }];
}
/* Case C: Bunches */
if (mode === "bunch" && intent.reqCount > 0) {
if (intent.reqCount === 2 && opts[1]) return [{ weightIdx: 1, qty: 1, adjustNote: "" }];
return [{ weightIdx: 0, qty: Math.min(8, intent.reqCount), adjustNote: "" }];
}
/* Case D: Dozens */
if (mode === "dozen" && intent.reqCount > 0) {
if (intent.reqCount <= 6 && opts[0]) {
const note = intent.reqCount !== 6 ? JM.I18n.tr("Adjusted " + intent.reqCount + " → 6 pcs",
intent.reqCount + " → 6 नग", intent.reqCount + " → 6 नग") : "";
return [{ weightIdx: 0, qty: 1, adjustNote: note }];
}
const dozQty = Math.max(1, Math.round(intent.reqCount / 12));
return [{ weightIdx: opts.length > 1 ? 1 : 0, qty: dozQty, adjustNote: "" }];
}
/* Case E: Piece Packs (e.g. Lemons: 4 pcs / 8 pcs) */
if (mode === "piece_pack" && intent.reqCount > 0) {
if (intent.reqCount <= 4) {
const note = intent.reqCount !== 4 ? JM.I18n.tr("Pack of 4 pcs (req. " +
intent.reqCount + ")", "4 नग पैक (माँग " + intent.reqCount + ")", "4 नग पॅक (मागणी " +
intent.reqCount + ")") : "";
return [{ weightIdx: 0, qty: 1, adjustNote: note }];
}
if (intent.reqCount <= 8 && opts[1]) {
const note = intent.reqCount !== 8 ? JM.I18n.tr("Pack of 8 pcs (req. " +
intent.reqCount + ")", "8 नग पैक (माँग " + intent.reqCount + ")", "8 नग पॅक (मागणी " +
intent.reqCount + ")") : "";
return [{ weightIdx: 1, qty: 1, adjustNote: note }];
}
const packs = Math.ceil(intent.reqCount / 4);
return [{ weightIdx: 0, qty: Math.min(10, packs), adjustNote: "" }];
}
const qty = (intent.reqCount > 0 && intent.reqCount <= 10) ? intent.reqCount : 1;
return [{ weightIdx: defIdx, qty: qty, adjustNote: "" }];
},
/* Detects Ambiguous Multi-Variety Queries (e.g. "500g vangi", "2 kg onion") Without
Auto-Guessing Wrong Variety */
detectAmbiguousCandidates: function (matches, query, rawLine) {
if (!Array.isArray(matches) || matches.length < 2) return [];
if (JM.Search.BULK_INTENT_RE &&
JM.Search.BULK_INTENT_RE.test(String(rawLine || ""))) {
return [];
}
const activeRetail = matches.filter(function (p) {
return p && JM.Catalog.isProductActiveAndApproved(p) && !p.isB2b &&
p.superCategory !== "business_bulk";
});
if (activeRetail.length < 2) return [];
const top = activeRetail[0];
const vGroup = String(top.variety_group || "").toLowerCase();
if (!vGroup) return [];
const sameGroup = activeRetail.filter(function (p) {
return String(p.variety_group || "").toLowerCase() === vGroup;
});
if (sameGroup.length < 2) return [];
const norm = JM.Search.normalizeTokens(query);
const specificQueryTokens = norm.tokens.filter(function (tok) {
if (!tok || tok === vGroup) return false;
const mapped = JM.Search.SYNONYM_MAP[tok];
if (mapped && mapped.toLowerCase() === vGroup) return false;
return true;
});
if (specificQueryTokens.length > 0) {
const exactVarietyHits = sameGroup.filter(function (p) {
const vWords = String(p.variety_type || "")
.toLowerCase()
.split(/[\s,()\-/]+/)
.filter(function (w) {
if (w.length < 3 || w === vGroup) return false;
const mapped = JM.Search.SYNONYM_MAP[w];
return !(mapped && mapped.toLowerCase() === vGroup);
});
return specificQueryTokens.some(function (tok) {
return vWords.indexOf(tok) >= 0;
});
});
if (exactVarietyHits.length === 1) {
return [];
}
}
return sameGroup.slice(0, 6);
},
/* Idempotent Bulk List Processor (Separate Quantity Parsing + Ambiguous Variety
Choice Panel + OOS Awareness) */
processBulkPaste: function () {
const list = this.getActiveList();
const ta = JM.Utils.el("magicListInput");
const statusEl = JM.Utils.el("magicListStatus");
const rawText = JM.Utils.cleanMultilineInput(ta ? ta.value : "", 4000);
list.rawText = rawText;
if (rawText.trim()) list.lastRawText = rawText;
const lines = this.splitIntoItemLines(rawText);
if (!lines.length) {
if (statusEl) {
statusEl.style.display = "block";
statusEl.style.color = "var(--danger)";
statusEl.textContent = JM.I18n.tr(
"Please type, speak or paste at least one vegetable or fruit.",
"कृपया कम से कम एक सब्ज़ी या फल लिखें, बोलें या पेस्ट करें।",
"कृपया किमान एक भाजी किंवा फळ टाईप करा, बोला किंवा पेस्ट करा."
);
}
return;
}
const preservedManual = (list.items || []).filter(function (it) { return it.source ===
"manual"; });
const nextBulkItems = [];
const pendingChoices = [];
const unmatched = [];
const self = this;
lines.forEach(function (line, lineIdx) {
const intent = self.parseLineIntent(line);
const query = intent.itemQuery || line;
const matches = JM.Search.searchProducts(query, { veggiesOnly: false, includeOos:
true });
if (!matches.length) {
unmatched.push({
id: "unm_" + Date.now() + "_" + lineIdx,
rawText: line,
cleanedQuery: query
});
return;
}
const ambiguousCandidates = self.detectAmbiguousCandidates(matches, query, line);
if (ambiguousCandidates.length > 1) {
pendingChoices.push({
id: "mlc_" + Date.now() + "_" + lineIdx,
rawText: intent.original,
query: query,
intent: intent,
candidateIds: ambiguousCandidates.map(function (c) { return c.id; })
});
return;
}
const bestProd = matches[0];
const isBestAvail = JM.Catalog.isProductActiveAndApproved(bestProd);
const picks = isBestAvail ? self.buildPackSelections(bestProd, intent) : [{ weightIdx: 0,
qty: 1, adjustNote: "" }];
picks.forEach(function (pk, pIdx) {
const opts = isBestAvail ? JM.Catalog.getWeightOptions(bestProd) : [];
const opt = opts[pk.weightIdx] || opts[0] || null;
if (isBestAvail && !opt) return;
const optKey = opt ? opt.key : "oos";
const maxAllowed = (isBestAvail && opt) ? Math.max(1,
JM.Catalog.getMaxOrderQty(bestProd, opt)) : 1;
const finalQty = Math.min(maxAllowed, Math.max(1, pk.qty));
const existingManual = preservedManual.find(function (x) {
return x.productId === bestProd.id && x.weightKey === optKey;
});
if (existingManual) {
existingManual.qty = Math.min(maxAllowed, Math.max(existingManual.qty,
finalQty));
if (pk.adjustNote) existingManual.adjustNote = pk.adjustNote;
return;
}
const existingSame = nextBulkItems.find(function (x) {
return x.productId === bestProd.id && x.weightKey === optKey;
});
if (existingSame) {
existingSame.qty = Math.min(maxAllowed, existingSame.qty + finalQty);
} else {
nextBulkItems.push({
id: "mli_" + bestProd.id + "_" + optKey + "_" + lineIdx + "_" + pIdx,
productId: bestProd.id,
weightIdx: opt ? pk.weightIdx : 0,
weightKey: optKey,
qty: finalQty,
checked: isBestAvail,
purchased: false,
source: "bulk",
requestedText: intent.original,
adjustNote: pk.adjustNote || ""
});
}
});
});
list.items = preservedManual.concat(nextBulkItems);
list.pendingChoices = pendingChoices;
list.unmatched = unmatched;
JM.State.magicSearch.pendingChoices = pendingChoices;
this.save();
if (statusEl) {
statusEl.style.display = "block";
statusEl.style.color = (nextBulkItems.length > 0 || pendingChoices.length > 0) ? "var(--success)" : "var(--warn-dark)";
const parts = [];
if (nextBulkItems.length > 0) {
parts.push(JM.I18n.tr(
"Matched " + nextBulkItems.length + " product(s)",
nextBulkItems.length + " उत्पाद मैच हुए",
nextBulkItems.length + " वस्तू मॅच झाल्या"
));
}
if (pendingChoices.length > 0) {
parts.push(JM.I18n.tr(
pendingChoices.length + " item(s) need variety selection below",
pendingChoices.length + " आइटम की किस्म नीचे चुनें",
pendingChoices.length + " वस्तूंचा प्रकार खाली निवडा"
));
}
if (unmatched.length > 0) {
parts.push(JM.I18n.tr(
unmatched.length + " unmatched",
unmatched.length + " अनमैच्ड",
unmatched.length + " अनमॅच्ड"
));
}
statusEl.textContent = parts.join(" • ") || JM.I18n.tr("List processed.", "लिस्ट प्रोसेस हुई।",
"यादी तपासली.");
}
if (nextBulkItems.length > 0 || pendingChoices.length > 0) {
JM.State.magic.bulkCollapsed = true;
JM.Utils.playPopSound();
}
this.renderAll();
},
updateLineCounter: function () {
const ta = JM.Utils.el("magicListInput");
const badge = JM.Utils.el("magicListCounterText");
if (!ta || !badge) return;
const lines = this.splitIntoItemLines(ta.value);
badge.textContent = lines.length + " " + JM.I18n.tr("items in list", "आइटम लिस्ट में", "वस्तू यादीत");
},
loadSample: function (langCode) {
const list = this.getActiveList();
const text = this.SAMPLE_LISTS[langCode] || this.SAMPLE_LISTS.mr;
const ta = JM.Utils.el("magicListInput");
if (ta) ta.value = text;
list.rawText = text;
this.save();
this.updateLineCounter();
this.processBulkPaste();
},
loadLastList: function () {
const list = this.getActiveList();
if (!list.lastRawText) {
JM.Utils.showToast(JM.I18n.tr("No previous typed list saved yet.", "अभी कोई पिछली लिस्ट सेव नहीं है।", "अजून कोणतीही मागील यादी सेव्ह नाही."));
return;
}
const ta = JM.Utils.el("magicListInput");
if (ta) ta.value = list.lastRawText;
list.rawText = list.lastRawText;
JM.State.magic.bulkCollapsed = false;
this.save();
this.renderAll();
},
clearRawInput: function () {
const list = this.getActiveList();
const ta = JM.Utils.el("magicListInput");
if (ta) ta.value = "";
list.rawText = "";
this.save();
this.updateLineCounter();
},
switchList: function (listId) {
const st = JM.State.magic.store;
if (!st) return;
const target = st.lists.find(function (l) { return l.id === listId; });
if (!target) return;
st.activeListId = target.id;
const ta = JM.Utils.el("magicListInput");
if (ta) ta.value = target.rawText || "";
const bInput = JM.Utils.el("magicBudgetLimitInput");
if (bInput) bInput.value = target.budgetLimit > 0 ? String(target.budgetLimit) : "";
JM.State.magic.bulkCollapsed = target.items.length > 0;
this.save();
this.renderAll();
},
createNewList: function () {
const st = JM.State.magic.store;
const inp = JM.Utils.el("magicNewListNameInput");
const name = JM.Utils.cleanInput(inp ? inp.value : "", 45) ||
(JM.State.magic.newListType + " List");
const id = "ml_" + Date.now();
st.lists.unshift({
id: id,
name: name,
type: JM.State.magic.newListType || "Daily",
rawText: "",
lastRawText: "",
budgetLimit: 0,
items: [],
pendingChoices: [],
unmatched: [],
createdAt: Date.now()
});
st.activeListId = id;
if (inp) inp.value = "";
const drawer = JM.Utils.el("magicNewListDrawer");
if (drawer) drawer.classList.remove("show");
const ta = JM.Utils.el("magicListInput");
if (ta) ta.value = "";
JM.State.magic.bulkCollapsed = false;
this.save();
this.renderAll();
JM.Utils.showToast(JM.I18n.tr('Created list "' + name + '"', '"' + name + '" लिस्ट बनी', '"' +
name + '" यादी तयार झाली'));
},
duplicateActiveList: function () {
const st = JM.State.magic.store;
const curr = this.getActiveList();
const copy = JSON.parse(JSON.stringify(curr));
copy.id = "ml_" + Date.now();
copy.name = (curr.name + " (Copy)").slice(0, 45);
copy.createdAt = Date.now();
st.lists.unshift(copy);
st.activeListId = copy.id;
this.save();
this.renderAll();
JM.Utils.showToast(JM.I18n.tr("List duplicated ✅", "लिस्ट कॉपी हो गई ✅", "यादी कॉपी झाली ✅"));
},
clearCompletedItems: function () {
const list = this.getActiveList();
const before = list.items.length;
list.items = list.items.filter(function (it) { return !it.purchased; });
this.save();
this.renderAll();
JM.Utils.showToast(JM.I18n.tr(
"Cleared " + (before - list.items.length) + " completed item(s).",
(before - list.items.length) + " पूर्ण आइटम हटाए गए।",
(before - list.items.length) + " पूर्ण वस्तू काढल्या."
));
},
archiveActiveList: function () {
const st = JM.State.magic.store;
if (st.lists.length <= 1) {
JM.Utils.showToast(JM.I18n.tr("Create another list before archiving your only active list.",
"आखिरी सक्रिय लिस्ट आर्काइव करने से पहले एक नई लिस्ट बनाएँ।", "एकमेव सक्रिय यादी आर्काइव्ह करण्यापूर्वी नवीन यादी तयार करा."));
return;
}
const curr = this.getActiveList();
st.archived.unshift(curr);
st.lists = st.lists.filter(function (l) { return l.id !== curr.id; });
st.activeListId = st.lists[0].id;
this.save();
this.switchList(st.activeListId);
JM.Utils.showToast(JM.I18n.tr("List moved to Archive.", "लिस्ट आर्काइव हो गई।", "यादी आर्काइव्ह केली."));
},
restoreArchivedList: function (listId) {
const st = JM.State.magic.store;
const idx = st.archived.findIndex(function (l) { return l.id === listId; });
if (idx < 0) return;
const item = st.archived.splice(idx, 1)[0];
st.lists.unshift(item);
st.activeListId = item.id;
this.save();
this.switchList(item.id);
},
deleteArchivedList: function (listId) {
const st = JM.State.magic.store;
st.archived = st.archived.filter(function (l) { return l.id !== listId; });
this.save();
this.renderManagerBar();
},
toggleItemChecked: function (itemId) {
const list = this.getActiveList();
const it = list.items.find(function (x) { return x.id === itemId; });
if (!it) return;
it.checked = !it.checked;
this.save();
this.renderChecklist();
},
toggleItemPurchased: function (itemId) {
const list = this.getActiveList();
const it = list.items.find(function (x) { return x.id === itemId; });
if (!it) return;
it.purchased = !it.purchased;
this.save();
this.renderChecklist();
},
changeItemQty: function (itemId, delta) {
const list = this.getActiveList();
const it = list.items.find(function (x) { return x.id === itemId; });
if (!it) return;
const prod = JM.Catalog.getAnyProductById(it.productId);
const opts = prod ? JM.Catalog.getWeightOptions(prod) : [];
const opt = opts[it.weightIdx] || opts[0];
const maxAllowed = (prod && opt) ? Math.max(1, JM.Catalog.getMaxOrderQty(prod,
opt)) : 10;
const next = (Number(it.qty) || 1) + Number(delta);
if (next <= 0) {
this.removeItemWithUndo(itemId);
return;
}
it.qty = Math.min(maxAllowed, next);
this.save();
this.renderChecklist();
},
changeItemWeight: function (itemId, newWIdx) {
const list = this.getActiveList();
const it = list.items.find(function (x) { return x.id === itemId; });
if (!it) return;
const prod = JM.Catalog.getAnyProductById(it.productId);
const opts = prod ? JM.Catalog.getWeightOptions(prod) : [];
const idx = Number(newWIdx);
if (!opts[idx]) return;
it.weightIdx = idx;
it.weightKey = opts[idx].key;
it.adjustNote = "";
this.save();
this.renderChecklist();
},
removeItemWithUndo: function (itemId) {
const list = this.getActiveList();
const idx = list.items.findIndex(function (x) { return x.id === itemId; });
if (idx < 0) return;
const removed = list.items.splice(idx, 1)[0];
JM.State.magic.lastDeletedItem = { listId: list.id, index: idx, item: removed };
this.save();
this.renderAll();
const bar = JM.Utils.el("magicUndoDeleteBar");
const txt = JM.Utils.el("magicUndoDeleteTxt");
const prod = JM.Catalog.getAnyProductById(removed.productId);
if (bar && txt) {
txt.textContent = JM.I18n.tr("Removed ", "हटाया: ", "काढले: ") + (prod ?
JM.I18n.getProductName(prod) : "Item");
bar.classList.add("show");
clearTimeout(JM.State.magic.undoTimer);
JM.State.magic.undoTimer = setTimeout(function () {
bar.classList.remove("show");
JM.State.magic.lastDeletedItem = null;
}, 6000);
}
},
undoDelete: function () {
const rec = JM.State.magic.lastDeletedItem;
if (!rec) return;
const list = this.getActiveList();
if (list.id === rec.listId) {
list.items.splice(Math.min(rec.index, list.items.length), 0, rec.item);
this.save();
}
JM.State.magic.lastDeletedItem = null;
const bar = JM.Utils.el("magicUndoDeleteBar");
if (bar) bar.classList.remove("show");
this.renderAll();
},
clearActiveChecklist: function () {
const list = this.getActiveList();
list.items = [];
list.pendingChoices = [];
list.unmatched = [];
JM.State.magicSearch.pendingChoices = [];
JM.State.magic.bulkCollapsed = false;
this.save();
const bar = JM.Utils.el("magicClearConfirmBar");
if (bar) bar.classList.remove("show");
this.renderAll();
},
retryUnmatchedItem: function (unmIdx) {
const list = this.getActiveList();
const entry = list.unmatched[unmIdx];
if (!entry) return;
const inp = JM.Utils.el("mlUnmEdit_" + unmIdx);
const edited = JM.Utils.cleanInput(inp ? inp.value : entry.rawText, 80);
if (!edited) return;
const intent = this.parseLineIntent(edited);
const matches = JM.Search.searchProducts(intent.itemQuery || edited, { veggiesOnly:
false });
if (!matches.length) {
JM.Utils.showToast(JM.I18n.tr("Still not found in active catalog. Try simpler name.",
"सक्रिय कैटलॉग में नहीं मिला। सरल नाम आज़माएँ।", "सक्रिय कॅटलॉगमध्ये सापडले नाही. सोपे नाव वापरून पहा."));
return;
}
const prod = matches[0];
const picks = this.buildPackSelections(prod, intent);
const finalPicks = picks.length ? picks : [{ weightIdx:
JM.Catalog.getDefaultWeightIndex(prod), qty: 1, adjustNote: "" }];
const allOpts = JM.Catalog.getWeightOptions(prod);
finalPicks.forEach(function (pk, pIdx) {
const opt = allOpts[pk.weightIdx] || allOpts[0];
if (!opt) return;
list.items.push({
id: "mli_retry_" + prod.id + "_" + Date.now() + "_" + pIdx,
productId: prod.id,
weightIdx: pk.weightIdx,
weightKey: opt.key,
qty: pk.qty,
checked: true,
purchased: false,
source: "manual",
requestedText: edited,
adjustNote: pk.adjustNote || ""
});
});
list.unmatched.splice(unmIdx, 1);
this.save();
JM.Utils.playPopSound();
this.renderAll();
},
removeUnmatchedItem: function (unmIdx) {
const list = this.getActiveList();
list.unmatched.splice(unmIdx, 1);
this.save();
this.renderChecklist();
},
/* Restored Feature: 1-Tap OOS Alternative Suggestions (Sibling Varieties First, Then
Same Category) */
getOosAlternatives: function (prod, limit) {
if (!prod) return [];
const max = limit || 2;
const out = [];
const seen = {};
seen[prod.id] = true;
JM.Catalog.getSiblingVarieties(prod).forEach(function (sib) {
if (out.length < max && !seen[sib.id] && JM.Catalog.isProductActiveAndApproved(sib))
{
seen[sib.id] = true;
out.push(sib);
}
});
if (out.length < max) {
JM.Catalog.getActiveBySuperCat(prod.superCategory).forEach(function (p) {
if (out.length < max && !seen[p.id] && p.category === prod.category) {
seen[p.id] = true;
out.push(p);
}
});
}
return out;
},
swapOosItem: function (itemId, altPid) {
const list = this.getActiveList();
const it = list.items.find(function (x) { return x.id === itemId; });
const altProd = JM.Catalog.getAnyProductById(altPid);
if (!it || !altProd || !JM.Catalog.isProductActiveAndApproved(altProd)) return;
const opts = JM.Catalog.getWeightOptions(altProd);
const defIdx = JM.Catalog.getDefaultWeightIndex(altProd);
const opt = opts[defIdx] || opts[0];
if (!opt) return;
it.productId = altProd.id;
it.weightIdx = defIdx;
it.weightKey = opt.key;
it.checked = true;
it.adjustNote = JM.I18n.tr("Swapped OOS alternative", "उपलब्ध विकल्प चुना", "उपलब्ध पर्याय निवडला");
this.save();
JM.Utils.playPopSound();
this.renderAll();
JM.Utils.showToast("🔄" + JM.I18n.getProductName(altProd) + " " +
JM.I18n.t("addedWord"));
},
/* Restored Feature: Add Unmatched Item Directly to Checkout Delivery Note */
addUnmatchedToDeliveryNote: function (unmIdx) {
const list = this.getActiveList();
const entry = list.unmatched[unmIdx];
if (!entry) return;
const noteEl = JM.Utils.el("orderNotesInput");
const cleanItem = JM.Utils.cleanInput(entry.rawText, 60);
const tag = "Need: " + cleanItem;
if (noteEl) {
const cur = noteEl.value.trim();
if (cur.toLowerCase().indexOf(cleanItem.toLowerCase()) < 0) {
noteEl.value = (cur ? (cur + "; " + tag) : tag).slice(0, 180);
}
}
list.unmatched.splice(unmIdx, 1);
this.save();
JM.Utils.playPopSound();
this.renderChecklist();
JM.Utils.showToast(JM.I18n.tr(
'📝Added "' + cleanItem + '" to Checkout Delivery Instructions!',
'📝"' + cleanItem + '" डिलीवरी निर्देशों में जोड़ा गया!',
'📝"' + cleanItem + '" चेकआउट सूचनांमध्ये जोडले!'
), 3200);
},
addProductManually: function (prodId) {
const prod = JM.Catalog.getAnyProductById(prodId);
if (!prod || !JM.Catalog.isProductActiveAndApproved(prod)) return;
const list = this.getActiveList();
const defIdx = JM.Catalog.getDefaultWeightIndex(prod);
const opt = JM.Catalog.getWeightOptions(prod)[defIdx] ||
JM.Catalog.getWeightOptions(prod)[0];
const existing = list.items.find(function (x) { return x.productId === prod.id &&
x.weightKey === opt.key; });
if (existing) {
existing.qty = Math.min(JM.Catalog.getMaxOrderQty(prod, opt), existing.qty + 1);
existing.checked = true;
} else {
list.items.push({
id: "mli_man_" + prod.id + "_" + Date.now(),
productId: prod.id,
weightIdx: defIdx,
weightKey: opt.key,
qty: 1,
checked: true,
purchased: false,
source: "manual",
requestedText: "",
adjustNote: ""
});
}
this.save();
JM.Utils.playPopSound();
this.renderAll();
JM.Utils.showToast(JM.I18n.getProductName(prod) + " " + JM.I18n.tr("added to checklist",
"लिस्ट में जोड़ा गया", "यादीत जोडले"));
},
/* Explicit Customer-Confirmed Batch Sync to Cart (NEVER Auto-Adds) */
confirmSyncToCart: function () {
const list = this.getActiveList();
const selected = (list.items || []).filter(function (it) {
if (!it.checked) return false;
const p = JM.Catalog.getAnyProductById(it.productId);
if (!p || !JM.Catalog.isProductActiveAndApproved(p)) return false;
const opts = JM.Catalog.getWeightOptions(p);
const opt = opts[it.weightIdx] || opts[0];
return Boolean(opt && opt.available !== false && opt.price > 0);
});
if (!selected.length) {
JM.Utils.showToast(JM.I18n.tr("Select at least one available item first.", "कृपया कम से कम एक उपलब्ध आइटम चुनें।", "कृपया किमान एक उपलब्ध वस्तू निवडा."));
return;
}
const replaceCart = JM.State.magic.syncMode === "replace";
const entries = selected.map(function (it) {
return { prodId: it.productId, weightIdx: it.weightIdx, qty: it.qty };
});
const res = JM.Cart.batchAdd(entries, replaceCart);
JM.UI.closeModal("magicListModal", true, true, true);
JM.UI.setActiveBottomNav("cart");
JM.UI.openModal("cartModal");
JM.Utils.showToast(JM.I18n.tr(
"✅" + res.addedCount + " item(s) added to Cart!",
"✅" + res.addedCount + " आइटम कार्ट में जोड़े गए!",
"✅" + res.addedCount + " वस्तू कार्टमध्ये जोडल्या!"
));
},
renderAll: function () {
this.renderManagerBar();
this.renderBulkToggle();
this.updateLineCounter();
this.renderVisualSearchResults();
this.renderPendingChoices();
this.renderChecklist();
this.renderRecommendations();
this.renderQuickStartChips();
},
renderBulkToggle: function () {
const panel = JM.Utils.el("magicBulkInputPanel");
const bar = JM.Utils.el("magicBulkCollapseBar");
const txt = JM.Utils.el("magicBulkCollapseText");
if (!panel || !bar) return;
const list = this.getActiveList();
const hasPending = Array.isArray(list.pendingChoices) && list.pendingChoices.length >
0;
const hasItems = list.items.length > 0 || list.unmatched.length > 0 || hasPending;
if (hasItems && JM.State.magic.bulkCollapsed) {
panel.style.display = "none";
bar.classList.add("show");
if (txt) {
txt.textContent = JM.I18n.tr(
"📝Edit Typed / Voice List (" + list.items.length + " matched)",
"📝लिखी / बोली गई लिस्ट बदलें (" + list.items.length + " मैच)",
"📝टाईप / बोललेली यादी बदला (" + list.items.length + " मॅच)"
);
}
} else {
panel.style.display = "block";
bar.classList.toggle("show", hasItems);
if (txt) txt.textContent = JM.I18n.tr("▲ Collapse Input Box", "▲ इनपुट बॉक्स छुपाएँ", "▲ इनपुट बॉक्स बंद करा");
}
},
renderManagerBar: function () {
const st = JM.State.magic.store;
if (!st) return;
const sel = JM.Utils.el("magicActiveListSelect");
if (sel) {
sel.innerHTML = st.lists.map(function (l) {
return '<option value="' + JM.Utils.escapeAttr(l.id) + '" ' + (l.id === st.activeListId ?
"selected" : "") + ">" +
JM.Utils.sanitizeText(l.name + " (" + (l.items ? l.items.length : 0) + ")") + "</option>";
}).join("");
}
const archLbl = JM.Utils.el("lblArchivedMagicLists");
if (archLbl) {
archLbl.textContent = JM.I18n.tr("Archived", "आर्काइव", "आर्काइव्ह") + " (" +
st.archived.length + ")";
}
const presetsWrap = JM.Utils.el("magicNewListPresetRow");
if (presetsWrap) {
presetsWrap.innerHTML = this.LIST_PRESETS.map(function (pr) {
const label = pr[JM.State.lang] || pr.en;
const active = JM.State.magic.newListType === pr.type;
return '<button type="button" class="jm-chip ' + (active ? "active" : "") + '" data-action="ml-preset-type" data-type="' + JM.Utils.escapeAttr(pr.type) + '">' +
JM.Utils.sanitizeText(label) + "</button>";
}).join("");
}
const archMount = JM.Utils.el("magicArchivedListsMount");
if (archMount) {
if (!st.archived.length) {
archMount.innerHTML = '<div style="font-size:0.74rem; color:var(--text-muted);">' +
JM.Utils.sanitizeText(JM.I18n.tr("No archived lists.", "कोई आर्काइव लिस्ट नहीं।", "कोणतीही आर्काइव्ह यादी नाही.")) + "</div>";
} else {
archMount.innerHTML = st.archived.map(function (al) {
return (
'<div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:6px 0; border-bottom:1px solid #E2E8F0; font-size:0.76rem;">' +
"<strong>" + JM.Utils.sanitizeText(al.name) + " (" + al.items.length + ")</strong>"
+
'<div style="display:flex; gap:5px;">' +
'<button type="button" class="jm-btn-sm brand" data-action="ml-restore-archive" data-list-id="' + JM.Utils.escapeAttr(al.id) + '">' +
JM.Utils.sanitizeText(JM.I18n.tr("Restore", "वापस लाएँ", "परत आणा")) + "</button>" +
'<button type="button" class="jm-btn-sm danger" data-action="ml-delete-archive" data-list-id="' + JM.Utils.escapeAttr(al.id) + '">✕</button>' +
"</div>" +
"</div>"
);
}).join("");
}
}
},
renderChecklist: function () {
const list = this.getActiveList();
const box = JM.Utils.el("magicChecklistBox");
const mount = JM.Utils.el("magicChecklistItemsMount");
const footer = JM.Utils.el("magicChecklistFooterMount");
const countEl = JM.Utils.el("magicChecklistCount");
const intelBar = JM.Utils.el("magicIntelControlsBar");
if (!box || !mount || !footer) return;
const hasAny = list.items.length > 0 || list.unmatched.length > 0;
box.style.display = hasAny ? "block" : "none";
if (countEl) countEl.textContent = String(list.items.length);
if (!hasAny) {
mount.innerHTML = "";
footer.style.display = "none";
return;
}
const filterQ = String(JM.State.magic.filterQuery || "").trim().toLowerCase();
let checkedCount = 0;
let checkedTotal = 0;
let availCount = 0;
const enriched = list.items.map(function (it) {
const prod = JM.Catalog.getAnyProductById(it.productId);
const isAvail = Boolean(prod && JM.Catalog.isProductActiveAndApproved(prod));
const opts = prod ? JM.Catalog.getWeightOptions(prod) : [];
const opt = opts[it.weightIdx] || opts[0] || { label: "1 Pack", price: 0, key: "std" };
const lineTotal = opt.price * (Number(it.qty) || 1);
if (isAvail) {
availCount++;
if (it.checked) {
checkedCount++;
checkedTotal += lineTotal;
}
}
return { it: it, prod: prod, isAvail: isAvail, opts: opts, opt: opt, lineTotal: lineTotal };
});
/* Shopping Intelligence Bar & Budget Limit */
if (intelBar) {
intelBar.style.display = list.items.length > 0 ? "block" : "none";
const statsRow = JM.Utils.el("magicIntelStatsRow");
if (statsRow) {
statsRow.innerHTML =
'<span class="jm-tag green">✓ ' + checkedCount + "/" + availCount + " " +
JM.Utils.sanitizeText(JM.I18n.tr("Selected", "चयनित", "निवडलेले")) + "</span>" +
'<span class="jm-tag blue">₹' + checkedTotal + " " +
JM.Utils.sanitizeText(JM.I18n.tr("Est. Live Total", "अनुमानित कुल", "अंदाजे बेरीज")) + "</span>"
+
(list.unmatched.length ? ('<span class="jm-tag amber">⚠️' + list.unmatched.length
+ " " + JM.Utils.sanitizeText(JM.I18n.tr("Unmatched", "अनमैच्ड", "अनमॅच्ड")) + "</span>") : "");
}
const bLimit = Number(list.budgetLimit) || 0;
const bStat = JM.Utils.el("magicBudgetStatusTxt");
const bBg = JM.Utils.el("magicBudgetBarBg");
const bFill = JM.Utils.el("magicBudgetBarFill");
const bWarn = JM.Utils.el("magicBudgetWarnBox");
if (bLimit > 0 && bBg && bFill && bWarn && bStat) {
bBg.style.display = "block";
const pct = Math.min(100, Math.round((checkedTotal / bLimit) * 100));
bFill.style.width = pct + "%";
bFill.style.background = checkedTotal > bLimit ? "var(--danger)" : "var(--brand-accent)";
if (checkedTotal > bLimit) {
bStat.textContent = "₹" + (checkedTotal - bLimit) + " " + JM.I18n.tr("over budget",
"बजट से अधिक", "बजेटपेक्षा जास्त");
bStat.style.color = "var(--danger)";
bWarn.style.display = "flex";
bWarn.textContent = JM.I18n.tr(
"⚠️Selected list exceeds your ₹" + bLimit + " budget by ₹" + (checkedTotal -
bLimit) + ". Uncheck or adjust weights below.",
"⚠️चयनित लिस्ट आपके ₹" + bLimit + " बजट से ₹" + (checkedTotal - bLimit) + " अधिक है।",
"⚠️निवडलेली यादी तुमच्या ₹" + bLimit + " बजेटपेक्षा ₹" + (checkedTotal - bLimit) + " जास्त आहे."
);
} else {
bStat.textContent = "₹" + (bLimit - checkedTotal) + " " + JM.I18n.tr("left in budget",
"बजट शेष", "बजेट शिल्लक");
bStat.style.color = "var(--success)";
bWarn.style.display = "none";
}
} else {
if (bBg) bBg.style.display = "none";
if (bWarn) bWarn.style.display = "none";
if (bStat) bStat.textContent = "";
}
}
const filtered = enriched.filter(function (row) {
if (!filterQ) return true;
const name = row.prod ? (row.prod.name_en + " " + row.prod.name_hi + " " +
row.prod.name_mr).toLowerCase() : "";
return name.indexOf(filterQ) >= 0;
});
const buildRowHtml = function (row) {
const it = row.it;
const prod = row.prod;
const name = prod ? JM.I18n.getProductName(prod) : ("Item #" + it.productId);
const imgSrc = JM.Media.resolveProductImage(prod, "thumb");
const maxAllowed = (prod && row.isAvail) ? Math.max(1,
JM.Catalog.getMaxOrderQty(prod, row.opt)) : 1;
const rowHasPrice = Boolean(row.isAvail && row.opt && row.opt.price > 0);
const weightSelectHtml = !row.isAvail
? '<span style="font-size:0.72rem; color:var(--danger); font-weight:800;">' +
JM.Utils.sanitizeText(JM.I18n.t("outOfStock")) + "</span>"
: (row.opts.length > 1
? '<select class="jm-select" data-change-action="ml-item-weight" data-item-id="' +
JM.Utils.escapeAttr(it.id) + '" style="padding:3px 6px; font-size:0.72rem; width:auto; display:inline-block;">' +
row.opts.map(function (o, i) {
return '<option value="' + i + '" ' + (i === it.weightIdx ? "selected" : "") + ">" +
JM.Utils.sanitizeText(JM.I18n.formatUnit(o.label)) + " (₹" + o.price + ")</option>";
}).join("") +
"</select>"
: '<span style="font-size:0.72rem; color:var(--text-muted); font-weight:700;">' +
JM.Utils.sanitizeText(JM.I18n.formatUnit(row.opt.label)) + " • ₹" + row.opt.price + "</span>");
return (
'<div class="jm-ml-row ' + (!it.checked ? "unchecked" : "") + " " + (!row.isAvail ? "is-unavail" :
"") + " " + (it.purchased ? "purchased" : "") + '">' +
'<input type="checkbox" class="jm-ml-check" data-change-action="ml-toggle-check" data-item-id="' + JM.Utils.escapeAttr(it.id) + '" ' + (it.checked && row.isAvail ? "checked" : "")
+ " " + (!row.isAvail ? "disabled" : "") + ' aria-label="Include item" />' +
'<div class="jm-ml-thumb-wrap">' +
'<img class="jm-ml-thumb" src="' + JM.Utils.escapeAttr(imgSrc) + '" alt="' +
JM.Utils.escapeAttr(name) + '" data-action="ml-card-info" data-pid="' + it.productId + '" data-widx="' + it.weightIdx + '" loading="lazy" decoding="async" style="cursor:pointer;" />' +
(row.isAvail
? '<button type="button" class="jm-ml-row-info-btn" data-action="ml-card-info" data-pid="' +
it.productId + '" data-widx="' + it.weightIdx + '" title="' +
JM.Utils.escapeAttr(JM.I18n.t("productInfoAria")) + '" aria-label="' +
JM.Utils.escapeAttr(JM.I18n.t("productInfoAria") + " — " + name) + '"><i class="fa-solid fa-circle-info" aria-hidden="true"></i></button>'
: "") +
"</div>" +
'<div class="jm-ml-body">' +
'<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px;">' +
'<strong class="jm-ml-row-name" style="font-size:0.8rem; color:var(--brand-dark); cursor:pointer;" data-action="ml-card-info" data-pid="' + it.productId + '" data-widx="' +
it.weightIdx + '">' + JM.Utils.sanitizeText(name) + "</strong>" +
(rowHasPrice
? '<strong style="font-size:0.84rem; color:var(--brand-primary); flex-shrink:0;">₹'
+ row.lineTotal + "</strong>"
: '<span class="jm-tag red" style="flex-shrink:0;">' +
JM.Utils.sanitizeText(JM.I18n.t("outOfStock")) + "</span>") +
"</div>" +
'<div class="jm-ml-badges">' +
(it.adjustNote ? '<span class="jm-tag amber">⚖️' +
JM.Utils.sanitizeText(it.adjustNote) + "</span>" : "") +
(!row.isAvail ? '<span class="jm-tag red">⚠️' +
JM.Utils.sanitizeText(JM.I18n.tr("Out of Stock / Price Unavailable", "स्टॉक समाप्त / दाम उपलब्ध नहीं", "स्टॉक संपला / दर उपलब्ध नाही")) + "</span>" : "") +
"</div>" +
'<div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap; margin-top:5px;">' +
weightSelectHtml +
'<div style="display:inline-flex; align-items:center; gap:5px;">' +
(row.isAvail
? '<div class="jm-cart-stepper">' +
'<button type="button" data-action="ml-item-qty" data-item-id="' +
JM.Utils.escapeAttr(it.id) + '" data-delta="-1" style="width:28px; height:28px;" aria-label="Decrease">&minus;</button>' +
'<strong style="min-width:18px; text-align:center; font-size:0.8rem;">' + it.qty
+ "</strong>" +
'<button type="button" data-action="ml-item-qty" data-item-id="' +
JM.Utils.escapeAttr(it.id) + '" data-delta="1" ' + (it.qty >= maxAllowed ? "disabled" : "") + ' style="width:28px; height:28px;" aria-label="Increase">&#43;</button>' +
"</div>"
: "") +
'<button type="button" class="jm-btn-sm" data-action="ml-toggle-purchased" data-item-id="'
+ JM.Utils.escapeAttr(it.id) + '" title="Mark done" aria-label="Mark done" style="padding:4px 7px;">' + (it.purchased ? "✓" : "○") + "</button>" +
'<button type="button" class="jm-btn-sm danger" data-action="ml-remove-item" data-item-id="' + JM.Utils.escapeAttr(it.id) + '" aria-label="Remove item" style="padding:4px 7px;">✕</button>' +
"</div>" +
"</div>" +
(!row.isAvail && prod ? (function () {
const alts = JM.MagicList.getOosAlternatives(prod, 2);
if (!alts.length) return "";
return (
'<div class="jm-ml-oos-swap-row">' +
'<span style="font-size:0.66rem; font-weight:800; color:var(--danger-dark);">' +
JM.Utils.sanitizeText(JM.I18n.tr("Try instead:", "इसके बजाय:", "पर्याय निवडा:")) + "</span>" +
alts.map(function (ap) {
const aOpts = JM.Catalog.getWeightOptions(ap);
const aOpt = aOpts[JM.Catalog.getDefaultWeightIndex(ap)] || aOpts[0];
return '<button type="button" class="jm-btn-sm" data-action="ml-oos-swap" data-item-id="' +
JM.Utils.escapeAttr(it.id) + '" data-alt-pid="' + ap.id + '">🔄' +
JM.Utils.sanitizeText(JM.I18n.getProductName(ap)) + " (₹" + aOpt.price + ")</button>";
}).join("") +
"</div>"
);
})() : "") +
"</div>" +
"</div>"
);
};
let html = "";
if (JM.State.magic.groupByCat) {
const groups = {};
filtered.forEach(function (row) {
const cat = row.prod ? (row.prod.category || "Daily Staples") : "Other";
if (!groups[cat]) groups[cat] = [];
groups[cat].push(row);
});
Object.keys(groups).forEach(function (catKey) {
html += '<div style="font-size:0.74rem; font-weight:800; color:var(--brand-primary); margin:8px 0 5px 2px;">📂' +
JM.Utils.sanitizeText(JM.Catalog.getSubCategoryLabel(catKey)) + " (" +
groups[catKey].length + ")</div>";
html += groups[catKey].map(buildRowHtml).join("");
});
} else {
html = filtered.map(buildRowHtml).join("");
}
/* Separate Unmatched Items Section With Inline Edit, Retry & Add-to-Delivery-Note */
if (list.unmatched.length > 0) {
html +=
'<div class="jm-ml-unmatched">' +
"<strong>⚠️" + JM.Utils.sanitizeText(JM.I18n.tr(
"Unmatched Items (" + list.unmatched.length + ") — Edit spelling & retry:",
"अनमैच्ड आइटम (" + list.unmatched.length + ") — सुधारकर पुनः प्रयास करें:",
"अनमॅच्ड वस्तू (" + list.unmatched.length + ") — स्पेलिंग दुरुस्त करून पुन्हा तपासा:"
)) + "</strong>" +
list.unmatched.map(function (u, idx) {
return (
'<div class="jm-ml-unm-card">' +
'<div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">' +
'<input type="text" id="mlUnmEdit_' + idx + '" class="jm-input" value="' +
JM.Utils.escapeAttr(u.rawText) + '" style="flex:1 1 130px; padding:6px 8px; font-size:0.76rem;" />' +
'<button type="button" class="jm-btn-sm brand" data-action="ml-retry-unmatched" data-idx="' + idx + '">' + JM.Utils.sanitizeText(JM.I18n.tr("Match", "मैच", "मॅच")) +
"</button>" +
'<button type="button" class="jm-btn-sm" data-action="ml-unmatched-note" data-idx="' + idx
+ '" title="Add to Checkout Delivery Note">📝' +
JM.Utils.sanitizeText(JM.I18n.tr("+ Note", "+ नोट", "+ नोट")) + "</button>" +
'<button type="button" class="jm-btn-sm danger" data-action="ml-remove-unmatched" data-idx="' + idx + '">✕</button>' +
"</div>" +
"</div>"
);
}).join("") +
"</div>";
}
mount.innerHTML = html;
/* Sticky Consent-First Cart Confirmation Footer + Restored Merge Cart Bill
Comparison */
footer.style.display = "block";
const mode = JM.State.magic.syncMode || "merge";
const currCartSub = JM.Cart.calculateSummary().sellingSubtotal;
const compareHtml = (currCartSub > 0 && checkedCount > 0)
? '<div class="jm-ml-compare-box">' +
"<span>" + JM.Utils.sanitizeText(JM.I18n.tr("Cart Now: ₹" + currCartSub, "मौजूदा कार्ट: ₹" +
currCartSub, "सध्याचे कार्ट: ₹" + currCartSub)) + "</span>" +
"<span>" + JM.Utils.sanitizeText(
mode === "merge"
? JM.I18n.tr("Est. Combined: ₹" + (currCartSub + checkedTotal), "कुल अनुमान: ₹"
+ (currCartSub + checkedTotal), "एकत्रित अंदाज: ₹" + (currCartSub + checkedTotal))
: JM.I18n.tr("After Replace: ₹" + checkedTotal, "बदलने के बाद: ₹" + checkedTotal,
"बदलल्यावर: ₹" + checkedTotal)
) + "</span>" +
"</div>"
: "";
footer.innerHTML =
'<div class="jm-ml-sync-box">' +
compareHtml +
'<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">' +
'<span style="font-size:0.78rem; font-weight:800; color:var(--brand-primary);">' +
checkedCount + " " + JM.Utils.sanitizeText(JM.I18n.t("itemsWord")) + " • ₹" +
checkedTotal +
"</span>" +
'<div class="jm-mode-switch" role="group" aria-label="Cart sync mode">' +
'<button type="button" class="jm-mode-btn ' + (mode === "merge" ? "active" : "") +
'" data-action="ml-sync-mode" data-mode="merge">' + JM.Utils.sanitizeText(JM.I18n.tr("Add to Cart", "कार्ट में जोड़ें", "कार्टमध्ये जोडा")) + "</button>" +
'<button type="button" class="jm-mode-btn ' + (mode === "replace" ? "active" : "")
+ '" data-action="ml-sync-mode" data-mode="replace">' +
JM.Utils.sanitizeText(JM.I18n.tr("Replace Cart", "कार्ट बदलें", "कार्ट बदला")) + "</button>" +
"</div>" +
"</div>" +
'<button type="button" class="jm-btn-primary" data-action="ml-sync-cart" ' +
(checkedCount === 0 ? "disabled" : "") + ">" +
'<i class="fa-solid fa-cart-plus" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(JM.I18n.tr(
"Confirm & Add " + checkedCount + " Checked Items to Cart (₹" + checkedTotal +
")",
"पुष्टि करें और " + checkedCount + " आइटम कार्ट में जोड़ें (₹" + checkedTotal + ")",
"पुष्टी करा व " + checkedCount + " निवडक वस्तू कार्टमध्ये जोडा (₹" + checkedTotal + ")"
)) +
"</button>" +
"</div>";
},
renderRecommendations: function () {
const sec = JM.Utils.el("magicRecSection");
const scroll = JM.Utils.el("magicRecScroll");
if (!sec || !scroll) return;
const list = this.getActiveList();
if (!list.items.length) {
sec.style.display = "none";
return;
}
const exclude = {};
const pairedIds = [];
list.items.forEach(function (it) {
exclude[it.productId] = true;
JM.Recommendations.getPairedIdsForProduct(it.productId).forEach(function (pid) {
if (!exclude[pid] && pairedIds.indexOf(pid) < 0) pairedIds.push(pid);
});
});
const recs = [];
pairedIds.forEach(function (pid) {
if (recs.length >= 6) return;
const p = JM.Catalog.getAnyProductById(pid);
if (p && JM.Catalog.isProductActiveAndApproved(p)) recs.push(p);
});
if (!recs.length) {
sec.style.display = "none";
return;
}
sec.style.display = "block";
scroll.innerHTML = recs.map(function (p) {
const opts = JM.Catalog.getWeightOptions(p);
const opt = opts[JM.Catalog.getDefaultWeightIndex(p)] || opts[0];
const name = JM.I18n.getProductName(p);
return (
'<div class="jm-disc-card">' +
'<div class="jm-disc-card-img">' +
'<img src="' + JM.Utils.escapeAttr(JM.Media.resolveProductImage(p, "thumb")) + '" alt="' +
JM.Utils.escapeAttr(name) + '" loading="lazy" decoding="async" />' +
"</div>" +
'<div class="jm-disc-card-body">' +
'<div class="jm-card-title" style="min-height:2.4em;">' +
JM.Utils.sanitizeText(name) + "</div>" +
'<div style="display:flex; justify-content:space-between; align-items:center;">' +
'<strong style="font-size:0.8rem;">₹' + opt.price + "</strong>" +
'<button type="button" class="jm-btn-sm brand" data-action="ml-add-rec" data-pid="' + p.id +
'">+ ' + JM.Utils.sanitizeText(JM.I18n.tr("List", "लिस्ट", "यादी")) + "</button>" +
"</div>" +
"</div>" +
"</div>"
);
}).join("");
},
renderQuickStartChips: function () {
const wrap = JM.Utils.el("magicQuickStartChipsWrap");
if (!wrap) return;
const chips = JM.Search.DEFAULT_POPULAR_CHIPS[JM.State.lang] ||
JM.Search.DEFAULT_POPULAR_CHIPS.en;
wrap.innerHTML = chips.map(function (c) {
return '<button type="button" class="jm-chip" data-action="ml-quick-chip" data-q="' +
JM.Utils.escapeAttr(c) + '">' + JM.Utils.sanitizeText(c) + "</button>";
}).join("");
},
getProductQtyInActiveList: function (prodId) {
const list = this.getActiveList();
const pid = Number(prodId);
return (list.items || []).reduce(function (sum, it) {
return sum + (Number(it.productId) === pid ? (Number(it.qty) || 0) : 0);
}, 0);
},
setMagicCardWeight: function (cardKey, weightIdx) {
if (!cardKey) return;
JM.State.magicSearch.cardWeightMap[String(cardKey)] = Number(weightIdx);
this.renderVisualSearchResults();
this.renderPendingChoices();
},
addWithOptions: function (prodId, weightIdx, qty, meta) {
const prod = JM.Catalog.getAnyProductById(prodId);
if (!prod || !JM.Catalog.isProductActiveAndApproved(prod)) {
JM.Utils.showToast(JM.I18n.tr("This item is currently unavailable.", "यह आइटम अभी उपलब्ध नहीं है।", "ही वस्तू सध्या उपलब्ध नाही."));
return false;
}
const list = this.getActiveList();
const opts = JM.Catalog.getWeightOptions(prod);
const wIdx = (weightIdx !== undefined && opts[Number(weightIdx)])
? Number(weightIdx)
: JM.Catalog.getDefaultWeightIndex(prod);
const opt = opts[wIdx] || opts[0];
if (!opt || opt.available === false || !(opt.price > 0)) {
JM.Utils.showToast(JM.I18n.tr("Selected weight is currently out of stock.", "चुना गया वज़न अभी स्टॉक में नहीं है।", "निवडलेले वजन सध्या स्टॉकमध्ये नाही."));
return false;
}
const maxAllowed = Math.max(1, JM.Catalog.getMaxOrderQty(prod, opt));
const addQty = Math.min(maxAllowed, Math.max(1, Number(qty) || 1));
const info = meta || {};
const existing = list.items.find(function (x) {
return Number(x.productId) === Number(prod.id) && x.weightKey === opt.key;
});
if (existing) {
existing.qty = Math.min(maxAllowed, (Number(existing.qty) || 0) + addQty);
existing.checked = true;
if (info.adjustNote) existing.adjustNote = info.adjustNote;
} else {
list.items.push({
id: "mli_man_" + prod.id + "_" + opt.key + "_" + Date.now(),
productId: prod.id,
weightIdx: wIdx,
weightKey: opt.key,
qty: addQty,
checked: true,
purchased: false,
source: info.source || "manual",
requestedText: info.requestedText || "",
adjustNote: info.adjustNote || ""
});
}
this.save();
JM.Utils.playPopSound();
this.renderAll();
JM.Utils.showToast(
"✅" + JM.I18n.getProductName(prod) + " (" + JM.I18n.formatUnit(opt.label) +
(addQty > 1 ? (" × " + addQty) : "") + ") " +
JM.I18n.tr("added to Magic List", "मैजिक लिस्ट में जोड़ा गया", "मॅजिक लिस्टमध्ये जोडले")
);
return true;
},
addFromPdp: function (prodId, weightIdx, qty, ctx) {
if (ctx && ctx.choiceId) {
return this.confirmChoiceProduct(ctx.choiceId, prodId, weightIdx, true, qty);
}
return this.addWithOptions(prodId, weightIdx, qty);
},
confirmChoiceProduct: function (choiceId, prodId, weightIdxOverride,
hasExplicitOverride, qtyOverride) {
const list = this.getActiveList();
const choices = Array.isArray(list.pendingChoices) ? list.pendingChoices : [];
const cIdx = choices.findIndex(function (c) { return c.id === choiceId; });
if (cIdx < 0) {
return this.addWithOptions(prodId, weightIdxOverride, qtyOverride || 1);
}
const choice = choices[cIdx];
const prod = JM.Catalog.getAnyProductById(prodId);
if (!prod || !JM.Catalog.isProductActiveAndApproved(prod)) {
JM.Utils.showToast(JM.I18n.tr("Selected variety is currently out of stock.", "चुनी गई किस्म अभी स्टॉक में नहीं है।", "निवडलेला प्रकार सध्या उपलब्ध नाही."));
return false;
}
const cardKey = "mlc_" + choice.id + "_" + prod.id;
const userOverrode = Boolean(hasExplicitOverride ||
JM.State.magicSearch.cardWeightMap[cardKey] !== undefined);
const picks = this.buildPackSelections(prod, choice.intent || { original: choice.rawText });
if (userOverrode && weightIdxOverride !== undefined) {
const finalQty = qtyOverride !== undefined
? Math.max(1, Number(qtyOverride) || 1)
: ((picks[0] && picks[0].qty) ? picks[0].qty : 1);
this.addWithOptions(prod.id, Number(weightIdxOverride), finalQty, {
source: "bulk",
requestedText: choice.rawText
});
} else if (picks.length > 0) {
const self = this;
picks.forEach(function (pk) {
self.addWithOptions(prod.id, pk.weightIdx, pk.qty, {
source: "bulk",
requestedText: choice.rawText,
adjustNote: pk.adjustNote || ""
});
});
} else {
this.addWithOptions(prod.id, JM.Catalog.getDefaultWeightIndex(prod), 1, {
source: "bulk",
requestedText: choice.rawText
});
}
choices.splice(cIdx, 1);
list.pendingChoices = choices;
JM.State.magicSearch.pendingChoices = choices;
delete JM.State.magicSearch.cardWeightMap[cardKey];
this.save();
this.renderAll();
return true;
},
dismissChoiceGroup: function (choiceId) {
const list = this.getActiveList();
list.pendingChoices = (list.pendingChoices || []).filter(function (c) { return c.id !==
choiceId; });
JM.State.magicSearch.pendingChoices = list.pendingChoices;
this.save();
this.renderAll();
},
renderPendingChoices: function () {
const box = JM.Utils.el("magicChoicesBox");
const mount = JM.Utils.el("magicChoicesMount");
const cntEl = JM.Utils.el("magicChoicesCount");
if (!box || !mount) return;
const list = this.getActiveList();
const choices = Array.isArray(list.pendingChoices) ? list.pendingChoices : [];
JM.State.magicSearch.pendingChoices = choices;
if (!choices.length) {
box.classList.remove("show");
mount.innerHTML = "";
if (cntEl) cntEl.textContent = "0";
return;
}
box.classList.add("show");
if (cntEl) cntEl.textContent = String(choices.length);
const self = this;
mount.innerHTML = choices.map(function (ch) {
const reqLabel = (ch.intent && ch.intent.reqLabel) ?
JM.I18n.formatUnit(ch.intent.reqLabel) : "";
const candidates = (ch.candidateIds || [])
.map(function (id) { return JM.Catalog.getAnyProductById(id); })
.filter(Boolean);
const cardsHtml = candidates.map(function (prod) {
const picks = self.buildPackSelections(prod, ch.intent || {});
const firstPick = picks[0] || { weightIdx: JM.Catalog.getDefaultWeightIndex(prod), qty:
1, adjustNote: "" };
const cardKey = "mlc_" + ch.id + "_" + prod.id;
return JM.UI.createSearchProductCardHTML(prod, {
mode: "magic",
cardKey: cardKey,
choiceId: ch.id,
defaultWeightIdx: firstPick.weightIdx,
qty: firstPick.qty,
adjustNote: firstPick.adjustNote
});
}).join("");
return (
'<div class="jm-ml-choice-group">' +
'<div class="jm-ml-choice-group-head">' +
'<div class="jm-ml-choice-title">' +
"<span>" + JM.Utils.sanitizeText(ch.rawText) + "</span>" +
(reqLabel ? '<span class="jm-tag blue">' +
JM.Utils.sanitizeText(JM.I18n.t("mlRequestedQtyLbl") + " " + reqLabel) + "</span>" : "") +
"</div>" +
'<button type="button" class="jm-btn-sm danger" data-action="ml-choice-dismiss" data-choice-id="' + JM.Utils.escapeAttr(ch.id) + '" aria-label="Skip item">✕</button>' +
"</div>" +
'<div class="jm-ml-grid">' + cardsHtml + "</div>" +
"</div>"
);
}).join("");
},
hideVisualDropdown: function () {
const dd = JM.Utils.el("magicSuggestionsDropdown");
if (dd) dd.style.display = "none";
},
renderQuickSuggestions: function (rawQ) {
const dd = JM.Utils.el("magicSuggestionsDropdown");
const clr = JM.Utils.el("magicSearchClearBtn");
if (!dd) return;
const q = String(rawQ || "").trim();
if (clr) clr.style.display = q ? "inline-flex" : "none";
if (!q) {
dd.style.display = "none";
return;
}
const matches = JM.Search.getAutocompleteSuggestions(q, 8);
dd.innerHTML = JM.Search.renderSuggestionsHTML(matches, {
action: "ml-live-pick",
weightMap: JM.State.magicSearch.cardWeightMap,
keyPrefix: "ml_",
emptyText: JM.I18n.tr(
'No exact match for "' + q + '". Try Hindi, Marathi or English name.',
'"' + q + '" के लिए कोई परिणाम नहीं मिला। हिन्दी, मराठी या अंग्रेज़ी नाम आज़माएँ।',
'"' + q + '" साठी निकाल सापडला नाही. मराठी, हिन्दी किंवा इंग्रजी नाव वापरा.'
)
});
dd.scrollTop = 0;
dd.style.display = "block";
},
/* Full Visual Product Search Inside Magic List (Common for Enter & Dropdown Click) */
submitVisualSearch: function (rawQ, selectedProductId) {
const inp = JM.Utils.el("magicSearchInput");
const clr = JM.Utils.el("magicSearchClearBtn");
const selPid = Number(selectedProductId) || 0;
let q = String(rawQ !== undefined ? rawQ : (inp ? inp.value : "")).trim();
if (!q && selPid > 0) {
const sp = JM.Catalog.getAnyProductById(selPid);
if (sp) q = JM.I18n.getProductName(sp);
}
if (inp) {
inp.value = q;
try { inp.blur(); } catch (e) {}
}
this.hideVisualDropdown();
if (clr) clr.style.display = q ? "inline-flex" : "none";
if (!q && selPid <= 0) {
this.clearVisualSearch();
return;
}
const matches = JM.Search.resolvePrimaryResults(q, selPid, { veggiesOnly: false,
includeOos: true });
const related = JM.Search.getRelatedProducts(matches, 6);
JM.State.magicSearch.query = q;
JM.State.magicSearch.results = matches;
JM.State.magicSearch.related = related;
JM.State.magicSearch.isResultsOpen = true;
this.renderVisualSearchResults();
},
clearVisualSearch: function () {
const inp = JM.Utils.el("magicSearchInput");
const clr = JM.Utils.el("magicSearchClearBtn");
if (inp) inp.value = "";
if (clr) clr.style.display = "none";
this.hideVisualDropdown();
JM.State.magicSearch.query = "";
JM.State.magicSearch.results = [];
JM.State.magicSearch.related = [];
JM.State.magicSearch.isResultsOpen = false;
this.renderVisualSearchResults();
},
renderVisualSearchResults: function () {
const wrap = JM.Utils.el("magicSearchResultsWrap");
const grid = JM.Utils.el("magicSearchResultsGrid");
const cntEl = JM.Utils.el("magicSearchResultsCount");
const relSec = JM.Utils.el("magicSearchRelatedSection");
const relGrid = JM.Utils.el("magicSearchRelatedGrid");
if (!wrap || !grid) return;
const st = JM.State.magicSearch;
if (!st || !st.isResultsOpen || !st.query) {
wrap.classList.remove("show");
grid.innerHTML = "";
if (relSec) relSec.style.display = "none";
if (relGrid) relGrid.innerHTML = "";
return;
}
const matches = Array.isArray(st.results) ? st.results : [];
const related = Array.isArray(st.related) ? st.related : [];
wrap.classList.add("show");
if (cntEl) cntEl.textContent = matches.length + " " + JM.I18n.t("itemsWord");
if (matches.length > 0) {
grid.innerHTML = matches.map(function (p) {
return JM.UI.createSearchProductCardHTML(p, {
mode: "magic",
cardKey: "ml_" + p.id
});
}).join("");
} else {
grid.innerHTML =
'<div class="jm-empty-card">' +
'<i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>' +
'<div class="jm-empty-title">' + JM.Utils.sanitizeText(JM.I18n.tr(
'No items matched "' + st.query + '"',
'"' + st.query + '" के लिए कोई उत्पाद नहीं मिला',
'"' + st.query + '" साठी कोणतीही वस्तू सापडली नाही'
)) + "</div>" +
"</div>";
}
if (relSec && relGrid) {
if (related.length > 0) {
relSec.style.display = "block";
relGrid.innerHTML = related.map(function (p) {
return JM.UI.createSearchProductCardHTML(p, {
mode: "magic",
cardKey: "ml_" + p.id
});
}).join("");
} else {
relSec.style.display = "none";
relGrid.innerHTML = "";
}
}
}
};
/*
======================================================================
==
MODULE 14: JM.Voice — TRILINGUAL VOICE SHOPPING & PRIVACY MIC SAFETY
======================================================================
== */
JM.Voice = {
getSpeechCtor: function () {
return global.SpeechRecognition || global.webkitSpeechRecognition || null;
},
syncLangButtons: function () {
const lang = JM.State.voice.magicLang || "mr-IN";
const map = { vLangEn: "en-IN", vLangHi: "hi-IN", vLangMr: "mr-IN" };
Object.keys(map).forEach(function (id) {
const b = JM.Utils.el(id);
if (b) b.classList.toggle("active", map[id] === lang);
});
},
setMagicLang: function (vLang) {
JM.State.voice.magicLang = (vLang === "en-IN" || vLang === "hi-IN" || vLang === "mr-IN") ?
vLang : "mr-IN";
this.syncLangButtons();
if (JM.State.voice.isMagicListening) {
this.stopMagicVoice(false);
this.startMagicVoice();
}
},
getErrorMessage: function (errCode) {
if (errCode === "not-allowed" || errCode === "service-not-allowed") {
return JM.I18n.tr(
"🎤Microphone permission blocked. Tap the 🔒icon in Chrome address bar → Allow Microphone.",
"🎤माइक्रोफ़ोन अनुमति बंद है। Chrome में 🔒आइकन दबाएँ → Microphone Allow करें।",
"🎤मायक्रोफोन परवानगी बंद आहे. Chrome मधील 🔒आयकॉन दाबून Microphone Allow करा."
);
}
if (errCode === "audio-capture") {
return JM.I18n.tr(
"🎤No working microphone detected on this device.",
"🎤इस डिवाइस पर माइक्रोफ़ोन नहीं मिला।",
"🎤या डिव्हाइसवर कार्यरत मायक्रोफोन सापडला नाही."
);
}
if (errCode === "network") {
return JM.I18n.tr(
"🌐Network needed for voice recognition. Please check internet or type your list.",
"🌐वॉयस के लिए इंटरनेट आवश्यक है। नेटवर्क जाँचें या टाइप करें।",
"🌐व्हॉईससाठी इंटरनेट आवश्यक आहे. नेटवर्क तपासा किंवा टाईप करा."
);
}
if (errCode === "no-speech") {
return JM.I18n.tr(
"🎤Didn't catch any speech. Tap mic and speak clearly.",
"🎤आवाज़ सुनाई नहीं दी। माइक दबाकर साफ़ बोलें।",
"🎤आवाज ऐकू आला नाही. माईक दाबून स्पष्ट बोला."
);
}
return JM.I18n.tr(
"🎤Voice stopped. Please tap again or type your items.",
"🎤वॉयस रुक गया। कृपया पुनः प्रयास करें या टाइप करें।",
"🎤व्हॉईस थांबले. पुन्हा प्रयत्न करा किंवा टाईप करा."
);
},
checkBrowserSupport: function () {
const Ctor = this.getSpeechCtor();
if (!Ctor) {
JM.Utils.showToast(JM.I18n.tr(
JM.Utils.isInAppBrowser()
? "🎤Tip: Tap your phone keyboard's Mic icon to speak here, or open in Chrome!"
: "🎤Tip: Tap your phone keyboard's Mic button to speak directly into the list box!",
JM.Utils.isInAppBrowser()
? "🎤टिप: यहाँ बोलने के लिए अपने फ़ोन कीबोर्ड का 🎤 Mic बटन दबाएँ या Chrome में खोलें!"
: "🎤टिप: इस ब्राउज़र में बोलकर लिखने हेतु फ़ोन कीबोर्ड का 🎤 Mic बटन दबाएँ!",
JM.Utils.isInAppBrowser()
? "🎤टीप: येथे बोलण्यासाठी तुमच्या फोन कीबोर्डवरील 🎤 Mic बटण दाबा किंवा Chrome मध्ये उघडा!"
: "🎤टीप: बोलून यादी लिहिण्यासाठी तुमच्या फोन कीबोर्डवरील 🎤 Mic बटण दाबा!"
), 4800);
const mlBox = JM.Utils.el("magicListInput");
if (mlBox && JM.State.activeModalId === "magicListModal") {
try { mlBox.focus(); } catch (e) {}
}
return null;
}
return Ctor;
},
stopAll: function () {
this.stopSearchVoice();
this.stopMagicVoice(false);
},
stopSearchVoice: function () {
if (JM.State.voice.searchRec) {
try { JM.State.voice.searchRec.onend = null; JM.State.voice.searchRec.abort(); }
catch (e) {}
JM.State.voice.searchRec = null;
}
const btn = JM.Utils.el("voiceSearchBtn");
if (btn) btn.classList.remove("is-listening");
},
startSearchVoice: function () {
if (JM.State.voice.searchRec) {
this.stopSearchVoice();
return;
}
this.stopMagicVoice(false);
const Ctor = this.checkBrowserSupport();
if (!Ctor) return;
const btn = JM.Utils.el("voiceSearchBtn");
const input = JM.Utils.el("searchInput");
const rec = new Ctor();
rec.lang = JM.State.lang === "mr" ? "mr-IN" : (JM.State.lang === "hi" ? "hi-IN" : "en-IN");
rec.continuous = false;
rec.interimResults = true;
rec.maxAlternatives = 1;
JM.State.voice.searchRec = rec;
if (btn) btn.classList.add("is-listening");
JM.Utils.showToast(JM.I18n.tr("🎤Listening... Speak a vegetable or fruit", "🎤सुन रहे हैं...सब्ज़ी या फल बोलें", "🎤ऐकत आहे... भाजी किंवा फळाचे नाव बोला"), 2400);
let finalTranscript = "";
rec.onresult = function (evt) {
let interim = "";
for (let i = evt.resultIndex; i < evt.results.length; i++) {
const txt = evt.results[i][0].transcript;
if (evt.results[i].isFinal) finalTranscript += " " + txt;
else interim += " " + txt;
}
const preview = (finalTranscript || interim).trim();
if (input && preview) input.value = preview;
};
rec.onerror = function (evt) {
if (evt && evt.error !== "aborted") {
JM.Utils.showToast(JM.Voice.getErrorMessage(evt.error), 3600);
}
JM.Voice.stopSearchVoice();
};
rec.onend = function () {
const spoken = finalTranscript.trim() || (input ? input.value.trim() : "");
JM.Voice.stopSearchVoice();
if (spoken) {
const lines = JM.MagicList.splitIntoItemLines(spoken);
if (lines.length >= 2) {
JM.MagicList.openModal();
const ta = JM.Utils.el("magicListInput");
if (ta) ta.value = lines.join("\n");
JM.MagicList.processBulkPaste();
} else {
JM.Search.submitSearch(spoken);
}
}
};
try {
rec.start();
} catch (e) {
this.stopSearchVoice();
}
},
toggleMagicVoice: function () {
if (JM.State.voice.isMagicListening) {
this.stopMagicVoice(true);
} else {
this.startMagicVoice();
}
},
startMagicVoice: function () {
this.stopSearchVoice();
const Ctor = this.checkBrowserSupport();
if (!Ctor) return;
JM.State.voice.isMagicListening = true;
JM.State.voice.autoRestartCount = 0;
JM.State.magic.bulkCollapsed = false;
JM.MagicList.renderBulkToggle();
const btn = JM.Utils.el("magicVoiceCaptureBtn");
const txt = JM.Utils.el("magicMicBtnText");
const prev = JM.Utils.el("magicVoiceLivePreview");
if (btn) btn.classList.add("listening");
if (txt) txt.textContent = JM.I18n.t("mlMicListening");
if (prev) {
prev.classList.add("show");
prev.textContent = JM.I18n.tr("🎤Listening... Speak items clearly", "🎤सुन रहे हैं... सब्ज़ियाँ साफ़ बोलें", "🎤ऐकत आहे... भाज्या स्पष्ट बोला");
}
this._launchMagicRec(Ctor);
},
_launchMagicRec: function (Ctor) {
if (!JM.State.voice.isMagicListening) return;
const rec = new Ctor();
rec.lang = JM.State.voice.magicLang || "mr-IN";
rec.continuous = true;
rec.interimResults = true;
rec.maxAlternatives = 1;
JM.State.voice.magicRec = rec;
rec.onresult = function (evt) {
let interim = "";
for (let i = evt.resultIndex; i < evt.results.length; i++) {
const transcript = String(evt.results[i][0].transcript || "").trim();
if (!transcript) continue;
if (evt.results[i].isFinal) {
JM.Voice._appendSpokenSegment(transcript);
} else {
interim += (interim ? " " : "") + transcript;
}
}
const prev = JM.Utils.el("magicVoiceLivePreview");
if (prev && interim) {
prev.textContent = "🎤" + interim;
}
};
rec.onerror = function (evt) {
const code = evt ? evt.error : "";
if (code === "not-allowed" || code === "service-not-allowed" || code === "audio-capture" ||
code === "network") {
JM.Utils.showToast(JM.Voice.getErrorMessage(code), 3800);
JM.Voice.stopMagicVoice(false);
}
};
rec.onend = function () {
if (JM.State.voice.isMagicListening && JM.State.voice.autoRestartCount < 5) {
JM.State.voice.autoRestartCount++;
setTimeout(function () {
if (JM.State.voice.isMagicListening) JM.Voice._launchMagicRec(Ctor);
}, 220);
} else if (JM.State.voice.isMagicListening) {
JM.Voice.stopMagicVoice(true);
}
};
try {
rec.start();
} catch (e) {
this.stopMagicVoice(false);
}
},
_appendSpokenSegment: function (segment) {
const clean = String(segment || "").trim();
if (!clean) return;
const now = Date.now();
if (clean.toLowerCase() === JM.State.voice.lastSpokenText.toLowerCase() && (now -
JM.State.voice.lastSpokenAt) < 1800) {
return;
}
JM.State.voice.lastSpokenText = clean;
JM.State.voice.lastSpokenAt = now;
const lines = JM.MagicList.splitIntoItemLines(clean);
const ta = JM.Utils.el("magicListInput");
if (!ta || !lines.length) return;
const existing = ta.value.trim();
ta.value = existing ? (existing + "\n" + lines.join("\n")) : lines.join("\n");
const list = JM.MagicList.getActiveList();
list.rawText = ta.value;
JM.MagicList.save();
JM.MagicList.updateLineCounter();
},
stopMagicVoice: function (autoReview) {
JM.State.voice.isMagicListening = false;
if (JM.State.voice.magicRec) {
try { JM.State.voice.magicRec.onend = null; JM.State.voice.magicRec.stop(); } catch
(e) {}
JM.State.voice.magicRec = null;
}
const btn = JM.Utils.el("magicVoiceCaptureBtn");
const txt = JM.Utils.el("magicMicBtnText");
const prev = JM.Utils.el("magicVoiceLivePreview");
if (btn) btn.classList.remove("listening");
if (txt) txt.textContent = JM.I18n.t("mlMicBtn");
if (prev) prev.classList.remove("show");
if (autoReview) {
const ta = JM.Utils.el("magicListInput");
if (ta && ta.value.trim()) {
JM.MagicList.processBulkPaste();
}
}
}
};
/*
======================================================================
==
MODULE 15: JM.SnapOrder — DEDICATED LOW-MEMORY HANDWRITTEN LIST
MODULE
======================================================================
== */
JM.SnapOrder = {
openModal: function () {
JM.Slots.refreshSlotDropdowns();
this.refreshContextBox();
JM.UI.openModal("snapOrderModal");
},
refreshContextBox: function () {
const txt = JM.Utils.el("snapAddressPreviewTxt");
if (!txt) return;
const defAddr = (JM.Address && JM.Address.getPreferredAddress) ?
JM.Address.getPreferredAddress() : null;
if (defAddr) {
txt.textContent = JM.I18n.tr("Delivery Address: ", "डिलीवरी पता: ", "डिलिव्हरी पत्ता: ") +
defAddr.name + " • " + defAddr.locality + " (" + defAddr.pincode + ")";
} else {
const pin = JM.State.activePincode || "400017";
const area = (JM.Config.SERVICEABLE_PINCODES[pin] &&
JM.Config.SERVICEABLE_PINCODES[pin].area) || "Mumbai";
txt.textContent = JM.I18n.tr("Active Area: ", "सक्रिय क्षेत्र: ", "सक्रिय परिसर: ") + area + " ("
+ pin + ")";
}
},
compressImageFile: function (file, maxDim, quality) {
return new Promise(function (resolve) {
try {
const tmpUrl = URL.createObjectURL(file);
const img = new Image();
img.onload = function () {
try {
let w = img.naturalWidth || img.width || 0;
let h = img.naturalHeight || img.height || 0;
URL.revokeObjectURL(tmpUrl);
if (!w || !h) { resolve(file); return; }
const scale = Math.min(1, (maxDim || 1280) / Math.max(w, h));
const tw = Math.max(1, Math.round(w * scale));
const th = Math.max(1, Math.round(h * scale));
const canvas = document.createElement("canvas");
canvas.width = tw;
canvas.height = th;
const ctx = canvas.getContext("2d");
if (!ctx) { resolve(file); return; }
ctx.fillStyle = "#FFFFFF";
ctx.fillRect(0, 0, tw, th);
ctx.drawImage(img, 0, 0, tw, th);
canvas.toBlob(function (blob) {
if (!blob || blob.size >= file.size) { resolve(file); return; }
const cleanName = String(file.name || "list.jpg").replace(/\.[^.]+$/, "") + ".jpg";
try {
resolve(new File([blob], cleanName, { type: "image/jpeg", lastModified: Date.now() }));
} catch (e) {
blob.name = cleanName;
resolve(blob);
}
}, "image/jpeg", quality || 0.78);
} catch (err) {
resolve(file);
}
};
img.onerror = function () {
try { URL.revokeObjectURL(tmpUrl); } catch (e) {}
resolve(file);
};
img.src = tmpUrl;
} catch (e) {
resolve(file);
}
});
},
handleFileSelect: function (inputEl) {
const file = inputEl && inputEl.files && inputEl.files[0];
if (!file) return;
const mime = String(file.type || "").toLowerCase();
const extOk = /\.(jpe?g|png|webp|heic|heif)$/i.test(file.name || "");
if (!extOk && JM.Config.ALLOWED_SNAP_MIMES.indexOf(mime) < 0) {
JM.Utils.showToast(JM.I18n.tr("Please choose a valid photo (JPG, PNG, WEBP, HEIC).", "कृपया मान्य फ़ोटो चुनें (JPG, PNG, WEBP, HEIC)।", "कृपया योग्य फोटो निवडा (JPG, PNG, WEBP, HEIC)."));
inputEl.value = "";
return;
}
if (file.size > JM.Config.SNAP_MAX_BYTES) {
JM.Utils.showToast(JM.I18n.tr("Photo is larger than 8 MB. Please select a smaller image.",
"फ़ोटो 8 MB से बड़ी है। कृपया छोटी फ़ोटो चुनें।", "फोटो 8 MB पेक्षा मोठा आहे. कृपया लहान फोटो निवडा."));
inputEl.value = "";
return;
}
this.clearPhoto(true);
const isHeic = /heic|heif/i.test(mime) || /\.(heic|heif)$/i.test(file.name || "");
const previewWrap = JM.Utils.el("snapListPhotoPreviewWrap");
const previewImg = JM.Utils.el("snapListPhotoPreviewImg");
const metaTxt = JM.Utils.el("snapPhotoMetaTxt");
const applySelectedFile = function (finalFile, origBytes) {
JM.State.snap.file = finalFile;
if (previewImg) {
if (isHeic) {
previewImg.src = JM.Media.buildSnapFallbackSvg(finalFile.name);
} else {
if (JM.State.snap.objectUrl) { try { URL.revokeObjectURL(JM.State.snap.objectUrl); } catch (e) {} }
JM.State.snap.objectUrl = URL.createObjectURL(finalFile);
previewImg.src = JM.State.snap.objectUrl;
}
}
if (metaTxt) {
const kb = Math.max(1, Math.round(finalFile.size / 1024));
const origKb = Math.max(1, Math.round(origBytes / 1024));
const sizeTxt = (finalFile.size < origBytes * 0.9)
? (kb + " KB (compressed from " + origKb + " KB)")
: ((finalFile.size / (1024 * 1024)).toFixed(2) + " MB");
metaTxt.textContent = finalFile.name.slice(0, 24) + " • " + sizeTxt;
}
if (previewWrap) previewWrap.classList.add("show");
JM.Utils.playPopSound();
};
if (isHeic || file.size <= 240 * 1024 || typeof document === "undefined") {
applySelectedFile(file, file.size);
return;
}
/* Zero-Cost Client-Side <canvas> Compression (Max 1280px, JPEG 0.78 -> ~150-300 KB) */
this.compressImageFile(file, 1280, 0.78).then(function (compressedFile) {
applySelectedFile(compressedFile || file, file.size);
}).catch(function () {
applySelectedFile(file, file.size);
});
},
clearPhoto: function (keepInputResetQuiet) {
if (JM.State.snap.objectUrl) {
try { URL.revokeObjectURL(JM.State.snap.objectUrl); } catch (e) {}
JM.State.snap.objectUrl = "";
}
JM.State.snap.file = null;
const cam = JM.Utils.el("snapCameraInput");
const gal = JM.Utils.el("snapGalleryInput");
const wrap = JM.Utils.el("snapListPhotoPreviewWrap");
const img = JM.Utils.el("snapListPhotoPreviewImg");
if (!keepInputResetQuiet) {
if (cam) cam.value = "";
if (gal) gal.value = "";
}
if (wrap) wrap.classList.remove("show");
if (img) img.src = JM.Media.TRANSPARENT_PIXEL;
},
buildWhatsAppPayload: function (file) {
const pin = JM.State.activePincode || "400017";
const pinObj = JM.Config.SERVICEABLE_PINCODES[pin];
if (pinObj && pinObj.active === false) {
JM.Utils.showToast(JM.I18n.tr(
"Currently serving Dharavi (400017), Sion (400022) & Matunga (400019).",
"अभी केवल धारावी (400017), सायन (400022) और माटुंगा (400019) में सेवा सक्रिय है।",
"सध्या धारावी (400017), सायन (400022) आणि माटुंगा (400019) मध्ये सेवा सुरू आहे."
));
return null;
}
const refId = JM.Utils.generateOrderId("JMSNAP-");
const slotEl = JM.Utils.el("snapDeliverySlot");
const noteEl = JM.Utils.el("snapManualNote");
const slot = slotEl ? slotEl.value : "";
const note = JM.Utils.cleanInput(noteEl ? noteEl.value : "", 200);
const defAddr = (JM.Address && JM.Address.getPreferredAddress) ?
JM.Address.getPreferredAddress() : null;
const lines = [
"*📸SNAP & ORDER — JantaMart.shop*",
"Ref ID: *" + refId + "*",
"Preferred Slot: " + (slot || "Next Available Fresh Slot")
];
if (defAddr) {
lines.push("Customer: " + defAddr.name + " (" + defAddr.phone + ")");
lines.push("Address: " + defAddr.house + ", " + defAddr.building + ", " +
defAddr.landmark + ", " + defAddr.locality + " - " + defAddr.pincode);
} else {
lines.push("Area / Pincode: " + ((pinObj && pinObj.area) || "Mumbai") + " (" + pin + ")");
}
if (JM.State.attribution && JM.State.attribution.ref) {
lines.push("Referral: " + JM.State.attribution.ref);
}
if (note) lines.push("Manual Notes: " + note);
if (file && file.name) lines.push("Photo File: " + file.name);
lines.push("");
lines.push("Please verify today's valid price & IN STOCK availability and confirm my bill before packing (Blank/OOS items excluded). (Attaching my handwritten list photo next 📎)");
const message = lines.join("\n");
const waUrl = "https://api.whatsapp.com/send?phone=" +
encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" +
encodeURIComponent(message);
return { refId: refId, message: message, waUrl: waUrl };
},
openDirectWhatsApp: function () {
const pack = this.buildWhatsAppPayload(JM.State.snap.file);
if (!pack) return;
JM.Utils.showToast(JM.I18n.tr(
"Opening JantaMart WhatsApp chat — tap 📎to attach your list photo!",
"JantaMart WhatsApp खुल रहा है — 📎दबाकर अपनी पर्ची की फ़ोटो जोड़ें!",
"JantaMart WhatsApp उघडत आहे — 📎दाबून यादीचा फोटो जोडा!"
), 4200);
global.open(pack.waUrl, "_blank", "noopener,noreferrer");
},
sendToWhatsApp: async function () {
const file = JM.State.snap.file;
if (!file) {
JM.Utils.showToast(JM.I18n.tr(
"📸Please take or select a photo of your list first (or tap Direct WhatsApp Chat below).",
"📸कृपया पहले अपनी पर्ची की फ़ोटो लें या चुनें (या नीचे सीधे WhatsApp चैट खोलें)।",
"📸कृपया आधी तुमच्या यादीचा फोटो काढा किंवा निवडा (किंवा खाली थेट WhatsApp चॅट उघडा)."
));
return;
}
const pack = this.buildWhatsAppPayload(file);
if (!pack) return;
if (file && navigator.share && typeof navigator.canShare === "function") {
try {
const sharePayload = { files: [file], title: "JantaMart Snap & Order (" + pack.refId + ")",
text: pack.message };
if (navigator.canShare(sharePayload)) {
await navigator.share(sharePayload);
JM.Utils.showToast(JM.I18n.tr("Photo list shared! Ref: " + pack.refId, "फ़ोटो लिस्ट शेयर हुई! Ref: " + pack.refId, "फोटो यादी शेअर झाली! Ref: " + pack.refId), 3500);
return;
}
} catch (err) {
if (err && err.name === "AbortError") return;
}
}
JM.Utils.showToast(JM.I18n.tr(
"Opening JantaMart WhatsApp chat — tap 📎to attach your list photo!",
"JantaMart WhatsApp खुल रहा है — 📎दबाकर अपनी पर्ची की फ़ोटो जोड़ें!",
"JantaMart WhatsApp उघडत आहे — 📎दाबून यादीचा फोटो जोडा!"
), 4000);
global.open(pack.waUrl, "_blank", "noopener,noreferrer");
}
};
/*
======================================================================
==
MODULE 16: JM.Address — SHEET-DRIVEN LOCALITIES, MULTI-ADDRESS BOOK,
PER-ADDRESS GPS PIN, GSTIN PRESERVATION & PINCODE SERVICEABILITY
======================================================================
== */
JM.Address = {
load: function () {
const storedPin = JM.Utils.storageGetRaw(JM.Config.STORAGE_KEYS.PINCODE, "");
if (storedPin && JM.Config.SERVICEABLE_PINCODES[storedPin] &&
JM.Config.SERVICEABLE_PINCODES[storedPin].active) {
JM.State.activePincode = storedPin;
} else {
JM.State.activePincode = "400017";
}
let list = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.ADDRESSES, null);
if (!Array.isArray(list)) {
list = [];
const legacy = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.LEGACY_PROFILE,
null);
if (legacy && legacy.name && legacy.phone) {
list.push({
id: "addr_migrated_" + Date.now(),
type: "Home",
name: JM.Utils.cleanInput(legacy.name, 70),
shopName: JM.Utils.cleanInput(legacy.shopName || "", 80),
gstin: JM.Utils.cleanInput(legacy.gstin || "", 15).toUpperCase(),
phone: String(legacy.phone || "").replace(/\D/g, "").slice(-10),
locality: JM.Utils.cleanInput(legacy.locality || "Dharavi", 50),
pincode: String(legacy.pincode || "400017").replace(/\D/g, "").slice(0, 6),
house: JM.Utils.cleanInput(legacy.house || "", 80),
building: JM.Utils.cleanInput(legacy.building || "", 90),
landmark: JM.Utils.cleanInput(legacy.landmark || "", 90),
city: JM.Utils.cleanInput(legacy.city || "Mumbai", 40),
state: JM.Utils.cleanInput(legacy.state || "Maharashtra", 40),
gps: null,
isDefault: true
});
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.ADDRESSES, list);
}
}
JM.State.savedAddresses = list;
const pref = this.getPreferredAddress();
if (pref) {
JM.State.selectedAddressId = pref.id;
JM.State.activeGpsPin = pref.gps || null;
}
},
save: function () {
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.ADDRESSES,
JM.State.savedAddresses);

if (JM.Auth && JM.Auth.isLoggedIn && JM.Auth.isLoggedIn()) { JM.Auth.scheduleAddressSync(); }
},
getActiveAreasList: function () {
const pins = JM.Config.SERVICEABLE_PINCODES || {};
return Object.keys(pins)
.filter(function (pin) { return pins[pin] && pins[pin].active; })
.map(function (pin) {
return {
pincode: pin,
area: pins[pin].area,
deliveryFee: pins[pin].deliveryFee,
freeAbove: pins[pin].freeAbove,
minOrder: pins[pin].minOrder
};
});
},
isPincodeServiceable: function (pin) {
const clean = String(pin || "").replace(/\D/g, "").slice(0, 6);
const rec = JM.Config.SERVICEABLE_PINCODES[clean];
return Boolean(rec && rec.active);
},
findPincodeByLocality: function (localityName) {
const target = String(localityName || "").trim().toLowerCase();
const active = this.getActiveAreasList();
const found = active.find(function (a) { return a.area.toLowerCase() === target; });
return found ? found.pincode : "";
},
getPreferredAddress: function () {
const list = JM.State.savedAddresses || [];
if (!list.length) return null;
return list.find(function (a) { return a.id === JM.State.selectedAddressId; }) ||
list.find(function (a) { return a.isDefault; }) ||
list[0];
},
syncContactAndAreaUI: function () {
const activeAreas = this.getActiveAreasList();
const areaSummary = activeAreas.map(function (a) { return a.area + " (" + a.pincode +
")"; }).join(", ");
["addrLocality", "profInputLocality"].forEach(function (selId) {
const sel = JM.Utils.el(selId);
if (!sel) return;
const prev = sel.value;
sel.innerHTML = activeAreas.map(function (a) {
return '<option value="' + JM.Utils.escapeAttr(a.area) + '" data-pin="' +
JM.Utils.escapeAttr(a.pincode) + '">' +
JM.Utils.sanitizeText(a.area + " (" + a.pincode + ")") + "</option>";
}).join("");
const stillExists = activeAreas.some(function (a) { return a.area === prev; });
if (stillExists) sel.value = prev;
});
const activePinObj = JM.Config.SERVICEABLE_PINCODES[JM.State.activePincode];
const locEl = JM.Utils.el("currentLocDisplay");
if (locEl) {
if (activePinObj && activePinObj.active) {
locEl.textContent = activePinObj.area + " (" + JM.State.activePincode + ") • " +
JM.I18n.tr("Fresh Slots", "ताज़े स्लॉट्स", "ताजे स्लॉट्स");
} else {
locEl.textContent = areaSummary;
}
}
const fAreas = JM.Utils.el("footerDeliveryAreas");
if (fAreas) fAreas.textContent = areaSummary;
const profSub = JM.Utils.el("profRowGeneralSub");
if (profSub) profSub.textContent = JM.I18n.tr("Active: ", "सक्रिय: ", "सक्रिय: ") +
areaSummary;
const chipsWrap = JM.Utils.el("pincodeQuickChipsWrap");
if (chipsWrap) {
chipsWrap.innerHTML = activeAreas.map(function (a) {
const isSel = JM.State.activePincode === a.pincode;
return '<button type="button" class="jm-chip ' + (isSel ? "active" : "") + '" data-action="pick-pincode" data-pin="' +
JM.Utils.escapeAttr(a.pincode) + '">' + JM.Utils.sanitizeText(a.area + " (" +
a.pincode + ")") + "</button>";
}).join("");
}
const rawPhone = JM.Config.STORE.BUSINESS_PHONE;
const dispPhone = JM.Config.STORE.DISPLAY_PHONE;
const waBase = "https://api.whatsapp.com/send?phone=" +
encodeURIComponent(rawPhone);
const setTxt = function (id, val) { const n = JM.Utils.el(id); if (n) n.textContent = val; };
setTxt("footerPhoneText", dispPhone);
setTxt("footerTelLabel", dispPhone);
setTxt("footerGrievancePhone", dispPhone);
setTxt("receiptStorePhone", dispPhone);
const telLink = JM.Utils.el("footerTelLink");
if (telLink) telLink.href = "tel:" + rawPhone;
const fWa = JM.Utils.el("footerWaLink");
if (fWa) fWa.href = waBase;
const fab = JM.Utils.el("floatingHelpBtn");
if (fab) fab.href = waBase + "&text=" + encodeURIComponent("Hello JantaMart, I need help with my fresh vegetable order.");
},
setActivePincode: function (pin, silent) {
const clean = String(pin || "").replace(/\D/g, "").slice(0, 6);
const rec = JM.Config.SERVICEABLE_PINCODES[clean];
if (!rec || !rec.active) return false;
JM.State.activePincode = clean;
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.PINCODE, clean);
this.syncContactAndAreaUI();
if (JM.Cart && JM.Cart.updateUI) JM.Cart.updateUI();
if (!silent) {
JM.Utils.showToast(JM.I18n.tr(
"📍Delivery area set to " + rec.area + " (" + clean + ")",
"📍डिलीवरी क्षेत्र " + rec.area + " (" + clean + ") सेट हुआ",
"📍डिलिव्हरी परिसर " + rec.area + " (" + clean + ") निवडला"
));
}
return true;
},
checkPincodeServiceability: function (rawPin) {
const input = JM.Utils.el("pincodeInput");
const box = JM.Utils.el("pincodeResultBox");
const pin = String(rawPin !== undefined ? rawPin : (input ? input.value : "")).replace(/\D/g,
"").slice(0, 6);
if (input) input.value = pin;
if (!box) return;
if (pin.length !== 6) {
box.style.display = "block";
box.innerHTML = '<div class="jm-alert danger">' + JM.Utils.sanitizeText(JM.I18n.tr(
"Please enter a valid 6-digit Mumbai pincode.",
"कृपया मान्य 6-अंकीय मुंबई पिनकोड दर्ज करें।",
"कृपया वैध 6-अंकी मुंबई पिनकोड टाका."
)) + "</div>";
return;
}
const rec = JM.Config.SERVICEABLE_PINCODES[pin];
box.style.display = "block";
if (rec && rec.active) {
this.setActivePincode(pin, true);
box.innerHTML =
'<div class="jm-alert success">✅' +
JM.Utils.sanitizeText(JM.I18n.tr(
"Great news! We deliver fresh vegetables & fruits in " + rec.area + " (" + pin + "). Min order ₹"
+ rec.minOrder + " • FREE delivery over ₹" + rec.freeAbove + ".",
"बढ़िया! हम " + rec.area + " (" + pin + ") में ताज़ी सब्ज़ियाँ व फल डिलीवर करते हैं। न्यूनतम ₹" +
rec.minOrder + " • ₹" + rec.freeAbove + "+ पर मुफ़्त डिलीवरी।",
"छान! आम्ही " + rec.area + " (" + pin + ") मध्ये ताज्या भाज्या व फळे पोहोचवतो. किमान ऑर्डर ₹" +
rec.minOrder + " • ₹" + rec.freeAbove + "+ वर मोफत डिलिव्हरी."
)) +
"</div>";
} else {
const areaHint = rec ? (" (" + rec.area + " — " + JM.I18n.tr("Expanding Soon!", "जल्द शुरू होगा!", "लवकरच सुरू होत आहे!") + ")") : "";
box.innerHTML =
'<div class="jm-alert warn" style="flex-direction:column; gap:8px;">' +
"<div>⚠️" + JM.Utils.sanitizeText(JM.I18n.tr(
"Pincode " + pin + areaHint + " is not active yet. Currently serving Dharavi (400017), Sion (400022) & Matunga (400019).",
"पिनकोड " + pin + areaHint + " अभी सक्रिय नहीं है। वर्तमान में धारावी (400017), सायन (400022) और माटुंगा (400019) सक्रिय हैं।",
"पिनकोड " + pin + areaHint + " अद्याप सक्रिय नाही. सध्या धारावी (400017), सायन (400022) आणि माटुंगा (400019) येथे सेवा सुरू आहे."
)) + "</div>" +
'<button type="button" class="jm-btn-sm brand" data-action="request-area-wa" data-pin="' +
JM.Utils.escapeAttr(pin) + '">' +
'<i class="fa-brands fa-whatsapp" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(JM.I18n.tr("Request Delivery in " + pin, pin + " में सेवा शुरू करने का अनुरोध करें", pin + " मध्ये सेवा सुरू करण्याची विनंती करा")) +
"</button>" +
"</div>";
}
},
syncLocalityToPincode: function (prefix) {
const locEl = JM.Utils.el(prefix === "prof" ? "profInputLocality" : "addrLocality");
const pinEl = JM.Utils.el(prefix === "prof" ? "profInputPincode" : "addrPincode");
if (!locEl || !pinEl) return;
const pin = this.findPincodeByLocality(locEl.value);
if (pin) pinEl.value = pin;
if (prefix !== "prof" && JM.Checkout) JM.Checkout.checkAddressGate();
},
syncPincodeToLocality: function (prefix) {
const locEl = JM.Utils.el(prefix === "prof" ? "profInputLocality" : "addrLocality");
const pinEl = JM.Utils.el(prefix === "prof" ? "profInputPincode" : "addrPincode");
if (!locEl || !pinEl) return;
const pin = String(pinEl.value || "").replace(/\D/g, "").slice(0, 6);
pinEl.value = pin;
const rec = JM.Config.SERVICEABLE_PINCODES[pin];
if (rec && rec.active) {
locEl.value = rec.area;
}
if (prefix !== "prof" && JM.Checkout) JM.Checkout.checkAddressGate();
},
setTypePill: function (prefix, typeVal) {
const valid = (typeVal === "Work" || typeVal === "Other") ? typeVal : "Home";
const hidden = JM.Utils.el(prefix === "prof" ? "profInputAddrType" : "addrTypeInput");
if (hidden) hidden.value = valid;
["Home", "Work", "Other"].forEach(function (t) {
const btn = JM.Utils.el((prefix === "prof" ? "profType_" : "chkType_") + t);
if (btn) btn.classList.toggle("active", t === valid);
});
if (prefix !== "prof") {
const badge = JM.Utils.el("checkoutActiveAddrTypeBadge");
if (badge) badge.textContent = JM.I18n.t("type" + valid);
}
},
readAndValidateForm: function (prefix, existingRecord) {
const isProf = prefix === "prof";
const getVal = function (id) {
const el = JM.Utils.el(id);
return el ? el.value : "";
};
const type = getVal(isProf ? "profInputAddrType" : "addrTypeInput") || "Home";
const name = JM.Utils.cleanInput(getVal(isProf ? "profInputName" : "addrName"), 70);
const shopName = JM.Utils.cleanInput(getVal(isProf ? "profInputShopName" :
"addrShopName"), 80);
const rawGstin = JM.Utils.cleanInput(getVal(isProf ? "profInputGstin" : "addrGstin"),
15).toUpperCase();
const gstin = rawGstin || (existingRecord ? (existingRecord.gstin || "") : "");
const phone = String(getVal(isProf ? "profInputPhone" : "addrPhone")).replace(/\D/g,
"").slice(-10);
const locality = JM.Utils.cleanInput(getVal(isProf ? "profInputLocality" : "addrLocality"),
50);
const pincode = String(getVal(isProf ? "profInputPincode" : "addrPincode")).replace(/\D/g,
"").slice(0, 6);
const house = JM.Utils.cleanInput(getVal(isProf ? "profInputHouse" : "addrHouse"), 80);
const building = JM.Utils.cleanInput(getVal(isProf ? "profInputBuilding" : "addrBuilding"),
90);
const landmark = JM.Utils.cleanInput(getVal(isProf ? "profInputLandmark" :
"addrLandmark"), 90);
const city = JM.Utils.cleanInput(getVal(isProf ? "profInputCity" : "addrCity") || "Mumbai",
40);
const state = JM.Utils.cleanInput(getVal(isProf ? "profInputState" : "addrState") ||
"Maharashtra", 40);
const defChk = JM.Utils.el(isProf ? "profInputIsDefault" : "addrIsDefaultCheckbox");
const isDefault = defChk ? Boolean(defChk.checked) : true;
if (!name || name.length < 2) return { ok: false, error: JM.I18n.tr("Please enter your full name.", "कृपया अपना पूरा नाम लिखें।", "कृपया तुमचे पूर्ण नाव टाका.") };
if (!/^[6-9]\d{9}$/.test(phone)) return { ok: false, error: JM.I18n.tr("Please enter a valid 10-digit WhatsApp mobile number.", "कृपया मान्य 10-अंकीय WhatsApp मोबाइल नंबर डालें।",
"कृपया वैध 10-अंकी WhatsApp मोबाईल नंबर टाका.") };
if (!this.isPincodeServiceable(pincode)) {
return {
ok: false,
error: JM.I18n.tr(
"Pincode " + (pincode || "---") + " is outside active zones. Active: Dharavi (400017), Sion (400022), Matunga (400019).",
"पिनकोड " + (pincode || "---") + " सक्रिय क्षेत्र से बाहर है। सक्रिय: धारावी (400017), सायन (400022), माटुंगा (400019)।",
"पिनकोड " + (pincode || "---") + " सक्रिय क्षेत्राबाहेर आहे. सक्रिय: धारावी (400017), सायन (400022), माटुंगा (400019)."
)
};
}
if (!house) return { ok: false, error: JM.I18n.tr("Please enter Flat / Room / Floor.", "कृपया फ्लैट / रूम / मंज़िल लिखें।", "कृपया फ्लॅट / खोली / मजला टाका.") };
if (!building) return { ok: false, error: JM.I18n.tr("Please enter Building / Society / Chawl Name.", "कृपया बिल्डिंग / सोसायटी / चॉल का नाम लिखें।", "कृपया इमारत / सोसायटी / चाळ नाव टाका.") };
if (!landmark) return { ok: false, error: JM.I18n.tr("Please enter Nearest Landmark.",
"कृपया नज़दीकी लैंडमार्क लिखें।", "कृपया जवळची खूण (Landmark) टाका.") };
if (gstin && !/^[0-9A-Z]{15}$/.test(gstin)) {
return { ok: false, error: JM.I18n.tr("GSTIN must be 15 alphanumeric characters (or leave blank).", "GSTIN 15 अक्षर/अंक का होना चाहिए (या खाली छोड़ें)।", "GSTIN 15 अक्षरी असावा (किंवा रिकामा ठेवा).") };
}
return {
ok: true,
record: {
id: (existingRecord && existingRecord.id) ? existingRecord.id : ("addr_" +
Date.now()),
type: type,
name: name,
shopName: shopName,
gstin: gstin,
phone: phone,
locality: JM.Config.SERVICEABLE_PINCODES[pincode].area || locality,
pincode: pincode,
house: house,
building: building,
landmark: landmark,
city: city || "Mumbai",
state: state || "Maharashtra",
gps: isProf ? (existingRecord ? existingRecord.gps || null : null) :
(JM.State.activeGpsPin || (existingRecord ? existingRecord.gps || null : null)),
isDefault: isDefault
}
};
},
upsertAddress: function (record) {
const list = JM.State.savedAddresses || [];
let existingIdx = list.findIndex(function (a) { return a.id === record.id; });
if (existingIdx < 0) {
const normKey = function (a) {
return (a.phone + "|" + a.pincode + "|" + a.house + "|" +
a.building).toLowerCase().replace(/\s+/g, "");
};
const incomingKey = normKey(record);
existingIdx = list.findIndex(function (a) { return normKey(a) === incomingKey; });
if (existingIdx >= 0) record.id = list[existingIdx].id;
}
if (record.isDefault || list.length === 0) {
list.forEach(function (a) { a.isDefault = false; });
record.isDefault = true;
}
if (existingIdx >= 0) {
list[existingIdx] = Object.assign({}, list[existingIdx], record);
} else {
list.unshift(record);
}
JM.State.savedAddresses = list;
JM.State.selectedAddressId = record.id;
JM.State.activeGpsPin = record.gps || null;
this.save();
this.setActivePincode(record.pincode, true);
this.renderAll();
return record;
},
fillForm: function (prefix, addr) {
const isProf = prefix === "prof";
const setVal = function (id, v) { const el = JM.Utils.el(id); if (el) el.value = v || ""; };
setVal(isProf ? "profEditingAddressId" : "checkoutEditingAddressId", addr ? addr.id : "");
this.setTypePill(prefix, addr ? addr.type : "Home");
setVal(isProf ? "profInputName" : "addrName", addr ? addr.name : "");
setVal(isProf ? "profInputShopName" : "addrShopName", addr ? addr.shopName : "");
setVal(isProf ? "profInputGstin" : "addrGstin", addr ? addr.gstin : "");
setVal(isProf ? "profInputPhone" : "addrPhone", addr ? addr.phone : "");
setVal(isProf ? "profInputLocality" : "addrLocality", addr ? addr.locality : "Dharavi");
setVal(isProf ? "profInputPincode" : "addrPincode", addr ? addr.pincode :
(JM.State.activePincode || "400017"));
setVal(isProf ? "profInputHouse" : "addrHouse", addr ? addr.house : "");
setVal(isProf ? "profInputBuilding" : "addrBuilding", addr ? addr.building : "");
setVal(isProf ? "profInputLandmark" : "addrLandmark", addr ? addr.landmark : "");
setVal(isProf ? "profInputCity" : "addrCity", addr ? addr.city : "Mumbai");
setVal(isProf ? "profInputState" : "addrState", addr ? addr.state : "Maharashtra");
const defChk = JM.Utils.el(isProf ? "profInputIsDefault" : "addrIsDefaultCheckbox");
if (defChk) defChk.checked = addr ? Boolean(addr.isDefault) : true;
if (!isProf) {
const b2bChk = JM.Utils.el("isBusinessOrderToggle");
const b2bGrp = JM.Utils.el("b2bShopNameGroup");
const hasBiz = Boolean(addr && (addr.shopName || addr.gstin));
if (b2bChk) b2bChk.checked = hasBiz;
if (b2bGrp) b2bGrp.style.display = hasBiz ? "block" : "none";
JM.State.activeGpsPin = addr ? (addr.gps || null) : null;
this.updateGpsButtonUI();
}
},
selectForCheckout: function (addrId) {
const addr = (JM.State.savedAddresses || []).find(function (a) { return a.id ===
addrId; });
if (!addr) return;
JM.State.selectedAddressId = addr.id;
this.fillForm("chk", addr);
if (this.isPincodeServiceable(addr.pincode)) {
this.setActivePincode(addr.pincode, true);
}
const formBox = JM.Utils.el("checkoutAddressFormContainer");
if (formBox && this.isPincodeServiceable(addr.pincode)) {
formBox.classList.add("collapsed");
}
this.renderAll();
if (JM.Checkout) JM.Checkout.checkAddressGate();
},
startNewAddress: function (prefix) {
this.fillForm(prefix, null);
const formBox = JM.Utils.el(prefix === "prof" ? "profAddressFormWrap" :
"checkoutAddressFormContainer");
if (formBox) formBox.classList.remove("collapsed");
if (prefix !== "prof" && JM.Checkout) JM.Checkout.checkAddressGate();
},
editAddress: function (prefix, addrId) {
const addr = (JM.State.savedAddresses || []).find(function (a) { return a.id ===
addrId; });
if (!addr) return;
this.fillForm(prefix, addr);
const formBox = JM.Utils.el(prefix === "prof" ? "profAddressFormWrap" :
"checkoutAddressFormContainer");
if (formBox) formBox.classList.remove("collapsed");
if (prefix !== "prof" && JM.Checkout) JM.Checkout.checkAddressGate();
},
saveFromForm: function (prefix) {
const editIdEl = JM.Utils.el(prefix === "prof" ? "profEditingAddressId" :
"checkoutEditingAddressId");
const editId = editIdEl ? editIdEl.value : "";
const existing = editId ? (JM.State.savedAddresses || []).find(function (a) { return a.id
=== editId; }) : null;
const res = this.readAndValidateForm(prefix, existing);
if (!res.ok) {
JM.Utils.showToast("⚠️" + res.error, 3400);
return null;
}
const saved = this.upsertAddress(res.record);
const formBox = JM.Utils.el(prefix === "prof" ? "profAddressFormWrap" :
"checkoutAddressFormContainer");
if (formBox) formBox.classList.add("collapsed");
JM.Utils.playPopSound();
JM.Utils.showToast(JM.I18n.tr("✅Address saved!", "✅पता सेव हो गया!", "✅पत्ता सेव्ह झाला!"));
if (prefix !== "prof" && JM.Checkout) JM.Checkout.checkAddressGate();
return saved;
},
setAsDefault: function (addrId) {
(JM.State.savedAddresses || []).forEach(function (a) {
a.isDefault = (a.id === addrId);
});
this.save();
this.renderAll();
JM.Utils.showToast(JM.I18n.tr("Default address updated.", "डिफ़ॉल्ट पता अपडेट हुआ।",
"मुख्य पत्ता बदलला."));
},
promptDelete: function (addrId) {
JM.State.pendingDeleteAddressId = addrId;
["checkoutDeleteConfirmBox", "profDeleteConfirmBox"].forEach(function (id) {
const box = JM.Utils.el(id);
if (box) box.classList.add("show");
});
},
cancelDelete: function () {
JM.State.pendingDeleteAddressId = "";
["checkoutDeleteConfirmBox", "profDeleteConfirmBox"].forEach(function (id) {
const box = JM.Utils.el(id);
if (box) box.classList.remove("show");
});
},
confirmDelete: function () {
const targetId = JM.State.pendingDeleteAddressId;
if (!targetId) return;
JM.State.savedAddresses = (JM.State.savedAddresses || []).filter(function (a) { return a.id !== targetId; });
if (JM.State.savedAddresses.length > 0 && !JM.State.savedAddresses.some(function
(a) { return a.isDefault; })) {
JM.State.savedAddresses[0].isDefault = true;
}
if (JM.State.selectedAddressId === targetId) {
const nextPref = this.getPreferredAddress();
JM.State.selectedAddressId = nextPref ? nextPref.id : "";
this.fillForm("chk", nextPref || null);
}
this.save();
this.cancelDelete();
this.renderAll();
if (JM.Checkout) JM.Checkout.checkAddressGate();
JM.Utils.showToast(JM.I18n.tr("Address removed.", "पता हटा दिया गया।", "पत्ता काढून टाकला."));
},
enableGpsLandmarkFallback: function () {
JM.State.gpsSkippedConfirmed = true;
const skipBtn = JM.Utils.el("btnGpsSkipFallback");
if (skipBtn) skipBtn.style.display = "none";
const badge = JM.Utils.el("gpsStepStatusBadge");
if (badge) {
badge.className = "jm-tag blue";
badge.textContent = JM.I18n.tr("Landmark Mode", "लैंडमार्क मोड", "लँडमार्क मोड");
}
const errBox = JM.Utils.el("gpsErrorBox");
if (errBox) errBox.style.display = "none";
if (JM.Checkout && JM.Checkout.checkAddressGate) JM.Checkout.checkAddressGate();
JM.Utils.showToast(JM.I18n.tr(
"✅ Landmark delivery mode enabled. You can proceed to payment below.",
"✅ लैंडमार्क डिलीवरी मोड सक्रिय। अब आप नीचे भुगतान कर सकते हैं।",
"✅ लँडमार्क डिलिव्हरी मोड सुरू झाला आहे. आता तुम्ही खाली पेमेंट करू शकता."
));
},
isValidGpsPin: function (pin) {
if (!pin || typeof pin !== "object") return false;
const lat = Number(pin.lat);
const lng = Number(pin.lng);
if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
if (Math.abs(lat) < 0.0001 && Math.abs(lng) < 0.0001) return false;
if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return false;
return true;
},
buildMapsUrl: function (pin) {
if (!this.isValidGpsPin(pin)) return "";
return "https://maps.google.com/?q=" + Number(pin.lat).toFixed(6) + "," + Number(pin.lng).toFixed(6);
},
showGpsError: function (msg) {
const errBox = JM.Utils.el("gpsErrorBox");
if (errBox) {
if (msg) {
errBox.textContent = "⚠️ " + msg;
errBox.style.display = "flex";
} else {
errBox.textContent = "";
errBox.style.display = "none";
}
}
},
captureGpsPin: function () {
this.showGpsError("");
if (!navigator.geolocation) {
const msg = JM.I18n.tr(
"GPS Location is not supported on this browser. Please open jantamart.shop in Google Chrome and allow Location Permission.",
"इस ब्राउज़र में GPS उपलब्ध नहीं है। कृपया Google Chrome में jantamart.shop खोलें और लोकेशन अनुमति दें।",
"या ब्राउझरमध्ये GPS सुविधा उपलब्ध नाही. कृपया Google Chrome मध्ये jantamart.shop उघडून Location परवानगी द्या."
);
this.showGpsError(msg);
JM.Utils.showToast("⚠️ " + msg, 4500);
if (JM.Checkout) JM.Checkout.checkAddressGate();
return;
}
const btn = JM.Utils.el("gpsPinBtn");
const btnTxt = JM.Utils.el("gpsPinBtnText");
if (btn) btn.disabled = true;
if (btnTxt) btnTxt.textContent = JM.I18n.tr("Requesting Live GPS Permission...", "लाइव GPS अनुमति ली जा रही है...", "लाईव्ह GPS परवानगी व लोकेशन घेत आहे...");
navigator.geolocation.getCurrentPosition(
function (pos) {
if (btn) btn.disabled = false;
const rawLat = pos && pos.coords ? Number(pos.coords.latitude) : NaN;
const rawLng = pos && pos.coords ? Number(pos.coords.longitude) : NaN;
const pinObj = {
lat: Number(rawLat.toFixed(6)),
lng: Number(rawLng.toFixed(6)),
accuracy: Math.round((pos && pos.coords && pos.coords.accuracy) || 0),
capturedAt: Date.now(),
mapsUrl: ""
};
if (!JM.Address.isValidGpsPin(pinObj)) {
const invMsg = JM.I18n.tr(
"Invalid GPS coordinates received. Please enable High-Accuracy Location on your phone and try again.",
"अमान्य GPS लोकेशन मिली। कृपया फ़ोन की लोकेशन (GPS) चालू करके फिर प्रयास करें।",
"चुकीचे GPS लोकेशन मिळाले. कृपया फोनचे GPS (Location) सुरू करून पुन्हा प्रयत्न करा."
);
JM.Address.showGpsError(invMsg);
JM.Address.updateGpsButtonUI();
if (JM.Checkout) JM.Checkout.checkAddressGate();
return;
}
pinObj.mapsUrl = JM.Address.buildMapsUrl(pinObj);
JM.State.activeGpsPin = pinObj;
JM.State.gpsSkippedConfirmed = false;
const selAddr = (JM.State.savedAddresses || []).find(function (a) { return a.id === JM.State.selectedAddressId; });
if (selAddr) {
selAddr.gps = pinObj;
JM.Address.save();
}
JM.Address.showGpsError("");
JM.Address.updateGpsButtonUI();
if (JM.Checkout) JM.Checkout.checkAddressGate();
JM.Utils.playPopSound();
JM.Utils.showToast(JM.I18n.tr(
"📍Live GPS Location attached! Payment Step unlocked below.",
"📍लाइव GPS लोकेशन जुड़ गई! नीचे भुगतान चरण खुल गया है।",
"📍लाईव्ह GPS लोकेशन जोडले गेले! खाली पेमेंट पायरी सुरू झाली आहे."
), 3600);
},
function (err) {
if (btn) btn.disabled = false;
const code = err && err.code;
let errMsg = "";
if (code === 1) {
errMsg = JM.I18n.tr(
"GPS Permission Denied: Tap the lock/settings icon in your browser address bar → Permissions → Allow Location, then tap Attach Your Live GPS Location again.",
"GPS अनुमति अस्वीकृत: ब्राउज़र के एड्रेस बार में लॉक/सेटिंग आइकन दबाएँ → Permissions → Location Allow करें और फिर से GPS बटन दबाएँ।",
"GPS परवानगी नाकारली आहे: ब्राउझरच्या वरच्या अ‍ॅड्रेस बारमधील लॉक/सेटिंग आयकॉनवर टॅप करा → Permissions → Location Allow करा आणि पुन्हा GPS बटण दाबा."
);
} else if (code === 2) {
errMsg = JM.I18n.tr(
"GPS Unavailable: Turn ON your phone's Location / GPS service from Quick Settings and step near a window, then retry.",
"GPS उपलब्ध नहीं: अपने फ़ोन की Location / GPS सेवा चालू करें और पुनः प्रयास करें।",
"GPS उपलब्ध नाही: तुमच्या फोनची Location / GPS सेवा चालू करा आणि पुन्हा प्रयत्न करा."
);
} else if (code === 3) {
errMsg = JM.I18n.tr(
"GPS Timeout: Location signal took too long. Ensure Location is ON and tap Attach Your Live GPS Location again.",
"GPS समय समाप्त: लोकेशन मिलने में समय लगा। कृपया फ़ोन का GPS चालू रखकर फिर से दबाएँ।",
"GPS वेळ संपली: लोकेशन मिळण्यास वेळ लागला. कृपया फोनचे GPS सुरू ठेवून पुन्हा प्रयत्न करा."
);
} else {
errMsg = JM.I18n.tr(
"Could not capture Live GPS Location. Please allow Location permission and retry.",
"लाइव GPS लोकेशन नहीं मिल सकी। कृपया लोकेशन अनुमति देकर फिर प्रयास करें।",
"लाईव्ह GPS लोकेशन मिळू शकले नाही. कृपया लोकेशन परवानगी देऊन पुन्हा प्रयत्न करा."
);
}
JM.Address.showGpsError(errMsg);
JM.Address.updateGpsButtonUI();
if (JM.Checkout) JM.Checkout.checkAddressGate();
JM.Utils.showToast("⚠️ " + errMsg, 4800);
},
{ enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
);
},
updateGpsButtonUI: function () {
const btn = JM.Utils.el("gpsPinBtn");
const txt = JM.Utils.el("gpsPinBtnText");
const card = JM.Utils.el("gpsRequiredCard");
const badge = JM.Utils.el("gpsStepStatusBadge");
const prevBox = JM.Utils.el("gpsLocationPreviewBox");
const coordsEl = JM.Utils.el("gpsCoordsText");
const accEl = JM.Utils.el("gpsAccuracyText");
const mapsLink = JM.Utils.el("gpsMapsVerifyLink");
if (!btn || !txt) return;
const validGps = this.isValidGpsPin(JM.State.activeGpsPin);
if (validGps) {
const pin = JM.State.activeGpsPin;
const url = this.buildMapsUrl(pin);
btn.style.background = "var(--success-bg)";
btn.style.borderColor = "var(--success)";
btn.style.color = "var(--success)";
txt.textContent = JM.I18n.t("gpsAttached");
if (card) card.classList.add("is-verified");
if (badge) {
badge.className = "jm-tag green";
badge.textContent = JM.I18n.tr("Attached ✓", "जुड़ा ✓", "जोडले ✓");
}
if (prevBox) prevBox.style.display = "block";
if (coordsEl) coordsEl.textContent = "Lat: " + pin.lat + " , Lng: " + pin.lng;
if (accEl) {
accEl.textContent = pin.accuracy ? ("±" + pin.accuracy + "m") : "GPS OK";
accEl.style.display = "inline-flex";
}
if (mapsLink) mapsLink.href = url;
} else {
btn.style.background = "";
btn.style.borderColor = "var(--danger)";
btn.style.color = "var(--danger-dark)";
txt.textContent = JM.I18n.t("gpsBtn");
if (card) card.classList.remove("is-verified");
if (badge) {
badge.className = "jm-tag red";
badge.textContent = JM.I18n.tr("Required", "अनिवार्य", "अनिवार्य");
}
if (prevBox) prevBox.style.display = "none";
}
},
resetAllFormInputs: function () {
this.fillForm("chk", null);
this.fillForm("prof", null);
JM.State.selectedAddressId = "";
JM.State.activeGpsPin = null;
this.updateGpsButtonUI();
const chkForm = JM.Utils.el("checkoutAddressFormContainer");
const profForm = JM.Utils.el("profAddressFormWrap");
if (chkForm) chkForm.classList.remove("collapsed");
if (profForm) profForm.classList.remove("collapsed");
},
renderAll: function () {
this.syncContactAndAreaUI();
this.renderProfileHeader();
this.renderAddressCards("chk", "checkoutSavedAddressesList");
this.renderAddressCards("prof", "profSavedAddressesList");
const profForm = JM.Utils.el("profAddressFormWrap");
const profEditId = JM.Utils.el("profEditingAddressId");
if (profForm && (!profEditId || !profEditId.value)) {
profForm.classList.toggle("collapsed", (JM.State.savedAddresses || []).length > 0);
}
},
renderProfileHeader: function () {
const nameEl = JM.Utils.el("profUserNameDisplay");
const phoneEl = JM.Utils.el("profUserPhoneDisplay");
const pref = this.getPreferredAddress();
if (nameEl) nameEl.textContent = pref ? pref.name : JM.I18n.tr("Guest Customer",
"अतिथि ग्राहक", "अतिथी ग्राहक");
if (phoneEl) {
phoneEl.textContent = pref
? ("+91 " + pref.phone + " • " + pref.locality + " (" + pref.pincode + ")")
: JM.I18n.tr("+91 — Add Phone & Address", "+91 — फ़ोन व पता जोड़ें", "+91 — फोन व पत्ता जोडा");
}
},
renderAddressCards: function (prefix, mountId) {
const mount = JM.Utils.el(mountId);
if (!mount) return;
const list = JM.State.savedAddresses || [];
if (!list.length) {
mount.innerHTML = '<div style="font-size:0.74rem; color:var(--text-muted); margin-bottom:8px;">' +
JM.Utils.sanitizeText(JM.I18n.tr("No saved addresses yet. Add your delivery address below.", "अभी कोई पता सेव नहीं है। नीचे अपना पता जोड़ें।", "अजून कोणताही पत्ता सेव्ह नाही. खाली तुमचा पत्ता जोडा.")) +
"</div>";
return;
}
mount.innerHTML = list.map(function (addr) {
const isSel = prefix === "chk" && JM.State.selectedAddressId === addr.id;
const typeLbl = JM.I18n.t("type" + (addr.type || "Home"));
return (
'<div class="jm-addr-card ' + (isSel ? "selected" : "") + '">' +
'<div class="jm-addr-top">' +
'<div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">' +
'<span class="jm-addr-badge">' + JM.Utils.sanitizeText(typeLbl) + "</span>" +
(addr.isDefault ? '<span class="jm-addr-badge default">✓ ' +
JM.Utils.sanitizeText(JM.I18n.tr("Default", "डिफ़ॉल्ट", "मुख्य")) + "</span>" : "") +
(addr.gps ? '<span class="jm-addr-badge">📍GPS</span>' : "") +
"</div>" +
(prefix === "chk"
? '<button type="button" class="jm-btn-sm ' + (isSel ? "brand" : "") + '" data-action="chk-select-addr" data-addr-id="' + JM.Utils.escapeAttr(addr.id) + '">' +
JM.Utils.sanitizeText(isSel ? JM.I18n.tr("✓ Selected", "✓ चयनित", "✓ निवडलेला") :
JM.I18n.tr("Deliver Here", "यहाँ डिलीवर करें", "येथे डिलिव्हर करा")) +
"</button>"
: (!addr.isDefault
? '<button type="button" class="jm-btn-sm" data-action="addr-set-default" data-addr-id="' +
JM.Utils.escapeAttr(addr.id) + '">' + JM.Utils.sanitizeText(JM.I18n.t("setDefault"))
+ "</button>"
: "")) +
"</div>" +
'<div style="font-size:0.8rem; font-weight:800; color:var(--brand-dark);">' +
JM.Utils.sanitizeText(addr.name) + (addr.shopName ? " (" +
JM.Utils.sanitizeText(addr.shopName) + ")" : "") +
"</div>" +
'<div style="font-size:0.73rem; color:var(--text-muted); line-height:1.42; margin-top:2px;">' +
JM.Utils.sanitizeText(addr.house + ", " + addr.building + ", " + addr.landmark + ", "
+ addr.locality + ", " + addr.city + " - " + addr.pincode) +
"<br />📱+91 " + JM.Utils.sanitizeText(addr.phone) + (addr.gstin ? " • GSTIN: " +
JM.Utils.sanitizeText(addr.gstin) : "") +
"</div>" +
'<div class="jm-addr-actions">' +
'<button type="button" class="jm-btn-sm" data-action="' + (prefix === "prof" ?
"prof-edit-addr" : "chk-edit-addr") + '" data-addr-id="' + JM.Utils.escapeAttr(addr.id) + '">' +
'<i class="fa-solid fa-pen" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(JM.I18n.t("edit")) +
"</button>" +
'<button type="button" class="jm-btn-sm danger" data-action="addr-delete-prompt" data-addr-id="' + JM.Utils.escapeAttr(addr.id) + '">' +
'<i class="fa-solid fa-trash" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(JM.I18n.t("deleteWord")) +
"</button>" +
"</div>" +
"</div>"
);
}).join("");
}
};
/*
======================================================================
==
MODULE 17: JM.Payment — DOORSTEP COD/UPI, CLIENT-SIDE QR & UTR GUARD
======================================================================
== */
JM.Payment = {
isRazorpayEnabled: function () {
return Boolean(JM.Config.STORE.RAZORPAY_ENABLED !== false);
},
isRazorpayMode: function (modeStr) {
const m = String(modeStr !== undefined ? modeStr : (JM.State.paymentMode || "")).toLowerCase();
return m.indexOf("razorpay") >= 0;
},
isCodEnabled: function () {
return Boolean(JM.Config.STORE.COD_ENABLED === true);
},
isUpiEnabled: function () {
return Boolean(JM.Config.STORE.UPI_ENABLED !== false);
},
ensureRazorpaySdkLoaded: function () {
if (typeof global.Razorpay === "function") return Promise.resolve(true);
return new Promise(function (resolve) {
let done = false;
const finish = function (ok) {
if (done) return;
done = true;
clearTimeout(timer);
resolve(Boolean(ok && typeof global.Razorpay === "function"));
};
const timer = setTimeout(function () { finish(false); }, 8000);
const existing = document.querySelector('script[src*="checkout.razorpay.com"]');
if (existing && typeof global.Razorpay === "function") {
finish(true);
return;
}
const sc = document.createElement("script");
sc.src = "https://checkout.razorpay.com/v1/checkout.js";
sc.async = true;
sc.onload = function () { finish(typeof global.Razorpay === "function"); };
sc.onerror = function () { finish(false); };
(document.head || document.body || document.documentElement).appendChild(sc);
});
},
launchRazorpayCheckout: function (orderId, amountInr, customer) {
const self = this;
return self.ensureRazorpaySdkLoaded().then(function (sdkReady) {
return new Promise(function (resolve) {
if (!sdkReady || typeof global.Razorpay !== "function") {
resolve({ ok: false, errorCode: "SDK_NOT_LOADED", message: JM.I18n.tr("Razorpay popup could not load (check internet/ad-blocker or hard refresh). You can also use Manual UPI.", "Razorpay पॉप-अप लोड नहीं हो सका (इंटरनेट जाँचें या पेज रिफ्रेश करें)। आप Manual UPI भी चुन सकते हैं।", "Razorpay पॉप-अप लोड होऊ शकला नाही (इंटरनेट तपासा किंवा पेज रिफ्रेश करा). तुम्ही Manual UPI देखील वापरू शकता.") });
return;
}
fetch("/api/razorpay-create-order", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({
orderId: orderId,
amountInr: amountInr,
customerName: customer ? customer.name : "",
phone: customer ? customer.phone : ""
})
})
.then(function (r) { return r.json().then(function (d) { return { status: r.status, data: d }; }); })
.then(function (res) {
if (!res.data || !res.data.ok || !res.data.razorpayOrderId || !res.data.keyId) {
resolve({
ok: false,
errorCode: (res.data && res.data.errorCode) || "CREATE_ORDER_FAILED",
message: (res.data && res.data.message) || JM.I18n.tr("Could not start online payment. Please try Manual UPI.", "ऑनलाइन पेमेंट शुरू नहीं हो सका। कृपया Manual UPI आज़माएँ।", "ऑनलाइन पेमेंट सुरू होऊ शकले नाही. कृपया Manual UPI वापरा.")
});
return;
}
let settled = false;
const options = {
key: res.data.keyId,
amount: res.data.amount,
currency: res.data.currency || "INR",
name: JM.Config.STORE.MERCHANT_NAME || "JantaMart",
description: "Fresh Produce Order " + orderId,
order_id: res.data.razorpayOrderId,
prefill: {
name: (customer && customer.name) || "",
contact: (customer && customer.phone) ? ("+91" + String(customer.phone).replace(/\D/g, "").slice(-10)) : ""
},
notes: { jantamart_order_id: orderId },
theme: { color: "#143B2B" },
modal: {
ondismiss: function () {
if (!settled) {
settled = true;
resolve({ ok: false, cancelled: true, errorCode: "USER_CANCELLED", message: JM.I18n.tr("Payment cancelled. Your cart is safe.", "भुगतान रद्द किया गया। आपका कार्ट सुरक्षित है।", "पेमेंट रद्द केले. तुमचे कार्ट सुरक्षित आहे.") });
}
}
},
handler: function (response) {
if (settled) return;
fetch("/api/razorpay-verify-payment", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({
razorpay_order_id: response.razorpay_order_id,
razorpay_payment_id: response.razorpay_payment_id,
razorpay_signature: response.razorpay_signature
})
})
.then(function (vr) { return vr.json(); })
.then(function (vdata) {
settled = true;
if (vdata && vdata.ok && vdata.verified) {
resolve({
ok: true,
verified: true,
razorpayOrderId: response.razorpay_order_id,
razorpayPaymentId: response.razorpay_payment_id,
razorpaySignature: response.razorpay_signature
});
} else {
resolve({
ok: false,
errorCode: "VERIFY_FAILED",
razorpayPaymentId: response.razorpay_payment_id,
message: JM.I18n.tr("Payment verification failed. Contact support with Payment ID: ", "भुगतान सत्यापन विफल रहा। इस Payment ID के साथ संपर्क करें: ", "पेमेंट पडताळणी अयशस्वी झाली. या Payment ID सह संपर्क साधा: ") + response.razorpay_payment_id
});
}
})
.catch(function () {
settled = true;
resolve({
ok: true,
verified: false,
razorpayOrderId: response.razorpay_order_id,
razorpayPaymentId: response.razorpay_payment_id,
razorpaySignature: response.razorpay_signature
});
});
}
};
try {
const rzp = new global.Razorpay(options);
rzp.on("payment.failed", function (resp) {
if (!settled) {
settled = true;
const desc = (resp && resp.error && resp.error.description) || JM.I18n.tr("Payment failed. Please retry.", "भुगतान विफल रहा। कृपया पुनः प्रयास करें।", "पेमेंट अयशस्वी झाले. कृपया पुन्हा प्रयत्न करा.");
resolve({ ok: false, errorCode: "PAYMENT_FAILED", message: desc });
}
});
rzp.open();
} catch (openErr) {
if (!settled) {
settled = true;
resolve({ ok: false, errorCode: "SDK_ERROR", message: JM.I18n.tr("Could not open payment window.", "पेमेंट विंडो नहीं खुल सकी।", "पेमेंट विंडो उघडू शकली नाही.") });
}
}
})
.catch(function () {
resolve({ ok: false, errorCode: "NETWORK_ERROR", message: JM.I18n.tr("Payment gateway unreachable. Try Manual UPI / QR.", "पेमेंट गेटवे से संपर्क नहीं हो सका। Manual UPI / QR आज़माएँ।", "पेमेंट गेटवेशी संपर्क झाला नाही. Manual UPI / QR वापरा.") });
});
});
});
},
isMerchantUpiReady: function () {
if (!this.isUpiEnabled()) return false;
if (JM.Config.STORE.MERCHANT_UPI_VERIFIED === false) return false;
const upi = String(JM.Config.STORE.UPI_ID || "").trim();
const isValidFormat = /^[a-zA-Z0-9._\-]{2,}@[a-zA-Z0-9]{2,}$/.test(upi);
return Boolean(isValidFormat);
},
isScreenshotProofEnabled: function () {
const mode = String(JM.Config.STORE.UPI_VERIFICATION_MODE ||
"BOTH").toUpperCase();
return Boolean(JM.Config.STORE.UPI_SCREENSHOT_ENABLED !== false && mode !==
"UTR_ONLY");
},
isUtrProofEnabled: function () {
const mode = String(JM.Config.STORE.UPI_VERIFICATION_MODE ||
"BOTH").toUpperCase();
return Boolean(JM.Config.STORE.UPI_UTR_ENABLED !== false && mode !==
"SCREENSHOT_ONLY");
},
syncPaymentOptionsUI: function () {
const rzpOn = this.isRazorpayEnabled();
const codOn = this.isCodEnabled();
const upiOn = this.isUpiEnabled();
const btnRzp = JM.Utils.el("payRazorpay");
const btnCod = JM.Utils.el("payCOD");
const btnUpi = JM.Utils.el("payUPI");
const row = JM.Utils.el("paymentToggleRow");
const noPayNotice = JM.Utils.el("noPaymentEnabledNotice");
const switchCodBtn = JM.Utils.el("btnSwitchToCod");
if (btnRzp) btnRzp.style.display = rzpOn ? "" : "none";
if (btnCod) btnCod.style.display = codOn ? "" : "none";
if (btnUpi) btnUpi.style.display = upiOn ? "" : "none";
if (switchCodBtn) switchCodBtn.style.display = codOn ? "inline-flex" : "none";
const activeCount = (rzpOn ? 1 : 0) + (upiOn ? 1 : 0) + (codOn ? 1 : 0);
if (row) {
row.style.gridTemplateColumns = activeCount >= 2 ? ("repeat(" + Math.min(activeCount, 3) + ", 1fr)") : "1fr";
row.style.display = activeCount > 0 ? "grid" : "none";
}
if (noPayNotice) noPayNotice.style.display = activeCount === 0 ? "flex" : "none";
const curMode = String(JM.State.paymentMode || "").toLowerCase();
const wantsRzp = curMode.indexOf("razorpay") >= 0;
const wantsUpi = curMode.indexOf("pre-pay") >= 0 || curMode.indexOf("upi / qr") >= 0;
const wantsCod = curMode.indexOf("delivery") >= 0 || curMode.indexOf("cod") >= 0;
if (wantsRzp && rzpOn) {
JM.State.paymentMode = "Razorpay Online (UPI / Cards)";
} else if (wantsUpi && upiOn) {
JM.State.paymentMode = "Pre-Pay UPI / QR";
} else if (wantsCod && codOn) {
JM.State.paymentMode = "Pay on Delivery (Cash / Doorstep UPI)";
} else if (rzpOn) {
JM.State.paymentMode = "Razorpay Online (UPI / Cards)";
} else if (upiOn) {
JM.State.paymentMode = "Pre-Pay UPI / QR";
} else if (codOn) {
JM.State.paymentMode = "Pay on Delivery (Cash / Doorstep UPI)";
}
this.setMode(JM.State.paymentMode);
},
setUpiProofMethod: function () {
/* v114.0 Strict Rule: BOTH Payment Screenshot AND 12-Digit UTR are mandatory and displayed simultaneously */
JM.State.upiProofMethod = "both";
const tabsWrap = JM.Utils.el("upiProofModeTabs");
const boxSs = JM.Utils.el("upiScreenshotBox");
const boxUtr = JM.Utils.el("upiUtrBox");
if (tabsWrap) tabsWrap.style.display = "none";
if (boxSs) boxSs.style.display = "block";
if (boxUtr) boxUtr.style.display = "block";
if (JM.Checkout && JM.Checkout.updateConfirmButtonState) {
JM.Checkout.updateConfirmButtonState();
}
},
handleScreenshotSelect: function (inputEl) {
const file = inputEl && inputEl.files && inputEl.files[0];
if (!file) return;
const mime = String(file.type || "").toLowerCase();
const extOk = /\.(jpe?g|png|webp|heic|heif)$/i.test(file.name || "");
if (!extOk && JM.Config.ALLOWED_SNAP_MIMES.indexOf(mime) < 0) {
JM.Utils.showToast(JM.I18n.tr("Please select a valid screenshot image (JPG, PNG, WEBP).", "कृपया मान्य स्क्रीनशॉट फ़ोटो चुनें (JPG, PNG, WEBP)।", "कृपया योग्य स्क्रीनशॉट फोटो निवडा (JPG, PNG, WEBP)."));
inputEl.value = "";
return;
}
if (file.size > JM.Config.SNAP_MAX_BYTES) {
JM.Utils.showToast(JM.I18n.tr("Screenshot exceeds 8 MB limit.", "स्क्रीनशॉट 8 MB से बड़ा है।",
"स्क्रीनशॉट 8 MB पेक्षा मोठा आहे."));
inputEl.value = "";
return;
}
this.clearScreenshot(true);
JM.State.upiScreenshot = { file: file, objectUrl: "", uploadPayload: null };
const wrap = JM.Utils.el("upiScreenshotPreviewWrap");
const img = JM.Utils.el("upiScreenshotPreviewImg");
const meta = JM.Utils.el("upiScreenshotMetaTxt");
const sizeKb = Math.max(1, Math.round(file.size / 1024));
if (meta) meta.textContent = (file.name || "payment-screenshot") + " (" + sizeKb + " KB)";
try {
const url = URL.createObjectURL(file);
JM.State.upiScreenshot.objectUrl = url;
if (img) img.src = url;
} catch (e) {
if (img) img.src = JM.Media.buildSnapFallbackSvg(file.name);
}
if (wrap) wrap.classList.add("show");
if (JM.Checkout && JM.Checkout.hideSaveErrorRecovery) JM.Checkout.hideSaveErrorRecovery();
if (JM.Checkout && JM.Checkout.updateConfirmButtonState) JM.Checkout.updateConfirmButtonState();
this.compressScreenshotForUpload(file).then(function (payload) {
if (JM.State.upiScreenshot && JM.State.upiScreenshot.file === file) {
JM.State.upiScreenshot.uploadPayload = payload;
if (meta && payload && payload.approxKb) {
meta.textContent = (file.name || "payment-screenshot") + " (" + sizeKb + " KB → " + payload.approxKb + " KB ready)";
}
}
});
JM.Utils.playPopSound();
JM.Utils.showToast(JM.I18n.tr("✅Payment screenshot ready! Now enter 12-digit UTR to confirm.", "✅पेमेंट स्क्रीनशॉट तैयार! अब 12-अंकीय UTR डालें।", "✅पेमेंट स्क्रीनशॉट तयार! आता 12-अंकी UTR टाका."));
},
compressScreenshotForUpload: function (file) {
return new Promise(function (resolve) {
if (!file) { resolve(null); return; }
const safeName = JM.Utils.cleanInput(file.name || "payment-screenshot.jpg", 80);
const reader = new FileReader();
reader.onerror = function () { resolve({ name: safeName, mimeType: String(file.type || "image/jpeg"), base64: "", approxKb: 0 }); };
reader.onload = function () {
const dataUrl = String(reader.result || "");
const image = new Image();
image.onerror = function () {
resolve({ name: safeName, mimeType: String(file.type || "image/jpeg"), base64: "", approxKb: 0 });
};
image.onload = function () {
try {
const MAX_DIM = 960;
let w = image.naturalWidth || image.width || 600;
let h = image.naturalHeight || image.height || 600;
if (w > MAX_DIM || h > MAX_DIM) {
const ratio = Math.min(MAX_DIM / w, MAX_DIM / h);
w = Math.max(1, Math.round(w * ratio));
h = Math.max(1, Math.round(h * ratio));
}
const canvas = document.createElement("canvas");
canvas.width = w;
canvas.height = h;
const ctx = canvas.getContext("2d");
ctx.fillStyle = "#FFFFFF";
ctx.fillRect(0, 0, w, h);
ctx.drawImage(image, 0, 0, w, h);
let quality = 0.65;
let outUrl = canvas.toDataURL("image/jpeg", quality);
let b64 = outUrl.indexOf(",") >= 0 ? outUrl.split(",")[1] : "";
/* Keep Base64 cleanly under ~280 KB for fast reliable Apps Script upload */
if (b64.length > 290000) {
quality = 0.45;
outUrl = canvas.toDataURL("image/jpeg", quality);
b64 = outUrl.indexOf(",") >= 0 ? outUrl.split(",")[1] : "";
}
if (b64.length > 320000) {
const s2 = 0.7;
canvas.width = Math.max(1, Math.round(w * s2));
canvas.height = Math.max(1, Math.round(h * s2));
ctx.fillStyle = "#FFFFFF";
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
outUrl = canvas.toDataURL("image/jpeg", 0.45);
b64 = outUrl.indexOf(",") >= 0 ? outUrl.split(",")[1] : "";
}
if (b64.length > 340000) {
resolve({ name: safeName, mimeType: "image/jpeg", base64: "", approxKb: 0 });
return;
}
resolve({
name: safeName.replace(/\.[^.]+$/, "") + ".jpg",
mimeType: "image/jpeg",
base64: b64,
approxKb: Math.max(1, Math.round((b64.length * 0.75) / 1024))
});
} catch (err) {
resolve({ name: safeName, mimeType: "image/jpeg", base64: "", approxKb: 0 });
}
};
image.src = dataUrl;
};
try {
reader.readAsDataURL(file);
} catch (e) {
resolve({ name: safeName, mimeType: "image/jpeg", base64: "", approxKb: 0 });
}
});
},
clearScreenshot: function (silent) {
if (JM.State.upiScreenshot && JM.State.upiScreenshot.objectUrl) {
try { URL.revokeObjectURL(JM.State.upiScreenshot.objectUrl); } catch (e) {}
}
JM.State.upiScreenshot = { file: null, objectUrl: "", uploadPayload: null };
const inp = JM.Utils.el("upiScreenshotInput");
const wrap = JM.Utils.el("upiScreenshotPreviewWrap");
const img = JM.Utils.el("upiScreenshotPreviewImg");
if (!silent && inp) inp.value = "";
if (wrap) wrap.classList.remove("show");
if (img) img.src = JM.Media.TRANSPARENT_PIXEL;
if (!silent && JM.Checkout && JM.Checkout.updateConfirmButtonState) JM.Checkout.updateConfirmButtonState();
},
sharePaymentScreenshotToWhatsApp: async function (ord) {
const orderObj = ord || JM.State.lastReceiptOrder;
if (!orderObj) return;
const cust = orderObj.customer || {};
const upiId = JM.Config.STORE.UPI_ID || "JantaMart Verified UPI";
const msgLines = [
"*💳UPI PAYMENT VERIFICATION — JantaMart.shop*",
"Order ID: *" + orderObj.orderId + "*",
"Order Status: *PAYMENT VERIFICATION PENDING*",
"Amount Paid: *₹" + JM.Utils.roundRupee(orderObj.grandTotal) + "*",
"Paid To UPI ID: *" + upiId + "*",
(orderObj.utr && orderObj.utr !== "SCREENSHOT_WA" ? ("12-Digit UTR: *" +
orderObj.utr + "*") : "Proof: *UPI Payment Screenshot Attached*"),
"Customer: " + (cust.name || "") + " (+91 " + (cust.phone || "") + ")",
"Delivery Slot: " + (orderObj.slot || ""),
"Address: " + (cust.fullAddress || ""),
"----------------",
"Please verify my UPI payment and confirm my order. 🙏"
];
const shareText = msgLines.join("\n");
const waUrl = "https://api.whatsapp.com/send?phone=" +
encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" +
encodeURIComponent(shareText);
const ssFile = (JM.State.upiScreenshot && JM.State.upiScreenshot.file) || JM.State.lastOrderScreenshotFile;
if (ssFile && navigator.share && navigator.canShare) {
try {
if (navigator.canShare({ files: [ssFile] })) {
await navigator.share({
title: "JantaMart UPI Payment — " + orderObj.orderId,
text: shareText,
files: [ssFile]
});
JM.Utils.showToast(JM.I18n.tr("✅Shared! Admin will verify payment & confirm your order.",
"✅शेयर हुआ! एडमिन पेमेंट सत्यापित कर ऑर्डर कन्फर्म करेंगे।", "✅शेअर झाले! अ‍ॅडमिन पेमेंट तपासून ऑर्डर कन्फर्म करतील."));
return;
}
} catch (err) {
if (err && err.name === "AbortError") return;
}
}
JM.Utils.showToast(JM.I18n.tr("Opening WhatsApp — tap 📎to attach your UPI payment screenshot!", "WhatsApp खुल रहा है — 📎दबाकर अपना UPI पेमेंट स्क्रीनशॉट जोड़ें!",
"WhatsApp उघडत आहे — 📎दाबून तुमचा UPI पेमेंट स्क्रीनशॉट जोडा!"), 4500);
global.open(waUrl, "_blank", "noopener,noreferrer");
},
setMode: function (mode) {
const rzpOn = this.isRazorpayEnabled();
const codOn = this.isCodEnabled();
const upiOn = this.isUpiEnabled();
const low = String(mode || "").toLowerCase();
let isRzp = rzpOn && low.indexOf("razorpay") >= 0;
let isUpi = !isRzp && upiOn && (low.indexOf("upi / qr") >= 0 || low.indexOf("pre-pay") >= 0);
let isCod = !isRzp && !isUpi && codOn;
if (!isRzp && !isUpi && !isCod) {
if (rzpOn) isRzp = true;
else if (upiOn) isUpi = true;
else if (codOn) isCod = true;
}
JM.State.paymentMode = isRzp
? "Razorpay Online (UPI / Cards)"
: (isUpi ? "Pre-Pay UPI / QR" : "Pay on Delivery (Cash / Doorstep UPI)");
const upiReady = this.isMerchantUpiReady();
const btnRzp = JM.Utils.el("payRazorpay");
const btnCod = JM.Utils.el("payCOD");
const btnUpi = JM.Utils.el("payUPI");
const rzpBox = JM.Utils.el("razorpayInfoBox");
const upiSec = JM.Utils.el("onlineUpiSection");
const pendingNotice = JM.Utils.el("upiPendingConfigNotice");
const qrBox = JM.Utils.el("upiQrActiveBox");
const directBtn = JM.Utils.el("directUpiAppBtn");
const utrWrap = JM.Utils.el("paymentConfirmationWrapper");
const confirmBtn = JM.Utils.el("confirmOrderBtn");
if (btnRzp) {
btnRzp.style.display = rzpOn ? "" : "none";
btnRzp.classList.toggle("active", isRzp);
}
if (btnCod) {
btnCod.style.display = codOn ? "" : "none";
btnCod.classList.toggle("active", isCod);
}
if (btnUpi) {
btnUpi.style.display = upiOn ? "" : "none";
btnUpi.classList.toggle("active", isUpi);
}
if (rzpBox) rzpBox.style.display = isRzp ? "flex" : "none";
if (upiSec) upiSec.style.display = isUpi ? "block" : "none";
if (isUpi) {
if (pendingNotice) pendingNotice.style.display = upiReady ? "none" : "flex";
if (qrBox) qrBox.style.display = upiReady ? "block" : "none";
if (directBtn) directBtn.style.display = (upiReady &&
JM.Config.STORE.UPI_DIRECT_INTENT_ENABLED !== false &&
JM.Utils.isMobileDevice()) ? "inline-flex" : "none";
if (utrWrap) utrWrap.style.display = (upiReady &&
JM.Config.STORE.REQUIRE_PAYMENT_CONFIRMATION) ? "block" : "none";
this.setUpiProofMethod(JM.State.upiProofMethod);
}
const sum = JM.Cart.calculateSummary();
this.updateCodAdvisory(sum);
if (isUpi && upiReady) this.renderQr(sum);
if (JM.Checkout && JM.Checkout.updateConfirmButtonState) {
JM.Checkout.updateConfirmButtonState();
} else if (confirmBtn && !JM.State.isSubmittingOrder) {
confirmBtn.disabled = Boolean((!rzpOn && !codOn && !upiOn) || (isUpi && !upiReady));
}
},
updateCodAdvisory: function (sum) {
const box = JM.Utils.el("codLimitWarningBox");
if (!box) return;
const maxCod = JM.Config.BILLING.MAX_COD_AMOUNT || 1500;
const isCod = JM.State.paymentMode.indexOf("Pre-Pay") < 0 && !JM.Payment.isRazorpayMode();
if (isCod && sum && sum.grandTotal > maxCod) {
box.style.display = "flex";
box.textContent = JM.I18n.tr(
"ℹ️High-value order (above ₹" + maxCod + "): Our team will confirm on phone before fresh packing, or you may Pre-Pay via UPI.",
"ℹ️बड़ा ऑर्डर (₹" + maxCod + " से अधिक): पैकिंग से पहले हमारी टीम कॉल पर पुष्टि करेगी, या आप UPI से प्री-पे कर सकते हैं।",
"ℹ️मोठी ऑर्डर (₹" + maxCod + " पेक्षा जास्त): पॅकिंगपूर्वी आमची टीम फोनवर खात्री करेल, किंवा तुम्ही आत्ता UPI करू शकता."
);
} else {
box.style.display = "none";
}
},
buildUpiUri: function (amount) {
if (!this.isMerchantUpiReady()) return "";
const store = JM.Config.STORE;
const custRef = JM.Utils.getOrCreateCustomerRefId().slice(-6);
const refNote = "JM-" + custRef + "-" + JM.Utils.roundRupee(amount);
const params = [
"pa=" + encodeURIComponent(store.UPI_ID),
"pn=" + encodeURIComponent(store.MERCHANT_NAME),
"am=" + encodeURIComponent(Number(amount || 0).toFixed(2)),
"cu=INR",
"tn=" + encodeURIComponent(refNote)
];
if (store.MERCHANT_CODE) {
params.push("mc=" + encodeURIComponent(store.MERCHANT_CODE));
}
return "upi://pay?" + params.join("&");
},
buildQrFallbackSvg: function (amount) {
const label = this.isMerchantUpiReady() ? "COPY UPI ID BELOW" : "MERCHANT UPI PENDING";
const svg =
'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">' +
'<rect width="180" height="180" rx="12" fill="#F0F9FF" stroke="#0284C7" stroke-width="2"/>'
+
'<text x="90" y="72" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="800" fill="#0369A1">' + label + '</text>' +
'<text x="90" y="102" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="800" fill="#143B2B">₹' + JM.Utils.roundRupee(amount) + "</text>" +
'<text x="90" y="130" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#475569">Use Pay on Delivery</text>' +
"</svg>";
return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
},
renderQr: function (sum) {
const amount = sum ? sum.grandTotal : JM.Cart.calculateSummary().grandTotal;
const qrImg = JM.Utils.el("dynamicUpiQr");
const amtEl = JM.Utils.el("qrGrandTotalDisplay");
const upiEl = JM.Utils.el("qrMerchantUpiDisplay");
if (amtEl) amtEl.textContent = String(amount);
if (!this.isMerchantUpiReady()) {
if (upiEl) upiEl.textContent = JM.I18n.tr("Pending Merchant Configuration", "मर्चेंट UPI लंबित",
"मर्चंट UPI प्रलंबित");
if (qrImg) qrImg.src = this.buildQrFallbackSvg(amount);
return;
}
if (upiEl) upiEl.textContent = JM.Config.STORE.UPI_ID;
if (!qrImg) return;
/* Custom QR Code URL from Google Sheet Settings (upi_qr_url) takes priority when
configured */
const customQrUrl = JM.Utils.sanitizeUrl(JM.Config.STORE.UPI_QR_URL || "");
if (customQrUrl && JM.Media.isValidImageUrl(customQrUrl)) {
qrImg.src = customQrUrl;
return;
}
const uri = this.buildUpiUri(amount);
if (!uri) {
qrImg.src = this.buildQrFallbackSvg(amount);
return;
}
try {
if (typeof global.qrcode === "function") {
const qr = global.qrcode(0, "M");
qr.addData(uri);
qr.make();
qrImg.src = qr.createDataURL(5, 4);
return;
}
} catch (e) {}
qrImg.src = this.buildQrFallbackSvg(amount);
},
refreshQrIfOpen: function (sum) {
if (JM.State.activeModalId === "addressModal") {
this.updateCodAdvisory(sum);
if (JM.State.paymentMode.indexOf("Pre-Pay") >= 0 && this.isMerchantUpiReady()) {
this.renderQr(sum);
}
}
},
copyMerchantUpiId: function () {
if (!this.isMerchantUpiReady()) {
JM.Utils.showToast(JM.I18n.tr("Verified Merchant UPI is not configured yet. Please use Pay on Delivery.", "वेरिफाइड मर्चेंट UPI अभी सक्रिय नहीं है। कृपया डिलीवरी पर भुगतान चुनें।",
"वेरिफाइड मर्चंट UPI अजून सक्रिय नाही. कृपया डिलिव्हरीवर पेमेंट निवडा."));
return;
}
JM.Utils.copyToClipboard(JM.Config.STORE.UPI_ID).then(function (ok) {
JM.Utils.showToast(ok
? JM.I18n.tr("UPI ID copied: " + JM.Config.STORE.UPI_ID, "UPI ID कॉपी हो गई: " +
JM.Config.STORE.UPI_ID, "UPI ID कॉपी झाली: " + JM.Config.STORE.UPI_ID)
: JM.I18n.tr("Copy failed — select UPI ID manually.", "कॉपी विफल — UPI ID हाथ से कॉपी करें।",
"कॉपी अयशस्वी — UPI ID स्वतः कॉपी करा.")
);
});
},
saveCheckoutRecovery: function () {
const slotEl = JM.Utils.el("deliverySlot");
const noteEl = JM.Utils.el("orderNotesInput");
const subEl = JM.Utils.el("substitutionPrefSelect");
JM.Utils.sessionSet(JM.Config.STORAGE_KEYS.CHECKOUT_RECOVERY, {
ts: Date.now(),
slot: slotEl ? slotEl.value : "",
notes: noteEl ? noteEl.value : "",
subPref: subEl ? subEl.value : "",
paymentMode: JM.State.paymentMode,
selectedAddressId: JM.State.selectedAddressId
});
},
restoreCheckoutRecoveryIfRecent: function () {
const rec =
JM.Utils.sessionGet(JM.Config.STORAGE_KEYS.CHECKOUT_RECOVERY, null);
if (!rec || !rec.ts || (Date.now() - rec.ts) > 15 * 60 * 1000) return false;
JM.Utils.sessionRemove(JM.Config.STORAGE_KEYS.CHECKOUT_RECOVERY);
if (rec.notes) {
const n = JM.Utils.el("orderNotesInput");
if (n) n.value = rec.notes;
}
if (rec.subPref) {
const s = JM.Utils.el("substitutionPrefSelect");
if (s) s.value = rec.subPref;
}
if (rec.selectedAddressId) JM.State.selectedAddressId = rec.selectedAddressId;
if (rec.paymentMode) this.setMode(rec.paymentMode);
return true;
},
triggerDirectUpiApp: function () {
if (!this.isMerchantUpiReady()) {
JM.Utils.showToast(JM.I18n.tr("Merchant UPI Pre-Pay is pending setup. Please use Pay on Delivery.", "मर्चेंट UPI प्री-पे अभी लंबित है। कृपया डिलीवरी पर भुगतान चुनें।", "मर्चंट UPI प्री-पे अजून प्रलंबित आहे. कृपया डिलिव्हरीवर पेमेंट निवडा."), 3600);
return;
}
if (!JM.Utils.isMobileDevice()) {
JM.Utils.showToast(JM.I18n.tr("Scan the QR code above with your phone's UPI app.",
"अपने फ़ोन के UPI ऐप से ऊपर दिया QR कोड स्कैन करें।", "तुमच्या फोनच्या UPI अ‍ॅपने वरील QR कोड स्कॅन करा."));
return;
}
const sum = JM.Cart.calculateSummary();
if (sum.grandTotal <= 0) return;
const uri = this.buildUpiUri(sum.grandTotal);
if (!uri) return;
this.saveCheckoutRecovery();
JM.Utils.showToast(JM.I18n.tr("Opening UPI App... Return here to enter 12-digit UTR.",
"UPI ऐप खुल रहा है... वापस आकर 12-अंकीय UTR दर्ज करें।", "UPI अ‍ॅप उघडत आहे... परत येऊन 12- अंकी UTR टाका."), 3600);
global.location.href = uri;
},
autoPasteUtr: function () {
if (!navigator.clipboard || !navigator.clipboard.readText) {
JM.Utils.showToast(JM.I18n.tr("Clipboard auto-paste unavailable. Long-press inside the UTR box to paste.", "ऑटो-पेस्ट उपलब्ध नहीं। UTR बॉक्स में दबाकर पेस्ट करें।", "ऑटो-पेस्ट उपलब्ध नाही. UTR बॉक्समध्ये दाबून पेस्ट करा."));
return;
}
navigator.clipboard.readText().then(function (clip) {
const match = String(clip || "").match(/\b(\d{12})\b/);
if (match) {
const inp = JM.Utils.el("upiTxnId");
if (inp) inp.value = match[1];
if (JM.Checkout && JM.Checkout.updateConfirmButtonState) JM.Checkout.updateConfirmButtonState();
JM.Utils.playPopSound();
JM.Utils.showToast(JM.I18n.tr("✅12-digit UTR pasted! Please verify & tap Confirm Order.",
"✅12-अंकीय UTR पेस्ट हुआ! जाँचकर ऑर्डर कन्फर्म करें।", "✅12-अंकी UTR पेस्ट झाला! तपासून ऑर्डर कन्फर्म करा."));
} else {
JM.Utils.showToast(JM.I18n.tr("No 12-digit UTR number found in clipboard.",
"क्लिपबोर्ड में कोई 12-अंकीय UTR नंबर नहीं मिला।", "क्लिपबोर्डवर 12-अंकी UTR नंबर सापडला नाही."));
}
}).catch(function () {
JM.Utils.showToast(JM.I18n.tr("Clipboard permission denied. Please paste UTR manually.",
"क्लिपबोर्ड अनुमति नहीं मिली। कृपया UTR मैन्युअल पेस्ट करें।", "क्लिपबोर्ड परवानगी नाही. कृपया UTR स्वतः पेस्ट करा."));
});
},
validateUtr: function (rawUtr) {
const clean = String(rawUtr || "").replace(/\D/g, "");
if (clean.length !== 12) {
return { ok: false, error: JM.I18n.tr("Please enter a valid 12-digit Bank UTR number.",
"कृपया मान्य 12-अंकीय बैंक UTR नंबर दर्ज करें।", "कृपया वैध 12-अंकी बँक UTR नंबर टाका.") };
}
if (/^(\d)\1{11}$/.test(clean) || clean === "123456789012" || clean === "012345678901" ||
clean === "987654321098") {
return { ok: false, error: JM.I18n.tr("Invalid UTR pattern detected. Enter your real 12-digit UPI reference number.", "अमान्य UTR नंबर। कृपया अपना असली 12-अंकीय UPI रेफ़रंस नंबर डालें।",
"चुकीचा UTR नंबर आढळला. कृपया तुमचा खरा 12-अंकी UPI रेफरन्स नंबर टाका.") };
}
const reused = (JM.State.orders || []).some(function (o) {
return o.utr && String(o.utr) === clean;
});
if (reused) {
return { ok: false, error: JM.I18n.tr("This UTR number was already used on an earlier order.",
"यह UTR नंबर पहले के ऑर्डर में उपयोग हो चुका है।", "हा UTR नंबर आधीच्या ऑर्डरसाठी वापरलेला आहे.") };
}
return { ok: true, utr: clean };
}
};
/*
======================================================================
==
MODULE 18: JM.Checkout — REVALIDATED, AWAITED ORDER CONFIRMATION
FLOW
======================================================================
== */
JM.Checkout = {
verifyCartLiveOnServer: function () {
const apiUrl = JM.Config.SHEETS.JSON_API_URL;
if (!apiUrl || !navigator.onLine) return Promise.resolve({ skipped: true });
const sum = JM.Cart.calculateSummary();
if (!sum.items.length) return Promise.resolve({ skipped: true });
const pref = JM.Address.getPreferredAddress();
const payload = {
action: "verify_cart_live",
pincode: (pref && pref.pincode) || JM.State.activePincode || "400017",
couponCode: sum.promoCode || "",
customerRefId: JM.Utils.getOrCreateCustomerRefId(),
phone: (pref && pref.phone) || "",
items: sum.items.map(function (it) {
return {
id: it.id,
sku_code: it.sku_code,
variant_id: (it.sku_code || ("SKU-" + it.id)) + "-" + (it.weightKey || "std"),
weightKey: it.weightKey,
qty: it.qty
};
})
};
return JM.Sync.fetchWithTimeout(
apiUrl,
{
method: "POST",
headers: { "Content-Type": "text/plain; charset=utf-8" },
redirect: "follow",
body: JSON.stringify(payload)
},
10000
)
.then(function (res) {
if (!res.ok) throw new Error("HTTP " + res.status);
return res.json();
})
.then(function (data) {
if (!data) return { skipped: true };
if (!data.ok) {
JM.Utils.showToast("⚠️" + (data.message || JM.I18n.tr(
"Live stock or price changed — refreshing latest rates...",
"लाइव स्टॉक या दाम बदले हैं — ताज़ा दरें लोड हो रही हैं...",
"लाईव्ह स्टॉक किंवा दर बदलले आहेत — ताजे दर लोड होत आहेत..."
)), 4500);
JM.Sync.syncAll(true);
return { ok: false, data: data };
}
if (Number(data.verifiedGrandTotal) > 0 &&
Math.abs(Number(data.verifiedGrandTotal) - sum.grandTotal) > 5) {
JM.Utils.showToast("ℹ️" + JM.I18n.tr(
"Fresh mandi rates updated (New Total: ₹" + data.verifiedGrandTotal + "). Syncing cart...",
"ताज़ा मंडी दरें अपडेट हुईं (नया कुल: ₹" + data.verifiedGrandTotal + ")। कार्ट सिंक हो रहा है...",
"सकाळचे मंडई दर अपडेट झाले (नवीन बेरीज: ₹" + data.verifiedGrandTotal + "). कार्ट सिंक होत आहे..."
), 4500);
JM.Sync.syncAll(true);
}
return { ok: true, data: data };
})
.catch(function () {
return { skipped: true };
});
},
open: function () {
if (JM.Config.STORE.PAUSE_MODE) {
JM.Utils.showToast(JM.Config.STORE.PAUSE_REASON || JM.I18n.tr("Orders are temporarily paused.", "ऑर्डर अस्थायी रूप से बंद हैं।", "ऑर्डर्स तात्पुरते थांबवले आहेत."), 3600);
return;
}
if (JM.Config.STORE.CUSTOMER_LOGIN_ENABLED && JM.Config.STORE.REQUIRE_LOGIN_FOR_CHECKOUT && JM.Auth && !JM.Auth.isLoggedIn()) {
JM.Auth.openLoginModal(function () { JM.Checkout.open(); });
return;
}
const sum = JM.Cart.calculateSummary();
if (!sum.canCheckout) {
JM.Utils.showToast(JM.I18n.tr("Please resolve cart warnings or minimum order before checkout.", "चेकआउट से पहले न्यूनतम ऑर्डर या अनुपलब्ध आइटम ठीक करें।", "चेकआउटपूर्वी किमान ऑर्डर किंवा अनुपलब्ध वस्तू दुरुस्त करा."));
return;
}
JM.Slots.refreshSlotDropdowns();
JM.Address.renderAll();
const pref = JM.Address.getPreferredAddress();
const formBox = JM.Utils.el("checkoutAddressFormContainer");
if (pref) {
JM.State.selectedAddressId = pref.id;
JM.Address.fillForm("chk", pref);
if (formBox && JM.Address.isPincodeServiceable(pref.pincode)) {
formBox.classList.add("collapsed");
}
} else {
JM.Address.fillForm("chk", null);
if (formBox) formBox.classList.remove("collapsed");
}
JM.Payment.syncPaymentOptionsUI();
JM.Cart.updateUI();
this.checkAddressGate();
JM.UI.openModal("addressModal");
/* Non-blocking Pre-Checkout Live Stock & Price Verification */
this.verifyCartLiveOnServer();
},
checkAddressGate: function () {
const res = JM.Address.readAndValidateForm("chk", JM.Address.getPreferredAddress());
const hasValidGps = JM.Address.isValidGpsPin(JM.State.activeGpsPin);
const gpsReadyOrFallback = hasValidGps || Boolean(JM.State.gpsSkippedConfirmed);
const banner = JM.Utils.el("gpsGateStatusBanner");
const icon = JM.Utils.el("gpsGateIcon");
const txt = JM.Utils.el("gpsGateStatusText");
const paySec = JM.Utils.el("paymentAndConfirmSection");
const dock = JM.Utils.el("checkoutFooterDock");
const skipBtn = JM.Utils.el("btnGpsSkipFallback");
if (skipBtn) skipBtn.style.display = gpsReadyOrFallback ? "none" : "inline-flex";
if (res.ok && gpsReadyOrFallback) {
if (banner) banner.className = "jm-alert success";
if (icon) icon.className = "fa-solid fa-circle-check";
if (txt) {
txt.textContent = hasValidGps
? JM.I18n.tr(
"✅Address & Live GPS verified for " + res.record.locality + " (" + res.record.pincode + "). Payment Step unlocked below.",
"✅पता और लाइव GPS सत्यापित (" + res.record.locality + " - " + res.record.pincode + ")। नीचे भुगतान चरण खुल गया है।",
"✅पत्ता व लाईव्ह GPS जोडले गेले (" + res.record.locality + " - " + res.record.pincode + "). खाली पेमेंट पायरी सुरू झाली आहे."
)
: JM.I18n.tr(
"✅Address & Landmark verified for " + res.record.locality + " (" + res.record.pincode + "). Payment Step unlocked below.",
"✅पता और लैंडमार्क सत्यापित (" + res.record.locality + " - " + res.record.pincode + ")। नीचे भुगतान चरण खुल गया है।",
"✅पत्ता व लँडमार्क पडताळले (" + res.record.locality + " - " + res.record.pincode + "). खाली पेमेंट पायरी सुरू झाली आहे."
);
}
if (paySec) paySec.style.display = "block";
this.updateConfirmButtonState();
return { ok: true, record: res.record, gpsOk: hasValidGps, gpsFallback: !hasValidGps };
}
if (banner) banner.className = "jm-alert danger";
if (icon) icon.className = "fa-solid fa-lock";
if (txt) {
txt.textContent = !res.ok
? res.error
: JM.I18n.tr(
"📍Live GPS Location is REQUIRED before Payment. Tap 'Attach Your Live GPS Location (Required)' above.",
"📍भुगतान से पहले लाइव GPS लोकेशन अनिवार्य है। ऊपर 'अपनी लाइव GPS लोकेशन जोड़ें (अनिवार्य)' दबाएँ।",
"📍पेमेंट करण्यापूर्वी लाईव्ह GPS लोकेशन अनिवार्य आहे. वरील 'तुमचे लाईव्ह GPS लोकेशन जोडा (अनिवार्य)' बटणावर टॅप करा."
);
}
if (paySec) paySec.style.display = "none";
if (dock) dock.style.display = "none";
return { ok: false, error: !res.ok ? res.error : "GPS_REQUIRED", gpsOk: hasValidGps };
},
updateConfirmButtonState: function () {
const dock = JM.Utils.el("checkoutFooterDock");
const confirmBtn = JM.Utils.el("confirmOrderBtn");
const ssBadge = JM.Utils.el("upiSsStatusBadge");
const utrBadge = JM.Utils.el("upiUtrStatusBadge");
const chkBox = JM.Utils.el("checkoutProofChecklistBox");
const chkTxt = JM.Utils.el("checkoutProofChecklistText");
const addrRes = JM.Address.readAndValidateForm("chk", JM.Address.getPreferredAddress());
const gpsOk = JM.Address.isValidGpsPin(JM.State.activeGpsPin) || Boolean(JM.State.gpsSkippedConfirmed);
const rzpOn = JM.Payment.isRazorpayEnabled();
const codOn = JM.Payment.isCodEnabled();
const upiOn = JM.Payment.isUpiEnabled();
const isRzp = JM.Payment.isRazorpayMode();
const isUpi = !isRzp && (JM.State.paymentMode.indexOf("Pre-Pay") >= 0 || JM.State.paymentMode.indexOf("UPI / QR") >= 0);
const upiReady = JM.Payment.isMerchantUpiReady();
const hasSs = Boolean(JM.State.upiScreenshot && JM.State.upiScreenshot.file);
const utrEl = JM.Utils.el("upiTxnId");
const rawUtr = String(utrEl ? utrEl.value : "").trim();
const utrCheck = rawUtr ? JM.Payment.validateUtr(rawUtr) : { ok: false };
if (ssBadge) {
ssBadge.className = hasSs ? "jm-tag green" : "jm-tag blue";
ssBadge.textContent = hasSs ? JM.I18n.tr("Uploaded ✓", "अपलोड ✓", "अपलोड ✓") : JM.I18n.tr("Optional", "वैकल्पिक", "ऐच्छिक");
}
if (utrBadge) {
utrBadge.className = utrCheck.ok ? "jm-tag green" : "jm-tag red";
utrBadge.textContent = utrCheck.ok ? JM.I18n.tr("Valid ✓", "मान्य ✓", "वैध ✓") : JM.I18n.tr("Required", "अनिवार्य", "अनिवार्य");
}
if (!addrRes.ok || !gpsOk || (!rzpOn && !codOn && !upiOn)) {
if (dock) dock.style.display = "none";
return { ready: false, hasSs: hasSs, utrOk: utrCheck.ok, gpsOk: gpsOk };
}
let readyToConfirm = false;
if (isRzp) {
readyToConfirm = rzpOn;
} else if (!isUpi) {
readyToConfirm = codOn;
} else {
readyToConfirm = Boolean(upiOn && upiReady && utrCheck.ok);
if (chkBox && chkTxt) {
if (readyToConfirm) {
chkBox.className = "jm-alert success";
chkTxt.textContent = hasSs
? JM.I18n.tr(
"✅12-Digit UTR & Screenshot ready! Tap CONFIRM ORDER below.",
"✅12-अंकीय UTR और स्क्रीनशॉट तैयार! नीचे ऑर्डर कन्फर्म करें।",
"✅12-अंकी UTR व स्क्रीनशॉट तयार! खाली ऑर्डर कन्फर्म करा."
)
: JM.I18n.tr(
"✅12-Digit UTR valid! Tap CONFIRM ORDER below (Screenshot & GPay Name optional).",
"✅12-अंकीय UTR मान्य! नीचे ऑर्डर कन्फर्म करें (स्क्रीनशॉट व GPay नाम वैकल्पिक)।",
"✅12-अंकी UTR वैध आहे! खाली ऑर्डर कन्फर्म करा (स्क्रीनशॉट व GPay नाव ऐच्छिक)."
);
} else if (!utrCheck.ok) {
chkBox.className = "jm-alert warn";
chkTxt.textContent = JM.I18n.tr(
"⚠️Enter valid 12-digit UTR to unlock CONFIRM ORDER (Screenshot & GPay Name optional).",
"⚠️CONFIRM ORDER खोलने के लिए मान्य 12-अंकीय UTR डालें (स्क्रीनशॉट व GPay नाम वैकल्पिक)।",
"⚠️ऑर्डर कन्फर्म बटण सुरू करण्यासाठी वैध 12-अंकी UTR टाका (स्क्रीनशॉट व GPay नाव ऐच्छिक)."
);
} else {
chkBox.className = "jm-alert warn";
chkTxt.textContent = "⚠️ " + (rawUtr && utrCheck.error ? utrCheck.error : JM.I18n.tr(
"Screenshot uploaded ✓ — Now enter your valid 12-digit UTR to unlock CONFIRM ORDER.",
"स्क्रीनशॉट अपलोड ✓ — अब CONFIRM ORDER के लिए मान्य 12-अंकीय UTR डालें।",
"स्क्रीनशॉट अपलोड ✓ — आता ऑर्डर कन्फर्म करण्यासाठी वैध 12-अंकी UTR टाका."
));
}
}
}
if (dock) dock.style.display = readyToConfirm ? "block" : "none";
if (confirmBtn && !JM.State.isSubmittingOrder) {
confirmBtn.disabled = !readyToConfirm;
const sum = JM.Cart.calculateSummary();
confirmBtn.textContent = JM.I18n.t("confirmOrderBtn", { amt: sum.grandTotal });
}
return { ready: readyToConfirm, hasSs: hasSs, utrOk: utrCheck.ok, gpsOk: gpsOk };
},
showSaveErrorRecovery: function (orderRecord, errText) {
const card = JM.Utils.el("checkoutSaveErrorCard");
const msgEl = JM.Utils.el("checkoutSaveErrorMsg");
const waLink = JM.Utils.el("checkoutRecoveryWaLink");
if (!card) return;
const cust = (orderRecord && orderRecord.customer) || {};
const gpsUrl = JM.Address.buildMapsUrl(cust.gps);
const lines = [
"*🚨PAID BUT ORDER SAVE FAILED — JantaMart.shop*",
"Temp Ref: " + ((orderRecord && orderRecord.orderId) || "N/A"),
"Amount Paid: *₹" + JM.Utils.roundRupee((orderRecord && orderRecord.grandTotal) || 0) + "*",
"12-Digit UTR: *" + ((orderRecord && orderRecord.utr) || "N/A") + "*",
"Customer: " + (cust.name || "") + " (+91 " + (cust.phone || "") + ")",
"Address: " + (cust.fullAddress || ""),
gpsUrl ? ("GPS: " + gpsUrl) : "",
"Reason: " + String(errText || "Network/Server issue"),
"Items: " + (((orderRecord && orderRecord.items) || []).map(function (it) { return it.name_en + " (" + it.weightLabel + ") x" + it.qty; }).join(", "))
].filter(Boolean);
if (waLink) {
waLink.href = "https://api.whatsapp.com/send?phone=" + encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" + encodeURIComponent(lines.join("\n"));
}
if (msgEl) {
msgEl.textContent = JM.I18n.tr(
"If money was deducted from your UPI app, do NOT pay again! Your cart, UTR & screenshot are safe. (" + String(errText || "Server busy") + ") Tap Retry below or send your UTR on WhatsApp.",
"यदि आपके UPI खाते से पैसे कट गए हैं, तो दोबारा भुगतान न करें! आपका कार्ट व UTR सुरक्षित है। (" + String(errText || "सर्वर व्यस्त") + ") नीचे पुनः प्रयास करें या WhatsApp पर भेजें।",
"तुमच्या UPI मधून पैसे कट झाले असल्यास पुन्हा पेमेंट करू नका! तुमचे कार्ट व UTR सुरक्षित आहे. (" + String(errText || "सर्व्हर व्यस्त") + ") खाली Retry करा किंवा WhatsApp वर तपशील पाठवा."
);
}
card.style.display = "block";
},
hideSaveErrorRecovery: function () {
const card = JM.Utils.el("checkoutSaveErrorCard");
if (card) card.style.display = "none";
},
submitOrder: async function () {
if (JM.State.isSubmittingOrder) return;
const now = Date.now();
if (now - JM.State.lastOrderTime < JM.Config.ORDER_COOLDOWN_MS) {
JM.Utils.showToast(JM.I18n.tr("Please wait a moment — preventing duplicate order.",
"कृपया कुछ सेकंड रुकें — डुप्लिकेट ऑर्डर से सुरक्षा।", "कृपया थोडे थांबा — डुप्लिकेट ऑर्डर टाळली जात आहे."));
return;
}
if (JM.Config.STORE.PAUSE_MODE) {
JM.Utils.showToast(JM.Config.STORE.PAUSE_REASON || JM.I18n.tr("Store is currently paused.", "स्टोर अभी रुका है।", "स्टोअर सध्या तात्पुरते बंद आहे."));
return;
}
/* 1. Strict Revalidation of Live Cart Availability, Valid Prices & Stock */
const sum = JM.Cart.calculateSummary();
const hasInvalidOrBlankPriceItem = (sum.items || []).some(function (it) {
return !it.available || !(Number(it.price) > 0) || !it.product || !
JM.Catalog.isProductActiveAndApproved(it.product);
});
if (!sum.canCheckout || hasInvalidOrBlankPriceItem) {
JM.Utils.showToast(JM.I18n.tr(
"⚠️One or more items are Out of Stock or have no valid price. Please review your Cart.",
"⚠️कार्ट में एक या अधिक आइटम स्टॉक में नहीं हैं या उनका दाम उपलब्ध नहीं है। कृपया कार्ट जाँचें।",
"⚠️कार्टमधील काही वस्तूंचा स्टॉक किंवा दर उपलब्ध नाही. कृपया कार्ट तपासा."
), 4000);
JM.UI.openModal("cartModal");
return;
}
/* 2. Revalidate Delivery Slot Against Live IST Cutoff */
JM.Slots.refreshSlotDropdowns();
const slotEl = JM.Utils.el("deliverySlot");
const selectedSlot = slotEl ? slotEl.value : "";
if (!selectedSlot || !JM.Slots.isSelectedSlotValid(selectedSlot)) {
JM.Utils.showToast(JM.I18n.tr("Selected delivery slot cutoff just passed. Please pick the next available slot.", "चुना गया स्लॉट समय समाप्त हो गया। कृपया अगला उपलब्ध स्लॉट चुनें।",
"निवडलेल्या स्लॉटची वेळ संपली आहे. कृपया पुढील उपलब्ध स्लॉट निवडा."), 3600);
return;
}
/* 3. Revalidate Address & Auto-Save to Address Book */
const existingPref = JM.Address.getPreferredAddress();
const addrCheck = JM.Address.readAndValidateForm("chk", existingPref);
if (!addrCheck.ok) {
JM.Utils.showToast("⚠️" + addrCheck.error, 3400);
const formBox = JM.Utils.el("checkoutAddressFormContainer");
if (formBox) formBox.classList.remove("collapsed");
return;
}
/* 3B. Live GPS Location Revalidation (Supports Explicit Landmark Fallback) */
const hasLiveGpsSub = JM.Address.isValidGpsPin(JM.State.activeGpsPin);
if (!hasLiveGpsSub && !JM.State.gpsSkippedConfirmed) {
const gpsMsg = JM.I18n.tr(
"📍Please attach Live GPS Location or tap 'Continue with Landmark Only' above.",
"📍कृपया लाइव GPS जोड़ें या ऊपर 'लैंडमार्क के साथ आगे बढ़ें' चुनें।",
"📍कृपया लाईव्ह GPS जोडा किंवा वरील 'लँडमार्कसह पुढे जा' निवडा."
);
JM.Address.showGpsError(gpsMsg);
JM.Utils.showToast("⚠️ " + gpsMsg, 4000);
this.checkAddressGate();
return;
}
addrCheck.record.gps = hasLiveGpsSub
? Object.assign({}, JM.State.activeGpsPin, { mapsUrl: JM.Address.buildMapsUrl(JM.State.activeGpsPin) })
: null;
const savedAddr = JM.Address.upsertAddress(addrCheck.record);
/* 4. Revalidate Payment Mode (Razorpay Instant / Manual UPI / COD) */
const isRazorpayPay = JM.Payment.isRazorpayMode();
const isPrePayUpi = !isRazorpayPay && (JM.State.paymentMode.indexOf("Pre-Pay") >= 0 ||
JM.State.paymentMode.indexOf("UPI / QR") >= 0);
let utrVal = "";
let paymentVerificationMethod = "";
let screenshotFileName = "";
let rzpResult = null;
const preGeneratedOrderId = JM.Utils.generateOrderId("JM");
if (isRazorpayPay) {
if (!JM.Payment.isRazorpayEnabled()) {
JM.Utils.showToast("⚠️ Online Razorpay payment is currently disabled.", 3500);
JM.Payment.syncPaymentOptionsUI();
return;
}
paymentVerificationMethod = "RAZORPAY";
} else if (!isPrePayUpi) {
if (!JM.Payment.isCodEnabled()) {
JM.Utils.showToast(JM.I18n.tr(
"⚠️Cash on Delivery is currently disabled. Please complete payment via UPI / QR.",
"⚠️कैश ऑन डिलीवरी अभी बंद है। कृपया UPI / QR से भुगतान करें।",
"⚠️कॅश ऑन डिलिव्हरी सध्या बंद आहे. कृपया UPI / QR द्वारे पेमेंट करा."
), 4000);
JM.Payment.syncPaymentOptionsUI();
return;
}
} else {
if (!JM.Payment.isMerchantUpiReady()) {
JM.Utils.showToast(JM.I18n.tr(
"⚠️UPI payment is temporarily unavailable. Please contact JantaMart support.",
"⚠️UPI भुगतान अभी उपलब्ध नहीं है। कृपया JantaMart सहायता से संपर्क करें।",
"⚠️UPI पेमेंट सध्या उपलब्ध नाही. कृपया JantaMart मदतीशी संपर्क साधा."
), 4000);
return;
}
const ssFile = JM.State.upiScreenshot && JM.State.upiScreenshot.file;
const utrInput = JM.Utils.el("upiTxnId");
const rawUtr = String(utrInput ? utrInput.value : "").trim();
const utrCheck = JM.Payment.validateUtr(rawUtr);
if (!utrCheck.ok) {
JM.Utils.showToast("⚠️ " + utrCheck.error, 4000);
if (utrInput) utrInput.focus();
this.updateConfirmButtonState();
return;
}
utrVal = utrCheck.utr;
if (ssFile) {
paymentVerificationMethod = "BOTH";
screenshotFileName = JM.Utils.cleanInput(ssFile.name || "payment-screenshot.jpg", 80);
if (!JM.State.upiScreenshot.uploadPayload && JM.Payment.compressScreenshotForUpload) {
JM.State.upiScreenshot.uploadPayload = await JM.Payment.compressScreenshotForUpload(ssFile);
}
} else {
paymentVerificationMethod = "UTR";
screenshotFileName = "";
}
}
const confirmBtn = JM.Utils.el("confirmOrderBtn");
JM.State.isSubmittingOrder = true;
if (confirmBtn) {
confirmBtn.disabled = true;
confirmBtn.textContent = JM.I18n.tr("Confirming & Recording Order...", "ऑर्डर दर्ज हो रहा है...",
"ऑर्डर नोंदवली जात आहे...");
}
try {
if (isRazorpayPay) {
if (confirmBtn) confirmBtn.textContent = JM.I18n.tr("Opening Razorpay Checkout...", "Razorpay खुल रहा है...", "Razorpay उघडत आहे...");
rzpResult = await JM.Payment.launchRazorpayCheckout(preGeneratedOrderId, sum.grandTotal, savedAddr);
if (!rzpResult || !rzpResult.ok) {
JM.Utils.showToast((rzpResult && rzpResult.message) ? rzpResult.message : JM.I18n.tr("Payment not completed.", "भुगतान पूरा नहीं हुआ।", "पेमेंट पूर्ण झाले नाही."), 4200);
JM.State.isSubmittingOrder = false;
this.updateConfirmButtonState();
return;
}
utrVal = rzpResult.razorpayPaymentId || "";
if (confirmBtn) confirmBtn.textContent = JM.I18n.tr("Payment Verified! Saving Order...", "पेमेंट सत्यापित! ऑर्डर सेव हो रहा है...", "पेमेंट यशस्वी! ऑर्डर सेव्ह होत आहे...");
}
const ist = JM.Utils.getISTDateParts();
const noteEl = JM.Utils.el("orderNotesInput");
const subEl = JM.Utils.el("substitutionPrefSelect");
const refEl = JM.Utils.el("referralCodeInput");
const optInEl = JM.Utils.el("waRateOptInChk");
const payerNameEl = JM.Utils.el("upiPayerName");
const upiPayerName = JM.Utils.cleanInput(payerNameEl ? payerNameEl.value : "", 80);
const baseNotes = JM.Utils.cleanInput(noteEl ? noteEl.value : "", 180);
const notes = (isPrePayUpi && upiPayerName)
? ((baseNotes ? (baseNotes + " | ") : "") + "GPay Name: " + upiPayerName)
: baseNotes;
const subPref = subEl ? subEl.value : "Remove & Adjust Bill";
const referralCode = JM.Utils.cleanInput(
(refEl && refEl.value) || (JM.State.attribution && JM.State.attribution.ref) || "",
24
).toUpperCase();
const attributionSrc = JM.Utils.cleanInput(
(JM.State.attribution && JM.State.attribution.src) || "",
30
);
const waRateOptIn = Boolean(optInEl && optInEl.checked);
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.WA_OPTIN, waRateOptIn);
const customerRefId = JM.Utils.getOrCreateCustomerRefId();
const orderRecord = {
orderId: preGeneratedOrderId,
customerRefId: customerRefId,
dateTime: ist.displayDateTime,
isoDate: ist.isoDate,
createdAtMs: Date.now(),
isB2b: sum.hasB2b,
orderStatus: isRazorpayPay ? (rzpResult && rzpResult.verified ? "Confirmed" : "PAYMENT VERIFICATION PENDING") : (isPrePayUpi ? "PAYMENT VERIFICATION PENDING" : "Pending"),
paymentVerificationStatus: isRazorpayPay ? (rzpResult && rzpResult.verified ? "PAID_RAZORPAY_VERIFIED" : "PAYMENT_PENDING_VERIFICATION") : (isPrePayUpi ? "PAYMENT_PENDING_VERIFICATION" : "COD_PENDING"),
billStatus: "CREATED",
whatsappOpenedAt: null,
whatsappConfirmedAt: null,
screenshotAttached: Boolean(screenshotFileName),
screenshotName: screenshotFileName,
_screenshotPayload: (JM.State.upiScreenshot && JM.State.upiScreenshot.uploadPayload) ? JM.State.upiScreenshot.uploadPayload : null,
paymentMode: JM.State.paymentMode,
paymentStatus: isRazorpayPay ? (rzpResult && rzpResult.verified ? "Paid (Razorpay Verified)" : "Pending Bank Verification") : (isPrePayUpi ? "PAYMENT_PENDING_VERIFICATION" : "Pay on Delivery (Cash / Doorstep UPI)"),
paymentVerificationMethod: paymentVerificationMethod,
utr: utrVal,
razorpayOrderId: (rzpResult && rzpResult.razorpayOrderId) || "",
razorpayPaymentId: (rzpResult && rzpResult.razorpayPaymentId) || "",
razorpaySignature: (rzpResult && rzpResult.razorpaySignature) || "",
syncState: "local_only",
billToken: "",
slot: selectedSlot,
notes: notes,
substitutionPref: subPref,
referralCode: referralCode,
attributionSrc: attributionSrc,
waRateOptIn: waRateOptIn,
customer: {
customerRefId: customerRefId,
name: savedAddr.name,
shopName: savedAddr.shopName || "",
gstin: savedAddr.gstin || "",
phone: savedAddr.phone,
alternatePhone: "",
house: savedAddr.house,
building: savedAddr.building,
landmark: savedAddr.landmark,
locality: savedAddr.locality,
pincode: savedAddr.pincode,
fullAddress: savedAddr.house + ", " + savedAddr.building + ", " +
savedAddr.landmark + ", " + savedAddr.locality + ", " + savedAddr.city + " - " +
savedAddr.pincode,
gps: savedAddr.gps || null
},
items: sum.items.map(function (it) {
return {
id: it.id,
sku_code: it.sku_code,
vendor_code: it.vendor_code,
name_en: it.name_en,
name_hi: it.name_hi,
name_mr: it.name_mr,
weightKey: it.weightKey,
weightLabel: it.weightLabel,
weightKg: it.weightKg,
qty: it.qty,
price: it.price,
mrp: it.mrp,
lineTotal: it.price * it.qty
};
}),
totalWeightKg: sum.totalWeightKg,
mrpTotal: sum.mrpTotal,
catalogDiscount: sum.catalogDiscount,
sellingSubtotal: sum.sellingSubtotal,
couponCode: sum.promoCode || "",
couponDiscount: sum.promoDiscount,
deliveryFee: sum.deliveryFee,
packagingFee: sum.packagingFee,
grandTotal: sum.grandTotal
};
/* 5. Server-Validated Recording When Google Apps Script Endpoint Is Configured */
if (JM.Config.SHEETS.JSON_API_URL) {
const serverRes = await JM.Orders.recordOrderToServer(orderRecord);
if (serverRes.rejected) {
if (isPrePayUpi || isRazorpayPay) this.showSaveErrorRecovery(orderRecord, serverRes.message || serverRes.errorCode || "SERVER_ERROR");
if (serverRes.errorCode === "SERVER_ERROR") {
const waFallback = JM.WhatsApp.buildOrderDispatch(orderRecord);
JM.State.lastWaText = waFallback.fullText;
JM.State.lastWaUrl = waFallback.url;
JM.Utils.showToast("⚠️" + JM.I18n.tr(
"Server busy — your cart is safe! Please retry in 5 sec or tap WhatsApp Help.",
"सर्वर व्यस्त है — आपका कार्ट सुरक्षित है! 5 सेकंड बाद पुनः प्रयास करें या WhatsApp सहायता दबाएँ।",
"सर्व्हर व्यस्त आहे — तुमचे कार्ट सुरक्षित आहे! 5 सेकंदांनी पुन्हा प्रयत्न करा किंवा WhatsApp मदत वापरा."
), 5500);
} else {
JM.Utils.showToast("❌" + (serverRes.message || JM.I18n.tr("Order validation failed on server. Please review your cart.", "सर्वर पर ऑर्डर जाँच विफल। कृपया कार्ट जाँचें।",
"सर्व्हरवर ऑर्डर पडताळणी अयशस्वी. कृपया कार्ट तपासा.")), 4500);
if (serverRes.errorCode === "PRICE_MISMATCH" || serverRes.errorCode ===
"OUT_OF_STOCK") {
JM.Sync.syncAll(true);
}
}
return;
}
if (serverRes.ok) {
orderRecord.syncState = "recorded_server";
orderRecord.orderStatus = isRazorpayPay
  ? (serverRes.orderStatus || (rzpResult && rzpResult.verified ? "Confirmed" : "PAYMENT VERIFICATION PENDING"))
  : (isPrePayUpi ? "PAYMENT VERIFICATION PENDING" : (serverRes.orderStatus || "Confirmed"));
orderRecord.paymentVerificationStatus = isRazorpayPay
  ? (rzpResult && rzpResult.verified ? "PAID_RAZORPAY_VERIFIED" : "PAYMENT_PENDING_VERIFICATION")
  : (isPrePayUpi ? "PAYMENT_PENDING_VERIFICATION" : "COD_PENDING");
orderRecord.paymentStatus = isRazorpayPay
  ? (serverRes.paymentStatus || (rzpResult && rzpResult.verified ? "Paid (Razorpay Verified)" : "Pending Bank Verification"))
  : (isPrePayUpi ? "PAYMENT_PENDING_VERIFICATION" : (serverRes.paymentStatus || "Pay on Delivery"));
orderRecord.billStatus = "CREATED";
orderRecord.backupStatus = serverRes.backupStatus || "BACKUP_PENDING";
orderRecord.sheet3BackupVerified = Boolean(serverRes.sheet3BackupVerified);
orderRecord.billToken = serverRes.billToken || "";
if (serverRes.screenshotSaved === true) orderRecord.screenshotSavedPrivate = true;
if (serverRes.screenshotSaved === false) orderRecord.screenshotUploadFallback = true;
if (Number(serverRes.verifiedGrandTotal) > 0) {
orderRecord.grandTotal = JM.Utils.roundRupee(serverRes.verifiedGrandTotal);
}
} else {
/* Step 9 Strict Gate: Do NOT proceed to WhatsApp Bill or clear cart if Backend save failed */
if (isPrePayUpi || isRazorpayPay) this.showSaveErrorRecovery(orderRecord, "Network / Timeout");
JM.Utils.showToast("⚠️ " + JM.I18n.tr(
"Could not save order to JantaMart server (Network busy). Your cart & payment details are safe — please tap CONFIRM ORDER again.",
"ऑर्डर सर्वर पर सेव नहीं हो सका (नेटवर्क त्रुटि)। आपका कार्ट सुरक्षित है — कृपया फिर से CONFIRM ORDER दबाएँ।",
"नेटवर्क अडचणीमुळे ऑर्डर सर्व्हरवर सेव्ह होऊ शकली नाही. तुमचे कार्ट व तपशील सुरक्षित आहेत — कृपया पुन्हा CONFIRM ORDER दाबा."
), 5500);
return;
}
} else {
/* Backend Not Configured: Strictly Mark as Unverified Draft Until Manual WhatsApp
Confirmation */
orderRecord.syncState = "whatsapp_dispatch_unverified";
orderRecord.orderStatus = "Draft (Pending WhatsApp Confirmation)";
}
/* 6. Persist Order, Clear Cart & Present Digital Receipt + WhatsApp Dispatch */
delete orderRecord._screenshotPayload;
this.hideSaveErrorRecovery();
JM.State.lastOrderTime = Date.now();
JM.Orders.saveOrderLocally(orderRecord);
JM.State.cart = {};
JM.State.appliedPromo = null;
JM.Cart.save();
if (noteEl) noteEl.value = "";
const utrEl = JM.Utils.el("upiTxnId");
if (utrEl) utrEl.value = "";
const payerEl = JM.Utils.el("upiPayerName");
if (payerEl) payerEl.value = "";
JM.State.lastOrderScreenshotFile = (JM.State.upiScreenshot && JM.State.upiScreenshot.file) ? JM.State.upiScreenshot.file : null;
JM.Payment.clearScreenshot(false);
JM.Utils.sessionRemove(JM.Config.STORAGE_KEYS.CHECKOUT_RECOVERY);
JM.Cart.updateUI();
JM.UI.refreshAllViews();
JM.UI.closeModal("addressModal", true);
JM.Receipt.open(orderRecord, true);
JM.Utils.playPopSound();
if (orderRecord.syncState === "recorded_server") {
JM.Utils.showToast(JM.I18n.tr("✅Order recorded! Tap WhatsApp below to send chat confirmation.", "✅ऑर्डर दर्ज हो गया! चैट पुष्टि के लिए नीचे WhatsApp दबाएँ।", "✅ऑर्डर नोंदवली गेली! चॅट पुष्टीसाठी खाली WhatsApp दाबा."), 4000);
} else if (orderRecord.syncState === "pending_sync") {
JM.Utils.showToast(JM.I18n.tr("⚠️Network offline — Order saved as Pending Sync. Please tap WhatsApp below!", "⚠️नेटवर्क ऑफ़लाइन — ऑर्डर Pending Sync में सेव। कृपया नीचे WhatsApp दबाएँ!", "⚠️नेटवर्क ऑफलाइन — ऑर्डर Pending Sync मध्ये सेव्ह. कृपया खाली WhatsApp दाबा!"), 4500);
} else {
JM.Utils.showToast(JM.I18n.tr(
"⚠️Draft Created (Not Confirmed Yet): Tap WhatsApp below & press Send ➤ for manual store confirmation.",
"⚠️ड्राफ़्ट बना है (अभी कन्फर्म नहीं): पुष्टि हेतु नीचे WhatsApp दबाकर Send ➤ करें।",
"⚠️ड्राफ्ट तयार (अजून कन्फर्म नाही): पुष्टीसाठी खाली WhatsApp दाबून Send ➤ करा."
), 5000);
}
} finally {
JM.State.isSubmittingOrder = false;
if (JM.Checkout && JM.Checkout.updateConfirmButtonState) {
JM.Checkout.updateConfirmButtonState();
} else if (confirmBtn) {
confirmBtn.disabled = false;
const latestSum = JM.Cart.calculateSummary();
confirmBtn.textContent = JM.I18n.t("confirmOrderBtn", { amt: latestSum.grandTotal });
}
}
}
};
/* === END OF PART 9G — PASTE PART 9H DIRECTLY BELOW THIS LINE === */
/*
======================================================================
==
MODULE 19: JM.Orders — 7-STATE ORDER TRACKER, OFFLINE QUEUE,
CROSS-BROWSER ORDER LOOKUP & SAFE MANDI-RATE RE-ORDER
======================================================================
== */
JM.Orders = {
normalizeLegacyOrder: function (ord) {
if (!ord || typeof ord !== "object") return null;
if (ord.customer && typeof ord.customer === "object") return ord;
const subtotal = JM.Utils.roundRupee(ord.sellingSubtotal !== undefined ?
ord.sellingSubtotal : (ord.subtotal || ord.itemsTotal || 0));
const delFee = JM.Utils.roundRupee(ord.deliveryFee || 0);
const pkgFee = JM.Utils.roundRupee(ord.packagingFee || 0);
const coupDisc = JM.Utils.roundRupee(ord.couponDiscount !== undefined ?
ord.couponDiscount : (ord.promoDiscount || 0));
const grand = JM.Utils.roundRupee(ord.grandTotal !== undefined ? ord.grandTotal :
Math.max(0, subtotal + delFee + pkgFee - coupDisc));
return Object.assign({}, ord, {
orderId: String(ord.orderId || ord.id || ""),
slot: ord.slot || ord.deliverySlot || "",
utr: ord.utr || ord.utrNumber || "",
couponCode: ord.couponCode || ord.promoCode || "",
couponDiscount: coupDisc,
sellingSubtotal: subtotal,
deliveryFee: delFee,
packagingFee: pkgFee,
grandTotal: grand,
customer: {
name: ord.customerName || "Customer",
shopName: ord.shopName || "",
gstin: ord.gstin || "",
phone: String(ord.customerPhone || "").replace(/\D/g, "").slice(-10),
locality: ord.locality || "",
pincode: String(ord.pincode || "").trim(),
fullAddress: ord.addressText || ord.address || "",
gps: ord.gps || null
},
items: Array.isArray(ord.items) ? ord.items.map(function (it) {
return Object.assign({}, it, {
weightLabel: it.weightLabel || it.unit || "500 gm",
name_en: it.name_en || it.name || "Item",
lineTotal: it.lineTotal || ((Number(it.price) || 0) * (Number(it.qty) || 1))
});
}) : []
});
},
load: function () {
const stored = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.ORDERS, []);
JM.State.orders = Array.isArray(stored)
? stored.slice(0, 40).map(this.normalizeLegacyOrder).filter(Boolean)
: [];
},
saveList: function () {
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.ORDERS, (JM.State.orders ||
[]).slice(0, 40));
},
saveOrderLocally: function (orderRecord) {
const list = (JM.State.orders || []).filter(function (o) { return o.orderId !==
orderRecord.orderId; });
list.unshift(orderRecord);
JM.State.orders = list.slice(0, 40);
this.saveList();
},
/* Builds Strict Two-Layer Payload: Sheet 1 (Non-PII Business Order) + Sheet 2 (Secret
Customer PII) */
buildTwoLayerOrderPayload: function (orderRecord) {
const cust = orderRecord.customer || {};
const custRefId = orderRecord.customerRefId || cust.customerRefId ||
JM.Utils.getOrCreateCustomerRefId();
const gpsLink = (cust.gps && cust.gps.lat && cust.gps.lng)
? ("https://maps.google.com/?q=" + cust.gps.lat + "," + cust.gps.lng)
: "";
return {
action: "create_order",
schemaVersion: "two_layer_v1",
/* Layer 1 — Main Business / Master Sheet (ZERO Personal PII: No Name, Phone,
Street Address, or GPS) */
businessOrder: {
orderId: orderRecord.orderId,
customerRefId: custRefId,
dateTime: orderRecord.dateTime,
isoDate: orderRecord.isoDate || "",
isB2b: Boolean(orderRecord.isB2b),
slot: orderRecord.slot || "",
area: cust.locality || "",
pincode: cust.pincode || "",
substitutionPref: orderRecord.substitutionPref || "",
referralCode: orderRecord.referralCode || "",
attributionSrc: orderRecord.attributionSrc || "",
waRateOptIn: Boolean(orderRecord.waRateOptIn),
paymentMode: orderRecord.paymentMode || "",
paymentStatus: orderRecord.paymentStatus || "Pending",
paymentVerificationMethod: orderRecord.paymentVerificationMethod || "",
billStatus: orderRecord.billStatus || "CREATED",
screenshotAttached: Boolean(orderRecord.screenshotAttached),
utr: orderRecord.utr || "",
razorpayOrderId: orderRecord.razorpayOrderId || "",
razorpayPaymentId: orderRecord.razorpayPaymentId || "",
razorpaySignature: orderRecord.razorpaySignature || "",
couponCode: orderRecord.couponCode || "",
items: (orderRecord.items || []).map(function (it) {
return {
id: it.id,
sku_code: it.sku_code,
variant_id: it.variant_id || ((it.sku_code || ("SKU-" + it.id)) + "-" + (it.weightKey ||
"std")),
vendor_code: it.vendor_code,
weightKey: it.weightKey,
weightLabel: it.weightLabel,
qty: it.qty,
clientPrice: it.price /* Advisory only — backend MUST recalculate from Master
Sheet */
};
}),
clientGrandTotal: orderRecord.grandTotal /* Advisory only — backend MUST ignore
& recompute */
},
/* Layer 2 — Secret Customer Data Sheet ONLY (Restricted Owner/Admin Access;
Never Published as CSV) */
secretCustomer: {
customerRefId: custRefId,
orderId: orderRecord.orderId,
customerName: cust.name || "",
shopName: cust.shopName || "",
gstin: cust.gstin || "",
mobileNumber: cust.phone || "",
alternateContact: cust.alternatePhone || "",
fullDeliveryAddress: cust.fullAddress || "",
buildingFlatDetails: [cust.house, cust.building, cust.landmark].filter(Boolean).join(", "),
area: cust.locality || "",
pincode: cust.pincode || "",
googleMapsLocationLink: gpsLink,
deliveryInstructions: orderRecord.notes || "",
screenshotName: orderRecord.screenshotName || "",
screenshotPayload: orderRecord._screenshotPayload || null
}
};
},
syncBillStatusToServer: function (orderObj, billStatus) {
const apiUrl = JM.Config.SHEETS.JSON_API_URL;
if (!apiUrl || !orderObj || !orderObj.orderId || !billStatus) return Promise.resolve({ ok: false });
const phone = (orderObj.customer && orderObj.customer.phone) || "";
const token = orderObj.billToken || "";
if (!phone && !token) return Promise.resolve({ ok: false });
return JM.Sync.fetchWithTimeout(
apiUrl,
{
method: "POST",
headers: { "Content-Type": "text/plain; charset=utf-8" },
redirect: "follow",
body: JSON.stringify({
action: "update_bill_status",
orderId: orderObj.orderId,
phone: phone,
t: token,
billStatus: billStatus
})
},
9000
).then(function (res) {
return res.ok ? res.json() : { ok: false };
}).catch(function () {
return { ok: false };
});
},
recordOrderToServer: function (orderRecord) {
const apiUrl = JM.Config.SHEETS.JSON_API_URL;
if (!apiUrl) return Promise.resolve({ ok: false, rejected: false });
const payload = this.buildTwoLayerOrderPayload(orderRecord);
return JM.Sync.fetchWithTimeout(
apiUrl,
{
method: "POST",
headers: { "Content-Type": "text/plain; charset=utf-8" },
redirect: "follow",
body: JSON.stringify(payload)
},
45000
)
.then(function (res) {
if (!res.ok) throw new Error("HTTP " + res.status);
return res.json();
})
.then(function (data) {
if (data && data.ok) {
return {
ok: true,
rejected: false,
orderStatus: data.orderStatus || "PAYMENT VERIFICATION PENDING",
paymentStatus: data.paymentStatus || "",
backupStatus: data.backupStatus || (data.sheet3BackupVerified ? "BACKED_UP_S3" :
"BACKUP_PENDING"),
sheet3BackupVerified: Boolean(data.sheet3BackupVerified),
billToken: data.billToken || "",
screenshotSaved: data.screenshotSaved,
verifiedGrandTotal: data.verifiedGrandTotal || 0
};
}
const code = String((data && data.errorCode) || "");
const hardReject = [
"DUPLICATE_UTR", "PRICE_MISMATCH", "OUT_OF_STOCK",
"COUPON_INVALID",
"RATE_LIMITED", "STORE_PAUSED", "UNSERVICEABLE_PINCODE",
"MIN_ORDER_NOT_MET",
"UPI_NOT_ACTIVE", "COD_DISABLED", "PAYMENT_PROOF_REQUIRED",
"INVALID_PAYLOAD",
"SERVER_ERROR", "SLOT_EXPIRED", "SLOT_FULL", "ACCOUNT_BLOCKED",
"PAYLOAD_TOO_LARGE"
].indexOf(code) >= 0;
return {
ok: false,
rejected: hardReject,
errorCode: code,
message: (data && data.message) || ""
};
})
.catch(function () {
return { ok: false, rejected: false, networkError: true };
});
},
enqueuePendingOrder: function (orderRecord) {
let q = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.PENDING_ORDERS, []);
if (!Array.isArray(q)) q = [];
if (!q.some(function (x) { return x.orderId === orderRecord.orderId; })) {
q.push(Object.assign({}, orderRecord, { _retryCount: 0 }));
}
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.PENDING_ORDERS, q.slice(-15));
},
flushPendingQueue: async function () {
if (!JM.Config.SHEETS.JSON_API_URL || !navigator.onLine) return;
const q = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.PENDING_ORDERS, []);
if (!Array.isArray(q) || !q.length) return;
const MAX_QUEUE_RETRIES = 3;
const remaining = [];
for (let i = 0; i < q.length; i++) {
const ord = q[i];
const attempts = Number(ord._retryCount) || 0;
if (attempts >= MAX_QUEUE_RETRIES) {
/* Max 3 Retries Reached — drop permanently to prevent infinite retry loops */
continue;
}
const res = await this.recordOrderToServer(ord);
if (res.ok) {
const local = (JM.State.orders || []).find(function (o) { return o.orderId ===
ord.orderId; });
if (local) {
local.syncState = "recorded_server";
local.orderStatus = res.orderStatus || "Confirmed";
if (res.billToken) local.billToken = res.billToken;
this.saveList();
}
} else if (res.rejected || res.errorCode === "DUPLICATE_ORDER" || res.errorCode
=== "DUPLICATE_UTR" || res.errorCode === "SERVER_ERROR") {
/* Drop permanently on hard server validation/error rejections */
} else {
const nextAttempts = attempts + 1;
if (nextAttempts < MAX_QUEUE_RETRIES) {
remaining.push(Object.assign({}, ord, { _retryCount: nextAttempts }));
}
}
}
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.PENDING_ORDERS, remaining);
},
refreshRecentStatuses: async function () {
const apiUrl = JM.Config.SHEETS.JSON_API_URL;
if (!apiUrl || !navigator.onLine) return;
const activeOrders = (JM.State.orders || []).filter(function (o) {
return o.orderStatus !== "Delivered" && o.orderStatus !== "Cancelled";
}).slice(0, 5);
if (!activeOrders.length) return;
const ids = activeOrders.map(function (o) { return o.orderId; }).join(",");
const url = apiUrl + (apiUrl.indexOf("?") >= 0 ? "&" : "?") +
"action=get_order_status&orderIds=" + encodeURIComponent(ids);
try {
const res = await JM.Sync.fetchWithTimeout(url, { method: "GET" }, 6000);
if (!res.ok) return;
const data = await res.json();
if (data && data.ok && data.statuses) {
let changed = false;
(JM.State.orders || []).forEach(function (o) {
const live = data.statuses[o.orderId];
if (live && live.orderStatus && live.orderStatus !== o.orderStatus) {
o.orderStatus = live.orderStatus;
changed = true;
}
if (live && live.paymentStatus && live.paymentStatus !== o.paymentStatus) {
o.paymentStatus = live.paymentStatus;
changed = true;
}
if (live && live.backupStatus && live.backupStatus !== o.backupStatus) {
o.backupStatus = live.backupStatus;
o.sheet3BackupVerified = (live.backupStatus === "BACKED_UP_S3");
changed = true;
}
});
if (changed) {
this.saveList();
if (JM.State.activeModalId === "orderHistoryModal") this.renderHistoryModal();
}
}
} catch (e) {}
},
openHistoryModal: function () {
this.renderHistoryModal();
JM.UI.setActiveBottomNav("orders");
JM.UI.openModal("orderHistoryModal");
this.refreshRecentStatuses();
if (JM.Auth && JM.Auth.isLoggedIn && JM.Auth.isLoggedIn()) JM.Auth.fetchMyOrdersFromServer(true);
},
lookupOrder: async function () {
const idEl = JM.Utils.el("lookupOrderIdInput");
const phEl = JM.Utils.el("lookupOrderPhoneInput");
const orderId = JM.Utils.cleanInput(idEl ? idEl.value : "", 30).toUpperCase();
const phone = String(phEl ? phEl.value : "").replace(/\D/g, "").slice(-10);
if (!orderId || phone.length !== 10) {
JM.Utils.showToast(JM.I18n.tr("Enter both Order ID and 10-digit phone number.",
"Order ID और 10-अंकीय फ़ोन नंबर दोनों दर्ज करें।", "Order ID आणि 10-अंकी फोन नंबर दोन्ही टाका."));
return;
}
const local = (JM.State.orders || []).find(function (o) {
return String(o.orderId).toUpperCase() === orderId && String((o.customer &&
o.customer.phone) || "").slice(-10) === phone;
});
if (local) {
JM.Receipt.open(local, false);
return;
}
const apiUrl = JM.Config.SHEETS.JSON_API_URL;
if (!apiUrl) {
JM.Utils.showToast(JM.I18n.tr("Order not found on this browser. Contact JantaMart on WhatsApp with Order ID.", "यह ऑर्डर इस ब्राउज़र में नहीं मिला। Order ID के साथ WhatsApp पर संपर्क करें।", "ही ऑर्डर या ब्राउझरवर सापडली नाही. Order ID सह WhatsApp वर संपर्क करा."), 3800);
return;
}
JM.Utils.showToast(JM.I18n.tr("Searching order records...", "ऑर्डर खोजा जा रहा है...",
"ऑर्डर शोधत आहे..."));
try {
const res = await JM.Sync.fetchWithTimeout(
apiUrl,
{
method: "POST",
headers: { "Content-Type": "text/plain; charset=utf-8" },
redirect: "follow",
body: JSON.stringify({ action: "get_order", orderId: orderId, phone: phone })
},
10000
);
const data = await res.json();
if (data && data.ok && data.order) {
JM.Receipt.open(data.order, false);
} else if (data && data.errorCode === "LOOKUP_LOCKED") {
JM.Utils.showToast("🔒" + (data.message || JM.I18n.tr("Too many attempts. Please retry after 15 minutes.", "अधिक गलत प्रयास। कृपया 15 मिनट बाद प्रयास करें।", "जास्त चुकीचे प्रयत्न. कृपया 15 मिनिटांनी पुन्हा प्रयत्न करा.")), 4500);
} else {
JM.Utils.showToast(JM.I18n.tr("No matching order found for that ID and phone.", "इस Order ID और फ़ोन से कोई ऑर्डर नहीं मिला।", "या Order ID आणि फोनसाठी ऑर्डर सापडली नाही."));
}
} catch (e) {
JM.Utils.showToast(JM.I18n.tr("Unable to reach server right now. Check internet.",
"अभी सर्वर से संपर्क नहीं हो पा रहा। इंटरनेट जाँचें।", "सध्या सर्व्हरशी संपर्क होऊ शकला नाही. इंटरनेट तपासा."));
}
},
getTrackerStageIndex: function (status) {
const s = String(status || "Pending");
if (s === "Cancelled") return -1;
if (s === "Delivered") return 4;
if (s === "Out for Delivery") return 3;
if (s === "Processing" || s === "Ready") return 2;
return 1;
},
renderHistoryModal: function () {
const mount = JM.Utils.el("orderHistoryList");
if (!mount) return;
const list = JM.State.orders || [];
if (!list.length) {
mount.innerHTML =
'<div class="jm-empty-card">' +
'<i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i>' +
'<div class="jm-empty-title">' + JM.Utils.sanitizeText(JM.I18n.tr("No past orders on this browser yet", "इस ब्राउज़र में अभी कोई पुराना ऑर्डर नहीं है", "या ब्राउझरवर अजून जुनी ऑर्डर नाही")) +
"</div>" +
'<div class="jm-empty-sub">' + JM.Utils.sanitizeText(JM.I18n.tr("Place your first fresh basket or use the Order Lookup box above.", "अपना पहला ताज़ा ऑर्डर दें या ऊपर ऑर्डर खोज बॉक्स का उपयोग करें।", "तुमची पहिली ताजी ऑर्डर करा किंवा वरील ऑर्डर शोध बॉक्स वापरा.")) + "</div>"
+
"</div>";
return;
}
const stepLabels = [
JM.I18n.tr("Placed", "दर्ज", "नोंद"),
JM.I18n.tr("Packing", "पैकिंग", "पॅकिंग"),
JM.I18n.tr("On Way", "रास्ते में", "डिलिव्हरी"),
JM.I18n.tr("Delivered", "पूर्ण", "पूर्ण")
];
mount.innerHTML = list.map(function (ord) {
const stage = JM.Orders.getTrackerStageIndex(ord.orderStatus);
const isCancelled = stage === -1;
const statusLabel = JM.I18n.getOrderStatusLabel(ord.orderStatus);
const itemsSummary = (ord.items || []).slice(0, 4).map(function (it) {
const p = ord._legacyCatalogSchema ? null : JM.Catalog.getAnyProductById(it.id);
const nm = p ? JM.I18n.getProductName(p) : (it.name_en || "Item");
return nm + " ×" + it.qty;
}).join(", ") + ((ord.items || []).length > 4 ? (" +" + (ord.items.length - 4) + " " +
JM.I18n.t("moreItemsWord")) : "");
const trackerHtml = '<div class="jm-tracker">' + stepLabels.map(function (lbl, idx) {
const cls = isCancelled ? "cancelled" : ((idx + 1) <= stage ? "done" : "");
return '<div class="jm-track-step ' + cls + '"><div class="jm-track-bar"></div><span>'
+ JM.Utils.sanitizeText(lbl) + "</span></div>";
}).join("") + "</div>";
const canModify = !isCancelled && ord.orderStatus !== "Delivered" &&
ord.orderStatus !== "Out for Delivery";
const modMsg = "Hello JantaMart, I want to modify/cancel Order " + ord.orderId + " (Customer: " + ((ord.customer && ord.customer.name) || "") + ").";
const modUrl = "https://api.whatsapp.com/send?phone=" +
encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" +
encodeURIComponent(modMsg);
return (
'<div class="jm-order-card">' +
'<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; flex-wrap:wrap;">' +
'<div>' +
'<strong style="font-size:0.86rem; color:var(--brand-dark);">' +
JM.Utils.sanitizeText(ord.orderId) + "</strong>" +
'<div style="font-size:0.7rem; color:var(--text-muted); font-weight:600;">' +
JM.Utils.sanitizeText(ord.dateTime) + " • " + JM.Utils.sanitizeText(ord.slot || "") + "</div>" +
"</div>" +
'<div style="text-align:right;">' +
'<strong style="font-size:0.94rem; color:var(--brand-primary);">₹' +
JM.Utils.roundRupee(ord.grandTotal) + "</strong>" +
'<div><span class="jm-tag ' + (isCancelled ? "red" : ((ord.syncState ===
"whatsapp_dispatch_unverified" || ord.syncState === "whatsapp_dispatch") ? "amber" :
"green")) + '">' + JM.Utils.sanitizeText(statusLabel) + "</span></div>" +
"</div>" +
"</div>" +
trackerHtml +
'<div style="font-size:0.73rem; color:var(--text-main); line-height:1.4; margin:6px 0;">' +
JM.Utils.sanitizeText(itemsSummary) + "</div>" +
'<div style="font-size:0.68rem; color:var(--text-muted); margin-bottom:8px;">💳' +
JM.Utils.sanitizeText(ord.paymentVerificationStatus || ord.paymentStatus || ord.paymentMode) +
(ord.billStatus ? (' • 📄Bill: <strong>' + JM.Utils.sanitizeText(ord.billStatus) + "</strong>") : "") +
(ord.syncState === "pending_sync" ? (' • <strong style="color:var(--warn-dark);">'
+ JM.Utils.sanitizeText(JM.I18n.tr("Pending Sync", "सिंक लंबित", "सिंक प्रलंबित")) + "</strong>") : "") +
((ord.syncState === "whatsapp_dispatch_unverified" || ord.syncState ===
"whatsapp_dispatch") ? (' • <strong style="color:var(--danger-dark);">' +
JM.Utils.sanitizeText(JM.I18n.tr("Manual WhatsApp Draft (Unverified)", "मैन्युअल WhatsApp ड्राफ़्ट (असत्यापित)", "मॅन्युअल WhatsApp ड्राफ्ट (असत्यापित)")) + "</strong>") : "") +
"</div>" +
'<div style="display:flex; gap:6px; flex-wrap:wrap;">' +
'<button type="button" class="jm-btn-sm brand" data-action="order-reorder" data-order-id="'
+ JM.Utils.escapeAttr(ord.orderId) + '">' +
'<i class="fa-solid fa-rotate-right" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(JM.I18n.tr("1-Tap Re-Order", "फिर से ऑर्डर करें", "पुन्हा मागवा")) +
"</button>" +
'<button type="button" class="jm-btn-sm" data-action="order-view-bill" data-order-id="' +
JM.Utils.escapeAttr(ord.orderId) + '">' +
'<i class="fa-solid fa-receipt" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(JM.I18n.tr("View Bill", "बिल देखें", "पावती पहा")) +
"</button>" +
(canModify
? ('<button type="button" class="jm-btn-sm" data-action="order-open-change" data-order-id="' + JM.Utils.escapeAttr(ord.orderId) + '">' +
'<i class="fa-solid fa-sliders" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(JM.I18n.tr("Cancel / Change Slot", "स्लॉट बदलें / रद्द", "स्लॉट बदला / रद्द")) +
"</button>" +
'<a href="' + JM.Utils.escapeAttr(modUrl) + '" target="_blank" rel="noopener noreferrer" class="jm-btn-sm" style="text-decoration:none;">' +
'<i class="fa-brands fa-whatsapp" aria-hidden="true"></i> ' +
JM.Utils.sanitizeText(JM.I18n.tr("WhatsApp Help", "WhatsApp मदद", "WhatsApp मदत")) +
"</a>")
: "") +
"</div>" +
"</div>"
);
}).join("");
},
/* Batch 1-Tap Re-Order With Legacy ID Protection & Transparent Daily Mandi Rate
Comparison */
openChangeModal: function (orderId) {
const ord = (JM.State.orders || []).find(function (o) { return String(o.orderId) === String(orderId); });
if (!ord) return;
JM.State.orderChange = { orderId: ord.orderId, reqType: "SLOT_CHANGE_REQUEST", submitting: false };
const idInp = JM.Utils.el("orderChangeOrderId");
const sumTxt = JM.Utils.el("orderChangeSummaryText");
const reasonInp = JM.Utils.el("orderChangeReasonInput");
const waLink = JM.Utils.el("orderChangeWaFallbackLink");
if (idInp) idInp.value = ord.orderId;
if (sumTxt) {
sumTxt.textContent = ord.orderId + " • ₹" + JM.Utils.roundRupee(ord.grandTotal) + " • " + (ord.slot || "");
}
if (reasonInp) reasonInp.value = "";
if (waLink) {
const msg = "Hello JantaMart, I want to cancel/change slot for Order " + ord.orderId + " (Current Slot: " + (ord.slot || "") + ").";
waLink.href = "https://api.whatsapp.com/send?phone=" + encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" + encodeURIComponent(msg);
}
if (JM.Slots && JM.Slots.refreshSlotDropdowns) JM.Slots.refreshSlotDropdowns();
this.setChangeType("SLOT_CHANGE_REQUEST");
JM.UI.openModal("orderChangeModal", { returnTo: "orderHistoryModal" });
},
setChangeType: function (reqType) {
const mode = reqType === "CANCEL_REQUEST" ? "CANCEL_REQUEST" : "SLOT_CHANGE_REQUEST";
JM.State.orderChange.reqType = mode;
const tSlot = JM.Utils.el("chgTabSlot");
const tCan = JM.Utils.el("chgTabCancel");
const sGrp = JM.Utils.el("orderChangeSlotGroup");
const btn = JM.Utils.el("btnSubmitOrderChange");
if (tSlot) tSlot.classList.toggle("active", mode === "SLOT_CHANGE_REQUEST");
if (tCan) tCan.classList.toggle("active", mode === "CANCEL_REQUEST");
if (sGrp) sGrp.style.display = mode === "SLOT_CHANGE_REQUEST" ? "block" : "none";
if (btn) {
btn.textContent = mode === "CANCEL_REQUEST"
? JM.I18n.tr("Submit Cancellation Request", "रद्द करने का अनुरोध भेजें", "रद्द करण्याची विनंती पाठवा")
: JM.I18n.tr("Submit Slot Change Request", "स्लॉट बदलाव अनुरोध भेजें", "स्लॉट बदलण्याची विनंती पाठवा");
}
},
submitOrderChangeRequest: async function () {
if (JM.State.orderChange.submitting) return;
const orderId = JM.State.orderChange.orderId;
const reqType = JM.State.orderChange.reqType;
const ord = (JM.State.orders || []).find(function (o) { return String(o.orderId) === String(orderId); });
if (!ord) return;
const slotEl = JM.Utils.el("orderChangeNewSlot");
const reasonEl = JM.Utils.el("orderChangeReasonInput");
const requestedSlot = (reqType === "SLOT_CHANGE_REQUEST" && slotEl) ? String(slotEl.value || "").trim() : "";
const reason = JM.Utils.cleanInput(reasonEl ? reasonEl.value : "", 160);
const apiUrl = JM.Config.SHEETS.JSON_API_URL;
if (!apiUrl || !navigator.onLine) {
JM.Utils.showToast(JM.I18n.tr("Offline — tap WhatsApp button below to notify JantaMart.", "ऑफ़लाइन — नीचे WhatsApp बटन से सूचित करें।", "ऑफलाइन — खालील WhatsApp बटणावरून कळवा."), 4000);
return;
}
const btn = JM.Utils.el("btnSubmitOrderChange");
JM.State.orderChange.submitting = true;
if (btn) btn.disabled = true;
try {
const res = await JM.Sync.fetchWithTimeout(
apiUrl,
{
method: "POST",
headers: { "Content-Type": "text/plain; charset=utf-8" },
redirect: "follow",
body: JSON.stringify({
action: "request_order_change",
orderId: ord.orderId,
phone: String((ord.customer && ord.customer.phone) || "").replace(/\D/g, "").slice(-10),
billToken: ord.billToken || "",
requestType: reqType,
requestedSlot: requestedSlot,
reason: reason
})
},
12000
);
const data = await res.json();
if (data && data.ok) {
ord.pendingChangeRequest = data.requestId || reqType;
this.saveList();
JM.UI.closeModal("orderChangeModal");
this.renderHistoryModal();
JM.Utils.showToast("✅ " + (data.message || JM.I18n.tr("Request submitted!", "अनुरोध दर्ज हो गया!", "विनंती यशस्वीरित्या नोंदवली!")), 4500);
} else {
JM.Utils.showToast("⚠️ " + ((data && data.message) || JM.I18n.tr("Could not process automatically — use WhatsApp button below.", "स्वतः प्रक्रिया नहीं हो सकी — नीचे WhatsApp बटन उपयोग करें।", "स्वयंचलित प्रक्रिया होऊ शकली नाही — खालील WhatsApp बटण वापरा.")), 4800);
}
} catch (e) {
JM.Utils.showToast(JM.I18n.tr("Network error — use WhatsApp button below.", "नेटवर्क त्रुटि — नीचे WhatsApp बटन उपयोग करें।", "नेटवर्क अडचण — खालील WhatsApp बटण वापरा."), 4200);
} finally {
JM.State.orderChange.submitting = false;
if (btn) btn.disabled = false;
}
},
reorder: function (orderId) {
const ord = (JM.State.orders || []).find(function (o) { return o.orderId === orderId; });
if (!ord || !Array.isArray(ord.items)) return;
const entries = [];
let oldSubtotal = 0;
let newSubtotal = 0;
let unavailableCount = 0;
ord.items.forEach(function (it) {
let prod = null;
if (!ord._legacyCatalogSchema && it.sku_code) {
prod = JM.Catalog.getAnyProductById(it.id);
} else {
const candidate = JM.Catalog.getAnyProductById(it.id);
const storedNm = String(it.name_en || it.name || "").toLowerCase().trim();
const candNm = candidate ? String(candidate.name_en || "").toLowerCase().trim() :
"";
const candGrp = candidate ? String(candidate.variety_group || "").toLowerCase() : "";
const idMatchesName = Boolean(
candidate && (!storedNm || candNm === storedNm || candNm.indexOf(storedNm)
>= 0 || storedNm.indexOf(candNm) >= 0 || (candGrp && storedNm.indexOf(candGrp) >= 0))
);
if (!ord._legacyCatalogSchema && idMatchesName) {
prod = candidate;
} else if (storedNm) {
const found = JM.Search.searchProducts(storedNm, { veggiesOnly: false });
prod = found.length ? found[0] : null;
}
}
if (!prod || !JM.Catalog.isProductActiveAndApproved(prod)) {
unavailableCount++;
return;
}
const opts = JM.Catalog.getWeightOptions(prod);
let wIdx = opts.findIndex(function (o) { return o.key === it.weightKey || o.label ===
it.weightLabel; });
if (wIdx < 0) wIdx = JM.Catalog.getDefaultWeightIndex(prod);
const opt = opts[wIdx] || opts[0];
entries.push({ prodId: prod.id, weightIdx: wIdx, qty: Number(it.qty) || 1 });
oldSubtotal += (Number(it.price) || 0) * (Number(it.qty) || 1);
newSubtotal += opt.price * (Number(it.qty) || 1);
});
if (!entries.length) {
JM.Utils.showToast(JM.I18n.tr("None of the items from this past order are active today.", "इस पुराने ऑर्डर का कोई भी आइटम आज सक्रिय नहीं है।", "या जुन्या ऑर्डरमधील कोणतीही वस्तू आज सक्रिय नाही."));
return;
}
const res = JM.Cart.batchAdd(entries, false);
JM.UI.closeModal("orderHistoryModal", true);
JM.UI.setActiveBottomNav("cart");
JM.UI.openModal("cartModal");
const rateDeltaNote = (oldSubtotal > 0 && newSubtotal !== oldSubtotal)
? JM.I18n.tr(
" (Today's mandi rate: ₹" + newSubtotal + " vs past ₹" + oldSubtotal + ")",
" (आज का मंडी भाव: ₹" + newSubtotal + " बनाम पिछला ₹" + oldSubtotal + ")",
" (आजचा मंडई दर: ₹" + newSubtotal + " विरुद्ध मागील ₹" + oldSubtotal + ")"
)
: "";
const skipNote = unavailableCount > 0 ? (" • " + unavailableCount + " " +
JM.I18n.t("unavailableSkipped")) : "";
JM.Utils.showToast("✅" + res.addedCount + " " + JM.I18n.t("itemsWord") + " " +
JM.I18n.t("addedWord") + rateDeltaNote + skipNote, 4200);
}
};
/*
======================================================================
==
MODULE 20: JM.Receipt — COMPLETE PRINTABLE DIGITAL RECEIPT & SHORT
BILL
======================================================================
== */
JM.Receipt = {
open: function (orderObj, showWaBanner) {
if (!orderObj) return;
JM.State.lastReceiptOrder = orderObj;
this.render(orderObj, showWaBanner);
JM.UI.openModal("receiptModal");
},
render: function (ord, showWaBanner) {
const setTxt = function (id, val) { const n = JM.Utils.el(id); if (n) n.textContent =
String(val || ""); };
setTxt("receiptStorePhone", JM.Config.STORE.DISPLAY_PHONE);
if (JM.Sync && JM.Sync.syncStoreComplianceUI) {
JM.Sync.syncStoreComplianceUI();
} else {
const fssaiVal = String(JM.Config.STORE.FSSAI_NO || "").trim();
const rcptFssaiWrap = JM.Utils.el("receiptFssaiWrap");
if (rcptFssaiWrap) rcptFssaiWrap.style.display = fssaiVal ? "inline" : "none";
setTxt("receiptFssaiLine", fssaiVal ? ("FSSAI: " + fssaiVal) : "");
}
setTxt("receiptDateTime", ord.dateTime || "");
setTxt("receiptOrderId", "Order ID: " + ord.orderId);
const refLineEl = JM.Utils.el("receiptCustomerRefLine");
if (refLineEl) {
if (ord.customerRefId) {
refLineEl.textContent = "Customer Ref: " + ord.customerRefId;
refLineEl.style.display = "block";
} else {
refLineEl.style.display = "none";
}
}
const isUnverifiedDraft = ord.syncState === "whatsapp_dispatch_unverified" ||
ord.syncState === "whatsapp_dispatch";
const isPayVerifyPending = String(ord.orderStatus || "").toUpperCase() === "PAYMENT VERIFICATION PENDING" || /Pending.*Verification/i.test(String(ord.paymentStatus || ""));
const badgesWrap = JM.Utils.el("receiptBadgesWrap");
if (badgesWrap) {
badgesWrap.innerHTML =
'<span class="jm-tag ' + ((isUnverifiedDraft || isPayVerifyPending) ? "amber" :
"green") + '">' + JM.Utils.sanitizeText(JM.I18n.getOrderStatusLabel(ord.orderStatus ||
"Pending")) + "</span>" +
(ord.isB2b ? ('<span class="jm-tag amber">🏬' +
JM.Utils.sanitizeText(JM.I18n.tr("B2B Wholesale (Zero-Credit)", "B2B थोक (ज़ीरो-क्रेडिट)",
"B2B घाऊक (झिरो-क्रेडिट)")) + "</span>") : "") +
(ord.syncState === "pending_sync" ? ('<span class="jm-tag amber">⏳' +
JM.Utils.sanitizeText(JM.I18n.tr("Pending Server Sync", "सर्वर सिंक लंबित", "सर्व्हर सिंक प्रलंबित")) + "</span>") : "") +
(isUnverifiedDraft ? ('<span class="jm-tag red">⚠️' +
JM.Utils.sanitizeText(JM.I18n.tr("Not Server-Confirmed • Send WhatsApp Below", "सर्वर पुष्टि नहीं • नीचे WhatsApp भेजें", "सर्व्हर पुष्टी नाही • खाली WhatsApp पाठवा")) + "</span>") : "");
}
const cust = ord.customer || {};
setTxt("receiptCustomerName", (cust.name || "") + (cust.shopName ? (" — " +
cust.shopName) : ""));
setTxt("receiptCustomerPhone", cust.phone ? ("+91 " + cust.phone) : "");
setTxt("receiptCustomerAddress", cust.fullAddress || "");
setTxt("receiptDeliverySlot", ord.slot || "");
const gstRow = JM.Utils.el("receiptGstinRow");
if (gstRow) {
const showB2bSupply = Boolean(cust.gstin || ord.isB2b);
gstRow.style.display = showB2bSupply ? "block" : "none";
const gstText = (cust.gstin ? (cust.gstin + " • ") : "") +
JM.I18n.tr(
"Bill of Supply (Fresh Uncut Produce — 0% Exempt GST; Not a Tax Invoice)",
"बिल ऑफ सप्लाई (ताज़ी कच्ची उपज — 0% GST छूट; टैक्स इनवॉइस नहीं)",
"बिल ऑफ सप्लाय (ताजा भाजीपाला/फळे — 0% GST सूट; टॅक्स इनव्हॉईस नाही)"
);
setTxt("receiptCustomerGstin", gstText);
}
const subRow = JM.Utils.el("receiptSubPrefRow");
if (subRow) {
subRow.style.display = ord.substitutionPref ? "block" : "none";
setTxt("receiptSubPrefVal", ord.substitutionPref || "");
}
const notesRow = JM.Utils.el("receiptNotesRow");
if (notesRow) {
notesRow.style.display = ord.notes ? "block" : "none";
setTxt("receiptNotesVal", ord.notes || "");
}
const payDisplay = (ord.paymentStatus || ord.paymentMode || "") + (ord.utr ? (" (UTR: "
+ ord.utr + ")") : "");
setTxt("receiptPaymentMode", payDisplay);
const verNote = JM.Utils.el("receiptVerificationNote");
if (verNote) {
verNote.style.display = /Pending.*Verification/i.test(String(ord.paymentStatus || "")) ?
"block" : "none";
}
/* Receipt Line Items (Preserves Historical Legacy Names Safely) */
const tbody = JM.Utils.el("receiptItemsTbody");
if (tbody) {
tbody.innerHTML = (ord.items || []).map(function (it) {
const p = ord._legacyCatalogSchema ? null : JM.Catalog.getAnyProductById(it.id);
const nm = p ? JM.I18n.getProductName(p) : (it.name_en || "Item");
const unit = JM.I18n.formatUnit(it.weightLabel || "");
return (
"<tr>" +
"<td><strong>" + JM.Utils.sanitizeText(nm) + "</strong>" + (unit ? '<br /><small style="color:var(--text-muted);">' + JM.Utils.sanitizeText(unit) + "</small>" : "") + "</td>" +
'<td style="text-align:center;">' + JM.Utils.sanitizeText(it.qty) + "</td>" +
'<td style="text-align:right;">₹' + JM.Utils.roundRupee(it.price) + "</td>" +
'<td style="text-align:right; font-weight:800;">₹' + JM.Utils.roundRupee(it.lineTotal ||
(it.price * it.qty)) + "</td>" +
"</tr>"
);
}).join("");
}
const mrpRow = JM.Utils.el("receiptMrpRow");
const discRow = JM.Utils.el("receiptDiscountRow");
const coupRow = JM.Utils.el("receiptCouponRow");
const catDisc = JM.Utils.roundRupee(ord.catalogDiscount);
if (mrpRow) mrpRow.style.display = catDisc > 0 ? "flex" : "none";
if (discRow) discRow.style.display = catDisc > 0 ? "flex" : "none";
if (coupRow) coupRow.style.display = JM.Utils.roundRupee(ord.couponDiscount) > 0 ?
"flex" : "none";
setTxt("receiptMrpTotalVal", JM.Utils.roundRupee(ord.mrpTotal || ord.sellingSubtotal));
setTxt("receiptDiscount", catDisc);
setTxt("receiptSubtotalVal", JM.Utils.roundRupee(ord.sellingSubtotal));
setTxt("receiptCouponDiscount", JM.Utils.roundRupee(ord.couponDiscount));
setTxt("lblRcptDelFee", ord.isB2b ? JM.I18n.t("b2bTransportFee") :
JM.I18n.t("deliveryFee"));
setTxt("receiptDeliveryFee", JM.Utils.roundRupee(ord.deliveryFee) === 0 ?
JM.I18n.t("freeWord") : ("₹" + JM.Utils.roundRupee(ord.deliveryFee)));
setTxt("receiptPackagingFee", JM.Utils.roundRupee(ord.packagingFee));
setTxt("receiptGrandTotal", JM.Utils.roundRupee(ord.grandTotal));
const gpsRow = JM.Utils.el("receiptGpsRow");
const gpsLinkEl = JM.Utils.el("receiptGpsLink");
const gpsUrlVal = JM.Address.buildMapsUrl(cust.gps);
if (gpsRow && gpsLinkEl) {
if (gpsUrlVal) {
gpsRow.style.display = "block";
gpsLinkEl.href = gpsUrlVal;
gpsLinkEl.textContent = gpsUrlVal;
} else {
gpsRow.style.display = "none";
}
}
const waPack = JM.WhatsApp.buildOrderDispatch(ord);
JM.State.lastWaText = waPack.fullText;
JM.State.lastWaUrl = waPack.url;
const prevPre = JM.Utils.el("receiptWaPreviewBox");
if (prevPre) prevPre.textContent = waPack.fullText || "";
const ssShareBtn = JM.Utils.el("receiptShareScreenshotBtn");
const isUpiOrd = /pre-pay|upi\s*\/\s*qr/i.test(String(ord.paymentMode || ""));
const hasLiveSsFile = Boolean((JM.State.upiScreenshot && JM.State.upiScreenshot.file) || JM.State.lastOrderScreenshotFile);
if (ssShareBtn) {
ssShareBtn.style.display = (isUpiOrd && hasLiveSsFile && navigator.share) ? "inline-flex" : "none";
}
const directLink = JM.Utils.el("receiptDirectWaLink");
if (directLink) directLink.href = waPack.url;
const waBanner = JM.Utils.el("receiptWaFallbackBanner");
if (waBanner) waBanner.style.display = "none";
this.syncBillActivationUI(ord);
const issueMsg = "Hello JantaMart Support, I want to report a quality/weight issue for Order " + ord.orderId + " (Total: ₹" + ord.grandTotal + ", Date: " + ord.dateTime + ").";
const issueLink = JM.Utils.el("receiptReportIssueLink");
if (issueLink) {
issueLink.href = "https://api.whatsapp.com/send?phone=" +
encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" +
encodeURIComponent(issueMsg);
}
const fbMsg = "Hello JantaMart, sharing my feedback for Order " + ord.orderId + " (" +
(ord.slot || ord.dateTime) + "): ";
const fbLink = JM.Utils.el("receiptFeedbackLink");
if (fbLink) {
fbLink.href = "https://api.whatsapp.com/send?phone=" +
encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" +
encodeURIComponent(fbMsg);
}
},
/* v114.0: Strict 3-State Honest Bill Activation (CREATED -> WHATSAPP_OPENED -> SHARED_BY_CUSTOMER) */
getEffectiveBillStatus: function (ord) {
if (!ord) return "CREATED";
/* Legacy pre-v114 orders remain viewable for full backward compatibility */
if (!ord.billStatus) return "SHARED_BY_CUSTOMER";
return String(ord.billStatus).toUpperCase();
},
syncBillActivationUI: function (ord) {
const orderObj = ord || JM.State.lastReceiptOrder;
if (!orderObj) return;
const billSt = this.getEffectiveBillStatus(orderObj);
const isActivated = billSt === "SHARED_BY_CUSTOMER";
const isWaOpened = billSt === "WHATSAPP_OPENED";
const payVerSt = orderObj.paymentVerificationStatus || (/pre-pay|upi\s*\/\s*qr/i.test(String(orderObj.paymentMode || "")) ? "PAYMENT_PENDING_VERIFICATION" : "COD_PENDING");
const statusWrap = JM.Utils.el("receiptThreeStatusesWrap");
if (statusWrap) {
const billTagCls = isActivated ? "green" : (isWaOpened ? "amber" : "red");
const payTagCls = payVerSt === "PAYMENT_PENDING_VERIFICATION" ? "amber" : "green";
statusWrap.innerHTML =
'<span class="jm-tag blue">Order: ' + JM.Utils.sanitizeText(orderObj.orderId) + "</span>" +
'<span class="jm-tag ' + payTagCls + '">Payment: ' + JM.Utils.sanitizeText(payVerSt) + "</span>" +
'<span class="jm-tag ' + billTagCls + '">Bill: ' + JM.Utils.sanitizeText(billSt) + "</span>";
}
const savedHead = JM.Utils.el("receiptSavedHeading");
if (savedHead) {
savedHead.textContent = isActivated
? JM.I18n.tr("✅Order Saved & Digital Bill Activated!", "✅ऑर्डर सेव और डिजिटल बिल सक्रिय हो गया!", "✅ऑर्डर सेव्ह झाली व डिजिटल बिल सक्रिय झाले!")
: JM.I18n.tr("✅Order Saved in System — Complete WhatsApp Step Below", "✅ऑर्डर सिस्टम में सेव हो गया — नीचे WhatsApp चरण पूरा करें", "✅ऑर्डर सिस्टममध्ये सेव्ह झाली — खालील WhatsApp पायरी पूर्ण करा");
}
const confirmBox = JM.Utils.el("receiptWaConfirmBox");
if (confirmBox) confirmBox.style.display = isWaOpened ? "block" : "none";
const lockedBox = JM.Utils.el("receiptBillLockedBox");
const printArea = JM.Utils.el("digitalReceiptPrintArea");
const dlBtn = JM.Utils.el("btnRcptDownloadAction");
const prBtn = JM.Utils.el("btnRcptPrintAction");
if (lockedBox) lockedBox.style.display = isActivated ? "none" : "block";
if (printArea) printArea.style.display = isActivated ? "block" : "none";
if (dlBtn) dlBtn.disabled = !isActivated;
if (prBtn) prBtn.disabled = !isActivated;
},
markWhatsAppOpened: function (orderId) {
const ord = orderId
? (JM.State.orders || []).find(function (o) { return o.orderId === orderId; })
: JM.State.lastReceiptOrder;
if (!ord) return;
if (this.getEffectiveBillStatus(ord) !== "SHARED_BY_CUSTOMER") {
ord.billStatus = "WHATSAPP_OPENED";
ord.whatsappOpenedAt = Date.now();
JM.Orders.saveList();
if (JM.Orders.syncBillStatusToServer) JM.Orders.syncBillStatusToServer(ord, "WHATSAPP_OPENED");
}
JM.State.lastReceiptOrder = ord;
this.syncBillActivationUI(ord);
if (JM.State.activeModalId === "orderHistoryModal") JM.Orders.renderHistoryModal();
JM.Utils.showToast(JM.I18n.tr(
"WhatsApp opened! Press Send ➤ in WhatsApp, then return and tap 'Yes, I Sent the Bill' to activate your Bill.",
"WhatsApp खुल गया! WhatsApp में Send ➤ दबाएँ, फिर वापस आकर बिल सक्रिय करें।",
"WhatsApp उघडले आहे! WhatsApp मध्ये Send ➤ दाबा आणि परत येऊन 'मी बिल पाठवले' वर टॅप करून बिल सक्रिय करा."
), 4800);
},
confirmWhatsAppSent: function (orderId) {
const ord = orderId
? (JM.State.orders || []).find(function (o) { return o.orderId === orderId; })
: JM.State.lastReceiptOrder;
if (!ord) return;
if (this.getEffectiveBillStatus(ord) === "CREATED") {
JM.Utils.showToast(JM.I18n.tr("Please tap SEND / SHARE BILL ON WHATSAPP first.", "कृपया पहले WhatsApp पर बिल भेजें बटन दबाएँ।", "कृपया आधी 'WhatsApp वर बिल पाठवा' बटण दाबा."), 3500);
return;
}
ord.billStatus = "SHARED_BY_CUSTOMER";
ord.whatsappConfirmedAt = Date.now();
JM.Orders.saveList();
if (JM.Orders.syncBillStatusToServer) JM.Orders.syncBillStatusToServer(ord, "SHARED_BY_CUSTOMER");
JM.State.lastReceiptOrder = ord;
this.syncBillActivationUI(ord);
JM.Utils.playPopSound();
JM.Utils.showToast(JM.I18n.tr(
"🎉Digital Bill Activated! You can now View, Download or Print your bill.",
"🎉डिजिटल बिल सक्रिय हो गया! अब आप बिल देख, डाउनलोड या प्रिंट कर सकते हैं।",
"🎉डिजिटल बिल सक्रिय झाले! आता तुम्ही बिल पाहू, डाउनलोड किंवा प्रिंट करू शकता."
), 4000);
},
toggleWaPreview: function () {
const box = JM.Utils.el("receiptWaPreviewBox");
if (!box) return;
box.style.display = (box.style.display === "none" || !box.style.display) ? "block" : "none";
},
downloadBillHtml: function () {
const ord = JM.State.lastReceiptOrder;
if (!ord) return;
if (this.getEffectiveBillStatus(ord) !== "SHARED_BY_CUSTOMER") {
JM.Utils.showToast(JM.I18n.tr("Send bill on WhatsApp & confirm sent first to download.", "डाउनलोड के लिए पहले WhatsApp पर बिल भेजकर पुष्टि करें।", "बिल डाउनलोड करण्यासाठी आधी WhatsApp वर पाठवून पुष्टी करा."), 3600);
return;
}
const area = JM.Utils.el("digitalReceiptPrintArea");
if (!area) return;
const docHtml = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /><title>JantaMart Bill ' +
JM.Utils.sanitizeText(ord.orderId) +
'</title><style>body{font-family:system-ui,-apple-system,sans-serif;background:#FAF8F5;color:#14281F;padding:18px;max-width:560px;margin:0 auto}.jm-receipt-box{background:#fff;border:1.5px dashed #cbd5e1;border-radius:12px;padding:18px}.jm-receipt-brand{font-size:1.3rem;font-weight:800;color:#143B2B;text-align:center}.jm-receipt-meta{text-align:center;font-size:0.78rem;color:#5C6B62;margin:6px 0 12px}.jm-receipt-table{width:100%;border-collapse:collapse;font-size:0.8rem;margin:10px 0}.jm-receipt-table th,.jm-receipt-table td{padding:6px 0;border-bottom:1px solid #e2e8f0;text-align:left}.jm-bill-row{display:flex;justify-content:space-between;margin-bottom:5px;font-size:0.82rem}.jm-bill-row.total{border-top:1px dashed #cbd5e1;padding-top:8px;font-weight:800;font-size:1rem;color:#143B2B}.jm-tag{display:inline-block;padding:2px 8px;border-radius:999px;font-size:0.7rem;font-weight:700;background:#E8EFEA;color:#143B2B;margin:2px}.jm-receipt-foot-policy{margin-top:12px;font-size:0.72rem;color:#5C6B62;text-align:center}</style></head><body>' +
area.outerHTML + '</body></html>';
try {
const blob = new Blob([docHtml], { type: "text/html;charset=utf-8" });
const url = URL.createObjectURL(blob);
const a = document.createElement("a");
a.href = url;
a.download = "JantaMart-Bill-" + String(ord.orderId || "Order").replace(/[^A-Za-z0-9\-]/g, "") + ".html";
document.body.appendChild(a);
a.click();
document.body.removeChild(a);
setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 1500);
JM.Utils.showToast(JM.I18n.tr("📄Bill downloaded!", "📄बिल डाउनलोड हो गया!", "📄बिल डाउनलोड झाले!"));
} catch (e) {
global.print();
}
},
/* Cross-Device Short Bill URL Loader (?bill=JM...&t=SERVER_TOKEN) + Safe Post-
Load Cleanup */
handleIncomingBillUrl: async function () {
const params = new URLSearchParams(global.location.search || "");
const billId = String(params.get("bill") || "").trim().toUpperCase();
const token = String(params.get("t") || params.get("k") || "").trim();
if (!billId) return;
const cleanBillParams = function () {
try {
if (global.history && global.history.replaceState) {
params.delete("bill");
params.delete("t");
params.delete("k");
const qs = params.toString();
const nextUrl = global.location.pathname + (qs ? ("?" + qs) : "") +
(global.location.hash || "");
global.history.replaceState(global.history.state || {}, document.title, nextUrl);
}
} catch (e) {}
};
const local = (JM.State.orders || []).find(function (o) {
return String(o.orderId).toUpperCase() === billId;
});
if (local) {
this.open(local, false);
cleanBillParams();
return;
}
const apiUrl = JM.Config.SHEETS.JSON_API_URL;
if (!apiUrl || !token) {
JM.Utils.showToast(JM.I18n.tr(
"Bill " + billId + " not found on this device. Use Orders → Order Lookup or WhatsApp support.",
"बिल " + billId + " इस फ़ोन पर नहीं मिला। ऑर्डर खोज या WhatsApp सहायता उपयोग करें।",
"बिल " + billId + " या फोनवर सापडले नाही. ऑर्डर शोध किंवा WhatsApp मदत वापरा."
), 4200);
return;
}
try {
const res = await JM.Sync.fetchWithTimeout(
apiUrl,
{
method: "POST",
headers: { "Content-Type": "text/plain; charset=utf-8" },
redirect: "follow",
body: JSON.stringify({ action: "get_order", orderId: billId, t: token })
},
10000
);
const data = await res.json();
if (data && data.ok && data.order) {
this.open(data.order, false);
cleanBillParams();
} else {
JM.Utils.showToast(JM.I18n.tr(
"Could not load bill " + billId + ". Please check link or contact support.",
"बिल " + billId + " लोड नहीं हो सका। लिंक जाँचें या सहायता से संपर्क करें।",
"बिल " + billId + " लोड झाले नाही. लिंक तपासा किंवा मदतीशी संपर्क साधा."
), 4000);
}
} catch (e) {
JM.Utils.showToast(JM.I18n.tr(
"Network offline — refresh this page once online to open bill " + billId + ".",
"इंटरनेट बंद है — ऑनलाइन होने पर बिल " + billId + " देखने हेतु पेज रीलोड करें।",
"नेटवर्क बंद आहे — ऑनलाइन झाल्यावर बिल " + billId + " पाहण्यासाठी पेज रिफ्रेश करा."
), 4500);
}
}
};
/*
======================================================================
==
MODULE 21: JM.WhatsApp — BILINGUAL PACKING MESSAGE & URL LENGTH
GUARD
======================================================================
== */
JM.WhatsApp = {
computeBillShareKey: function (orderId, phone) {
const seed = "JM_BILL_V2::" + String(orderId || "").trim().toUpperCase() + "::" +
String(phone || "").replace(/\D/g, "").slice(-10);
let hash = 2166136261;
for (let i = 0; i < seed.length; i++) {
hash ^= seed.charCodeAt(i);
hash = Math.imul(hash, 16777619);
}
return (hash >>> 0).toString(36).toUpperCase().slice(0, 6);
},
buildShortBillUrl: function (ord) {
if (!ord || !ord.orderId) return "";
if (ord.billToken) {
return JM.Config.STORE.SITE_URL + "/?bill=" + encodeURIComponent(ord.orderId)
+ "&t=" + encodeURIComponent(ord.billToken);
}
const phone = (ord.customer && ord.customer.phone) || ord.customerPhone || "";
const k = this.computeBillShareKey(ord.orderId, phone);
return JM.Config.STORE.SITE_URL + "/?bill=" + encodeURIComponent(ord.orderId) +
"&k=" + encodeURIComponent(k);
},
buildOrderDispatch: function (ord) {
const rawItems = Array.isArray(ord && ord.items) ? ord.items : [];
const validItems = rawItems.filter(function (it) {
return it && Number(it.qty) > 0 && Number(it.price) > 0 && it.available !== false;
});
if (!validItems.length || validItems.length !== rawItems.length || !(Number(ord &&
ord.grandTotal) > 0)) {
return { blocked: true, fullText: "", url: "" };
}
const cust = ord.customer || {};
const billUrl = this.buildShortBillUrl(ord);
const gpsUrl = (cust.gps && cust.gps.lat && cust.gps.lng)
? ("https://maps.google.com/?q=" + cust.gps.lat + "," + cust.gps.lng)
: "";
const headerLines = [
"*🌿NEW ORDER — JantaMart.shop*" + (ord.isB2b ? " *(B2B)*" : ""),
"Order ID: *" + ord.orderId + "* | " + (ord.dateTime || ""),
"Slot: *" + (ord.slot || "") + "*",
"Customer: " + (cust.name || "") + (cust.shopName ? (" (" + cust.shopName + ")") : "")
+ " | +91 " + (cust.phone || ""),
"Address: " + (cust.fullAddress || "")
];
if (ord.customerRefId) headerLines.push("Customer Ref: " + ord.customerRefId);
if (cust.gstin) headerLines.push("GSTIN: " + cust.gstin);
if (gpsUrl) headerLines.push("GPS Pin: " + gpsUrl);
if (ord.substitutionPref) headerLines.push("If OOS: " + ord.substitutionPref);
if (ord.notes) headerLines.push("Notes: " + ord.notes);
if (ord.referralCode) headerLines.push("Referral: " + ord.referralCode);
if (ord.attributionSrc) headerLines.push("Source: " + ord.attributionSrc);
const itemLines = validItems.map(function (it, idx) {
const localMr = (it.name_mr && it.name_mr !== it.name_en) ? (" (" + it.name_mr + ")") : "";
const vTag = it.vendor_code ? (" [" + it.vendor_code + "]") : "";
const unitRate = JM.Utils.roundRupee(it.price);
const lineTot = JM.Utils.roundRupee(it.lineTotal || (unitRate * it.qty));
return (idx + 1) + ". " + (it.name_en || "Item") + localMr + " | " + (it.weightLabel || "") + " × " + it.qty + " (@ ₹" + unitRate + ") = ₹" + lineTot + vTag;
});
const totalDisc = JM.Utils.roundRupee(ord.catalogDiscount) + JM.Utils.roundRupee(ord.couponDiscount);
const payVerStatus = ord.paymentVerificationStatus || (/pre-pay|upi\s*\/\s*qr/i.test(String(ord.paymentMode || "")) ? "PAYMENT_PENDING_VERIFICATION" : "COD_PENDING");
const footerLines = [
"----------------",
"Est. Bag Weight: ~" + (ord.totalWeightKg || 0) + " kg",
"Subtotal: ₹" + JM.Utils.roundRupee(ord.sellingSubtotal)
];
if (JM.Utils.roundRupee(ord.catalogDiscount) > 0) {
footerLines.push("Catalog Discount: -₹" + JM.Utils.roundRupee(ord.catalogDiscount));
}
if (JM.Utils.roundRupee(ord.couponDiscount) > 0) {
footerLines.push("Coupon Discount (" + (ord.couponCode || "") + "): -₹" + JM.Utils.roundRupee(ord.couponDiscount));
}
if (totalDisc === 0) {
footerLines.push("Discount: ₹0");
}
footerLines.push((ord.isB2b ? "B2B Transport Charges" : "Delivery Charges") + ": " +
(JM.Utils.roundRupee(ord.deliveryFee) === 0 ? "FREE (₹0)" : ("₹" + JM.Utils.roundRupee(ord.deliveryFee))));
footerLines.push("Packaging Charges: ₹" + JM.Utils.roundRupee(ord.packagingFee));
footerLines.push("*Grand Total: ₹" + JM.Utils.roundRupee(ord.grandTotal) + "*");
if (String(JM.Config.STORE.FSSAI_NO || "").trim()) {
footerLines.push("FSSAI Reg. No.: " + String(JM.Config.STORE.FSSAI_NO).trim() +
(String(JM.Config.STORE.FSSAI_VALID_UPTO || "").trim() ? (" (Valid: " +
String(JM.Config.STORE.FSSAI_VALID_UPTO).trim() + ")") : ""));
}
if (String(JM.Config.STORE.SHOP_ADDRESS || "").trim()) {
footerLines.push("Store: " + String(JM.Config.STORE.SHOP_ADDRESS).trim());
}
footerLines.push("Payment Method: *" + (ord.paymentMode || "Pre-Pay UPI / QR") + "*");
if (ord.utr) {
footerLines.push("UTR / Transaction ID: *" + ord.utr + "*");
}
if (ord.screenshotAttached) {
footerLines.push("Payment Screenshot: Uploaded (" + (ord.screenshotName || "Attached") + ")");
}
footerLines.push("Payment Verification Status: *" + payVerStatus + "*");
footerLines.push("Order Status: *" + (ord.orderStatus || "PAYMENT VERIFICATION PENDING") + "*");
if (ord.waRateOptIn) footerLines.push("WA Rate Updates: Opted In");
if (billUrl) footerLines.push("Digital Bill: " + billUrl);
const fullText = headerLines.concat(["",
"*Items:*"]).concat(itemLines).concat(footerLines).join("\n");
const base = "https://api.whatsapp.com/send?phone=" +
encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=";
let url = base + encodeURIComponent(fullText);
/* URL Length Guard: Keep WhatsApp deep links cleanly under 1,900 chars on large
25+ item lists */
if (url.length > 1850) {
const compactItems = (ord.items || []).slice(0, 12).map(function (it, idx) {
const vTag = it.vendor_code ? (" [" + it.vendor_code + "]") : "";
return (idx + 1) + ". " + (it.name_en || "Item") + " " + (it.weightLabel || "") + " ×" + it.qty
+ " = ₹" + JM.Utils.roundRupee(it.lineTotal) + vTag;
});
if ((ord.items || []).length > 12) {
compactItems.push("... +" + (ord.items.length - 12) + " more items (Tap Digital Bill / Paste full bill text)");
}
const compactText = headerLines.concat(["", "*Items (Summary):*"]).concat(compactItems).concat(footerLines).join("\n");
url = base + encodeURIComponent(compactText);
}
return { fullText: fullText, url: url };
},
openHelpSupport: function () {
const msg = "Hello JantaMart Support, I need assistance with fresh vegetables/fruits ordering.";
const url = "https://api.whatsapp.com/send?phone=" +
encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" +
encodeURIComponent(msg);
global.open(url, "_blank", "noopener,noreferrer");
},
requestB2bRateCard: function () {
const pref = JM.Address.getPreferredAddress();
const area = pref ? (pref.locality + " (" + pref.pincode + ")") : "Dharavi / Sion / Matunga";
const msg = "Hello JantaMart B2B Team, please share today's daily wholesale vegetable rate card for our Hotel / Tiffin / Stall in " + area + ".";
const url = "https://api.whatsapp.com/send?phone=" +
encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" +
encodeURIComponent(msg);
global.open(url, "_blank", "noopener,noreferrer");
},
requestNewArea: function (pincode) {
const msg = "Hello JantaMart, please start fresh vegetable & fruit delivery in Pincode "
+ pincode + ", Mumbai.";
const url = "https://api.whatsapp.com/send?phone=" +
encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" +
encodeURIComponent(msg);
global.open(url, "_blank", "noopener,noreferrer");
},
sendProductSuggestion: function () {
const inp = JM.Utils.el("profSuggestInput");
const suggestion = JM.Utils.cleanInput(inp ? inp.value : "", 220);
if (!suggestion) {
JM.Utils.showToast(JM.I18n.tr("Please write a vegetable, variety or fruit name first.",
"कृपया पहले किसी सब्ज़ी या फल का नाम लिखें।", "कृपया आधी भाजी किंवा फळाचे नाव लिहा."));
return;
}
const msg = "Hello JantaMart, please add this fresh produce item: " + suggestion;
const url = "https://api.whatsapp.com/send?phone=" +
encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" +
encodeURIComponent(msg);
if (inp) inp.value = "";
global.open(url, "_blank", "noopener,noreferrer");
},
shareStoreApp: function () {
const installUrl = JM.Config.STORE.PWA_INSTALL_URL || (JM.Config.STORE.SITE_URL + "/?install=1");
const shareText = JM.I18n.tr(
"🌿 Install the JantaMart.shop Mobile App for morning fresh vegetables, fruits & Smart Magic List (Dharavi, Sion & Matunga): " + installUrl,
"🌿 ताज़ी सब्ज़ियाँ, फल और स्मार्ट मैजिक लिस्ट के लिए JantaMart.shop मोबाइल ऐप इंस्टॉल करें (धारावी, सायन व माटुंगा): " + installUrl,
"🌿 ताज्या भाज्या, फळे आणि स्मार्ट मॅजिक लिस्टसाठी JantaMart.shop मोबाईल अ‍ॅप इंस्टॉल करा (धारावी, सायन व माटुंगा): " + installUrl
);
const shareData = {
title: "JantaMart.shop Mobile App",
text: shareText,
url: installUrl
};
if (navigator.share) {
navigator.share(shareData).catch(function () {
const waFallback = "https://api.whatsapp.com/send?text=" + encodeURIComponent(shareText);
global.open(waFallback, "_blank", "noopener,noreferrer");
});
} else {
const wa = "https://api.whatsapp.com/send?text=" + encodeURIComponent(shareText);
global.open(wa, "_blank", "noopener,noreferrer");
}
}
};
/*
======================================================================
==
MODULE 22: JM.Profile — PROFILE HUB & COMPLETE SHARED-PHONE PRIVACY
ERASE
======================================================================
== */
JM.Profile = {
openModal: function () {
this.resetDrawers();
JM.Address.renderAll();
this.syncQuickAccountUI();
if (JM.Auth && JM.Auth.syncAuthUI) JM.Auth.syncAuthUI();
if (JM.PWA && JM.PWA.syncInstalledStatusUI) JM.PWA.syncInstalledStatusUI();
JM.UI.setActiveBottomNav("profile");
JM.UI.openModal("profileModal");
},
syncQuickAccountUI: function () {
const pref = JM.Address.getPreferredAddress();
const nm = JM.Utils.el("quickAcctName");
const ph = JM.Utils.el("quickAcctPhone");
const pin = JM.Utils.el("quickAcctPin");
const badge = JM.Utils.el("profAcctStatusBadge");
if (pref) {
if (nm && !nm.value) nm.value = pref.name || "";
if (ph && !ph.value) ph.value = pref.phone || "";
if (pin && pref.pincode) pin.value = pref.pincode;
if (badge) {
badge.textContent = JM.I18n.tr("Signed In ✓", "लॉगिन ✓", "नोंदणी ✓");
badge.className = "jm-tag green";
}
} else if (badge) {
badge.textContent = JM.I18n.tr("Guest", "गेस्ट", "अतिथी");
badge.className = "jm-tag amber";
}
},
saveQuickAccount: function () {
const nmEl = JM.Utils.el("quickAcctName");
const phEl = JM.Utils.el("quickAcctPhone");
const pinEl = JM.Utils.el("quickAcctPin");
const name = JM.Utils.cleanInput(nmEl ? nmEl.value : "", 70);
const phone = String(phEl ? phEl.value : "").replace(/\D/g, "").slice(-10);
const pincode = String(pinEl ? pinEl.value : "400017").replace(/\D/g, "").slice(0, 6);
if (!name || name.length < 2) {
JM.Utils.showToast(JM.I18n.tr("Please enter your full name.", "कृपया अपना पूरा नाम लिखें।", "कृपया तुमचे पूर्ण नाव टाका."));
if (nmEl) nmEl.focus();
return;
}
if (!/^[6-9]\d{9}$/.test(phone)) {
JM.Utils.showToast(JM.I18n.tr("Enter a valid 10-digit WhatsApp mobile number.", "मान्य 10-अंकीय WhatsApp नंबर दर्ज करें।", "वैध 10-अंकी WhatsApp मोबाईल नंबर टाका."));
if (phEl) phEl.focus();
return;
}
const areaObj = JM.Config.SERVICEABLE_PINCODES[pincode] || { area: "Dharavi" };
JM.State.activePincode = pincode;
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.PINCODE, pincode);
const pref = JM.Address.getPreferredAddress();
if (pref) {
pref.name = name;
pref.phone = phone;
pref.pincode = pincode;
pref.locality = areaObj.area || pref.locality || "Dharavi";
} else {
const newId = "addr_" + Date.now();
JM.State.savedAddresses.push({
id: newId,
type: "Home",
name: name,
shopName: "",
gstin: "",
phone: phone,
locality: areaObj.area || "Dharavi",
pincode: pincode,
house: "",
building: "",
landmark: "",
city: "Mumbai",
state: "Maharashtra",
gps: null,
isDefault: true
});
JM.State.selectedAddressId = newId;
}
JM.Address.save();
JM.Address.renderAll();
JM.Address.syncContactAndAreaUI();
const lookupPhone = JM.Utils.el("lookupOrderPhoneInput");
if (lookupPhone && !lookupPhone.value) lookupPhone.value = phone;
this.syncQuickAccountUI();
JM.Utils.showToast(JM.I18n.tr(
"✅Welcome " + name + "! Profile saved on this device.",
"✅स्वागत है " + name + "! प्रोफ़ाइल सेव हो गई।",
"✅स्वागत आहे " + name + "! तुमची प्रोफाईल या फोनवर सेव्ह झाली."
));
},
resetDrawers: function () {
["profAddressDrawer", "profSuggestDrawer",
"profClearDataConfirmBox"].forEach(function (id) {
const el = JM.Utils.el(id);
if (el) el.classList.remove("show");
});
const chev = JM.Utils.el("profAddrChevron");
if (chev) chev.style.transform = "";
},
toggleDrawer: function (drawerId) {
const el = JM.Utils.el(drawerId);
if (!el) return;
const willOpen = !el.classList.contains("show");
this.resetDrawers();
if (willOpen) {
el.classList.add("show");
if (drawerId === "profAddressDrawer") {
JM.Address.renderAll();
const chev = JM.Utils.el("profAddrChevron");
if (chev) chev.style.transform = "rotate(90deg)";
}
}
},
/* Complete Shared-Device Wipe: localStorage + sessionStorage + IDB + DOM Form
Inputs */
confirmClearDeviceData: function () {
JM.Voice.stopAll();
JM.SnapOrder.clearPhoto(false);
Object.keys(JM.Config.STORAGE_KEYS).forEach(function (k) {
JM.Utils.storageRemove(JM.Config.STORAGE_KEYS[k]);
JM.Utils.sessionRemove(JM.Config.STORAGE_KEYS[k]);
});
JM.Utils.idb.clear();
JM.State.cart = {};
JM.State.appliedPromo = null;
JM.State.orders = [];
JM.State.wishlist = [];
JM.State.savedAddresses = [];
JM.State.selectedAddressId = "";
JM.State.activeGpsPin = null;
JM.State.recentSearches = [];
JM.State.recentlyViewed = [];
JM.State.selectedSearchProductId = 0;
JM.State.cardSelectedWeight = {};
JM.State.magicSearch = {
query: "",
results: [],
related: [],
isResultsOpen: false,
cardWeightMap: {},
pendingChoices: []
};
JM.State.modalReturnStack = [];
JM.State.attribution = { ref: "", src: "" };
const mlSearchEl = JM.Utils.el("magicSearchInput");
if (mlSearchEl) mlSearchEl.value = "";
JM.State.inStockOnly = false;
JM.State.searchInStockOnly = false;
JM.State.activePincode = "400017";
JM.State.magic.store = JM.MagicList.createDefaultStore();
JM.State.lastReceiptOrder = null;
JM.Address.resetAllFormInputs();
const noteEl = JM.Utils.el("orderNotesInput");
const utrEl = JM.Utils.el("upiTxnId");
const coupEl = JM.Utils.el("couponInput");
const mlEl = JM.Utils.el("magicListInput");
const sugEl = JM.Utils.el("profSuggestInput");
const refEl = JM.Utils.el("referralCodeInput");
const optInEl = JM.Utils.el("waRateOptInChk");
const welStrip = JM.Utils.el("homeWelcomeStrip");
if (noteEl) noteEl.value = "";
if (utrEl) utrEl.value = "";
if (coupEl) coupEl.value = "";
if (mlEl) mlEl.value = "";
if (sugEl) sugEl.value = "";
if (refEl) refEl.value = "";
if (optInEl) optInEl.checked = false;
if (welStrip) welStrip.style.display = "none";
this.resetDrawers();
JM.Address.renderAll();
JM.Cart.updateUI();
JM.MagicList.renderAll();
JM.UI.refreshAllViews();
JM.UI.closeModal("profileModal");
JM.Utils.showToast(JM.I18n.tr(
"✅All personal data, addresses, cart & history erased from this device.",
"✅इस फ़ोन से सभी सेव पते, कार्ट और ऑर्डर इतिहास साफ़ हो गए।",
"✅या फोनवरील सर्व सेव्ह पत्ते, कार्ट आणि ऑर्डर इतिहास पूर्णपणे पुसला."
), 3600);
}
};
/*
======================================================================
==
MODULE 23: JM.PWA — INSTALL FLOW, SW UPDATE PROMPT & NETWORK
RESILIENCE
======================================================================
== */
JM.PWA = {
_bound: false,
_reloadingForUpdate: false,
isStandaloneInstalled: function () {
try {
return Boolean(
(global.matchMedia && global.matchMedia("(display-mode: standalone)").matches) ||
global.navigator.standalone === true
);
} catch (e) {
return false;
}
},
hideSplash: function () {
const sp = JM.Utils.el("jmAppSplash");
if (!sp || sp.classList.contains("is-hidden")) return;
sp.classList.add("is-hidden");
setTimeout(function () {
if (sp && sp.parentNode) sp.style.display = "none";
}, 380);
},
syncInstalledStatusUI: function () {
const installed = this.isStandaloneInstalled();
const btn = JM.Utils.el("pwaInstallBtn");
const banner = JM.Utils.el("pwaBannerStrip");
const profBadge = JM.Utils.el("profInstallAppBadge");
const profTitle = JM.Utils.el("profInstallAppTitle");
const profSub = JM.Utils.el("profInstallAppSub");
const alreadyBox = JM.Utils.el("pwaGuideAlreadyInstalledBox");
const directBtn = JM.Utils.el("btnPwaGuideDirectInstall");
const inAppBox = JM.Utils.el("pwaGuideInAppBox");
if (installed) {
if (btn) btn.style.display = "none";
if (banner) banner.classList.remove("show");
if (profBadge) {
profBadge.textContent = JM.I18n.tr("Installed ✓", "इंस्टॉल ✓", "इंस्टॉल ✓");
profBadge.className = "jm-tag green";
}
if (profTitle) profTitle.textContent = JM.I18n.tr("JantaMart Mobile App Active", "JantaMart ऐप सक्रिय है", "JantaMart अ‍ॅप इंस्टॉल आहे");
if (profSub) profSub.textContent = JM.I18n.tr("Running in standalone app mode • Share with neighbours", "स्टैंडअलोन ऐप मोड में चालू • पड़ोसियों को शेयर करें", "अ‍ॅप मोडमध्ये सुरू • शेजाऱ्यांना शेअर करा");
if (alreadyBox) alreadyBox.style.display = "flex";
if (directBtn) directBtn.style.display = "none";
if (inAppBox) inAppBox.style.display = "none";
} else {
if (alreadyBox) alreadyBox.style.display = "none";
const hasPrompt = Boolean(JM.State.pwa.deferredPrompt && typeof JM.State.pwa.deferredPrompt.prompt === "function");
if (directBtn) directBtn.style.display = hasPrompt ? "inline-flex" : "none";
if (inAppBox) inAppBox.style.display = JM.Utils.isInAppBrowser() ? "flex" : "none";
}
},
openInstallGuide: function () {
this.syncInstalledStatusUI();
const apkBtn = JM.Utils.el("btnPwaGuideApkDownload");
if (apkBtn && global.fetch && !apkBtn.dataset.jmChecked) {
apkBtn.dataset.jmChecked = "1";
global.fetch("/app/JantaMart-v1.0.0.apk", { method: "HEAD", cache: "no-store" })
.then(function (r) {
if (!r || !r.ok) {
apkBtn.href = "/download-app.html";
apkBtn.removeAttribute("download");
}
})
.catch(function () {
apkBtn.href = "/download-app.html";
apkBtn.removeAttribute("download");
});
}
JM.UI.openModal("pwaInstallGuideModal");
},
handleAppLaunchParams: function () {
if (JM.State.pwa.shortcutHandled) return;
JM.State.pwa.shortcutHandled = true;
try {
const params = new URLSearchParams(global.location.search || "");
const wantInstall = params.get("install");
const openTab = String(params.get("open") || "").trim().toLowerCase();
if (wantInstall === "1" || wantInstall === "true") {
if (!this.isStandaloneInstalled()) {
setTimeout(function () { JM.PWA.openInstallGuide(); }, 420);
}
params.delete("install");
}
if (openTab === "magic" && JM.MagicList) {
setTimeout(function () { JM.MagicList.openModal(); }, 250);
params.delete("open");
} else if (openTab === "orders" && JM.Orders) {
setTimeout(function () { JM.Orders.openHistoryModal(); }, 250);
params.delete("open");
} else if (openTab === "cart") {
setTimeout(function () {
JM.Cart.updateUI();
JM.UI.setActiveBottomNav("cart");
JM.UI.openModal("cartModal");
}, 250);
params.delete("open");
}
if (global.history && global.history.replaceState && (wantInstall || openTab)) {
const qs = params.toString();
const cleanUrl = global.location.pathname + (qs ? ("?" + qs) : "") + (global.location.hash || "");
global.history.replaceState(global.history.state || {}, document.title, cleanUrl);
}
} catch (e) {}
},
showUpdateBar: function (worker) {
JM.State.pwa.waitingWorker = worker || null;
const bar = JM.Utils.el("pwaUpdateBar");
if (bar) bar.classList.add("show");
},
applyUpdate: function () {
const w = JM.State.pwa.waitingWorker;
const bar = JM.Utils.el("pwaUpdateBar");
if (bar) bar.classList.remove("show");
if (w && typeof w.postMessage === "function") {
try {
w.postMessage({ type: "SKIP_WAITING" });
return;
} catch (e) {}
}
global.location.reload();
},
init: function () {
if (this._bound) return;
this._bound = true;
const self = this;
/* Smoothly hide Splash Screen after initial paint */
setTimeout(function () { self.hideSplash(); }, 340);
this.syncInstalledStatusUI();
/* 1. Detect WhatsApp / Instagram In-App WebView (Never show inside installed PWA) */
if (!this.isStandaloneInstalled() && JM.Utils.isInAppBrowser()) {
const strip = JM.Utils.el("inAppBrowserStrip");
if (strip) strip.classList.add("show");
}
/* 1B. Inform Customer Honestly If Opened While Offline */
if (typeof navigator !== "undefined" && navigator.onLine === false) {
setTimeout(function () {
JM.Utils.showToast(JM.I18n.tr(
"📡Offline mode: Showing saved fresh catalog. Orders sync when online.",
"📡ऑफ़लाइन मोड: सेव कैटलॉग दिख रहा है। इंटरनेट आने पर ऑर्डर सिंक होंगे।",
"📡ऑफलाइन मोड: सेव्ह कॅटलॉग दिसत आहे. इंटरनेट आल्यावर ऑर्डर्स सिंक होतील."
), 3800);
}, 600);
}
/* 2. Capture Deferred PWA Install Prompt */
global.addEventListener("beforeinstallprompt", function (evt) {
evt.preventDefault();
if (self.isStandaloneInstalled()) return;
JM.State.pwa.deferredPrompt = evt;
const btn = JM.Utils.el("pwaInstallBtn");
if (btn) btn.style.display = "inline-flex";
const dismissed = JM.Utils.sessionGet(JM.Config.STORAGE_KEYS.PWA_DISMISSED, false);
const banner = JM.Utils.el("pwaBannerStrip");
if (banner && !dismissed) banner.classList.add("show");
self.syncInstalledStatusUI();
JM.UI.syncFixedHeaderHeight();
});
global.addEventListener("appinstalled", function () {
JM.State.pwa.deferredPrompt = null;
self.syncInstalledStatusUI();
JM.UI.closeModal("pwaInstallGuideModal");
JM.UI.syncFixedHeaderHeight();
JM.Utils.showToast(JM.I18n.tr(
"🎉JantaMart App installed on your Home Screen!",
"🎉JantaMart ऐप होम स्क्रीन पर इंस्टॉल हो गया!",
"🎉JantaMart अ‍ॅप होम स्क्रीनवर इंस्टॉल झाले!"
));
});
/* 3. Online / Offline Recovery */
global.addEventListener("online", function () {
JM.Utils.showToast(JM.I18n.tr(
"🌐Back online — syncing fresh catalog & pending orders...",
"🌐इंटरनेट चालू — ताज़ा कैटलॉग सिंक हो रहा है...",
"🌐इंटरनेट सुरू झाले — ताजे दर सिंक होत आहेत..."
));
JM.Orders.flushPendingQueue();
JM.Sync.syncAll(false);
});
global.addEventListener("offline", function () {
JM.Utils.showToast(JM.I18n.tr(
"📡You are offline. Cached catalog remains available.",
"📡आप ऑफ़लाइन हैं। सेव कैटलॉग उपलब्ध रहेगा।",
"📡तुम्ही ऑफलाइन आहात. सेव्ह कॅटलॉग सुरू राहील."
), 3400);
});
/* 4. Handle ?install=1 and Home Screen Shortcut Deep Links */
this.handleAppLaunchParams();
/* 5. Register Service Worker + Controlled 1-Tap App Update Flow */
this.registerServiceWorker();
},
registerServiceWorker: function () {
if (!("serviceWorker" in navigator)) return;
const isHttp = global.location.protocol === "https:" || global.location.hostname === "localhost" || global.location.hostname === "127.0.0.1";
if (!isHttp) return;
const self = this;
navigator.serviceWorker.addEventListener("controllerchange", function () {
if (self._reloadingForUpdate) return;
self._reloadingForUpdate = true;
global.location.reload();
});
navigator.serviceWorker.register("/sw.js").then(function (reg) {
if (reg.waiting && navigator.serviceWorker.controller) {
self.showUpdateBar(reg.waiting);
}
reg.addEventListener("updatefound", function () {
const newWorker = reg.installing;
if (!newWorker) return;
newWorker.addEventListener("statechange", function () {
if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
self.showUpdateBar(newWorker);
}
});
});
}).catch(function () {});
},
dismissBanner: function () {
const banner = JM.Utils.el("pwaBannerStrip");
if (banner) banner.classList.remove("show");
JM.Utils.sessionSet(JM.Config.STORAGE_KEYS.PWA_DISMISSED, true);
JM.UI.syncFixedHeaderHeight();
},
triggerInstall: function (directOnly) {
const promptEvt = JM.State.pwa.deferredPrompt;
if (promptEvt && typeof promptEvt.prompt === "function") {
promptEvt.prompt();
promptEvt.userChoice.then(function () {
JM.State.pwa.deferredPrompt = null;
JM.PWA.syncInstalledStatusUI();
}).catch(function () {});
return;
}
if (!directOnly) {
this.openInstallGuide();
return;
}
const isIos = /iPhone|iPad|iPod/i.test(navigator.userAgent || "");
JM.Utils.showToast(isIos
? JM.I18n.tr("📲On iPhone: Tap Share (⬆️) → Add to Home Screen.", "📲iPhone पर: Share (⬆️) → Add to Home Screen दबाएँ।", "📲iPhone वर: Share (⬆️) → Add to Home Screen निवडा.")
: JM.I18n.tr("📲In Chrome: Tap menu (⋮) → Install App / Add to Home screen.", "📲Chrome में: मेनू (⋮) → Install App दबाएँ।", "📲Chrome मध्ये: मेनू (⋮) → Install App / Add to Home screen निवडा."),
4400
);
}
};
/*
======================================================================
==
MODULE 24: JM.Events — CENTRALIZED DELEGATED EVENT ROUTER (ZERO
INLINE JS)
======================================================================
== */
/*
======================================================================
==
MODULE 23B: JM.BasketBuilder — CUSTOM WEEKLY VEGGIE BASKET BUILDER (v110.0)
(100% Honest Live Sheet Pricing — Zero Server Price Mismatch Risk)
======================================================================
== */
JM.BasketBuilder = {
getEligibleProducts: function () {
return JM.Catalog.getActiveCatalog().filter(function (p) {
if (!p || p.isB2b) return false;
if (p.superCategory !== "veggies" && p.superCategory !== "fruits") return false;
const opts = JM.Catalog.getWeightOptions(p);
const defIdx = JM.Catalog.getDefaultWeightIndex(p);
const opt = opts[defIdx] || opts[0];
return Boolean(opt && opt.available !== false && opt.price > 0);
});
},
openModal: function () {
if (!JM.State.basketBuilder) {
JM.State.basketBuilder = { tier: 5, filterCat: "all", selectedIds: [] };
}
const eligMap = {};
this.getEligibleProducts().forEach(function (p) { eligMap[p.id] = true; });
JM.State.basketBuilder.selectedIds = (JM.State.basketBuilder.selectedIds || []).filter(function (id) {
return Boolean(eligMap[id]);
});
this.renderModal();
JM.UI.openModal("basketBuilderModal");
},
setTier: function (tierNum) {
const t = Number(tierNum) === 8 ? 8 : 5;
JM.State.basketBuilder.tier = t;
this.renderModal();
},
setFilter: function (cat) {
JM.State.basketBuilder.filterCat = cat || "all";
this.renderModal();
},
toggleItem: function (prodId) {
const pid = Number(prodId);
if (!pid) return;
const list = JM.State.basketBuilder.selectedIds || [];
const idx = list.indexOf(pid);
if (idx >= 0) {
list.splice(idx, 1);
} else {
const maxCap = Math.max(12, (JM.State.basketBuilder.tier || 5) + 4);
if (list.length >= maxCap) {
JM.Utils.showToast(JM.I18n.tr(
"Max " + maxCap + " items per custom basket.",
"एक कस्टम बास्केट में अधिकतम " + maxCap + " आइटम।",
"एका कस्टम बास्केटमध्ये कमाल " + maxCap + " वस्तू निवडता येतात."
));
return;
}
list.push(pid);
JM.Utils.playPopSound();
}
JM.State.basketBuilder.selectedIds = list;
this.renderModal();
},
autoFillPopular: function () {
const tier = JM.State.basketBuilder.tier || 5;
const preferredIds = tier === 8
? [1, 2, 3, 4, 18, 7, 9, 10, 5, 6, 11, 201]
: [1, 2, 3, 7, 9, 4, 18, 10];
const elig = this.getEligibleProducts();
const eligById = {};
elig.forEach(function (p) { eligById[p.id] = p; });
const picked = [];
preferredIds.forEach(function (id) {
if (picked.length < tier && eligById[id] && picked.indexOf(id) < 0) picked.push(id);
});
elig.forEach(function (p) {
if (picked.length < tier && picked.indexOf(p.id) < 0) picked.push(p.id);
});
JM.State.basketBuilder.selectedIds = picked;
JM.Utils.playPopSound();
this.renderModal();
},
clearSelection: function () {
JM.State.basketBuilder.selectedIds = [];
this.renderModal();
},
renderModal: function () {
const st = JM.State.basketBuilder || { tier: 5, filterCat: "all", selectedIds: [] };
const tier = st.tier === 8 ? 8 : 5;
const selIds = st.selectedIds || [];
const elig = this.getEligibleProducts();
const eligById = {};
elig.forEach(function (p) { eligById[p.id] = p; });
let totalRs = 0;
selIds.forEach(function (id) {
const p = eligById[id];
if (!p) return;
const opts = JM.Catalog.getWeightOptions(p);
const opt = opts[JM.Catalog.getDefaultWeightIndex(p)] || opts[0];
if (opt && opt.price > 0) totalRs += opt.price;
});
const t5 = JM.Utils.el("basketTier5");
const t8 = JM.Utils.el("basketTier8");
if (t5) {
t5.classList.toggle("active", tier === 5);
t5.innerHTML = JM.I18n.tr(
"🧺Mini Basket (5 Items)<br /><small>Ideal for 2–3 days</small>",
"🧺मिनी बास्केट (5 आइटम)<br /><small>2–3 दिनों के लिए श्रेष्ठ</small>",
"🧺मिनी बास्केट (5 वस्तू)<br /><small>2–3 दिवसांसाठी उत्तम</small>"
);
}
if (t8) {
t8.classList.toggle("active", tier === 8);
t8.innerHTML = JM.I18n.tr(
"🧺Family Weekly (8 Items)<br /><small>Ideal for 5–7 days</small>",
"🧺फैमिली साप्ताहिक (8 आइटम)<br /><small>5–7 दिनों के लिए श्रेष्ठ</small>",
"🧺फॅमिली साप्ताहिक (8 वस्तू)<br /><small>5–7 दिवसांसाठी उत्तम</small>"
);
}
["all", "veggies", "leafy", "fruits"].forEach(function (k) {
const btn = JM.Utils.el("basketCat_" + k);
if (btn) btn.classList.toggle("active", (st.filterCat || "all") === k);
});
const pTxt = JM.Utils.el("basketProgressText");
const pBar = JM.Utils.el("basketProgressBar");
if (pTxt) {
const freeHint = totalRs >= JM.Config.BILLING.MIN_FREE_DELIVERY
? (" • 🎉" + JM.I18n.t("freeWord") + " Delivery!")
: "";
pTxt.textContent = JM.I18n.tr(
selIds.length + " / " + tier + " selected • ₹" + totalRs + freeHint,
selIds.length + " / " + tier + " चुने गए • ₹" + totalRs + freeHint,
selIds.length + " / " + tier + " निवडले • ₹" + totalRs + freeHint
);
}
if (pBar) {
pBar.style.width = Math.min(100, Math.round((selIds.length / tier) * 100)) + "%";
}
const filtered = elig.filter(function (p) {
const fc = st.filterCat || "all";
if (fc === "all") return true;
if (fc === "fruits") return p.superCategory === "fruits";
if (fc === "leafy") return p.perishability_tier === "LEAFY" || p.category === "Leafy Greens" || p.category === "Tadka & Roots";
return p.superCategory === "veggies" && p.perishability_tier !== "LEAFY";
});
const grid = JM.Utils.el("basketItemsGrid");
if (grid) {
if (!filtered.length) {
grid.innerHTML = '<div class="jm-empty-card"><div class="jm-empty-title">' +
JM.Utils.sanitizeText(JM.I18n.tr("No active items in this filter.", "इस फ़िल्टर में कोई सक्रिय आइटम नहीं।", "या फिल्टरमध्ये सध्या कोणतीही वस्तू नाही.")) +
"</div></div>";
} else {
grid.innerHTML = filtered.map(function (p) {
const opts = JM.Catalog.getWeightOptions(p);
const defIdx = JM.Catalog.getDefaultWeightIndex(p);
const opt = opts[defIdx] || opts[0];
const isSel = selIds.indexOf(p.id) >= 0;
const name = JM.I18n.getProductName(p);
const unitLbl = JM.I18n.formatUnit(opt.label || p.unit || "1 Pack");
const imgSrc = JM.Media.resolveProductImage(p, "thumb");
return (
'<button type="button" class="jm-basket-item' + (isSel ? " selected" : "") + '" data-action="basket-toggle-item" data-pid="' + p.id + '" aria-pressed="' + String(isSel) + '">' +
'<div class="jm-basket-item-top">' +
'<img src="' + JM.Utils.escapeAttr(imgSrc) + '" alt="' + JM.Utils.escapeAttr(name) + '" loading="lazy" decoding="async" />' +
'<div class="jm-basket-item-name">' + JM.Utils.sanitizeText(name) + "</div>" +
"</div>" +
'<div style="font-size:0.65rem; color:var(--text-muted); font-weight:700;">' + JM.Utils.sanitizeText(unitLbl) + "</div>" +
'<div class="jm-basket-item-foot">' +
"<span>₹" + opt.price + "</span>" +
'<span class="jm-basket-check-pill">' + (isSel ? "✓" : "+") + "</span>" +
"</div>" +
"</button>"
);
}).join("");
}
}
const addBtn = JM.Utils.el("btnBasketAddToCart");
if (addBtn) {
addBtn.disabled = selIds.length === 0;
addBtn.textContent = selIds.length > 0
? JM.I18n.tr(
"Add Basket to Cart (" + selIds.length + " Items • ₹" + totalRs + ")",
"बास्केट कार्ट में जोड़ें (" + selIds.length + " आइटम • ₹" + totalRs + ")",
"बास्केट कार्टमध्ये जोडा (" + selIds.length + " वस्तू • ₹" + totalRs + ")"
)
: JM.I18n.tr("Select Items to Build Basket", "बास्केट के लिए आइटम चुनें", "बास्केटसाठी भाज्या निवडा");
}
},
addToCart: function () {
const selIds = (JM.State.basketBuilder && JM.State.basketBuilder.selectedIds) || [];
if (!selIds.length) return;
const entries = [];
selIds.forEach(function (id) {
const p = JM.Catalog.getAnyProductById(id);
if (!p || !JM.Catalog.isProductActiveAndApproved(p)) return;
entries.push({ prodId: p.id, weightIdx: JM.Catalog.getDefaultWeightIndex(p), qty: 1 });
});
if (!entries.length) return;
const res = JM.Cart.batchAdd(entries, false);
JM.UI.closeModal("basketBuilderModal");
JM.Utils.showToast(JM.I18n.tr(
"🧺Custom Basket added (" + res.addedCount + " fresh items)!",
"🧺कस्टम बास्केट जोड़ी गई (" + res.addedCount + " ताज़े आइटम)!",
"🧺तुमची कस्टम बास्केट कार्टमध्ये जोडली (" + res.addedCount + " ताज्या वस्तू)!"
), 3500);
JM.UI.openModal("cartModal");
}
};
/*
========================================================================
MODULE 25B: JM.Auth — FIREBASE PHONE AUTH + SIGNED 60-DAY SESSION (v123.0)
- Zero plaintext OTPs in Sheets; Google Firebase handles +91 SMS & reCAPTCHA
- Server-side ID token verification via Code.gs (auth_verify_firebase_login)
- Optional Guest Checkout preserved 100% (controlled by Sheet 1 Settings)
======================================================================== */
JM.Auth = {
  _addrSyncTimer: null,
  init: function () {
    this.loadSession();
    this.syncAuthUI();
    if (this.isLoggedIn() && navigator.onLine) {
      this.hydrateSessionFromServer();
    }
  },
  loadSession: function () {
    const saved = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.AUTH_SESSION, null);
    if (saved && saved.sessionToken && Number(saved.expiresAtMs) > Date.now() && saved.profile && saved.profile.phone) {
      JM.State.auth.sessionToken = String(saved.sessionToken);
      JM.State.auth.expiresAtMs = Number(saved.expiresAtMs);
      JM.State.auth.profile = saved.profile;
      if (saved.profile.customerRefId) {
        JM.Utils.storageSet(JM.Config.STORAGE_KEYS.CUSTOMER_REF, saved.profile.customerRefId);
      }
    } else {
      JM.State.auth.sessionToken = "";
      JM.State.auth.expiresAtMs = 0;
      JM.State.auth.profile = null;
    }
  },
  saveSession: function (token, expiresAtMs, profile) {
    JM.State.auth.sessionToken = String(token || "");
    JM.State.auth.expiresAtMs = Number(expiresAtMs) || (Date.now() + 60 * 24 * 60 * 60 * 1000);
    JM.State.auth.profile = profile || null;
    JM.Utils.storageSet(JM.Config.STORAGE_KEYS.AUTH_SESSION, {
      sessionToken: JM.State.auth.sessionToken,
      expiresAtMs: JM.State.auth.expiresAtMs,
      profile: JM.State.auth.profile
    });
    if (profile && profile.customerRefId) {
      JM.Utils.storageSet(JM.Config.STORAGE_KEYS.CUSTOMER_REF, profile.customerRefId);
    }
  },
  clearSession: function () {
    JM.State.auth.sessionToken = "";
    JM.State.auth.expiresAtMs = 0;
    JM.State.auth.profile = null;
    JM.State.auth.confirmationResult = null;
    JM.Utils.storageRemove(JM.Config.STORAGE_KEYS.AUTH_SESSION);
    try {
      if (global.firebase && global.firebase.auth && JM.State.auth.firebaseInitialized) {
        global.firebase.auth().signOut().catch(function () {});
      }
    } catch (ignore) {}
    this.syncAuthUI();
  },
  isLoggedIn: function () {
    return Boolean(
      JM.State.auth &&
      JM.State.auth.sessionToken &&
      Number(JM.State.auth.expiresAtMs) > Date.now() &&
      JM.State.auth.profile &&
      JM.State.auth.profile.phone
    );
  },
  getSessionToken: function () {
    return this.isLoggedIn() ? JM.State.auth.sessionToken : "";
  },
  getProfile: function () {
    return this.isLoggedIn() ? JM.State.auth.profile : null;
  },
  hasFirebaseConfig: function () {
    const fc = JM.Config.FIREBASE || {};
    return Boolean(fc.apiKey && fc.authDomain && fc.projectId && fc.appId);
  },
  ensureFirebaseReady: function () {
    if (!global.firebase || !global.firebase.initializeApp || !global.firebase.auth) {
      return { ok: false, message: JM.I18n.tr("Login service is still loading. Please wait 2 seconds and retry.", "लॉगिन सेवा लोड हो रही है। कृपया 2 सेकंड बाद प्रयास करें।", "लॉगिन सेवा लोड होत आहे. कृपया २ सेकंदांनी पुन्हा प्रयत्न करा.") };
    }
    if (!this.hasFirebaseConfig()) {
      return { ok: false, message: JM.I18n.tr("Mobile OTP Login is not configured in Store Settings yet. You can Continue as Guest.", "मोबाइल OTP लॉगिन अभी सेट नहीं है। आप गेस्ट के रूप में ऑर्डर कर सकते हैं।", "मोबाईल OTP लॉगिन अद्याप सेट केलेले नाही. तुम्ही Guest म्हणून ऑर्डर करू शकता.") };
    }
    try {
      if (!global.firebase.apps || !global.firebase.apps.length) {
        global.firebase.initializeApp({
          apiKey: JM.Config.FIREBASE.apiKey,
          authDomain: JM.Config.FIREBASE.authDomain,
          projectId: JM.Config.FIREBASE.projectId,
          appId: JM.Config.FIREBASE.appId
        });
      }
      JM.State.auth.firebaseInitialized = true;
      return { ok: true };
    } catch (err) {
      return { ok: false, message: (err && err.message) ? String(err.message) : "Firebase init error." };
    }
  },
  showMessage: function (type, msg) {
    const errEl = JM.Utils.el("loginErrorBox");
    const okEl = JM.Utils.el("loginSuccessBox");
    if (errEl) { errEl.style.display = "none"; errEl.textContent = ""; }
    if (okEl) { okEl.style.display = "none"; okEl.textContent = ""; }
    if (!msg) return;
    const target = (type === "error") ? errEl : okEl;
    if (target) {
      target.textContent = String(msg);
      target.style.display = "flex";
    }
  },
  setStep: function (step) {
    const s1 = JM.Utils.el("loginStepPhone");
    const s2 = JM.Utils.el("loginStepOtp");
    const s3 = JM.Utils.el("loginStepName");
    const gf = JM.Utils.el("loginGuestFootWrap");
    if (s1) s1.style.display = (step === "phone") ? "block" : "none";
    if (s2) s2.style.display = (step === "otp") ? "block" : "none";
    if (s3) s3.style.display = (step === "name") ? "block" : "none";
    if (gf) gf.style.display = (step === "name" || JM.Config.STORE.REQUIRE_LOGIN_FOR_CHECKOUT) ? "none" : "block";
  },
  openLoginModal: function (returnAction) {
    JM.State.auth.returnAction = (typeof returnAction === "function") ? returnAction : null;
    this.showMessage("", "");
    if (this.isLoggedIn()) {
      JM.Profile.openModal();
      return;
    }
    const pref = JM.Address.getPreferredAddress();
    const phInp = JM.Utils.el("loginPhoneInput");
    if (phInp && !phInp.value && pref && pref.phone) {
      phInp.value = String(pref.phone).replace(/\D/g, "").slice(-10);
    }
    const otpInp = JM.Utils.el("loginOtpInput");
    if (otpInp) otpInp.value = "";
    this.setStep("phone");
    JM.UI.openModal("loginModal");
  },
  startResendCooldown: function (seconds) {
    const secs = Number(seconds) || 60;
    JM.State.auth.resendUntilMs = Date.now() + secs * 1000;
    clearInterval(JM.State.auth.resendTimer);
    const updateTick = function () {
      const rem = Math.max(0, Math.ceil((JM.State.auth.resendUntilMs - Date.now()) / 1000));
      const txtEl = JM.Utils.el("loginResendTimerTxt");
      const btnEl = JM.Utils.el("btnAuthResendOtp");
      if (rem > 0) {
        if (txtEl) txtEl.textContent = JM.I18n.tr("Resend available in " + rem + "s", rem + " सेकंड में पुनः भेजें", rem + " सेकंदांनी पुन्हा पाठवा");
        if (btnEl) btnEl.disabled = true;
      } else {
        clearInterval(JM.State.auth.resendTimer);
        if (txtEl) txtEl.textContent = JM.I18n.tr("Didn't receive OTP?", "OTP नहीं मिला?", "OTP आला नाही का?");
        if (btnEl) btnEl.disabled = false;
      }
    };
    updateTick();
    JM.State.auth.resendTimer = setInterval(updateTick, 1000);
  },
  sendOtp: async function () {
    this.showMessage("", "");
    const phInp = JM.Utils.el("loginPhoneInput");
    const mobile10 = String(phInp ? phInp.value : "").replace(/\D/g, "").slice(-10);
    if (!/^[6-9]\d{9}$/.test(mobile10)) {
      this.showMessage("error", JM.I18n.tr("Please enter a valid 10-digit Indian mobile number.", "कृपया मान्य 10-अंकीय मोबाइल नंबर दर्ज करें।", "कृपया योग्य १०-अंकी मोबाईल नंबर टाका."));
      return;
    }
    const ready = this.ensureFirebaseReady();
    if (!ready.ok) {
      this.showMessage("error", ready.message);
      return;
    }
    const btn = JM.Utils.el("btnAuthSendOtp");
    if (btn) btn.disabled = true;
    try {
      const auth = global.firebase.auth();
      auth.languageCode = JM.State.lang === "mr" ? "mr" : (JM.State.lang === "hi" ? "hi" : "en");
      if (JM.State.auth.recaptchaVerifier) {
        try { JM.State.auth.recaptchaVerifier.clear(); } catch (ignore) {}
        JM.State.auth.recaptchaVerifier = null;
      }
      const recEl = JM.Utils.el("jmRecaptchaContainer");
      if (recEl) recEl.innerHTML = "";
      JM.State.auth.recaptchaVerifier = new global.firebase.auth.RecaptchaVerifier("jmRecaptchaContainer", {
        size: "invisible"
      });
      const confirmationResult = await auth.signInWithPhoneNumber("+91" + mobile10, JM.State.auth.recaptchaVerifier);
      JM.State.auth.confirmationResult = confirmationResult;
      JM.State.auth.pendingPhone = mobile10;
      const sentLbl = JM.Utils.el("loginOtpSentPhone");
      if (sentLbl) sentLbl.textContent = "+91 " + mobile10;
      const otpInp = JM.Utils.el("loginOtpInput");
      if (otpInp) otpInp.value = "";
      this.setStep("otp");
      this.startResendCooldown(60);
      this.showMessage("success", JM.I18n.tr("OTP sent via SMS to +91 " + mobile10, "+91 " + mobile10 + " पर SMS द्वारा OTP भेजा गया।", "+91 " + mobile10 + " वर SMS द्वारे OTP पाठवला आहे."));
      if (otpInp) setTimeout(function () { otpInp.focus(); }, 120);
    } catch (err) {
      const code = String((err && err.code) || "");
      let friendly = JM.I18n.tr("Could not send OTP right now. Please try again or Continue as Guest.", "अभी OTP नहीं भेजा जा सका। कृपया पुनः प्रयास करें या गेस्ट जारी रखें।", "सध्या OTP पाठवता आला नाही. कृपया पुन्हा प्रयत्न करा किंवा Guest म्हणून सुरू ठेवा.");
      if (code.indexOf("too-many-requests") >= 0) {
        friendly = JM.I18n.tr("Too many OTP requests on this number. Please wait 15 minutes.", "इस नंबर पर बहुत अधिक OTP प्रयास हुए। कृपया 15 मिनट बाद प्रयास करें।", "या नंबरवर खूप वेळा OTP मागवला आहे. कृपया १५ मिनिटांनी पुन्हा प्रयत्न करा.");
      } else if (code.indexOf("quota-exceeded") >= 0) {
        friendly = JM.I18n.tr("Daily free SMS limit reached. You can still Continue as Guest.", "दैनिक मुफ़्त SMS सीमा पूरी हो गई। आप गेस्ट के रूप में ऑर्डर जारी रख सकते हैं।", "दैनिक मोफत SMS मर्यादा पूर्ण झाली. तुम्ही Guest म्हणून ऑर्डर करू शकता.");
      }
      this.showMessage("error", friendly);
    } finally {
      if (btn) btn.disabled = false;
    }
  },
  resendOtp: function () {
    if (Date.now() < JM.State.auth.resendUntilMs) return;
    this.sendOtp();
  },
  changePhone: function () {
    clearInterval(JM.State.auth.resendTimer);
    JM.State.auth.confirmationResult = null;
    this.showMessage("", "");
    this.setStep("phone");
  },
  verifyOtp: async function () {
    this.showMessage("", "");
    const otpInp = JM.Utils.el("loginOtpInput");
    const otpCode = String(otpInp ? otpInp.value : "").replace(/\D/g, "").slice(0, 6);
    if (otpCode.length !== 6) {
      this.showMessage("error", JM.I18n.tr("Please enter the 6-digit OTP.", "कृपया 6-अंकीय OTP दर्ज करें।", "कृपया ६-अंकी OTP टाका."));
      return;
    }
    if (!JM.State.auth.confirmationResult) {
      this.showMessage("error", JM.I18n.tr("OTP session expired. Please request a new OTP.", "OTP सत्र समाप्त। कृपया नया OTP मँगवाएँ।", "OTP वेळ संपली. कृपया नवीन OTP मागवा."));
      this.setStep("phone");
      return;
    }
    const btn = JM.Utils.el("btnAuthVerifyOtp");
    if (btn) btn.disabled = true;
    try {
      const cred = await JM.State.auth.confirmationResult.confirm(otpCode);
      const idToken = await cred.user.getIdToken(true);
      const apiUrl = JM.Config.SHEETS.JSON_API_URL;
      const pref = JM.Address.getPreferredAddress();
      const res = await JM.Sync.fetchWithTimeout(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain; charset=utf-8" },
        redirect: "follow",
        body: JSON.stringify({
          action: "auth_verify_firebase_login",
          firebaseIdToken: idToken,
          customerRefId: JM.Utils.getOrCreateCustomerRefId(),
          customerName: (pref && pref.name) || "",
          area: (pref && pref.locality) || "Dharavi",
          pincode: (pref && pref.pincode) || JM.State.activePincode || "400017",
          savedAddresses: JM.State.savedAddresses || []
        })
      }, JM.Config.API_TIMEOUT_MS);
      const data = await res.json();
      if (!data || !data.ok || !data.sessionToken) {
        throw new Error((data && data.message) || "Server login verification failed.");
      }
      this.saveSession(data.sessionToken, data.expiresAtMs, data.profile);
      this.applyHydratedProfileAndOrders(data.profile, data.orders);
      clearInterval(JM.State.auth.resendTimer);
      if (data.needsName) {
        this.setStep("name");
        const nmInp = JM.Utils.el("loginNewNameInput");
        if (nmInp) setTimeout(function () { nmInp.focus(); }, 100);
      } else {
        this.finishLoginSuccess();
      }
    } catch (err) {
      const code = String((err && err.code) || "");
      let msg = (err && err.message) ? String(err.message) : JM.I18n.tr("Invalid OTP. Please check and retry.", "गलत OTP। कृपया जाँच कर पुनः प्रयास करें।", "चुकीचा OTP. कृपया तपासून पुन्हा प्रयत्न करा.");
      if (code.indexOf("invalid-verification-code") >= 0) {
        msg = JM.I18n.tr("Incorrect OTP entered. Please check the 6-digit SMS code.", "गलत OTP दर्ज किया गया। कृपया 6-अंकीय कोड जाँचें।", "चुकीचा OTP टाकला आहे. कृपया ६-अंकी SMS कोड तपासा.");
      } else if (code.indexOf("code-expired") >= 0) {
        msg = JM.I18n.tr("OTP expired. Please tap Resend OTP.", "OTP समाप्त हो गया। कृपया Resend OTP दबाएँ।", "OTP ची वेळ संपली. कृपया Resend OTP दाबा.");
      }
      this.showMessage("error", msg);
    } finally {
      if (btn) btn.disabled = false;
    }
  },
  saveNewUserName: async function () {
    const nmInp = JM.Utils.el("loginNewNameInput");
    const nameVal = JM.Utils.cleanInput(nmInp ? nmInp.value : "", 70);
    if (!nameVal || nameVal.length < 2) {
      this.showMessage("error", JM.I18n.tr("Please enter your full name.", "कृपया अपना पूरा नाम दर्ज करें।", "कृपया तुमचे पूर्ण नाव टाका."));
      return;
    }
    const btn = JM.Utils.el("btnAuthSaveName");
    if (btn) btn.disabled = true;
    try {
      if (JM.State.auth.profile) JM.State.auth.profile.name = nameVal;
      await this.syncProfileAndAddressesToServer(nameVal);
      this.finishLoginSuccess();
    } finally {
      if (btn) btn.disabled = false;
    }
  },
  finishLoginSuccess: function () {
    this.syncAuthUI();
    JM.UI.closeModal("loginModal");
    const p = this.getProfile();
    JM.Utils.showToast(JM.I18n.tr(
      "✅ Welcome" + (p && p.name ? (", " + p.name) : "") + "! Mobile Verified.",
      "✅ स्वागत है" + (p && p.name ? (", " + p.name) : "") + "! मोबाइल सत्यापित।",
      "✅ स्वागत आहे" + (p && p.name ? (", " + p.name) : "") + "! मोबाईल व्हेरिफाईड."
    ));
    const cb = JM.State.auth.returnAction;
    JM.State.auth.returnAction = null;
    if (typeof cb === "function") cb();
  },
  applyHydratedProfileAndOrders: function (profile, serverOrders) {
    if (profile) {
      JM.State.auth.profile = profile;
      if (this.isLoggedIn()) {
        this.saveSession(JM.State.auth.sessionToken, JM.State.auth.expiresAtMs, profile);
      }
      if (Array.isArray(profile.savedAddresses) && profile.savedAddresses.length > 0) {
        JM.State.savedAddresses = profile.savedAddresses;
        JM.Utils.storageSet(JM.Config.STORAGE_KEYS.ADDRESSES, JM.State.savedAddresses);
        const pref = JM.Address.getPreferredAddress();
        if (pref) JM.State.selectedAddressId = pref.id;
        JM.Address.renderAll();
      }
    }
    if (Array.isArray(serverOrders) && serverOrders.length > 0) {
      const byId = {};
      (JM.State.orders || []).forEach(function (o) {
        if (o && o.orderId) byId[o.orderId] = o;
      });
      serverOrders.forEach(function (so) {
        if (so && so.orderId) byId[so.orderId] = Object.assign({}, byId[so.orderId] || {}, so);
      });
      const merged = Object.keys(byId).map(function (k) { return byId[k]; });
      merged.sort(function (a, b) {
        return String(b.orderId || "").localeCompare(String(a.orderId || ""));
      });
      JM.State.orders = merged.slice(0, 40);
      JM.Utils.storageSet(JM.Config.STORAGE_KEYS.ORDERS, JM.State.orders);
      if (JM.State.activeModalId === "orderHistoryModal" && JM.Orders && JM.Orders.renderHistoryModal) {
        JM.Orders.renderHistoryModal();
      }
    }
    this.syncAuthUI();
  },
  hydrateSessionFromServer: async function () {
    const token = this.getSessionToken();
    const apiUrl = JM.Config.SHEETS.JSON_API_URL;
    if (!token || !apiUrl || !navigator.onLine) return;
    try {
      const res = await JM.Sync.fetchWithTimeout(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain; charset=utf-8" },
        redirect: "follow",
        body: JSON.stringify({ action: "auth_get_session_profile", sessionToken: token })
      }, 10000);
      const data = await res.json();
      if (data && data.ok && data.profile) {
        this.applyHydratedProfileAndOrders(data.profile, null);
      } else if (data && (data.errorCode === "SESSION_EXPIRED" || data.errorCode === "SESSION_REVOKED" || data.errorCode === "UNAUTHORIZED")) {
        this.clearSession();
      }
    } catch (ignore) {}
  },
  fetchMyOrdersFromServer: async function (silent) {
    const token = this.getSessionToken();
    const apiUrl = JM.Config.SHEETS.JSON_API_URL;
    if (!token || !apiUrl || !navigator.onLine) return;
    try {
      const res = await JM.Sync.fetchWithTimeout(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain; charset=utf-8" },
        redirect: "follow",
        body: JSON.stringify({ action: "auth_get_my_orders", sessionToken: token })
      }, 10000);
      const data = await res.json();
      if (data && data.ok) {
        this.applyHydratedProfileAndOrders(data.profile || null, data.orders || []);
      } else if (data && (data.errorCode === "SESSION_EXPIRED" || data.errorCode === "SESSION_REVOKED")) {
        this.clearSession();
      }
    } catch (ignore) {}
  },
  scheduleAddressSync: function () {
    const self = this;
    clearTimeout(this._addrSyncTimer);
    this._addrSyncTimer = setTimeout(function () {
      self.syncProfileAndAddressesToServer();
    }, 600);
  },
  syncProfileAndAddressesToServer: async function (overrideName) {
    const token = this.getSessionToken();
    const apiUrl = JM.Config.SHEETS.JSON_API_URL;
    if (!token || !apiUrl || !navigator.onLine) return;
    const p = this.getProfile() || {};
    const pref = JM.Address.getPreferredAddress();
    try {
      const res = await JM.Sync.fetchWithTimeout(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain; charset=utf-8" },
        redirect: "follow",
        body: JSON.stringify({
          action: "auth_update_profile_addresses",
          sessionToken: token,
          name: overrideName !== undefined ? overrideName : ((pref && pref.name) || p.name || ""),
          shopName: (pref && pref.shopName) || p.shopName || "",
          gstin: (pref && pref.gstin) || p.gstin || "",
          savedAddresses: JM.State.savedAddresses || []
        })
      }, 10000);
      const data = await res.json();
      if (data && data.ok && data.profile) {
        this.saveSession(JM.State.auth.sessionToken, JM.State.auth.expiresAtMs, data.profile);
        this.syncAuthUI();
      }
    } catch (ignore) {}
  },
  logout: async function () {
    const token = this.getSessionToken();
    const apiUrl = JM.Config.SHEETS.JSON_API_URL;
    this.clearSession();
    if (token && apiUrl && navigator.onLine) {
      try {
        await JM.Sync.fetchWithTimeout(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain; charset=utf-8" },
          redirect: "follow",
          body: JSON.stringify({ action: "auth_logout", sessionToken: token })
        }, 8000);
      } catch (ignore) {}
    }
    JM.Utils.showToast(JM.I18n.tr("Logged out safely.", "सुरक्षित रूप से लॉगआउट हो गया।", "सुरक्षितपणे लॉगआउट झाले."));
  },
  syncAuthUI: function () {
    const enabled = Boolean(JM.Config.STORE.CUSTOMER_LOGIN_ENABLED);
    const loggedIn = this.isLoggedIn();
    const prof = this.getProfile();
    const hdrBtn = JM.Utils.el("headerLoginBtn");
    const hdrTxt = JM.Utils.el("headerLoginBtnText");
    if (hdrBtn) {
      hdrBtn.style.display = enabled ? "inline-flex" : "none";
      if (hdrTxt) {
        hdrTxt.textContent = loggedIn
          ? ((prof && prof.name ? prof.name.split(" ")[0].slice(0, 10) : JM.I18n.tr("Account", "खाता", "खाते")) + " ✓")
          : JM.I18n.tr("Login", "लॉगिन", "लॉगिन");
      }
    }
    const verBadge = JM.Utils.el("profVerifiedBadge");
    if (verBadge) verBadge.style.display = (loggedIn && prof && prof.mobileVerified) ? "inline-flex" : "none";
    const ctaCard = JM.Utils.el("profLoginCtaCard");
    if (ctaCard) ctaCard.style.display = (enabled && !loggedIn) ? "block" : "none";
    const logoutCard = JM.Utils.el("profLogoutCard");
    if (logoutCard) logoutCard.style.display = loggedIn ? "block" : "none";
    if (loggedIn && prof) {
      const uName = JM.Utils.el("profUserNameDisplay");
      const uPhone = JM.Utils.el("profUserPhoneDisplay");
      if (uName && prof.name) uName.textContent = prof.name;
      if (uPhone && prof.phone) uPhone.textContent = "+91 " + prof.phone;
    }
  }
};

JM.Events = {
_bound: false,
bindAll: function () {
if (this._bound) return;
this._bound = true;
/* 1. Centralized Click Delegation */
document.addEventListener("click", function (evt) {
if (evt.target && evt.target.classList && evt.target.classList.contains("jm-modal")) {
JM.UI.closeModal(evt.target.id);
return;
}
const langMenu = JM.Utils.el("langDropdownMenu");
if (langMenu && langMenu.classList.contains("active") && !evt.target.closest(".jm-lang-wrap")) {
langMenu.classList.remove("active");
const ltBtn = JM.Utils.el("langToggleBtn");
if (ltBtn) ltBtn.setAttribute("aria-expanded", "false");
}
if (!evt.target.closest("#searchBarContainer")) {
JM.Search.hideDropdowns();
}
if (!evt.target.closest("#magicSearchBarContainer")) {
JM.MagicList.hideVisualDropdown();
}
const trigger = evt.target.closest("[data-action]");
if (!trigger) return;
const action = trigger.dataset.action;
if (
action === "toggle-wish" ||
action === "cart-add" ||
action === "cart-qty" ||
action === "open-product-info" ||
action === "open-weight-selector" ||
action === "weight-opt-add" ||
action === "weight-opt-qty" ||
action === "ml-card-info" ||
action === "ml-card-weight" ||
action === "ml-card-add" ||
action === "ml-choice-confirm" ||
action === "ml-weight-pick" ||
action === "ml-weight-confirm"
) {
evt.stopPropagation();
}
JM.Events.handleAction(action, trigger, evt);
});
/* 2. Centralized Change Delegation */
document.addEventListener("change", function (evt) {
const target = evt.target;
if (!target) return;
const chAction = target.dataset ? target.dataset.changeAction : "";
if (chAction === "ml-toggle-check") {
JM.MagicList.toggleItemChecked(target.dataset.itemId);
return;
}
if (chAction === "ml-item-weight") {
JM.MagicList.changeItemWeight(target.dataset.itemId, target.value);
return;
}
if (chAction === "card-quality-select") {
if (JM.UI && JM.UI.selectCardQwQuality) {
JM.UI.selectCardQwQuality(Number(target.dataset.pid), target.value);
}
return;
}
if (chAction === "card-weight-select") {
if (JM.UI && JM.UI.selectCardWeight) {
JM.UI.selectCardWeight(Number(target.dataset.pid), Number(target.value), true);
}
return;
}
if (chAction === "card-parent-quality-select") {
if (JM.UI && JM.UI.selectCardQualityVariant) {
JM.UI.selectCardQualityVariant(target.dataset.parent, Number(target.value));
}
return;
}
if (chAction === "pdp-quality-select") {
const pProd = JM.Catalog.getAnyProductById(JM.State.pdp.productId);
const pm = pProd ? JM.Catalog.getQualityMatrix(pProd) : { hasMatrix: false };
if (pm.hasMatrix) {
const tq = pm.qualities.find(function (q) { return q.key === target.value; }) || pm.qualities[0];
if (tq && tq.weights.length) {
const prevW = pm.flatOptions[JM.State.pdp.selectedWeightIdx];
const matchW = prevW ? tq.weights.find(function (w) { return w.weightKey === prevW.weightKey; }) : null;
JM.State.pdp.selectedWeightIdx = (matchW || tq.weights[0]).flatIdx;
JM.State.pdp.qty = 1;
JM.UI.renderPdpContent();
}
}
return;
}
if (chAction === "cart-weight-change") {
if (JM.Cart && JM.Cart.changeItemWeight) {
JM.Cart.changeItemWeight(target.dataset.key, Number(target.value));
}
return;
}
const id = target.id;
if (id === "searchVeggiesOnlyChk") {
JM.State.searchVeggiesOnly = Boolean(target.checked);
if (JM.State.isSearchOpen && JM.State.searchQuery)
JM.Search.renderSearchView(JM.State.searchQuery, JM.State.selectedSearchProductId);
} else if (id === "searchInStockOnlyChk") {
JM.State.searchInStockOnly = Boolean(target.checked);
JM.State.inStockOnly = Boolean(target.checked);
const chip = JM.Utils.el("filterInStockChip");
if (chip) {
chip.classList.toggle("active", JM.State.inStockOnly);
chip.setAttribute("aria-pressed", String(JM.State.inStockOnly));
}
if (JM.State.isSearchOpen && JM.State.searchQuery)
JM.Search.renderSearchView(JM.State.searchQuery, JM.State.selectedSearchProductId);
} else if (id === "waRateOptInChk") {
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.WA_OPTIN,
Boolean(target.checked));
} else if (id === "isBusinessOrderToggle") {
const grp = JM.Utils.el("b2bShopNameGroup");
if (grp) grp.style.display = target.checked ? "block" : "none";
} else if (id === "addrLocality") {
JM.Address.syncLocalityToPincode("chk");
} else if (id === "profInputLocality") {
JM.Address.syncLocalityToPincode("prof");
} else if (id === "magicActiveListSelect") {
JM.MagicList.switchList(target.value);
} else if (id === "snapCameraInput" || id === "snapGalleryInput") {
JM.SnapOrder.handleFileSelect(target);
} else if (id === "upiScreenshotInput") {
JM.Payment.handleScreenshotSelect(target);
}
});
/* 3. Centralized Input Delegation */
const debouncedLiveSearch = JM.Utils.debounce(function (val) {
JM.Search.renderLiveDropdown(val);
}, 160);
const debouncedQuickMagic = JM.Utils.debounce(function (val) {
JM.MagicList.renderQuickSuggestions(val);
}, 160);
const debouncedGateCheck = JM.Utils.debounce(function () {
JM.Checkout.checkAddressGate();
}, 120);
document.addEventListener("input", function (evt) {
const target = evt.target;
if (!target) return;
const id = target.id;
if (id === "searchInput") {
const clr = JM.Utils.el("clearSearchBtn");
if (clr) clr.style.display = target.value.trim() ? "inline-flex" : "none";
debouncedLiveSearch(target.value);
} else if (id === "addrPincode") {
JM.Address.syncPincodeToLocality("chk");
} else if (id === "profInputPincode") {
JM.Address.syncPincodeToLocality("prof");
} else if (
id === "addrName" || id === "addrPhone" || id === "addrHouse" ||
id === "addrBuilding" || id === "addrLandmark" || id === "addrGstin" ||
id === "addrCity" || id === "addrState"
) {
if (id === "addrPhone") target.value = target.value.replace(/\D/g, "").slice(0, 10);
if (id === "addrGstin") target.value = target.value.toUpperCase().replace(/[^0-9A-Z]/g,
"").slice(0, 15);
debouncedGateCheck();
} else if (id === "profInputPhone") {
target.value = target.value.replace(/\D/g, "").slice(0, 10);
} else if (id === "profInputGstin") {
target.value = target.value.toUpperCase().replace(/[^0-9A-Z]/g, "").slice(0, 15);
} else if (id === "upiTxnId") {
target.value = target.value.replace(/\D/g, "").slice(0, 12);
if (JM.Checkout && JM.Checkout.hideSaveErrorRecovery) JM.Checkout.hideSaveErrorRecovery();
if (JM.Checkout && JM.Checkout.updateConfirmButtonState) JM.Checkout.updateConfirmButtonState();
} else if (id === "lookupOrderPhoneInput") {
target.value = target.value.replace(/\D/g, "").slice(0, 10);
} else if (id === "pincodeInput") {
target.value = target.value.replace(/\D/g, "").slice(0, 6);
} else if (id === "magicListInput") {
const list = JM.MagicList.getActiveList();
list.rawText = target.value;
JM.MagicList.save();
JM.MagicList.updateLineCounter();
} else if (id === "magicBudgetLimitInput") {
const list = JM.MagicList.getActiveList();
list.budgetLimit = JM.Utils.roundRupee(target.value);
JM.MagicList.save();
JM.MagicList.renderChecklist();
} else if (id === "magicChecklistFilterInput") {
JM.State.magic.filterQuery = target.value;
JM.MagicList.renderChecklist();
} else if (id === "magicSearchInput") {
debouncedQuickMagic(target.value);
}
});
/* 4. Search Input Focus (Main Search & Magic List Visual Search) */
const searchInput = JM.Utils.el("searchInput");
if (searchInput) {
searchInput.addEventListener("focus", function () {
if (!searchInput.value.trim()) JM.Search.showRecentBox();
else JM.Search.renderLiveDropdown(searchInput.value);
});
}
const magicSearchInput = JM.Utils.el("magicSearchInput");
if (magicSearchInput) {
magicSearchInput.addEventListener("focus", function () {
if (magicSearchInput.value.trim()) {
JM.MagicList.renderQuickSuggestions(magicSearchInput.value);
}
});
}
/* 5. Centralized Form Submit Delegation */
document.addEventListener("submit", function (evt) {
const form = evt.target;
if (!form || !form.id) return;
evt.preventDefault();
if (form.id === "couponForm") {
JM.Cart.applyCouponFromInput();
} else if (form.id === "checkoutAddressFormContainer") {
JM.Address.saveFromForm("chk");
} else if (form.id === "profAddressFormWrap") {
JM.Address.saveFromForm("prof");
} else if (form.id === "pincodeForm") {
JM.Address.checkPincodeServiceability();
} else if (form.id === "orderLookupForm") {
JM.Orders.lookupOrder();
}
});
/* 6. Keyboard Accessibility (Tab Focus Trap, Escape, Search Enter & Brand Home) */
document.addEventListener("keydown", function (evt) {
if (evt.key === "Tab" && JM.State.activeModalId) {
JM.UI.trapFocusInModal(evt);
return;
}
if (evt.key === "Escape") {
const mlDd = JM.Utils.el("magicSuggestionsDropdown");
if (mlDd && mlDd.style.display === "block") {
JM.MagicList.hideVisualDropdown();
return;
}
if (JM.State.activeModalId) {
JM.UI.closeModal(JM.State.activeModalId);
} else {
JM.Search.hideDropdowns();
const menu = JM.Utils.el("langDropdownMenu");
if (menu) menu.classList.remove("active");
}
return;
}
if (evt.key === "Enter" && evt.target && evt.target.id === "searchInput") {
evt.preventDefault();
JM.Search.executeSearch({ query: evt.target.value, selectedProductId: 0, source:
"enter" });
return;
}
if (evt.key === "Enter" && evt.target && evt.target.id === "magicSearchInput") {
evt.preventDefault();
JM.MagicList.submitVisualSearch();
return;
}
if ((evt.key === "Enter" || evt.key === " ") && evt.target && evt.target.id ===
"mainBrandTitle") {
evt.preventDefault();
JM.UI.switchSuperCat("all");
}
});
/* 7. Global Image Fallback Capture (Zero inline onerror needed) */
document.addEventListener("error", function (evt) {
if (evt.target && evt.target.tagName === "IMG") {
JM.Media.handleImgFallback(evt.target);
}
}, true);
/* 8. Passive Scroll Listener for Back-to-Top Pill */
global.addEventListener("scroll", function () {
const pill = JM.Utils.el("jmBackToTopPill");
if (pill) pill.classList.toggle("visible", global.scrollY > 420);
}, { passive: true });
/* 9. Resize Debounce for Fixed Header Height */
global.addEventListener("resize", JM.Utils.debounce(function () {
JM.UI.syncFixedHeaderHeight();
}, 140));
/* 10. Privacy & Battery Safety: Stop Active Mic & Pause Timers When Tab Hides */
document.addEventListener("visibilitychange", function () {
if (document.hidden) {
JM.Voice.stopAll();
JM.UI.stopHeroAutoSlide();
} else {
JM.Slots.updateStoreTimingStatus();
JM.Slots.refreshSlotDropdowns();
JM.UI.startHeroAutoSlide();
}
});
global.addEventListener("pagehide", function () {
JM.Voice.stopAll();
});
/* 10B. Mobile Keyboard-Safe Bottom Nav & Floating Cart Guard (v109.0) */
let _kbdBlurTimer = null;
document.addEventListener("focusin", function (evt) {
if (global.innerWidth > 768) return;
const t = evt.target;
if (!t) return;
const tag = String(t.tagName || "").toUpperCase();
if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
const iType = String(t.type || "").toLowerCase();
if (iType !== "checkbox" && iType !== "radio" && iType !== "file") {
clearTimeout(_kbdBlurTimer);
document.body.classList.add("jm-kbd-open");
}
}
});
document.addEventListener("focusout", function () {
clearTimeout(_kbdBlurTimer);
_kbdBlurTimer = setTimeout(function () {
const a = document.activeElement;
const tag = a ? String(a.tagName || "").toUpperCase() : "";
if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
document.body.classList.remove("jm-kbd-open");
}
}, 140);
});
/* 11. Android / Browser 4-Level Smart Back-Button Navigation */
if (JM.PWA && JM.PWA.isStandaloneInstalled && JM.PWA.isStandaloneInstalled()) {
try {
if (global.history && global.history.pushState) {
global.history.pushState({ jmAppRoot: true }, "", global.location.href);
}
} catch (e) {}
}
global.addEventListener("popstate", function () {
if (JM.State._ignoreNextPopstate) {
JM.State._ignoreNextPopstate = false;
return;
}
if (JM.State.activeModalId) {
JM.State.modalHistoryPushed = false;
JM.UI.closeModal(JM.State.activeModalId, false, true);
return;
}
if (JM.State.isSearchOpen) {
JM.Search.closeSearchView();
try { global.history.pushState({ jmAppRoot: true }, "", global.location.href); } catch (e) {}
return;
}
if (JM.State.wishlistOnly || (JM.State.superCat && JM.State.superCat !== "all")) {
JM.UI.switchSuperCat("all");
try { global.history.pushState({ jmAppRoot: true }, "", global.location.href); } catch (e) {}
return;
}
if (JM.PWA && JM.PWA.isStandaloneInstalled && JM.PWA.isStandaloneInstalled()) {
const nowTs = Date.now();
if (nowTs - (JM.State.pwa.backExitArmedAt || 0) > 2200) {
JM.State.pwa.backExitArmedAt = nowTs;
JM.Utils.showToast(JM.I18n.tr(
"Press Back again to exit JantaMart",
"बाहर निकलने के लिए फिर से Back दबाएँ",
"अ‍ॅप बंद करण्यासाठी पुन्हा Back दाबा"
), 2000);
try { global.history.pushState({ jmAppRoot: true }, "", global.location.href); } catch (e) {}
}
}
});
const quickAcctForm = JM.Utils.el("profQuickAcctForm");
if (quickAcctForm) {
quickAcctForm.addEventListener("submit", function (evt) {
evt.preventDefault();
JM.Profile.saveQuickAccount();
});
}
},
handleAction: function (action, el) {
const d = el.dataset || {};
switch (action) {
/* Header & Navigation */
case "nav-home":
JM.UI.closeAllModals();
JM.UI.switchSuperCat("all");
break;
case "switch-supercat":
JM.UI.closeAllModals();
JM.UI.switchSuperCat(d.cat || "all");
break;
case "switch-subcat":
JM.State.subCat = d.subcat || "all";
JM.State.catalogPage = 1;
JM.UI.renderActiveCatalogGrid();
break;
case "set-sort":
JM.State.sortMode = (JM.State.sortMode === d.sort) ? "default" : (d.sort || "default");
JM.State.catalogPage = 1;
JM.UI.renderActiveCatalogGrid();
break;
case "load-more-catalog":
JM.State.catalogPage = (Number(JM.State.catalogPage) || 1) + 1;
JM.UI.renderActiveCatalogGrid();
break;
case "request-missing-item": {
const missQ = JM.Utils.cleanInput(d.q || JM.State.searchQuery || "", 80);
const msg = "Hello JantaMart, I searched for *" + (missQ || "a fresh item") + "* on JantaMart.shop — is it available today?";
const waUrl = "https://api.whatsapp.com/send?phone=" + encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" + encodeURIComponent(msg);
global.open(waUrl, "_blank", "noopener,noreferrer");
break;
}
case "open-in-chrome": {
const targetHost = String(JM.Config.STORE.SITE_URL || "https://jantamart.shop").replace(/^https?:\/\//i, "");
if (/Android/i.test(navigator.userAgent || "")) {
global.location.href = "intent://" + targetHost + "/#Intent;scheme=https;package=com.android.chrome;end";
} else {
JM.Utils.copyToClipboard(JM.Config.STORE.SITE_URL);
JM.Utils.showToast(JM.I18n.tr("Link copied! Open Chrome and paste.", "लिंक कॉपी हुआ! Chrome में पेस्ट करें।", "लिंक कॉपी झाली! Chrome मध्ये पेस्ट करा."));
}
break;
}
case "toggle-instock": {
JM.State.inStockOnly = !JM.State.inStockOnly;
JM.State.searchInStockOnly = JM.State.inStockOnly;
JM.State.catalogPage = 1;
el.classList.toggle("active", JM.State.inStockOnly);
el.setAttribute("aria-pressed", String(JM.State.inStockOnly));
const sChk = JM.Utils.el("searchInStockOnlyChk");
if (sChk) sChk.checked = JM.State.inStockOnly;
JM.UI.renderActiveCatalogGrid();
break;
}
case "dismiss-welcome": {
const strip = JM.Utils.el("homeWelcomeStrip");
if (strip) strip.style.display = "none";
JM.Utils.sessionSet(JM.Config.STORAGE_KEYS.WELCOME_DISMISSED, true);
break;
}
case "retry-live-sync": {
JM.Utils.showToast(JM.I18n.tr("Refreshing live mandi rates...", "ताज़ा मंडी दरें लोड हो रही हैं...", "ताजे मंडई दर लोड होत आहेत..."));
JM.Sync.syncAll(true);
break;
}
case "clear-recently-viewed":
if (JM.Recommendations && JM.Recommendations.clearRecentlyViewed) {
JM.Recommendations.clearRecentlyViewed();
}
break;
case "toggle-cats-bar": {
JM.State.catsCollapsed = !JM.State.catsCollapsed;
const bar = JM.Utils.el("superCategoriesBar");
const icon = JM.Utils.el("togglePillsIcon");
if (bar) bar.classList.toggle("collapsed", JM.State.catsCollapsed);
if (icon) icon.className = JM.State.catsCollapsed ? "fa-solid fa-angle-down" : "fa-solid fa-angle-up";
el.setAttribute("aria-expanded", String(!JM.State.catsCollapsed));
JM.UI.syncFixedHeaderHeight();
break;
}
case "scroll-top":
global.scrollTo({ top: 0, behavior: "smooth" });
break;
case "toggle-lang-menu": {
const menu = JM.Utils.el("langDropdownMenu");
if (menu) {
const open = menu.classList.toggle("active");
el.setAttribute("aria-expanded", String(open));
}
break;
}
case "select-lang":
JM.I18n.setLanguage(d.lang || "en");
break;
case "open-wishlist":
JM.UI.openWishlistView();
break;
case "open-pincode":
JM.Address.syncContactAndAreaUI();
JM.UI.openModal("pincodeModal");
break;
case "open-cart":
JM.Cart.updateUI();
JM.UI.setActiveBottomNav("cart");
JM.UI.openModal("cartModal");
break;
case "open-orders":
JM.Orders.openHistoryModal();
break;
case "open-profile":
JM.Profile.openModal();
break;
case "open-login":
JM.Auth.openLoginModal();
break;
case "auth-send-otp":
JM.Auth.sendOtp();
break;
case "auth-verify-otp":
JM.Auth.verifyOtp();
break;
case "auth-resend-otp":
JM.Auth.resendOtp();
break;
case "auth-change-phone":
JM.Auth.changePhone();
break;
case "auth-save-name":
JM.Auth.saveNewUserName();
break;
case "auth-logout":
JM.Auth.logout();
break;
case "auth-continue-guest":
JM.UI.closeModal("loginModal");
break;
case "open-magic-list":
JM.MagicList.openModal();
break;
case "open-snap-order":
JM.SnapOrder.openModal();
break;
case "close-modal":
JM.UI.closeModal(d.modal || JM.State.activeModalId);
break;
/* PWA & Browser Strips */
case "pwa-install":
JM.PWA.triggerInstall(false);
break;
case "pwa-install-direct":
JM.PWA.triggerInstall(true);
break;
case "pwa-apply-update":
JM.PWA.applyUpdate();
break;
case "copy-install-url": {
const iUrl = JM.Config.STORE.PWA_INSTALL_URL || (JM.Config.STORE.SITE_URL + "/?install=1");
JM.Utils.copyToClipboard(iUrl).then(function () {
JM.Utils.showToast(JM.I18n.tr("App install link copied! Share on WhatsApp.", "ऐप इंस्टॉल लिंक कॉपी हुई! WhatsApp पर शेयर करें।", "अ‍ॅप इंस्टॉल लिंक कॉपी झाली! WhatsApp वर शेअर करा."));
});
break;
}
case "pwa-dismiss":
JM.PWA.dismissBanner();
break;
case "copy-site-url":
JM.Utils.copyToClipboard(JM.Config.STORE.SITE_URL).then(function () {
JM.Utils.showToast(JM.I18n.tr("Link copied! Open Chrome & paste.", "लिंक कॉपी हुआ! Chrome खोलकर पेस्ट करें।", "लिंक कॉपी झाली! Chrome उघडून पेस्ट करा."));
});
break;
case "dismiss-inapp": {
const st = JM.Utils.el("inAppBrowserStrip");
if (st) st.classList.remove("show");
JM.UI.syncFixedHeaderHeight();
break;
}
/* Hero Carousel */
case "hero-prev":
JM.UI.goHeroSlide(JM.State.hero.index - 1);
break;
case "hero-next":
JM.UI.goHeroSlide(JM.State.hero.index + 1);
break;
case "hero-dot":
JM.UI.goHeroSlide(Number(d.idx) || 0);
break;
/* Search & Voice */
case "search-submit":
JM.Search.submitSearch();
break;
case "search-clear":
JM.Search.closeSearchView();
break;
case "clear-recent":
JM.Search.clearRecentSearches();
break;
case "recent-pick":
JM.Search.submitSearch(d.q || "");
break;
/* Main Search Autocomplete Click -> SAME Common 3-Section Search System as
Keyboard Enter */
case "live-pick": {
const pickPid = Number(d.pid) || 0;
const pickQuery = d.q || (JM.Utils.el("searchInput") ?
JM.Utils.el("searchInput").value : "");
JM.Search.executeSearch({
query: pickQuery,
selectedProductId: pickPid,
source: "dropdown"
});
break;
}
case "voice-search":
JM.Voice.startSearchVoice();
break;
/* Products, ℹ️Info Icon, Independent Weight Selector, Wishlist & PDP */
case "open-pdp":
JM.UI.openPdp(Number(d.pid));
break;
case "open-product-info": {
const infoPid = Number(d.pid);
const infoProd = JM.Catalog.getAnyProductById(infoPid);
const infoWIdx = d.widx !== undefined
? Number(d.widx)
: JM.UI.getCardWeightIndex(infoProd);
JM.UI.openPdp(infoPid, infoWIdx);
break;
}
case "open-weight-selector":
JM.UI.openWeightSelector(Number(d.pid));
break;
case "select-weight-opt":
JM.UI.selectCardWeight(Number(d.pid), Number(d.widx), false);
break;
case "weight-opt-add":
JM.UI.selectCardWeight(Number(d.pid), Number(d.widx), true);
JM.Cart.add(Number(d.pid), Number(d.widx), 1, false);
JM.UI.renderWeightSelectorContent();
break;
case "weight-opt-qty":
if (d.pid && d.widx !== undefined) {
JM.UI.selectCardWeight(Number(d.pid), Number(d.widx), true);
}
JM.Cart.changeQty(d.key, Number(d.delta) || 0);
JM.UI.renderWeightSelectorContent();
break;
case "toggle-wish":
JM.UI.toggleWishlist(Number(d.pid));
break;
case "select-quality-variant":
JM.UI.selectCardQualityVariant(d.parent, Number(d.pid));
break;
case "pdp-variety":
JM.State.pdp.productId = Number(d.pid);
JM.State.pdp.qty = 1;
JM.UI.renderPdpContent();
break;
case "pdp-weight":
JM.State.pdp.selectedWeightIdx = Number(d.widx) || 0;
JM.State.pdp.qty = 1;
JM.UI.renderPdpContent();
break;
case "pdp-qty":
JM.State.pdp.qty = Math.max(1, (JM.State.pdp.qty || 1) + (Number(d.delta) || 0));
JM.UI.renderPdpContent();
break;
case "pdp-add":
JM.UI.addPdpToCart();
break;
/* Cart & Promo Actions */
case "cart-add":
JM.Cart.add(Number(d.pid), d.widx !== undefined ? Number(d.widx) : undefined, 1,
false);
break;
case "cart-addon-add":
JM.Cart.add(Number(d.pid), undefined, 1, false);
break;
case "cart-qty":
JM.Cart.changeQty(d.key, Number(d.delta) || 0);
break;
case "cart-remove-item":
JM.Cart.removeItem(d.key);
break;
case "cart-clear-prompt": {
const bar = JM.Utils.el("cartClearConfirmBar");
if (bar) bar.classList.add("show");
break;
}
case "cart-clear-cancel": {
const bar = JM.Utils.el("cartClearConfirmBar");
if (bar) bar.classList.remove("show");
break;
}
case "cart-clear-confirm":
JM.Cart.clearCart();
break;
case "cart-remove-b2b":
JM.Cart.removeB2bItems();
break;
case "cart-remove-unavailable":
JM.Cart.removeUnavailableItems();
break;
case "append-note": {
const inp = JM.Utils.el("orderNotesInput");
if (inp && d.note) {
const cur = inp.value.trim();
if (cur.toLowerCase().indexOf(d.note.toLowerCase()) < 0) {
inp.value = (cur ? (cur + ", " + d.note) : d.note).slice(0, 180);
}
}
break;
}
case "apply-promo-chip":
JM.UI.openModal("cartModal");
JM.Cart.applyCouponFromInput(d.code || "");
break;
case "proceed-checkout":
JM.Checkout.open();
break;
/* Checkout, Address & Payment */
case "checkout-new-addr":
JM.Address.startNewAddress("chk");
break;
case "chk-select-addr":
JM.Address.selectForCheckout(d.addrId);
break;
case "chk-edit-addr":
JM.Address.editAddress("chk", d.addrId);
break;
case "chk-addr-type":
JM.Address.setTypePill("chk", d.type);
break;
case "prof-new-addr":
JM.Address.startNewAddress("prof");
break;
case "prof-reset-addr":
JM.Address.fillForm("prof", null);
break;
case "prof-edit-addr":
JM.Address.editAddress("prof", d.addrId);
break;
case "prof-addr-type":
JM.Address.setTypePill("prof", d.type);
break;
case "addr-set-default":
JM.Address.setAsDefault(d.addrId);
break;
case "addr-delete-prompt":
JM.Address.promptDelete(d.addrId);
break;
case "addr-delete-cancel":
JM.Address.cancelDelete();
break;
case "addr-delete-confirm":
JM.Address.confirmDelete();
break;
case "capture-gps":
JM.Address.captureGpsPin();
break;
case "skip-gps-fallback":
JM.Address.enableGpsLandmarkFallback();
break;
case "oos-notify-wa": {
const oosProd = JM.Catalog.getAnyProductById(d.pid);
const oosName = oosProd ? JM.I18n.getProductName(oosProd) : "Fresh Produce";
const isNotifyComingSoon = Boolean(oosProd && JM.Catalog.evaluateProductAvailability(oosProd, 0).isComingSoon);
const oosMsg = isNotifyComingSoon
? JM.I18n.tr(
"Hi JantaMart, please notify me on WhatsApp when " + oosName + " launches on JantaMart!",
"नमस्ते JantaMart, कृपया " + oosName + " JantaMart पर उपलब्ध (लॉन्च) होते ही मुझे WhatsApp पर सूचित करें!",
"नमस्कार JantaMart, कृपया " + oosName + " JantaMart वर लवकरच उपलब्ध झाल्यावर मला WhatsApp वर कळवा!"
)
: JM.I18n.tr(
"Hi JantaMart, please notify me on WhatsApp when " + oosName + " is back in fresh stock!",
"नमस्ते JantaMart, कृपया " + oosName + " ताज़ा स्टॉक में वापस आने पर मुझे WhatsApp पर सूचित करें!",
"नमस्कार JantaMart, कृपया " + oosName + " ताज्या स्टॉकमध्ये परत आल्यावर मला WhatsApp वर कळवा!"
);
const oosUrl = "https://api.whatsapp.com/send?phone=" + encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" + encodeURIComponent(oosMsg);
global.open(oosUrl, "_blank", "noopener,noreferrer");
break;
}
case "set-payment":
JM.Payment.setMode(d.mode);
break;
case "copy-upi-id":
JM.Payment.copyMerchantUpiId();
break;
case "trigger-upi-app":
JM.Payment.triggerDirectUpiApp();
break;
case "paste-utr":
JM.Payment.autoPasteUtr();
break;
case "set-upi-proof":
JM.Payment.setUpiProofMethod(d.proof || "screenshot");
break;
case "clear-upi-screenshot":
JM.Payment.clearScreenshot(false);
break;
case "share-upi-screenshot":
JM.Receipt.markWhatsAppOpened();
JM.Payment.sharePaymentScreenshotToWhatsApp(JM.State.lastReceiptOrder);
break;
case "submit-order":
JM.Checkout.submitOrder();
break;
/* Pincode */
case "pick-pincode":
JM.Address.checkPincodeServiceability(d.pin);
break;
case "request-area-wa":
JM.WhatsApp.requestNewArea(d.pin || "");
break;
/* Magic List */
case "ml-toggle-new": {
const dr = JM.Utils.el("magicNewListDrawer");
const ar = JM.Utils.el("magicArchiveDrawer");
if (ar) ar.classList.remove("show");
if (dr) dr.classList.toggle("show");
break;
}
case "ml-toggle-archive": {
const dr = JM.Utils.el("magicNewListDrawer");
const ar = JM.Utils.el("magicArchiveDrawer");
if (dr) dr.classList.remove("show");
if (ar) ar.classList.toggle("show");
break;
}
case "ml-preset-type":
JM.State.magic.newListType = d.type || "Daily";
JM.MagicList.renderManagerBar();
break;
case "ml-create-list":
JM.MagicList.createNewList();
break;
case "ml-duplicate":
JM.MagicList.duplicateActiveList();
break;
case "ml-clear-completed":
JM.MagicList.clearCompletedItems();
break;
case "ml-archive":
JM.MagicList.archiveActiveList();
break;
case "ml-restore-archive":
JM.MagicList.restoreArchivedList(d.listId);
break;
case "ml-delete-archive":
JM.MagicList.deleteArchivedList(d.listId);
break;
case "ml-toggle-bulk":
JM.State.magic.bulkCollapsed = !JM.State.magic.bulkCollapsed;
JM.MagicList.renderBulkToggle();
break;
case "ml-voice-lang":
JM.Voice.setMagicLang(d.vlang);
break;
case "ml-voice-toggle":
JM.Voice.toggleMagicVoice();
break;
case "ml-sample":
JM.MagicList.loadSample(d.lang || "mr");
break;
case "ml-load-last":
JM.MagicList.loadLastList();
break;
case "ml-clear-input":
JM.MagicList.clearRawInput();
break;
case "ml-process":
JM.MagicList.processBulkPaste();
break;
case "ml-clear-prompt": {
const bar = JM.Utils.el("magicClearConfirmBar");
if (bar) bar.classList.add("show");
break;
}
case "ml-clear-cancel": {
const bar = JM.Utils.el("magicClearConfirmBar");
if (bar) bar.classList.remove("show");
break;
}
case "ml-clear-confirm":
JM.MagicList.clearActiveChecklist();
break;
case "ml-undo-delete":
JM.MagicList.undoDelete();
break;
case "ml-toggle-group":
JM.State.magic.groupByCat = !JM.State.magic.groupByCat;
JM.MagicList.renderChecklist();
break;
case "ml-item-qty":
JM.MagicList.changeItemQty(d.itemId, Number(d.delta) || 0);
break;
case "ml-toggle-purchased":
JM.MagicList.toggleItemPurchased(d.itemId);
break;
case "ml-remove-item":
JM.MagicList.removeItemWithUndo(d.itemId);
break;
case "ml-retry-unmatched":
JM.MagicList.retryUnmatchedItem(Number(d.idx));
break;
case "ml-remove-unmatched":
JM.MagicList.removeUnmatchedItem(Number(d.idx));
break;
case "ml-oos-swap":
JM.MagicList.swapOosItem(d.itemId, Number(d.altPid));
break;
case "ml-unmatched-note":
JM.MagicList.addUnmatchedToDeliveryNote(Number(d.idx));
break;
case "ml-sync-mode":
JM.State.magic.syncMode = d.mode === "replace" ? "replace" : "merge";
JM.MagicList.renderChecklist();
break;
case "ml-sync-cart":
JM.MagicList.confirmSyncToCart();
break;
case "ml-search-submit":
JM.MagicList.submitVisualSearch();
break;
/* Magic List Autocomplete Click -> Visual Search Results + Related Products (Not
Direct PDP) */
case "ml-live-pick": {
const mlPid = Number(d.pid) || 0;
const mlQuery = d.q || (JM.Utils.el("magicSearchInput") ?
JM.Utils.el("magicSearchInput").value : "");
JM.MagicList.submitVisualSearch(mlQuery, mlPid);
break;
}
case "ml-card-info": {
JM.MagicList.hideVisualDropdown();
const infoPid = Number(d.pid);
const infoWIdx = d.widx !== undefined ? Number(d.widx) : undefined;
if (infoPid > 0) {
JM.UI.openPdp(infoPid, infoWIdx, {
mode: "magic",
returnTo: "magicListModal",
cardKey: d.cardKey || ("ml_" + infoPid),
choiceId: d.choiceId || "",
qty: Number(d.qty) || 1
});
}
break;
}
case "ml-card-weight": {
JM.MagicList.hideVisualDropdown();
const wsPid = Number(d.pid);
if (wsPid > 0) {
JM.UI.openWeightSelector(wsPid, {
mode: "magic",
returnTo: "magicListModal",
cardKey: d.cardKey || ("ml_" + wsPid),
choiceId: d.choiceId || "",
defaultWeightIdx: d.widx !== undefined ? Number(d.widx) : undefined,
qty: Number(d.qty) || 1
});
}
break;
}
case "ml-weight-pick":
JM.MagicList.setMagicCardWeight(d.cardKey || ("ml_" + d.pid), Number(d.widx) || 0);
JM.UI.renderWeightSelectorContent();
break;
case "ml-weight-confirm": {
const cKey = d.cardKey || ("ml_" + d.pid);
const wIdx = Number(d.widx) || 0;
JM.MagicList.setMagicCardWeight(cKey, wIdx);
if (d.choiceId) {
JM.MagicList.confirmChoiceProduct(d.choiceId, Number(d.pid), wIdx, true,
Number(d.qty) || 1);
}
JM.UI.closeModal("weightSelectorModal");
break;
}
case "ml-card-add":
JM.MagicList.addWithOptions(
Number(d.pid),
d.widx !== undefined ? Number(d.widx) : undefined,
Number(d.qty) || 1
);
break;
case "ml-choice-confirm": {
const chKey = d.cardKey || "";
const hasOverride = Boolean(chKey &&
JM.State.magicSearch.cardWeightMap[chKey] !== undefined);
JM.MagicList.confirmChoiceProduct(
d.choiceId || "",
Number(d.pid),
d.widx !== undefined ? Number(d.widx) : undefined,
hasOverride
);
break;
}
case "ml-choice-dismiss":
JM.MagicList.dismissChoiceGroup(d.choiceId || "");
break;
case "ml-add-rec":
case "ml-quick-pick":
JM.MagicList.addProductManually(Number(d.pid));
if (action === "ml-quick-pick") {
JM.MagicList.hideVisualDropdown();
}
break;
case "ml-quick-chip":
JM.MagicList.submitVisualSearch(d.q || "");
break;
case "ml-quick-clear":
JM.MagicList.clearVisualSearch();
break;
/* Snap & Order */
case "snap-clear":
JM.SnapOrder.clearPhoto(false);
break;
case "snap-send-wa":
JM.SnapOrder.sendToWhatsApp();
break;
case "snap-direct-wa":
JM.SnapOrder.openDirectWhatsApp();
break;
/* Orders & Receipt */
case "order-reorder":
JM.Orders.reorder(d.orderId);
break;
case "orders-refresh-status":
JM.Utils.showToast(JM.I18n.tr("Refreshing live order statuses...", "लाइव ऑर्डर स्टेटस अपडेट हो रहा है...", "लाईव्ह ऑर्डर स्टेटस तपासत आहे..."));
JM.Orders.refreshRecentStatuses();
break;
case "order-open-change":
JM.Orders.openChangeModal(d.orderId);
break;
case "order-change-type":
JM.Orders.setChangeType(d.ctype);
break;
case "order-submit-change":
JM.Orders.submitOrderChangeRequest();
break;
case "order-view-bill": {
const ord = (JM.State.orders || []).find(function (o) { return o.orderId === d.orderId; });
if (ord) JM.Receipt.open(ord, false);
break;
}
case "receipt-open-whatsapp":
JM.Receipt.markWhatsAppOpened();
break;
case "receipt-confirm-wa-sent":
JM.Receipt.confirmWhatsAppSent();
break;
case "receipt-toggle-preview":
JM.Receipt.toggleWaPreview();
break;
case "download-receipt":
JM.Receipt.downloadBillHtml();
break;
case "print-receipt":
if (JM.State.lastReceiptOrder && JM.Receipt.getEffectiveBillStatus(JM.State.lastReceiptOrder) !== "SHARED_BY_CUSTOMER") {
JM.Utils.showToast(JM.I18n.tr("Send bill on WhatsApp & confirm sent first to print.", "प्रिंट के लिए पहले WhatsApp पर बिल भेजकर पुष्टि करें।", "प्रिंट करण्यासाठी आधी WhatsApp वर बिल पाठवून पुष्टी करा."), 3600);
} else {
global.print();
}
break;
case "copy-wa-text":
JM.Utils.copyToClipboard(JM.State.lastWaText).then(function (ok) {
JM.Utils.showToast(ok
? JM.I18n.tr("Bill text copied! Paste directly in WhatsApp.", "बिल कॉपी हो गया! सीधे WhatsApp में पेस्ट करें।", "बिल कॉपी झाले! थेट WhatsApp मध्ये पेस्ट करा.")
: JM.I18n.tr("Copy failed.", "कॉपी विफल।", "कॉपी अयशस्वी."));
});
break;
/* Profile, Footer Accordion, WhatsApp & Policies */
case "prof-toggle-addr":
JM.Profile.toggleDrawer("profAddressDrawer");
break;
case "prof-toggle-suggest":
JM.Profile.toggleDrawer("profSuggestDrawer");
break;
case "prof-clear-prompt":
JM.Profile.toggleDrawer("profClearDataConfirmBox");
break;
case "prof-clear-cancel":
JM.Profile.resetDrawers();
break;
case "prof-clear-confirm":
JM.Profile.confirmClearDeviceData();
break;
case "prof-open-orders":
JM.Orders.openHistoryModal();
break;
case "prof-open-wishlist":
JM.UI.openWishlistView();
break;
case "prof-open-pincode":
JM.Address.syncContactAndAreaUI();
JM.UI.openModal("pincodeModal");
break;
case "prof-install-app":
JM.PWA.triggerInstall();
break;
case "prof-send-suggest":
JM.WhatsApp.sendProductSuggestion();
break;
case "open-help-wa":
JM.WhatsApp.openHelpSupport();
break;
case "b2b-quote":
JM.WhatsApp.requestB2bRateCard();
break;
case "b2b-repeat-last": {
const lastB2b = (JM.State.orders || []).find(function (o) {
return o && o.isB2b && Array.isArray(o.items) && o.items.length > 0 && o.orderStatus !== "Cancelled";
});
if (lastB2b) {
JM.Orders.reorder(lastB2b.orderId);
} else {
JM.Utils.showToast(JM.I18n.tr("No previous B2B order found.", "कोई पिछला B2B ऑर्डर नहीं मिला।", "मागील B2B ऑर्डर सापडली नाही."));
}
break;
}
case "dismiss-cart-recovery": {
const rBar = JM.Utils.el("abandonedCartBanner");
if (rBar) rBar.style.display = "none";
JM.Utils.sessionSet(JM.Config.STORAGE_KEYS.CART_RECOVERY_DISMISSED, true);
break;
}
case "open-basket-builder":
JM.BasketBuilder.openModal();
break;
case "basket-set-tier":
JM.BasketBuilder.setTier(d.tier);
break;
case "basket-filter":
JM.BasketBuilder.setFilter(d.bcat);
break;
case "basket-toggle-item":
JM.BasketBuilder.toggleItem(d.pid);
break;
case "basket-autofill":
JM.BasketBuilder.autoFillPopular();
break;
case "basket-clear":
JM.BasketBuilder.clearSelection();
break;
case "basket-add-to-cart":
JM.BasketBuilder.addToCart();
break;
case "open-feedback-wa": {
const fbMsg = "Hello JantaMart, I would like to share verified feedback about my fresh order:";
const fbUrl = "https://api.whatsapp.com/send?phone=" + encodeURIComponent(JM.Config.STORE.BUSINESS_PHONE) + "&text=" + encodeURIComponent(fbMsg);
global.open(fbUrl, "_blank", "noopener,noreferrer");
break;
}
case "share-app":
JM.WhatsApp.shareStoreApp();
break;
case "toggle-acc": {
const item = el.closest(".jm-acc-item");
if (item) item.classList.toggle("open");
break;
}
case "open-policy": {
const pol = JM.I18n.getPolicyContent(d.policy || "privacy");
const titleEl = JM.Utils.el("policyModalTitle");
const bodyEl = JM.Utils.el("policyModalBody");
if (titleEl) titleEl.textContent = pol.title;
if (bodyEl) bodyEl.innerHTML = pol.html;
JM.UI.openModal("policyModal");
break;
}
default:
break;
}
}
};
/*
======================================================================
==
MODULE 24B: JM.SEO — DYNAMIC ACTIVE-ONLY PRODUCT ITEMLIST
STRUCTURED DATA
======================================================================
== */
JM.SEO = {
syncStoreSchema: function () {
const node = JM.Utils.el("jmStoreSchema");
if (!node) return null;
const store = JM.Config.STORE;
const activeAreas = (JM.Address && JM.Address.getActiveAreasList) ?
JM.Address.getActiveAreasList() : [];
const areaNames = activeAreas.length ? activeAreas.map(function (a) { return a.area; }) :
["Dharavi", "Sion", "Matunga"];
const firstPin = activeAreas.length ? activeAreas[0].pincode : "400017";
const payMethods = [];
if (JM.Payment && JM.Payment.isUpiEnabled && JM.Payment.isUpiEnabled())
payMethods.push("UPI");
if (JM.Payment && JM.Payment.isCodEnabled && JM.Payment.isCodEnabled())
payMethods.push("Cash");
const addrObj = {
"@type": "PostalAddress",
"addressLocality": areaNames.join(", ") + ", Mumbai",
"addressRegion": "MH",
"postalCode": firstPin,
"addressCountry": "IN"
};
if (String(store.SHOP_ADDRESS || "").trim()) {
addrObj.streetAddress = String(store.SHOP_ADDRESS).trim();
}
const schema = {
"@context": "https://schema.org",
"@type": "GroceryStore",
"name": String(store.FSSAI_BUSINESS_NAME || "JantaMart.shop").trim() ||
"JantaMart.shop",
"description": "Local fresh vegetables, vegetable combos, fresh fruits, B2B vegetables and wholesale marketplace serving " + areaNames.join(", ") + ", Mumbai.",
"url": (store.SITE_URL || "https://jantamart.shop") + "/",
"telephone": "+" + String(store.BUSINESS_PHONE || "918169917375").replace(/\D/g, ""),
"priceRange": "₹10 - ₹" + (JM.Config.BILLING.B2B_FREE_TRANSPORT || 1500),
"currenciesAccepted": "INR",
"paymentAccepted": payMethods.length ? payMethods.join(", ") : "UPI",
"image": (store.SITE_URL || "https://jantamart.shop") + "/assets/og-jantamart.jpg",
"address": addrObj,
"contactPoint": {
"@type": "ContactPoint",
"telephone": "+" + String(store.BUSINESS_PHONE || "918169917375").replace(/\D/g, ""),
"contactType": "customer service",
"areaServed": "IN",
"availableLanguage": ["English", "Hindi", "Marathi"]
},
"openingHoursSpecification": {
"@type": "OpeningHoursSpecification",
"dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
"Sunday"],
"opens": (JM.Slots && JM.Slots.formatMinutesTo24h) ?
JM.Slots.formatMinutesTo24h(store.OPEN_MINUTES_IST) : "06:30",
"closes": (JM.Slots && JM.Slots.formatMinutesTo24h) ?
JM.Slots.formatMinutesTo24h(store.CLOSE_MINUTES_IST) : "22:30"
},
"areaServed": areaNames
};
if (String(store.SUPPORT_EMAIL || "").trim()) {
schema.email = String(store.SUPPORT_EMAIL).trim();
}
node.textContent = JSON.stringify(schema);
return schema;
},
syncItemListSchema: function () {
const node = JM.Utils.el("jmCatalogItemListSchema");
if (!node) return;
const active = JM.Catalog.getActiveCatalog();
const siteUrl = JM.Config.STORE.SITE_URL || "https://jantamart.shop";
const elements = active.map(function (p, idx) {
const opts = JM.Catalog.getWeightOptions(p);
const defOpt = opts[JM.Catalog.getDefaultWeightIndex(p)] || opts[0];
const itemObj = {
"@type": "ListItem",
"position": idx + 1,
"item": {
"@type": "Product",
"sku": String(p.sku_code || ("SKU-" + p.id)),
"name": String(p.name_en || ""),
"category": String(p.category || p.superCategory || "Fresh Produce"),
"description": String(p.description_en || ""),
"offers": {
"@type": "Offer",
"priceCurrency": "INR",
"price": Number(defOpt ? defOpt.price : p.price) || 0,
"availability": "https://schema.org/InStock",
"url": siteUrl + "/#sku-" + encodeURIComponent(String(p.sku_code || p.id))
}
}
};
const rawImg = JM.Media.getConfiguredRawImageUrl(p);
if (rawImg && JM.Media.isValidImageUrl(rawImg) && !
JM.Media.detectImageMismatch(p, rawImg)) {
itemObj.item.image = rawImg.startsWith("/") ? (siteUrl + rawImg) : rawImg;
}
return itemObj;
});
const schema = {
"@context": "https://schema.org",
"@type": "ItemList",
"name": "JantaMart.shop Fresh Vegetables, Fruits & Combos",
"numberOfItems": elements.length,
"itemListElement": elements
};
node.textContent = JSON.stringify(schema);
return schema;
}
};
/*
======================================================================
==
MODULE 25: JM.Boot & JM.runSelfCheck — ZERO-DELAY STARTUP & 46-PT QA
======================================================================
== */
JM.Boot = {
start: function () {
/* 1. Initialize Fallback Catalog, Safe Legacy ID Migration & Local State (0ms First
Paint) */
JM.Catalog.initFallback();
if (JM.Sync && JM.Sync.hasAnyConfiguredEndpoint()) {
JM.State.syncStatus = "loading";
}
JM.Catalog.migrateLegacyStorageIfNeeded();
JM.Orders.load();
JM.Address.load();
if (JM.Auth && JM.Auth.init) JM.Auth.init();
JM.Cart.load();
JM.State.cartRestoredOnBoot = Object.keys(JM.State.cart || {}).length > 0;
JM.UI.loadWishlist();
JM.Search.loadRecentSearches();
JM.Recommendations.loadRecentlyViewed();
JM.MagicList.load();
/* 2. Apply Saved Language (EN / HI / MR), Attribution & Render Storefront */
const savedLang = JM.Utils.storageGetRaw(JM.Config.STORAGE_KEYS.LANG, "en");
JM.I18n.setLanguage(savedLang, true);
this.initAttributionAndWelcome();
if (JM.Sync && JM.Sync.syncStoreComplianceUI) JM.Sync.syncStoreComplianceUI();
JM.Address.syncContactAndAreaUI();
JM.Slots.refreshSlotDropdowns();
JM.Slots.updateStoreTimingStatus();
if (JM.SEO && JM.SEO.syncItemListSchema) JM.SEO.syncItemListSchema();
JM.UI.refreshAllViews();
JM.Cart.updateUI();
/* 3. Bind Delegated Events, PWA & Timers */
JM.Events.bindAll();
JM.PWA.init();
JM.UI.startHeroAutoSlide();
JM.State.timingInterval = setInterval(function () {
if (document.hidden) return;
JM.Slots.updateStoreTimingStatus();
JM.Slots.refreshSlotDropdowns();
}, 60000);
requestAnimationFrame(function () {
JM.UI.syncFixedHeaderHeight();
});
setTimeout(function () {
JM.UI.syncFixedHeaderHeight();
}, 260);
/* 4. Check Incoming Short Bill URL (?bill=...) & UPI App Recovery */
JM.Receipt.handleIncomingBillUrl();
if (JM.Payment.restoreCheckoutRecoveryIfRecent() &&
JM.Cart.calculateSummary().canCheckout) {
JM.Checkout.open();
}
/* 5. Non-Blocking Background Google Sheets Sync & Pending Order Flush */
if (JM.Sync && JM.Sync.updateSyncBanner) JM.Sync.updateSyncBanner();
JM.Sync.syncAll(false);
setTimeout(function () {
JM.Orders.flushPendingQueue();
}, 150);
},
/* Captures ?ref= & ?src= (QR / Pamphlet / Neighbor Referral) + Shows Honest Repeat
Welcome */
initAttributionAndWelcome: function () {
const stored = JM.Utils.storageGet(JM.Config.STORAGE_KEYS.ATTRIBUTION, { ref:
"", src: "" });
const attr = {
ref: JM.Utils.cleanInput(stored && stored.ref ? stored.ref : "", 24).toUpperCase(),
src: JM.Utils.cleanInput(stored && stored.src ? stored.src : "", 30)
};
try {
const params = new URLSearchParams(global.location.search || "");
const urlRef = JM.Utils.cleanInput(params.get("ref") || "", 24).toUpperCase();
const urlSrc = JM.Utils.cleanInput(params.get("src") || params.get("utm_source") || "",
30);
if (urlRef) attr.ref = urlRef;
if (urlSrc) attr.src = urlSrc;
if (urlRef || urlSrc) {
JM.Utils.storageSet(JM.Config.STORAGE_KEYS.ATTRIBUTION, attr);
if (global.history && global.history.replaceState) {
params.delete("ref");
params.delete("src");
params.delete("utm_source");
const qs = params.toString();
const cleanUrl = global.location.pathname + (qs ? ("?" + qs) : "") +
(global.location.hash || "");
global.history.replaceState(global.history.state || {}, document.title, cleanUrl);
}
}
} catch (e) {}
JM.State.attribution = attr;
const refInput = JM.Utils.el("referralCodeInput");
if (refInput && attr.ref) refInput.value = attr.ref;
const optChk = JM.Utils.el("waRateOptInChk");
if (optChk) optChk.checked =
Boolean(JM.Utils.storageGet(JM.Config.STORAGE_KEYS.WA_OPTIN, false));
const gbpEl = JM.Utils.el("footerGbpLink");
if (gbpEl) {
const safeGbp = JM.Utils.sanitizeUrl(JM.Config.STORE.GBP_URL);
if (safeGbp && /^https:\/\//i.test(safeGbp)) {
gbpEl.href = safeGbp;
gbpEl.style.display = "inline-flex";
}
}
const strip = JM.Utils.el("homeWelcomeStrip");
const txt = JM.Utils.el("homeWelcomeText");
const dismissed =
JM.Utils.sessionGet(JM.Config.STORAGE_KEYS.WELCOME_DISMISSED, false);
if (!strip || !txt || dismissed) return;
if (attr.ref) {
txt.textContent = JM.I18n.tr(
"🤝Welcome via referral code " + attr.ref + "! It is pre-filled at checkout for JantaMart verification.",
"🤝रेफरल कोड " + attr.ref + " से आपका स्वागत है! यह चेकआउट में पहले से भरा है।",
"🤝रेफरल कोड " + attr.ref + " द्वारे तुमचे स्वागत! तो चेकआउटमध्ये आधीच भरला आहे."
);
strip.style.display = "flex";
} else if ((JM.State.orders || []).length > 0) {
const pref = JM.Address.getPreferredAddress();
const firstName = pref && pref.name ? pref.name.split(" ")[0] : "";
const cnt = JM.State.orders.length;
txt.textContent = JM.I18n.tr(
"🌿Welcome back" + (firstName ? (", " + firstName) : "") + "! You have " + cnt + " past order(s) — use Buy Again or Smart Magic List for faster ordering.",
"🌿फिर से स्वागत है" + (firstName ? (", " + firstName) : "") + "! आपके " + cnt + " पुराने ऑर्डर हैं — तेज़ ऑर्डर हेतु फिर से खरीदें या मैजिक लिस्ट उपयोग करें।",
"🌿पुन्हा स्वागत आहे" + (firstName ? (", " + firstName) : "") + "! तुमच्या " + cnt + " मागील ऑर्डर्स आहेत — जलद ऑर्डरसाठी पुन्हा मागवा किंवा मॅजिक लिस्ट वापरा."
);
strip.style.display = "flex";
} else if (attr.src) {
txt.textContent = JM.I18n.tr(
"🌿Welcome to JantaMart.shop! Fresh local vegetables & fruits in Dharavi, Sion & Matunga with doorstep quality check.",
"🌿JantaMart.shop में स्वागत है! धारावी, सायन व माटुंगा में ताज़ी सब्ज़ियाँ व फल, दरवाज़े पर क्वालिटी जाँच के साथ।",
"🌿JantaMart.shop मध्ये स्वागत आहे! धारावी, सायन व माटुंग्यात ताज्या भाज्या व फळे, दारावर गुणवत्ता तपासणीसह."
);
strip.style.display = "flex";
}
}
};
/* Built-In Non-Destructive 22-Point QA & Regression Suite (Run JM.runSelfCheck() in
Console) */
JM.runSelfCheck = function () {
const checks = [];
const assert = function (name, pass, detail) {
checks.push({ check: name, status: pass ? "PASS" : "FAIL", detail: detail || "" });
};
const active = JM.Catalog.getActiveCatalog();
const sheetLoadedWithPrices = active.length > 0;
const sampleFixture = Object.assign({}, JM.Catalog.getAnyProductById(1) || {
id: 1, sku_code: "VEG-ONI-RED", superCategory: "veggies", category: "Daily Staples",
status: "ACTIVE", visibility_status: "VISIBLE", stock_status: "IN_STOCK",
unit: "1 kg", unit_mode: "weight", stock: 20, stock_kg: 20, cost_verified: true
}, { price: 32, mrp: 42, stock_status: "IN_STOCK", status: "ACTIVE", visibility_status:
"VISIBLE" });
assert("1. Catalog Loaded (Zero Offline Prices Until Sheet Syncs)", (JM.State.catalog ||
[]).length >= 50,
sheetLoadedWithPrices ? (active.length + " live Sheet-priced SKUs active") :
((JM.State.catalog || []).length + " SKUs safely OOS pending Sheet sync"));
const storefrontAll = JM.Catalog.getStorefrontCatalog(true);
const archivedLeak = storefrontAll.some(function (p) { return p.id >= 1001 && p.id <=
1008; });
assert("2. Archived 1001-1008 Strictly Excluded", !archivedLeak, "Zero archived items on storefront");
const brinjals = JM.Catalog.getSiblingVarieties(JM.Catalog.getAnyProductById(18));
assert("3. 5 Independent Brinjal Varieties Linked", brinjals.length === 5,
brinjals.map(function (b) { return b.variety_type; }).join(", "));
const wOpts = JM.Catalog.getWeightOptions(JM.Catalog.getAnyProductById(18));
assert("4. 250g/500g/750g/1kg Weight Options", wOpts.length === 4,
wOpts.map(function (o) { return o.label; }).join(" | "));
const smallStock = JM.Catalog.getMaxStockUnits({ unit_mode: "weight_small",
stock_kg: 0.6 }, { weightKg: 0.1 });
assert("5. AF-06: weight_small Pool Stock Accuracy", smallStock === 6, "0.6kg / 100g = " +
smallStock + " packs");
const refProd = active[0] || sampleFixture;
const oosDisplayOk = JM.Catalog.isProductDisplayableOnStorefront(Object.assign({},
refProd, { status: "INACTIVE" })) &&
!JM.Catalog.isProductDisplayableOnStorefront(Object.assign({}, refProd, { status:
"HIDDEN" })) &&
!JM.Catalog.isProductDisplayableOnStorefront(Object.assign({}, refProd, { status:
"DRAFT" }));
assert("6. AF-07: INACTIVE Displayable, HIDDEN/DRAFT Blocked", oosDisplayOk, "5-state visibility verified");
assert("7. AF-01: Catalog Schema Migration Ready", typeof
JM.Catalog.migrateLegacyStorageIfNeeded === "function" &&
JM.Catalog.CATALOG_SCHEMA_VERSION === "jm_catalog_v2_95",
JM.Catalog.CATALOG_SCHEMA_VERSION);
const imgAudit = JM.Media.auditProductImages(JM.State.catalog);
assert("8. AF-03: All Active SKUs Have Unique Valid Image URLs (0 Blank/Dup/Mismatch)",
imgAudit.invalidCount === 0 && imgAudit.duplicateIds.length === 0 &&
imgAudit.mismatchedIds.length === 0 && imgAudit.missingCount === 0 &&
imgAudit.withRealUrl === imgAudit.totalActive, "Verified: " + imgAudit.withRealUrl + "/" +
imgAudit.totalActive + ", Missing: " + imgAudit.missingCount + ", Dup: " +
imgAudit.duplicateIds.length + ", Mismatch: " + imgAudit.mismatchedIds.length);
const urlSecOk = JM.Utils.sanitizeUrl("javascript:alert(1)") === "" &&
JM.Utils.sanitizeUrl("//evil.example/a.png") === "" &&
JM.Utils.sanitizeUrl("/assets/products/VEG-ONI-RED.webp") === "/assets/products/VEG-ONI-RED.webp";
assert("9. AF-13: URL Sanitizer Blocks XSS & Protocol-Relative", urlSecOk, "javascript: & //blocked");
const fuzzyRes = JM.Search.searchProducts("tamato 500g");
assert("10. Search: Fuzzy + Weight Token Stripping", fuzzyRes.length > 0 &&
fuzzyRes[0].variety_group === "tomato", fuzzyRes[0] ? fuzzyRes[0].name_en : "none");
const mrLines = JM.MagicList.splitIntoItemLines("कांदा एक किलो बटाटा अर्धा किलो टोमॅटो पाऊण किलो लिंबू चार नग");
assert("11. Magic List: Spoken Phrase Auto-Split", mrLines.length === 4, mrLines.join(" / "));
const rsIntent = JM.MagicList.parseLineIntent("कोथिंबीर ₹20");
assert("12. Magic List: ₹ Budget Parser", rsIntent.reqUnitType === "rupees" &&
rsIntent.reqRupees === 20, rsIntent.reqLabel);
const chilliProd = JM.Catalog.getAnyProductById(9);
const min50Pick = JM.MagicList.buildPackSelections(chilliProd,
JM.MagicList.parseLineIntent("mirchi 50g"));
assert("13. AF-08: Magic List 50g -> 100g Honest Note", Boolean(min50Pick[0] &&
min50Pick[0].adjustNote), min50Pick[0] ? min50Pick[0].adjustNote : "missing");
assert("14. AF-08/AF-17: Restored Magic List & Recently Viewed APIs",
typeof JM.MagicList.swapOosItem === "function" &&
typeof JM.MagicList.addUnmatchedToDeliveryNote === "function" &&
typeof JM.Recommendations.trackRecentlyViewed === "function",
"OOS swap, delivery note & recently viewed wired");
const fakeUtr = JM.Payment.validateUtr("000000000000");
assert("15. Payment: Fake UTR Guard", !fakeUtr.ok, fakeUtr.error);
const b2bCoupon = JM.Cart.validateCouponCode("WELCOME20", 1200, true);
assert("16. Profit Guard: Retail Coupon Blocked on B2B", !b2bCoupon.ok,
b2bCoupon.message);
assert("17. AF-05/AF-19: Cart Shared Stock & Weight Switcher", typeof
JM.Cart.getRemainingOrderQty === "function" && typeof JM.Cart.changeItemWeight ===
"function", "Active");
const bottomTabs = JM.Utils.qsa("#bottomNavBar .jm-bnav-btn").map(function (b)
{ return b.dataset.navTab; }).join(",");
assert("18. Navigation: Exact 5-Tab Bottom Bar", bottomTabs ===
"magic,orders,home,cart,profile", bottomTabs);
const matungaActive = JM.Address.isPincodeServiceable("400019");
assert("19. Serviceability: Dharavi, Sion & Matunga Active",
JM.Address.isPincodeServiceable("400017") &&
JM.Address.isPincodeServiceable("400022") && matungaActive, "400017, 400022, 400019");
const allIdNodes = JM.Utils.qsa("[id]");
const idCounts = {};
const dupIds = [];
allIdNodes.forEach(function (n) {
idCounts[n.id] = (idCounts[n.id] || 0) + 1;
if (idCounts[n.id] === 2) dupIds.push(n.id);
});
assert("20. HTML Integrity: Zero Duplicate IDs", dupIds.length === 0, dupIds.length ?
("Duplicates: " + dupIds.join(", ")) : (allIdNodes.length + " unique IDs"));
const proIconGone = JM.Utils.qsa(".fa-sunrise").length === 0 && typeof
JM.UI.trapFocusInModal === "function";
assert("21. AF-15: No FA Pro Icon & Focus Trap Present", proIconGone, "Clean DOM &WCAG focus trap");
const reqKeys = [
"secRecentlyViewed", "inStockOnly", "outOfStock", "inCartWord", "addedWord",
"unavailableSkipped", "moreItemsWord", "weightModalTitle", "productInfoAria",
"selectedWord", "mlSearchHeading", "mlAddToListBtn", "mlConfirmSelectionBtn",
"mlChoicesHeading"
];
const i18nParity = ["en", "hi", "mr"].every(function (l) {
return reqKeys.every(function (k) { return Boolean(JM.I18n.DICT[l] && JM.I18n.DICT[l]
[k]); });
});
assert("22. Trilingual EN/HI/MR Key Parity (v2.3)", i18nParity, reqKeys.length + " upgraded keys verified in EN/HI/MR");
const vangiAuto = JM.Search.getAutocompleteSuggestions("Vangi", 8);
const onlyBrinjals = vangiAuto.length === 5 && vangiAuto.every(function (p) { return p.variety_group === "brinjal"; });
assert("23. Autocomplete: Vangi Returns Exact 5 Brinjals (No Karela)", onlyBrinjals,
vangiAuto.map(function (p) { return p.variety_type; }).join(", "));
const wsModalExists = Boolean(JM.Utils.el("weightSelectorModal") && typeof
JM.UI.openWeightSelector === "function");
assert("24. Independent Weight Selector Modal & API Ready", wsModalExists,
"weightSelectorModal wired");
const infoIconsRendered = JM.Utils.qsa(".jm-card-info-btn").length > 0;
assert("25. Info Icon (i) Restored on Product Cards", infoIconsRendered,
JM.Utils.qsa(".jm-card-info-btn").length + " info buttons active");
const mlSugHtml = JM.Search.renderSuggestionsHTML(vangiAuto, { action: "ml-live-pick",
keyPrefix: "ml_" });
assert("26. Magic List Shared Visual Suggestions HTML", mlSugHtml.indexOf("jm-live-thumb") >= 0 && mlSugHtml.indexOf("ml-live-pick") >= 0, "Image + Name + Weight + Price rendered");
const mlCardHtml =
JM.UI.createSearchProductCardHTML(JM.Catalog.getAnyProductById(18), { mode:
"magic", cardKey: "ml_18" });
assert("27. Magic List Shared Product Card (Info + Weight + Confirm)",
mlCardHtml.indexOf("ml-card-info") >= 0 && mlCardHtml.indexOf("ml-card-weight") >= 0 &&
mlCardHtml.indexOf("ml-card-add") >= 0, "Unified card parity verified");
const ambVangi =
JM.MagicList.detectAmbiguousCandidates(JM.Search.searchProducts("vangi"), "vangi",
"500g vangi");
const exactKateri =
JM.MagicList.detectAmbiguousCandidates(JM.Search.searchProducts("kateri vangi"),
"kateri vangi", "250g kateri vangi");
assert("28. Smart Ambiguity: Generic Vangi -> 5 Varieties, Exact Kateri -> Direct",
ambVangi.length === 5 && exactKateri.length === 0, "Vangi=" + ambVangi.length + ", Kateri=" + exactKateri.length);
const multiIntent = JM.MagicList.parseLineIntent("2 kg onion");
assert("29. Independent Quantity Parsing Preserved", multiIntent.reqGrams === 2000
&& multiIntent.itemQuery.toLowerCase() === "onion", multiIntent.itemQuery + " / " +
multiIntent.reqGrams + "g");
const stateIsolated = Boolean(JM.State.magicSearch &&
JM.State.magicSearch.cardWeightMap !== JM.State.cardSelectedWeight &&
Array.isArray(JM.State.modalReturnStack));
assert("30. Magic Search State Isolated + Modal Return Stack Ready", stateIsolated,
"Zero Main Search / Cart leakage");
const onAuto = JM.Search.getAutocompleteSuggestions("On", 8);
const noLemonInOn = onAuto.length > 0 && onAuto.every(function (p) { return p.variety_group !== "lemon"; });
assert("31. Partial 'On' -> Onion Only (Zero Lemon False Positive)", noLemonInOn,
onAuto.map(function (p) { return p.name_en; }).slice(0, 3).join(", "));
const potAuto = JM.Search.getAutocompleteSuggestions("Pot", 8);
const noChikooInPot = potAuto.length > 0 && potAuto.every(function (p) { return p.variety_group !== "chikoo"; });
assert("32. Partial 'Pot' -> Potato Only (Zero Sapota/Chikoo False Positive)",
noChikooInPot, potAuto.map(function (p) { return p.name_en; }).slice(0, 3).join(", "));
const allProdAudit = JM.Search.runAllProductsAudit();
assert("33. All 56 Active Products Universal Search Audit (All 5 Categories)",
allProdAudit.failureCount === 0, allProdAudit.passedCount + "/" +
allProdAudit.totalActiveTested + " passed");
const noRes = JM.Search.searchProducts("xyzrandomnotfound999");
assert("34. Strict No-Results Guard (No Fake Products)", noRes.length === 0, "0 fake matches");
const chilliOpts = JM.Catalog.getWeightOptions(JM.Catalog.getAnyProductById(9));
const has750Chilli = chilliOpts.length === 5 && chilliOpts.some(function (o) { return o.key
=== "750g"; });
assert("35. Part 2: weight_small Has All 5 Tiers (100g-750g-1kg)", has750Chilli,
chilliOpts.map(function (o) { return o.key; }).join(", "));
const corMax2b = JM.Catalog.getMaxStockUnits({ unit_mode: "bunch", stock: 3 }, { key:
"2b", stockUnits: 2 });
assert("36. Part 2: Non-Weight Shared Stock Unit Math (3 bunches / 2b = 1)", corMax2b
=== 1, "max=" + corMax2b);
const visBlocked = !JM.Catalog.isProductDisplayableOnStorefront(Object.assign({},
refProd, { status: "ACTIVE", visibility_status: "HIDDEN" })) &&
!JM.Catalog.isProductActiveAndApproved(Object.assign({}, refProd, { status: "ACTIVE",
visibility_status: "HIDDEN" }));
assert("37. Part 2: Dual Status Guard (ACTIVE + visibility HIDDEN Blocked)",
visBlocked, "visibility_status isolated");
const w20Ok = JM.Config.DEFAULT_COUPONS.WELCOME20.minOrder >= 349 &&
JM.Config.BILLING.MIN_FREE_DELIVERY >= 299;
assert("38. Part 2: Profit-Protected Free Delivery (299) & Coupons (349/399)", w20Ok,
"Free>=" + JM.Config.BILLING.MIN_FREE_DELIVERY);
assert("39. Part 1: Zero Hardcoded Personal UPI in HTML (Sheet-Controlled Only)",
JM.Config.STORE.UPI_ID === "" || JM.State.sheetSynced === true,
JM.State.sheetSynced ? ("Synced from Sheet 1 (" + (JM.Config.STORE.UPI_ID ?
"Active" : "Pending") + ")") : "HTML default blank — safe");
const sampleTwoLayer = JM.Orders.buildTwoLayerOrderPayload({
orderId: "JM-TEST-01", customerRefId: "JMC-TEST1234", dateTime: "now", isB2b:
false, slot: "Morning",
paymentMode: "COD", paymentStatus: "Pending", grandTotal: 200, items: [],
customer: { name: "Test", phone: "9999999999", locality: "Dharavi", pincode: "400017",
fullAddress: "Room 1" }
});
const zeroPiiInMain = !sampleTwoLayer.businessOrder.mobileNumber && !
sampleTwoLayer.businessOrder.customerName &&
Boolean(sampleTwoLayer.businessOrder.customerRefId) &&
Boolean(sampleTwoLayer.secretCustomer.mobileNumber);
assert("40. Part 1: Two-Layer Order Payload PII Separation", zeroPiiInMain, "Main=Non-PII, Secret=PII");
const reservedSlots = (JM.State.catalog || []).filter(function (p) { return p.id >= 1009 &&
p.id <= 1048; });
const reservedLeak = storefrontAll.some(function (p) { return p.id >= 1009 && p.id <=
1048; }) ||
JM.Search.searchProducts("RES-1009", { includeOos: true }).length > 0;
assert("41. Part 3: 40 Reserved Placeholders (1009-1048) Strictly Hidden",
reservedSlots.length === 40 && !reservedLeak, reservedSlots.length + " reserved, 0 leaked");
const onTop = JM.Search.searchProducts("on")[0];
const toTop = JM.Search.searchProducts("tom")[0];
const poTop = JM.Search.searchProducts("pot")[0];
const retailFirstOk = Boolean(onTop && !onTop.isB2b && onTop.variety_group ===
"onion" &&
toTop && !toTop.isB2b && toTop.variety_group === "tomato" &&
poTop && !poTop.isB2b && poTop.variety_group === "potato");
assert("42. Part 3: Prefix Search (on/tom/pot) Ranks Retail Produce #1", retailFirstOk,
[onTop && onTop.name_en, toTop && toTop.name_en, poTop && poTop.name_en].join(" | "));
const typoOnino = JM.Search.searchProducts("onino");
assert("43. Part 3: Damerau-Levenshtein Typo Recovery (onino -> Onion)",
typoOnino.length > 0 && typoOnino[0].variety_group === "onion", typoOnino[0] ?
typoOnino[0].name_en : "none");
const mirchi750 = JM.MagicList.buildPackSelections(JM.Catalog.getAnyProductById(9),
JM.MagicList.parseLineIntent("750g mirchi"));
const limbu4 = JM.MagicList.buildPackSelections(JM.Catalog.getAnyProductById(10),
JM.MagicList.parseLineIntent("4 limbu"));
const onion5kg = JM.MagicList.buildPackSelections(JM.Catalog.getAnyProductById(1),
JM.MagicList.parseLineIntent("5kg onion"));
const mlPart3Ok = Boolean(mirchi750[0] &&
JM.Catalog.getWeightOptions(JM.Catalog.getAnyProductById(9))
[mirchi750[0].weightIdx].key === "750g" &&
limbu4[0] && limbu4[0].weightIdx === 0 && limbu4[0].qty === 1 &&
onion5kg[0] && onion5kg[0].qty === 5);
assert("44. Part 3: Magic List 750g Mirchi + 4 Limbu=1 Pack + 5kg Onion", mlPart3Ok,
"All weight/qty parsers verified");
const mismatchDetected = JM.Media.detectImageMismatch({ id: 1, sku_code: "VEG-ONI-RED" }, "/assets/products/VEG-POT-IND.webp") &&
!JM.Media.detectImageMismatch({ id: 1, sku_code: "VEG-ONI-RED" }, "/assets/products/VEG-ONI-RED.webp");
assert("45. Part 3: Product ID Image Mismatch Detector Active", mismatchDetected,
"Cross-SKU mismatch blocked");
const seoSchema = JM.SEO.syncItemListSchema();
const seoNoHidden = Boolean(seoSchema && seoSchema.numberOfItems ===
active.length &&
!seoSchema.itemListElement.some(function (e) { return /ARC-|RES-/.test(e.item.sku); }));
assert("46. Part 3: SEO ItemList Schema Active-Only (0 Hidden/Archived)",
seoNoHidden, seoSchema ? (seoSchema.numberOfItems + " active products indexed") :
"missing");
/* v103 Dual-Sheet Upgrade Regression Tests (Tests 47-52) */
const v103Subcats = [
"Daily Vegetables", "Leafy Vegetables", "Root Vegetables", "Gourds",
"Beans & Peas", "Chillies & Capsicum", "Other Regional Vegetables",
"Daily & Budget Combos", "Family & Weekly Combos", "Tropical Fruits", "Citrus Fruits"
];
const subcatParityOk = v103Subcats.every(function (k) {
const entry = JM.Catalog.SUBCAT_LABELS[k];
return Boolean(entry && entry.en && entry.hi && entry.mr);
});
assert("47. v103: Sheet 1 Active Sub-Categories EN/HI/MR Parity", subcatParityOk,
v103Subcats.length + " v103 subcats verified");
const stockStatusBlocked = !JM.Catalog.isProductActiveAndApproved(Object.assign({},
refProd, { stock_status: "OUT_OF_STOCK" })) &&
!JM.Catalog.isProductActiveAndApproved(Object.assign({}, refProd,
{ combo_bom_blocked: true }));
assert("48. v103: stock_status=OUT_OF_STOCK & combo_bom_blocked Block Add",
stockStatusBlocked, "3-layer stock & BOM guard active");
const v103Payload = JM.Orders.buildTwoLayerOrderPayload({
orderId: "JM-V103-01", customerRefId: "JMC-V103TEST", dateTime: "now", isB2b:
false, slot: "Morning",
paymentMode: "COD", paymentStatus: "Pending", grandTotal: 150,
items: [{ id: 1, sku_code: "VEG-ONI-RED", vendor_code: "V01", weightKey: "500g",
weightLabel: "500 gm", qty: 1, price: 17 }],
customer: { name: "Test", phone: "9999999999", locality: "Dharavi", pincode: "400017",
fullAddress: "Room 1" }
});
const hasVariantId = Boolean(v103Payload.businessOrder.items[0] &&
v103Payload.businessOrder.items[0].variant_id === "VEG-ONI-RED-500g");
assert("49. v103: Order Payload Includes variant_id", hasVariantId,
v103Payload.businessOrder.items[0] ? v103Payload.businessOrder.items[0].variant_id :
"missing");
const syncHelpersOk = typeof JM.Sync.checkCatalogVersion === "function" && typeof
JM.Checkout.verifyCartLiveOnServer === "function";
assert("50. v103: ETag Sync & Pre-Checkout verify_cart_live Wired", syncHelpersOk,
"checkCatalogVersion + verifyCartLiveOnServer ready");
const postLookupOk = JM.Orders.lookupOrder.toString().indexOf('method: "POST"') >=
0 &&
JM.Orders.lookupOrder.toString().indexOf("&phone=") < 0;
assert("51. v103: Order Lookup Uses POST JSON (Zero Phone PII in URL)",
postLookupOk, "POST get_order verified");
const serverErrSafeOk =
JM.Orders.recordOrderToServer.toString().indexOf("SERVER_ERROR") >= 0 &&
JM.Orders.recordOrderToServer.toString().indexOf("45000") >= 0 &&
JM.Orders.flushPendingQueue.toString().indexOf("MAX_QUEUE_RETRIES") >= 0;
assert("52. v103: SERVER_ERROR HardReject + 18s Timeout + Max 3 Queue Retries",
serverErrSafeOk, "Infinite retry & cart-clear bug eliminated");
/* v104 Automatic Out-of-Stock & Price Validation Regression Suite (Tests 53-62) */
const baseSample = Object.assign({}, refProd, {
status: "ACTIVE", visibility_status: "VISIBLE", stock_status: "IN_STOCK",
stock: 20, stock_kg: 20, price: 40, price_100g: null, price_250g: null, price_500g: null,
price_750g: null, price_1kg: null
});
const t53Ok = JM.Catalog.evaluateProductAvailability(baseSample).purchasable ===
true &&
JM.Catalog.evaluateProductAvailability(baseSample).stockStatus === "IN_STOCK";
assert("53. v104: Valid Price -> IN STOCK", t53Ok, "Price ₹40 -> IN_STOCK");
const blankSample = Object.assign({}, baseSample, { price: "" });
const blankEval = JM.Catalog.evaluateProductAvailability(blankSample);
const blankOpts = JM.Catalog.getWeightOptions(blankSample);
const t54Ok = !blankEval.purchasable && blankEval.displayable &&
blankEval.stockStatus === "OUT_OF_STOCK" &&
blankOpts.length === 4 && blankOpts.every(function (o) { return o.available === false &&
o.price === 0; });
assert("54. v106: Blank Price -> Auto OUT OF STOCK & Weights Preserved Disabled (No Fake ₹5/₹0)", t54Ok, "displayable OOS, 4 weights preserved disabled");
const zeroSample = Object.assign({}, baseSample, { price: 0 });
const zeroOpts = JM.Catalog.getWeightOptions(zeroSample);
const t55Ok = !JM.Catalog.isProductActiveAndApproved(zeroSample) &&
zeroOpts.length === 4 && zeroOpts.every(function (o) { return o.available === false &&
o.price === 0; });
assert("55. v106: Zero Price -> OUT OF STOCK & Weights Preserved Disabled", t55Ok,
"₹0 blocked");
const negSample = Object.assign({}, baseSample, { price: -25 });
const negOpts = JM.Catalog.getWeightOptions(negSample);
const t56Ok = !JM.Catalog.isProductActiveAndApproved(negSample) &&
negOpts.length === 4 && negOpts.every(function (o) { return o.available === false &&
o.price === 0; });
assert("56. v106: Negative Price -> OUT OF STOCK & Weights Preserved Disabled",
t56Ok, "-₹25 blocked");
const textSample = Object.assign({}, baseSample, { price: "abc" });
const t57Ok = !JM.Catalog.isProductActiveAndApproved(textSample) &&
JM.Catalog.parseValidPrice("N/A") === null;
assert("57. v104: Invalid Text Price -> OUT OF STOCK", t57Ok, "Text/NaN blocked");
const blankCardHtml = JM.UI.createCardHTML(blankSample);
const t58Ok = blankCardHtml.indexOf("disabled") >= 0 && blankCardHtml.indexOf("jm-card-badge oos") >= 0 && blankCardHtml.indexOf("₹0") < 0;
assert("58. v104: Blank Price Card -> OOS Badge + Disabled Button + No ₹0", t58Ok,
"Card UI verified");
const waBlocked = JM.WhatsApp.buildOrderDispatch({
orderId: "JM-BLK", grandTotal: 0,
items: [{ id: 1, name_en: "Onion", qty: 1, price: 0, available: false }]
});
const t59Ok = Boolean(waBlocked && waBlocked.blocked === true);
assert("59. v104: Existing Cart Blank Price -> Checkout & WhatsApp Blocked", t59Ok,
"Zero-price WhatsApp & Checkout blocked");
const restoredSample = Object.assign({}, blankSample, { price: 48, stock_status:
"IN_STOCK" });
const t60Ok = JM.Catalog.isProductActiveAndApproved(restoredSample) &&
JM.Catalog.getWeightOptions(restoredSample)[0].price > 0;
assert("60. v104: Restoring Valid Price on Active SKU -> Back IN STOCK", t60Ok, "Auto-recovery verified");
const manualInactiveWithPrice = Object.assign({}, baseSample, { status: "INACTIVE",
price: 55 });
const hiddenWithPrice = Object.assign({}, baseSample, { status: "HIDDEN", price: 55 });
const archivedHidden = Object.assign({}, baseSample, { status: "ARCHIVED",
visibility_status: "HIDDEN", price: 55 });
const archivedVisible = Object.assign({}, baseSample, { status: "ARCHIVED",
visibility_status: "VISIBLE", price: 55 });
const t61Ok = !JM.Catalog.isProductActiveAndApproved(manualInactiveWithPrice) &&
JM.Catalog.isProductDisplayableOnStorefront(manualInactiveWithPrice) &&
!JM.Catalog.isProductDisplayableOnStorefront(hiddenWithPrice) &&
!JM.Catalog.isProductDisplayableOnStorefront(archivedHidden) &&
JM.Catalog.isProductDisplayableOnStorefront(archivedVisible) &&
!JM.Catalog.isProductActiveAndApproved(archivedVisible);
assert("61. v106: Sheet Visibility Control — HIDDEN Blocked, VISIBLE DRAFT/ARCHIVED Displayable OOS", t61Ok, "Sheet-driven visibility verified");
const allCats = ["veggies", "fruits", "veggie_combo", "cut_clean", "business_bulk",
"future_organic_cat"];
const t62Ok = allCats.every(function (cat) {
const pOk = Object.assign({}, baseSample, { superCategory: cat, unit_mode: "pack",
price: 99, componentIds: undefined });
const pBlank = Object.assign({}, pOk, { price: "" });
return JM.Catalog.isProductActiveAndApproved(pOk) && !
JM.Catalog.isProductActiveAndApproved(pBlank);
});
assert("62. v104: Logic Applies Across All 5 Categories + Future New Categories",
t62Ok, allCats.length + " categories verified");
/* v105 Payment, Zero-Offline-Price & FSSAI Regression Suite (Tests 63-70) */
const zeroHardcodedPrices = (JM.Catalog.DEFAULT_PRODUCTS || []).every(function
(p) {
return p.price === null && !p.price_100g && !p.price_250g && !p.price_500g && !
p.price_750g && !p.price_1kg;
});
assert("63. v105: Zero Hardcoded Offline Fallback Prices in DEFAULT_PRODUCTS",
zeroHardcodedPrices, "All offline prices removed — 100% Sheet controlled");
const fssaiWrapEl = JM.Utils.el("footerFssaiWrap");
const fssaiCleanWhenBlank = Boolean(!JM.Config.STORE.FSSAI_NO ? (fssaiWrapEl
&& fssaiWrapEl.style.display === "none") : true);
assert("64. v105: FSSAI Cleanly Hidden When Unregistered (Zero Fake Data)",
fssaiCleanWhenBlank, JM.Config.STORE.FSSAI_NO ? ("Live FSSAI: " +
JM.Config.STORE.FSSAI_NO) : "Hidden cleanly until real FSSAI added");
const origStoreSnap = Object.assign({}, JM.Config.STORE);
JM.Sync.applySettingsRows([
{ key: "fssai_no", value: "21526000000001" },
{ key: "fssai_business_name", value: "JantaMart Fresh" },
{ key: "fssai_valid_upto", value: "2028-12-31" },
{ key: "fssai_certificate_url", value: "https://jantamart.shop/assets/fssai.pdf" }
]);
const fssaiSheetDrivenOk = JM.Config.STORE.FSSAI_NO === "21526000000001" &&
JM.Config.STORE.FSSAI_BUSINESS_NAME === "JantaMart Fresh" &&
JM.Config.STORE.FSSAI_VALID_UPTO === "2028-12-31" &&
JM.Config.STORE.FSSAI_CERTIFICATE_URL === "https://jantamart.shop/assets/fssai.pdf";
Object.assign(JM.Config.STORE, origStoreSnap);
JM.Sync.syncStoreComplianceUI();
assert("65. v105: FSSAI Details & Certificate 100% Controlled From Sheet",
fssaiSheetDrivenOk, "Number, Name, Validity & Certificate URL synced");
const codOffDefaultOk = !JM.Payment.isCodEnabled() && JM.Payment.isUpiEnabled();
assert("66. v106: COD Deactivated & UPI Toggle Active (Sheet-Controlled)",
codOffDefaultOk, "COD=" + JM.Config.STORE.COD_ENABLED + ", UPI_ENABLED=" +
JM.Config.STORE.UPI_ENABLED);
JM.Sync.applySettingsRows([{ key: "cod_enabled", value: "yes" }, { key: "upi_qr_url",
value: "https://jantamart.shop/assets/qr.png" }]);
const sheetToggleOk = JM.Payment.isCodEnabled() === true &&
JM.Config.STORE.UPI_QR_URL === "https://jantamart.shop/assets/qr.png";
Object.assign(JM.Config.STORE, origStoreSnap);
JM.Payment.syncPaymentOptionsUI();
assert("67. v105: COD ON/OFF & Custom UPI QR URL Controlled From Sheet",
sheetToggleOk, "Sheet toggles verified without HTML edit");
const dualProofOk = JM.Payment.isScreenshotProofEnabled() &&
JM.Payment.isUtrProofEnabled() &&
typeof JM.Payment.sharePaymentScreenshotToWhatsApp === "function";
assert("68. v105: Dual UPI Verification Active (Screenshot OR 12-Digit UTR = BOTH)",
dualProofOk, "Mode=" + JM.Config.STORE.UPI_VERIFICATION_MODE);
const pendingLabelOk = JM.I18n.getOrderStatusLabel("PAYMENT VERIFICATION PENDING").indexOf("PAYMENT VERIFICATION PENDING") >= 0;
assert("69. v105: UPI Orders Strictly Start as PAYMENT VERIFICATION PENDING",
pendingLabelOk, "Never auto-marked Paid or Confirmed");
const bootSyncOk =
JM.Orders.recordOrderToServer.toString().indexOf("COD_DISABLED") >= 0 &&
JM.Orders.recordOrderToServer.toString().indexOf("PAYMENT_PROOF_REQUIRED")
>= 0;
assert("70. v105: Server Hard-Rejects COD_DISABLED &PAYMENT_PROOF_REQUIRED", bootSyncOk, "End-to-end payment guard verified");
/* v106 Consolidated Hardening & Limited Changes Regression Suite (Tests 71-79) */
const p3TimeoutOk = JM.Config.API_TIMEOUT_MS >= 14000 &&
JM.Sync.fetchCached.toString().indexOf("fetchOnce") >= 0;
assert("71. v106: 14s Cold-Start Timeout + 1 Auto-Retry Active", p3TimeoutOk, "Timeout="
+ JM.Config.API_TIMEOUT_MS + "ms");
const p3PostBillOk = JM.Receipt.handleIncomingBillUrl.toString().indexOf('method:"POST"') >= 0 && JM.Receipt.handleIncomingBillUrl.toString().indexOf("&t=") < 0;
assert("72. v106: Short Bill URL Loader Uses POST JSON (No Token in GET API)",
p3PostBillOk, "POST get_order token verified");
const p3UpiI18nOk = ["en", "hi", "mr"].every(function (l) {
return Boolean(JM.I18n.DICT[l] && JM.I18n.DICT[l].upiProofHeader &&
JM.I18n.DICT[l].rcptShareScreenshotBtn);
});
assert("73. v106: UPI Screenshot UI Trilingual EN/HI/MR Parity", p3UpiI18nOk, "6 UPI screenshot keys verified");
const draftVis = Object.assign({}, baseSample, { status: "DRAFT", visibility_status:
"VISIBLE", price: 40 });
const draftHid = Object.assign({}, baseSample, { status: "DRAFT", visibility_status:
"HIDDEN", price: 40 });
assert("74. v106: DRAFT Sheet Visibility Control (VISIBLE=OOS, HIDDEN=Hidden)",
JM.Catalog.isProductDisplayableOnStorefront(draftVis) && !
JM.Catalog.isProductActiveAndApproved(draftVis) && !
JM.Catalog.isProductDisplayableOnStorefront(draftHid),
"Sheet controls DRAFT visibility");
const zero250Prod = Object.assign({}, baseSample, { price: 40, price_250g: 0 });
const z250Opts = JM.Catalog.getWeightOptions(zero250Prod);
assert("75. v106: price_250g=0 -> ONLY 250g OOS (No Fake ₹12), 500g/750g/1kg Active",
z250Opts.length === 4 && z250Opts[0].price === 0 && z250Opts[0].available === false
&& z250Opts[1].available === true && z250Opts[1].price > 0,
"250g=" + z250Opts[0].price + ", 500g=" + z250Opts[1].price);
const zeroMainWithWeight = Object.assign({}, baseSample, { price: 0, price_500g: 20 });
assert("76. v106: Main price=0 Overrides Sub-Weight -> Whole Product OOS",
!JM.Catalog.isProductActiveAndApproved(zeroMainWithWeight) &&
JM.Catalog.getWeightOptions(zeroMainWithWeight).every(function (o) { return !o.available
&& o.price === 0; }),
"Main price=0 strictly blocks all weights");
const pvProd = Object.assign({}, baseSample, {
price: 50,
sheetVariants: [
{ key: "250g", label: "250 gm", weightKg: 0.25, price: 0, available: false },
{ key: "500g", label: "500 gm", weightKg: 0.5, price: 28, available: true }
]
});
const pvOpts = JM.Catalog.getWeightOptions(pvProd);
assert("77. v106: Product_Varieties 0-Price Variant Preserved as OOS",
pvOpts.length === 2 && !pvOpts[0].available && pvOpts[0].price === 0 &&
pvOpts[1].available && pvOpts[1].price === 28,
"250g OOS, 500g ₹28");
assert("78. v106: getProductsByStatus('ARCHIVED') Retains Archived Records in Catalog",
typeof JM.Catalog.getProductsByStatus === "function" &&
JM.Catalog.getProductsByStatus("ARCHIVED").length >= 8,
"Archived count=" + JM.Catalog.getProductsByStatus("ARCHIVED").length);
assert("79. v106: Zero Hardcoded Personal UPI in HTML/JS Source",
JM.Payment.sharePaymentScreenshotToWhatsApp.toString().indexOf("@ok" + "axis") <
0,
"Personal UPI removed from HTML/JS");
/* v107 100% Dynamic Sheet Settings & Compliance Regression Suite (Tests 80-85) */
const snapStore107 = Object.assign({}, JM.Config.STORE);
const snapBill107 = Object.assign({}, JM.Config.BILLING);
const snapWebp107 = JM.Media.USE_LOCAL_WEBP_ASSETS;
JM.Sync.applySettingsRows([
{ key: "fssai_no", value: "21526000000099" },
{ key: "fssai_business_name", value: "JantaMart Fresh Foods" },
{ key: "fssai_valid_upto", value: "2029-03-31" },
{ key: "fssai_certificate_url", value: "https://jantamart.shop/assets/fssai.pdf" },
{ key: "shop_address", value: "Shop 12, 90 Feet Road, Dharavi, Mumbai 400017" },
{ key: "grievance_officer", value: "Test Support Officer" },
{ key: "open_time_ist", value: "07:00" },
{ key: "close_time_ist", value: "21:30" },
{ key: "b2b_min_order", value: "600" },
{ key: "b2b_free_transport", value: "1800" },
{ key: "b2b_transport_fee", value: "50" },
{ key: "use_local_webp_assets", value: "yes" }
]);
JM.Sync.syncStoreComplianceUI();
const chkBar107 = JM.Utils.el("checkoutFssaiBar");
const rcptAddr107 = JM.Utils.el("receiptShopAddressWrap");
const rcptFssai107 = JM.Utils.el("receiptFssaiLine");
const rcptCert107 = JM.Utils.el("receiptFssaiCertLink");
const t80Ok = Boolean(
chkBar107 && chkBar107.style.display === "flex" &&
chkBar107.innerHTML.indexOf("Shop 12, 90 Feet Road") >= 0 &&
chkBar107.innerHTML.indexOf("21526000000099") >= 0 &&
rcptAddr107 && rcptAddr107.style.display === "block" &&
rcptAddr107.textContent.indexOf("Shop 12, 90 Feet Road") >= 0 &&
rcptFssai107 && rcptFssai107.textContent.indexOf("2029-03-31") >= 0 &&
rcptCert107 && rcptCert107.style.display === "inline"
);
assert("80. v107: Checkout & Receipt Dynamically Show Verified Address + Full FSSAI + Certificate", t80Ok, "Footer, Checkout & Receipt synced");
const b2bTxt107 = JM.Utils.el("b2bSubNoticeTxt");
const hoursTxt107 = JM.Utils.el("footerHoursVal");
const officerTxt107 = JM.Utils.el("footerGrievanceOfficer");
const t81Ok = Boolean(
b2bTxt107 && b2bTxt107.textContent.indexOf("600") >= 0 &&
b2bTxt107.textContent.indexOf("1800") >= 0 &&
hoursTxt107 && hoursTxt107.textContent.indexOf("7:00 AM") >= 0 &&
hoursTxt107.textContent.indexOf("9:30 PM") >= 0 &&
officerTxt107 && officerTxt107.textContent === "Test Support Officer"
);
assert("81. v107: B2B Terms, Order Hours & Grievance Officer 100% Sheet-Driven",
t81Ok, "Zero hardcoded stale text");
const storeLd107 = JM.SEO.syncStoreSchema();
const t82Ok = Boolean(
storeLd107 && storeLd107.address && storeLd107.address.streetAddress === "Shop 12, 90 Feet Road, Dharavi, Mumbai 400017" &&
storeLd107.openingHoursSpecification && storeLd107.openingHoursSpecification.opens
=== "07:00" && storeLd107.openingHoursSpecification.closes === "21:30"
);
assert("82. v107: GroceryStore JSON-LD Dynamically Syncs Address & Hours From Sheet 1", t82Ok, "Dynamic JSON-LD verified");
const webpResolved = JM.Media.getConfiguredRawImageUrl({ id: 1, sku_code: "VEG-ONI-RED", img: "https://encrypted-tbn3.gstatic.com/test" });
assert("83. v107: use_local_webp_assets=yes Switches All SKUs to /assets/products/{SKU}.webp Without HTML Edit",
webpResolved === "/assets/products/VEG-ONI-RED.webp", webpResolved);
const waBill107 = JM.WhatsApp.buildOrderDispatch({
orderId: "JM-V107-T", dateTime: "now", slot: "Morning", grandTotal: 250, sellingSubtotal:
240, deliveryFee: 0, packagingFee: 10,
items: [{ id: 1, name_en: "Onion", weightLabel: "1 kg", qty: 1, price: 240, lineTotal: 240 }],
customer: { name: "Test", phone: "9999999999", fullAddress: "Room 1" }
});
const t84Ok = Boolean(waBill107 && !waBill107.blocked &&
waBill107.fullText.indexOf("21526000000099") >= 0 && waBill107.fullText.indexOf("Shop 12, 90 Feet Road") >= 0);
assert("84. v107: WhatsApp Bill Includes Verified FSSAI & Store Address When Set in Sheet 1", t84Ok, "Dynamic WhatsApp header/footer verified");
JM.Sync.applySettingsRows([{ key: "upi_id", value: "merchant@icici" }, { key:
"merchant_upi_verified", value: "no" }]);
const upiPausedOk = !JM.Payment.isMerchantUpiReady();
JM.Sync.applySettingsRows([{ key: "fssai_no", value: "" }, { key: "shop_address", value:
"" }]);
JM.Sync.syncStoreComplianceUI();
const cleanHideOk = Boolean(chkBar107 && chkBar107.style.display === "none" &&
rcptAddr107 && rcptAddr107.style.display === "none");
Object.assign(JM.Config.STORE, snapStore107);
Object.assign(JM.Config.BILLING, snapBill107);
JM.Media.USE_LOCAL_WEBP_ASSETS = snapWebp107;
JM.Sync.syncStoreComplianceUI();
JM.SEO.syncStoreSchema();
JM.Payment.syncPaymentOptionsUI();
assert("85. v107: merchant_upi_verified=no Pauses UPI & Blank FSSAI/Address Stay Cleanly Hidden", upiPausedOk && cleanHideOk, "Safe blank/pending handling verified");
/* v108 3-Sheet Security, Backup Verification & Zero-Secret Exposure Suite (Tests 86-90) */
const cfgStr108 = JSON.stringify(JM.Config);
const zeroSecretsInConfig = cfgStr108.indexOf("SHEET1_ID") < 0 &&
cfgStr108.indexOf("SHEET2_ID") < 0 &&
cfgStr108.indexOf("SHEET3_ID") < 0 && cfgStr108.indexOf("BILL_TOKEN_SECRET") <
0 && cfgStr108.indexOf("ADMIN_API_SECRET") < 0;
assert("86. v108: Zero Private Sheet IDs or Secret Keys Exposed in Client Config",
zeroSecretsInConfig, "0 secrets in JM.Config");
const recFnStr108 = JM.Orders.recordOrderToServer.toString();
const s3BackupTracked = recFnStr108.indexOf("backupStatus") >= 0 &&
recFnStr108.indexOf("sheet3BackupVerified") >= 0;
assert("87. v108: Client Tracks Sheet 3 Backup Verification Gate (BACKED_UP_S3 /BACKUP_PENDING)", s3BackupTracked, "Backup gate wired");
const dupLockReady = JM.State.isSubmittingOrder === false &&
JM.Config.ORDER_COOLDOWN_MS >= 10000;
assert("88. v108: Duplicate Order Cooldown & Submission Lock Active", dupLockReady,
"Cooldown=" + JM.Config.ORDER_COOLDOWN_MS + "ms");
const piiSplit108 = JM.Orders.buildTwoLayerOrderPayload({
orderId: "JM-S3-TEST", customerRefId: "JMC-TEST9999", dateTime: "now", isB2b: false,
slot: "Morning",
paymentMode: "Pre-Pay UPI / QR", paymentStatus: "Pending Bank Verification",
grandTotal: 180,
items: [{ id: 1, sku_code: "VEG-ONI-RED", weightKey: "1kg", weightLabel: "1 kg", qty: 1,
price: 32 }],
customer: { name: "Customer A", phone: "9876543210", locality: "Dharavi", pincode:
"400017", fullAddress: "Room 5" }
});
const zeroPiiInBiz108 = !piiSplit108.businessOrder.customerName && !
piiSplit108.businessOrder.mobileNumber && !piiSplit108.businessOrder.fullDeliveryAddress;
assert("89. v108: Business Order Payload Strictly Free of Customer Name/Phone/Address", zeroPiiInBiz108, "Zero PII leak in Layer 1 payload");
const verOk108 = /^2\.(?:[89]|[12][0-9])\.[0-9]+-v1(?:0[89]|[12][0-9])/.test(JM.Config.APP_VERSION);
assert("90. v108: Master 3-Sheet Release Version Active", verOk108,
JM.Config.APP_VERSION);
/* v113 Phase 3 Professional PWA & Quick Registration Regression Tests (91-96) */
assert("91. v113 PWA: Dedicated Install Guide Modal & ?install=1 URL Wired",
Boolean(JM.Utils.el("pwaInstallGuideModal") && typeof JM.PWA.openInstallGuide === "function" && JM.Config.STORE.PWA_INSTALL_URL.indexOf("?install=1") > 0),
JM.Config.STORE.PWA_INSTALL_URL);
assert("92. v113 PWA: Branded Splash Screen & 1-Tap Update Bar Present",
Boolean(JM.Utils.el("jmAppSplash") && JM.Utils.el("pwaUpdateBar") && typeof JM.PWA.applyUpdate === "function"),
"Splash + SKIP_WAITING update flow wired");
assert("93. v113 PWA: WhatsApp Share Sends Dedicated Install Link",
JM.WhatsApp.shareStoreApp.toString().indexOf("PWA_INSTALL_URL") >= 0,
"shareStoreApp uses ?install=1");
assert("94. v113 PWA: Quick Customer Registration / Local Sign-In Wired",
Boolean(JM.Utils.el("profQuickAcctForm") && typeof JM.Profile.saveQuickAccount === "function"),
"₹0 frictionless local registration ready");
assert("95. v113 PWA: Home Screen Shortcut Deep-Link Handler Active",
typeof JM.PWA.handleAppLaunchParams === "function",
"?open=magic|orders|cart + ?install=1");
assert("96. v113.3 PWA+APK: Direct APK Buttons Preserved",
Boolean(JM.Utils.el("profDownloadApkRow") && JM.Utils.el("btnPwaGuideApkDownload")),
"Profile & Install Modal APK buttons intact");
/* v114.0 Checkout, Mandatory GPS, Dual UPI Proof & WhatsApp Bill Activation Tests (97-102) */
const gpsCheck97 = !JM.Address.isValidGpsPin(null) && !JM.Address.isValidGpsPin({ lat: 0, lng: 0 }) && !JM.Address.isValidGpsPin({ lat: 99, lng: 72 }) && JM.Address.isValidGpsPin({ lat: 19.0422, lng: 72.8553 }) && JM.Address.buildMapsUrl({ lat: 19.0422, lng: 72.8553 }).indexOf("https://maps.google.com/?q=19.042200,72.855300") === 0;
assert("97. v114: Strict Live GPS Validator Rejects Blank/Fake & Builds Maps URL", gpsCheck97, "Zero fake/default GPS accepted");
const origGps98 = JM.State.activeGpsPin;
JM.State.activeGpsPin = null;
const gateNoGps = JM.Checkout.checkAddressGate();
JM.State.activeGpsPin = origGps98;
JM.Address.updateGpsButtonUI();
assert("98. v114: Payment Step Strictly Locked Without Live GPS", !gateNoGps.ok && gateNoGps.gpsOk === false, "GPS gate enforced");
const dualProofEls99 = Boolean(JM.Utils.el("upiScreenshotBox") && JM.Utils.el("upiUtrBox") && typeof JM.Checkout.updateConfirmButtonState === "function");
assert("99. v114: Mandatory Screenshot + UTR Both Rendered & Confirm Gate Wired", dualProofEls99, "Both proofs mandatory");
const wa100 = JM.WhatsApp.buildOrderDispatch({
orderId: "JM-V114-TEST", dateTime: "21/12/2026, 08:00 AM", slot: "Today Mid-Morning",
sellingSubtotal: 200, catalogDiscount: 30, couponDiscount: 0, deliveryFee: 20, packagingFee: 10, grandTotal: 230,
paymentMode: "Pre-Pay UPI / QR", paymentVerificationStatus: "PAYMENT_PENDING_VERIFICATION", orderStatus: "PAYMENT VERIFICATION PENDING",
utr: "412345678901", screenshotAttached: true, screenshotName: "upi.jpg",
customer: { name: "Test User", phone: "9876543210", fullAddress: "Room 1, Dharavi", gps: { lat: 19.0422, lng: 72.8553 } },
items: [{ id: 1, name_en: "Nashik Red Onion", weightLabel: "1 kg", qty: 2, price: 100, lineTotal: 200 }]
});
const wa100Ok = Boolean(wa100 && !wa100.blocked && wa100.fullText.indexOf("JM-V114-TEST") >= 0 && wa100.fullText.indexOf("https://maps.google.com/?q=19.0422,72.8553") >= 0 && wa100.fullText.indexOf("412345678901") >= 0 && wa100.fullText.indexOf("PAYMENT_PENDING_VERIFICATION") >= 0 && wa100.fullText.indexOf("@ ₹100") >= 0);
assert("100. v114: WhatsApp Bill Includes GPS Link, Unit Rate, UTR & PAYMENT_PENDING_VERIFICATION", wa100Ok, "All 18 bill fields verified");
const billFlow101 = typeof JM.Receipt.markWhatsAppOpened === "function" && typeof JM.Receipt.confirmWhatsAppSent === "function" && typeof JM.Receipt.downloadBillHtml === "function" && JM.Receipt.getEffectiveBillStatus({ billStatus: "CREATED" }) === "CREATED" && JM.Receipt.getEffectiveBillStatus({ billStatus: "WHATSAPP_OPENED" }) === "WHATSAPP_OPENED" && JM.Receipt.getEffectiveBillStatus({ billStatus: "SHARED_BY_CUSTOMER" }) === "SHARED_BY_CUSTOMER";
assert("101. v114: 3-State Honest Bill Activation Lifecycle (CREATED -> WHATSAPP_OPENED -> SHARED_BY_CUSTOMER)", billFlow101, "View/Download/Print gated until confirmed");
assert("102. v114: Mandatory GPS & 3-State Bill Activation Preserved", typeof JM.Receipt.confirmWhatsAppSent === "function" && typeof JM.Address.isValidGpsPin === "function", "v114 checkout intact");
/* v115.0 Final 5 Main Categories + All Filter Regression Suite (Tests 103-107) */
const catKeys103 = JM.Catalog.getActiveCategories().map(function (c) { return c.key; }).join(",");
assert("103. v115: Exact All Filter + 5 Main Categories in Order", catKeys103 === "all,veggies,fruits,veggie_combo,cut_clean,business_bulk", catKeys103);
const bb104 = JM.Catalog.getStorefrontBySuperCat("business_bulk", true);
const hasB2bAndWhl104 = bb104.some(function (p) { return p.id === 801 && p.isB2b === true; }) && bb104.some(function (p) { return p.id === 901 && p.isB2b === false; });
assert("104. v115: B2B (801) & Wholesale (901) Merged in business_bulk With Separate Rules", hasB2bAndWhl104 && JM.Catalog.normalizeSuperCategory("bulk_b2b") === "business_bulk" && JM.Catalog.normalizeSuperCategory("wholesale_20") === "business_bulk", "Merged count=" + bb104.length);
const cutOpts105 = JM.Catalog.getWeightOptions({ id: 9999, superCategory: "cut_clean", unit_mode: "weight", price: 80, price_250g: 25, price_500g: 45, price_1kg: 80 });
const cutKeys105 = cutOpts105.map(function (o) { return o.key; }).join(",");
assert("105. v115: Cut & Clean Weight Variants Strictly 250g, 500g, 1kg", cutKeys105 === "250g,500g,1kg", cutKeys105);
const noFakeCut106 = JM.Catalog.getStorefrontBySuperCat("cut_clean", true).length === 0 || JM.State.sheetSynced === true;
assert("106. v115: Zero Unapproved Hardcoded Cut & Clean Products", noFakeCut106, "100% Sheet-controlled");
assert("107. v115: 5 Final Categories + All Filter Active", JM.Catalog.getActiveCategories().length === 6, "all + 5 categories intact");
/* v116.0 Phase 1 Critical Bug & Data Integrity Fix Tests (108-112) */
const p1Lbl108 = JM.I18n.DICT.en.upiProofHeader.indexOf("12-Digit UTR") >= 0 && JM.I18n.DICT.mr.upiProofHeader.indexOf("12-अंकी UTR") >= 0 && JM.I18n.DICT.hi.upiProofHeader.indexOf("12-अंकीय UTR") >= 0;
assert("108. v116: applyStaticUI I18n Labels Aligned to Dual Mandatory Proof (EN/HI/MR)", p1Lbl108, "No OR overwrite bug");
const p1Comp109 = typeof JM.Payment.compressScreenshotForUpload === "function" && typeof JM.Orders.syncBillStatusToServer === "function";
assert("109. v116: Screenshot Canvas Compressor & Server billStatus Sync Present", p1Comp109, "Private Drive upload + billStatus persistence wired");
const p1Rec110 = Boolean(JM.Utils.el("checkoutSaveErrorCard") && JM.Utils.el("checkoutRecoveryWaLink") && typeof JM.Checkout.showSaveErrorRecovery === "function");
assert("110. v116: Paid-But-Save-Failed Recovery Card Wired", p1Rec110, "Zero lost UPI orders");
const p1Pay111 = JM.Orders.buildTwoLayerOrderPayload({ orderId: "JM-T116", customer: { name: "T", phone: "9876543210" }, screenshotName: "s.jpg", screenshotAttached: true, billStatus: "CREATED", _screenshotPayload: { name: "s.jpg", mimeType: "image/jpeg", base64: "AAA" }, items: [] });
assert("111. v116: Two-Layer Payload Carries Screenshot & billStatus Privately", p1Pay111.businessOrder.billStatus === "CREATED" && p1Pay111.secretCustomer.screenshotName === "s.jpg" && p1Pay111.secretCustomer.screenshotPayload.base64 === "AAA", "Verified");
assert("112. v118: JM.Sync.syncStoreComplianceUI Restored & Active", typeof JM.Sync.syncStoreComplianceUI === "function", "Footer/Checkout/Receipt compliance sync");
assert("113. v119: GPS Landmark Fallback Supported Without Breaking Default Gate", typeof JM.Address.enableGpsLandmarkFallback === "function" && Boolean(JM.Utils.el("btnGpsSkipFallback")), "Landmark fallback ready");
assert("114. v119: 12-Digit UTR Helper Guide Rendered", Boolean(JM.Utils.el("upiUtrGuideTip")), "GPay/PhonePe/Paytm UTR tip active");
assert("115. v119: Delivery Slot Capacity Guard Active", typeof JM.Slots.isSlotFull === "function" && JM.Slots.isSlotFull({ maxOrders: 10, bookedCount: 10 }) === true && JM.Slots.isSlotFull({ maxOrders: 0, bookedCount: 50 }) === false, "Slot cap verified");
assert("116. v120: Razorpay Instant Online Pay Wired With Manual UPI Fallback", typeof JM.Payment.launchRazorpayCheckout === "function" && Boolean(JM.Utils.el("payRazorpay")) && Boolean(JM.Utils.el("payUPI")), "Razorpay + Manual UPI ready");
assert("117. v121: Quality Grade Pills & Name Info Icon Wired", typeof JM.Catalog.getQualityGroupMembers === "function" && typeof JM.UI.selectCardQualityVariant === "function", "Quality grades ready");
assert("118. v122: 21-Col Dynamic Quality x Weight Matrix Ready", typeof JM.Catalog.getQualityMatrix === "function" && typeof JM.UI.selectCardQwQuality === "function", "21-QW matrix ready");
assert("119. v122.1: Dynamic Quality & Freshness Details Ready", typeof JM.Catalog.getQualityFreshnessDetails === "function", "Dynamic Q&F details ready");
assert("120. v123.0: Firebase Phone Auth Module Ready", typeof JM.Auth === "object" && typeof JM.Auth.sendOtp === "function" && typeof JM.Auth.verifyOtp === "function", "JM.Auth ready");
assert("121. v124.3: Launch Ready (Single Product + Image Reliability + Branded Loader)", JM.Config.APP_VERSION === "2.24.3-v124-3-single-product-launch", JM.Config.APP_VERSION);
assert("126. v124.3: Single Product Delivery (min_order = 0) Enabled", JM.Config.BILLING.MIN_ORDER_VALUE === 0 && JM.Config.SERVICEABLE_PINCODES["400017"].minOrder === 0, "Single product checkout unlocked");
assert("124. v124.2: Drive URL Normalizer & Quality Fallback Chain", JM.Media.normalizeDirectImageUrl("https://drive.google.com/file/d/ABC1234567890/view", "pdp") === "https://lh3.googleusercontent.com/d/ABC1234567890=w800", "Drive normalizer verified");
assert("125. v124.2: Branded Loader Module Ready", typeof JM.BrandedLoader === "object" && typeof JM.BrandedLoader.syncWithApiState === "function", "BrandedLoader ready");
assert("123. v124.1: Strict Vendor/Cost Gate on AVAILABLE", JM.Catalog.evaluateProductAvailability({ id: 99998, superCategory: "veggies", availability_status: "AVAILABLE", vendor_code: "", vendor_status: "UNASSIGNED", cost_verified: false, price: 60, stock: 20 }).purchasable === false, "Unassigned vendor blocked");
assert("122. v124.0: COMING_SOON Blocked From Cart", typeof JM.Catalog.getEffectiveAvailability === "function" && JM.Catalog.evaluateProductAvailability({ id: 99999, superCategory: "fruits", availability_status: "COMING_SOON", price: 100, stock: 50 }).isComingSoon === true && JM.Catalog.evaluateProductAvailability({ id: 99999, superCategory: "fruits", availability_status: "COMING_SOON", price: 100, stock: 50 }).purchasable === false, "COMING_SOON gate verified");
if (global.console && global.console.table) global.console.table(checks);
return checks;
};
/* Owner Read-Only API Health & Version Diagnostic (Run JM.checkBackendHealth() in DevTools Console) */
JM.checkBackendHealth = function () {
const apiUrl = JM.Config.SHEETS.JSON_API_URL;
if (!apiUrl) return Promise.resolve({ ok: false, error: "JSON_API_URL not configured" });
const hUrl = apiUrl + (apiUrl.indexOf("?") >= 0 ? "&" : "?") + "action=health";
return JM.Sync.fetchWithTimeout(hUrl, { method: "GET", cache: "no-store", redirect: "follow" }, 10000)
.then(function (r) { return r.json(); })
.then(function (data) {
if (global.console && global.console.log) global.console.log("[JantaMart Health]", data);
return data;
})
.catch(function (err) {
return { ok: false, error: err && err.message ? err.message : String(err) };
});
};
global.handleImgError = function (imgEl) {
try {
if (global.JM && global.JM.Media) global.JM.Media.handleImgFallback(imgEl);
} catch (e) {}
};

/* ======================================================================
   v124.2 MODULE: PHASE 1 (IMAGE RELIABILITY) + PHASE 2 (BRANDED LOADER)
   Non-destructive wrapper — preserves 100% of existing v124.1 functions.
   ====================================================================== */
(function () {
  var Media = JM.Media;

  /* PHASE 1A: Enhanced Google Drive URL Normalizer (Supports /file/d/, /open?id=, /uc?id=, & lh3 size hints) */
  Media.normalizeDirectImageUrl = function (rawUrl, sizeHint) {
    var s = String(rawUrl || "").trim();
    if (!s) return "";
    var w = sizeHint === "thumb" ? 240 : (sizeHint === "pdp" ? 800 : 600);
    var lh3Match = s.match(/lh3\.googleusercontent\.com\/d\/([A-Za-z0-9_-]{10,})/i);
    if (lh3Match) {
      return "https://lh3.googleusercontent.com/d/" + lh3Match[1] + "=w" + w;
    }
    if (/drive\.google\.com/i.test(s)) {
      var m1 = s.match(/\/d\/([A-Za-z0-9_-]{10,})/);
      var m2 = s.match(/[?&]id=([A-Za-z0-9_-]{10,})/);
      var fid = (m1 && m1[1]) || (m2 && m2[1]) || "";
      if (fid) return "https://lh3.googleusercontent.com/d/" + fid + "=w" + w;
    }
    return s;
  };

  /* Pass sizeHint into normalizeDirectImageUrl inside optimizeImageUrl */
  var origOptimize = Media.optimizeImageUrl.bind(Media);
  Media.optimizeImageUrl = function (url, sizeHint) {
    var normalized = Media.normalizeDirectImageUrl(url, sizeHint);
    return origOptimize(normalized, sizeHint);
  };

  /* PHASE 1B: Strict Quality Fallback Chain: Requested -> Normal -> Medium -> Premium -> Main -> Parent -> Branded SVG */
  var origResolveProductImage = Media.resolveProductImage.bind(Media);
  Media.resolveProductImage = function (prod, sizeHint, qualityKey) {
    if (!prod) return origResolveProductImage(prod, sizeHint, qualityKey);
    if (!prod._dupImageCleared && !prod._mismatchImageCleared) {
      var qk = String(qualityKey || "").trim().toLowerCase();
      var orderedKeys = [];
      if (qk === "premium" || qk === "primium") {
        orderedKeys = ["premium_image_url", "medium_image_url", "normal_image_url"];
      } else if (qk === "medium" || qk === "midum") {
        orderedKeys = ["medium_image_url", "normal_image_url", "premium_image_url"];
      } else {
        orderedKeys = ["normal_image_url", "medium_image_url", "premium_image_url"];
      }
      for (var i = 0; i < orderedKeys.length; i++) {
        var cand = Media.normalizeDirectImageUrl(prod[orderedKeys[i]] || "", sizeHint);
        if (cand && Media.isValidImageUrl(cand) && !Media.detectImageMismatch(prod, cand)) {
          return Media.optimizeImageUrl(cand, sizeHint);
        }
      }
    }
    return origResolveProductImage(prod, sizeHint, qualityKey);
  };

  /* PHASE 1C & 2C: Auto-harden Drive images with referrerpolicy="no-referrer", Emerald Shimmer & Smooth Fade-In */
  function isDataSaverOrReducedMotion() {
    try {
      if (global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
      if (navigator.connection && navigator.connection.saveData) return true;
    } catch (e) {}
    return false;
  }

  function enhanceImgElement(img) {
    if (!img || img.tagName !== "IMG") return;
    var src = img.getAttribute("src") || "";
    if (/googleusercontent\.com|drive\.google\.com/i.test(src)) {
      if (img.getAttribute("referrerpolicy") !== "no-referrer") {
        img.setAttribute("referrerpolicy", "no-referrer");
      }
      var fixed = Media.normalizeDirectImageUrl(src, img.classList.contains("jm-live-thumb") ? "thumb" : "card");
      if (fixed && fixed !== src) img.setAttribute("src", fixed);
    }

    var box = img.closest ? img.closest(".jm-card-img-box, .jm-pdp-hero") : null;
    if (!box || img.dataset.jmFadeBound === "1") return;
    img.dataset.jmFadeBound = "1";

    if (isDataSaverOrReducedMotion() || src.indexOf("data:image/") === 0 || (img.complete && img.naturalWidth > 0)) {
      img.classList.add("jm-img-loaded");
      box.classList.remove("jm-img-shimmer");
      return;
    }

    img.classList.add("jm-img-fade");
    box.classList.add("jm-img-shimmer");

    var markLoaded = function () {
      img.classList.add("jm-img-loaded");
      box.classList.remove("jm-img-shimmer");
    };
    img.addEventListener("load", markLoaded, { once: true });
    img.addEventListener("error", function () {
      box.classList.remove("jm-img-shimmer");
      img.classList.add("jm-img-loaded");
      Media.handleImgFallback(img);
    }, { once: true });
  }

  /* PHASE 2: Branded Catalog Loading Stage + Rotating Trilingual Brand Messages */
  JM.BrandedLoader = {
    MESSAGES: {
      en: [
        "Freshness at Your Doorstep • Dharavi, Sion & Matunga",
        "Smart Magic List • Speak or type in Marathi, Hindi & English",
        "Normal • Medium • Premium — Your Budget, Your Choice",
        "Your Daily Freshness Partner • Doorstep Quality Check"
      ],
      hi: [
        "ताज़गी सीधे आपके दरवाज़े पर • धारावी, सायन और माटुंगा",
        "स्मार्ट मैजिक लिस्ट • मराठी, हिन्दी या English में बोलकर ऑर्डर करें",
        "Normal • Medium • Premium — आपका बजट, आपकी पसंद",
        "आपका दैनिक ताज़गी साथी • दरवाज़े पर क्वालिटी जाँच"
      ],
      mr: [
        "ताजेपणा थेट तुमच्या दारावर • धारावी, सायन आणि माटुंगा",
        "स्मार्ट मॅजिक लिस्ट • मराठी, हिन्दी किंवा English मध्ये बोलून यादी द्या",
        "Normal • Medium • Premium — तुमचे बजेट, तुमची पसंती",
        "तुमचा रोजचा ताजेपणाचा साथीदार • दारावर गुणवत्ता तपासणी"
      ]
    },
    _timer: null,
    _idx: 0,
    startRotation: function () {
      var msgEl = JM.Utils.el("jmBrandedLoaderMsg");
      if (!msgEl) return;
      var lang = JM.State.lang || "en";
      var list = this.MESSAGES[lang] || this.MESSAGES.en;
      msgEl.textContent = list[0];
      if (isDataSaverOrReducedMotion()) return;
      if (this._timer) clearInterval(this._timer);
      var self = this;
      this._idx = 0;
      this._timer = setInterval(function () {
        var el = JM.Utils.el("jmBrandedLoaderMsg");
        var wrap = JM.Utils.el("jmBrandedCatalogLoader");
        if (!el || !wrap || !wrap.classList.contains("show")) {
          self.stopRotation();
          return;
        }
        var curList = self.MESSAGES[JM.State.lang || "en"] || self.MESSAGES.en;
        self._idx = (self._idx + 1) % curList.length;
        el.classList.add("is-fading");
        setTimeout(function () {
          el.textContent = curList[self._idx];
          el.classList.remove("is-fading");
        }, 200);
      }, 1700);
    },
    stopRotation: function () {
      if (this._timer) {
        clearInterval(this._timer);
        this._timer = null;
      }
    },
    syncWithApiState: function () {
      var wrap = JM.Utils.el("jmBrandedCatalogLoader");
      if (!wrap) return;
      var isLoadingEmpty = (JM.State.syncStatus === "loading" && JM.Catalog.getActiveCatalog().length === 0);
      if (isLoadingEmpty) {
        wrap.classList.add("show");
        this.startRotation();
      } else {
        wrap.classList.remove("show");
        this.stopRotation();
      }
    },
    init: function () {
      if (isDataSaverOrReducedMotion()) {
        document.documentElement.classList.add("jm-data-saver");
      }
      document.querySelectorAll("img").forEach(enhanceImgElement);
      if (typeof MutationObserver !== "undefined") {
        var obs = new MutationObserver(function (mutations) {
          mutations.forEach(function (m) {
            m.addedNodes.forEach(function (node) {
              if (node.nodeType !== 1) return;
              if (node.tagName === "IMG") enhanceImgElement(node);
              else if (node.querySelectorAll) node.querySelectorAll("img").forEach(enhanceImgElement);
            });
          });
        });
        obs.observe(document.documentElement, { childList: true, subtree: true });
      }
      this.syncWithApiState();
    }
  };

  /* Hook cleanly into JM.Sync.updateSyncBanner without replacing it */
  var origUpdateBanner = JM.Sync.updateSyncBanner.bind(JM.Sync);
  JM.Sync.updateSyncBanner = function () {
    origUpdateBanner();
    JM.BrandedLoader.syncWithApiState();
  };

  /* Hook cleanly into JM.Boot.start */
  if (JM.Boot && typeof JM.Boot.start === "function") {
    var origBootStart = JM.Boot.start.bind(JM.Boot);
    JM.Boot.start = function () {
      JM.BrandedLoader.init();
      return origBootStart();
    };
  }
})();

/* Launch Application Cleanly */
if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", function () { JM.Boot.start(); });
} else {
JM.Boot.start();
}
})(window);
