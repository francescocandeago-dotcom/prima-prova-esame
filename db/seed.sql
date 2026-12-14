USE gestione_permessi;

-- 1. Inserimento di 6 Utenti (Password per tutti: password123)
INSERT INTO utenti (nome, cognome, email, password_hash, ruolo) VALUES
  ('Bruno', 'Bellini', 'bruno.bellini@azienda.it', '$2a$12$eImiTXuWVxfM37uY4JANjQ==', 'Dipendente'),
  ('Franco', 'Franchi', 'franco.franchi@azienda.it', '$2a$12$eImiTXuWVxfM37uY4JANjQ==', 'Dipendente'),
  ('Quintigliano', 'Querci', 'quintigliano.querci@azienda.it', '$2a$12$eImiTXuWVxfM37uY4JANjQ==', 'Dipendente'),
  ('Ludwig', 'Lombardi', 'ludwig.lombardi@azienda.it', '$2a$12$eImiTXuWVxfM37uY4JANjQ==', 'Dipendente'),
  ('Aurelio', 'Altieri', 'aurelio.altieri@azienda.it', '$2a$12$eImiTXuWVxfM37uY4JANjQ==', 'Responsabile'),
  ('Ottavio', 'Orsini', 'ottavio.orsini@azienda.it', '$2a$12$eImiTXuWVxfM37uY4JANjQ==', 'Responsabile');

-- 2. Inserimento di alcune Richieste di Permesso di esempio
INSERT INTO richieste_permesso (utente_id, categoria_id, data_inizio, data_fine, motivazione, stato) VALUES
  (1, 1, '2026-12-21', '2026-12-24', 'Ferie natalizie in montagna', 'In attesa'),
  (2, 2, '2026-12-15', '2026-12-16', 'Visita odontoiatrica', 'Approvato'),
  (3, 3, '2026-12-18', '2026-12-18', 'Pratiche burocratiche in comune', 'In attesa'),
  (4, 4, '2027-01-12', '2027-01-14', 'Esame universitario sessione invernale', 'Rifiutato'),
  (1, 3, '2026-11-10', '2026-11-10', 'Ritiro documenti', 'Approvato');