---
name: urdume-seguranca
description: Aplica as travas de segurança do scaffold — varredura de segredos, .env fora do git, hook de pre-commit e revisão de entrada/saída. Use quando o usuário disser "segurança", "segredos", "chave vazou", ".env", "pre-commit", "antes de commitar", "está seguro?", ou ao final de toda entrega.
---

# Urdume — Segurança

## Entrada

Projeto pronto para entrega ou suspeita de vazamento.

## Regras duras

- **Nunca** escreva chaves, senhas, tokens, cookies ou dados pessoais em
  arquivos versionados nem na memória do agente. Registre apenas **onde** o
  segredo mora (variável de ambiente, cofre, arquivo local ignorado).
- **Nunca** peça ao usuário para colar um segredo no chat.
- Se houver segredo já versionado, **avise**; não apague nem force-push sem
  confirmação explícita. Recomende girar a chave no provedor.

## Passos

1. **Varredura:** `node scripts/check-secrets.js` → exit 0. Se encontrar algo,
   mostre arquivo:linha e o tipo, sem imprimir o valor completo.
2. **`.gitignore`:** confirme que `.env`, `.env.*` (exceto `.env.example`),
   `*.key`, `*.pem`, `credentials.json`, `*.pfx` estão ignorados.
3. **Hook:** instale o pre-commit em `.git/hooks/pre-commit` a partir de
   `security/pre-commit` (ou copie o conteúdo); ele roda a varredura e
   bloqueia o commit se houver achado.
4. **Entrada/saída:** confira que dados do usuário são validados e escapados
   (`textContent`, queries parametrizadas), e que mensagens de erro não
   devolvem stack trace ou segredos.
5. **Permissões:** rotas administrativas checam sessão; arquivos sensíveis
   não ficam em pastas servidas publicamente.

## Saída

Relatório: OK ou lista de achados P0 com correção.

## Verificação

- [ ] `node scripts/check-secrets.js` → exit 0.
- [ ] Nenhum segredo foi escrito na memória do agente.
- [ ] Hook instalado (quando o projeto é git).

## Próximo passo

`/urdume:handoff` — registre o estado final da sessão.
