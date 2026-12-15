# LifeCycle

Projeto realizado durante o curso do Alura, para aprender sobre o ciclo de vida de um componente no Angular.

## Licença PrimeUI

A chave PrimeUI Community não fica no código. Ela é lida da variável
`PRIMEUI_LICENSE_KEY` e injetada no build por
`scripts/generate-environment.mjs` (arquivo gerado fora do git).

- Vercel: criar `PRIMEUI_LICENSE_KEY` em Production e Preview.
- Local: copiar `.env.example` para `.env.local` e preencher.
- Renovar a chave antes de dez/2027.

Apos salvar a variavel na Vercel, um novo deploy e necessario para o preview usa-la.
