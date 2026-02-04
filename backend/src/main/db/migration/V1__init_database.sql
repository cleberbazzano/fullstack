-- Tabela de Regionais (Requisito Sênior)
CREATE TABLE regional (
    id INTEGER PRIMARY KEY,
    nome VARCHAR(200) NOT NULL,
    ativo BOOLEAN DEFAULT TRUE
);

-- Tabela de Artistas
CREATE TABLE artista (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Álbuns
CREATE TABLE album (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    capa_url VARCHAR(500),
    artista_id INTEGER REFERENCES artista(id) ON DELETE CASCADE,
    data_lancamento TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Usuários para Login
CREATE TABLE usuario (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);