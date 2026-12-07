require("dotenv").config();
const express = require("express");
const path = require("path");
const Stripe = require("stripe");

const app = express();
const port = process.env.PORT || 3000;
const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

app.use(express.static(path.join(__dirname, "public")));

// Stripe webhook: configure this endpoint in the Stripe dashboard.
app.post("/webhook", express.raw({ type: "application/json" }), (req, res) => {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) {
    return res.status(503).send("Stripe webhook is not configured.");
  }
  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      req.headers["stripe-signature"],
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook signature error: ${err.message}`);
  }
  // TODO production: persist subscription/customer status in a database.
  // Handle checkout.session.completed, customer.subscription.updated/deleted,
  // and invoice.payment_failed before granting/revoking member access.
  console.log("Stripe event received:", event.type);
  res.json({ received: true });
});

app.use(express.json());

app.post("/create-checkout-session", async (req, res) => {
  try {
    if (!stripe) {
      return res.status(503).json({
        error: "Paiement non configuré. Ajoutez vos clés Stripe dans le fichier .env."
      });
    }
    const plan = req.body.plan;
    const priceId = plan === "season"
      ? process.env.STRIPE_SEASON_PRICE_ID
      : process.env.STRIPE_MONTHLY_PRICE_ID;
    if (!priceId || priceId.includes("remplacez_moi")) {
      return res.status(503).json({ error: "Identifiant de tarif Stripe manquant." });
    }
    const baseUrl = process.env.BASE_URL || `http://localhost:${port}`;
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${baseUrl}/?paiement=succes`,
      cancel_url: `${baseUrl}/?paiement=annule`,
      allow_promotion_codes: true,
      billing_address_collection: "auto"
    });
    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Impossible de créer la session de paiement." });
  }
});

app.listen(port, () => console.log(`COURCHEVEL 5V running on http://localhost:${port}`));