import mongoose from "mongoose"; // ✅ ES6 import

const programSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['umrah', 'hajj'], 
    required: true 
  },
  roomType: {
    type: String,
    enum: ['single', 'double', 'triple', 'quad'],
    required: true
  },
  classType: {
    type: String,
    enum: ['economy', 'business', 'premium'],
    required: true
  },
  price: { type: Number, required: true }, // ✅ Number مش String
  duration: { type: String, required: true },
  hotel: { type: String, required: true },
  whatsapp: String,
  whatsappButtonText: String,
  images: [{ type: String }],
  image: String,
  highlights: {
    title: { type: String, default: 'مميزات البرنامج' },
    items: [{
      icon: String,
      title: String,
      description: String
    }]
  },
  isFeatured: { type: Boolean, default: false }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// ✅ Indexes محسّنة
programSchema.index({ type: 1, roomType: 1, classType: 1 });
programSchema.index({ isFeatured: 1 });
programSchema.index({ price: 1 }); // ✅ للبحث بالسعر

export const Program = mongoose.model("Program", programSchema); // ✅ PascalCase