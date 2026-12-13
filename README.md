# livraria-node-backend

API REST de livraria em Node.js puro, sem framework, com autenticação JWT e PostgreSQL.

## Tecnologias

- Node.js
- PostgreSQL
- JWT (JSON Web Token)
- Argon2
- dotenv
- Zod
- Neondb

## Estrutura do projeto

```text
livraria-node-backend/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── server/
│   └── server.js
└── src/
    ├── index.js
    └── database/
        └── database.js