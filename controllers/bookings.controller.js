const Bookings = require("../modals/bookings.modal");

const createBooking = async (req, res) => {
  try {
    const modal = req.body;
    const newBooking = await Bookings.create(modal);
    res.status(200).json(newBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookings = async (req, res) => {
  try {
    const bookings = await Bookings.find({});
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// const updateBooking = async (req, res) => {
//   try {
//     const { clientID } = req.params;
//     const booking = await Bookings.updateMany(clientID, req.body);
//     console.log(clientID);
//     if (!booking) {
//       return res.status(404).json({ message: "Client is not found" });
//     }

//     const updatedBooking = await Bookings.find(clientID);
//     res.status(200).json(updatedBooking);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

const updateBooking = async (req, res) => {
  try {
    const { photographerAvatar } = req.params;

    const booking = await Bookings.updateMany(
      { photographerAvatar: photographerAvatar },
      { $set: req.body },
      {
        runValidators: true,
      }
    );

    if (booking.modifiedCount === 0) {
      return res.status(404).json({ message: "No matching records found" });
    }

    res.status(200).json({
      message: "Bookings updated successfully",
      modifiedCount: booking.modifiedCount,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update booking",
      error: error.message,
    });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Bookings.findByIdAndUpdate(id, req.body);

    if (!data) {
      return res.status(404).json({ message: "Unable cancel booking" });
    }

    const updateData = await Bookings.findById(id);
    res.status(200).json(updateData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getBookings,
  updateBooking,
  cancelBooking,
};
