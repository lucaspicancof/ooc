# CLAUDE.md

Instruções permanentes deste repositório. Leia antes de qualquer tarefa.

## O que é este projeto

Lucas cria mundos jogáveis para o **OOC: The Playable Anime** — um app de terceiros onde
usuários publicam histórias conduzidas por IA via chat. Este repositório é a oficina: aqui se
projeta o mundo, e daqui sai o texto que é colado no formulário do app.

O OOC **não lê estes arquivos**. Ele tem um formulário de nove etapas com limites de caracteres
rígidos. Por isso o repositório tem dois andares: `canon/` para pensar sem limite, `build/ooc/`
para o que cabe no app.

## Mapa

```
engine/principles.md        O DNA narrativo do Lucas (P1–P10). É lei.
engine/_pesquisa/           Como o DNA foi derivado. Histórico, raramente necessário.
platform/ooc-fields.md      Campos e limites do formulário do OOC.
platform/build-template.md  Formato dos arquivos de build.
worlds/<mundo>/canon/       Rascunho longo: mundo, poder, NPCs, arcos, segredos.
worlds/<mundo>/build/ooc/   Os nove campos, já dentro dos limites.
worlds/<mundo>/visual/      prompts.md para pensar, ready-to-paste.md para colar no gerador.
.claude/skills/             As seis skills do pipeline.
```

## O pipeline

```
ooc-canon → ooc-cast → ooc-arc → ooc-build → ooc-review
                 │
                 └──→ ooc-visual (direção visual + 05-media.md)
```

Cada skill tem sua própria `SKILL.md` com regras detalhadas. Não pule etapas e não rode duas de
uma vez. `ooc-review` roda antes de qualquer publicação.

`ooc-visual` é o único ramo: exige só o elenco pronto, então pode rodar logo depois de
`ooc-cast`. Mas os Image Hints saem melhores depois de `ooc-arc`, porque é de lá que vêm os
segredos e os momentos que a história garante que vão acontecer.

## Regras duras

**O cânone é a fonte única.** Todo conteúdo criativo nasce em `canon/`. O `build/ooc/` é
derivado e pode ser regenerado a qualquer momento. Se algo está errado no build, o conserto é no
cânone.

**Não invente o mundo sozinho.** As decisões criativas são do Lucas. Entreviste antes de
produzir: no máximo 8 perguntas, em rodadas, sempre com opções concretas em vez de perguntas
abertas. Se ele disser "decide você", ofereça duas opções e peça a escolha. Nunca decida sozinho
um item da escala de poder.

**Todo texto voltado ao produto é em inglês.** O OOC é uma plataforma de língua inglesa, e o
conteúdo tem que chegar nela na língua nativa dela. Isso vale para a cadeia inteira que
alimenta o app: `worlds/<mundo>/canon/`, `worlds/<mundo>/build/ooc/` e `worlds/<mundo>/visual/`.
Nomes de arquivo e chaves técnicas também em inglês.

**Mundos para o Lucas jogar (decidido em 11/12/2026).** Um mundo pode ser feito para o próprio
Lucas jogar no SillyTavern com IA local, em vez de ir para o OOC (o primeiro é `worlds/murim/`).
Nesses mundos valem três exceções:

- **Idioma:** o cânone e o build são em português, porque é a língua em que ele joga.
- **Camada selada:** segredos, traições, relógios de facção e a verdade por trás da premissa
  ficam em `worlds/<mundo>/selado/`, inventados pelo Claude dentro do que o Lucas decidiu na
  camada pública. O Lucas **nunca lê** essa pasta, e ninguém mostra, cita nem resume o conteúdo
  dela na conversa. A regra "não invente o mundo sozinho" continua valendo para tudo fora dela,
  e a escala de poder continua sendo decisão dele.
- **Revisão cega:** a pasta selada é revisada por um agente que não participou da escrita e que
  responde só "ok" ou "problema em <arquivo>", sem revelar o conteúdo.

**A ferramenta continua em português.** `CLAUDE.md`, `.claude/skills/`, `engine/` e `platform/`
são documentos de trabalho do Lucas e da IA, não vão para o app, e ficam em português. A
conversa também.

**Nunca aprove por educação.** Quando revisar, aponte arquivo, trecho e motivo. Um relatório que
aprova tudo na primeira rodada quase sempre significa auditoria frouxa.

**Respeite os limites de caracteres** e escreva a contagem real ao final de cada arquivo de
build, no formato `<!-- 7.412 / 10.000 -->`.

## Princípios que mais aparecem na prática

Estão completos em `engine/principles.md`. Os que mais governam decisão do dia a dia:

- **P1** — força tem que ser comparável, e o jogador precisa saber **quanto falta** para subir.
- **P3** — teto de 4 a 6 habilidades ativas; poder novo substitui, funde ou evolui um antigo.
- **P4** — sempre um objetivo de curto prazo visível e um de longo prazo vivo.
- **P5** — derrota é resultado válido, permanente, e não fecha a história.
- **P7** — todo NPC tem objetivo próprio e conhecimento parcial; nenhum existe só como obstáculo.
- **P10** — generoso com resultado, rígido com processo. O mundo nega o impossível, não o
  narrador.

## Escala de tempo

Uma história do OOC dura dezenas de turnos, não centenas de capítulos. Os finais só começam a
ser checados no turno 10. Calibre tudo nisso: stat se move até o turno 3, primeira consequência
permanente até o turno 6, arco fecha entre 15 e 25.

## O que não fazer

- Escrever lore que ninguém pediu (nações, história antiga, cosmologia) antes do piloto rodar.
- Criar arquivos de framework vazios "para preencher depois".
- Montar mais de um cenário inicial no piloto.
- Sugerir o slash command `/Cheat` — contradiz o P10.
- Decidir sozinho o Age Restriction no Publish: é irreversível e a escolha é do Lucas.
