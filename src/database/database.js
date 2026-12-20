import pg from 'pg';

const { Pool } = pg;

function montarConfigBanco(urlString) {
    if (!urlString) return {};
    try {
        const url = new URL(urlString);
        if (url.searchParams.get('sslmode') === 'require') {
            url.searchParams.set('sslmode', 'verify-full');
            console.warn('Aviso: DATABASE_URL usa sslmode=require; aplicando sslmode=verify-full por segurança.');
            return { connectionString: url.toString() };
        }
    } catch {
        return { connectionString: urlString };
    }
    return { connectionString: urlString };
}

export const pool = new Pool(montarConfigBanco(process.env.DATABASE_URL));

pool.on('error', (error) => {
    console.error('Erro em conexão ociosa do banco:', error.message);
});

function descreverErroDeConexao(error) {
    switch (error.code) {
        case 'ENOTFOUND':    return 'Host do banco não encontrado. Confira o host na DATABASE_URL.';
        case 'ECONNREFUSED': return 'Conexão recusada. O banco não está escutando no endereço e porta informados.';
        case 'ETIMEDOUT':    return 'Tempo esgotado ao conectar no banco. Confira a rede.';
        case '28P01':        return 'Autenticação falhou. Confira usuário e senha na DATABASE_URL.';
        case '3D000':        return 'O banco informado na DATABASE_URL não existe.';
        default:             return `Falha ao conectar no banco: ${error.message}`;
    }
}

export async function verificarBanco() {
    if (!process.env.DATABASE_URL) {
        throw new Error('DATABASE_URL não está definida. Confira o arquivo .env.');
    }

    try {
        await pool.query('SELECT 1');
    } catch (error) {
        throw new Error(descreverErroDeConexao(error), { cause: error });
    }
}