const router = require('express').Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Generation = require('../models/Generation');

router.get('/dashboard', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    const recentGenerations = await Generation.find({ user: req.user._id })
      .sort({ createdAt: -1 }).limit(5);
    res.json({ user, recentGenerations });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
