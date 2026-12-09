import * as corsiService from '../services/corsiService.js';

export async function getCorsi(req, res, next) {
  try {
    const corsi = await corsiService.elencaCorsi();
    res.json(corsi);
  } catch (err) {
    next(err);
  }
}

export async function postCorso(req, res, next) {
  try {
    const nuovoCorso = await corsiService.creaCorso({
      ...req.body,
      creato_da: req.utente.id
    });
    res.status(201).json(nuovoCorso);
  } catch (err) {
    next(err);
  }
}

export async function deleteCorso(req, res, next) {
  try {
    await corsiService.rimuoviCorso(Number(req.params.id));
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}