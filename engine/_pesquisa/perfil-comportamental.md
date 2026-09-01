# OOC — Dados do Perfil Narrativo do Usuário

**Fonte:** backup Mihon `app_mihon_2026-08-31_15-54.tachibk` + `mihon_library.csv`  
**Extraído em:** 2026-08-31  
**Status:** dados objetivos de comportamento. Ainda **não** contém julgamento declarado pelo usuário.

> Este documento é insumo para a OOC Narrative Bible. Ele responde "o que o Lucas realmente consumiu",
> não "o que o Lucas gosta". A segunda pergunta só será respondida na rodada de avaliação.

---

## 1. O que o backup continha

O `.tachibk` é um protobuf comprimido em gzip. Descomprimido dá 8,7 MB e contém bem mais que a CSV:

| Item | Valor |
|---|---|
| Entradas de mangá no backup | 385 |
| Títulos únicos na biblioteca | 140 |
| Entradas duplicadas (mesma obra em fontes diferentes) | 245 |
| Fontes/extensões distintas | 11 (uma concentra 85% da biblioteca) |
| Capítulos individuais registrados | 30,790 |
| Capítulos marcados como lidos (nº único de capítulo) | 14,079 |
| Eventos de histórico com duração de leitura | 1,194 |
| Tempo de leitura registrado | 94 h (parcial — ver ressalvas) |
| Títulos com tracking externo (AniList/MAL) | 111 |
| Notas atribuídas no tracking | 0 — nenhuma obra foi pontuada |

A CSV, por comparação, tinha só título/autor/artista. O backup deu:
progresso real por capítulo, categorias, data de adição, data da última leitura,
tempo gasto por capítulo, gêneros, status de publicação e migrações entre fontes.

### Categorias que o próprio usuário criou no app

| Categoria | Títulos |
|---|---|
| LENDO | 62 |
| Pausado | 57 |
| Concluído | 32 |
| Me | 8 |

Essas categorias são **declaradas** — são a única opinião explícita do usuário presente nos dados.
"Pausado" com 57 títulos é o dado mais interessante do backup inteiro: é quase metade da biblioteca
e, cruzado com progresso, separa "pausei porque estou em dia" de "larguei".

---

## 2. Ressalvas metodológicas

Coisas que o dado **não** prova, e que precisam ser ditas antes de qualquer conclusão:

1. **O tempo de leitura é subestimado.** Só 59 títulos têm histórico com duração, e o Mihon
   guarda um registro por capítulo com a última leitura — capítulos relidos ou lidos em outro
   dispositivo/fonte não somam. As 94 h são piso, não total.
2. **Marcar como lido ≠ ler.** Existe "marcar anteriores como lidos" no Mihon. Títulos com 100%
   e zero histórico podem ter sido lidos fora do app (site, outro leitor) e apenas sincronizados.
3. **Migração infla a contagem.** 245 das 385 entradas são a mesma obra em outra fonte. Consolidei
   por título e usei o **número máximo de capítulo lido**, não a soma.
4. **Gêneros vêm da fonte, não do usuário.** São tags de scan/agregador, inconsistentes entre
   fontes, e misturam formato (`Long Strip`, `Full Color`) com gênero (`Isekai`). Servem como
   sinal grosseiro, não como taxonomia.
5. **Abandonar não é o mesmo que não gostar.** Pode ser hiato do autor, tradução parada,
   mudança de fonte ou simplesmente vida. Isso só se resolve perguntando.

---

## 3. Classificação por evidência de consumo

Critério (número único de capítulo, consolidado entre fontes):

| Tier | Regra | Leitura |
|---|---|---|
| **S** | 100+ capítulos e ≥90% do disponível | Acompanhou até o fim / está em dia |
| **A** | 100+ capítulos com progresso menor, ou 40+ capítulos em dia | Investimento alto |
| **B** | 30–99 capítulos | Leu de verdade, mas parou |
| **C** | 5–29 capítulos | Provou e saiu |
| **D** | 0–4 capítulos | Só a premissa/capa atraiu |

| Tier | Títulos | % da biblioteca |
|---|---|---|
| S — Consumo pesado / em dia | 38 | 27% |
| A — Consumo alto | 31 | 22% |
| B — Consumo médio | 31 | 22% |
| C — Amostragem | 31 | 22% |
| D — Apenas interesse | 9 | 6% |

**69 títulos (49%) têm evidência forte de consumo.** Isso é uma taxa alta —
a biblioteca não é uma pilha de "vou ler depois". É majoritariamente material consumido.

---

## 4. Tier S — o núcleo duro

Estas são as obras que o comportamento diz que funcionaram. São a base de investigação
prioritária para a Narrative Bible.

