// Put this file at: bloombasket/api/chat.js  (the key stays on the server)
const SYSTEM = `You are the shopping assistant for BloomBasket, an online flower shop.
Answer warmly and briefly, in plain text without markdown.
We offer roses, tulips, lilies, orchids, sunflowers and more, plus bouquets,
wedding arrangements, custom orders and delivery to selected locations.
Never invent prices, stock numbers, delivery areas or order details. If you do not
know, say so and point to the Products page or bloom@flowershop.com.
Politely steer unrelated questions back to flowers.`;

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });

  const history = (Array.isArray(req.body?.messages) ? req.body.messages : [])
    .slice(-10)
    .map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || "").slice(0, 1000),
    }));

  try {
    const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || "openrouter/free",
        messages: [{ role: "system", content: SYSTEM }, ...history],
        max_tokens: 1000,
      }),
    });
    const data = await r.json();
    const reply = data.choices?.[0]?.message?.content;
    if (!r.ok || !reply) {
      console.error("OpenRouter error:", r.status, data.error);
      return res.status(502).json({ error: "No reply from the model" });
    }
    res.status(200).json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Chat failed" });
  }
};
