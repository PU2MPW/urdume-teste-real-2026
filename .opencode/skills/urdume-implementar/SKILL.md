---
name: urdume-implementar
description: Implementa uma tarefa do Kanban seguindo a spec e o design, com mudanças mínimas e verificação imediata. Use quando o usuário disser "implementar", "codar", "fazer a tarefa X", "continuar a implementação", ou quando uma spec e um design já existem e falta escrever o código.
---

# Urdume — Implementar

## Entrada

Uma tarefa do Kanban (ID `task-...`) + a spec correspondente + design/ADRs.
Se não houver spec, pare e chame `/urdume:especificar`.

## Passos

1. **Anuncie o plano** em 2 a 5 passos com um critério de verificação para
   cada um. Exemplo: "1. adicionar validação → verify: testes de entrada
   inválida passam".
2. **Mova a tarefa** para `Fazendo` no Kanban antes de começar:
   `node scripts/kanban.js move <id> doing`.
3. **Leia só o necessário.** Abra os arquivos que a tarefa toca e o padrão
   existente ao redor. Não explore o repo inteiro por curiosidade.
4. **Mude o mínimo.** Sem abstração para uso único, sem refatoração vizinha,
   sem "melhorias" não pedidas. Remova apenas órfãos criados por você.
5. **Escape dados antes do DOM.** `textContent`, nunca `innerHTML` com texto
   do usuário.
6. **Verifique no mesmo trabalho:** rode testes/lint/typecheck disponíveis e
   mostre o resultado. Se não houver gate, crie um teste que reproduza o
   comportamento antes de dizer que está pronto.
7. **Atualize a spec** no mesmo commit se o comportamento mudou.
8. **Mova a tarefa** para `Revisão`: `node scripts/kanban.js move <id> review`.

## Saída

Código + testes verdes + tarefa em `Revisão`.

## Verificação

- [ ] Cada passo do plano foi verificado (comando e resultado mostrados).
- [ ] Spec e código não contradizem.
- [ ] Nenhum segredo foi introduzido.

## Próximo passo

`/urdume:testar` (critérios de aceite) e `/urdume:revisar` (qualidade), nessa ordem.