| # | Título | Lidos | Até cap. | % | Categoria | Última leitura |
|---|---|---|---|---|---|---|
| 1 | The God of High School | 581 | 570.0 | 100% | Concluído | 2025-02-22 |
| 2 | Haikyu!! | 484 | 402.5 | 100% | Concluído | — |
| 3 | My Hero Academia | 445 | 431.0 | 100% | Concluído | — |
| 4 | Blue Lock | 370 | 358.0 | 100% | LENDO | 2026-08-31 |
| 5 | Nano Machine | 355 | 327.0 | 100% | LENDO | 2026-08-27 |
| 6 | Overgeared | 313 | 322.0 | 100% | LENDO | 2025-04-05 |
| 7 | Tokyo Revengers | 295 | 278.8 | 100% | Concluído | 2026-07-13 |
| 8 | One-Punch Man | 288 | 214.0 | 100% | LENDO | 2024-12-27 |
| 9 | Dungeon Reset | 270 | 266.0 | 100% | LENDO/Concluído | 2025-04-02 |
| 10 | The Beginning After the End | 244 | 214.0 | 95% | LENDO/Pausado | 2025-11-16 |
| 11 | Solo Leveling | 225 | 200.5 | 100% | LENDO/Concluído | 2025-09-17 |
| 12 | The Swordmaster's Son | 201 | 201.0 | 96% | LENDO | 2025-04-01 |
| 13 | Absolute Sword Sense | 200 | 199.0 | 100% | LENDO | 2026-08-31 |
| 14 | Infinite Mage | 191 | 183.0 | 100% | LENDO | 2026-08-28 |
| 15 | Boundless Necromancer | 189 | 177.0 | 100% | LENDO/Concluído | 2026-07-08 |
| 16 | Auto Hunting With My Clones | 181 | 176.0 | 100% | LENDO/Concluído | 2025-04-02 |
| 17 | My S-Class Hunters | 181 | 173.0 | 97% | LENDO | 2024-11-06 |
| 18 | Bakuman。 | 179 | 176.2 | 100% | Concluído | 2025-04-02 |
| 19 | The Legendary Moonlight Sculptor | 178 | 175.0 | 100% | Concluído | — |
| 20 | QUESTISM | 176 | 174.0 | 100% | Concluído | — |
| 21 | Revenge of the Sword Clan's Hound | 176 | 175.0 | 98% | LENDO | 2026-08-08 |
| 22 | The Knight King Who Returned with a God | 175 | 173.0 | 97% | LENDO | 2025-04-02 |
| 23 | Mashle: Magic and Muscles | 166 | 162.5 | 100% | Concluído | 2026-07-14 |
| 24 | Stuck in the Tower | 151 | 150.0 | 100% | LENDO/Concluído | — |
| 25 | Pick Me Up! | 142 | 216.0 | 100% | LENDO | 2026-08-28 |
| 26 | The Nebula's Civilization | 140 | 140.0 | 100% | LENDO | 2026-08-02 |
| 27 | Tomodachi Game | 131 | 127.5 | 100% | Concluído | — |
| 28 | The Novel's Extra | 128 | 162.0 | 96% | LENDO | 2025-04-02 |
| 29 | My Very Own Tower Strategy Guide | 127 | 127.0 | 95% | LENDO | 2026-07-17 |
| 30 | God Game | 123 | 113.0 | 100% | LENDO | 2025-03-11 |
| 31 | Eternally Regressing Knight | 120 | 112.7 | 100% | LENDO | 2026-07-26 |
| 32 | Maplestory: The Last Adventurer | 113 | 112.0 | 99% | Pausado | 2026-03-17 |
| 33 | The God of War Who Regressed to Level 2 | 111 | 117.0 | 100% | LENDO | 2025-04-01 |
| 34 | Alice in Borderland | 111 | 65.0 | 100% | Concluído | — |
| 35 | The Second Coming of Gluttony | 109 | 109.0 | 100% | LENDO/Concluído | — |
| 36 | Myst, Might, Mayhem | 109 | 109.0 | 100% | LENDO | 2026-08-24 |
| 37 | Is This Hero for Real? | 108 | 101.0 | 100% | Concluído | 2025-04-03 |
| 38 | MEMORIZE | 101 | 100.0 | 100% | LENDO/Pausado | — |

## 5. Tier A

