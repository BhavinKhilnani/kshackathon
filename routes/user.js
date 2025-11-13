const express = require("express");
const router = express.Router();
const { handleSignup, handleLogin, handleLogout } = require("../controllers/user");

router.get("/signup", (req, res) => res.render("signup"));
router.get("/login", (req, res) => res.render("login"));
router.get("/logout", handleLogout);

router.post("/signup", handleSignup);
router.post("/login", handleLogin);

module.exports = router;
