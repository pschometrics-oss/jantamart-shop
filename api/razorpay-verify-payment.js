/* JantaMart.shop — Vercel Serverless Function: Verify Razorpay Signature + Live Amount (v120.1)
 * Uses Node.js built-in crypto HMAC-SHA256 + timingSafeEqual + Razorpay Payments API fetch.
 * Zero external npm dependencies. */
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
    const keyId = String(process.env.RAZORPAY_KEY_ID || "").trim();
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

    let paidAmountPaise = 0;
    let paymentStatus = "verified_hmac";
    if (keyId) {
      try {
        const authHeader = "Basic " + Buffer.from(keyId + ":" + keySecret).toString("base64");
        const payRes = await fetch("https://api.razorpay.com/v1/payments/" + encodeURIComponent(rzpPaymentId), {
          method: "GET",
          headers: { "Authorization": authHeader }
        });
        if (payRes.ok) {
          const payData = await payRes.json();
          if (payData && payData.id === rzpPaymentId) {
            if (payData.order_id && payData.order_id !== rzpOrderId) {
              return res.status(400).json({
                ok: false,
                verified: false,
                errorCode: "ORDER_ID_MISMATCH",
                message: "Razorpay Payment ID does not match Order ID."
              });
            }
            if (payData.status !== "captured" && payData.status !== "authorized") {
              return res.status(400).json({
                ok: false,
                verified: false,
                errorCode: "PAYMENT_NOT_CAPTURED",
                message: "Payment status is " + String(payData.status || "incomplete") + "."
              });
            }
            paidAmountPaise = Number(payData.amount) || 0;
            paymentStatus = String(payData.status);
          }
        }
      } catch (ignore) {}
    }

    return res.status(200).json({
      ok: true,
      verified: true,
      razorpayOrderId: rzpOrderId,
      razorpayPaymentId: rzpPaymentId,
      paidAmountPaise: paidAmountPaise,
      paymentStatus: paymentStatus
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