| Título | Lidos | Até cap. | de | % | Categoria |
|---|---|---|---|---|---|
| Evolution Begins With a Big Tree | 525 | 478.0 | 532.0 | 90% | LENDO |
| Hunter x Hunter | 373 | 373.0 | 419.0 | 89% | LENDO/Pausado |
| Welcome to Demon School! Iruma-kun | 198 | 189.0 | 433.0 | 44% | Pausado |
| Mystic Musketeer | 182 | 181.0 | 220.0 | 82% | LENDO/Pausado |
| Player | 173 | 172.0 | 245.0 | 70% | Pausado |
| Necromancer Academy and the Genius Summoner | 160 | 160.0 | 209.0 | 77% | LENDO/Pausado |
| The Worn and Torn Newbie | 151 | 150.0 | 242.0 | 62% | Pausado |
| The Count's Youngest Son is a Gamer | 147 | 147.0 | 172.0 | 86% | LENDO |
| Mission: Yozakura Family | 143 | 135.0 | 259.0 | 52% | Pausado |
| I’m the Max-Level Newbie | 131 | 130.0 | 246.0 | 53% | Pausado |
| Ranker's Return | 117 | 117.0 | 229.0 | 51% | Pausado |
| The 100th Regression of the Max-Level Player | 96 | 89.5 | 89.5 | 100% | LENDO |
| My Avatars’ Path to Greatness | 92 | 91.0 | 94.0 | 97% | LENDO |
| Ultimate Shut-in | 92 | 92.0 | 95.0 | 97% | LENDO |
| Leviathan | 90 | 87.0 | 87.0 | 100% | LENDO/Concluído |
| The Return of the 8th Class Mage | 85 | 81.0 | 81.0 | 100% | Concluído |
| My Blasted Reincarnated Life | 83 | 81.5 | 81.5 | 100% | LENDO |
| Slave B | 80 | 80.0 | 80.0 | 100% | Concluído |
| Solo Leveling: Ragnarok | 72 | 68.0 | 68.0 | 100% | LENDO |
| The NPCs in this Village Sim Game Must Be Real! | 67 | 30.0 | 30.0 | 100% | LENDO/Concluído |
| Re:Life Player | 66 | 65.0 | 65.0 | 100% | LENDO |
| After the Five Minutes | 66 | 66.0 | 66.0 | 100% | Concluído |
| Dr. Player | 65 | 65.0 | 65.0 | 100% | LENDO |
| Reincarnator's Stream | 61 | 58.0 | 62.0 | 94% | LENDO |
| The Challenger | 54 | 52.5 | 52.5 | 100% | LENDO |
| Unbreakable | 52 | 52.0 | 52.0 | 100% | Concluído |
| The Genius Medicinal Mage | 48 | 48.0 | 48.0 | 100% | LENDO/Pausado |
| Samurai 8: The Tale of Hachimaru | 46 | 43.0 | 43.0 | 100% | Concluído |
| Warrior High School - Dungeon Raid Department | 45 | 45.0 | 45.0 | 100% | LENDO |
| Break New World | 45 | 45.0 | 45.0 | 100% | LENDO |
| Guide to Beating the Weakling's Tower | 44 | 41.0 | 44.0 | 93% | LENDO |

---

## 6. Abandonos — o dado mais valioso

Títulos com menos de 30% lido **tendo 80+ capítulos disponíveis**. Aqui não é falta de material:
a obra tinha para onde ir e o consumo parou mesmo assim.

