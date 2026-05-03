const User = require("../modals/auth.model.js");
const bcrypt = require("bcryptjs");

const signup = async (req, res) => {
  console.log("SignUp Backend");

  try {
    const modal = req.body;
    const { email } = modal;

    const exist = await User.findOne({ email: email });
    if (exist) {
      return res.status(400).json({ message: "User already exists!" });
    }

    // // Hash the password
    // const hashedPassword = await bcrypt.hash(password, 10);
    // modal.password = hashedPassword;

    // // Create the user
    const newUser = await User.create(modal);
    console.log("Auth :- ", newUser);

    res.status(200).json(newUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUser = async (req, res) => {
  try {
    const user = await User.find({});
    console.log("Backend- ", user);
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const signin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email, password });
    if (!user) {
      return res.status(404).json({ message: "User does not exist" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await User.findByIdAndUpdate(id, req.body);

    if (!data) {
      return res.status(404).json({ message: "User not found" });
    }

    const updateUser = await User.findById(id);
    res.status(200).json(updateUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  signin,
  signup,
  getUser,
  updateUser,
};
