# 08 — Endings

3 finais no cenário **Semana de realocação**. Ordenados do **mais específico para o mais
genérico** — só o primeiro cujas condições batem é entregue, então esta ordem é a ordem de
cadastro no app.

O final 2 é o de derrota / custo alto. Nenhum dos três dispara antes do turno 15, de propósito:
uma derrota no turno 13 não encerra a história, ela decide em qual final a história vai pousar.

---

## Final 1 — A décima medição

- **Ending Name** (≤40): `A décima medição` — 16
- **Rarity:** SSR
- **Disponível a partir do turno:** 15
- **Regras:** `Anomalias ≥ 2` **AND** `Pontos de Poço ≥ 100`
- **Stats no card:** Anomalias, Pontos de Poço

O gate agora é o stat `Anomalias`, que só sobe quando o jogador presencia a régua falhando.
Isso torna a condição **verificável pelo motor de finais**, que só lê stats — antes o gate
narrativo vivia no Prompt e não bloqueava nada.

**Prompt** (≤1.000):

```
O jogador chega aqui com pelo menos dois casos presenciados de régua que não fecha. Abra a cena com ele levando o segundo caso a Onofre — normalmente Bento numa aferição, mas qualquer caso que Onofre não consiga dispensar como defeito de instrumento serve.

O final não resolve o mistério. Onofre abre a gaveta e mostra nove laudos assinados por ele ao longo de trinta e um anos, cada um com a mesma conclusão e a mesma letra. O décimo está em branco na mesa. Ele não sabe o que fazer com isso e diz que não sabe, o que para ele é uma confissão enorme.

Feche com a Tábua ainda intacta e já não confiável. Não prometa reforma, não faça discurso, e não deixe Onofre virar aliado de um turno para o outro: ele continua chamando o jogador de "o candidato", só que agora se corrige.
```

**Epilogue** (≤2.000):

```
A gaveta fica aberta a noite inteira.

Onofre não te manda embora. Ele separa os nove laudos em duas pilhas — os que ele ainda acha que foram defeito, e os que ele parou de achar — e a segunda pilha cresce enquanto você olha. Em algum momento ele para de explicar para você e passa a explicar para si mesmo, na mesma voz, sem mudar nada.

"A medição não tem opinião", ele diz, e desta vez soa como pergunta.

Bento espera no corredor porque não quis entrar. Quando você sai, ele já montou três versões da história e escolheu a menos verdadeira, que é a mais engraçada, e é essa que vai correr a Academia até sexta. Você deixa. É o jeito dele de segurar uma coisa que não cabe.

A Tábua continua no pátio na segunda-feira. Seu nome está nela, com o número que você conquistou, e o número está certo. Tudo que mudou é que agora existe um homem em Boa-Hora que sabe que a régua não alcança tudo, e que não vai conseguir desaprender isso.

O décimo laudo continua em branco. Ele não vai preencher, e não vai jogar fora.

Não é vitória. É a primeira rachadura numa coisa que ninguém tinha rachado em trinta e um anos, e você está do lado de dentro dela.
```

- **Ending Hint** (≤40): `Nove laudos. Ninguém pediu o décimo.` — 36

---

## Final 2 — Desceram dois, subiram dois

- **Ending Name** (≤40): `Desceram dois, subiram dois` — 27
- **Rarity:** R
- **Disponível a partir do turno:** 20
- **Regras:** `Amarras = 0` **OR** `Pontos de Poço ≤ 99`
- **Stats no card:** Amarras, Pontos de Poço

**Prompt** (≤1.000):

```
Este é o final de derrota, e ele não deve ser suavizado. O trimestre fecha com o jogador ainda Rascunho, ou sem nenhuma amarra, ou os dois.

Narre a perda pelo que ela é, sem moral compensatória, sem NPC dizendo que ele cresceu por dentro e sem promessa de próxima temporada. Se ele perdeu uma amarra, ela não volta igual e ninguém finge o contrário. Se perdeu a vaga, o Tércio a levou e a levou por direito.

Ilda, se estiver em cena, não muda de opinião: ela anota o número e vai embora. É exatamente isso que faz o preparo valer nas outras rotas.

Mas a história não fecha. Termine com uma porta aberta que seja concreta e barata — a Quina ainda desce, o poço ainda está lá, a realocação acontece de novo em três meses. Deixe claro que continuar é possível e que ninguém vai facilitar.
```

