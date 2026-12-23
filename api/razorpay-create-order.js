/* JantaMart.shop — Vercel Serverless Function: Create Razorpay Order (v120.0)
 * Reads RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET strictly from Vercel Environment Variables.
 * Zero external npm packages required (uses native Node.js fetch). */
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
    if (!keyId || !keySecret) {
      return res.status(503).json({
        ok: false,
        errorCode: "RAZORPAY_NOT_CONFIGURED",
        message: "Online Razorpay checkout is not configured on server yet."
      });
    }
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const orderId = String(body.orderId || "").trim().slice(0, 40);
    const amountInr = Number(body.amountInr);
    if (!orderId || !Number.isFinite(amountInr) || amountInr < 1 || amountInr > 100000) {
      return res.status(400).json({
        ok: false,
        errorCode: "INVALID_AMOUNT",
        message: "Invalid order ID or payable amount."
      });
    }
    const amountPaise = Math.round(amountInr * 100);
    const authHeader = "Basic " + Buffer.from(keyId + ":" + keySecret).toString("base64");
    const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Authorization": authHeader,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: "INR",
        receipt: orderId,
        notes: {
          jantamart_order_id: orderId,
          customer_name: String(body.customerName || "").slice(0, 60),
          customer_phone: String(body.phone || "").replace(/\D/g, "").slice(-10)
        }
      })
    });
    const data = await rzpRes.json();
    if (!rzpRes.ok || !data || !data.id) {
      return res.status(502).json({
        ok: false,
        errorCode: "RAZORPAY_ORDER_FAILED",
        message: (data && data.error && data.error.description) || "Could not create Razorpay order."
      });
    }
    return res.status(200).json({
      ok: true,
      keyId: keyId,
      razorpayOrderId: data.id,
      amount: data.amount,
      currency: data.currency || "INR"
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      errorCode: "SERVER_ERROR",
      message: "Temporary payment gateway error. Please retry."
    });
  }
};
