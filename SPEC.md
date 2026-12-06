# Especificação — Diário de Hábitos com Streak

> Especificação escrita antes do código. Toda alteração de comportamento começa por aqui.

## 1. Visão geral

Diário de Hábitos com Streak é uma aplicação pessoal que permite a uma pessoa criar hábitos, marcar quando realizou cada um em um dia e visualizar sua sequência (streak) de dias consecutivos, motivando constância. Resolve a dificuldade de acompanhar rotinas diárias de forma simples, sem contas ou sincronização em nuvem, mantendo os dados no dispositivo do usuário.

## 2. Público-alvo

- Uma pessoa individual que deseja construir ou manter rotinas de hábitos.
- Uso diário, em sessões curtas (marcar o hábito do dia), em dispositivo próprio.

## 3. Requisitos funcionais

### RF-01 — Criar hábito

- [ ] Ao informar um nome não vazio, o hábito é criado e aparece na lista.
- [ ] Ao informar nome vazio ou apenas espaços, exibe mensagem de erro e não cria o hábito.

### RF-02 — Marcar hábito feito hoje

- [ ] Ao marcar um hábito como feito na data atual, o dia é registrado como concluído.
- [ ] Marcar novamente o mesmo hábito no mesmo dia não duplica o registro.
- [ ] Desmarcar um hábito feito hoje remove o registro do dia.

### RF-03 — Calcular e exibir streak atual

- [ ] Com dias consecutivos marcados até hoje, exibe a quantidade de dias consecutivos.
- [ ] Se o dia atual não estiver marcado, o streak exibe 0.
- [ ] Se houver lacuna de um dia não marcado, o streak reinicia a partir do próximo dia marcado.

### RF-04 — Visualizar histórico recente

- [ ] Exibe os últimos 7 dias com indicação de feito/não feito para cada hábito.
- [ ] Dias futuros não são exibidos como feitos.

### RF-05 — Persistir dados localmente

- [ ] Ao recarregar a aplicação, os hábitos e marcações persistem.
- [ ] Com armazenamento local corrompido, exibe aviso e volta ao estado padrão vazio.

## 4. Requisitos não funcionais

- **Stack:** HTML, CSS e JavaScript (ou framework leve a definir no desenho), sem backend obrigatório.
- **Persistência:** localStorage do navegador (ou armazenamento local equivalente).
- **Segurança:** Sem segredos ou chaves; validação de entrada no cliente; sem dados sensíveis versionados.
- **Acessibilidade:** Navegação por teclado; contraste mínimo WCAG AA; alvos de toque de 44px.
- **Testes:** Testes unitários para cálculo de streak e persistência; verificação manual de UI.

## 5. Modelo de dados

```js
// Estrutura mínima; explicar cada campo.
{
  version: 1,
  habits: [
    {
      id: "uuid",
      name: "nome do hábito",
      createdAt: "2026-12-06",
      completions: ["2026-12-06", "2026-12-05"]
    }
  ]
}
```

### Regras de negócio

| Regra | Valor |
|---|---|
| Dia civil | Data local do dispositivo (YYYY-MM-DD), sem fuso horário UTC. |
| Streak atual | Dias consecutivos marcados terminando em hoje; se hoje não marcado, 0. |
| Nome do hábito | 1 a 60 caracteres, sem espaços apenas. |
| Histórico recente | Últimos 7 dias incluindo hoje. |
| Persistência | Chave única no localStorage: `habitos-v1`. |

## 6. Critérios de aceite (resumo executável)

1. Criar hábito com nome válido → hábito aparece na lista e persiste após recarregar.
2. Marcar hábito feito hoje → dia marcado e streak atualizado.
3. Marcar mesmo hábito duas vezes no mesmo dia → apenas um registro.
4. Dia atual não marcado → streak exibe 0.
5. Lacuna de um dia não marcado → streak reinicia.
6. Histórico exibe últimos 7 dias com estado feito/não feito.
7. localStorage corrompido → aviso exibido e estado padrão vazio.

## 7. Fora de escopo

- Contas de usuário e sincronização em nuvem.
- Gamificação (badges, pontos, ranking).
- Integração com calendários externos.
- Multiusuário ou compartilhamento.
- Lembretes e notificações (fase posterior).
- Gráficos de progresso (fase posterior).
- Editar ou excluir hábito (fase posterior).
- Exportar ou importar dados (fase posterior).