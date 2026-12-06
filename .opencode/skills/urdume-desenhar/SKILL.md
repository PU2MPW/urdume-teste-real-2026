---
name: urdume-desenhar
description: Registra decisões de telas, navegação e arquitetura técnica derivadas da spec, antes da implementação. Use quando o usuário pedir "design", "telas", "mock", "arquitetura", "decisão técnica", "ADR", ou quando a spec estiver pronta e o código ainda não existir.
---

# Urdume — Desenhar

## Entrada

`SPEC.md` válida + `PLANO.md`. Decisões de produto já resolvidas.

## Passos

1. **Leia a spec e o estado atual do código** (se houver). Não reinvente o que
   já existe.
2. **Telas e fluxos:** descreva cada tela em texto estruturado — objetivo,
   elementos, estados (vazio, carregando, erro, preenchido), ações e
   navegação. Use wireframe ASCII quando ajudar.
   - Se houver ferramenta de imagem disponível, gere o mock; se não houver,
     entregue o wireframe e diga que o mock não foi gerado.
3. **Arquitetura:** defina módulos, responsabilidades, fronteiras e fluxo de
   dados. Desenhe em Mermaid quando houver mais de um módulo.
4. **ADRs:** para cada decisão estrutural (persistência, stack, autenticação,
   contrato de API), escreva um ADR com `templates/adr-template.md` em
   `docs/adr/NNNN-titulo.md`.
5. **Acessibilidade e responsividade:** alvos de toque, teclado, contraste,
   viewport pequeno. Vale para todas as telas, não como afterthought.
6. Salve tudo em `docs/design.md` + ADRs.

## Saída

`docs/design.md`, ADRs e tarefas de design no Kanban (coluna `Desenhando`).

## Verificação

- [ ] Cada RF-xx da spec aparece em alguma tela ou módulo.
- [ ] Todo estado (vazio/erro/carregando) está descrito.
- [ ] Decisões estruturais têm ADR correspondente.

## Próximo passo

`/urdume:implementar` — uma tarefa por vez, sempre contra a spec.
