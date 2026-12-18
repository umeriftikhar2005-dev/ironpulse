const mongoose = require('mongoose');

// Healthcare directory entry. Prepared for the future appointment-booking feature;
// the current Medical Guidance page only shows specialist categories.
const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specialty: {
      type: String,
      enum: ['Orthopedic Specialist', 'Physiotherapist', 'Sports Medicine Physician', 'Cardiologist', 'Dermatologist', 'Nutritionist / Dietitian'],
      required: true,
    },
    qualifications: String,
    hospital: String,
    city: String,
    phone: String,
    email: String,
    availableDays: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Doctor', doctorSchema);
