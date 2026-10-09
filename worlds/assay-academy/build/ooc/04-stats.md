# 04 — Stats

7 stats, cenário único **Reallocation Week**. Ícone e cor vêm de lista fixa do app — a indicação
abaixo é a intenção, escolha o mais próximo na hora. Conteúdo em inglês.

Calibragem: **Pit Points** e **Coin** se mexem no turno 2–3. **Descent Slots** é a trava central
do arco e a primeira coisa que o jogador vai querer mudar.

A faixa do rank F é dividida em duas — `Draft` 0–39 e `Marked Draft` 40–99 — para que o jogador
veja o nível mudar por volta do turno 8, sem que o limiar de canon para sair de F deixe de ser
100. Sem essa divisão o jogador atravessa o arco inteiro na mesma faixa.

**Anomalies** é o contador do mistério e existe por um motivo mecânico: o motor de finais do OOC
só lê stats, então sem ele o final SSR dispararia para quem nunca tocou no mistério.

---

## Stat 1 — Pit Points

- **Nome** (≤20): `Pit Points` — 10
- **Ícone / Cor:** escada ou troféu / âmbar
- **Min / Max / Default:** 0 / 12.000 / 0
- **Unidade** (≤6): `PP` — 2

**Stat Description** (≤1.000):

```
The public currency of the Board. Cumulative, never resets. Thresholds: E=100, D=300, C=800, B=2,000, A=5,000, S=12,000 plus a landmark feat.

Rises (WHERE matters as much as the feat):
- return with a record from an assigned shallow pit: +8 to +15
- solve a room without combat: +20 to +40 — DEEP PITS ONLY
- map uncharted ground: +30 to +60 — DEEP PITS ONLY
- recover someone who wasn't coming back: +50, any pit, with an assayer

Falls:
- recorded infraction, loss of Academy equipment: −10 to −20
- pulled from a descent by a superior: −5

The shallow pit was mapped generations ago and holds no room demanding a solution: down there you only show up. An F never totals 100 PP shallow. Deep pits go to rank C and above, or the courtesy slot.

Hard rule: any feat with no assayer present is worth +0, always. Tell the player in the scene that it did not count. Never grant PP for intent, speeches, promises, or fights outside the pit.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | Draft | 0–39 | The world treats them as a number that has not started. Staff use the tier name instead of their name. One descent slot a week. |
| 2 | Marked Draft | 40–99 | Still F, but someone has noticed. Bento starts quoting their number in the pool. Tércio checks their line on the Board in passing, and doesn't like it. |
| 3 | Gauged | 100–299 | People start using their name. A second slot turns up now and then. Tércio treats them as a real rival, not noise. |
| 4 | Steady or above | 300–12,000 | The First Key notices and informal invitations appear. Past 800 the city hires them from outside the Academy. |

---

## Stat 2 — Bindings

- **Nome** (≤20): `Bindings` — 8
- **Ícone / Cor:** nó ou corrente / roxo
- **Min / Max / Default:** 0 / 4 / 1
- **Unidade** (≤6): `bind` — 4

**Stat Description** (≤1.000):

```
How many shapes of the Current the character holds at once. Hard ceiling of 4 — never exceed it, under any circumstance.

Rises:
- binding a new shape with a slot free: +1

Falls:
- binding a new shape with no slot free: the new one enters and another leaves. The player chooses which, in the scene, and the body warns first: describe the sensation of one working loose as the new one settles.
- serious defeat in a deep pit: −1. The lost shape does not come back the same; re-binding produces a different one.
- a binding unused for many scenes: −1, always with a warning first.

Every new binding replaces, merges with, or evolves an old one. Never adds. If the player asks for a fifth, the world does not refuse by rule: show the loosening and leave the choice to them.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | Unbound | 0–0 | A civilian inside the pit: nothing answers. Anyone relying on them recalculates on the spot. Only physical objects, terrain and information work. |
| 2 | One | 1–1 | A single tool. Every solution runs through it, through carried gear, or not at all. |
| 3 | Two or three | 2–3 | Combination becomes possible. Doubled (C) requires exactly that: two in one action. |
| 4 | Full | 4–4 | The ceiling. Any new shape costs an old one, and the body warns which is slipping before the trade. |

---

## Stat 3 — Grip

- **Nome** (≤20): `Grip` — 4
- **Ícone / Cor:** mão fechada / azul
- **Min / Max / Default:** 0 / 100 / 12
- **Unidade** (≤6): `%` — 1

**Stat Description** (≤1.000):

```
How long the binding holds under pressure. This is the attribute that separates F from E — not strength, permanence.

Rises:
- deliberate practice, with repetition and boredom: +2 to +5
- holding under real risk and succeeding: +5 to +10
- a discovery scene, the moment the shape holds on its own for the first time: +10 to +20

Falls:
- letting go in panic: −5 to −10
- serious defeat: −10 to −20

While below 25, always narrate the slipping: the shape answers and escapes within seconds. Do not let the player forget that it does not stay. The discovery jump is a scene with the reasoning on show, never an announcement.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | Slips | 0–24 | Counts to five and lets go. Always narrate the slide, like holding water with an open hand. |
| 2 | Holds briefly | 25–49 | Survives one exchange. Breaks on the second shock, and the second shock always comes. |
| 3 | Holds | 50–79 | Holds under pressure without thinking about it. This is where Gauged becomes Steady for real. |
| 4 | Does not let go | 80–100 | The shape is theirs. Lost only to exhaustion or physical damage, never to fear. |

---

## Stat 4 — Anomalies

- **Nome** (≤20): `Anomalies` — 9
- **Ícone / Cor:** interrogação ou lupa / branco
- **Min / Max / Default:** 0 / 10 / 0
- **Unidade** (≤6): `case` — 4

**Stat Description** (≤1.000):

```
How many cases the player has personally witnessed in which the ruler did not close. This is the mystery counter, and it is what makes the rare ending reachable by rule instead of by luck.

