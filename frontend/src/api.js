// api.js - SINGURUL fisier care stie de unde vin datele.
// Acum: localStorage. Mai tarziu: fetch() catre backend.
// Functiile sunt deja "async", ca sa nu trebuiasca sa schimbam componentele la backend.
const citeste = (cheie, implicit) => JSON.parse(localStorage.getItem(cheie)) || implicit
const salveaza = (cheie, val) => localStorage.setItem(cheie, JSON.stringify(val))

const vlogurileDemo = [
  { id: 1, titlu: 'Assesment Center Vlog IT #1', views: 200, likes: 100, likedBy: [], autor: 'demo@it.ro', tags: ['IT', 'Secventa'] },
  { id: 2, titlu: 'Evrika Vlog IT #2', views: 200, likes: 30, likedBy: [], autor: 'demo@it.ro', tags: ['IT'] },
  { id: 3, titlu: 'Raffa & Hampi vs Usain Bolt', views: 1000, likes: 300, likedBy: [], autor: 'demo@it.ro', tags: ['IT', 'Sport', 'Hampi'] },
]

const Api = {
  async getVlogs() { return citeste('vlogs', vlogurileDemo) },

  async addVlog(titlu, descriere, tags, autor) {
    const vlogs = await this.getVlogs()
    vlogs.push({ id: Date.now(), titlu, descriere, views: 0, likes: 0, likedBy: [], autor, tags })
    salveaza('vlogs', vlogs)
  },

  async toggleLike(id, email) {            // like <-> unlike
    const vlogs = await this.getVlogs()
    const vlog = vlogs.find((v) => v.id === id)
    if (vlog.likedBy.includes(email)) {
      vlog.likedBy = vlog.likedBy.filter((e) => e !== email)
      vlog.likes--
    } else {
      vlog.likedBy.push(email)
      vlog.likes++
    }
    salveaza('vlogs', vlogs)
  },

  async register(nume, telefon, email, parola) {
    const users = citeste('users', [])
    if (users.some((u) => u.email === email)) return false
    users.push({ nume, telefon, email, parola })
    salveaza('users', users)
    return true
  },

  async login(email, parola) {
    const user = citeste('users', []).find((u) => u.email === email && u.parola === parola)
    if (user) salveaza('user', user)
    return user || null
  },

  logout() { localStorage.removeItem('user') },
  getUser() { return citeste('user', null) },
}

export default Api
