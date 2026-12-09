import { pool } from '../config/db.js';

export async function trovaTutte() {
  const [rows] = await pool.query(`
    SELECT a.id, a.utente_id, a.corso_id, a.stato, a.data_assegnazione, a.data_completamento,
           u.nome AS utente_nome, u.cognome AS utente_cognome, u.email AS utente_email,
           c.titolo AS corso_titolo, c.descrizione AS corso_descrizione, c.durata_ore, c.categoria
    FROM assegnazioni a
    JOIN utenti u ON a.utente_id = u.id
    JOIN corsi c ON a.corso_id = c.id
    ORDER BY a.data_assegnazione DESC
  `);
  return rows;
}

export async function trovaPerUtente(utenteId) {
  const [rows] = await pool.query(`
    SELECT a.id, a.utente_id, a.corso_id, a.stato, a.data_assegnazione, a.data_completamento,
           c.titolo AS corso_titolo, c.descrizione AS corso_descrizione, c.durata_ore, c.categoria
    FROM assegnazioni a
    JOIN corsi c ON a.corso_id = c.id
    WHERE a.utente_id = ?
    ORDER BY a.data_assegnazione DESC
  `, [utenteId]);
  return rows;
}

export async function trovaPerId(id) {
  const [rows] = await pool.query('SELECT * FROM assegnazioni WHERE id = ?', [id]);
  return rows[0] || null;
}

export async function inserisci({ utente_id, corso_id }) {
  const [result] = await pool.query(
    'INSERT INTO assegnazioni (utente_id, corso_id) VALUES (?, ?)',
    [utente_id, corso_id]
  );
  return trovaPerId(result.insertId);
}

export async function aggiornaStato(id, stato) {
  const dataCompletamento = stato === 'COMPLETATO' ? new Date() : null;
  await pool.query(
    'UPDATE assegnazioni SET stato = ?, data_completamento = ? WHERE id = ?',
    [stato, dataCompletamento, id]
  );
  return trovaPerId(id);
}

export async function elimina(id) {
  const [result] = await pool.query('DELETE FROM assegnazioni WHERE id = ?', [id]);
  return result.affectedRows > 0;
}