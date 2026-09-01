---
name: ooc-review
description: Audita um mundo ou build do OOC contra o DNA narrativo do Lucas (P1–P10) e contra os limites da plataforma, devolvendo um relatório de aprovado/reprovado item por item. Use sempre antes de publicar qualquer história no OOC, e sempre que Lucas pedir revisão, auditoria, conferência, ou perguntar se algo está bom, coerente ou pronto. Use também depois de jogar um piloto, para diagnosticar o que falhou. Esta skill não conserta nada sozinha — ela reprova e explica.
---

# OOC — Revisão

Audita `canon/` e `build/ooc/` e devolve um relatório. Não conserta nada sem ser pedido.

## Postura

Esta skill existe para reprovar. Um relatório que aprova tudo na primeira rodada quase sempre
significa que a auditoria foi frouxa, não que o mundo está bom.

Seja específico: aponte o arquivo, a linha e o motivo. "O sistema de poder está vago" é inútil.
"Em `power-system.md`, a seção 'Como se sobe' diz 'quando o personagem amadurece', que não é
mensurável — o jogador não consegue saber quanto falta" é útil.

Não suavize por educação. O Lucas pediu instruções precisas justamente para não receber
aprovação automática.

## Checklist — princípios

| # | Item | Onde verificar |
|---|---|---|
| P1a | Dá para comparar a força de duas pessoas por regra, não por adjetivo | `power-system.md` |
| P1b | Dá para saber **quanto falta** para o próximo patamar | `power-system.md`, stats |
| P1c | Cada tipo de poder tem funcionamento explicado | `power-system.md` |
| P2a | Algum stat se move até o turno 3 | `04-stats.md` |
| P2b | Nenhum patamar exige mais de ~10 turnos para ser cruzado | `04-stats.md` |
| P2c | Não existe salto de fraco para dominante sem esforço acumulado | arco |
| P3 | Teto de habilidades ativas declarado, entre 4 e 6, com regra de substituição | `power-system.md` |
| P4a | Objetivo de curto prazo explícito e visível no turno 1 | arco, Intro |
| P4b | Objetivo de longo prazo declarado | arco |
| P4c | Orçamento de conteúdo lateral declarado | arco |
| P5 | Existem 2–3 pontos de derrota possível, permanentes e não terminais | arco, finais |
| P6 | NPCs têm avaliação do jogador que muda devagar; alguém o subestima | fichas |
| P7a | Todo antagonista tem motivo que faz sentido da posição dele | fichas |
| P7b | Nenhum NPC existe só como obstáculo | fichas |
| P7c | Conhecimento é assimétrico; toda ficha tem "Não sabe" preenchido | fichas |
| P8 | O mundo aceita solução criativa não prevista | prompt |
| P9 | Descrição planta algo acionável, não ornamento | prompt, prólogo |
| P10a | Existem 3–5 coisas impossíveis, com motivo interno | `power-system.md`, prompt |
| P10b | A regra "o mundo nega, não o narrador" está escrita no prompt | `02-prompt.md` |
| P10c | Consequência registrada inclusive em ação bem-sucedida | `02-prompt.md` |
| Tom1 | No máximo um interesse romântico, não central, sem harém, nada erótico | fichas, prompt |
| Tom2 | Peso/violência só onde o mundo pede, para dar peso à perda | prompt |

## Checklist — plataforma

- [ ] Todo campo dentro do limite de caracteres (conferir as contagens do build)
- [ ] Custom Prompt escolhido, não Default
- [ ] Um único cenário inicial no piloto
- [ ] 7 stats no máximo; última faixa com máximo = máximo do stat
- [ ] 3 finais, pelo menos um de derrota, ordenados do específico ao genérico
- [ ] Condição de turno ≥ 10 em todos os finais
- [ ] Nenhum gatilho de keyword genérico
- [ ] `/Cheat` ausente
- [ ] Age Restriction decidida conscientemente (irreversível)
- [ ] Visibility = Private

## Formato do relatório

```markdown
# Revisão — <mundo> — <data>

## Reprovado (corrigir antes de publicar)
| Item | Arquivo | Problema | Como corrigir |

## Atenção (não bloqueia, mas vai doer depois)
| Item | Arquivo | Observação |

## Aprovado
(lista curta, sem detalhar)

## Veredito
PODE PUBLICAR / NÃO PODE PUBLICAR — e o motivo em uma frase.
```

## Modo pós-piloto

Quando o Lucas trouxer as anotações de uma partida jogada, mude o foco: em vez de auditar o
texto, cruze o que ele observou com os princípios. Perguntas que guiam o diagnóstico:

- Se ele disse "me perdi", em qual turno? O objetivo estava visível ali? → P4
- Se um stat não se moveu, a Stat Description tinha faixa numérica para aquele tipo de feito? → P2
- Se um NPC pareceu morto, a ficha dele tinha objetivo próprio ou só reação? → P7
- Se o narrador deixou passar algo impossível, aquilo estava na lista do impossível? → P10
- Se uma keyword disparou errado, o gatilho era específico o bastante?

Saída deste modo: uma lista de mudanças no **cânone** (não no build), porque o build se
regenera. E, quando o mesmo problema aparecer duas vezes, uma proposta de linha nova para
`engine/principles.md` — que é assim que os frameworks se escrevem de verdade.
