import * as corsiRepo from '../repositories/corsiRepository.js';
import { ErroreHttp } from '../utils/ErroreHttp.js';

export async function elencaCorsi() {
  return corsiRepo.trovaTutti();
}

export async function creaCorso({ titolo, descrizione, durata_ore, categoria, creato_da }) {
  if (!titolo || !titolo.trim()) {
    throw new ErroreHttp(400, 'Il titolo del corso è obbligatorio');
  }

  const ore = Number(durata_ore) || 1;
  if (ore <= 0) {
    throw new ErroreHttp(400, 'La durata in ore deve essere maggiore di zero');
  }

  return corsiRepo.inserisci({
    titolo: titolo.trim(),
    descrizione: descrizione?.trim() || '',
    durata_ore: ore,
    categoria: categoria?.trim() || 'Generale',
    creato_da
  });
}

export async function rimuoviCorso(id) {
  const eliminato = await corsiRepo.eliminaPerId(id);
  if (!eliminato) {
    throw new ErroreHttp(404, 'Corso non trovato');
  }
}