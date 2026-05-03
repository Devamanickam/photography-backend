const express = require("express");
const router = express.Router();

const {
  createGallery,
  getGallery,
  updateGallery,
} = require("../controllers/gallery.controller");

router.post("/createGallery", createGallery);
router.get("/", getGallery);
router.put("/:userId", updateGallery);

module.exports = router;
