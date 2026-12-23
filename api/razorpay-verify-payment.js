/* JantaMart.shop — Vercel Serverless Function: Verify Razorpay Signature (v120.0)
 * Uses Node.js built-in crypto HMAC-SHA256 + timingSafeEqual. Zero npm dependencies. */
const crypto = require("crypto");

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, errorCode: "METHOD_NOT_ALLOWED", message: "POST required." });
  }
  try {
    const keySecret = String(process.env.RAZORPAY_KEY_SECRET || "").trim();
    if (!keySecret) {
      return res.status(503).json({
        ok: false,
        errorCode: "RAZORPAY_NOT_CONFIGURED",
        message: "Payment verification secret not configured."
      });
    }
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const rzpOrderId = String(body.razorpay_order_id || "").trim();
    const rzpPaymentId = String(body.razorpay_payment_id || "").trim();
    const rzpSignature = String(body.razorpay_signature || "").trim();
    if (!rzpOrderId || !rzpPaymentId || !rzpSignature) {
      return res.status(400).json({
        ok: false,
        verified: false,
        errorCode: "MISSING_SIGNATURE",
        message: "Missing Razorpay payment confirmation fields."
      });
    }
    const expectedHex = crypto
      .createHmac("sha256", keySecret)
      .update(rzpOrderId + "|" + rzpPaymentId)
      .digest("hex");
    const sigBuf = Buffer.from(rzpSignature, "utf8");
    const expBuf = Buffer.from(expectedHex, "utf8");
    const isValid = sigBuf.length === expBuf.length && crypto.timingSafeEqual(sigBuf, expBuf);
    if (!isValid) {
      return res.status(400).json({
        ok: false,
        verified: false,
        errorCode: "SIGNATURE_MISMATCH",
        message: "Payment signature verification failed."
      });
    }
    return res.status(200).json({
      ok: true,
      verified: true,
      razorpayOrderId: rzpOrderId,
      razorpayPaymentId: rzpPaymentId
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      verified: false,
      errorCode: "SERVER_ERROR",
      message: "Verification failed. Please contact support with your Payment ID."
    });
  }
};
