# Revisão — Diário de Hábitos com Streak

Data: 2026-12-06. Eixos: Spec, Padrão, Segurança, Simplicidade.

## 1. Diff lido

Arquivo principal: `app.js` (único arquivo JS de produção; HTML/CSS fora do escopo desta revisão). Módulos previstos em `docs/design.md` (storage.js/habits.js/ui.js) não foram separados — código concentrado em `app.js`. Corrupção tratada via `loadState()` retornando `null`.

## 2. Eixo Spec (RF-xx)

| RF | Status | Observação |
|---|---|---|
| RF-01 criar hábito | atendido | `app.js:194-201` push + saveState + render. Validação `app.js:183-189`. |
| RF-01 nome vazio/espaços | atendido | `validate()` desabilita botão e exibe erro. |
| RF-02 marcar feito hoje | atendido | `app.js:104-112`. |
| RF-02 sem duplicação | atendido | `completions.includes(today())` antes de push (`app.js:106`). |
| RF-02 desmarcar | atendido | filter do dia (`app.js:108`). |
| RF-03 streak atual | atendido | `calcStreak` (`app.js:34-49`); hoje não marcado → 0. |
| RF-03 lacuna reinicia | atendido | loop para ao não encontrar dia. |
| RF-04 histórico 7 dias | atendido | `last7Days()` retorna 7 datas (`app.js:51-63`). |
| RF-04 futuros não feitos | atendido | `last7Days` só passado+hoje. |
| RF-05 persistência | atendido | localStorage `habitos-v1`. |
| RF-05 corrompido → aviso+vazio | atendido | `app.js:16-26,66-67` + banner. |

Comportamento extra não especificado: nenhum identificado.

## 3. Eixo Padrão (AGENTS.md)

- Naming em português/inglês misturado mas consistente com o projeto.
- Tratamento de erro: `loadState` captura e sinaliza corrupção; OK.
- Idioma: UI em pt-BR; OK.
- Uso de `textContent` (não innerHTML) para dados do usuário: OK (`app.js:75,84,115,118,131,186-188`).

## 4. Eixo Segurança

- `node scripts/check-secrets.js` → OK: nenhum segredo encontrado (exit 0).
- Sem chaves/tokens no código.
- Entrada validada no cliente (nome 1-60, trim).
- Sem parâmetros SQL (não aplicável, sem backend).

## 5. Eixo Simplicidade

- Código concentrado em um único `app.js` em vez dos módulos previstos em `docs/design.md` (storage/habits/ui). Decisão pragmática para MVP; aceitável, mas diverge do design. Sugestão P2.
- `calcStreak` e `last7Days` duplicam formatação de data (YYYY-MM-DD) — pequena duplicação. P3.
- Nenhuma abstração de uso único criada. OK.

## 6. Achados priorizados

- P2 — `app.js` (todo o arquivo): módulos previstos (storage.js/habits.js/ui.js) não separados; divergência do design. Correção: opcional, refatorar em fases posteriores.
- P3 — `app.js:34-49,51-63`: duplicação de formatação de data. Correção: extrair helper `fmtDate(d)`.

Nenhum P0 ou P1.

## 7. Veredito

Aprovar para entrega. Todos os RF-xx atendidos; segurança OK; simplicidade aceitável para MVP. Achados P2/P3 podem ser endereçados em fase posterior.