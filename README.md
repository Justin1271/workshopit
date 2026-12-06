# Vlog IT

Aplicație web pentru publicarea și votarea vlogurilor, realizată pentru proba tehnică a departamentului de IT. Utilizatorii își creează un cont, postează vloguri (cu video și imagine), dau like celor care le plac și filtrează vlogurile după tag-uri. Cele mai apreciate trei vloguri apar în leaderboard.

## Tehnologii

- **Frontend:** React (Vite), React Router
- **Backend:** Node.js, Express
- **Baza de date:** MongoDB, cu Mongoose
- **Autentificare:** JWT, parole criptate cu bcryptjs
- **Upload de fișiere:** multer

## Cum rulezi aplicația

### Ce ai nevoie instalat

- Node.js
- MongoDB Community Server, pornit local pe portul implicit `27017`
- (opțional) MongoDB Compass, ca să vezi datele din baza de date

### 1. Backend

```
cd backend
npm install
```

Creează în folderul `backend` un fișier `.env` cu următorul conținut:

```
MONGO_URI=mongodb://127.0.0.1:27017/vlogit
JWT_SECRET=un_text_lung_ales_de_tine
PORT=5000
```

Pornește serverul:

```
node index.js
```

Trebuie să apară mesajele `MongoDB conectat` și `Server pornit pe portul 5000`.

### 2. Frontend

Într-un al doilea terminal:

```
cd frontend
npm install
npm run dev
```

Site-ul se deschide la `http://localhost:5173`. Adresa serverului este scrisă în `frontend/src/api.js`, în constanta `BASE`.

### 3. Cont de administrator

Orice cont nou este utilizator obișnuit. Pentru un admin, creează întâi contul normal, apoi în MongoDB Compass deschide baza `vlogit`, colecția `users`, și schimbă câmpul `isAdmin` în `true`. După aceea, autentifică-te din nou ca să primești un token cu noul rol.

## Structura proiectului

```
backend/
├── index.js            serverul Express și conexiunea la MongoDB
├── models/             User.js, Vlog.js (schemele bazei de date)
├── routes/             auth.js, vlogs.js (endpoint-urile)
└── middleware/         auth.js (verificarea token-ului)

frontend/src/
├── api.js              singurul fișier care comunică cu serverul
├── App.jsx             rutele și starea utilizatorului logat
├── components/         Navbar, Footer, VlogCard, VlogModal, PostModal
└── pages/              Home, Vlogs, Login, Register, Profile
```

## Task-uri completate

- **Homepage:** pagină de start cu ilustrațiile din design, responsive, cu fundal diferit pe desktop și pe mobil.
- **Header și footer:** navbar prezent pe toate paginile, stateful (Login și Register devin Profil și Logout după autentificare), cu link-ul paginii curente evidențiat. Pe mobil, link-urile se deschid dintr-un meniu cu trei linii. Footer cu contact și iconițele rețelelor sociale.
- **Register:** formular cu nume, telefon, email, parolă și confirmare parolă, cu mesaje de eroare. La succes, utilizatorul este redirecționat către login.
- **Login:** formular cu email și parolă. La succes se salvează token-ul și datele utilizatorului în `localStorage`, iar utilizatorul ajunge pe profil.
- **Authorization:** profilul și postarea de vloguri sunt accesibile doar utilizatorilor autentificați. Un utilizator își poate șterge doar propriile vloguri, iar adminul le poate șterge pe toate.
- **Profil:** card cu datele contului, grid cu vlogurile proprii și butonul „Create Post", care deschide un modal.
- **Adding new Vlog:** modal cu nume, descriere și tag-uri.
- **Leaderboard:** secțiunea „Most liked" cu primele trei vloguri după numărul de like-uri.
- **Liking Vlogs:** like și unlike, cu aspect schimbat al butonului și numărul de like-uri actualizat. Valoarea rămâne salvată după refresh.
- **Filtering Vlogs:** meniul Filters cu căutare în tag-uri, selecție multiplă și buton de resetare. Filtrarea folosește logica SAU. Există și o bară de căutare după titlul vlogului.
- **Vizualizare vlog:** modal cu video, titlu, like-uri, vizualizări, data, tag-uri și descriere. Numărul de vizualizări crește la deschidere.

