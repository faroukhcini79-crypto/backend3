const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    nameAr: {
      type: String,
      default: '',
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    duration: {
      type: Number,       // minutes
      default: 30,
    },
    category: {
      type: String,
      enum: ['hair', 'beard', 'kids', 'skin', 'color', 'other'],
      default: 'hair',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);