import { useState } from 'react';
import { api } from '../api/api';

export default function Login({ onLoginSuccesso, onVaiARegistrazione, messaggioIniziale = '' }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errore, setErrore] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setErrore('');

    try {
      const data = await api.login({ email, password });
      localStorage.setItem('token', data.token);
      onLoginSuccesso(data.utente);
    } catch (err) {
      setErrore(err.message);
    }
  }

  return (
    <div className="auth-card">
      <h2>Accesso Academy</h2>

      {errore && <div className="alert-errore">{errore}</div>}
      {messaggioIniziale && <div className="alert-successo">{messaggioIniziale}</div>}

      <form onSubmit={handleSubmit}>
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

        <button type="submit">Accedi</button>
      </form>

      <p style={{ marginTop: '1rem', textAlign: 'center' }}>
        Non hai un account?{' '}
        <button
          type="button"
          className="link-btn"
          onClick={onVaiARegistrazione}
        >
          Registrati
        </button>
      </p>
    </div>
  );
}