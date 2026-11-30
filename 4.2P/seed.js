const { mongoose, Lolly, connectDatabase } = require('./database');
const samples = [
  {
    name: 'Jelly Beans', flavour: 'Mixed fruit', price: 3.50, bagWeight: 100,
    image: 'images/jelly-beans.jpg',
    description: 'Fruity jelly beans, perfect for sharing or enjoying a handful yourself.'
  },
  {
    name: 'Strawberries & Cream', flavour: 'Strawberry and vanilla', price: 4.00, bagWeight: 150,
    image: 'images/strawberries-and-cream.jpg',
    description: 'A classic mix of sweet strawberry and creamy vanilla flavours for your lolly bag.'
  },
  {
    name: 'Jelly Snakes', flavour: 'Mixed fruit', price: 4.50, bagWeight: 200,
    image: 'images/snakes.jpg',
    description: 'Soft, chewy jelly snakes in fruity flavours, an Australian lolly-shop favourite.'
  }
];
async function seed() {
  try {
    await connectDatabase();
    for (const sample of samples) {
      // Re-running the seed keeps existing products and does not duplicate samples.
      if (!(await Lolly.exists({ name: sample.name }))) await Lolly.create(sample);
    }
    console.log('Sample lollies ready in ' + mongoose.connection.name + '.lollies');
  } finally {
    await mongoose.disconnect();
  }
}
seed().catch(error => { console.error('Seeding failed:', error.message); process.exitCode = 1; });
