const mongoose = require('mongoose')

const vlogSchema = new mongoose.Schema(
  {
    titlu: { type: String, required: true, trim: true },
    descriere: { type: String, default: '' },
    tags: [{ type: String, trim: true }],
    autor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    views: { type: Number, default: 0 },
    videoUrl: { type: String, default: '' },
    imagineUrl: { type: String, default: '' },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Vlog', vlogSchema)
