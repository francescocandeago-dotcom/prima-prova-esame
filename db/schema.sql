-- 2. Tabella Utenti (Dipendenti e Responsabili)
CREATE TABLE IF NOT EXISTS utenti (
  utente_id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  cognome VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  ruolo ENUM('Dipendente', 'Responsabile') NOT NULL DEFAULT 'Dipendente'
);

-- 3. Tabella Categorie Permesso
CREATE TABLE IF NOT EXISTS categorie_permesso (
  categoria_id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL UNIQUE,
  descrizione VARCHAR(255)
);

-- 4. Tabella Richieste Permesso
CREATE TABLE IF NOT EXISTS richieste_permesso (
  richiesta_id INT AUTO_INCREMENT PRIMARY KEY,
  utente_id INT NOT NULL,
  categoria_id INT NOT NULL,
  data_inizio DATE NOT NULL,
  data_fine DATE NOT NULL,
  motivazione TEXT,
  stato ENUM('In attesa', 'Approvato', 'Rifiutato') NOT NULL DEFAULT 'In attesa',
  data_creazione TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_richiesta_utente
    FOREIGN KEY (utente_id) REFERENCES utenti(utente_id)
    ON DELETE CASCADE,
  CONSTRAINT fk_richiesta_categoria
    FOREIGN KEY (categoria_id) REFERENCES categorie_permesso(categoria_id)
    ON DELETE RESTRICT
);