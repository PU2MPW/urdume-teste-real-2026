# Design — Diário de Hábitos com Streak

## 1. Telas e fluxos

### Tela principal — Lista de hábitos

- **Objetivo:** visualizar hábitos, marcar feito hoje, ver streak e histórico recente.
- **Elementos:**
  - Cabeçalho com título e botão "Novo hábito".
  - Lista de hábitos (cards). Cada card: nome, checkbox "Feito hoje", streak atual (número + ícone), faixa de histórico dos últimos 7 dias.
  - Estado vazio: mensagem "Nenhum hábito ainda" + botão "Criar primeiro hábito".
  - Estado de erro de armazenamento: banner "Não foi possível carregar seus dados. Estado vazio restaurado."
- **Ações:** marcar/desmarcar feito hoje; criar hábito (abre modal/inline); recarregar histórico.
- **Navegação:** única tela; modal de criação sobreposta.

### Modal — Criar hábito

- **Objetivo:** informar nome do novo hábito.
- **Elementos:** campo de texto (label "Nome do hábito"), contador de caracteres, botão "Criar", botão "Cancelar", mensagem de erro inline.
- **Estados:** vazio (botão desabilitado), preenchido (botão ativo), erro (nome vazio/espaços ou >60 chars).
- **Ações:** submit cria hábito e fecha modal; cancelar fecha sem criar.

### Wireframe ASCII

```
+--------------------------------------+
| Diário de Hábitos        [+ Novo]    |
+--------------------------------------+
| [ ] Beber água          streak: 3    |
|     Seg Ter Qua Qui Sex Sab Dom       |
|      ✓   ✓   ✓   ·   ·   ·   ·       |
+--------------------------------------+
| [✓] Ler 20 min          streak: 1    |
|     Seg Ter Qua Qui Sex Sab Dom       |
|      ·   ·   ·   ·   ·   ·   ✓       |
+--------------------------------------+
| (vazio) Nenhum hábito ainda          |
| [+ Criar primeiro hábito]            |
+--------------------------------------+
```

## 2. Arquitetura

Módulos (arquivos JS):

- `storage.js` — leitura/escrita no localStorage (`habitos-v1`), validação de schema, fallback seguro.
- `habits.js` — domínio: criar hábito, marcar/desmarcar, calcular streak, histórico de 7 dias.
- `ui.js` — renderização do DOM, eventos, modal, mensagens.
- `app.js` — inicialização: carrega dados, binda eventos, renderiza.

Fluxo de dados: `storage` ↔ `habits` (estado em memória) → `ui` renderiza. Eventos do usuário chamam `habits`, que persiste via `storage` e re-renderiza.

```mermaid
flowchart LR
  U[Usuário] --> UI[ui.js]
  UI --> H[habits.js]
  H --> S[storage.js]
  S --> LS[(localStorage)]
  S --> H
  H --> UI
```

## 3. ADRs

### ADR-001 — Stack frontend

- **Data:** 2026-12-06
- **Status:** aceita
- **Contexto:** MVP sem backend, uso local, testes unitários para streak/persistência.
- **Decisão:** HTML + CSS + JavaScript puro (ES modules), sem framework.
- **Alternativas:** React/Vue (overhead), Svelte (build step). Simplicidade vence.
- **Consequências:** código direto; testes via node com módulos; sem build step.

### ADR-002 — Persistência

- **Data:** 2026-12-06
- **Status:** aceita
- **Contexto:** dados pessoais, offline, sem conta.
- **Decisão:** localStorage com chave `habitos-v1`, schema versionado (`version: 1`).
- **Alternativas:** IndexedDB (complexo), arquivo local (sem API web). localStorage suficiente.
- **Consequências:** limite ~5MB; corrupção tratada com aviso + estado vazio.

### ADR-003 — Identificador de hábito

- **Data:** 2026-12-06
- **Status:** aceita
- **Decisão:** `crypto.randomUUID()` (fallback simples com timestamp+random).
- **Consequências:** sem dependência externa.

## 4. Acessibilidade e responsividade

- Alvos de toque mínimo 44px para checkbox e botões.
- Navegação por teclado: Tab/Enter/Space; modal com foco preso e Esc para fechar.
- Contraste mínimo WCAG AA (texto sobre fundo).
- Viewport pequeno: layout em coluna única abaixo de 480px; histórico em scroll horizontal se necessário.
- Labels associados a inputs; mensagens de erro com `role="alert"`.

## 5. Verificação

- [x] RF-01 (criar hábito) → Tela principal + Modal criar.
- [x] RF-02 (marcar feito hoje) → checkbox no card.
- [x] RF-03 (streak atual) → exibido no card.
- [x] RF-04 (histórico 7 dias) → faixa no card.
- [x] RF-05 (persistência) → storage.js.
- [x] Estados vazio/erro/carregando descritos.
- [x] Decisões estruturais com ADR (001, 002, 003).
