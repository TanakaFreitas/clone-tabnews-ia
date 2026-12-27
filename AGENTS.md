# clone-tabnews-ia

Clone do [TabNews](https://www.tabnews.com.br), feito no contexto do curso.dev.

## Stack

- Next.js com App Router (pasta `app/`)
- React
- PostgreSQL 19.0 no Docker (`compose.yaml`), com as credenciais locais no `.env.development`
- JavaScript puro, sem TypeScript
- Interface em português do Brasil (`pt-BR`)

## Comandos

- `npm install`: instala as dependências
- `docker compose up -d --wait`: sobe o banco local
- `npm run dev`: servidor de desenvolvimento (a API precisa do banco no ar)
- `npm run build`: build de produção
- `npm start`: serve o build de produção
- `npm test`: sobe o banco, faz o build, sobe o servidor, roda os testes com o Vitest e desliga o servidor (o banco continua no ar)

## Testes

- Toda rota precisa de um teste E2E, que acessa o servidor e o banco de verdade, sem mocks.
- O teste de uma rota da API segue o caminho dela: `app/api/v1/status/route.js` é testada em `tests/api/v1/status.test.js`.

## Fluxo de trabalho

- Siga o GitHub Flow: nada de commit direto na `main`, toda mudança entra por um pull request.
- Crie a branch sempre a partir da `main` atualizada (`git switch main && git pull`).
- Depois do merge, apague a branch local e a remota.
