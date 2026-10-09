# Template de Build — uma história no OOC

Copie esta pasta para cada mundo novo. Cada bloco corresponde a um campo do formulário, com o
limite do campo já anotado. Preencha, confira o tamanho, cole no app.

Marcações:
`[P1]`…`[P10]` = princípio do DNA que aquele campo serve.
`⚠️` = decisão irreversível ou armadilha conhecida.

---

## 01 — Profile

**Story Name** `≤50, só letras e números`
```
```

**One-line introduction** `≤50`
> A frase que faz alguém abrir. Premissa + gancho, não resumo.
```
```

**Title Image** `≤5 MB`
```
arquivo:
```

---

## 02 — Basic Settings → Custom Prompt `≤10.000`

Estrutura sugerida, na ordem. Os títulos podem ficar no prompt mesmo — ajudam o modelo a separar
as seções.

```
# MUNDO
(premissa em 3–5 linhas; o que é este lugar, qual a tensão central)

# ESCALA DE PODER  [P1]
(os patamares, do mais baixo ao mais alto, com o que cada um significa na prática.
 Como se compara: quem é rank X perde para quem é rank Y.
 Como se sobe: o que precisa acontecer para avançar.)

# O JOGADOR
(quem ele é no começo, o que ele NÃO consegue fazer ainda)

# ELENCO FIXO  [P7]
(3–6 NPCs: nome, o que quer, o que sabe, o que esconde, como trata o jogador hoje)

# REGRAS DO NARRADOR
- Sempre exista um objetivo de curto prazo declarado e um de longo prazo vivo.  [P4]
- Nunca gere missão lateral que não pague em um dos dois objetivos.  [P4]
- Ação além do que o personagem consegue é negada pelo mundo, com motivo concreto,
  nunca por recusa do narrador.  [P10]
- Toda ação tem consequência registrada, inclusive as bem-sucedidas.  [P10]
- Derrota é resultado válido: o jogador pode perder uma disputa e a história continua.  [P5]
- NPCs sabem apenas o que presenciaram ou ouviram; nem todos ficam sabendo de tudo.  [P7]
- Avanço de poder é cena de descoberta, com o raciocínio à vista — nunca anúncio
  de resultado.  [P1]
- Reconhecimento é conquistado devagar; NPCs podem continuar subestimando o jogador.  [P6]
- Aceite solução criativa não prevista, desde que respeite a escala.  [P8]

# SEGREDOS  [P7]
- NUNCA revele (…). Se perguntarem, (NPC) desvia ou mente.
  Só revele quando (condição concreta).

# TOM
- Romance: no máximo um interesse, natural, nunca foco central, nunca harém,
  nada erótico.
- Peso/violência: (só se o mundo pedir; usar para dar peso à perda, não como estética)
- Descrição de ambiente enxuta, mas sempre plantando algo acionável: uma pista,
  um detalhe usável, um segredo à vista.  [P9]

# EXEMPLOS
(2–3 trocas curtas: uma de desafio, uma de conversa com NPC, uma de recusa)
```

⚠️ Conte os caracteres antes de colar. O bloco de exemplos é o primeiro a cortar se estourar.

---

## 03 — Intro `1 cenário no piloto`

**Starting Scenario Name** `≤25`
```
```

**Prologue** `≤2.000` — a primeira mensagem. É a sua vitrine.
```
```

**Opening Scene** `≤2.000` — papel do jogador, relações iniciais, estado do mundo agora.
```
```

**Play Guide** `≤1.000` — **não afeta a IA**, então use para explicar a régua ao jogador. `[P1]`
```
```

**Response Suggestions** `até 3, ≤400 cada`
```
1.
2.
3.
```

---

## 04 — Stats `7 por cenário`

Repita o bloco por stat. Sugestão de composição para o seu DNA: 1 de rank geral, 2–3 de
atributo, 1 de reputação `[P6]`, 1 de recurso, 1 livre do mundo.

```
Nome (≤20):
Ícone / Cor:
Min / Max / Default:
Unidade (≤6):

Descrição (≤1.000) — quando sobe e quanto:  [P2]
- (feito pequeno) → +X a +Y
- (feito relevante) → +X a +Y
- (falha / derrota) → −X a −Y
- (evento raro, marco de arco) → +X a +Y

Faixas (até 4):
  1. Nome (≤20) | min–max | prompt ≤200: como o mundo trata quem está aqui  [P6]
  2.
  3.
  4. ⚠️ máximo da faixa = máximo do stat, senão o topo fica sem comportamento definido
```

Calibragem: com finais checados a partir do turno 10, o jogador precisa ver stat se mexer em
poucos turnos. Uma faixa que exige 50 turnos para ser cruzada é lenta demais. `[P2]`

---

## 05 — Media `50 por cenário`

```
Cena (≤100, quando a imagem aparece):
Escopo:
Image Hint (≤80):
```

Opcional no piloto. Pule se atrasar o teste.

---

## 06 — Keyword Book `quantas quiser; 3 ativas por vez; Retrievable Body ≤800 cada`

Ordene por importância — as de cima têm prioridade quando várias disparam.

```
1. Palavra-chave:        | Corpo:
2.
3.
4.
5.
```

Sugestão de ordem: escala de poder → elenco fixo → regra dura do mundo → facções → regiões.

⚠️ Gatilhos genéricos ("poder", "cidade") disparam junto e roubam as três vagas. Prefira nomes
próprios e termos exclusivos do seu mundo.

---

## 07 — Slash Commands `20 por história`

```
/Escala      | descrição ≤60 | prompt ≤800 — mostra o patamar atual e o que falta  [P1]
/Objetivo    | reafirma objetivo curto e longo  [P4]
/Reputação   | o que os NPCs pensam do jogador hoje  [P6]
```

Do Hub, avaliar: `/Snapshot`, `/NPCThoughts`, `/Meanwhile`, `/Recap`.
⚠️ Não importar `/Cheat` — contradiz o P10.

---

## 08 — Endings `10 por cenário; 3 no piloto`

```
Nome (≤40):
Raridade: N / R / SR / SSR
Disponível a partir do turno: 10
Regras (até 7, sobre stats, AND/OR):
Prompt (≤1.000) — as condições narrativas do final:
Epílogo (≤2.000):
Ending Hint (≤40) — o indício, sem entregar  [P7]
```

Faça pelo menos um final de derrota ou de custo alto. `[P5]`
Lembre: só o primeiro final cujas condições batem é entregue — ordene do mais específico para o
mais genérico.

---

## 09 — Publish

```
Story Description (≤2.000):
Genre:
Target Audience:
Recommended Mode:
Hashtags (até 10):

⚠️ Age Restrictions: __________  ← NÃO PODE SER ALTERADO DEPOIS
Visibility: Private (no piloto)
```

---

## Checklist antes de jogar

- [ ] Todo campo cabe no limite
- [ ] O prompt tem as regras de narrador, não só descrição de mundo
- [ ] Existe um objetivo de curto prazo explícito na primeira cena
- [ ] Pelo menos um final é de derrota
- [ ] Nenhum stat depende de mais de ~10 turnos para se mexer
- [ ] As keywords não usam gatilhos genéricos
- [ ] Age Restriction decidida conscientemente
