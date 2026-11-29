# Empty States

> Não mostre: "Nenhum item encontrado."
> Mostre: oportunidade.

Um estado vazio é a primeira coisa que muitos usuários vêem. Tratá-lo como erro é
desperdiçar o momento em que a pessoa está mais aberta a ser guiada.

## Anatomia

```
1. Ícone contextual      — o objeto que falta, não um "!" genérico
2. Título de oportunidade — "Ainda não há X" → o que existe, não o que falta
3. Descrição             — uma frase: por que está vazio e o que muda isso
4. CTA primário          — a ação exata que resolve
5. (Opcional) dica       — como começar, quando não é óbvio
```

Implementação: `src/components/common/EmptyState.tsx` — `icon`, `title`, `description`, `action`.

## Os três tipos

| Tipo | Causa | Tom |
| --- | --- | --- |
| **Primeiro uso** | Nada foi criado ainda | Convite. É uma oportunidade, não uma falha. |
| **Resultado vazio** | Busca/filtro sem correspondência | Prestativo. Sugira o próximo movimento. |
| **Tudo concluído** | O usuário terminou o trabalho | Celebração contida. Reconheça e ofereça o próximo passo. |

## Regras

- **Nunca beco sem saída.** Todo estado vazio oferece exatamente uma saída óbvia.
- **Diga o comando literal** quando a causa for de setup: `npm run db:seed`, não "carregue os dados".
- **Não culpe o usuário.** "Nenhum resultado para «X»" — não "Você não encontrou nada".
- **Um CTA primário.** Dois CTAs de mesmo peso não é escolha, é indecisão.
- **Sem ilustração decorativa.** Se a ilustração não informa, ela só ocupa espaço.

## Exemplos no produto

| Onde | Título | Descrição | CTA |
| --- | --- | --- | --- |
| Review sem cards | "Tudo em dia" | "Nada vence agora. Aprenda algo novo em Study, ou volte quando a fila encher." | Browse kanji |
| Busca de vocabulário | "Sem correspondência para «X»" | "Tente o kanji, a leitura em kana, ou uma única palavra em inglês." | — (a busca já está à mão) |
| Nível sem passagens | "Ainda não há passagens N2" | "A sala de leitura cresce com o corpus." | — |
| Grammar vazio | "Sem pontos neste nível" | "Rode `npm run fetch:syllabus` para o guia completo." | — |
| Content Studio sem permissão | "Apenas editores" | "Esta área é limitada a contas EDITOR e ADMIN." | — |

## Anti-padrões

```
✗ "Nenhum dado disponível."          → vago, sem saída
✗ "Erro: lista vazia."               → vazio não é erro
✗ Ilustração grande + zero instrução → bonito e inútil
✗ "Clique aqui para começar"         → o link diz o que ele faz, não "aqui"
```
