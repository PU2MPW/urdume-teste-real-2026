# Specs

Uma pasta por funcionalidade, em ordem de implementação:

```
specs/
├── 0001-nome-da-feature/
│   ├── spec.md        # requisitos RF-xx + critérios de aceite
│   ├── design.md      # decisões técnicas (quando necessário)
│   └── tasks.md       # checklist de implementação
└── _templates/        # (opcional) modelos do time
```

## Regras

- Nenhuma funcionalidade entra em implementação sem `spec.md` validado:
  `node scripts/validate-spec.js specs/0001-nome/spec.md`.
- O `spec.md` é alterado **no mesmo trabalho** em que o comportamento muda.
- IDs `RF-01`, `RF-02`... são estáveis. Nunca renumere um requisito existente;
  adicione `RF-07a` se precisar detalhar.
- Critérios de aceite são verificáveis: comando/ação → resultado observável.
- Decisões estruturais vão para ADRs (`docs/adr/`), não para a spec.
