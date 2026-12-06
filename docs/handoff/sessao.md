# Handoff — Sessão Diário de Hábitos com Streak

Data: 2026-12-06.

## Objetivo da sessão

Implementar e entregar o MVP do "Diário de Hábitos com Streak" (criar hábito,
marcar feito hoje, streak atual, histórico de 7 dias, persistência local) e
registrar o estado final para continuidade.

## Concluído

- Planejamento (`PLANO.md`) com escopo MVP/Pode esperar/Fora de escopo.
- Especificação (`SPEC.md`) com RF-01..RF-05 e critérios de aceite.
- Design (`docs/design.md`) com telas, arquitetura e ADRs 001/002/003.
- Implementação em `app.js` + `index.html` (código concentrado em `app.js`).
- UAT (`docs/uat/uat.md`) — todos os critérios de aceite passaram.
- Revisão (`docs/revisao.md`) — aprovado para entrega, sem P0/P1; P2/P3
  registrados para fase posterior.
- `node scripts/check-secrets.js` → OK (exit 0), sem segredos.

## Em andamento

Nenhuma tarefa em andamento. Kanban com 5 tarefas RF-01..RF-05 em `backlog`
(aguardando movimentação para `done` no fechamento formal, se aplicável).

## Bloqueios

Nenhum.

## Próximo passo exato

Mover as tarefas `task-61823df6-bbca` (RF-01), `task-ac8bc23b-d89c` (RF-02),
`task-a40cfa74-7c12` (RF-03), `task-cb4870d1-f605` (RF-04) e
`task-3514c5e0-8256` (RF-05) para a coluna `done` e publicar. Itens P2/P3
(refatoração em módulos e helper `fmtDate`) ficam para fase posterior.

## Decisões registradas

- Stack HTML/CSS/JS puro sem framework (ADR-001) — simplicidade do MVP.
- Persistência em localStorage chave `habitos-v1` com schema versionado (ADR-002).
- Identificador via `crypto.randomUUID()` com fallback (ADR-003).
- Código concentrado em `app.js` em vez dos módulos previstos em design.md —
  decisão pragmática para MVP; divergência registrada como P2 na revisão.
- Regra de dia civil: data local do dispositivo (YYYY-MM-DD), sem UTC.
- Streak atual: dias consecutivos marcados terminando em hoje; hoje não
  marcado → 0.
- Corrupção do localStorage → aviso + estado padrão vazio.
- Sem segredos versionados; validação de entrada no cliente.
