const Subscription = require("../modals/subscription.modal");

// const createSubscription = async (req, res) => {
//   try {
//     const { planId } = req.body;

//     // Get plan from your database
//     const plan = await SubscriptionPlan.findById(planId);
//     if (!plan) return res.status(404).json({ error: "Plan not found" });

//     // Create Razorpay subscription
//     const subscription = await razorpay.subscriptions.create({
//       plan_id: plan.razorpayPlanId,
//       customer_notify: 1,
//       total_count: 12, // For annual (12) or 6 for half-yearly
//       notes: {
//         photographerId: req.user._id.toString(),
//         planName: plan.name,
//       },
//     });

//     res.json({
//       subscriptionId: subscription.id,
//       razorpayKey: process.env.RAZORPAY_KEY_ID,
//     });
//   } catch (error) {
//     console.error("Subscription error:", error);
//     res.status(500).json({ error: "Failed to create subscription" });
//   }
// };
const createSubscription = async (req, res) => {
  try {
    const modal = req.body;
    const transaction = await Subscription.create(modal);
    res.status(200).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({});
    res.status(200).json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createSubscription,
  getSubscriptions,
};
