# Skills do OOC — como está montado e por quê

Cinco skills que, juntas, formam o criador de mundos. Cada uma é um arquivo `SKILL.md` dentro
de uma pasta com o nome dela.

## Instalação

No repositório do projeto:

```
ooc/
├── .claude/
│   └── skills/
│       ├── ooc-canon/SKILL.md
│       ├── ooc-cast/SKILL.md
│       ├── ooc-arc/SKILL.md
│       ├── ooc-build/SKILL.md
│       └── ooc-review/SKILL.md
├── engine/
│   └── principles.md          ← o DNA (P1–P10)
├── platform/
│   ├── ooc-fields.md
│   └── build-template.md
└── worlds/
```

As skills **não copiam** o DNA nem a especificação da plataforma — elas leem `engine/` e
`platform/` por caminho. Fonte única da verdade: quando você mudar um princípio, as cinco mudam
junto.

## O pipeline

```
ooc-canon  →  ooc-cast  →  ooc-arc  →  ooc-build  →  ooc-review
  mundo +     NPCs com     objetivos    cânone →      auditoria
  escala      agenda       segredos     campos        contra o DNA
  de poder                 ritmo        do OOC
     │            │            │            │              │
     └────────────┴────────────┴──── canon/ ┘         reprova e
                                                       explica
```

## Por que não uma skill por campo do formulário

A ideia natural seria uma skill para NPC, uma para Intro, uma para Stats, uma para Endings, uma
para Keywords. Foi descartada por três motivos:

**1. Skill deve mapear decisão, não campo.** Preencher os nove campos do OOC é conversão
mecânica — depois que o cânone existe, não sobra julgamento. Isso cabe em uma skill só
(`ooc-build`). O julgamento difícil está em três lugares: desenhar a escala de poder, dar agenda
aos personagens, e calibrar ritmo e segredos. Esses três merecem skill própria porque cada um
tem checklist e modos de falha diferentes.

**2. Fragmentar quebra coerência.** Os campos do OOC são interdependentes: os finais usam os
stats, os stats saem da escala, as keywords saem do elenco, o prompt referencia tudo. Se cada um
nascer numa invocação separada, sem o contexto das outras, você recebe um build inconsistente —
que é exatamente o defeito que você mais reclama nas obras que largou.

**3. Skill demais é o mesmo erro do P3.** Você largou histórias porque o personagem acumulou
habilidades que ninguém usava nem lembrava. Um repositório com doze skills tem o mesmo destino.

## As três regras que fazem isso funcionar

**O cânone é a fonte única.** Toda skill lê e escreve em `canon/`. Só a `ooc-build` toca no
formato do app, e ela regenera do zero a partir do cânone. Se algo estiver errado no build, o
conserto é no cânone.

**Nenhuma skill inventa o mundo sozinha.** As três primeiras entrevistam antes de produzir, com
no máximo 8 perguntas e sempre oferecendo opções concretas. O motivo é direto: o seu gosto é o
produto. Um mundo inventado inteiro pela IA sai genérico — que é a palavra que você usou para
descrever quase tudo que largou.

**A `ooc-review` existe para reprovar.** É ela que transforma "instruções detalhadas" em algo
verificável. Sem uma etapa que falha ruidosamente, as regras do DNA viram decoração no prompt.

## Como isso vira melhor com o tempo

A `ooc-review` tem um modo pós-piloto: você joga, anota, e ela cruza o que falhou com os
princípios. Quando o mesmo problema aparece duas vezes, ela propõe uma linha nova para
`engine/principles.md`.

É assim que os frameworks se escrevem — a partir do que quebrou de verdade, não do que a gente
imaginou que ia quebrar.
