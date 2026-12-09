import { pool } from '../config/db.js';

export async function trovaPerId(id) {
  const [rows] = await pool.query(
    'SELECT id, nome, cognome, email, ruolo FROM utenti WHERE id = ?',
    [id]
  );
  return rows[0];
}

export async function trovaPerEmailConHash(email) {
  const [rows] = await pool.query(
    'SELECT id, nome, cognome, email, ruolo, password FROM utenti WHERE LOWER(email) = LOWER(?)',
    [email]
  );
  return rows[0];
}

export async function inserisci({ nome, cognome, email, password, ruolo }) {
  const [result] = await pool.query(
    `INSERT INTO utenti (nome, cognome, email, password, ruolo)
     VALUES (?, ?, ?, ?, ?)`,
    [nome, cognome, email, password, ruolo]
  );

  const [rows] = await pool.query(
    `SELECT id, nome, cognome, email, ruolo
     FROM utenti
     WHERE id = ?`,
    [result.insertId]
  );

  return rows[0];
}

export async function trovaTuttiDipendenti() {
  const [rows] = await pool.query(
    `SELECT id, nome, cognome, email, ruolo
     FROM utenti
     WHERE ruolo = 'DIPENDENTE'
     ORDER BY cognome ASC, nome ASC`
  );
  return rows;
}