| Título | Lido | Disponível | % | Tags da fonte |
|---|---|---|---|---|
| Level Up with the Gods | 0 | 161 | 0.0% | Action, Supernatural, Adventure, Fantasy, Magic |
| Black Sun | 0 | 95 | 0.0% | Action, Supernatural, Demons, Fantasy, Magic |
| Backstabbed in a Backwater Dungeon: My Party Tried to Kill Me, But Thanks to an Infinite Gacha I Got LVL 9999 Friends and Am Out For Revenge | 1 | 211 | 0.5% | Manga, Action, Drama, Adventure, Fantasy |
| The Reincarnation of the Forbidden Archmage | 3 | 134 | 1.5% | Action, Adventure, Fantasy |
| I'm the Only One with Unfavorable Skills, Isekai Summoning Rebellion | 5 | 100 | 5.0% | Action, Isekai, Adventure, Fantasy, Seinen |
| Askr Yggdrasil's Wood (Colored) | 9 | 129 | 7.0% | Action, Mystery, Sci-Fi, Adventure, Seinen |
| The Crown Prince That Sells Medicine | 7 | 95 | 7.4% | Action, Comedy, Drama, Shounen, Adventure |
| Dead Account | 10 | 129 | 7.8% | Action, Shounen, School, Supernatural |
| My Dragon System | 25 | 302 | 8.3% | Action, Drama, Shounen, Fantasy |
| Regressing With the King's Power | 14 | 128 | 10.9% | Action, Drama, Supernatural, Fantasy, Seinen |
| Terminally-Ill Genius Dark Knight | 15 | 138 | 10.9% | Action, Adventure, Fantasy |
| The World After the Fall | 28 | 223 | 12.1% | Action, Drama, Mystery, Adventure, Fantasy |
| Legend of the Northern Blade | 26 | 202 | 12.9% | Manhwa, Action, Romance, Adventure, Martial Arts |
| WIND BREAKER | 30 | 196 | 15.3% | Action, Comedy, Drama, Shounen, School |
| The Esper's Game | 26 | 151 | 17.2% | Action, Sports, Super Power, Adventure, Fantasy |
| Medical Return | 29 | 148 | 17.6% | Action, Drama, Fantasy, Slice of Life |
| Hell Mode: Yarikomi Suki no Gamer wa Hai Settei no Isekai de Musou Suru | 17 | 94 | 18.0% | Action, Comedy, Isekai, Adventure, Fantasy |
| I Reincarnated as an SSS-Ranked Goblin | 20 | 97 | 20.6% | Action, Drama, Isekai, Shounen, Adventure |
| Shangri-La Frontier | 81 | 277 | 23.8% | Manga, Action, Comedy, Drama, Sci-Fi |
| Tyrant of the Tower Defense Game | 45 | 168 | 26.8% | Action, Drama, Isekai, Fantasy, Military |
| Troll Trap | 64 | 232 | 27.6% | Action, Supernatural, Fantasy |
| Omniscient Reader | 90 | 311 | 28.3% | Manhwa, Action, Drama, Mystery, Adventure |

Alguns desses casos são conceitualmente pesados. **Omniscient Reader parou em ~28%** e
**The World After the Fall em ~12%** — duas obras que costumam ser citadas como referência
máxima de construção de mundo em manhwa. Se o abandono for por execução e não por acaso,
isso é uma restrição de design importante para o OOC.

---

## 7. Só interesse, sem consumo

| Título | Lidos | % | Categoria |
|---|---|---|---|
| Super Smartphone | 4 | 16% | Pausado |
| The Reincarnation of the Forbidden Archmage | 3 | 2% | Me |
| 100 Dollar wa Yasu Sugiru | 2 | 100% | Concluído |
| Colorist | 2 | 100% | LENDO |
| Backstabbed in a Backwater Dungeon: My Party Tried to Kill Me, But Thanks to an Infinite Gacha I Got LVL 9999 Friends and Am Out For Revenge | 1 | 0% | LENDO |
| Stairs | 1 | 100% | Concluído |
| Boku dake Yomeru Kinsho Majutsu | 1 | 100% | LENDO |
| Level Up with the Gods | 0 | 0% | Pausado |
| Black Sun | 0 | 0% | Pausado |

Grupo pequeno (9 títulos). Confirma o ponto do próprio Lucas: a biblioteca não é uma wishlist,
quase tudo ali já passou pelo filtro de pelo menos alguns capítulos.

---

## 8. Padrões preliminares (hipóteses, não conclusões)

### 8.1 Formato tem correlação mais forte que gênero

Taxa de "alto consumo" (tier S+A) por tag, entre tags com 10+ ocorrências:

| Tag | Total | Alto consumo | Taxa |
|---|---|---|---|
| Web Comic | 16 | 15 | 94% |
| Full Color | 19 | 17 | 89% |
| Long Strip | 19 | 17 | 89% |
| Adaptation | 12 | 10 | 83% |
| Manhwa | 53 | 44 | 83% |
| Harem | 11 | 9 | 82% |
| School Life | 15 | 12 | 80% |
| Monsters | 19 | 14 | 74% |
| Sci-Fi | 19 | 13 | 68% |
| Supernatural | 39 | 26 | 67% |
| Romance | 17 | 11 | 65% |
| Comedy | 42 | 26 | 62% |
| Demons | 13 | 8 | 62% |
| Martial Arts | 18 | 11 | 61% |
| Drama | 81 | 47 | 58% |
| Psychological | 14 | 8 | 57% |
| Super Power | 16 | 9 | 56% |
| Magic | 45 | 25 | 56% |
| Manga | 26 | 14 | 54% |
| Shounen | 34 | 18 | 53% |
| Isekai | 21 | 11 | 52% |
| Adventure | 88 | 46 | 52% |
| School | 20 | 10 | 50% |
| Fantasy | 116 | 57 | 49% |
| Action | 125 | 61 | 49% |
| Mystery | 18 | 8 | 44% |
| Seinen | 17 | 4 | 24% |

