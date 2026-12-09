import { useState } from 'react';
import { api } from '../api/api';

export default function Registrazione({ onRegistrazioneSuccesso, onVaiALogin }) {
  const [nome, setNome] = useState('');
  const [cognome, setCognome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ruolo, setRuolo] = useState('DIPENDENTE');
  const [errore, setErrore] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setErrore('');

    try {
      await api.register({ nome, cognome, email, password, ruolo });
      onRegistrazioneSuccesso('Registrazione completata! Ora puoi effettuare il login.');
    } catch (err) {
      setErrore(err.message);
    }
  }

  return (
    <div className="auth-card">
      <h2>Registrazione Academy</h2>

      {errore && <div className="alert-errore">{errore}</div>}

      <form onSubmit={handleSubmit}>
        <label>
          Nome
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </label>

        <label>
          Cognome
          <input
            type="text"
            value={cognome}
            onChange={(e) => setCognome(e.target.value)}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />
        </label>

        <label>
          Ruolo
          <select value={ruolo} onChange={(e) => setRuolo(e.target.value)}>
            <option value="DIPENDENTE">Dipendente</option>
            <option value="REFERENTE">Referente</option>
          </select>
        </label>

        <button type="submit">Registrati</button>
      </form>

      <p style={{ marginTop: '1rem', textAlign: 'center' }}>
        Hai già un account?{' '}
        <button
          type="button"
          className="link-btn"
          onClick={onVaiALogin}
        >
          Accedi
        </button>
      </p>
    </div>
  );
}