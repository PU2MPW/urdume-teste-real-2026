# Especificação — [nome do projeto ou funcionalidade]

> Especificação escrita antes do código. Toda alteração de comportamento
> começa por aqui.

## 1. Visão geral

[O que é, para que serve, problema que resolve. 2 a 4 frases.]

## 2. Público-alvo

- [Quem usa]
- [Em qual contexto]

## 3. Requisitos funcionais

### RF-01 — [nome curto]

- [ ] Critério de aceite verificável (entrada → saída observável).
- [ ] Critério de aceite verificável.

### RF-02 — [nome curto]

- [ ] Critério de aceite verificável.

## 4. Requisitos não funcionais

- **Stack:** [tecnologias e versões]
- **Persistência:** [onde os dados vivem]
- **Segurança:** [segredos, permissões, validação]
- **Acessibilidade:** [alvo WCAG, teclado, toque]
- **Testes:** [como verificar]

## 5. Modelo de dados

```js
// Estrutura mínima; explicar cada campo.
{
  version: 1,
  items: []
}
```

### Regras de negócio

| Regra | Valor |
|---|---|
| [limite] | [valor] |

## 6. Critérios de aceite (resumo executável)

1. [Comando ou ação] → [resultado esperado].
2. [Comando ou ação] → [resultado esperado].

## 7. Fora de escopo

- [O que explicitamente NÃO será feito nesta versão]
