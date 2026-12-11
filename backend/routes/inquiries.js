const router = require('express').Router();
const auth = require('../middleware/auth');
const Talent = require('../models/Talent');
const Inquiry = require('../models/Inquiry');

// Inquiries received by the logged-in artist
router.get('/mine', auth, async (req, res) => {
  const talent = await Talent.findOne({ user: req.userId });
  if (!talent) return res.json([]);
  res.json(await Inquiry.find({ talent: talent._id }).sort({ createdAt: -1 }));
});

module.exports = router;
