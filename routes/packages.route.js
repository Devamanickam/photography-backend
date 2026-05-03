const express = require("express");
const router = express.Router();

const {
  createPackages,
  getPackages,
} = require("../controllers/packages.controller");

router.post("/create-package", createPackages);
router.get("/", getPackages);

module.exports = router;
