# livraria-node-backend

API REST de livraria em Node.js puro, sem framework, com autenticação JWT e PostgreSQL.

## Tecnologias

- Node.js
- JWT (JSON Web Token) (planejado)
- Argon2 (planejado)
- dotenv
- Zod (planejado)
- Neondb
- PostgreSQL

## Estrutura do projeto

```text
livraria-node-backend/
├── .env
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
├── server/
│   └── server.js
├── src/
│   ├── index.js
│   ├── database/
│   │   ├── database.js
│   │   ├── init.js
│   │   └── schema.sql
│   └── models/
│       └── autores.js
└── tests/
```

## Configuração do ambiente

O projeto utiliza as seguintes variáveis de ambiente:

| Variável | Descrição | Exemplo |
|---|---|---|
| `PORT` | Porta do servidor | `3000` |
| `HOST` | Endereço de inicialização do servidor | `127.0.0.1` |
| `DATABASE_URL` | String de conexão com o PostgreSQL | `sua-database-pessoal` |

Configure o arquivo `.env` com os valores correspondentes ao seu ambiente. O arquivo `.env.example` apresenta o modelo de configuração.

## Instalação

Instale as dependências do projeto:

```bash
npm install
```

## Banco de dados

O arquivo `src/database/schema.sql` contém a definição das tabelas:

- `autores`
- `categorias`
- `livros`

As tabelas possuem chaves primárias e campos de data de criação e atualização. A tabela `livros` possui relacionamentos com `autores` e `categorias`.

O schema é aplicado automaticamente no banco por meio do script `src/database/init.js` (`npm run db:init`), que também é executado antes da inicialização do servidor em `npm run dev`.

## Execução

Para aplicar o schema no banco de dados manualmente:

```bash
npm run db:init
```

Para iniciar o servidor:

```bash
npm start
```

Para iniciar em modo de desenvolvimento (aplica o schema uma vez via `db:init` e inicia o servidor com reinicialização automática ao detectar alterações):

```bash
npm run dev
```

Antes de iniciar o servidor, a aplicação verifica a conexão com o banco de dados por meio de uma consulta `SELECT 1`.

## Testes

Para executar os testes com o test runner nativo do Node.js:

```bash
npm test
```
