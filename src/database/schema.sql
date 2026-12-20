CREATE TABLE IF NOT EXISTS autores (
    id_autor      INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome          VARCHAR(255) NOT NULL CHECK (length(trim(nome)) > 0),
    criado_em     TIMESTAMPTZ NOT NULL DEFAULT now(),
    atualizado_em TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS categorias (
    id_categoria  INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome          VARCHAR(255) NOT NULL UNIQUE CHECK (length(trim(nome)) > 0),
    criado_em     TIMESTAMPTZ NOT NULL DEFAULT now(),
    atualizado_em TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS livros (
    id_livro      INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    titulo        VARCHAR(255) NOT NULL CHECK (length(trim(titulo)) > 0),
    descricao     TEXT NOT NULL,
    id_autor      INTEGER NOT NULL REFERENCES autores (id_autor) ON DELETE RESTRICT,
    id_categoria  INTEGER NOT NULL REFERENCES categorias (id_categoria) ON DELETE RESTRICT,
    criado_em     TIMESTAMPTZ NOT NULL DEFAULT now(),
    atualizado_em TIMESTAMPTZ NOT NULL DEFAULT now()
);