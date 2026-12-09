import { useState } from 'react';
import { api } from '../api/api';

export default function AuthForm({ onLoginSuccesso }) {
  const [isRegister, setIsRegister] = useState(false);
  const [nome, setNome] = useState('');
  const [cognome, setCognome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ruolo, setRuolo] = useState('DIPENDENTE');
  const [errore, setErrore] = useState('');
  const [successo, setSuccesso] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setErrore('');
    setSuccesso('');

    try {
      if (isRegister) {
        await api.register({ nome, cognome, email, password, ruolo });

        // Non salviamo il token e non chiamiamo onLoginSuccesso: torniamo al login
        setIsRegister(false);
        setPassword('');
        setSuccesso('Registrazione completata! Ora puoi effettuare il login.');
      } else {
        const data = await api.login({ email, password });
        localStorage.setItem('token', data.token);
        onLoginSuccesso(data.utente);
      }
    } catch (err) {
      setErrore(err.message);
    }
  }

  return (
    <div className="auth-card">
      <h2>{isRegister ? 'Registrazione Academy' : 'Accesso Academy'}</h2>

      {errore && <div className="alert-errore">{errore}</div>}
      {successo && <div className="alert-successo">{successo}</div>}

      <form onSubmit={handleSubmit}>
        {isRegister && (
          <>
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
          </>
        )}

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

        {isRegister && (
          <label>
            Ruolo
            <select value={ruolo} onChange={(e) => setRuolo(e.target.value)}>
              <option value="DIPENDENTE">Dipendente</option>
              <option value="REFERENTE">Referente</option>
            </select>
          </label>
        )}

        <button type="submit">
          {isRegister ? 'Registrati' : 'Accedi'}
        </button>
      </form>

      <p style={{ marginTop: '1rem', textAlign: 'center' }}>
        {isRegister ? 'Hai già un account? ' : 'Non hai un account? '}
        <button
          type="button"
          className="link-btn"
          onClick={() => {
            setIsRegister(!isRegister);
            setErrore('');
            setSuccesso('');
          }}
        >
          {isRegister ? 'Accedi' : 'Registrati'}
        </button>
      </p>
    </div>
  );
}