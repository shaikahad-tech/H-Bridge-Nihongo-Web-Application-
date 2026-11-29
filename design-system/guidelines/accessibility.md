# Accessibility — WCAG 2.1 AA

> Princípio 8: **acessibilidade como padrão, não como adicional.**
> Nada aqui é uma camada extra. Se precisa ser "adicionado depois", foi feito errado.

## Alvo

**WCAG 2.1 nível AA**, com as preferências de sistema respeitadas como cidadãs de
primeira classe (motion, transparência, contraste, tamanho de texto).

---

## 1. Contraste

| Conteúdo | Mínimo AA |
| --- | --- |
| Texto normal (< 18.66px) | **4.5:1** |
| Texto grande (≥ 18.66px bold / 24px) | **3:1** |
| Componentes de UI e bordas de foco | **3:1** |

- **Nunca comunique estado apenas por cor.** Nível JLPT tem cor **e** rótulo (N5, N4…).
  Erro tem cor **e** ícone **e** texto.
- Sobre material translúcido, texto cinza-claro perde contraste conforme o fundo rola:
  use peso um pouco maior e cor mais forte (vibrancy), não cinza chapado.
- Cor sozinha nunca distingue "correto" de "errado" no review — há rótulo e posição.

## 2. Alvos de toque

- **Mínimo 44 × 44px** em toque (`spacing.touch.min`).
- Padding invisível é válido para atingir o mínimo sem inchar o visual.
- **10px de histerese** antes de um gesto comprometer direção; permite cancelar
  arrastando de volta.

## 3. Teclado

Tudo que funciona no toque funciona no teclado.

| Onde | Teclas |
| --- | --- |
| Review | `Space`/`Enter` revela · `1–4` grada |
| Command palette | `⌘K`/`Ctrl+K` abre · `↑↓` navega · `Enter` executa · `Esc` fecha |
| Global | `Tab` percorre em ordem lógica · `Esc` fecha qualquer camada |

- **Foco visível sempre** — `:focus-visible` com anel de 3px (`shadow.focus`).
  Nunca `outline: none` sem substituto.
- **Sem armadilha de foco**, exceto dentro de modal — e lá o `Esc` sempre sai.
- Ordem do DOM = ordem visual. Nada de `tabindex` positivo.

## 4. Semântica e ARIA

- **HTML nativo primeiro.** `<button>` antes de `<div onClick>`. A melhor ARIA é a que
  não foi necessária.
- `aria-current="page"` no item de navegação ativo.
- `aria-label` em todo botão só-de-ícone (busca, tutor, fechar).
- `aria-pressed` em toggles (furigana, tradução, tamanho de texto).
- `aria-modal="true"` + `role="dialog"` em modais; `role="alert"` em erros.
- `aria-describedby` liga mensagem de erro ao campo; `aria-invalid` marca o campo.

## 5. Preferências do sistema

Três sinais independentes, todos implementados:

```css
@media (prefers-reduced-motion: reduce)      /* cross-fade no lugar de spring/slide */
@media (prefers-reduced-transparency: reduce) /* material vira sólido, blur removido */
@media (prefers-contrast: more)               /* superfícies sólidas + borda contrastante */
```

- Reduced motion **não** significa "sem feedback" — significa feedback não-vestibular.
  Opacidade e cor permanecem; movimento grande, parallax e overshoot saem.
- No review, com reduced motion o arraste é desligado e os botões de nota assumem.
- Evitar: fundo em movimento na viewport inteira, oscilação lenta (~0.2 Hz), salto
  abrupto de brilho ao trocar tema.

## 6. Texto e zoom

- **Respeitar o tamanho de texto do usuário.** Espaçamento em `rem`/`em`; layout escala
  junto com a fonte.
- Legível a **200% de zoom** sem rolagem horizontal.
- Sem `maximum-scale=1` nem `user-scalable=no`.
- Linha de leitura ≤ ~68 caracteres.

## 7. Idioma e conteúdo japonês

- `lang="ja"` no conteúdo japonês para o leitor de tela usar a voz correta —
  crítico num app bilíngue.
- Furigana em `<ruby>`/`<rt>` nativo: leitores de tela e o toggle de CSS funcionam.
- Campo de composição marcado `lang="ja"`.
- Áudio (síntese de voz) nunca é a **única** via: o transcript está sempre disponível.

## 8. Movimento e gesto

- **Todo gesto tem equivalente não-gestual.** Swipe para gradar ⟷ quatro botões ⟷ teclas 1–4.
- Nenhuma funcionalidade depende de arrastar, de multi-toque ou de precisão fina.
- Gesto pode ser cancelado voltando ao ponto de origem.

---

## Checklist de auditoria

- [ ] Contraste de texto ≥ 4.5:1 (3:1 para texto grande e bordas)
- [ ] Alvos de toque ≥ 44×44px
- [ ] Foco visível em todo elemento interativo
- [ ] Navegação completa por teclado, ordem lógica
- [ ] Botões só-de-ícone com `aria-label`
- [ ] Estado nunca comunicado só por cor
- [ ] `lang="ja"` no conteúdo japonês
- [ ] Todo gesto tem alternativa por botão/tecla
- [ ] `prefers-reduced-motion` / `-transparency` / `-contrast` respeitados
- [ ] Legível a 200% de zoom
- [ ] Erros ligados aos campos (`aria-describedby`, `aria-invalid`)
- [ ] Imagem informativa com `alt`; decorativa com `alt=""`
