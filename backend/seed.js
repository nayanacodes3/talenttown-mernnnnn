const Talent = require('./models/Talent');
const img = s => `https://picsum.photos/seed/${s}/600/400`;

const sample = [
  { name: 'Aarav Menon', talentType: 'Acoustic guitarist & singer', category: 'Music', city: 'Mumbai', bio: 'Indie folk songs and soulful covers for cafes, weddings and college fests. Over 200 live shows.', workLink: 'https://www.youtube.com/', imageUrl: img('guitar') },
  { name: 'Meera Iyer', talentType: 'Carnatic vocalist', category: 'Music', city: 'Chennai', bio: 'Trained classical vocalist blending Carnatic and light fusion. Available for concerts and cultural events.', workLink: 'https://www.youtube.com/', imageUrl: img('vocalist') },
  { name: 'Kabir Sandhu', talentType: 'Mural & canvas painter', category: 'Visual Arts', city: 'Delhi', bio: 'Colourful street murals and custom canvases that turn blank walls into stories. Cafes and studios welcome.', workLink: 'https://www.instagram.com/', imageUrl: img('mural') },
  { name: 'Riya Das', talentType: 'Watercolour illustrator', category: 'Visual Arts', city: 'Kolkata', bio: 'Soft watercolour portraits and city sketches. Live sketching available at events and exhibitions.', workLink: 'https://www.instagram.com/', imageUrl: img('watercolor') },
  { name: 'Tanvi Kulkarni', talentType: 'Kathak dancer', category: 'Dance', city: 'Pune', bio: 'Kathak performer and teacher with 10 years on stage. Solo performances and workshops for all ages.', workLink: 'https://www.youtube.com/', imageUrl: img('kathak') },
  { name: 'The Rhythm Rebels', talentType: 'Hip-hop dance crew', category: 'Dance', city: 'Hyderabad', bio: 'Five-member street dance crew. High-energy shows for college fests, corporate events and flash mobs.', workLink: 'https://www.instagram.com/', imageUrl: img('hiphop') },
  { name: 'Vikram Nair', talentType: 'Stand-up comedian', category: 'Comedy', city: 'Mumbai', bio: 'Observational comedy about hostel life, traffic and family WhatsApp groups. Clean sets of 10 to 45 minutes.', workLink: 'https://www.youtube.com/', imageUrl: img('standup') },
  { name: 'Sana Qureshi', talentType: 'Improv & sketch comic', category: 'Comedy', city: 'Jaipur', bio: 'Quick-witted improv performer who loves audience interaction. Great for open mics and private parties.', workLink: 'https://www.instagram.com/', imageUrl: img('improv') }
];

module.exports = async () => {
  if ((await Talent.countDocuments()) === 0) {
    await Talent.insertMany(sample);
    console.log('Database was empty: added ' + sample.length + ' sample artists');
  }
};
