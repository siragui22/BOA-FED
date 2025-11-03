-- Table: users
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  matricule VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255),
  password_hash VARCHAR(255) NOT NULL,
  first_login BOOLEAN DEFAULT TRUE,
  service_id INT,
  role_id INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (service_id) REFERENCES services(id),
  FOREIGN KEY (role_id) REFERENCES roles(id),
  INDEX idx_users_matricule (matricule),
  INDEX idx_users_service_id (service_id),
  INDEX idx_users_role_id (role_id)
);

-- Table: services
CREATE TABLE services (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nom VARCHAR(255) NOT NULL,
  code VARCHAR(10) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table: roles
CREATE TABLE roles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nom VARCHAR(255) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table: fournisseurs
CREATE TABLE fournisseurs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nom VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  telephone VARCHAR(255),
  adresse TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table: categories
CREATE TABLE categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nom VARCHAR(255) NOT NULL,
  label VARCHAR(255),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table: fiches
CREATE TABLE fiches (
  id INT PRIMARY KEY AUTO_INCREMENT,
  reference VARCHAR(255) UNIQUE NOT NULL,
  demandeur_id INT NOT NULL,
  fournisseur_id INT NOT NULL,
  categorie_id INT NOT NULL,
  article VARCHAR(255) NOT NULL,
  description TEXT,
  quantite INT,
  prix_unitaire DECIMAL(15,2),
  montant_total DECIMAL(15,2),
  prix_ttc DECIMAL(15,2),
  statut_global ENUM('en_attente','rejetee','validee','livree') DEFAULT 'en_attente',
  date_creation DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (demandeur_id) REFERENCES users(id),
  FOREIGN KEY (fournisseur_id) REFERENCES fournisseurs(id),
  FOREIGN KEY (categorie_id) REFERENCES categories(id),
  INDEX idx_fiches_statut_global (statut_global),
  INDEX idx_fiches_date_creation (date_creation),
  INDEX idx_fiches_demandeur_id (demandeur_id)
);

-- Table: workflow_validation
CREATE TABLE workflow_validation (
  id INT PRIMARY KEY AUTO_INCREMENT,
  fiche_id INT NOT NULL,
  etape ENUM('soumission','validation_Direction_support','validation_Controle_Budget','validation_DGA','validation_DG','livraison') NOT NULL,
  validateur_id INT NOT NULL,
  statut_etape ENUM('en_attente','validee','rejetee') DEFAULT 'en_attente',
  observation TEXT,
  date_action DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (fiche_id) REFERENCES fiches(id),
  FOREIGN KEY (validateur_id) REFERENCES users(id),
  INDEX idx_wf_fiche_id (fiche_id),
  INDEX idx_wf_validateur_id (validateur_id)
);

-- Table: fichiers_joints
CREATE TABLE fichiers_joints (
  id INT PRIMARY KEY AUTO_INCREMENT,
  fiche_id INT NOT NULL,
  nom_fichier VARCHAR(255) NOT NULL,
  chemin_fichier VARCHAR(500) NOT NULL,
  type_fichier ENUM('capture_mail','facture_pdf','fed_pdf') NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (fiche_id) REFERENCES fiches(id),
  INDEX idx_fj_fiche_id (fiche_id)
);