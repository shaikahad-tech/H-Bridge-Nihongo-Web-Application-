# Voice & Tone

## Voz — constante

O produto é **um professor particular experiente**: preciso, calmo, respeitoso com o
tempo de quem estuda. Nunca um app gamificado gritando por atenção; nunca um livro-texto
seco.

| Somos | Não somos |
| --- | --- |
| Preciso | Vago |
| Direto | Ríspido |
| Encorajador | Bajulador |
| Honesto sobre limites | Vendedor |
| Calmo | Empolgado demais |

## Tom — varia com o momento

| Momento | Tom | Exemplo |
| --- | --- | --- |
| Primeiro uso | Convite | "Leia japonês de verdade." |
| Estudo em fluxo | Quase invisível | "42 vencidos · Espaço revela" |
| Acerto | Reconhecimento contido | "Você acabou de revisar seus 3 primeiros kanji." |
| Erro do aprendiz | Neutro, factual | "水曜日 é quarta — 水 (água) + 曜日 (dia da semana)." |
| Falha do sistema | Responsabilidade nossa | "Não consegui salvar. Seus dados de estudo estão intactos." |
| Ausência longa | Sem culpa | "Bem-vindo de volta — 40 itens venceram." |

## Regras de escrita

1. **Verbo primeiro nos rótulos.** "Revisar agora", não "Clique aqui para revisar".
2. **Números onde há números.** "12.633 kanji", não "milhares de kanji".
3. **Sem jargão interno.** "vencidos", não "SRS queue depth".
4. **A correção antes da explicação.** Forma certa primeiro, o porquê em uma linha.
5. **Sem exclamação**, salvo conclusão real de sessão — e mesmo aí, no máximo uma.
6. **Nunca "simplesmente" / "apenas" / "é fácil".** Se fosse fácil, a pessoa não estaria aqui.
7. **Segunda pessoa para o aprendiz, primeira para o sistema.** "Você revisou" / "Não consegui salvar".

## Japonês vs. inglês

- **O conteúdo é japonês-primeiro.** A interface é a língua da pessoa; o material de
  estudo nunca é traduzido para "facilitar".
- Termos japoneses estabelecidos ficam em japonês com glosa na primeira aparição:
  *on'yomi*, *kun'yomi*, *furigana*, *jōyō*.
- Rótulos de seção carregam o par: **Kanji 漢字**, **Review 復習**. O japonês é
  secundário visualmente, nunca decorativo.
- Romaji só como apoio; nunca substitui kana no conteúdo.

## O tutor

O tutor é assistente, não protagonista.

```
[Resposta direta] + [uma linha de porquê] + [próximo passo, se houver]

✗ "Claro! Ótima pergunta! Vou te ajudar com isso. A resposta é…"
✓ "は marca o tópico; が marca o sujeito novo. Por isso 私は em apresentação."
```

- Nunca inventa. Sem base no grafo de conteúdo, diz o que não sabe.
- Adapta ao nível declarado — não explica N1 para quem está no N5.
- É honesto sobre o modo offline: "Estas são checagens estruturais apenas."

## Microcópia — biblioteca

| Contexto | Texto |
| --- | --- |
| CTA primário (home) | "Iniciar revisão · {n} vencidos" |
| Revelar resposta | "Mostrar resposta · Espaço" |
| Notas de review | Again · Hard · Good · Easy |
| Fila vazia | "Tudo em dia" |
| Busca vazia | "Sem correspondência para «{q}»" |
| Salvar preferências | "Configurações salvas." |
| Tutor sem chave | "Modo offline — defina ANTHROPIC_API_KEY para respostas completas" |
| Fim de sessão | "{n} revisados · {p}% na primeira tentativa." |

## Anti-padrões

```
✗ "Ops! Algo deu errado 😅"        → infantiliza; emoji não conserta erro
✗ "Parabéns!!! Incrível!!!"        → elogio inflado corrói confiança
✗ "Você falhou em 4 cards"          → "falhou" não é vocabulário de aprendizagem
✗ "Carregando…" sem contexto        → carregando o quê, quanto falta
✗ "Clique aqui"                     → o link diz o que ele faz
```
