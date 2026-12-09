import { useEffect, useState } from 'react';
import { api } from './api/api';
import AuthForm from './components/AuthForm';
import DashboardReferente from './components/DashboardReferente';
import DashboardDipendente from './components/DashboardDipendente';

export default function App() {
  const [utente, setUtente] = useState(null);
  const [verificaInCorso, setVerificaInCorso] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setVerificaInCorso(false);
      return;
    }

    api.getProfilo()
      .then((datiUtente) => setUtente(datiUtente))
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setVerificaInCorso(false));
  }, []);

  function handleLogout() {
    localStorage.removeItem('token');
    setUtente(null);
  }

  if (verificaInCorso) {
    return <div className="container"><p>Caricamento...</p></div>;
  }

  return (
    <div className="app-wrapper">
      <header className="topbar">
        <h1>Academy Aziendale</h1>
        {utente && (
          <div className="user-info">
            <span>
              {utente.nome} {utente.cognome} <strong>({utente.ruolo})</strong>
            </span>
            <button type="button" className="btn-outline" onClick={handleLogout}>
              Esci
            </button>
          </div>
        )}
      </header>

      <main className="container">
        {!utente ? (
          <AuthForm onLoginSuccesso={setUtente} />
        ) : utente.ruolo === 'REFERENTE' ? (
          <DashboardReferente />
        ) : (
          <DashboardDipendente />
        )}
      </main>
    </div>
  );
}