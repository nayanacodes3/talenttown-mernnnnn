const mongoose = require('mongoose');
module.exports = mongoose.model('Talent', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  name: { type: String, required: true, trim: true },
  talentType: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ['Music', 'Visual Arts', 'Dance', 'Comedy'] },
  city: { type: String, required: true, trim: true },
  bio: { type: String, required: true, trim: true, maxlength: 500 },
  workLink: { type: String, default: '', trim: true },
  imageUrl: { type: String, default: '', trim: true }
}, { timestamps: true }));
