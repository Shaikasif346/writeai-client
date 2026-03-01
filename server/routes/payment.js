const router = require('express').Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

const PLANS = {
  pro: { credits: 500, price: 29900, name: 'Pro' },
  premium: { credits: 99999, price: 79900, name: 'Premium' }
};

// Simulate payment (add Razorpay/Stripe keys for real payments)
router.post('/upgrade', auth, async (req, res) => {
  try {
    const { plan } = req.body;
    if (!PLANS[plan]) return res.status(400).json({ message: 'Invalid plan' });

    const user = await User.findById(req.user._id);
    user.plan = plan;
    user.credits = PLANS[plan].credits;
    await user.save();

    res.json({ message: `Upgraded to ${PLANS[plan].name} successfully!`, user });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/plans', (req, res) => {
  res.json([
    { id: 'free', name: 'Free', price: 0, credits: 10, features: ['10 AI generations', 'All tools', 'Basic support'] },
    { id: 'pro', name: 'Pro', price: 299, credits: 500, features: ['500 AI generations', 'All tools', 'Priority support', 'History saved'] },
    { id: 'premium', name: 'Premium', price: 799, credits: 99999, features: ['Unlimited generations', 'All tools', '24/7 support', 'API access', 'Custom prompts'] }
  ]);
});

module.exports = router;
