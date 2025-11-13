const express = require("express");
const router = express.Router();
const {
  handleCreateNewBook,
  handleReadBook,
  handleUpdateBook,
  handleDeleteBook,
  handleFilterBook,
} = require("../controllers/book");

// Render pages
router.get("/update", (req, res) => res.render("update"));
router.get("/delete", (req, res) => res.render("delete"));
router.get("/filter", (req, res) => { res.render("filter")});
router.get("/read", handleReadBook);

// Functional routes
router.post("/create", handleCreateNewBook);
router.post("/update", handleUpdateBook);
router.post("/delete", handleDeleteBook);
router.post("/filter", handleFilterBook);

module.exports = router;
