# OOC — A plataforma: campos, limites e como o nosso trabalho entra

**Fonte:** documentação oficial (`help.ooc.ai/guide/user/tutorial/story`) + prints das nove
etapas do formulário, enviados por Lucas em 01/09/2026.
**Substitui:** a primeira versão deste documento, que tinha dois erros — ver seção 2.

---

## 1. O formulário completo

Nove etapas. Os campos com `*` são obrigatórios.

### 1. Profile
| Campo | Limite |
|---|---|
| Title Image * | até 5 MB |
| Story Name * | 2–50 caracteres, apenas letras e números |
| One-line introduction * | 50 caracteres |

### 2. Basic Settings — **duas rotas mutuamente exclusivas**
| Rota | Campos | Limite |
|---|---|---|
| **Default Prompt** | Story Details (universo, personagens, cenário, missão, conflitos) + Plot Examples | 6.000 caracteres + até 3 exemplos |
| **Custom Prompt** | Prompt único: todas as instruções para a IA | 10.000 caracteres |

Trocar de template não apaga o que já foi escrito.

### 3. Intro — múltiplos cenários iniciais permitidos
| Campo | Limite |
|---|---|
| Prologue * | 2.000 |
| Starting Scenario Name * | 25 |
| Opening Scene | 2.000 |
| Play Guide (visível ao jogador, **não afeta a IA**) | 1.000 |
| Response Suggestions | até 3, 400 cada |

### 4. Stat — **por cenário inicial**
| Campo | Limite |
|---|---|
| Stats | **7 por cenário** |
| Name * | 20 |
| Icon *, Color * | lista fixa |
| Min / Max / Default * | −99.999 a 99.999 |
| Unit | 6 (ex.: pontos, rank, %) |
| Stat Description * | 1.000 — descreve **quando e quanto** o valor sobe ou desce |
| Levels | **até 4 faixas**; nome 20, min/max, prompt de comportamento 200 |

### 5. Media
| Campo | Limite |
|---|---|
| Scene Images | **50 por cenário inicial** |
| Scene (quando a imagem aparece) * | 100 |
| Application Scope * | por cenário |
| Image Hint | 80 |

### 6. Keyword Book
Notas de mundo disparadas por palavra-chave.

| Campo | Limite |
|---|---|
| Notas | **quantas quiser**, mas só **3 ficam ativas ao mesmo tempo**, e as de cima têm prioridade |
| **Retrievable Body** | **800** |

⚠️ **O limite de 800 do Retrievable Body foi descoberto no formulário em 01/09/2026**, depois de
o build da Academia de Aferição sair com notas de até 2.169 caracteres. A primeira versão deste
documento registrava o Keyword Book sem limite nenhum de texto.

**Consequência de projeto, e ela é boa:** 800 caracteres não cabem a ficha completa de um NPC.
Isso força a nota a carregar só o que o Custom Prompt não tem — sabe / não sabe / esconde / como
vê o jogador / voz, em uma linha cada — e força a dividir assunto que estava espremido junto.
Nota espremida dispara junto com a do NPC e as duas brigam pela mesma vaga das três; nota própria
dispara só quando o assunto é ela.

### 7. Slash Command
| Campo | Limite |
|---|---|
| Comandos | **20 por história** |
| Nome * | 20 |
| Description * | 60 |
| Prompt Body * | 800 |

Pode criar do zero, importar dos seus próprios, ou importar do **Hub** (785 comandos públicos,
ordenáveis por popularidade).

### 8. Endings — **por cenário inicial**
| Campo | Limite |
|---|---|
| Finais | **10 por cenário**; só o primeiro que bater as condições é entregue |
| Ending Image * | 5 MB, 1.005 × 1.490 px |
| Ending Name * | 40 |
| Rarity * | N / R / SR / SSR |
| Condição de turno * | mínimo 10, verificada a cada 5 turnos |
| Regras | até 7, sobre stats, com `= > ≥ < ≤ ≠` e grupos AND/OR |
| Prompt * | 1.000 |
| Epilogue | 2.000 |
| Ending Hint | 40 |

As duas stats principais da regra aparecem no card do final.

### 9. Publish
| Campo | Observação |
|---|---|
| Story Description * | 2.000 |
| Genre * | lista |
| Target Audience * | direciona a recomendação (ex.: Male-oriented) |
| Recommended Mode * | nível de modelo sugerido (ex.: Superb) |
| Hashtags | até 10 |
| **Age Restrictions *** | **não pode ser alterado depois** |
| Visibility | Public / Private / Link Only |
| Disable Comments | opcional |

---

## 2. Correções da versão anterior

**Errei no Keyword Book.** Eu li "até 3" como limite total e concluí que documentar todos os
NPCs não caberia. O limite é de notas **simultaneamente ativas**. Dá para registrar muitas — uma
por NPC recorrente, uma por facção, uma por região. O desafio real não é quantidade, é o desenho
das palavras-gatilho, para que as três que disparam numa cena sejam as certas.

**Não sabia dos Slash Commands.** Eles resolvem três coisas que eu tinha dado como impossíveis
na plataforma. Ver seção 4.

---

## 3. Mapa: do DNA para os campos

| Campo do OOC | O que colocar | Princípio |
|---|---|---|
| Story Details / Custom Prompt | mundo resumido + regras de comportamento do narrador + regras de tom | P4, P7, P8, P10 |
| Plot Examples (3) | um exemplo de desafio, um de conversa com NPC, um de **recusa** (o mundo negando o impossível) | P10 |
| Opening Scene | premissa + situação inicial do arco | — |
| Play Guide | a escala de poder explicada ao jogador — **não gasta contexto da IA** | P1 |
| Stats (7) | a régua: rank, atributos, reputação, recursos | P1, P2 |
| Stat Description | as regras de variação, com faixas numéricas por tipo de feito | P2, P6 |
| Levels (4) | os patamares, com prompt dizendo **como o mundo trata quem está ali** | P6 |
| Keyword Book | NPCs recorrentes, facções, regras duras do mundo | P7 |
| Slash Commands | status, pensamentos de NPC, recap, corte para outros personagens | P1, P4, P7 |
| Endings | desfechos bons e ruins, com regras sobre stats | P5, P10 |
| Ending Hint | o indício plantado do segredo | P7 |

