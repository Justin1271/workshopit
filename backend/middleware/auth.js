const jwt = require('jsonwebtoken')

function citesteToken(req) {
  const header = req.headers.authorization || ''
  return header.startsWith('Bearer ') ? header.slice(7) : null
}

function auth(req, res, next) {
  const token = citesteToken(req)
  if (!token) return res.status(401).json({ mesaj: 'Trebuie sa fii logat.' })
  try {
    const date = jwt.verify(token, process.env.JWT_SECRET)
    req.user = { id: date.id, isAdmin: date.isAdmin }
    next()
  } catch {
    res.status(401).json({ mesaj: 'Token invalid sau expirat.' })
  }
}

function authOptional(req, res, next) {
  const token = citesteToken(req)
  if (token) {
    try {
      const date = jwt.verify(token, process.env.JWT_SECRET)
      req.user = { id: date.id, isAdmin: date.isAdmin }
    } catch {
      req.user = null
    }
  }
  next()
}

module.exports = { auth, authOptional }
