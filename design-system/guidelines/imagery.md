# Imagery

> Princípio 2: **honestidade material** — cada elemento existe por uma razão.
> Se uma imagem não informa, ela não entra.

## Posição

Este produto é **tipográfico**, não ilustrado. O herói visual é o próprio caractere
japonês — 水 em 96px comunica mais que qualquer ilustração de uma cachoeira.

Ordem de preferência:

```
1. O caractere / a palavra em si   ← quase sempre a resposta
2. Diagrama funcional               ← ordem de traços, decomposição de radicais
3. Ícone                            ← navegação e ação
4. Ilustração                       ← raríssimo, e nunca decorativa
5. Fotografia                       ← não usada no produto
```

## O caractere como imagem

- Renderizado em **Noto Serif JP** (`.jp-serif`) em tamanho display — a serifa mostra a
  estrutura do traço, que é o que se está aprendendo.
- Nunca dentro de card colorido ou com sombra "flutuante": o caractere é conteúdo, não ornamento.
- Nunca esticado, rotacionado ou usado como textura de fundo. Um kanji não é padrão de papel de parede.
- Espaço em volta é generoso — a forma precisa respirar para ser lida.

## Ícones

- **lucide-react**, traço de 1.5–2px, tamanho 15–20px conforme o contexto.
- Sempre acompanhado de rótulo, exceto onde o significado é universal (busca, fechar) —
  e aí `aria-label` é obrigatório.
- Ícone **descreve a ação**, nunca decora um título.
- Um conceito, um ícone, em todo o produto. 復習 é sempre `RotateCcw`.

## Diagramas

O único material verdadeiramente ilustrativo aqui:

- **Ordem de traços** — o diagrama é a informação; anima quando os dados KanjiVG chegarem.
- **Decomposição de radicais** — 語 = 言 + 五 + 口, mostrado como composição, não como texto.
- **Grafo de conteúdo** — kanji ↔ vocabulário ↔ sentença, quando ajuda a orientar.

Regra: um diagrama tem de sobreviver em preto e branco. Se depende de cor para ser lido,
falhou também para daltônicos.

## Ilustração (raro)

Permitida apenas quando marca um **estado**, não quando enfeita conteúdo:

- Estado vazio: ícone contextual, não cena elaborada.
- Conclusão de sessão: uma marca de verificação, contida.

Sem mascotes. Sem personagens. Sem "corporate Memphis". O produto respeita a
seriedade do que se está aprendendo.

## Grão e textura

Há uma textura de papel (`.grain`) na moldura da aplicação em opacidade muito baixa.
Ela existe para dar calor ao branco e sugerir 和紙 — nunca deve ser perceptível
conscientemente. Se você a nota, está forte demais.

## Regras

- **Sem imagem puramente decorativa.** Se pode sair sem perda, deve sair.
- **Imagem informativa tem `alt`**; decorativa tem `alt=""`.
- **Nada de texto dentro de imagem** — não escala, não traduz, não é lido.
- **Sem stock photo.** Sem gente sorrindo com laptop.
- **Escuro e claro**: todo ativo funciona nos dois temas, ou tem par.
- **Peso**: nenhum ativo decorativo justifica atrasar o primeiro render.
