import { pool } from '../database/database.js';

export async function criarAutor(nome) {
    const { rows } = await pool.query(
        'INSERT INTO autores (nome) VALUES ($1) RETURNING *',
        [nome]
    );
    return rows[0];
}

export async function listarAutores() {
    const { rows } = await pool.query(
        'SELECT * FROM autores ORDER BY id_autor'
    );
    return rows;
}

export async function buscarAutor(idAutor) {
    const { rows } = await pool.query(
        'SELECT * FROM autores WHERE id_autor = $1',
        [idAutor]
    );
    return rows[0] ?? null;
}

export async function atualizarAutor(idAutor, nome) {
    const { rows } = await pool.query(
        'UPDATE autores SET nome = $1, atualizado_em = now() WHERE id_autor = $2 RETURNING *',
        [nome, idAutor]
    );
    return rows[0] ?? null;
}

export async function apagarAutor(idAutor) {
    const { rowCount } = await pool.query(
        'DELETE FROM autores WHERE id_autor = $1',
        [idAutor]
    );
    return rowCount > 0;
}