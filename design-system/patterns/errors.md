# Errors

> "Erros previnem-se — design que impossibilita erros."

A melhor mensagem de erro é a que nunca precisa aparecer. A hierarquia é:
**prevenir → tolerar → explicar**, nessa ordem.

## 1. Prevenir

- **Desabilite o impossível.** Botão de enviar fica inativo enquanto o campo está vazio.
- **Restrinja a entrada na origem.** `<select>` em vez de texto livre; `type="number"`
  com `min`/`max` em vez de validar depois.
- **Valide no momento certo** — ao sair do campo, não no submit, e nunca a cada tecla.
- **Não peça o que já se sabe.** Todo campo evitado é um erro evitado.

## 2. Tolerar

- **Aceite variações.** A busca de vocabulário aceita kanji, kana ou inglês no mesmo campo.
- **Normalize em silêncio.** Espaços em volta, maiúsculas, `N5`/`n5` — resolva, não reclame.
- **Degrade em vez de quebrar.** `safeQuery` devolve um estado vazio honesto quando o
  banco não responde; a página renderiza, não dá 500.
- **Falhe em segundo plano quando o trabalho principal pode continuar.** A gravação de
  uma nota de review falha → a sessão de estudo segue.

## 3. Explicar

Uma mensagem de erro útil tem três partes:

```
[O que aconteceu]  +  [Por quê, em linguagem humana]  +  [O que fazer agora]
```

| ✗ Ruim | ✓ Bom |
| --- | --- |
| "Erro." | "Não consegui salvar. Sem conexão — tente de novo." |
| "Entrada inválida." | "A meta diária vai de 5 a 240 minutos." |
| "Erro 500." | "O tutor não respondeu agora. Seus dados de estudo estão intactos." |
| "Falha ao buscar." | "Não alcancei o kanji-data. Rode `npm install` ou verifique a rede." |

### Regras de escrita

- **Nunca culpe o usuário.** "Não captei" — não "Você digitou errado".
- **Sem jargão nem códigos** como texto principal. Detalhe técnico vai em segundo plano.
- **Diga o comando literal** quando a correção for de setup.
- **Uma frase.** Se precisa de um parágrafo, o design falhou antes.

## Os quatro tipos de feedback

| Tipo | Quando | Forma |
| --- | --- | --- |
| **Status** | Algo está acontecendo | Inline, discreto, sem interromper |
| **Conclusão** | Ação terminou bem | Confirmação breve; some sozinha |
| **Aviso** | Antes de algo problemático | Inline, antes do commit |
| **Erro** | Algo falhou | Junto do que falhou, com a saída |

## Posicionamento

- **Erro de campo** fica **ao lado do campo**, nunca só no topo da página.
- **Erro de ação** fica **junto do controle** que a disparou.
- **Erro de página** substitui a região que falhou — não a aplicação inteira.
- Nunca use `alert()` nem toast para erro que precisa de correção: o toast some antes
  da pessoa terminar de ler.

## Destrutivo e irreversível

- Confirmação **apenas** para o que é genuinamente irreversível. Usar demais treina a
  pessoa a clicar sem ler.
- Prefira **desfazer** a confirmar. Um "Desfazer" de 5 segundos é melhor UX que um
  diálogo "Tem certeza?".
- O botão de confirmação diz **o verbo** ("Excluir 3 itens"), nunca "OK".

## Acessibilidade

- Mensagem associada ao campo por `aria-describedby`.
- `aria-invalid="true"` no campo com erro.
- Região de erro com `role="alert"` para anúncio imediato.
- **Nunca comunique erro só por cor** — sempre ícone ou texto junto.
