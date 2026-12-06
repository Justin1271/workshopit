const BASE = 'http://localhost:5000'

const citesteToken = () => localStorage.getItem('token')

async function cere(cale, optiuni = {}) {
  const headers = { ...(optiuni.headers || {}) }
  const token = citesteToken()
  if (token) headers.Authorization = 'Bearer ' + token

  const raspuns = await fetch(BASE + '/api' + cale, { ...optiuni, headers })
  const date = await raspuns.json().catch(() => ({}))
  if (!raspuns.ok) throw new Error(date.mesaj || 'A aparut o eroare.')
  return date
}

const Api = {
  async register(nume, telefon, email, parola) {
    return cere('/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nume, telefon, email, parola }),
    })
  },

  async login(email, parola) {
    const date = await cere('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, parola }),
    })
    localStorage.setItem('token', date.token)
    localStorage.setItem('user', JSON.stringify(date.user))
    return date.user
  },

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  getUser() {
    return JSON.parse(localStorage.getItem('user')) || null
  },

  async getVlogs({ tags = [], q = '', autor = '' } = {}) {
    const params = new URLSearchParams()
    if (tags.length) params.set('tags', tags.join(','))
    if (q) params.set('q', q)
    if (autor) params.set('autor', autor)
    return cere('/vlogs?' + params.toString())
  },

  async getTop() {
    return cere('/vlogs/top')
  },

  async getTags() {
    return cere('/vlogs/tags')
  },

  async addVlog(formData) {
    return cere('/vlogs', { method: 'POST', body: formData })
  },

  async deleteVlog(id) {
    return cere('/vlogs/' + id, { method: 'DELETE' })
  },

  async toggleLike(id) {
    return cere('/vlogs/' + id + '/like', { method: 'POST' })
  },

  async addView(id) {
    return cere('/vlogs/' + id + '/view', { method: 'POST' })
  },

  fisier(cale) {
    return cale ? BASE + cale : ''
  },
}

export default Api
