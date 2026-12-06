---
name: urdume-handoff
description: Resume a sessão e grava o estado para que outra sessão ou outro agente continue sem que o usuário reexplique. Use ao encerrar uma sessão, ao pausar uma tarefa, quando o contexto ficar longo, ou quando o usuário disser "resuma", "salve o progresso", "continua depois", "handoff".
---

# Urdume — Handoff

## Entrada

Estado atual da sessão + quadro Kanban + specs.

## Passos

1. **Leia o quadro:** `node scripts/kanban.js list`.
2. **Liste o que mudou:** arquivos criados/editados, comandos rodados,
   decisões tomadas, erros corrigidos e pendências.
3. **Registre decisões** com contexto e consequência, não só o resultado.
   "Escolhemos localStorage porque não há servidor" é útil; "usei localStorage"
   não é.
4. **Atualize os artefatos do projeto:**
   - `PLANO.md` — fase atual e próximo passo,
   - `SPEC.md` / specs — checkboxes marcados,
   - `kanban/board.json` — colunas atualizadas,
   - `CHANGELOG.md` — entrada datada (se existir).
5. **Escreva o resumo** em `docs/handoff/AAAA-MM-DD.md` com:
   - Objetivo da sessão
   - Concluído
   - Em andamento (com ID da tarefa)
   - Bloqueios e por quê
   - Próximo passo exato (comando ou skill)
   - Decisões registradas
6. **Segredos nunca.** Anote apenas onde o segredo mora, nunca o valor.

## Saída

Handoff escrito + Kanban atualizado + próximo passo explícito.

## Verificação

- [ ] Outro agente conseguiria continuar só lendo o handoff.
- [ ] Nenhum segredo foi registrado.
- [ ] O próximo passo é uma ação concreta, não "continuar".
