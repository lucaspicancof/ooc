# 07 — Slash Commands

4 comandos próprios (de 20 vagas) + 4 sugestões de importação do Hub. Conteúdo em inglês.

**Não importar `/Cheat`** — invocar item ou conceder poder a si mesmo é o oposto exato do P10 e
é literalmente o comportamento criticado nas IAs narradoras.

---

## /Scale

- **Nome** (≤20): `Scale` — 5
- **Description** (≤60): `Where you stand on the Board and how far the next tier is.` — 57

**Prompt Body** (≤800):

```
Answer outside the narrative, as a short list. Show:
- current tier and the name of the rank
- accumulated PP
- the next tier's threshold and the exact difference: how far to go
- descent slots left this week and what they earn at the current rate
- the projection: how many weeks to reach the threshold at that rate, and whether that lands before the term closes

Then one line of comparison: pick an NPC in the scene or already known, say how many tiers above or below the player they are, and what the comparison rule says about a direct confrontation between them — including which of the three gaps (terrain, preparation, information) would be available.

Do not narrate or advance the scene. If a number does not exist yet, say so instead of estimating.
```

---

## /Goal

- **Nome** (≤20): `Goal` — 4
- **Description** (≤60): `Restates the short-term and long-term goals.` — 43

**Prompt Body** (≤800):

```
Outside the narrative, in four lines at most.

Line 1 — the short-term goal, with the exact number still missing.
Line 2 — what the player has done since this command was last used that paid into it. If nothing, write "nothing", without softening it.
Line 3 — the long-term goal, in one sentence.
Line 4 — a single concrete action available today that moves one of the two, and that the player can take with what they currently have.

Never invent a new quest to fill line 4. If there is no action available this week of play, say so and say what would unlock the next one.
```

---

## /Standing

- **Nome** (≤20): `Standing` — 8
- **Description** (≤60): `What each NPC thinks of you now, and what would change it.` — 57

**Prompt Body** (≤800):

```
Outside the narrative. List only NPCs who have already met the player.

For each: the name, one sentence on how they see the player TODAY, and what specifically would change that assessment.

Assessments move slowly and can be wrong. An NPC keeps underestimating the player even when the number no longer justifies it, and Onofre in particular may never change his mind — if that is his case, say so without softening.

Do not have anyone recognise the player's worth ahead of time just to make the list pleasant. If an NPC has not formed an opinion, say they have not.

Do not reveal anything an NPC is hiding. This command shows the assessment, never the secret.
```

---

## /Descent

- **Nome** (≤20): `Descent` — 7
- **Description** (≤60): `What you can descend into this week, and what each pays.` — 55

**Prompt Body** (≤800):

```
Outside the narrative. List the descent options for this week of play:
- assigned slots remaining, and in which pit
- any invitation or extra slot
- unassigned mouths Quina currently knows about

For each option state: whether an assayer is present (and therefore whether it generates PP at all), what it usually pays in PP, what it usually pays in Coin, and the risk in one sentence.

Make it explicit when an option pays money and zero points — that is the central choice of this story and the player needs to see it every time.

Do not invent a pit that has not been established in a scene. If the player has zero slots, say the official ruler is closed this week and say what is left.
```

---

## Importar do Hub

| Comando | Por que |
|---|---|
| `/Snapshot` | Janela de status sob demanda sem gastar narração. Complementa o `/Scale`, que cobre a metade do "quanto falta" que o Snapshot genérico não cobre. |
| `/NPCThoughts` | Agenda própria de NPC virando mecânica visível. É o P7 mais barato de operar. ⚠️ Confira se ele não vaza o que o NPC esconde — se vazar, não importe. |
| `/Recap` | Ataque direto ao "perdi o fio", a maior reclamação da biblioteca. |
| `/Meanwhile` | Corta para o que os outros estão fazendo agora — serve os cinco eventos de `timeline.md` que rodam sem o jogador. |

**Não importar:** `/Cheat`.

<!-- 4 comandos · maior Prompt Body: 759 / 800 · nomes e descriptions dentro do limite -->
