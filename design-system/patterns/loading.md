# Loading States

> Performance percebida > performance real.
> O usuário não mede milissegundos; ele mede incerteza.

## A escala de espera

| Duração | Padrão | Por quê |
| --- | --- | --- |
| **< 100ms** | Nada | Percebido como instantâneo. Um spinner aqui piora — pisca e some. |
| **100ms – 1s** | Feedback no elemento | O botão muda de estado. Nada de overlay. |
| **1s – 5s** | Skeleton com a forma real | Reserva o layout e antecipa o resultado. |
| **> 5s** | Progresso + o que está acontecendo | "Importando 12.633 kanji…" — determinado sempre que possível. |

## Skeleton, não spinner

Um spinner diz "espere". Um skeleton diz "isto é o que vem" — e evita o salto de
layout quando o conteúdo chega.

- O skeleton tem **a forma do conteúdo real** (mesma altura, mesmo número de linhas).
- Sem animação de brilho agressiva; um pulso lento e discreto basta.
- Componente: `src/components/ui/Skeleton.tsx`.

```
✓ Lista de kanji  → grade de cards vazios com a mesma medida
✓ Página de kanji → bloco do caractere + linhas de leitura
✗ Spinner central sobre a página inteira
```

## Optimistic UI

Quando a ação quase sempre dá certo e é reversível, **assuma sucesso**: atualize a
interface imediatamente e concilie depois.

No produto: **gradar um card de review** avança na hora; a persistência acontece em
segundo plano. A sessão nunca trava esperando a rede, e uma falha de escrita não
interrompe o estudo.

Não use optimistic UI quando a falha for provável, cara ou irreversível.

## Streaming e progresso longo

Para tarefas longas de CLI/servidor, reporte progresso incremental, não silêncio:

```
   ...upserted 2000/12633 kanji
   ...inserted 45000/218327 vocabulary items
```

O usuário precisa saber que algo avança, e quanto falta.

## Regras

- **Nunca bloqueie a entrada por causa de uma transição.** (ver `motion.json`)
- **Nunca troque skeleton por spinner por spinner de novo** — uma espera, um padrão.
- **Reserve o espaço.** Conteúdo que chega não deve empurrar o que já está na tela.
- **Estado de carregamento tem estado de erro correspondente.** Se pode carregar, pode falhar.
- `prefers-reduced-motion`: pulso do skeleton vira opacidade estática.
