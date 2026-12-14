# Portale Permessi — Applicazione Web Full-Stack

Applicazione web per la gestione aziendale di ferie, assenze e permessi, con autenticazione tramite JWT e controllo degli accessi basato sui ruoli (**Dipendente** e **Responsabile**).

---

## 1. Cosa fa l'applicazione

* **Autenticazione e Registrazione:** Gli utenti possono creare un nuovo account (scegliendo il proprio ruolo) ed effettuare il login tramite email e password (cifrata con `bcrypt`).
* **Area Dipendente:**
  * Visualizza il riepilogo numerico delle proprie richieste (*Totale*, *In Attesa*, *Approvate*, *Rifiutate*).
  * Compila il modulo per inviare una nuova richiesta di permesso scegliendo tipologia (Ferie, Malattia, Permesso personale, Studio/Esami), data inizio, data fine e motivazione.
  * Consulta lo storico delle proprie richieste con badge di stato colorati (ordinate con quelle *In attesa* in cima).
* **Area Responsabile:**
  * Visualizza tutte le richieste inviate dai dipendenti.
  * Può **Approvare** o **Rifiutare** le richieste in sospeso con aggiornamento immediato dello stato e dei contatori.

---

## 2. Tecnologie utilizzate

* **Frontend:** React, React Router, CSS3 (`Dashboard.css`, `Auth.css`)
* **Backend:** Node.js, Express, `mysql2`, `jsonwebtoken` (JWT), `bcryptjs`, `cors`, `dotenv`
* **Database:** MySQL (gestito tramite HeidiSQL)

---

## 3. Struttura del progetto e ruolo dei file

### Database (`MySQL`)
* `utenti`: salva anagrafica, email, password hashata e ruolo (`Dipendente` / `Responsabile`).
* `categorie_permesso`: contiene le tipologie di permesso selezionabili nel form.
* `richieste_permesso`: collega utente e categoria, memorizzando date, motivazione e stato (`In attesa`, `Approvato`, `Rifiutato`).

### Backend (`backend/` o `api/`)
* `server.js`: punto di ingresso del server Express; configura `cors`, `express.json()`, collega le rotte API e avvia il server su `http://localhost:3000`.
* `.env`: contiene le variabili d'ambiente riservate (credenziali del database MySQL, porta del server e chiave segreta per firmare i token JWT).
* `src/db.js` *(o `config/`)*: crea e gestisce il pool di connessione al database MySQL.
* `src/middlewares.js` *(o `middlewares/`)*:
  * Verifica la validità del token JWT inviato dal frontend nelle chiamate protette.
  * Controlla che l'utente abbia il ruolo `Responsabile` prima di permettere l'approvazione o il rifiuto delle richieste.
  * Gestisce il log delle chiamate e gli errori HTTP.
* `src/utenti.js` *(o `routes/` + `controllers/`)*: gestisce registrazione (`POST /api/utenti/register`), login (`POST /api/utenti/login`) e recupero dati dell'utente loggato (`GET /api/utenti/me`).
* `src/categorie.js`: restituisce l'elenco delle categorie di permesso disponibili (`GET /api/categorie`).
* `src/richieste.js`:
  * `GET /api/richieste`: restituisce solo le richieste dell'utente loggato (se Dipendente) oppure tutte le richieste di tutti i dipendenti (se Responsabile).
  * `POST /api/richieste`: inserisce una nuova richiesta di permesso nel database.
  * `PATCH / PUT /api/richieste/:id`: aggiorna lo stato della richiesta in `Approvato` o `Rifiutato`.

### Frontend (`web/src/`)
* `App.jsx`: gestisce la navigazione tra le pagine (`/login`, `/registrazione`, `/dashboard`) e protegge la dashboard impedendo l'accesso a chi non è autenticato.
* `pages/Login.jsx`: schermata di accesso; invia email e password al backend, salva il token JWT nel `localStorage` e reindirizza alla dashboard.
* `pages/Registrazione.jsx`: form per registrare un nuovo utente con nome, cognome, email, password e ruolo.
* `pages/Auth.css`: foglio di stile condiviso per le pagine di Login e Registrazione.
* `pages/Dashboard.jsx`: componente contenitore ("logica") che carica i dati dell'utente, le categorie e le richieste dal backend, gestisce l'invio del form e le azioni di approvazione/rifiuto.
* `pages/DashboardView.jsx`: componente grafico ("vista") che mostra la barra superiore, le 4 card KPI, il modulo di inserimento (solo per Dipendenti) e la tabella ordinata delle richieste con i badge colorati.
* `pages/Dashboard.css`: foglio di stile della dashboard, delle card riepilogative, della tabella e dei badge di stato.

---

## 4. Come avviare il progetto in locale
Aprire due terminali

1. **Frontend:** 
    cd components
    npm run dev

2. **Backend:**
   cd backend
   npm run dev