### Sobre a escolha em Basic Settings

**Custom Prompt** é a rota certa para você. Ela dá 10.000 caracteres contra 6.000 e, mais
importante, permite escrever instrução de comportamento do narrador — que é onde vive o P10
(generoso com resultado, rígido com processo) e a regra de segredo. O Default Prompt é otimizado
para "como o personagem fala", que é menos do que você precisa.

O custo: você perde os Plot Examples como campo separado. Compense embutindo 2–3 exemplos curtos
dentro do próprio prompt.

---

## 4. Slash Commands: o achado mais útil

Comandos vistos no Hub e o que cada um resolve no seu DNA:

| Comando | O que faz | Resolve |
|---|---|---|
| `/Snapshot` | lista stats, habilidades, equipamento, inventário | **P1** — janela de status sob demanda, sem gastar narração |
| `/NPCThoughts` | pensamentos privados dos NPCs, sem avançar a cena | **P7** — agenda própria virando mecânica visível |
| `/Meanwhile` | corte para o que outros personagens fazem agora | a `timeline.md` — eventos sem o jogador |
| `/Recap` | resume a história até aqui | **P4** — ataque direto ao "perdi o fio" |
| `/MemoryContinuity` | trata resumos anteriores como cânone | continuidade em sessões longas |
| `/retcon` | varre respostas recentes e corrige erros de continuidade | manutenção |
| `/Skip` | pula para a próxima cena interessante | ritmo |

**Um comando para não importar:** `/Cheat` (invocar item ou conceder poderes a si mesmo). É o
oposto exato do P10 — é literalmente o comportamento que você critica nas IAs narradoras.

Comandos próprios que valeria escrever, já que você tem 20 vagas e 800 caracteres cada:

- `/Escala` — mostra onde o jogador está na régua e **quanto falta** para o próximo patamar (P1,
  a segunda metade do princípio, que o `/Snapshot` genérico não cobre).
- `/Objetivo` — reafirma o objetivo de curto prazo e o de longo prazo (P4).
- `/Reputação` — o que os NPCs relevantes pensam do jogador hoje (P6).

---

## 5. Decisões que não dão para desfazer

**Age Restrictions não pode ser alterado depois.** Isso obriga uma decisão de tom antes de
escrever, não depois. Pelas suas regras — nada erótico, violência só onde o mundo pede e
principalmente para dar peso à perda — a maioria das suas histórias cabe em "Suitable for minors
under 18". Mas um mundo distópico com peso real provavelmente não cabe, e você não vai poder
mudar de ideia. Decida por mundo, no papel, antes de abrir o formulário.

Para o piloto, **Private** resolve: você joga, testa e só depois decide publicar.

Duas coisas que ainda não sei e que só o uso responde: o que exatamente muda entre os
Recommended Modes, e se o Target Audience afeta só a recomendação ou também o comportamento do
modelo.

---

## 6. Estrutura de pastas atualizada

```
ooc/
├── engine/                    # seu DNA e frameworks — independentes de plataforma
│   ├── principles.md
│   ├── power-system-framework.md
│   ├── npc-framework.md
│   ├── pacing-framework.md
│   └── tone-rules.md
│
├── platform/
│   ├── ooc-fields.md          # este documento
│   └── slash-commands.md      # os seus comandos, reusáveis entre histórias
│
└── worlds/
    └── <mundo>/
        ├── canon/             # rascunho longo, sem limite de caracteres
        │   ├── world.md
        │   ├── power-system.md
        │   ├── npcs/
        │   ├── arcs/
        │   ├── secrets.md
        │   └── timeline.md
        │
        └── build/ooc/         # já no formato e no tamanho dos campos
            ├── 01-profile.md
            ├── 02-prompt.md          # Custom Prompt, ≤10.000
            ├── 03-intro-01.md
            ├── 04-stats.md
            ├── 05-media.md
            ├── 06-keywords.md
            ├── 07-slash.md
            ├── 08-endings.md
            └── 09-publish.md
```

Regra: nada entra no `build/` sem existir no `canon/`, e nada sai do `canon/` para o `build/`
sem caber no limite do campo.

---

## 7. O piloto

O menor teste que responde as perguntas que nenhum documento responde:

- **1 cenário inicial.** Stats, imagens e finais são por cenário; cada Intro extra multiplica até
  7 stats e até 10 finais de trabalho. Seu instinto de apostar em um bom estava certo, e agora
  tem justificativa estrutural.
- **7 stats, 4 faixas cada.** Desenhe a faixa mais alta como aberta (máximo da faixa = máximo do
  stat), senão o topo da progressão fica sem prompt de comportamento.
- **3 finais**, sendo pelo menos um ruim — é o P5 virando mecânica.
- **5 a 8 keyword notes**, ordenadas por importância.
- **4 ou 5 slash commands**, incluindo `/Escala` e `/Objetivo`.
- **Private**, e jogar 15 turnos (os finais só começam a ser checados no turno 10).

O que esse teste mede: se as três keywords que disparam por cena são as certas, se o Custom
Prompt segura as regras de comportamento, e se os stats se movem no ritmo que você quer — que é
a banda do P2, agora medida em turnos e não em capítulos.
