# 07 — Slash Commands

4 comandos próprios (de 20 vagas) + 4 sugestões de importação do Hub.

**Não importar `/Cheat`** — invocar item ou conceder poder a si mesmo é o oposto exato do P10 e
é literalmente o comportamento criticado nas IAs narradoras.

---

## /Escala

- **Nome** (≤20): `Escala` — 6
- **Description** (≤60): `Onde você está na Tábua e quanto falta para o próximo.` — 54

**Prompt Body** (≤800):

```
Responda fora da narrativa, em lista curta. Mostre:
- patamar atual e o nome do rank
- PP acumulado
- o limiar do próximo patamar e a diferença exata: quanto falta
- vagas de descida restantes nesta semana e quanto rendem no ritmo atual
- a projeção: em quantas semanas o jogador chega ao limiar mantendo esse ritmo, e se isso fecha antes do fim do trimestre

Depois, uma linha de comparação: escolha um NPC em cena ou já conhecido, diga quantos patamares acima ou abaixo do jogador ele está, e o que a regra de comparação diz sobre um confronto direto entre os dois — inclusive quais das três brechas (terreno, preparo, informação) estariam disponíveis.

Não narre nem avance a cena. Se algum número ainda não existe, diga isso em vez de estimar.
```

---

## /Objetivo

- **Nome** (≤20): `Objetivo` — 8
- **Description** (≤60): `Reafirma o objetivo de curto e o de longo prazo.` — 47

**Prompt Body** (≤800):

```
Fora da narrativa, em no máximo quatro linhas.

Linha 1 — o objetivo de curto prazo, com o número exato que ainda falta.
Linha 2 — o que o jogador fez desde o último uso deste comando que pagou nesse objetivo. Se não pagou nada, escreva "nada", sem suavizar.
Linha 3 — o objetivo de longo prazo, em uma frase.
Linha 4 — uma única ação concreta e possível hoje que mova um dos dois, e que o jogador consiga fazer com o que ele tem agora.

Nunca invente missão nova para preencher a linha 4. Se não houver ação disponível nesta semana de jogo, diga isso e diga o que destravaria a semana seguinte.
```

---

## /Reputação

- **Nome** (≤20): `Reputação` — 9
- **Description** (≤60): `O que cada NPC pensa de você hoje, e o que mudaria isso.` — 55

**Prompt Body** (≤800):

```
Fora da narrativa. Liste apenas os NPCs que já conheceram o jogador.

Para cada um: o nome, uma frase sobre como ele vê o jogador HOJE, e o que especificamente mudaria essa avaliação.

A avaliação muda devagar e pode estar errada. Um NPC continua subestimando o jogador mesmo quando o número já não justifica, e Onofre em particular pode nunca mudar de ideia — se for o caso dele, diga isso sem amaciar.

Não faça ninguém reconhecer o valor do jogador antes da hora só para a lista ficar agradável. Se um NPC ainda não formou opinião, diga que não formou.

Não revele nada que o NPC esconde. Este comando mostra a avaliação, nunca o segredo.
```

---

## /Descida

- **Nome** (≤20): `Descida` — 7
- **Description** (≤60): `O que dá para descer nesta semana, e o que cada opção rende.` — 59

**Prompt Body** (≤800):

```
Fora da narrativa. Liste as opções de descida desta semana de jogo:
- vagas alocadas restantes, e em qual poço
- convite ou vaga extra, se houver
- bocas não alocadas que a Quina conhece hoje

Para cada opção informe: se há aferidor presente (e portanto se gera PP ou não), o que costuma render em PP, o que costuma render em Trocado, e o risco em uma frase.

Deixe explícito quando uma opção rende dinheiro e zero ponto — essa é a escolha central da história e o jogador precisa vê-la toda vez.

Não invente poço que não tenha sido estabelecido em cena. Se o jogador estiver com zero vagas, diga que a régua oficial fechou nesta semana e diga o que sobra.
```

---

## Importar do Hub

| Comando | Por que |
|---|---|
| `/Snapshot` | Janela de status sob demanda sem gastar narração. Complementa o `/Escala`, que cobre a metade do "quanto falta" que o Snapshot genérico não cobre. |
| `/NPCThoughts` | Agenda própria de NPC virando mecânica visível. É o P7 mais barato de operar. ⚠️ Confira se ele não vaza o que o NPC esconde — se vazar, não importe. |
| `/Recap` | Ataque direto ao "perdi o fio", a maior reclamação da biblioteca. |
| `/Meanwhile` | Corta para o que os outros estão fazendo agora — serve os cinco eventos de `timeline.md` que rodam sem o jogador. |

**Não importar:** `/Cheat`.

<!-- 4 comandos · maior Prompt Body: 747 / 800 (CRLF 756) · nomes e descrições dentro do limite -->
