const userSubscription = require("../modals/userSubscription.modal");

const createUserSubscription = async (req, res) => {
  try {
    const modal = req.body;
    const transaction = await userSubscription.create(modal);
    res.status(200).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUserSubscription = async (req, res) => {
  try {
    const modal = await userSubscription.find({});
    res.status(200).json(modal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createUserSubscription,
  getUserSubscription,
};
