import 'dotenv/config';
import { readFile } from 'node:fs/promises';

import { pool, verificarBanco } from './database.js';

const caminhoSchema = new URL('./schema.sql', import.meta.url);

try {
    await verificarBanco();
    const sql = await readFile(caminhoSchema, 'utf-8');
    await pool.query(sql);
    console.log('Schema aplicado com sucesso.');
} catch (error) {
    console.error('Erro ao aplicar schema:', error.message);
    process.exitCode = 1;
} finally {
    await pool.end();
}
