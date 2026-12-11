require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const seed = require('./seed');

if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
  console.error('Missing MONGO_URI or JWT_SECRET in environment (.env).');
  process.exit(1);
}

const app = express();
const origins = process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',').map(s => s.trim()) : true;
app.use(cors({ origin: origins }));
app.use(express.json());

app.get('/', (req, res) => res.json({ status: 'TalentTown API is running' }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/talents', require('./routes/talents'));
app.use('/api/inquiries', require('./routes/inquiries'));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');
    await seed();
    app.listen(PORT, () => console.log('Server running on port ' + PORT));
  })
  .catch(err => { console.error('MongoDB connection failed:', err.message); process.exit(1); });
