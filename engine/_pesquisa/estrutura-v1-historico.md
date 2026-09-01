# OOC — Estrutura do Projeto

Proposta de organização para o repositório e para o agente narrador.
Escrita a partir da ideia do Lucas: uma pasta por história/mundo, alimentando um agente.

---

## 1. A decisão que precisa vir antes das pastas

A ideia de uma pasta por mundo está certa. Mas falta uma separação que, se não for feita agora,
quebra o projeto no primeiro dia de uso real:

**Cânone e partida são coisas diferentes e não podem morar no mesmo arquivo.**

- **Cânone** — o que o mundo é. Escrito por você, imutável durante o jogo. Reusável por
  qualquer jogador, quantas vezes quiser.
- **Partida (save)** — o que aconteceu nesta jogatina. Escrito pela IA, muda a cada sessão,
  vale só para um jogador.

Se o agente escrever "Lucas matou o capitão da guarda" dentro de `world.md`, o mundo deixou de
ser reaproveitável e você perdeu o cânone. Por isso a estrutura abaixo tem `/worlds` e `/saves`
separados, e o agente só tem permissão de escrita em `/saves`.

---

## 2. Estrutura

```
ooc/
├── engine/                        # regras gerais, valem para todos os mundos
│   ├── principles.md              # o DNA: P1–P10
│   ├── power-system-framework.md  # como projetar escala legível (P1, P2, P3)
│   ├── npc-framework.md           # agenda, conhecimento, avaliação do jogador (P6, P7)
│   ├── pacing-framework.md        # objetivos, sidequest, banda de progressão (P2, P4)
│   ├── tone-rules.md              # romance, escuridão, violência
│   └── gm-protocol.md             # como a IA conduz UM turno
│
├── worlds/
│   └── <mundo>/
│       ├── world.md               # premissa, história, nações, estado inicial
│       ├── power-system.md        # a escala deste mundo, patamares, o que falta para subir
│       ├── factions.md
│       ├── npcs/
│       │   ├── _index.md          # uma linha por NPC — é isso que carrega sempre
│       │   └── <npc>.md           # família, história, objetivo próprio, o que sabe
│       ├── arcs/
│       │   └── arc-01.md          # objetivo curto, cenas previstas, gatilhos
│       ├── secrets.md             # revelações + quando liberar + indícios plantados antes
│       ├── timeline.md            # eventos que acontecem mesmo sem o jogador
│       └── loading.md             # o que carregar sempre × o que buscar sob demanda
│
└── saves/
    └── <mundo>--<jogador>-<n>/
        ├── character.md           # ficha, habilidades ativas (com o teto de P3)
        ├── state.md               # mundo agora: relações, o que cada NPC sabe, o que mudou
        ├── flags.md               # segredos já revelados, arcos concluídos, mortes
        └── journal.md             # log por sessão, do mais recente para o mais antigo
```

Um mundo, muitos saves. `worlds/pick-me-up/` + `saves/pick-me-up--lucas-01/`.

---

## 3. Por que `loading.md` existe

O agente não lê a pasta inteira a cada turno — não cabe, e mesmo cabendo ele se perde. Ele
precisa de um contrato explícito do que entra sempre e do que se busca quando o assunto aparece.

Sugestão de divisão:

| Sempre carregado | Sob demanda |
|---|---|
| `engine/principles.md` e `gm-protocol.md` | história das nações, lore antigo |
| `power-system.md` do mundo | NPC completo (só quando entra em cena) |
| `npcs/_index.md` (uma linha cada) | arcos futuros |
| arco atual | `timeline.md` completa |
| `character.md`, `state.md`, `flags.md` | sessões antigas do `journal.md` |
| `secrets.md` | — |

`secrets.md` sempre carregado é intencional e contraintuitivo: o narrador precisa saber o que
está escondendo para plantar indício, senão ele revela cedo ou nunca planta nada. É exatamente
o caso do passado do vilão que você descreveu.

E vale escrever a regra correspondente no `gm-protocol.md`: **o agente conhece todos os segredos
e não vomita nenhum.** Informação sai quando o jogador pergunta, investiga ou pisa no gatilho.

---

## 4. O protocolo de turno (esboço do `gm-protocol.md`)

O documento mais importante do projeto, porque é ele que transforma DNA em comportamento:

1. Ler estado + arco atual + objetivo curto vivo.
2. Resolver a ação do jogador contra as **limitações** — o mundo nega o impossível, não o
   narrador. (P10)
3. Registrar consequência, inclusive de ação bem-sucedida. (P10)
4. Atualizar o que cada NPC ficou sabendo — nem todo NPC fica sabendo de tudo. (P7)
5. Avançar a `timeline.md`: coisas acontecem sem o jogador.
6. Fechar o turno com o objetivo curto ainda visível. (P4)
7. Ao fim da sessão, reescrever `state.md`, `flags.md` e acrescentar ao `journal.md`.

O passo 7 não é detalhe: é o que faz o save existir. Se o agente não escrever no fim da sessão,
não há continuidade nenhuma.

---

## 5. Onde rodar isso

Duas atividades diferentes, com ferramentas diferentes:

**Autoria** (criar mundos, escrever frameworks, revisar consistência): pasta local com git.
Você vai iterar muito, e histórico de versão importa quando o cânone começar a crescer.

**Jogar**: um Project com a pasta do mundo carregada funciona bem para o cânone, que é estável.
O problema é o save: o Project não persiste estado sozinho entre conversas. Duas saídas —

- o agente devolve o `state.md` atualizado no fim de cada sessão e você guarda o arquivo; ou
- você joga direto na pasta local, onde o agente escreve o save em disco sem intermediário.

A segunda é mais limpa e é o caminho que eu recomendo, porque elimina o passo manual justamente
no ponto onde um erro apaga a continuidade.

---

## 6. Ordem de construção sugerida

1. `engine/power-system-framework.md` — quase tudo depende dele.
2. `engine/npc-framework.md` — é onde está o maior ganho (mistério, personagens, rivalidade).
3. `engine/gm-protocol.md` — converte os dois anteriores em comportamento de turno.
4. Primeiro mundo completo, pequeno de propósito, para testar a estrutura antes de escalar.

Para o mundo-piloto, Pick Me Up! e Wistoria são os dois que você mesmo apontou. Wistoria é a
escolha mais segura para o primeiro: ambiente escolar com sistema de pontos e masmorras dá
objetivo curto natural, ranking observável, NPCs recorrentes e um lugar óbvio para o romance
caber sem forçar. Pick Me Up! é mais ambicioso porque cada personagem invocado carrega uma
fonte de poder própria — ótimo para provar que P1 não exige fonte única, mas é mais trabalho
de cânone.
