# Onboarding — Primeiros 5 Minutos

> Entregue valor **antes** de pedir cadastro.

O erro clássico de app de estudo é abrir com um formulário. Quem chega quer saber se
consegue ler japonês — não quer criar conta.

## O fluxo de elite (4 telas)

```
Tela 1: Promessa — "O que você vai conseguir"
  - Uma frase impactante
  - Uma imagem que mostra o resultado
  - CTA: "Começar" (não "Criar conta")

Tela 2: Ação imediata — primeiro valor antes de cadastro
  - Deixe o usuário experimentar algo real
  - Formulário mínimo (email apenas)
  - Progresso visível (1 de 3)

Tela 3: Personalização — "Me conte sobre você"
  - Max 3 perguntas · visual, não texto · pular sempre disponível

Tela 4: Momento Aha — primeiro sucesso real
  - O usuário faz algo que funciona
  - Celebração genuína (não excessiva)
  - "Você acabou de [ação de valor]"
```

## Aplicado ao produto

| Tela | Conteúdo | Momento |
| --- | --- | --- |
| **1. Promessa** | "Leia japonês de verdade." Uma frase real com furigana, e a tradução aparecendo abaixo. CTA: **Começar**. | Entry point |
| **2. Ação imediata** | Três kanji (日 月 山). A pessoa toca um e vê significado + leitura + uma palavra que o usa. Zero cadastro. | Primeiro valor |
| **3. Personalização** | Três perguntas visuais: nível-alvo (N5–N1), minutos por dia, o que importa mais (kanji / conversa / leitura). Pular sempre visível. | Contexto |
| **4. Momento Aha** | Uma sessão de review de 3 cards. Ao fim: "Você acabou de revisar seus 3 primeiros kanji." E a fila do dia seguinte já existe. | Aha |

O **momento aha** deste produto é específico: *a pessoa reconhece um kanji que não
conhecia cinco minutos antes.* Todo o onboarding existe para chegar lá.

## As três perguntas de personalização

Mapeiam direto para o modelo do aprendiz — nada é perguntado à toa:

| Pergunta | Grava em | Usado por |
| --- | --- | --- |
| Qual seu alvo? | `LearnerState.targetLevel` | Study, recomendações, tutor |
| Quantos minutos por dia? | `Profile.dailyGoalMinutes` | Home, tamanho da fila |
| O que importa mais? | `LearnerState.weakAreas` | Ordenação do review |

**Regra:** se um dado perguntado não muda nada no produto, não pergunte.

## Estrutura do UX flow

```
1. Entry Point  — busca, indicação, link direto
2. Context      — "quero aprender japonês", cético quanto a apps
3. Action       — toca um kanji, revisa 3 cards
4. Feedback     — leitura + significado aparecem na hora; card responde ao gesto
5. Outcome      — reconhece 3 kanji; fila de amanhã criada
6. Next Step    — "Continue no N5" leva ao Study
```

## Regras

- **Nada de tour com tooltips.** Se a interface precisa ser explicada, conserte a interface.
- **Pular sempre visível**, nunca escondido em texto cinza-claro.
- **Progresso visível** (1 de 3) — a pessoa precisa saber que acaba.
- **Celebração contida.** Uma linha e um respiro. Sem confete.
- **O estado sobrevive ao cadastro.** O que a pessoa fez antes de criar conta continua depois.
- **Retorno ≠ primeiro uso.** Quem volta vê a fila do dia, nunca o onboarding de novo.

## Estados de retorno

| Situação | O que mostrar |
| --- | --- |
| Volta no mesmo dia | A fila, sem cerimônia |
| Volta depois de dias | "Bem-vindo de volta — X itens venceram." Sem culpa. |
| Volta depois de semanas | Oferecer sessão reduzida: "Comece leve: 10 cards." |

Nunca envergonhe quem sumiu. Vergonha não traz ninguém de volta.
