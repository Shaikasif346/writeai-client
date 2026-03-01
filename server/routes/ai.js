const router = require('express').Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Generation = require('../models/Generation');

async function callGroq(prompt) {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'llama3-8b-8192',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1024
    })
  });
  const data = await response.json();
  return data.choices[0].message.content;
}

const CREDITS_PER_TOOL = { blog: 3, code: 2, email: 1, social: 1 };

const PROMPTS = {
  blog: (input) => `Write a detailed, engaging blog post about: "${input}". Include an introduction, 3-4 main sections with subheadings, and a conclusion. Make it SEO-friendly and around 500 words.`,
  code: (input) => `Generate clean, well-commented code for: "${input}". Include explanation of what the code does and how to use it.`,
  email: (input) => `Write a professional email for: "${input}". Include subject line, greeting, body, and sign-off. Make it clear and concise.`,
  social: (input) => `Write 3 engaging social media posts (LinkedIn, Twitter, Instagram) about: "${input}". Include relevant hashtags for each platform.`
};

router.post('/generate', auth, async (req, res) => {
  try {
    const { tool, prompt } = req.body;
    if (!tool || !prompt) return res.status(400).json({ message: 'Tool and prompt required' });

    const creditsNeeded = CREDITS_PER_TOOL[tool] || 1;
    const user = await User.findById(req.user._id);

    if (user.plan === 'free' && user.credits < creditsNeeded)
      return res.status(403).json({ message: 'Not enough credits! Upgrade to Pro for unlimited access.' });

    const output = await callGroq(PROMPTS[tool](prompt));

    if (user.plan === 'free') user.credits -= creditsNeeded;
    user.totalGenerations += 1;
    await user.save();

    await Generation.create({ user: user._id, tool, prompt, output, creditsUsed: creditsNeeded });

    res.json({ output, creditsLeft: user.credits, plan: user.plan });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'AI generation failed. Please try again.' });
  }
});

router.get('/history', auth, async (req, res) => {
  try {
    const history = await Generation.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(20);
    res.json(history);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
