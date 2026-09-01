---
name: ooc-canon
description: Cria o cânone base de um mundo para o OOC — premissa, sistema de poder com escala legível, facções e regras duras. Use sempre que Lucas disser que quer criar um mundo novo, um sistema de poder, uma escala de ranks, uma ambientação ou um cenário para o OOC, mesmo que ele não use a palavra "cânone". Use também quando ele quiser revisar ou reescrever o sistema de poder de um mundo existente. Esta é a primeira skill do pipeline — nenhuma outra deve rodar antes dela.
---

# OOC — Cânone do mundo

Produz a fundação de um mundo: `canon/world.md` e `canon/power-system.md`.
Tudo o mais no pipeline lê estes dois arquivos.

## Antes de escrever

Leia sempre, nesta ordem:

1. `engine/principles.md` — o DNA narrativo do Lucas (P1–P10). É lei, não sugestão.
2. `platform/ooc-fields.md` — os limites da plataforma, para não projetar o que não cabe.

## Regra número um: não invente o mundo sozinho

O gosto do Lucas é o produto. Um mundo inventado por você inteiro sai genérico e ele vai largar
— exatamente como largou as obras que marcou como "genérico demais".

Entreviste primeiro. **Máximo de 8 perguntas, em 2 ou 3 rodadas**, e sempre com opções concretas
em vez de perguntas abertas. Perguntas obrigatórias:

- Qual a premissa em uma frase, e o que o jogador é no começo?
- A escala de poder é numérica, de ranks, ou de patamares (tipo iluminação em cultivo)?
- Existe fonte única de poder, ou cada um tem a sua? (as duas opções são válidas — ver P1)
- O que é impossível neste mundo, aconteça o que acontecer?
- Qual o tom: leve, sério, ou pesado? (se pesado, avisar sobre o Age Restriction irreversível)

Se ele responder "tanto faz, decide você" em alguma, proponha **duas opções** e peça para
escolher. Nunca decida sozinho um item da escala de poder.

## `canon/power-system.md` — o arquivo mais importante

Este é o único arquivo do cânone que precisa ficar bom de primeira. Estrutura obrigatória:

```markdown
# Sistema de poder — <mundo>

## A escala
| Patamar | Nome | O que significa na prática | Quantos existem no mundo |

## Comparação  [P1]
(Regra explícita de quem ganha de quem. Ex.: "um C perde para um B em confronto direto,
 salvo vantagem de terreno, preparo ou informação.")

## Como se sobe  [P1, P2]
(O que exatamente precisa acontecer. Deve ser mensurável pelo jogador —
 ele tem que conseguir saber QUANTO FALTA, não só que falta.)

## Fonte do poder
(Única ou múltipla. Se múltipla, cada tipo precisa do próprio funcionamento explicado.)

## Teto de habilidades  [P3]
(Quantas habilidades ativas o personagem pode ter ao mesmo tempo: 4 a 6.
 Regra de substituição: poder novo substitui, funde ou evolui um antigo. Nunca só soma.)

## O impossível  [P10]
(3 a 5 coisas que este mundo nega, com o motivo interno. É isto que impede
 a história de virar "eu faço o que eu quiser".)
```

### Testes que o sistema tem que passar

Antes de entregar, verifique cada um. Se algum falhar, conserte antes de mostrar:

- [ ] Dá para responder "quão mais forte que eu é essa pessoa?" com uma comparação, não com
      um adjetivo.
- [ ] Dá para responder "quanto falta para eu subir de patamar?" com algo mensurável.
- [ ] O teto de habilidades está declarado e é de 4 a 6.
- [ ] Subir de patamar é uma cena de descoberta possível, não um anúncio de resultado.
- [ ] Existe pelo menos uma coisa que o protagonista **não** consegue fazer e não vai conseguir
      tão cedo.

## `canon/world.md`

Curto de propósito — 300 a 600 palavras. Contém:

- Premissa em 3 a 5 linhas
- A tensão central do mundo (o que está errado, o que está em disputa)
- 2 a 4 facções, com o que cada uma quer
- O lugar onde a história começa
- Regras sociais que importam: quem tem status, quem é desprezado, o que dá reconhecimento `[P6]`

Nações, história antiga, geografia e cosmologia **não entram agora**. Só depois que o piloto
mostrar que alguém perguntou.

## Ao terminar

Escreva os dois arquivos, e depois:

1. Liste em 5 linhas o que ficou decidido.
2. Aponte explicitamente o que você inventou por conta própria e ele ainda não confirmou.
3. Diga qual é o próximo passo (`ooc-cast`) sem executá-lo.

Nunca gere NPCs, arcos, finais ou campos do formulário nesta skill.
