const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

const router = express.Router()

router.post('/register', async (req, res) => {
  try {
    const { nume, telefon, email, parola } = req.body
    if (!nume || !email || !parola) {
      return res.status(400).json({ mesaj: 'Completeaza toate campurile obligatorii.' })
    }
    const existent = await User.findOne({ email: email.toLowerCase() })
    if (existent) return res.status(409).json({ mesaj: 'Exista deja un cont cu acest email.' })

    const parolaCriptata = await bcrypt.hash(parola, 10)
    await User.create({ nume, telefon, email, parola: parolaCriptata })
    res.status(201).json({ mesaj: 'Cont creat.' })
  } catch (err) {
    res.status(500).json({ mesaj: 'Eroare de server.' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, parola } = req.body
    const user = await User.findOne({ email: (email || '').toLowerCase() })
    if (!user) return res.status(401).json({ mesaj: 'Email sau parola gresite.' })

    const corecta = await bcrypt.compare(parola || '', user.parola)
    if (!corecta) return res.status(401).json({ mesaj: 'Email sau parola gresite.' })

    const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    })
    res.json({
      token,
      user: { id: user._id, nume: user.nume, email: user.email, telefon: user.telefon, isAdmin: user.isAdmin },
    })
  } catch (err) {
    res.status(500).json({ mesaj: 'Eroare de server.' })
  }
})

module.exports = router
