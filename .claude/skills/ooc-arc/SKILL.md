---
name: ooc-arc
description: Monta o arco de uma história do OOC — objetivo de curto prazo, objetivo de longo prazo, cenas prováveis, segredos com condição de revelação e pontos de derrota possível. Use sempre que Lucas falar em arco, roteiro, ritmo, progressão da história, segredos, reviravoltas, ou quando quiser definir o que acontece na história depois de já ter mundo e personagens. Roda depois de ooc-cast e antes de ooc-build. Use também quando uma história em teste estiver "enrolando" ou "sem rumo".
---

# OOC — Arco e ritmo

Produz `canon/arcs/arc-01.md`, `canon/secrets.md` e `canon/timeline.md`.

## O problema que esta skill existe para resolver

"Perdi o fio" (25 obras) e "Enrolação" (23) são as duas maiores reclamações do Lucas, e a causa
nas notas dele é sempre a mesma: a história troca a promessa inicial por tarefa lateral e some
com o objetivo.

A frase dele que resume o critério de aceitação: *"um objetivo claro acho que é importante, pelo
menos um a curto prazo."*

## A escala de tempo é em TURNOS

No OOC os finais só começam a ser checados no turno 10, depois a cada 5. Uma história é de
dezenas de turnos, não de centenas de capítulos. Todo ritmo aqui é calibrado nisso:

| Marco | Turno |
|---|---|
| Primeiro movimento visível de stat | até o turno 3 |
| Primeira decisão com consequência permanente | até o turno 6 |
| Primeira revelação de segredo (parcial) | 8 a 12 |
| Primeiro final possível | 10 |
| Arco fecha | 15 a 25 |

Se o arco que você projetou não cabe nisso, ele está grande demais. Corte.

## `canon/arcs/arc-01.md`

```markdown
# Arco 01 — <nome>

## Objetivo de curto prazo  [P4]
(uma frase, concreta, verificável, que o jogador entende no turno 1)

## Objetivo de longo prazo  [P4]
(uma frase, que sobrevive ao arco)

## Cenas prováveis
| # | Cena | Turno aprox. | Qual NPC entra | O que muda |

## Pontos de derrota possível  [P5]
(2 a 3 momentos onde o jogador pode perder. Para cada um:
 o que ele perde, o que fica permanente, e como a história continua mesmo assim.
 Derrota NUNCA fecha a história nem obriga a recomeçar.)

## Orçamento de conteúdo lateral  [P4]
(No máximo 1 cena lateral a cada 5 de linha principal, e ela precisa pagar
 em um dos dois objetivos. Declare o que ela paga.)
```

## `canon/secrets.md`

Segredo sem condição de revelação vira segredo eterno ou entrega precoce. Cada um precisa de:

```markdown
## Segredo N: <o que é>
- **Quem sabe:** (NPCs)
- **Indício plantado:** (o que o jogador pode notar antes, e em qual cena)
- **Condição de revelação:** (concreta e verificável — não "quando fizer sentido")
- **Se o jogador perguntar antes:** (o que o NPC faz: desvia, mente, ou dá meia verdade)
```

Regra do Lucas: passado de vilão nunca se revela no começo. Indício cedo, revelação do meio para
o fim. `[P7]`

## `canon/timeline.md`

3 a 5 eventos que acontecem **mesmo que o jogador não faça nada**, com o turno aproximado. É
isto que faz o mundo parecer vivo em vez de ficar esperando.

## Ao terminar

1. Mostre a linha do tempo em tabela, por turno.
2. Confirme com o Lucas os pontos de derrota — é o item que mais costuma ser suavizado por
   engano.
3. Indique o próximo passo (`ooc-build`) sem executá-lo.
