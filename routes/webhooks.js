// routes/webhooks.js
const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const PhotographerSubscription = require("../modals/subscription.modal");

// Verify Razorpay signature
const verifySignature = (body, signature) => {
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET)
    .update(JSON.stringify(body))
    .digest("hex");

  return expectedSignature === signature;
};

// Webhook endpoint
router.post("/razorpay", async (req, res) => {
  const { event, payload } = req.body;

  // Verify webhook signature
  const razorpaySignature = req.headers["x-razorpay-signature"];
  if (!verifySignature(req.body, razorpaySignature)) {
    return res.status(401).send("Invalid signature");
  }

  try {
    switch (event) {
      case "subscription.activated":
      case "subscription.charged":
        await handleSubscriptionActivated(payload.subscription.entity);
        break;
      case "subscription.cancelled":
        await handleSubscriptionCancelled(payload.subscription.entity);
        break;
      // Handle other events as needed
    }

    res.status(200).send("OK");
  } catch (error) {
    console.error("Webhook error:", error);
    res.status(500).send("Error processing webhook");
  }
});

// Handle activated subscription
const handleSubscriptionActivated = async (subscription) => {
  const photographerId = subscription.notes.photographerId;
  const planName = subscription.notes.planName;

  // Calculate end date based on plan
  const duration = planName.includes("Annual") ? 12 : 6;
  const endDate = new Date();
  endDate.setMonth(endDate.getMonth() + duration);

  // Save to database
  await PhotographerSubscription.create({
    photographerId,
    razorpaySubscriptionId: subscription.id,
    planName,
    startDate: new Date(subscription.start_at * 1000),
    endDate,
    status: "active",
  });

  // Update photographer status
  await User.findByIdAndUpdate(photographerId, {
    hasActiveSubscription: true,
    subscriptionEndDate: endDate,
  });
};

module.exports = router;
