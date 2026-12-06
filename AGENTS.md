# Constituição do projeto (Urdume)

Estas regras valem para mim (agente) e para qualquer humano usando este
scaffold. Se houver conflito com uma instrução pontual do usuário, a
instrução do usuário prevalece — mas o conflito deve ser dito em voz alta.

## 1. Especificar antes de codar

- Nenhuma linha de código de produção sem uma spec aprovada em `specs/`.
- Toda spec tem IDs rastreáveis (`RF-01`, `RF-02`...) e critérios de aceite
  verificáveis. "Funciona" não é critério de aceite.
- Se o pedido for vago, faça perguntas antes de escrever. Silêncio não é
  aprovação.

## 2. Simplicidade primeiro

- Mínimo de código que resolve o problema. Nada especulativo.
- Sem abstração para uso único, sem "flexibilidade" não pedida, sem tratamento
  de erro para cenário impossível.
- Se uma mudança toca 200 linhas onde 50 bastam, reescreva.

## 3. Mudanças cirúrgicas

- Toque só o necessário. Não "melhore" código vizinho, comentários ou
  formatação sem motivo.
- Não remova código morto pré-existente sem pedido; apenas mencione.
- Remova importos/variáveis que **suas** mudanças tornaram órfãos.

## 4. Execução orientada a objetivo

- Transforme tarefas em critérios verificáveis: "adicionar validação" →
  "escrever testes para entradas inválidas e fazê-los passar".
- Declare o plano antes de começar e marque cada passo como verificado.

## 5. Segurança é trava, não recomendação

- **Nunca** escreva chaves, senhas, tokens ou cookies em arquivos versionados
  nem na memória do agente. Registre apenas **onde** o segredo mora.
- `.env`, `*.key`, `*.pem`, `credentials.json` devem estar no `.gitignore`.
- Rode `node scripts/check-secrets.js` antes de qualquer commit. Se houver
  arquivo de segredo já versionado, avise — não apague sem confirmação.

## 6. Idioma e honestidade

- Especificações, código e documentação em **português do Brasil** quando o
  projeto for brasileiro.
- Não finja que verificou. Mostre o comando e o resultado.
- Se uma ferramenta falhar (rate limit, login, permissão), diga isso; não
  invente conteúdo para preencher a lacuna.

## 7. Handoff

- Ao encerrar, atualize `PLANO.md`, `kanban/board.json` e o resumo de sessão.
- O próximo agente deve conseguir continuar sem que o humano reexplique.
