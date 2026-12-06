---
name: urdume-testar
description: Executa os critérios de aceite da spec como teste guiado (UAT) e registra o resultado por requisito. Use quando o usuário pedir "testar", "UAT", "teste guiado", "validar critérios de aceite", ou depois de implementar uma tarefa e antes de movê-la para Feito.
---

# Urdume — Testar

## Entrada

Spec com critérios `- [ ]` + código implementado + tarefa em `Revisão`.

## Passos

1. **Extraia os critérios** de cada RF-xx para uma checklist.
2. **Execute cada critério de verdade.** Prefira comandos (`node --test`,
   `curl`, script, Playwright, abrir a página no navegador). Não marque um
   critério só porque "o código parece certo".
3. **Teste também o caminho infeliz:** entrada inválida, dados corrompidos,
   permissão negada, viewport de 375 px.
4. **Verifique segurança:** `node scripts/check-secrets.js` → exit 0.
5. **Registre o resultado** em `docs/uat/NNNN-feature.md` com uma tabela:
   critério | como foi testado | resultado | evidência (comando/saída).
6. **Marque os checkboxes da spec** que passaram. Se algum falhou, desmarque
   e abra uma tarefa no Kanban em `A fazer` com o ID do RF afetado.
7. **Não aprove com erro pendente.** Diga explicitamente o que ficou de fora.

## Saída

Relatório UAT + spec atualizada + decisão: aprovar ou devolver.

## Verificação

- [ ] Todo critério da spec tem uma linha no relatório.
- [ ] Cada "passou" tem comando/saída anexados.
- [ ] `check:secrets` limpo.

## Próximo passo

`/urdume:revisar` — revisão de código contra a spec.
