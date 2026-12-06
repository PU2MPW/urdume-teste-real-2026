---
name: urdume-kanban
description: Gerencia o painel Kanban do projeto — criar tarefas a partir da spec, mover entre etapas, consultar o quadro e verificar limites WIP. Use quando o usuário disser "kanban", "quadro", "tarefa", "backlog", "criar tarefa", "mover tarefa", "o que está fazendo", ou no início/fim de cada fase do SDD.
---

# Urdume — Kanban

## Entrada

Pedido do usuário + `kanban/board.json`.

## Comandos

```bash
node scripts/kanban.js list                              # ver o quadro
node scripts/kanban.js board                             # JSON completo
node scripts/kanban.js init                              # criar quadro
node scripts/kanban.js add --title "..." --spec RF-01 --column backlog --priority alta
node scripts/kanban.js move <id> <coluna>
node scripts/kanban.js remove <id>                       # exige confirmação do usuário
```

Colunas padrão: `backlog` → `spec` → `design` → `todo` → `doing` → `review` → `done`.

## Passos

1. **Leia o quadro** antes de responder "o que está pendente".
2. **Derive tarefas da spec:** uma tarefa por RF-xx ou por critério de aceite
   grande o bastante para exigir código. Sempre com `--spec RF-xx`.
3. **Respeite os limites WIP:** se a coluna de destino estiver cheia, diga
   antes de mover e pergunte o que priorizar. Nunca exceda silenciosamente.
4. **Mova no início e no fim da execução:** `todo → doing` ao começar,
   `doing → review` ao terminar, `review → done` após revisão e UAT.
5. **Excluir só com confirmação.** Arquivar não existe neste quadro; remoção
   é definitiva.
6. Para ver visualmente, sirva a pasta: `npx serve .` e abra `kanban/index.html`.

## Saída

Quadro atualizado + resumo do que mudou.

## Verificação

- [ ] `node scripts/kanban.js list` mostra a tarefa na coluna esperada.
- [ ] Nenhuma coluna excedeu o limite sem aviso.

## Próximo passo

Depende da coluna: `spec` → `/urdume:especificar`, `design` →
`/urdume:desenhar`, `todo` → `/urdume:implementar`.
