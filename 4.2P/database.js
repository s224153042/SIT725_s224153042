const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');

const lollySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
  flavour: { type: String, required: true, trim: true, maxlength: 80 },
  price: { type: Number, required: true, min: 0.01, max: 1000 },
  bagWeight: { type: Number, required: true, min: 1, max: 10000,
    validate: { validator: Number.isInteger, message: 'Bag weight must be whole grams.' } },
  image: { type: String, required: true, enum: [
    'images/jelly-beans.jpg', 'images/strawberries-and-cream.jpg', 'images/snakes.jpg', 'images/red-frogs.jpg'
  ] },
  description: { type: String, required: true, trim: true, maxlength: 500 }
}, { timestamps: true });

const Lolly = mongoose.model('Lolly', lollySchema);
const connectDatabase = () => mongoose.connect(
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/oz_lolly_shop',
  { serverSelectionTimeoutMS: 5000 }
);
module.exports = { mongoose, Lolly, connectDatabase };
