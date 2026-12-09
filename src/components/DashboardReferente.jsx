import { useEffect, useState } from 'react';
import { api } from '../api/api';

export default function DashboardReferente() {
  const [corsi, setCorsi] = useState([]);
  const [dipendenti, setDipendenti] = useState([]);
  const [assegnazioni, setAssegnazioni] = useState([]);

  // Stato form nuovo corso
  const [titolo, setTitolo] = useState('');
  const [descrizione, setDescrizione] = useState('');
  const [durataOre, setDurataOre] = useState(4);
  const [categoria, setCategoria] = useState('Tecnica');

  // Stato form nuova assegnazione
  const [utenteId, setUtenteId] = useState('');
  const [corsoId, setCorsoId] = useState('');

  const [errore, setErrore] = useState('');
  const [messaggio, setMessaggio] = useState('');

  async function caricaDati() {
    try {
      const [listaCorsi, listaDipendenti, listaAssegnazioni] = await Promise.all([
        api.getCorsi(),
        api.getDipendenti(),
        api.getAssegnazioni(),
      ]);
      setCorsi(listaCorsi);
      setDipendenti(listaDipendenti);
      setAssegnazioni(listaAssegnazioni);
    } catch (err) {
      setErrore(err.message);
    }
  }

  useEffect(() => {
    caricaDati();
  }, []);

  async function handleCreaCorso(e) {
    e.preventDefault();
    setErrore('');
    setMessaggio('');
    try {
      await api.creaCorso({
        titolo,
        descrizione,
        durata_ore: Number(durataOre),
        categoria,
      });
      setTitolo('');
      setDescrizione('');
      setDurataOre(4);
      setMessaggio('Corso creato con successo!');
      caricaDati();
    } catch (err) {
      setErrore(err.message);
    }
  }

  async function handleEliminaCorso(id) {
    setErrore('');
    try {
      await api.eliminaCorso(id);
      caricaDati();
    } catch (err) {
      setErrore(err.message);
    }
  }

  async function handleAssegna(e) {
    e.preventDefault();
    setErrore('');
    setMessaggio('');
    try {
      await api.assegnaCorso({
        utente_id: Number(utenteId),
        corso_id: Number(corsoId),
      });
      setUtenteId('');
      setCorsoId('');
      setMessaggio('Corso assegnato al dipendente!');
      caricaDati();
    } catch (err) {
      setErrore(err.message);
    }
  }

  async function handleEliminaAssegnazione(id) {
    setErrore('');
    try {
      await api.eliminaAssegnazione(id);
      caricaDati();
    } catch (err) {
      setErrore(err.message);
    }
  }

  return (
    <div className="dashboard">
      {errore && <div className="alert-errore">{errore}</div>}
      {messaggio && <div className="alert-successo">{messaggio}</div>}

      <div className="grid-due">
        {/* Form Crea Corso */}
        <section className="card">
          <h3>Nuovo Corso</h3>
          <form onSubmit={handleCreaCorso}>
            <label>
              Titolo
              <input
                type="text"
                value={titolo}
                onChange={(e) => setTitolo(e.target.value)}
                required
              />
            </label>
            <label>
              Categoria
              <input
                type="text"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
              />
            </label>
            <label>
              Durata (ore)
              <input
                type="number"
                min="1"
                value={durataOre}
                onChange={(e) => setDurataOre(e.target.value)}
                required
              />
            </label>
            <label>
              Descrizione
              <textarea
                rows="3"
                value={descrizione}
                onChange={(e) => setDescrizione(e.target.value)}
              />
            </label>
            <button type="submit">Aggiungi Corso</button>
          </form>
        </section>

        {/* Form Assegna Corso */}
        <section className="card">
          <h3>Assegna Corso a Dipendente</h3>
          <form onSubmit={handleAssegna}>
            <label>
              Dipendente
              <select
                value={utenteId}
                onChange={(e) => setUtenteId(e.target.value)}
                required
              >
                <option value="">-- Seleziona dipendente --</option>
                {dipendenti.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.nome} {d.cognome} ({d.email})
                  </option>
                ))}
              </select>
            </label>

            <label>
              Corso
              <select
                value={corsoId}
                onChange={(e) => setCorsoId(e.target.value)}
                required
              >
                <option value="">-- Seleziona corso --</option>
                {corsi.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.titolo} ({c.durata_ore}h)
                  </option>
                ))}
              </select>
            </label>

            <button type="submit">Assegna Corso</button>
          </form>
        </section>
      </div>

      {/* Catalogo Corsi */}
      <section className="card">
        <h3>Catalogo Corsi ({corsi.length})</h3>
        {corsi.length === 0 ? (
          <p>Nessun corso presente nel catalogo.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Titolo</th>
                <th>Categoria</th>
                <th>Durata</th>
                <th>Descrizione</th>
                <th>Azioni</th>
              </tr>
            </thead>
            <tbody>
              {corsi.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.titolo}</strong></td>
                  <td>{c.categoria}</td>
                  <td>{c.durata_ore} ore</td>
                  <td>{c.descrizione || '-'}</td>
                  <td>
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => handleEliminaCorso(c.id)}
                    >
                      Elimina
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* Monitoraggio Assegnazioni */}
      <section className="card">
        <h3>Monitoraggio Formazione Dipendenti ({assegnazioni.length})</h3>
        {assegnazioni.length === 0 ? (
          <p>Nessun corso ancora assegnato.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Dipendente</th>
                <th>Corso</th>
                <th>Stato</th>
                <th>Data Assegnazione</th>
                <th>Azioni</th>
              </tr>
            </thead>
            <tbody>
              {assegnazioni.map((a) => (
                <tr key={a.id}>
                  <td>{a.utente_nome} {a.utente_cognome}</td>
                  <td>{a.corso_titolo} ({a.durata_ore}h)</td>
                  <td>
                    <span className={`badge badge-${a.stato.toLowerCase()}`}>
                      {a.stato.replace('_', ' ')}
                    </span>
                  </td>
                  <td>{new Date(a.data_assegnazione).toLocaleDateString('it-IT')}</td>
                  <td>
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => handleEliminaAssegnazione(a.id)}
                    >
                      Rimuovi
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}