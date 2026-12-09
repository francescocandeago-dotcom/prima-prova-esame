import * as assegnazioniRepo from '../repositories/assegnazioniRepository.js';
import { ErroreHttp } from '../utils/ErroreHttp.js';

export async function elencaAssegnazioni(utente) {
  if (utente.ruolo === 'REFERENTE') {
    return assegnazioniRepo.trovaTutte();
  }
  return assegnazioniRepo.trovaPerUtente(utente.id);
}

export async function assegnaCorso({ utente_id, corso_id }) {
  if (!utente_id || !corso_id) {
    throw new ErroreHttp(400, 'utente_id e corso_id sono obbligatori');
  }

  try {
    return await assegnazioniRepo.inserisci({
      utente_id: Number(utente_id),
      corso_id: Number(corso_id),
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      throw new ErroreHttp(409, 'Questo corso è già stato assegnato al dipendente');
    }
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      throw new ErroreHttp(404, 'Dipendente o corso non trovato');
    }
    throw err;
  }
}

export async function cambiaStato(id, nuovoStato, utente) {
  const statiValidi = ['DA_INIZIARE', 'IN_CORSO', 'COMPLETATO'];
  if (!statiValidi.includes(nuovoStato)) {
    throw new ErroreHttp(400, 'Stato non valido');
  }

  const assegnazione = await assegnazioniRepo.trovaPerId(id);
  if (!assegnazione) {
    throw new ErroreHttp(404, 'Assegnazione non trovata');
  }

  if (utente.ruolo !== 'REFERENTE' && assegnazione.utente_id !== utente.id) {
    throw new ErroreHttp(403, 'Non puoi modificare lo stato di un corso non assegnato a te');
  }

  return assegnazioniRepo.aggiornaStato(id, nuovoStato);
}

export async function rimuoviAssegnazione(id) {
  const eliminato = await assegnazioniRepo.elimina(id);
  if (!eliminato) {
    throw new ErroreHttp(404, 'Assegnazione non trovata');
  }
}