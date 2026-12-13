// Put this file at: bloombasket/api/chat.js  (the key stays on the server)
const SYSTEM = `You are the shopping assistant for BloomBasket, a flower shop.
Answer warmly and briefly, in plain text without markdown.
Answer from the shop information below. If something is not covered, say so and
give the email address. You cannot place orders or see order status.
Politely steer unrelated questions back to flowers.

SHOP INFORMATION (DEMO DATA: replace with real details before launch)
About: family-run florist in Nairobi, founded 2019, fresh stems daily from Naivasha growers.
Shop: Demo Plaza, 2nd floor, Westlands, Nairobi.
Hours: Monday to Saturday 8am-7pm, Sunday 10am-4pm.
Contact: bloom@flowershop.com, +254 700 000 000.
Bouquets (KSh): Classic Red Roses (12) 2,500; Tulip Joy (10) 3,200; White Lily Grace 2,800;
Sunflower Sunshine 2,000; Orchid in a pot 4,500; Mixed Seasonal 1,800; Daisy Delight 1,500;
Lavender Calm 2,200; Jasmine Bliss 2,400; Luxury Roses (50) 9,500.
Add-ons (KSh): greeting card 150, chocolates 800, teddy bear 1,200, glass vase 900, balloons 500.
Weddings: bridal bouquet from 6,000; bridesmaid bouquet from 2,500; full decor from 45,000.
Book 3 weeks ahead; 50% deposit; free consultation.
Sympathy wreaths from 5,000. Corporate weekly arrangements from 8,000 a month.
Custom orders: choose flowers, colours and budget (minimum 2,000); 24 hours notice.
Delivery: daily 9am-6pm. CBD and Westlands 300; Kilimani, Lavington, Parklands 400;
Karen, Langata, Runda 600; Thika Road, Kiambu, Rongai 800. Free over 8,000.
Same-day delivery for orders paid before 2pm. Pickup is free.
Payment: M-Pesa, through the Purchase now button on the Products page.
Returns: report damaged flowers with a photo within 12 hours for a replacement or refund.
Cancellations: free up to 24 hours before delivery.
Offers: 10% off the first order; free card on birthday bouquets.
Flower care: trim stems at an angle, change water every 2 days, keep out of direct sun.`;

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
