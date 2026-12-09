import { useEffect, useState } from 'react';
import { api } from './api/api';
import Login from './components/Login';
import Registrazione from './components/Registrazione';
import DashboardReferente from './components/DashboardReferente';
import DashboardDipendente from './components/DashboardDipendente';

export default function App() {
  const [utente, setUtente] = useState(null);
  const [verificaInCorso, setVerificaInCorso] = useState(true);
  const [mostraRegistrazione, setMostraRegistrazione] = useState(false);
  const [messaggioAuth, setMessaggioAuth] = useState('');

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
    setMessaggioAuth('');
  }

  function handleRegistrazioneCompletata(messaggio) {
    setMessaggioAuth(messaggio);
    setMostraRegistrazione(false);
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
          mostraRegistrazione ? (
            <Registrazione
              onRegistrazioneSuccesso={handleRegistrazioneCompletata}
              onVaiALogin={() => {
                setMessaggioAuth('');
                setMostraRegistrazione(false);
              }}
            />
          ) : (
            <Login
              onLoginSuccesso={setUtente}
              messaggioIniziale={messaggioAuth}
              onVaiARegistrazione={() => {
                setMessaggioAuth('');
                setMostraRegistrazione(true);
              }}
            />
          )
        ) : utente.ruolo === 'REFERENTE' ? (
          <DashboardReferente />
        ) : (
          <DashboardDipendente />
        )}
      </main>
    </div>
  );
}