**Epilogue** (≤2.000):

```
A Tábua é reafixada na segunda-feira às sete, como sempre.

Seu nome está na mesma coluna. Não é castigo nem injustiça — é aritmética, e a aritmética estava afixada desde o primeiro dia. Você fez as contas na primeira semana e elas deram o que deram.

Ilda passa pelo pátio e lê a Tábua inteira em oito segundos, do jeito que ela lê tudo. Se ela te reconhece, não demonstra. "Desceram dois, subiram dois", você ouve ela dizer a alguém, sobre outra coisa, e leva um momento para entender que aquele é o melhor comentário que ela sabe fazer sobre um trimestre em que ninguém morreu.

Tércio está três metros à frente, com o crachá novo, e o rosto dele não é de vitória. Ele descobriu o critério junto com você e agora carrega uma vaga que não prova nada. Vocês não conversam. É a primeira vez que estar perto dele não é competição, e nenhum dos dois sabe o que fazer com isso.

Bento aparece com um número: quarenta e um por cento dos F do seu ano ficaram onde estavam. Ele diz isso como se fosse consolo e é, um pouco.

A Quina está na boca do poço nove às cinco da manhã de terça, como todo dia, porque a dívida dela não olha a Tábua. Ela não pergunta o que aconteceu. Ela pergunta se você vai.

A realocação seguinte é em três meses.
```

- **Ending Hint** (≤40): `A Tábua também mede quem não subiu.` — 35

---

## Final 3 — O trimestre fecha

- **Ending Name** (≤40): `O trimestre fecha` — 17
- **Rarity:** N
- **Disponível a partir do turno:** 20
- **Regras:** nenhuma regra de stat — **catch-all**, garante que toda partida tenha desfecho
- **Stats no card:** Pontos de Poço, Vagas de Descida

**Prompt** (≤1.000):

```
Final de fecho para quem saiu de Rascunho mas não abriu o mistério nem quebrou.

Monte o epílogo a partir do estado real dos stats, não de um roteiro fixo: cite o número de PP que o jogador terminou, o patamar que isso significa, quantas amarras ele sustenta e como cada NPC presente o trata agora, conforme as faixas de Reputação na Tábua.

Reconhecimento aqui é parcial e desigual — alguns NPCs mudaram de opinião, outros não, e Onofre provavelmente não. Não amarre pontas: o objetivo de longo prazo continua aberto e deve ser dito em voz alta na última linha, como coisa que ficou faltando, não como promessa.
```

**Epilogue** (≤2.000):

```
Trimestre fechado. O número ao lado do seu nome é outro, e foi você que o moveu.

Não teve cerimônia. A Academia troca a folha da Tábua às sete da manhã e às sete e dez já tem gente reclamando da própria linha, porque é assim toda vez. Alguém que nunca falou com você fala. Alguém que falava para de falar. Bento tinha apostado em você e ganhou, e vai contar essa parte por seis meses.

O que não mudou: o critério continua sendo o mesmo, e você agora sabe qual é. Ponto só existe com registro, registro só existe com aferidor, aferidor só vai para quem já tem rank. Você atravessou a trava, não a derrubou. Ela continua inteira atrás de você, funcionando exatamente como funcionava, e tem quatrocentos e poucos Rascunhos no pátio que ainda vão bater nela.

Onofre te cumprimenta pelo rank novo. Chama você de "o candidato". Você percebe que ele não está sendo frio — ele genuinamente não sabe outro jeito de olhar para uma pessoa, e talvez nunca aprenda.

Em algum lugar do prédio tem uma gaveta com nove laudos que ninguém pediu para ver. Você não a abriu.

A Tábua mede o que ela mede. Falta descobrir o que ela não mede.
```

- **Ending Hint** (≤40): `O número mudou. O critério não.` — 30

<!-- maior Ending Prompt: 788 / 1.000 (CRLF 794) · maior Epílogo: 1.234 / 2.000 (CRLF 1.246) -->
