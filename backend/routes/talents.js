const router = require('express').Router();
const mongoose = require('mongoose');
const auth = require('../middleware/auth');
const Talent = require('../models/Talent');
const Inquiry = require('../models/Inquiry');

const escapeRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const pick = b => ({
  name: b.name, talentType: b.talentType, category: b.category,
  city: b.city, bio: b.bio, workLink: b.workLink || '', imageUrl: b.imageUrl || ''
});

// Public feed with filter + search
router.get('/', async (req, res) => {
  try {
    const { category, q } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (q && q.trim()) {
      const rx = new RegExp(escapeRegex(q.trim()), 'i');
      filter.$or = [{ name: rx }, { city: rx }];
    }
    res.json(await Talent.find(filter).sort({ createdAt: -1 }));
  } catch (e) { res.status(500).json({ message: 'Could not load artists' }); }
});

// Logged-in artist's own profile
router.get('/mine', auth, async (req, res) => {
  res.json(await Talent.findOne({ user: req.userId }));
});

// Create or update own profile
router.put('/mine', auth, async (req, res) => {
  try {
    const data = pick(req.body);
    const talent = await Talent.findOneAndUpdate(
      { user: req.userId }, { ...data, user: req.userId },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );
    res.json(talent);
  } catch (e) { res.status(400).json({ message: 'Please fill all required fields correctly' }); }
});

// Delete own profile (and its inquiries)
router.delete('/mine', auth, async (req, res) => {
  const talent = await Talent.findOneAndDelete({ user: req.userId });
  if (talent) await Inquiry.deleteMany({ talent: talent._id });
  res.json({ message: 'Listing deleted' });
});

// Send a booking inquiry to an artist (public)
router.post('/:id/inquiries', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Artist not found' });
    if (!(await Talent.exists({ _id: req.params.id }))) return res.status(404).json({ message: 'Artist not found' });
    const { senderName, senderEmail, eventDate, message } = req.body;
    if (!senderName || !senderEmail || !message) return res.status(400).json({ message: 'Name, email and message are required' });
    await Inquiry.create({ talent: req.params.id, senderName, senderEmail, eventDate, message });
    res.status(201).json({ message: 'Request sent' });
  } catch (e) { res.status(500).json({ message: 'Could not send request' }); }
});

module.exports = router;
