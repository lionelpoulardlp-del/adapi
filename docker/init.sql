-- Création de l'enum pour le type de resource
CREATE TYPE resource_type AS ENUM ('guide', 'video', 'exercice', 'projet');

-- Table themes
CREATE TABLE themes (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

-- Table skills
CREATE TABLE skills (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

-- Table resources
CREATE TABLE resources (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    url VARCHAR(500) NOT NULL,
    description TEXT,
    type resource_type NOT NULL,
    is_ada BOOLEAN DEFAULT FALSE,
    theme_id INTEGER REFERENCES themes(id)
);

-- Table de liaison resources_skills
CREATE TABLE resources_skills (
    resource_id INTEGER REFERENCES resources(id) ON DELETE CASCADE,
    skill_id INTEGER REFERENCES skills(id) ON DELETE CASCADE,
    PRIMARY KEY (resource_id, skill_id)
);

-- Insertion de données d'exemple
INSERT INTO themes (name) VALUES
('Frontend'),
('Backend'),
('Base de données');

INSERT INTO skills (name) VALUES
('JavaScript'),
('TypeScript'),
('SQL'),
('Express'),
('React');

INSERT INTO resources (title, url, description, type, is_ada, theme_id) VALUES
('Introduction à JavaScript', 'https://example.com/js', 'Cours de base JavaScript', 'guide', true, 1),
('Tutoriel React', 'https://example.com/react', 'Apprendre React', 'video', false, 1),
('Exercice SQL', 'https://example.com/sql-ex', 'Pratique SQL', 'exercice', true, 3);

INSERT INTO resources_skills (resource_id, skill_id) VALUES
(1, 1),
(2, 1),
(2, 5),
(3, 3);