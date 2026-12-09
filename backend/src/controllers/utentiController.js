import * as utentiService from '../services/utentiService.js';

export async function register(req, res, next) {
  try {
    const risultato = await utentiService.registra(req.body);
    res.status(201).json(risultato);
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const risultato = await utentiService.login(req.body);
    res.json(risultato);
  } catch (err) {
    next(err);
  }
}

export async function getProfilo(req, res, next) {
  try {
    const utente = await utentiService.profilo(req.utente.id);
    res.json(utente);
  } catch (err) {
    next(err);
  }
}

export async function getDipendenti(req, res, next) {
  try {
    const dipendenti = await utentiService.elencaDipendenti();
    res.json(dipendenti);
  } catch (err) {
    next(err);
  }
}