### Bonusuri

- Doar adminul poate șterge orice postare.
- Utilizatorul își poate șterge propriile postări.
- Upload de video și de imagine placeholder, cu validarea tipului de fișier.

## Cum am abordat implementarea

### Baza de date

Două colecții. `User` are nume, telefon, email unic, parola criptată și câmpul `isAdmin`. `Vlog` are titlu, descriere, tag-uri, autor (referință la utilizator), lista utilizatorilor care au dat like, numărul de vizualizări și căile către video și imagine. Numărul de like-uri este lungimea listei de likes, deci un utilizator nu poate vota de două ori același vlog.

### Autentificare și autorizare

La register, parola este criptată cu bcryptjs înainte de salvare. La login, serverul compară parola și returnează un JWT valabil 7 zile, care conține id-ul și rolul utilizatorului. Middleware-ul `auth` verifică token-ul din antetul `Authorization: Bearer ...` și blochează cererea cu 401 dacă lipsește. Pentru ștergere, serverul verifică dacă utilizatorul este autorul vlogului sau admin și altfel răspunde cu 403. La parolă sau email greșit, mesajul este același, ca să nu se poată afla ce conturi există.

### Endpoint-uri

| Metodă | Adresă | Descriere |
|---|---|---|
| POST | `/api/auth/register` | creează un cont |
| POST | `/api/auth/login` | returnează token și datele utilizatorului |
| GET | `/api/vlogs` | lista de vloguri, cu filtre `tags`, `q` și `autor` |
| GET | `/api/vlogs/top` | primele 3 vloguri după like-uri |
| GET | `/api/vlogs/tags` | toate tag-urile existente |
| POST | `/api/vlogs` | creează un vlog (cu upload), cere login |
| PUT | `/api/vlogs/:id` | editează un vlog, doar autorul |
| DELETE | `/api/vlogs/:id` | șterge un vlog, autorul sau adminul |
| POST | `/api/vlogs/:id/like` | like sau unlike, cere login |
| POST | `/api/vlogs/:id/view` | crește numărul de vizualizări |

Serverul folosește coduri de status HTTP potrivite: 201 la creare, 400 la date lipsă, 401 fără autentificare, 403 fără permisiune, 404 dacă resursa nu există, 409 la email deja folosit.

### Filtrarea după tag-uri

Frontend-ul trimite tag-urile bifate către server, iar serverul le caută cu operatorul `$in` din MongoDB, adică un vlog este returnat dacă are cel puțin unul dintre ele.

### Frontend

Toată comunicarea cu serverul este în `api.js`, iar componentele cer datele doar de acolo. Starea utilizatorului logat este ținută în `App.jsx` cu `useState` și este transmisă mai departe prin props, ceea ce face ca navbar-ul să se schimbe automat după login și logout. Meniul de mobil folosește o variabilă `isOpen`, care adaugă sau scoate o clasă CSS. Fișierele (video, imagine) sunt trimise ca `FormData` și primite pe server de `multer`.

## Ce nu este implementat

- Forgot password
- Autentificare cu Google
- Editarea vlogurilor din interfață (ruta `PUT` există în backend)
- Drag & drop la upload (se poate alege fișierul din fereastra de selecție)

## Ce am învățat

Am lucrat pentru prima data cu React, Node, si MongoDB. Am invatat sa creez o parte din backend-ul unui site si sa il fac sa comunice cu
frontend-ul. In plus, m-am familiarizat atat cu github-ul, cat si cu modul in care trebuie sa colaborezi cu mentorul pentru a duce la final
un task. Per total, mi-am format o imagine de ansamblu mult mai concreta despre ce presupune crearea unui site.
