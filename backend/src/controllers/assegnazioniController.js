import * as assegnazioniService from '../services/assegnazioniService.js';

export async function getAssegnazioni(req, res, next) {
  try {
    const lista = await assegnazioniService.elencaAssegnazioni(req.utente);
    res.json(lista);
  } catch (err) {
    next(err);
  }
}

export async function creaAssegnazione(req, res, next) {
  try {
    const nuova = await assegnazioniService.assegnaCorso(req.body);
    res.status(201).json(nuova);
  } catch (err) {
    next(err);
  }
}

export async function aggiornaStato(req, res, next) {
  try {
    const aggiornata = await assegnazioniService.cambiaStato(
      req.params.id,
      req.body.stato,
      req.utente
    );
    res.json(aggiornata);
  } catch (err) {
    next(err);
  }
}

export async function eliminaAssegnazione(req, res, next) {
  try {
    await assegnazioniService.rimuoviAssegnazione(req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}