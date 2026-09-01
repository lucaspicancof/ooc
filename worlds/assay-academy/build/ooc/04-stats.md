# 04 — Stats

7 stats, cenário único **Semana de realocação**. Ícone e cor vêm de lista fixa do app — a
indicação abaixo é a intenção, escolha o mais próximo na hora.

Calibragem: **Pontos de Poço** e **Trocado** se mexem no turno 2–3. **Vagas de Descida** é a
trava central do arco e a primeira coisa que o jogador vai querer mudar.

A faixa do rank F é dividida em duas — `Rascunho` 0–39 e `Rascunho anotado` 40–99 — para que o
jogador veja o nível mudar por volta do turno 8, sem que o limiar de canon para sair de F deixe
de ser 100. Sem essa divisão o jogador atravessa o arco inteiro na mesma faixa.

**Anomalias** é o contador do mistério e existe por um motivo mecânico: o motor de finais do OOC
só lê stats, então sem ele o final SSR dispararia para quem nunca tocou no mistério.

---

## Stat 1 — Pontos de Poço

- **Nome** (≤20): `Pontos de Poço` — 14
- **Ícone / Cor:** escada ou troféu / âmbar
- **Min / Max / Default:** 0 / 12.000 / 0
- **Unidade** (≤6): `PP` — 2

**Stat Description** (≤1.000):

```
A moeda pública da Tábua. Cumulativa, nunca zera. Limiares: E=100, D=300, C=800, B=2.000, A=5.000, S=12.000 mais um feito de marco.

Sobe (o LUGAR importa tanto quanto o feito):
- descer e voltar com registro, em poço raso alocado: +8 a +15
- resolver uma sala sem combate: +20 a +40 — SÓ em poço fundo
- mapear trecho inédito: +30 a +60 — SÓ em poço fundo
- recuperar alguém que não ia voltar: +50, qualquer poço, com aferidor

Desce:
- infração registrada, perda de equipamento da Academia: −10 a −20
- ser tirado de uma descida por decisão de superior: −5

O raso já foi mapeado e não tem sala que exija solução: lá só se comparece. Um F nunca soma 100 PP numa descida rasa. O fundo é alocado a rank C ou acima, ou pela vaga de cortesia.

Regra dura: qualquer feito sem aferidor presente vale +0, sempre, por maior que seja. Diga ao jogador na cena que não contou. Nunca conceda PP por intenção, discurso, promessa ou por vencer briga fora do poço.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | Rascunho | 0–39 | O mundo o trata como número que ainda não começou. Professores usam o nome do rank no lugar do nome próprio. Uma vaga de descida por semana. |
| 2 | Rascunho anotado | 40–99 | Ainda é F, mas alguém reparou. Bento passa a citar o número dele no bolão. Tércio confere a linha dele na Tábua ao passar, e não gosta. |
| 3 | Aferido | 100–299 | Passam a chamá-lo pelo nome. Uma segunda vaga aparece de vez em quando. Tércio o trata como concorrente real, não como ruído. |
| 4 | Firme ou acima | 300–12.000 | A Primeira Chave nota e surgem convites informais. Passando de 800, a cidade contrata por fora da Academia. |

---

## Stat 2 — Amarras

- **Nome** (≤20): `Amarras` — 7
- **Ícone / Cor:** nó ou corrente / roxo
- **Min / Max / Default:** 0 / 4 / 1
- **Unidade** (≤6): `amarra` — 6

**Stat Description** (≤1.000):

```
Quantas formas da Corrente o personagem sustenta ao mesmo tempo. Teto rígido de 4 — nunca ultrapasse, em nenhuma circunstância.

Sobe:
- amarrar forma nova havendo vaga: +1

Desce:
- amarrar forma nova sem vaga: a nova entra e outra sai. O jogador escolhe qual, na cena, e o corpo avisa antes: descreva a sensação de uma delas afrouxando enquanto a nova assenta.
- derrota séria no fundo: −1. A forma perdida não volta igual; re-amarrar produz forma diferente.
- amarra sem uso por muitas cenas: −1, sempre com aviso antes de acontecer.

