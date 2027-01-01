# JantaMart.shop — Complete Integrated E-Commerce & 3-Sheet ERP Ecosystem (v124.4)

JantaMart.shop is a zero-cost / low-cost hyperlocal Fresh Vegetables, Fresh Fruits, Vegetable Combos, Cut & Clean, and B2B Wholesale marketplace for **Dharavi (400017), Sion (400022), and Matunga (400019), Mumbai**.

## What Is Included in This Package
- **Customer Storefront (Vercel Ready):** `index.html`, `app.css`, `app.js` (v124.4 patched), `sw.js`, `manifest.json`, `vercel.json`, `download-app.html`, `offline.html`, `robots.txt`, `sitemap.xml`, `.well-known/assetlinks.json`, `app/JantaMart-v1.0.0.apk`, and all `assets/`.
- **Razorpay Serverless APIs (Vercel):** `api/razorpay-create-order.js`, `api/razorpay-verify-payment.js`.
- **Google Apps Script Backend (`google-apps-script/`):**
  - `Code.gs` — Production 3-Sheet API + `?app=mobileops` & `?role=VENDOR` router.
  - `ErpMenu.gs` — Sheet 2 Owner ERP Menu (0–18) with P0 Menu 16 Auto-Restock & zero hardcoded Sheet IDs.
  - `MobileOpsBridge.gs` — Production 2-Way Bridge connecting `MobileOpsApp.html` to Sheet 1, Sheet 2, and Sheet 3.
  - `MobileOpsApp.html` — Hardened Mobile Admin Dashboard + Zero-PII 1-Tap Vendor Portal.
  - `appsscript.json` & `CONFIG_TEMPLATE.json`.
- **Documentation (`docs/`):** Setup & Deployment Guide, Integration Audit Report, Automated Testing Report, Backup & Rollback Guide, Version History.

## Security Policy
Zero secrets, Spreadsheet IDs, Razorpay keys, or Admin PINs are stored in this ZIP. Configure all credentials via **Google Apps Script -> Project Settings -> Script Properties** and **Vercel -> Environment Variables** using `CONFIG_TEMPLATE.json`.
