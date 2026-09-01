---
name: ooc-cast
description: Cria o elenco de NPCs de um mundo do OOC — rivais, antagonistas e aliados com objetivo próprio, conhecimento parcial e segredos. Use sempre que Lucas pedir para criar personagens, NPCs, um rival, um vilão, o elenco de um mundo, ou quiser melhorar personagens que ficaram rasos ou genéricos. Roda depois de ooc-canon e antes de ooc-arc. Use também quando ele reclamar que os NPCs de uma história estão sem vida ou existindo só como obstáculo.
---

# OOC — Elenco

Produz `canon/npcs/<nome>.md` (um por personagem) e `canon/npcs/_index.md` (uma linha cada).

## Por que esta skill importa mais que as outras

Nos dados do Lucas, "Personagens" aparece em 81% das obras que ele amou e em 36% das que ele
apenas gostou — diferença de 45 pontos. "Rivalidade" tem diferença de 40. São os dois maiores
diferenciais de toda a análise, maiores que sistema de poder.

Um mundo com escala perfeita e elenco raso vai ser "gostei". O elenco é o que faz virar "amei".

## Antes de escrever

Leia `canon/world.md`, `canon/power-system.md` e `engine/principles.md`.
Nenhum NPC pode ter poder que contradiga a escala.

## Composição obrigatória

4 a 6 NPCs no piloto. O elenco precisa conter, no mínimo:

- **1 rival** — mesmo patamar ou um acima, com objetivo que colide com o do jogador. Não é
  inimigo; é alguém competindo pela mesma coisa. `[P5]`
- **1 antagonista com motivo** — tem que fazer sentido a partir da posição dele. Se a ficha não
  responde "por que ele acha que está certo?", não está pronta. `[P7]`
- **1 que subestima o jogador** — e demora muito, ou nunca, para mudar de ideia. `[P6]`
- **1 aliado útil** — que tem agenda própria e nem sempre ajuda.

## Ficha de NPC — formato fixo

```markdown
# <Nome>

- **Patamar:** (na escala do mundo)
- **Posição:** (papel social, a quem responde)

## Quer
(objetivo próprio, que existiria mesmo sem o jogador — uma frase)

## Sabe
(o que este personagem sabe sobre o mundo e sobre os segredos. Parcial por definição.)

## Não sabe
(o que ele ignora, e que pode fazer ele errar)

## Esconde
(o que ele não conta, e sob que condição contaria)

## Como vê o jogador hoje
(avaliação inicial — e o que precisaria acontecer para ela mudar. Mudança lenta.)  [P6]

## Voz
(2 ou 3 marcas de fala concretas: o que ele fala demais, o que ele nunca diz)
```

## Regras duras

- **Nenhum NPC existe só como obstáculo.** Se a seção "Quer" for "atrapalhar o jogador", a ficha
  está errada — refaça.
- **Conhecimento é parcial e assimétrico.** Dois NPCs nunca sabem exatamente as mesmas coisas.
  A seção "Não sabe" é obrigatória e não pode ficar vazia.
- **A avaliação do jogador muda devagar.** Nada de NPC que reconhece o valor dele em duas cenas.
- **Nada de romance forçado.** No máximo um interesse romântico no elenco inteiro, e ele começa
  como outra coisa — colega, rival, alguém que o ignora. Nunca vários pretendentes. `[tone]`

## `_index.md`

Uma linha por NPC, no formato: `Nome — patamar — o que quer — como vê o jogador`.
Este é o arquivo que vira nota do Keyword Book depois, então tem que caber em pouca coisa.

## Ao terminar

1. Mostre o elenco em tabela: nome, papel, o que quer, o que esconde.
2. Aponte quem sabe qual segredo — e confirme com o Lucas se a distribuição está certa.
3. Indique o próximo passo (`ooc-arc`) sem executá-lo.
