const express = require('express')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const Vlog = require('../models/Vlog')
const { auth, authOptional } = require('../middleware/auth')

const router = express.Router()

const folder = path.join(__dirname, '..', 'uploads')
fs.mkdirSync(folder, { recursive: true })

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, folder),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + Math.round(Math.random() * 1e6) + path.extname(file.originalname)),
})

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const okVideo = file.fieldname === 'video' && file.mimetype.startsWith('video/')
    const okImagine = file.fieldname === 'imagine' && file.mimetype.startsWith('image/')
    cb(null, okVideo || okImagine)
  },
})

function formateaza(vlog, userId) {
  return {
    id: vlog._id,
    titlu: vlog.titlu,
    descriere: vlog.descriere,
    tags: vlog.tags,
    autor: vlog.autor && vlog.autor.nume ? vlog.autor.nume : '',
    autorId: vlog.autor && vlog.autor._id ? vlog.autor._id : vlog.autor,
    likes: vlog.likes.length,
    liked: userId ? vlog.likes.some((l) => String(l) === String(userId)) : false,
    views: vlog.views,
    videoUrl: vlog.videoUrl,
    imagineUrl: vlog.imagineUrl,
    createdAt: vlog.createdAt,
  }
}

router.get('/tags', async (req, res) => {
  try {
    const tags = await Vlog.distinct('tags')
    res.json(tags.sort())
  } catch (err) {
    res.status(500).json({ mesaj: 'Eroare de server.' })
  }
})

router.get('/top', authOptional, async (req, res) => {
  try {
    const vlogs = await Vlog.find().populate('autor', 'nume')
    const userId = req.user ? req.user.id : null
    const top = vlogs
      .map((v) => formateaza(v, userId))
      .sort((a, b) => b.likes - a.likes)
      .slice(0, 3)
    res.json(top)
  } catch (err) {
    res.status(500).json({ mesaj: 'Eroare de server.' })
  }
})

router.get('/', authOptional, async (req, res) => {
  try {
    const filtru = {}
    if (req.query.tags) {
      filtru.tags = { $in: req.query.tags.split(',') }
    }
    if (req.query.q) {
      filtru.titlu = { $regex: req.query.q, $options: 'i' }
    }
    if (req.query.autor) {
      filtru.autor = req.query.autor
    }
    const vlogs = await Vlog.find(filtru).sort({ createdAt: -1 }).populate('autor', 'nume')
    const userId = req.user ? req.user.id : null
    res.json(vlogs.map((v) => formateaza(v, userId)))
  } catch (err) {
    res.status(500).json({ mesaj: 'Eroare de server.' })
  }
})

router.post(
  '/',
  auth,
  upload.fields([{ name: 'video', maxCount: 1 }, { name: 'imagine', maxCount: 1 }]),
  async (req, res) => {
    try {
      const { titlu, descriere, tags } = req.body || {}
      if (!titlu) return res.status(400).json({ mesaj: 'Titlul este obligatoriu.' })

      const video = req.files && req.files.video ? req.files.video[0] : null
      const imagine = req.files && req.files.imagine ? req.files.imagine[0] : null

      const vlog = await Vlog.create({
        titlu,
        descriere,
        tags: tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
        autor: req.user.id,
        videoUrl: video ? '/uploads/' + video.filename : '',
        imagineUrl: imagine ? '/uploads/' + imagine.filename : '',
      })
      res.status(201).json(formateaza(vlog, req.user.id))
    } catch (err) {
      res.status(500).json({ mesaj: 'Eroare de server.' })
    }
  }
)

router.put('/:id', auth, async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id)
    if (!vlog) return res.status(404).json({ mesaj: 'Vlogul nu exista.' })
    if (String(vlog.autor) !== String(req.user.id)) {
      return res.status(403).json({ mesaj: 'Nu poti edita vlogul altcuiva.' })
    }
    const { titlu, descriere, tags } = req.body || {}
    if (titlu) vlog.titlu = titlu
    if (descriere !== undefined) vlog.descriere = descriere
    if (tags !== undefined) vlog.tags = Array.isArray(tags) ? tags : String(tags).split(',').map((t) => t.trim()).filter(Boolean)
    await vlog.save()
    res.json(formateaza(vlog, req.user.id))
  } catch (err) {
    res.status(500).json({ mesaj: 'Eroare de server.' })
  }
})

router.delete('/:id', auth, async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id)
    if (!vlog) return res.status(404).json({ mesaj: 'Vlogul nu exista.' })
    const esteAutor = String(vlog.autor) === String(req.user.id)
    if (!esteAutor && !req.user.isAdmin) {
      return res.status(403).json({ mesaj: 'Nu ai voie sa stergi acest vlog.' })
    }
    await vlog.deleteOne()
    res.json({ mesaj: 'Vlog sters.' })
  } catch (err) {
    res.status(500).json({ mesaj: 'Eroare de server.' })
  }
})

router.post('/:id/like', auth, async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id)
    if (!vlog) return res.status(404).json({ mesaj: 'Vlogul nu exista.' })

    const deja = vlog.likes.some((l) => String(l) === String(req.user.id))
    if (deja) {
      vlog.likes = vlog.likes.filter((l) => String(l) !== String(req.user.id))
    } else {
      vlog.likes.push(req.user.id)
    }
    await vlog.save()
    res.json({ likes: vlog.likes.length, liked: !deja })
  } catch (err) {
    res.status(500).json({ mesaj: 'Eroare de server.' })
  }
})

router.post('/:id/view', async (req, res) => {
  try {
    const vlog = await Vlog.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true })
    if (!vlog) return res.status(404).json({ mesaj: 'Vlogul nu exista.' })
    res.json({ views: vlog.views })
  } catch (err) {
    res.status(500).json({ mesaj: 'Eroare de server.' })
  }
})

module.exports = router
