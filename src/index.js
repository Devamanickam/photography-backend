const express = require("express");
const mongoose = require("mongoose");
const app = express();
const cors = require("cors");
const User = require("../modals/auth.model");
const Product = require("../modals/product.model");
const bcrypt = require("bcryptjs");
const bodyParser = require("body-parser");
const userRoute = require("../routes/user.route");
const galleryRoute = require("../routes/gallery.route");
const packagesRoute = require("../routes/packages.route");
const transactionsRoute = require("../routes/transactions.route");
const bookingsRoute = require("../routes/bookings.route");
const subscriptionRoute = require("../routes/subscription.route");
const userSubscription = require("../routes/userSubscription.route");

// middleware
app.use(express.json({ limit: "50mb" }));
// app.use(cors());
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(
  cors({
    origin: [
      "http://localhost:3006", // local
      "https://focus-on-me.vercel.app", // production
    ],
    credentials: true,
  }),
);
// app.use(
//   cors({
//     origin: "http://localhost:3006", // Allow requests from this origin
//     credentials: true, // Allow credentials (cookies, authorization headers)
//   })
// );
app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ extended: true, limit: "50mb" }));

app.get("/", (req, res) => {
  res.send("Hello from Photography API");
});

// Connect to MongoDB
mongoose
  .connect(
    "mongodb+srv://Devamanickam:devamanickam@backenddatabase.wsgew.mongodb.net/photographyBackend?retryWrites=true&w=majority&appName=BackendDatabase",
  )
  .then(() => {
    console.log("Connected to Database !");
    app.listen(5000, () => {
      console.log("Server is running on port 5000");
    });
  })
  .catch((error) => {
    console.log("Connection failed due to ", error);
  });

app.use("/user", userRoute);
app.use("/gallery", galleryRoute);
app.use("/packages", packagesRoute);
app.use("/transactions", transactionsRoute);
app.use("/bookings", bookingsRoute);
app.use("/subscription", subscriptionRoute);
app.use("/userSubscription", userSubscription);
