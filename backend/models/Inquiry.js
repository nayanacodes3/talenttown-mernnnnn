const mongoose = require('mongoose');
module.exports = mongoose.model('Inquiry', new mongoose.Schema({
  talent: { type: mongoose.Schema.Types.ObjectId, ref: 'Talent', required: true },
  senderName: { type: String, required: true, trim: true },
  senderEmail: { type: String, required: true, trim: true },
  eventDate: { type: String, default: '' },
  message: { type: String, required: true, trim: true, maxlength: 1000 }
}, { timestamps: true }));
