const express = require('express');
const router = express.Router();
const User = require('../models/User.js');
const jwt = require('jsonwebtoken');


router.post('/register', async (req, res) => {
    
  const { username, email, password } = req.req ? req.req.body : req.body;
  try {
    let userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      return res.status(400).json({ message: "Engineer account credentials already exist" });
    }
    const user = new User({ username, email, password });
    await user.save();

    res.status(201).json({
      success: true,
      message: "Site Engineer registered successfully"
    });
  } catch (error) {
    res.status(500).json({ message: "Server registry collision error", error: error.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.req ? req.req.body : req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid engineer credentials" });
    }
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid engineer credentials" });
    }
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      token,
      user: {
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Authentication line breakdown", error: error.message });
  }
});

module.exports = router;