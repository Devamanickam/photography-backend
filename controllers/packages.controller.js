const Packages = require("../modals/packages.modal");

const createPackages = async (req, res) => {
  try {
    const modal = req.body;
    const { title } = modal;
    const exist = await Packages.findOne({ title: title });
    if (exist) {
      return res.status(400).json({ message: "Package already exists!" });
    }
    const package = await Packages.create(modal);
    res.status(200).json(package);
    console.log("Packages - ", package);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPackages = async (req, res) => {
  try {
    const package = await Packages.find({});
    res.status(200).json(package);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPackages,
  getPackages,
};
