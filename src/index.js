import { server } from '../server/server.js';

import 'dotenv/config';

const port = process.env.PORT;
const hostname = process.env.HOST;

server.listen(port, hostname, () => {
    console.log(`Server rodando em http://${hostname}:${port}/`);
});