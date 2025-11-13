const User = require("../models/user");
const { v4: uuidv4 } = require("uuid");
const { setUser } = require("../service/auth");

async function handleSignup(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).send("All fields required");

  const existing = await User.findOne({ email });
  if (existing) return res.status(400).send("User already exists");

  // NOTE: passwords stored as plain text as per request (no bcrypt)
  const user = await User.create({ name, email, password });

  const sessionId = uuidv4();
  setUser(sessionId, user);
  res.cookie("uid", sessionId);
  return res.redirect("/");
}

async function handleLogin(req, res) {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).send("All fields required");

  const user = await User.findOne({ email: email,password :password });
  if (!user) return res.status(400).send("Invalid email or password");

  

  const sessionId = uuidv4();
  setUser(sessionId, user);
  res.cookie("uid", sessionId);
  return res.redirect("/");
}

function handleLogout(req, res) {
  res.clearCookie("uid");
  res.redirect("/login");
}

module.exports = { handleSignup, handleLogin, handleLogout };