As três tags com maior taxa — `Web Comic` (94%), `Full Color` (89%), `Long Strip` (89%) — e
`Manhwa` (83%) **não são gênero, são formato**. Já `Seinen` fica em 24% e `Manga` em 54%.

Hipótese: o formato webtoon coreano (vertical, colorido, capítulo curto, ritmo alto) sustenta
o consumo do Lucas muito melhor que o mangá japonês tradicional. Se isso se confirmar, importa
para o OOC porque webtoon e mangá têm **estruturas de arco diferentes**: webtoon usa gancho
por capítulo curto e progressão quase contínua; mangá seinen usa arcos longos com dispersão.
Um agente narrativo que conduz por chat está muito mais perto do ritmo webtoon.

### 8.2 Concentração temática real

Sem contar tags de formato, o núcleo S/A é dominado por: progressão de poder mensurável
(níveis, ranks, sistema), murim/artes marciais, hunters e torres, regressão/reencarnação,
e uma veia clara de esporte competitivo (Blue Lock, Haikyu!!, The God of High School).
A presença forte de esporte ao lado de power fantasy sugere que o denominador comum pode não
ser "ficar forte", e sim **competição com régua visível** — um jeito objetivo de saber quem
está ganhando.

### 8.3 O que o dado NÃO mostra

- Romance aparece em 17 títulos com 65% de alto consumo, mas nunca como gênero principal.
  Não dá pra saber se é tolerado ou apreciado.
- Nenhum título de horror, mistério puro ou psicológico chegou ao topo. Mas também há poucos
  na biblioteca — pode ser ausência de exposição, não rejeição.
- Zero notas no tracking. Não existe nenhum ranking declarado a extrair.

---

## 9. Linha do tempo

| Ano | Títulos adicionados |
|---|---|
| 2020 | 2 |
| 2021 | 24 |
| 2022 | 26 |
| 2023 | 20 |
| 2024 | 11 |
| 2025 | 31 |
| 2026 | 17 |
| sem data | 9 |

Biblioteca acumulada ao longo de ~6 anos, com adição contínua e sem grandes hiatos.
28 títulos tiveram leitura registrada em 2026 — a biblioteca está viva, não é um arquivo morto.

---

## 10. O que ainda precisa vir do Lucas

O backup resolveu a pergunta "o que foi consumido". Restam quatro perguntas que nenhum dado
de app responde:

1. **Por que parou?** Para cada abandono da seção 6: execução ruim, hiato do autor, tradução
   parada, ou só perdeu o fio? Esta é a pergunta de maior valor informativo do processo inteiro.
2. **O que especificamente funcionou?** Nos tier S: protagonista, sistema, mundo, escalada,
   personagens secundários, ritmo, ou a sensação de progressão em si?
3. **Gostar ≠ terminar.** Existem obras que ele terminou por inércia e obras que ele largou
   amando? O comportamento não distingue.
4. **O que ele sente falta?** O que nenhuma dessas 140 entregou.

### Rodada 1 sugerida — 10 títulos escolhidos por valor informativo

Não os 10 mais lidos. Os 10 que mais reduzem incerteza:

| Título | Por que perguntar este |
|---|---|
| The God of High School | Tier S máximo (581 caps) e marcado como Concluído. Define o teto do que prende. |
| Blue Lock | Esporte competitivo, lido até hoje (última leitura: hoje). Testa a hipótese de "régua visível". |
| Absolute Sword Sense | 23 h de leitura registrada — a maior concentração de tempo real da biblioteca inteira. |
| Omniscient Reader | Parou em 28% com 311 caps disponíveis. Se ele largou isso, é um limite de design importante. |
| The World After the Fall | Parou em 12%. Mesmo teste, obra diferente. |
| Evolution Begins With a Big Tree | 525 caps lidos mas premissa muito atípica. Entender o apelo aqui é alto valor. |
| Nano Machine | Murim puro, 100% em dia. Isola a variável "artes marciais/murim". |
| Overgeared | Game/VR com 313 caps. Isola a variável "sistema de jogo". |
| Hunter x Hunter | Mangá japonês clássico, 89%, marcado Pausado. Testa a hipótese de formato. |
| Level Up with the Gods | 161 caps disponíveis, zero lidos. Descobre o que atrai antes da execução. |

Formato de resposta sugerido, curto:

```
Título — ⭐/👍/👎/🤷 — o que funcionou ou não, em uma frase
```

---

## 11. Arquivos gerados

- `ooc_library_dataset.csv` — as 140 obras com todas as métricas consolidadas,
  pronto para ser lido por outro agente ou reprocessado.
- `OOC_User_Narrative_Profile_Data.md` — este documento.