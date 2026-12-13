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

## Convenções

- Idioma do projeto (UI, README): **português (pt-BR)**
