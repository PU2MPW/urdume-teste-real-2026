---
name: urdume-especificar
description: Escreve ou revisa uma spec funcional com requisitos rastreáveis RF-xx e critérios de aceite verificáveis, antes de qualquer código. Use quando o usuário pedir "spec", "especificar", "requisitos", "PRD", "documentar requisitos", ou antes de implementar uma funcionalidade que ainda não tem spec.
---

# Urdume — Especificar

## Entrada

`PLANO.md` aprovado (ou a descrição do usuário). Se o pedido for vago,
faça perguntas antes de escrever — volta para `/urdume:planejar` se faltar
propósito ou público.

## Passos

1. **Leia o contexto existente:** `AGENTS.md`, `PLANO.md`, specs em `specs/`,
   código relacionado se for brownfield.
2. **Decomponha em requisitos** com IDs estáveis `RF-01`, `RF-02`...
   Cada requisito descreve **comportamento observável**, não implementação.
3. **Escreva critérios de aceite** no formato `- [ ] Ação/entrada → resultado`.
   "Deve funcionar" não é critério; "com `localStorage` corrompido, exibe aviso
   e volta ao estado padrão" é.
4. **Descreva o modelo de dados** e as regras de negócio (limites, formats,
   estados) em tabela.
5. **Liste requisitos não funcionais** (stack, persistência, segurança,
   acessibilidade, testes).
6. **Declare explicitamente o fora de escopo.**
7. Salve em `SPEC.md` (projeto inteiro) ou `specs/NNNN-nome/spec.md`
   (funcionalidade específica), usando `templates/spec-template.md`.
8. **Valide:** `node scripts/validate-spec.js <arquivo>`. Corrija até passar.

## Saída

Spec válida (comando de validação exit 0) + tarefas derivadas no Kanban
(coluna `Especificando`).

## Verificação

- [ ] `node scripts/validate-spec.js <arquivo>` → OK.
- [ ] Todo RF-xx tem ao menos um critério de aceite.
- [ ] Fora de escopo está preenchido.
- [ ] Nenhum critério usa "funciona", "bonito", "rápido" sem medida.

## Próximo passo

`/urdume:desenhar` — registre as decisões técnicas antes de implementar.
