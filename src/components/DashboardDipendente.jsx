import { useEffect, useState } from 'react';
import { api } from '../api/api';

export default function DashboardDipendente() {
  const [assegnazioni, setAssegnazioni] = useState([]);
  const [errore, setErrore] = useState('');

  async function caricaMieiCorsi() {
    try {
      const lista = await api.getAssegnazioni();
      setAssegnazioni(lista);
    } catch (err) {
      setErrore(err.message);
    }
  }

  useEffect(() => {
    caricaMieiCorsi();
  }, []);

  async function handleCambioStato(id, nuovoStato) {
    setErrore('');
    try {
      await api.cambiaStato(id, nuovoStato);
      caricaMieiCorsi();
    } catch (err) {
      setErrore(err.message);
    }
  }

  const completati = assegnazioni.filter((a) => a.stato === 'COMPLETATO').length;

  return (
    <div className="dashboard">
      {errore && <div className="alert-errore">{errore}</div>}

      <section className="card">
        <h3>I Miei Corsi ({completati}/{assegnazioni.length} completati)</h3>

        {assegnazioni.length === 0 ? (
          <p>Non hai ancora nessun corso assegnato dal tuo Referente.</p>
        ) : (
          <div className="corsi-grid">
            {assegnazioni.map((a) => (
              <div key={a.id} className="corso-box">
                <div className="corso-header">
                  <span className="categoria-tag">{a.categoria}</span>
                  <span className={`badge badge-${a.stato.toLowerCase()}`}>
                    {a.stato.replace('_', ' ')}
                  </span>
                </div>

                <h4>{a.corso_titolo}</h4>
                <p>{a.corso_descrizione || 'Nessuna descrizione disponibile.'}</p>
                <p className="meta">Durata: <strong>{a.durata_ore} ore</strong></p>

                <label className="stato-select">
                  Aggiorna avanzamento:
                  <select
                    value={a.stato}
                    onChange={(e) => handleCambioStato(a.id, e.target.value)}
                  >
                    <option value="DA_INIZIARE">Da iniziare</option>
                    <option value="IN_CORSO">In corso</option>
                    <option value="COMPLETATO">Completato</option>
                  </select>
                </label>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}