# 🇬🇧 EnglishFun

> *Impara l’inglese divertendoti – Un progetto full-stack realizzato con HTML, CSS, JavaScript e Node.js*

---

## 🎯 Descrizione

**EnglishFun** è un sito interattivo che permette di esercitarsi con l’inglese attraverso quiz di grammatica e vocabolario.  
L’obiettivo è rendere l’apprendimento leggero e divertente, come un piccolo gioco da fare ogni giorno.

Gli utenti possono registrarsi, scegliere il livello di difficoltà e sfidare se stessi o gli amici in una classifica generale.

---

## 🚀 Obiettivi del progetto

Durante lo sviluppo ho voluto dimostrare di saper realizzare un’applicazione **full-stack completa**, curando sia la parte visiva che quella logica:

- ✅ Gestione **frontend** con HTML, CSS e JavaScript puro  
- ✅ **Backend** con Node.js ed Express  
- ✅ **Database** MongoDB Atlas  
- ✅ **Autenticazione** con sessioni e cookie  
- ✅ **Persistenza dati** utenti e punteggi  
- ✅ UX/UI semplice, chiara e usabile anche su mobile  

---

## 🧩 Funzionalità principali

- 👤 **Registrazione / Login / Logout**
- 🔒 **Sessione utente persistente** (salvata su Mongo)
- 🧠 **Quiz casuali per livello** (Beginner, Intermediate, Advanced)
- 🕹️ **Contatore automatico** e passaggio fluido tra domande
- 🏆 **Classifica globale e tra amici**
- 🤝 **“Invita un amico”** per confrontare i punteggi
- 👁️ **Mostra/Nascondi password** con iconcina dinamica
- 💾 **Seed automatico** delle domande nel database
- 🎨 **Interfaccia responsive e curata nei dettagli**

---

## ⚙️ Stack Tecnico

**Frontend:**  
`HTML5 · CSS3 · JavaScript (Fetch API) · Live Server`

**Backend:**  
`Node.js · Express.js · MongoDB Atlas · Mongoose`  
`express-session · connect-mongo · bcrypt`

---

## 🛠️ Installazione e Setup

1 Clona il progetto
```bash
git clone https://github.com/GiuseppeValguarnera/englishfun.git
cd englishfun

2 Crea il file .env dentro la cartella /server
MONGO_URL=mongodb+srv://<USER>:<PASS>@cluster.mongodb.net/englishfun?retryWrites=true&w=majority
SESSION_SECRET=qualcosa_di_segretissimo
PORT=3000
CLIENT_ORIGIN=http://127.0.0.1:5500


🔑 Se la password del database contiene caratteri speciali (@ # ! $ %), ricordati di URL-codificarli
Esempio: @ → %40 , # → %23

3️⃣ Installa le dipendenze e popola il database
cd server
npm install
npm run seed

4️⃣ Avvia il backend
npm run dev


Il server sarà attivo su http://localhost:3000

5️⃣ Avvia il frontend

Apri client/index.html con Live Server
👉 URL: http://127.0.0.1:5500/client/index.html

🧠 Struttura del progetto
EnglishFun/
│
├── client/                → Frontend (HTML, CSS, JS)
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── quiz.html
│   ├── js/
│   └── css/
│
└── server/                → Backend Node/Express
    ├── server.js
    ├── .env
    ├── src/
    │   ├── app.js
    │   ├── models/
    │   ├── routes/
    │   └── middleware/
    ├── seed.js
    └── package.json

💡 Idee Future

🔈 Aggiungere audio e pronuncia alle domande

📱 Migliorare la versione mobile con stile “app”

👑 Modalità competitiva con timer e bonus

🌍 Espandere ad altre lingue (giapponese, spagnolo, ecc.)

🙋‍♂️ Autore

Giuseppe Valguarnera
Capstone Project – Epicode / Picode
Unisce due passioni: la programmazione e le lingue.

📧 valguarnera.giuseppe93@gmail.com

“Ciao a tutti, sono Giuseppe Valguarnera e vi presento EnglishFun,
un progetto nato per imparare l’inglese divertendosi.

Spesso studiare l’inglese può essere noioso, quindi ho pensato a un piccolo sito che trasformasse l’apprendimento in un gioco: quiz veloci, punteggi, classifiche e sfide tra amici.

Tecnicamente è un progetto full-stack sviluppato con HTML, CSS e JavaScript per il frontend, e Node.js + Express + MongoDB Atlas per il backend.
Gli utenti possono registrarsi, accedere, scegliere il livello di difficoltà e giocare subito, mentre i punteggi vengono salvati in un database remoto.

Questo progetto mostra le competenze che ho sviluppato: gestione delle sessioni, autenticazione, chiamate API, e un’interfaccia chiara e piacevole.

In futuro mi piacerebbe aggiungere audio e pronuncia, rendendolo una sorta di Duolingo minimal fatto interamente da me.

EnglishFun è il mio modo di dimostrare che si può imparare e divertirsi allo stesso tempo.
Grazie!” 


 Licenza

Questo progetto è a scopo educativo. Puoi liberamente studiarlo, modificarlo o migliorarlo.