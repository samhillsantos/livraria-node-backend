import 'dotenv/config';

import { server } from '../server/server.js';
import { pool, verificarBanco } from './database/database.js';

const port = process.env.PORT;
const hostname = process.env.HOST;

server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
        console.error(`Porta ${port} já está em uso em ${hostname}.`);
    } else if (error.code === 'EACCES') {
        console.error(`Sem permissão para usar a porta ${port}.`);
    } else {
        console.error('Erro no servidor:', error.message);
    }
    process.exit(1);
});

let encerrando = false;

function encerrar(sinal) {
    if (encerrando) {
        return;
    }
    encerrando = true;
    console.log(`${sinal} recebido. Encerrando...`);

    server.close(async () => {
        try {
            await pool.end();
            console.log('Servidor e pool encerrados.');
            process.exit(0);
        } catch (error) {
            console.error('Erro ao fechar o pool:', error.message);
            process.exit(1);
        }
    });
}

process.on('SIGINT', () => encerrar('SIGINT'));
process.on('SIGTERM', () => encerrar('SIGTERM'));

try {
    await verificarBanco();
    console.log('Conexão com o banco verificada.');
} catch (error) {
    console.error(error.message);
    process.exit(1);
}

server.listen(port, hostname, () => {
    console.log(`Server rodando em http://${hostname}:${port}/`);
});