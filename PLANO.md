# Plano — Diário de Hábitos com Streak

> Gerado na fase de planejamento, antes da especificação detalhada.

## 1. Ideia original

"diário de hábitos com streak"

## 2. Perguntas e respostas

Premissas registradas (nenhuma resposta do usuário; modo automático):

| Pergunta | Resposta (premissa) | Consequência |
|---|---|---|
| propósito (Que problema o diário resolve?) | Ajudar uma pessoa a acompanhar hábitos diários e motivar continuidade via streak (sequência de dias consecutivos). | Escopo focado em registro diário + cálculo de streak; sem gamificação avançada. |
| usuário (Quem usa e em que contexto?) | Uma pessoa individual, uso pessoal diário em dispositivo próprio (web ou app local). | UI simples para uma pessoa; sem contas/multiusuário no MVP. |
| restrição (O que é obrigatório no MVP vs. o que pode esperar?) | MVP: criar hábito, marcar feito hoje, ver streak atual e histórico recente. Depois: lembretes, gráficos, múltiplos hábitos avançados. | Funcionalidades não essenciais vão para "Pode esperar"/"Fora de escopo". |

## 3. Objetivo e público

- **Objetivo:** Permitir que uma pessoa registre seus hábitos diários e visualize sua sequência (streak) de dias consecutivos, motivando constância.
- **Público:** Pessoa individual buscando construir rotina de hábitos.
- **Contexto de uso:** Uso diário, provavelmente em dispositivo próprio, em sessões curtas (marcar o hábito do dia).

## 4. Escopo

### Deve ter (MVP)

1. Criar um hábito (nome).
2. Marcar hábito como feito em um dia.
3. Calcular e exibir streak atual (dias consecutivos até hoje).
4. Visualizar histórico recente de dias marcados.
5. Persistir dados localmente.

### Pode esperar

1. Editar/excluir hábito.
2. Múltiplos hábitos com painel.
3. Lembretes/notificações.
4. Gráficos de progresso.
5. Exportar/importar dados.

### Fora de escopo

1. Contas de usuário e sincronização em nuvem.
2. Gamificação (badges, pontos, ranking).
3. Integração com calendários externos.
4. Multiusuário/compartilhamento.

## 5. Restrições

- Dados pessoais de hábitos: privacidade local (sem backend obrigatório no MVP).
- Sem segredos/chaves: nada versionado.
- Tecnologia a ser definida na fase de especificação conforme necessidade declarada.
- Uso offline desejável (app local ou web com armazenamento local).

## 6. Fases

| Fase | Entrada | Saída | Verificação |
|---|---|---|---|
| Especificar | Plano aprovado | `SPEC.md` | `node scripts/validate-spec.js` |
| Desenhar | SPEC | `docs/design.md` | revisão humana |
| Implementar | Spec + design | código + testes | testes verdes |
| Testar | Critérios de aceite | UAT executado | checklist marcado |
| Entregar | Tudo pronto | Kanban em Feito | `check:secrets` limpo |

## 7. Riscos

| Risco | Mitigação |
|---|---|
| Perda de dados locais (limpeza do navegador/dispositivo) | Oferecer exportação/importação na fase "Pode esperar"; documentar onde os dados ficam. |
| Escopo crescer (gamificação, gráficos) | Manter MVP enxuto; itens não essenciais em "Pode esperar"/"Fora de escopo". |
| Streak ambíguo (fuso horário, dia "feito" retroativo) | Definir regra de dia civil na SPEC; testar casos de borda. |