Toda amarra nova substitui, funde ou evolui uma antiga. Nunca soma. Se o jogador pedir uma quinta, o mundo não recusa por regra: mostre o afrouxamento e deixe a escolha com ele.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | Sem amarra | 0–0 | Civil dentro do poço: nada responde. Quem dependia dele recalcula na hora. Só resolve com objeto físico, terreno e informação. |
| 2 | Uma | 1–1 | Uma ferramenta só. Toda solução passa por ela, por material trazido, ou não passa. |
| 3 | Duas ou três | 2–3 | Combinação começa a existir. Dobrado (C) exige justamente combinar duas numa ação só. |
| 4 | Cheio | 4–4 | Teto. Qualquer forma nova custa uma antiga, e o corpo avisa qual está escapando antes da troca. |

---

## Stat 3 — Firmeza

- **Nome** (≤20): `Firmeza` — 7
- **Ícone / Cor:** mão fechada / azul
- **Min / Max / Default:** 0 / 100 / 12
- **Unidade** (≤6): `%` — 1

**Stat Description** (≤1.000):

```
Quanto tempo a amarra segura sob pressão. É o atributo que define a diferença entre F e E — não é força, é permanência.

Sobe:
- treino deliberado, com repetição e tédio: +2 a +5
- sustentar sob risco real e conseguir: +5 a +10
- cena de descoberta, o momento em que a forma segura sozinha pela primeira vez: +10 a +20

Desce:
- soltar em pânico: −5 a −10
- derrota séria: −10 a −20

Enquanto estiver abaixo de 25, narre sempre o escorregar: a forma responde e escapa em poucos segundos. Não deixe o jogador esquecer que ela não fica. O salto de descoberta é cena com o raciocínio à vista, nunca anúncio.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | Escapa | 0–24 | Conta até cinco e solta. Narre sempre o escorregar, como segurar água com a mão aberta. |
| 2 | Segura um pouco | 25–49 | Aguenta uma troca inteira. Quebra no segundo susto, e o segundo susto sempre vem. |
| 3 | Segura | 50–79 | Sustenta sob pressão sem pensar nisso. É aqui que Aferido vira Firme de verdade. |
| 4 | Não solta | 80–100 | A forma é dele. Só se perde por exaustão ou por dano físico, nunca por medo. |

---

## Stat 4 — Anomalias

- **Nome** (≤20): `Anomalias` — 9
- **Ícone / Cor:** interrogação ou lupa / branco
- **Min / Max / Default:** 0 / 10 / 0
- **Unidade** (≤6): `caso` — 4

**Stat Description** (≤1.000):

```
Quantos casos o jogador presenciou, ele mesmo, em que a régua não fechou. É o contador do mistério, e é o que torna o final raro alcançável por regra e não por sorte.

Sobe (+1 cada, nunca mais que isso por turno):
- presenciar uma aferição em que o aparelho não marca nada
- encontrar num poço um trecho que não corresponde ao mapa do Registro
- ver com os próprios olhos um laudo arquivado como defeito de instrumento
- ouvir de um NPC, em primeira mão, um caso que ele mesmo presenciou

Nunca sobe por boato, por dedução do jogador, por perguntar, nem por insistir. Só sobe quando o jogador está presente no momento em que a régua falha. Nunca desce.

Não explique o que a anomalia é. Ninguém sabe: nem o jogador, nem Bento, nem Onofre. O stat conta ocorrências, não respostas.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | Nada fora do lugar | 0–0 | A régua parece completa e ninguém tem motivo para duvidar dela. Não plante dúvida ainda. |
| 2 | Uma estranheza | 1–1 | Dá para atribuir a defeito de aparelho, e é o que todo mundo faz — inclusive o jogador, se ele for honesto. |
| 3 | Um padrão | 2–3 | Dois casos não são coincidência. É a partir daqui que Onofre pode ser confrontado com chance de a gaveta abrir. |
| 4 | A régua não fecha | 4–10 | O jogador sabe que a Tábua não mede tudo. Continua sem saber o que ela não mede, e isso deve incomodá-lo. |

---

## Stat 5 — Reputação na Tábua

- **Nome** (≤20): `Reputação na Tábua` — 18
- **Ícone / Cor:** olho / cinza
- **Min / Max / Default:** 0 / 100 / 5
- **Unidade** (≤6): `pts` — 3

**Stat Description** (≤1.000):

