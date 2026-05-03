const Gallery = require("../modals/gallery.modal");

const createGallery = async (req, res) => {
  try {
    const modal = req.body;
    const newGallery = await Gallery.create(modal);
    console.log("Gallery Imgs - ", newGallery);
    res.status(200).json(newGallery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getGallery = async (req, res) => {
  try {
    const gallery = await Gallery.find({});
    res.status(200).json(gallery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateGallery = async (req, res) => {
  try {
    const { userId } = req.params;
    const { userAvatar } = req.body;

    const updatedData = await Gallery.updateMany(
      { userId: userId },
      { $set: { userAvatar: userAvatar } }
    );

    if (!updatedData) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(updatedData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createGallery,
  getGallery,
  updateGallery,
};
