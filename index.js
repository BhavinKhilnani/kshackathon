const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const path = require("path");

const { restrictToLoggedinUserOnly, checkAuth } = require("./middlewares/auth");

// Routers
const bookRouter = require("./routes/book");
const userRouter = require("./routes/user");

const app = express();

// MongoDB connect
mongoose
  .connect("mongodb://127.0.0.1:27017/bookstore")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// Routes
app.use("/books", restrictToLoggedinUserOnly, bookRouter);
app.use("/", userRouter);

// Home
app.get("/", checkAuth, (req, res) => {
  res.render("home", { user: req.user, result: [] });
});

const PORT = 8000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