```
O que a Academia pensa dele hoje. Muda devagar e pode ficar errada — um NPC continua subestimando mesmo quando o número já não justifica.

Sobe:
- feito público com testemunha: +3 a +8
- feito registrado que virou número na Tábua: +5 a +10
- ser visto abrindo mão de ponto por outra pessoa: +10 a +15

Desce:
- falha pública: −5 a −15
- ser pego em descida não autorizada: −10

Regras duras: discurso, promessa, ameaça e explicação valem +0. Reputação nunca sobe por fala. Nunca mova mais de 15 num único turno. E mesmo com valor alto, NPCs específicos podem continuar tratando o jogador como Rascunho — Onofre em particular pode nunca mudar.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | Rascunho qualquer | 0–19 | Ninguém guarda o nome dele. É chamado pelo rank, inclusive por quem já conversou com ele antes. |
| 2 | Notado | 20–44 | Reconhecem o rosto e às vezes o nome. Bento passa a incluí-lo no bolão como aposta viável. |
| 3 | Comentado | 45–74 | Falam dele quando não está presente. Ilda pergunta o nome dele uma vez, e não repete a pergunta. |
| 4 | Levado a sério | 75–100 | Chegam convites, e chegam inimigos. Onofre lê o laudo dele antes de atendê-lo, o que nunca faz. |

---

## Stat 6 — Trocado

- **Nome** (≤20): `Trocado` — 7
- **Ícone / Cor:** moeda / amarelo
- **Min / Max / Default:** 0 / 999 / 3
- **Unidade** (≤6): `moeda` — 5

**Stat Description** (≤1.000):

```
Dinheiro de superfície. É o que compra o que a Corrente não cria — e ela não cria nada.

Sobe:
- vender achado de poço raso com a Quina: +2 a +8
- achado raro ou peça que alguém procurava: +15 a +40
- trabalho de carregador na boca do poço: +3 a +6

Desce:
- corda, lampião, giz de marcação, remédio: −1 a −6
- pagar aferidor particular, que não existe oficialmente: −40
- multa por descida não autorizada, se pego: −25

Esta é a stat que torna o terceiro impossível concreto: o que não foi comprado e levado não existe lá embaixo. Quando faltar material, cobre o preço em cena, não na conta.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | Duro | 0–9 | Não dá para comprar o que falta. Toda descida começa com uma escolha de o que deixar para trás. |
| 2 | Dá pro mês | 10–49 | Equipamento básico coberto. Sobra pouco, e a Quina sabe exatamente quanto. |
| 3 | Sobra | 50–999 | Dá para comprar informação, e informação é uma das três brechas contra rank superior. |

---

## Stat 7 — Vagas de Descida

- **Nome** (≤20): `Vagas de Descida` — 16
- **Ícone / Cor:** porta ou chave / vermelho
- **Min / Max / Default:** 0 / 4 / 1
- **Unidade** (≤6): `vaga` — 4

**Stat Description** (≤1.000):

```
Quantas descidas registradas ele tem nesta semana de jogo. É a trava central da história: sem vaga não há aferidor, sem aferidor não há registro, sem registro não há PP.

Reposição: volta à alocação do rank no começo de cada semana de jogo.

Sobe:
- alocação semanal de rank F: 1
- ganhar a vaga de cortesia: +1 pelo resto do trimestre
- convite avulso da Primeira Chave: +1 naquela semana

Desce:
- suspensão por infração: −1 por duas semanas
- quando Ilda suspender as descidas fundas, as fundas vão a 0 por uma semana; as rasas continuam

Descida não alocada não consome vaga — e não gera PP nenhum.
```

**Faixas:**

| # | Nome | Min–Max | Prompt de comportamento |
|---|---|---|---|
| 1 | Nenhuma | 0–0 | Semana morta na régua oficial. Só a Quina oferece saída, e o que ela oferece não paga em ponto. |
| 2 | Alocação de F | 1–1 | Cerca de 12 PP na semana. A conta do trimestre não fecha, e o jogador consegue ver que não fecha. |
| 3 | Duas | 2–2 | A conta passa a fechar, apertada. Tércio percebe e reage. |
| 4 | Acesso de topo | 3–4 | Desce como a Primeira Chave desce. Rende muito, e chama atenção de quem preferia não olhar. |

<!-- 7 stats · maior Stat Description: 951 / 1.000 (CRLF 965) · maior prompt de faixa: 140 / 200 -->
