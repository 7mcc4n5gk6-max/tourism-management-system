const mongoose = require('mongoose');

const tourSchema = new mongoose.Schema({
  title:        { type: String, required: true },
  description:  { type: String, required: true },
  price:        { type: Number, required: true },
  duration:     { type: String, required: true },
  location:     { type: String, required: true },
  maxGroupSize: { type: Number, required: true },
  image:        { type: String },
  rating:       { type: Number, default: 0 },
  available:    { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Tour', tourSchema);