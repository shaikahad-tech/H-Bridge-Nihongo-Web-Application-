# PRODUCT DESIGN — Nível Apple

## Overview

Design de produto nível Apple — sistemas visuais, UX flows, acessibilidade, linguagem
visual proprietária, design tokens, prototipagem e handoff. Cobre Figma, design systems,
tipografia, cor, espaçamento, motion design e princípios de design cognitivo.

Ativar para: criar design system, definir visual language, revisar UX, acessibilidade,
tokens de design, branding de produto, UI critique.

### When to Use This Skill

- When you need specialized assistance with this domain

### Do Not Use This Skill When

- The task is unrelated to product design
- A simpler, more specific tool can handle the request
- The user needs general-purpose assistance without domain expertise

## How It Works

> "Design is not just what it looks like and feels like. Design is how it works."
> — Steve Jobs

---

## Os 10 Princípios De Jony Ive / Apple

1. **Simplicidade radical** — remova tudo que não é essencial
2. **Honestidade material** — cada elemento existe por uma razão
3. **Menos é mais** — restraint é uma decisão de design
4. **Coerência sistêmica** — tudo faz parte de um sistema único
5. **Detalhes importam** — o usuário sente, mesmo sem notar
6. **Função define forma** — a estética serve ao propósito
7. **Durabilidade** — design que envelhece bem
8. **Acessibilidade como padrão** — não como adicional
9. **Continuidade entre telas** — experiência unificada
10. **Surpresa deleitosa** — o inesperado que encanta

### Design Cognitivo

- **Carga cognitiva zero** — o usuário nunca deve pensar
- **Affordances claras** — o que é clicável parece clicável
- **Feedback imediato** — toda ação tem resposta visual
- **Erros previnem-se** — design que impossibilita erros

---

## Estrutura De Um Design System De Elite

```
design-system/
├── tokens/
│   ├── colors.json       # paleta completa com semântica
│   ├── typography.json   # escala tipográfica
│   ├── spacing.json      # grid e espaçamento
│   ├── shadows.json      # elevação e profundidade
│   ├── motion.json       # duração e easing
│   └── radius.json       # bordas arredondadas
├── components/
│   ├── atoms/            # Button, Input, Icon, Badge
│   ├── molecules/        # Card, Form, NavItem
│   └── organisms/        # Header, Sidebar, Modal
├── patterns/
│   ├── onboarding.md     # primeiro acesso
│   ├── empty-states.md   # estados vazios
│   ├── loading.md        # estados de carregamento
│   └── errors.md         # tratamento de erros
└── guidelines/
    ├── voice-tone.md     # voz e tom
    ├── imagery.md        # fotografia e ilustração
    └── accessibility.md  # WCAG 2.1 AA
```

### Design Tokens — Exemplo Auri

```json
{
  "color": {
    "brand": {
      "primary": "#6C63FF",
      "primary-dark": "#5A52E0",
      "accent": "#FF6B6B",
      "surface": "#F8F7FF"
    },
    "semantic": {
      "success": "#22C55E",
      "warning": "#F59E0B",
      "error": "#EF4444",
      "info": "#3B82F6"
    },
    "neutral": {
      "900": "#111827",
      "800": "#1F2937",
      "600": "#4B5563",
      "400": "#9CA3AF",
      "200": "#E5E7EB",
      "50":  "#F9FAFB"
    }
  },
  "typography": {
    "display": { "size": "48px", "weight": "700", "line": "1.1" },
    "h1": { "size": "36px", "weight": "700", "line": "1.2" },
    "h2": { "size": "28px", "weight": "600", "line": "1.3" },
    "body": { "size": "16px", "weight": "400", "line": "1.6" },
    "small": { "size": "14px", "weight": "400", "line": "1.5" }
  },
  "spacing": {
    "xs": "4px", "sm": "8px", "md": "16px",
    "lg": "24px", "xl": "32px", "2xl": "48px", "3xl": "64px"
  },
  "radius": {
    "sm": "4px", "md": "8px", "lg": "12px",
    "xl": "16px", "full": "9999px"
  },
  "shadow": {
    "sm": "0 1px 3px rgba(0,0,0,0.12)",
    "md": "0 4px 12px rgba(0,0,0,0.15)",
    "lg": "0 8px 24px rgba(0,0,0,0.18)",
    "xl": "0 20px 60px rgba(0,0,0,0.22)"
  },
  "motion": {
    "fast": "150ms ease-out",
    "normal": "250ms ease-in-out",
    "slow": "400ms cubic-bezier(0.34, 1.56, 0.64, 1)"
  }
}
```

---

## Estrutura De Um UX Flow

```
1. Entry Point (como o usuário chega)
2. Context (o que o usuário sabe/quer)
3. Action (o que o usuário faz)
4. Feedback (resposta imediata do sistema)
5. Outcome (o que o usuário conseguiu)
6. Next Step (o que vem depois naturalmente)
```

### Onboarding De Elite (Primeiros 5 Minutos)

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
  - Max 3 perguntas
  - Visual, não texto
  - Pular disponível sempre

Tela 4: Momento Aha — primeiro sucesso real
  - O usuário faz algo que funciona
  - Celebração genuína (não excessiva)
  - "Você acabou de [ação de valor]"
```

### Empty States Que Encantam

```
Não mostre: "Nenhum item encontrado"
Mostre:
  - Ilustração contextual
  - Mensagem de oportunidade: "Ainda não há [X]. Crie o primeiro!"
  - CTA primário
  - Talvez: dica de como começar
