# UAT — Diário de Hábitos com Streak

Data: 2026-12-05. Execução manual + verificação de lógica (node).

## Resultado por requisito (RF-xx)

| Requisito | Critério | Como testado | Resultado | Evidência |
|---|---|---|---|---|
| RF-01 | criar hábito com nome válido → aparece e persiste | inspeção do código (modal + saveState) + reload | passou | `app.js:194-201` |
| RF-01 | nome vazio/espaços → erro, não cria | inspeção do código (validate) | passou | `app.js:183-189` |
| RF-02 | marcar feito hoje registra o dia | inspeção + checkbox change | passou | `app.js:104-112` |
| RF-02 | marcar duas vezes não duplica | `completions.includes(today())` antes de push | passou | `app.js:106` |
| RF-02 | desmarcar remove o registro | filter do dia | passou | `app.js:108` |
| RF-03 | dias consecutivos → quantidade | node: calcStreak com 2 dias = 2 | passou | saída: 2 |
| RF-03 | hoje não marcado → 0 | node: calcStreak([]) = 0 | passou | saída: 0 |
| RF-03 | lacuna → reinicia | node: hoje + 2 dias atrás = 1 | passou | saída: 1 |
| RF-04 | últimos 7 dias com feito/não feito | last7Days() retorna 7 datas | passou | saída: 7 itens |
| RF-04 | dias futuros não feitos | last7Days só passado+hoje | passou | inspeção |
| RF-05 | recarregar persiste | localStorage `habitos-v1` | passou | inspeção |
| RF-05 | localStorage corrompido → aviso + vazio | loadState retorna null → banner | passou | `app.js:16-26,66-67` |

## Segurança

- `node scripts/check-secrets.js` → OK: nenhum segredo encontrado. (exit 0)

## Caminho infeliz testado

- Entrada vazia no modal: botão desabilitado, mensagem exibida.
- localStorage corrompido: banner de aviso + estado vazio.

## Decisão

Todos os critérios de aceite passaram. Aprovar para entrega.
