export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ ok: false, message: "Method not allowed." });
  const body = typeof req.body === "string" ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : (req.body || {});
  if (body.website) return res.status(200).json({ ok: true, message: "Thanks. Your enquiry has been received." });
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) return res.status(503).json({ ok: false, message: "The enquiry form is not connected yet. Please try again shortly." });
  try {
    const upstream = await fetch(webhook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...body, received_at: new Date().toISOString(), site: "sclosr" }) });
    if (!upstream.ok) return res.status(502).json({ ok: false, message: "We could not deliver the enquiry. Please try again." });
    return res.status(200).json({ ok: true, message: "Thanks. Your enquiry is on its way." });
  } catch {
    return res.status(502).json({ ok: false, message: "We could not deliver the enquiry. Please try again." });
  }
}