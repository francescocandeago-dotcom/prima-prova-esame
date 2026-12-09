const BASE_URL = 'http://localhost:3000/api';

async function richiesta(endpoint, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json' };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 204) return null;

  const dati = await res.json();
  if (!res.ok) {
    throw new Error(dati.errore || 'Errore nella richiesta al server');
  }
  return dati;
}

export const api = {
  // Autenticazione & Utenti
  login: (credenziali) => richiesta('/utenti/login', { method: 'POST', body: credenziali }),
  register: (datiUtente) => richiesta('/utenti/register', { method: 'POST', body: datiUtente }),
  getProfilo: () => richiesta('/utenti/profilo'),
  getDipendenti: () => richiesta('/utenti/dipendenti'),

  // Corsi
  getCorsi: () => richiesta('/corsi'),
  creaCorso: (corso) => richiesta('/corsi', { method: 'POST', body: corso }),
  eliminaCorso: (id) => richiesta(`/corsi/${id}`, { method: 'DELETE' }),

  // Assegnazioni
  getAssegnazioni: () => richiesta('/assegnazioni'),
  assegnaCorso: (dati) => richiesta('/assegnazioni', { method: 'POST', body: dati }),
  cambiaStato: (id, stato) => richiesta(`/assegnazioni/${id}/stato`, { method: 'PATCH', body: { stato } }),
  eliminaAssegnazione: (id) => richiesta(`/assegnazioni/${id}`, { method: 'DELETE' }),
};