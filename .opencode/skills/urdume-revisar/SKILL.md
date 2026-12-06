---
name: urdume-revisar
description: Revisa as mudanças contra a spec e os padrões do projeto antes de fechar uma tarefa. Use quando o usuário disser "revisar", "code review", "checar o diff", "está pronto?", ou após os testes passarem e antes de mover a tarefa para Feito.
---

# Urdume — Revisar

## Entrada

Diff das mudanças + spec correspondente + `AGENTS.md` + relatório UAT.

## Passos

1. **Leia o diff** (git diff ou arquivos alterados). Não confie no resumo de
   outra sessão.
2. **Eixo Spec:** o código faz exatamente o que os RF-xx pedem? Há comportamento
   extra não especificado? Há critério não atendido?
3. **Eixo Padrão:** o código segue as convenções de `AGENTS.md`? Naming,
   estrutura, tratamento de erro, idioma.
4. **Eixo Segurança:** texto do usuário escapado? Parâmetros parametrizados?
   Segredos fora do código? `node scripts/check-secrets.js`.
5. **Eixo Simplicidade:** existe abstração de uso único, código morto criado
   aqui, ou 200 linhas onde 50 bastam?
6. **Classifique os achados** em P0 (bloqueia), P1 (deve corrigir), P2 (pode
   esperar), P3 (sugestão). Para cada um: arquivo:linha, problema, correção.
7. **Não corrija automaticamente** se o usuário pediu só revisão. Apresente e
   pergunte.

## Saída

Relatório de revisão com achados priorizados e veredito (aprovar / devolver).

## Verificação

- [ ] Diff completo lido.
- [ ] Cada RF-xx foi conferido.
- [ ] P0/P1 listados com arquivo:linha e correção.

## Próximo passo

Se aprovado: `/urdume:kanban` move para `Feito` e `/urdume:handoff`.
Se devolvido: `/urdume:implementar` com a lista de correções.
