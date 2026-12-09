import { pool } from '../config/db.js';

export async function trovaTutti() {
  const [rows] = await pool.query(
    `SELECT c.id, c.titolo, c.descrizione, c.durata_ore, c.categoria, c.creato_il,
            u.nome AS autore_nome, u.cognome AS autore_cognome
     FROM corsi c
     LEFT JOIN utenti u ON c.creato_da = u.id
     ORDER BY c.creato_il DESC`
  );
  return rows;
}

export async function trovaPerId(id) {
  const [rows] = await pool.query(
    `SELECT id, titolo, descrizione, durata_ore, categoria, creato_da, creato_il
     FROM corsi
     WHERE id = ?`,
    [id]
  );
  return rows[0];
}

export async function inserisci({ titolo, descrizione, durata_ore, categoria, creato_da }) {
  const [result] = await pool.query(
    `INSERT INTO corsi (titolo, descrizione, durata_ore, categoria, creato_da)
     VALUES (?, ?, ?, ?, ?)`,
    [titolo, descrizione, durata_ore, categoria, creato_da]
  );
  return trovaPerId(result.insertId);
}

export async function eliminaPerId(id) {
  const [result] = await pool.query('DELETE FROM corsi WHERE id = ?', [id]);
  return result.affectedRows > 0;
}