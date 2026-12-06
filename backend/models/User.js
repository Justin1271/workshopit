const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  nume: { type: String, required: true, trim: true },
  telefon: { type: String, default: '' },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  parola: { type: String, required: true },
  isAdmin: { type: Boolean, default: false },
})

module.exports = mongoose.model('User', userSchema)
