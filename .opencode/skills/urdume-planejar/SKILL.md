---
name: urdume-planejar
description: Transforma uma ideia vaga em um plano de projeto antes de qualquer spec ou código. Use quando o usuário descrever um projeto novo, uma funcionalidade grande, ou disser "planejar", "organizar a ideia", "por onde começar", "lean inception", ou quando ainda não há SPEC.md.
---

# Urdume — Planejar

## Entrada

A ideia do usuário, como ele a descreveu. Não reescreva antes de entender.

## Passos

1. **Leia o que existe.** `AGENTS.md`, `SPEC.md`, `PLANO.md`, `README.md`,
   `kanban/board.json`. Se nada existe, é greenfield.
2. **Faça perguntas antes de propor.** Mínimo 3, priorizando:
   - propósito (que problema resolve),
   - usuário (quem usa, em que contexto),
   - escopo (o que é obrigatório na primeira versão vs. o que pode esperar).
   Cada pergunta deve eliminar uma decisão de implementação.
3. **Registre as respostas** na tabela do template, com a consequência de
   cada uma.
4. **Escreva `PLANO.md`** a partir de `templates/plano-template.md`: ideia
   original, objetivo, público, escopo (MVP / depois / fora), restrições,
   fases e riscos.
5. **Diga o que fica de fora.** Fora de escopo explícito evita trabalho
   especulativo depois.

## Saída

`PLANO.md` na raiz do projeto + tarefas de planejamento no Kanban (coluna
`Backlog`).

## Verificação

- [ ] `PLANO.md` existe e tem objetivo, público, escopo e restrições.
- [ ] Pelo menos 3 perguntas foram respondidas pelo usuário.
- [ ] Nenhuma tecnologia foi escolhida sem necessidade declarada.

## Próximo passo

`/urdume:especificar` — transforme o plano aprovado em spec rastreável.
