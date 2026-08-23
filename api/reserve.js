export default async function handler(req, res) {
  // Enable CORS
  res.setHeader("Access-Control-Allow-Credentials", true);
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "POST") {
    const { ref, email, org, cart } = req.body || {};
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const reservationRef = ref || ("CAMRY-B01-" + Math.random().toString(36).substring(2, 7).toUpperCase());

    console.log(`[Reservation] Recorded for ${email} (${org || "N/A"}) - Ref: ${reservationRef}`);

    return res.status(200).json({
      success: true,
      message: "Batch 01 reservation confirmed",
      ref: reservationRef,
      email,
      org: org || null,
      items: cart?.length || 0,
      timestamp: Date.now()
    });
  }

  return res.status(200).json({ status: "Camry Reservation API active", method: req.method });
}
