# Components

Inventário por nível atômico. Cada componente lista onde vive, o que resolve, e os
estados que **precisa** ter definidos (hover / active / disabled / focus).

---

## Atoms

| Componente | Arquivo | Estados definidos |
| --- | --- | --- |
| **Button** | `ui/Button.tsx` | hover · **active (scale 0.97)** · disabled · focus-visible |
| **Badge / JlptBadge** | `ui/Badge.tsx` | estático; cor **+ rótulo** (nunca só cor) |
| **Skeleton** | `ui/Skeleton.tsx` | pulso; estático sob reduced-motion |
| **ProgressRing** | `ui/ProgressRing.tsx` | valor 0–1, animado por spring |
| **Icon** | `lucide-react` | 15–20px; `aria-label` quando sozinho |

**Button** — 4 variantes (`primary`, `secondary`, `ghost`, `danger`) × 3 tamanhos
(`sm` 32px, `md` 40px, `lg` 48px). Em toque, alvo mínimo de 44px vem do padding do
container quando o botão é `sm`.

## Molecules

| Componente | Arquivo | Notas |
| --- | --- | --- |
| **Card** | `ui/Card.tsx` | `interactive` adiciona hover-shadow + active-scale |
| **PageHeader** | `common/PageHeader.tsx` | título + japonês + descrição + slot de ação |
| **EmptyState** | `common/EmptyState.tsx` | ver `patterns/empty-states.md` |
| **LevelTabs** | `common/LevelTabs.tsx` | filtro JLPT; estado ativo por cor **e** peso |
| **Furigana** | `common/Furigana.tsx` | `<ruby>` nativo + `lang="ja"` |
| **AskTutorButton** | `common/AskTutorButton.tsx` | abre o painel com contexto do item |
| **KanjiCard** | `kanji/KanjiCard.tsx` | caractere + significado + leitura + maestria |
| **LessonQuiz** | `study/LessonQuiz.tsx` | grada na hora e explica; não é card de SRS |

## Organisms

| Componente | Arquivo | Notas |
| --- | --- | --- |
| **NavRail** | `shell/NavRail.tsx` | desktop; indicador ativo desliza (shared layout) |
| **TopBar** | `shell/TopBar.tsx` | **material translúcido**, conteúdo rola por baixo |
| **BottomNav** | `shell/BottomNav.tsx` | mobile; material; pílula ativa desliza |
| **CommandPalette** | `shell/CommandPalette.tsx` | ⌘K; materializa do topo (scale + blur) |
| **AssistantPanel** | `shell/AssistantPanel.tsx` | entra e sai pela direita (mesmo caminho) |
| **ReviewSession** | `review/ReviewSession.tsx` | gesto 1:1, velocity handoff, projeção de momento |
| **PassageReader** | `reading/PassageReader.tsx` | toggles de furigana / tradução / tamanho |
| **KanjiWriter** | `kanji/KanjiWriter.tsx` | canvas de traço com guia, undo, clear |
| **SettingsForm** | `settings/SettingsForm.tsx` | server action + validação zod |
| **ContentStudio** | `admin/ContentStudio.tsx` | autoria com ciclo draft → published |

---

## Regras de composição

1. **Átomo não conhece contexto.** `Button` não sabe que está num formulário de settings.
2. **Estado interativo é obrigatório.** Todo elemento clicável define hover, active,
   disabled e focus-visible — sem exceção.
3. **Raio aninhado diminui.** Botão dentro de card: `radius.sm` dentro de `radius.lg`.
4. **Nada de cor fora dos tokens.** Sem hex literal em componente; sempre
   `var(--color-*)`.
5. **Gesto tem sempre alternativa.** Swipe ⟷ botão ⟷ tecla.
6. **Componente que anima usa `src/lib/motion.ts`**, nunca duração/easing improvisados.
