# COMECE AQUI

Ordem de execução do projeto OOC. Feito para ser seguido de cima para baixo, sem pular.

---

## Etapa 0 — Montar o repositório `~15 min`

Crie a pasta e a estrutura:

```bash
mkdir -p ooc/engine ooc/platform ooc/worlds
cd ooc
git init
```

Distribua os arquivos que já existem:

| Arquivo | Vai para |
|---|---|
| `OOC_Narrative_DNA_v2.md` | `engine/principles.md` |
| `OOC_Platform_Mapping.md` | `platform/ooc-fields.md` |
| `OOC_Build_Template.md` | `platform/build-template.md` |
| `OOC_User_Narrative_Profile_Data.md` | `engine/_pesquisa/perfil-comportamental.md` |
| `ooc_dataset_completo.csv` | `engine/_pesquisa/` |
| `OOC_Project_Structure.md` | `engine/_pesquisa/` (histórico; foi superado) |
| `OOC_Narrative_DNA_v1.md` | `engine/_pesquisa/` (histórico) |
| `ooc_avaliacao_biblioteca.html` | `engine/_pesquisa/` |

Commit inicial e pare. **Não crie os frameworks vazios agora** — eles nascem do piloto, não antes
dele.

---

## Etapa 1 — Escolher o mundo do piloto `decisão sua`

Precisa ser pequeno. Um lugar, um elenco de 4 a 6, um arco.

Duas notas antes de decidir:

- Wistoria e Pick Me Up! são obras de terceiros. Para um piloto **privado**, testar com a
  estrutura delas é um atalho legítimo. Se um dia for publicar, faça um mundo original inspirado
  na estrutura, não na propriedade — e isso também serve ao que você quer, que é ter estilo
  próprio dentro do OOC.
- Academia com ranking é o formato mais fácil de acertar de primeira: objetivo de curto prazo
  nasce sozinho (a próxima avaliação), a régua é pública, os NPCs são recorrentes por construção,
  e o romance cabe sem forçar.

```
worlds/<seu-mundo>/canon/
worlds/<seu-mundo>/build/ooc/
```

---

## Etapa 2 — Canon mínimo `~2 h`

Só o necessário para alimentar o build. Resista a escrever a enciclopédia.

- `power-system.md` — os patamares, o que separa um do outro, como se sobe. **Este é o único
  arquivo que precisa ficar bom de verdade.**
- `npcs/` — 4 a 6 fichas curtas: o que quer, o que sabe, o que esconde, o que pensa do jogador.
- `arcs/arc-01.md` — um objetivo de curto prazo, um de longo, e as cenas prováveis.
- `secrets.md` — 2 ou 3 segredos, cada um com a condição concreta de revelação.

O resto do mundo (nações, história antiga, mapa) fica para depois do piloto. Se o jogador
perguntar e não existir, você descobre ali que precisava.

---

## Etapa 3 — Build `~2 h`

Copie `platform/build-template.md` para `worlds/<mundo>/build/ooc/` e preencha.

Ordem que economiza retrabalho:

1. `02-prompt.md` (Custom Prompt) — o mais difícil. Se ele ficar bom, o resto é preenchimento.
2. `04-stats.md` — a régua vira número.
3. `08-endings.md` — três finais, um deles de derrota.
4. `06-keywords.md`, `07-slash.md`
5. `03-intro-01.md` — prólogo por último, quando você já sabe o que a história é.
6. `01-profile.md`, `09-publish.md`

Confira os limites de caracteres antes de sair do arquivo.

---

## Etapa 4 — Publicar como Private `~30 min`

Cole campo por campo. Decida o Age Restriction de forma consciente — não dá para mudar depois.

---

## Etapa 5 — Jogar 15 turnos `~1 h`

Quinze porque os finais só começam a ser checados no turno 10.

Enquanto joga, anote:

- [ ] Algum stat se moveu nos primeiros 5 turnos? Se não, a calibragem está lenta.
- [ ] O narrador negou alguma coisa impossível, com motivo do mundo? (P10)
- [ ] Algum NPC agiu por conta própria, sem você provocar? (P7)
- [ ] O objetivo de curto prazo ficou visível o tempo todo? (P4)
- [ ] Você entendeu, a qualquer momento, quanto faltava para o próximo patamar? (P1)
- [ ] Alguma keyword disparou na hora errada?
- [ ] Em que turno você sentiu que a história começou a andar sozinha — ou que se perdeu?

---

## Etapa 6 — Revisar

Traga as anotações e o log. É aqui que os frameworks (`power-system-framework.md`,
`npc-framework.md`, `pacing-framework.md`) finalmente se escrevem — com base no que falhou de
verdade, não no que a gente imaginou que ia falhar.

---

## O que NÃO fazer agora

- Escrever o canon completo de um mundo grande.
- Criar os arquivos de framework vazios "para preencher depois".
- Montar vários Intros. Um só. Stats, imagens e finais são por cenário — cada Intro extra
  multiplica o trabalho.
- Passar mais de 15 minutos organizando o repositório.
