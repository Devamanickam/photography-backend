const express = require("express");
const router = express.Router();

const {
  signin,
  signup,
  getUser,
  updateUser,
} = require("../controllers/user.controller");

router.post("/signin", signin);
router.post("/signup", signup);
router.get("/", getUser);
router.put("/:id", updateUser);
module.exports = router;