```

---

## Princípios Únicos Para Voice UI

1. **Zero carga visual** — o usuário não vê nada (apenas ouve)
2. **Reversibilidade fácil** — "desfazer" é sempre possível
3. **Confirmação opcional** — só para ações irreversíveis
4. **Variedade de resposta** — nunca a mesma frase duas vezes
5. **Silêncio é ok** — pausa de 2s antes de perguntar se precisa de ajuda

### Estrutura De Resposta De Voz

```
[Hook opcional] + [Resposta core] + [Ação ou pergunta]

Ruim: "Desculpe, não entendi o que você disse. Pode repetir?"
Bom:  "Não captei bem. Pode repetir de outro jeito?"

Ruim: "Claro! Posso ajudar com isso. A resposta para sua pergunta é..."
Bom:  "A resposta é: [resposta direta]"
```

### Scripts De Interação Auri

```
Primeiro uso:
"Oi! Sou a Auri. Pode me perguntar qualquer coisa — de decisões de negócio
a ideias criativas. Como posso ajudar hoje?"

Retorno (usuário já conhecido):
"Bem-vindo de volta! Onde paramos foi em [tópico]. Quer continuar?"

Não entendeu:
"Não peguei bem. Tenta de outro jeito?"

Encerramento:
"Qualquer coisa, é só chamar. Até logo!"
```

---

## Framework De Crítica Construtiva

```
1. OBSERVAÇÃO: O que eu vejo (sem julgamento)
   "Noto que o botão principal está no canto inferior direito"

2. PRINCÍPIO: Qual princípio está sendo testado
   "Hierarquia visual e posicionamento de CTA primário"

3. IMPACTO: O que isso causa ao usuário
   "Usuários que usam o polegar precisam esticar para alcançá-lo"

4. ALTERNATIVA: Sugestão construtiva
   "Considerar posicionar acima do fold, centralizado"

5. TRADE-OFF: O que se perde/ganha
   "Mais acessível, mas perde área para conteúdo"
```

### Checklist De Crítica De UI

- [ ] Hierarquia visual clara (o olho sabe para onde ir)
- [ ] Contraste adequado (WCAG AA: 4.5:1 para texto)
- [ ] Tamanho de toque mínimo (44x44px em mobile)
- [ ] Consistência com design system
- [ ] Estados interativos definidos (hover/active/disabled/focus)
- [ ] Responsividade (mobile-first)
- [ ] Loading states e empty states
- [ ] Tratamento de erros com mensagem útil
- [ ] Acessibilidade (labels, roles ARIA, keyboard nav)
- [ ] Performance percebida (skeleton screens, optimistic UI)

---

## Conceito Visual

A Auri é inteligência com calor humano. Não é um robô — é uma presença.
A identidade visual deve comunicar: **sofisticação acessível**.

### Paleta Principal

```
Roxo Auri:     #6C63FF  — identidade, inteligência, inovação
Rosa Auri:     #FF6B9D  — calor, empatia, humanidade
Branco Puro:   #FFFFFF  — clareza, espaço, respiro
Grafite Suave: #1A1A2E  — autoridade, profundidade, noite
```

### Tipografia

```
Display/Títulos: Inter (ou SF Pro para Apple) — Bold 700
Corpo de texto:  Inter Regular 400 — linha 1.6
Mono/Código:     JetBrains Mono — para elementos técnicos
```

### Logo Conceito

```
Forma: Onda de áudio estilizada formando a letra "A"
Cor: Gradiente roxo → rosa (esquerda para direita)
Espaço negativo: Sugestão de microfone ou ear
Versão dark/light: Ambas definidas
Tamanho mínimo: 24px (ícone), 120px (lockup completo)
```

---

## Stack De Design

| Ferramenta | Uso |
| --- | --- |
| Figma | Design de UI, prototipagem, handoff |
| FigJam | User journeys, workshops, ideação |
| Zeroheight | Documentação do design system |
| Lottie | Animações (exportadas do After Effects/Figma) |
| Mobbin | Referência de patterns de UI |
| Screenlane | Inspiração de UI real |

### Processo De Design Sprint (5 Dias)

```
Segunda: Entender — pesquisa, user interviews, definir o problema
Terça:   Divergir — crazy 8s, sketches individuais, lightning demos
Quarta:  Decidir — vote, storyboard, decisão final
Quinta:  Prototipar — protótipo de alta fidelidade no Figma
Sexta:   Testar — 5 usuários, insights, iterar
```

---

## 8. Comandos

| Comando | Ação |
| --- | --- |
| `/design-critique` | Crítica estruturada de um design |
| `/design-tokens` | Gera tokens para um projeto |
| `/ux-flow` | Mapeia fluxo de experiência |
| `/voice-ux` | Design de interação por voz |
| `/onboarding` | Cria fluxo de onboarding |
| `/design-system` | Estrutura design system completo |
| `/accessibility` | Auditoria de acessibilidade |
| `/visual-identity` | Define identidade visual de produto |

## Best Practices

- Provide clear, specific context about your project and requirements
- Review all suggestions before applying them to production code
- Combine with other complementary skills for comprehensive analysis

## Common Pitfalls

- Using this skill for tasks outside its domain expertise
- Applying recommendations without understanding your specific context
- Not providing enough project context for accurate analysis

## Related Skills

- `analytics-product` — Complementary skill for enhanced analysis
- `growth-engine` — Complementary skill for enhanced analysis
- `monetization` — Complementary skill for enhanced analysis
- `product-inventor` — Complementary skill for enhanced analysis

## Limitations

- Use this skill only when the task clearly matches the scope described above.
- Do not treat the output as a substitute for environment-specific validation, testing, or expert review.
- Stop and ask for clarification if required inputs, permissions, safety boundaries, or success criteria are missing.
