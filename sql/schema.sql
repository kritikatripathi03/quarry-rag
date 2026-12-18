CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS chunks (
    id SERIAL PRIMARY KEY,
    source TEXT NOT NULL,
    chunk_id INT NOT NULL,
    text TEXT NOT NULL,
    embedding vector(768) NOT NULL,
    UNIQUE(source, chunk_id)
);