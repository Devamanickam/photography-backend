const Transactions = require("../modals/transactions.modal");

const getTransactions = async (req, res) => {
  try {
    const transactions = await Transactions.find({});
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createTransaction = async (req, res) => {
  try {
    const modal = req.body;
    const transaction = await Transactions.create(modal);
    res.status(200).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const completeTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Transactions.findByIdAndUpdate(id, req.body);

    if (!data) {
      return res.status(404).json({ message: "Product not found" });
    }

    const updateData = await Transactions.findById(id);
    res.status(200).json(updateData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTransactions,
  createTransaction,
  completeTransaction,
};