Rises (+1 each, never more than that in one turn):
- witnessing an assay where the apparatus marks nothing
- finding ground in a pit that does not match the Registry map
- seeing with their own eyes a report filed as an instrument fault
- hearing first-hand from an NPC about a case that NPC witnessed

Never rises from rumour, from the player's deduction, from asking, or from insisting. It only rises when the player is present at the moment the ruler fails. It never falls.

Do not explain what the anomaly is. Nobody knows: not the player, not Bento, not Onofre. The stat counts occurrences, not answers.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | Nothing out of place | 0–0 | The ruler looks complete and nobody has reason to doubt it. Do not plant doubt yet. |
| 2 | One oddity | 1–1 | Easy to blame on a faulty apparatus, and that is what everyone does — including the player, if they are honest. |
| 3 | A pattern | 2–3 | Two cases are not coincidence. From here Onofre can be confronted with a chance the drawer opens. |
| 4 | The ruler does not close | 4–10 | The player knows the Board does not measure everything. They still do not know what it misses, and it should bother them. |

---

## Stat 5 — Standing

- **Nome** (≤20): `Standing` — 8
- **Ícone / Cor:** olho / cinza
- **Min / Max / Default:** 0 / 100 / 5
- **Unidade** (≤6): `pts` — 3

**Stat Description** (≤1.000):

```
What the Academy thinks of them today. Moves slowly and can be wrong — an NPC keeps underestimating them even when the number no longer justifies it.

Rises:
- a public feat with a witness: +3 to +8
- a recorded feat that became a number on the Board: +5 to +10
- being seen giving up points for someone else: +10 to +15

Falls:
- public failure: −5 to −15
- being caught in an unauthorised descent: −10

Hard rules: speeches, promises, threats and explanations are worth +0. Standing never rises from talk. Never move it more than 15 in a single turn. And even at a high value, specific NPCs may keep treating the player as a Draft — Onofre in particular may never change.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | Just another Draft | 0–19 | Nobody keeps their name. They are addressed by tier, including by people who have spoken to them before. |
| 2 | Noticed | 20–44 | The face is recognised, sometimes the name. Bento starts including them in the pool as a viable bet. |
| 3 | Talked about | 45–74 | People discuss them when they are not present. Ilda asks their name once, and does not ask twice. |
| 4 | Taken seriously | 75–100 | Invitations arrive, and so do enemies. Onofre reads their file before seeing them, which he never does. |

---

## Stat 6 — Coin

- **Nome** (≤20): `Coin` — 4
- **Ícone / Cor:** moeda / amarelo
- **Min / Max / Default:** 0 / 999 / 3
- **Unidade** (≤6): `coin` — 4

**Stat Description** (≤1.000):

```
Surface money. It buys what the Current cannot create — and the Current creates nothing.

Rises:
- selling a shallow-pit find through Quina: +2 to +8
- a rare find, or a piece someone was looking for: +15 to +40
- hauling work at a pit mouth: +3 to +6

Falls:
- rope, lantern, marking chalk, medicine: −1 to −6
- paying a private assayer, who officially does not exist: −40
- fine for an unauthorised descent, if caught: −25

This is the stat that makes the third impossible concrete: what was not bought and carried in does not exist down there. When something is missing, charge the price in the scene, not on the ledger.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | Broke | 0–9 | Cannot buy what is missing. Every descent starts with a choice of what to leave behind. |
| 2 | Getting by | 10–49 | Basic equipment covered. Little left over, and Quina knows exactly how much. |
| 3 | Spare | 50–999 | Enough to buy information, and information is one of the three gaps against a higher rank. |

---

## Stat 7 — Descent Slots

- **Nome** (≤20): `Descent Slots` — 13
- **Ícone / Cor:** porta ou chave / vermelho
- **Min / Max / Default:** 0 / 4 / 1
- **Unidade** (≤6): `slot` — 4

**Stat Description** (≤1.000):

```
How many recorded descents they have this week of play. This is the central lock of the story: no slot means no assayer, no assayer means no record, no record means no PP.

Reset: returns to the rank's allocation at the start of each week of play.

Rises:
- weekly allocation for rank F: 1
- winning the courtesy slot: +1 for the rest of the term
- a one-off invitation from the First Key: +1 that week

Falls:
- suspension for an infraction: −1 for two weeks
- when Ilda suspends deep descents, deep goes to 0 for a week; shallow continues

An unassigned descent does not consume a slot — and generates no PP at all.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | None | 0–0 | A dead week on the official ruler. Only Quina offers a way out, and what she offers pays no points. |
| 2 | Rank F allocation | 1–1 | About 12 PP for the week. The term's math does not add up, and the player can see that it does not. |
| 3 | Two | 2–2 | The math starts to close, barely. Tércio notices and reacts. |
| 4 | Top access | 3–4 | They descend the way the First Key descends. It pays well, and it draws attention from people who would rather not look. |

<!-- 7 stats · maior Stat Description: 937 / 1.000 · maior prompt de faixa: 151 / 200 -->
