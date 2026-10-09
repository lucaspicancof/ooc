---
name: ooc-build
description: Converte o cânone de um mundo nos campos exatos do formulário do OOC — Custom Prompt, Intro, Stats, Keyword Book, Slash Commands, Endings e Publish, todos dentro dos limites de caracteres. Use sempre que Lucas disser que quer publicar, montar, exportar, gerar o build, preencher o formulário do OOC, ou transformar o mundo em história jogável. Roda depois de ooc-canon, ooc-cast e ooc-arc. Não invente conteúdo aqui: se faltar cânone, pare e diga o que falta.
---

# OOC — Build

Converte `canon/` nos arquivos de `build/ooc/`, prontos para copiar e colar no app.

## Natureza desta skill

Esta etapa é **mecânica e determinística**. Todo o julgamento criativo já aconteceu no cânone.
Se você se pegar inventando um NPC, um patamar ou um final que não existe no cânone, **pare** e
diga o que está faltando. Inventar aqui quebra a coerência entre os campos, que é o principal
motivo de uma história do OOC sair inconsistente.

## Entrada

Leia todo o `canon/` do mundo, mais `engine/principles.md` e `platform/ooc-fields.md`.
Use `platform/build-template.md` como forma dos arquivos de saída.

## Ordem de geração

Nesta ordem, porque cada uma depende da anterior:

1. `02-prompt.md` — Custom Prompt
2. `04-stats.md`
3. `08-endings.md`
4. `06-keywords.md`
5. `07-slash.md`
6. `03-intro-01.md`
7. `01-profile.md`
8. `09-publish.md`
9. `05-media.md` (opcional)

## Regras de conversão

**Custom Prompt (≤10.000)** — sempre Custom, nunca Default. Seções, nesta ordem: MUNDO, ESCALA
DE PODER, O JOGADOR, ELENCO FIXO, REGRAS DO NARRADOR, SEGREDOS, TOM, EXEMPLOS.
As REGRAS DO NARRADOR saem de `engine/principles.md` e são copiadas quase literalmente — elas
não são resumo do mundo, são instrução de comportamento. Os EXEMPLOS são 2 ou 3 trocas curtas,
sendo **uma obrigatoriamente de recusa** (o mundo negando algo impossível, com motivo interno).

**Stats (7 por cenário)** — derive de `power-system.md`. Composição padrão: 1 de patamar geral,
2 ou 3 de atributo, 1 de reputação (`[P6]`), 1 de recurso, 1 específico do mundo.
Em cada Stat Description, escreva faixas numéricas por tipo de feito (`+2 a +5` para feito
pequeno, `−10 a −20` para derrota séria, e assim por diante).
Nas faixas de nível: até 4, e **a última precisa ter máximo igual ao máximo do stat**, senão o
topo da progressão fica sem prompt de comportamento.
Calibre para o primeiro movimento acontecer até o turno 3.

**Endings (3 no piloto)** — vêm dos pontos de derrota e do objetivo de longo prazo do arco.
Pelo menos um é de derrota ou custo alto. Ordene do mais específico para o mais genérico, porque
só o primeiro que bate as condições é entregue. As regras usam os stats que você acabou de
criar, com os operadores da plataforma.

**Keyword Book** — cada nota tem **Retrievable Body de 800 caracteres**, que não cabe ficha
completa de NPC: leve só o que o Custom Prompt não tem. Ordene por prioridade, já que só 3
disparam por vez:
escala de poder → elenco (`_index.md`) → regra dura do mundo → facções → lugares.
Gatilhos têm que ser **nomes próprios e termos exclusivos do mundo**. Rejeite gatilhos genéricos
como "poder", "cidade", "escola" — eles disparam junto e roubam as vagas.

**Slash Commands** — gere sempre `/Escala`, `/Objetivo` e `/Reputação`, adaptados ao mundo.
Sugira do Hub: `/Snapshot`, `/NPCThoughts`, `/Meanwhile`, `/Recap`.
Nunca sugira `/Cheat` — contradiz o P10.

**Intro** — Play Guide explica a régua ao jogador e **não gasta contexto da IA**, então use bem.
Prólogo por último.

**Publish** — deixe o Age Restriction em branco e marque `⚠️ DECIDIR — irreversível`. Esta
escolha é do Lucas, nunca sua. Visibility sempre `Private` no piloto.

## Contagem de caracteres — obrigatória

Ao final de cada arquivo, escreva a contagem real e o limite, assim:

```
<!-- 7.412 / 10.000 -->
```

Se algum campo estourar, **não corte sozinho o conteúdo criativo**. Corte primeiro os exemplos,
depois a descrição de ambiente. Se ainda estourar, avise o Lucas e proponha o que tirar.

## Ao terminar

1. Tabela de todos os campos com contagem e limite.
2. Lista do que ficou pendente de decisão dele (Age Restriction, gênero, hashtags).
3. Recomende rodar `ooc-review` antes de colar qualquer coisa no app.
