# AGENTS.md

## Sobre o projeto

Clone do **TabNews** (site de conteúdo para devs) implementado para o curso de IA do **curso.dev**.

## Stack

- **Next.js** com App Router (pasta `app/`)
- **React**
- **JavaScript** (sem TypeScript)

As versões exatas estão no `package.json`.

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm run start`: servidor de produção
- `npm run lint`: verifica o código com ESLint
- `npm run format`: formata os arquivos com Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos
- `npm test`: roda o Vitest. O global setup (`tests/global-setup.mjs`) faz o build, sobe o servidor de produção na porta 3100 e o encerra ao final. Os testes verificam que a home retorna 200 com "Em Construção" e que um endereço inexistente retorna 404

## Hook de pre-commit

O Husky roda o lint-staged (`.husky/pre-commit`) em cada commit, apenas nos arquivos em stage. A configuração fica em `lint-staged` no `package.json`:

- `*.{js,jsx,mjs,cjs}`: `eslint --fix --max-warnings=0` e depois `prettier --write`
- `*.{json,md,css,yml,yaml}`: `prettier --write`

Comportamento:

- Problemas de formatação são corrigidos automaticamente e entram no commit.
- Erros ou warnings do ESLint que não têm correção automática bloqueiam o commit. Corrija e faça o commit de novo.
- Não use `--no-verify` para contornar o hook.
- O hook é instalado pelo script `prepare` (`husky`) no `npm install`.
- O lint-staged exige Node `>=22.22.1`.

## CI (GitHub Actions)

O workflow `.github/workflows/lint.yml` roda em todo pull request, com três jobs paralelos:

- **ESLint**: `npm run lint`
- **Prettier**: `npm run format:check`
- **Vitest**: `npm run test`

Cada job usa `actions/checkout@v7`, `actions/setup-node@v7` (Node 24, com cache do npm) e `npm ci`. O workflow tem permissão só de leitura e cancela execuções antigas do mesmo PR quando chega um push novo.

Antes de abrir um PR, rode `npm run lint`, `npm run format:check` e `npm run test` localmente. Se um job falhar, corrija o problema na branch em vez de alterar o workflow para passar.

## Convenções

- Idioma do projeto (UI, README): **português (pt-BR)**
