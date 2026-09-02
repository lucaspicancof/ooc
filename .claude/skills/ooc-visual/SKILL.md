---
name: ooc-visual
description: Cria a direção visual de um mundo do OOC — âncora de estilo, ficha visual de cada personagem, e prompts prontos para gerar capa, retratos, imagens de cena e cards de final em ferramentas de IA. Use sempre que Lucas falar em imagem, capa, arte, retrato, visual, aparência de personagem, prompt de imagem, arquivo para colar no gerador, ou disser que precisa ilustrar uma história. Roda depois de ooc-cast (precisa do elenco pronto) e produz também o arquivo 05-media.md do build. Não gera imagens — gera os prompts e a direção.
---

# OOC — Direção visual

Produz quatro arquivos:

| Arquivo | Para quê |
|---|---|
| `canon/visual.md` | A direção: âncora, paleta, escala → marca visual, fichas, o que não desenhar |
| `visual/prompts.md` | Os prompts com o raciocínio junto — arquivo de trabalho |
| `visual/ready-to-paste.md` | Os mesmos prompts, prontos para colar, sem nada em volta |
| `build/ooc/05-media.md` | Os campos do formulário |

Esta skill **não gera imagens**. Ela produz a direção e os prompts. A geração acontece fora, em
ferramenta de imagem.

## Antes de escrever

Leia `canon/world.md`, `canon/power-system.md`, todas as fichas de `canon/npcs/`,
`canon/secrets.md` e `platform/ooc-fields.md`.

Se o elenco ainda não existir, **pare** e diga que `ooc-cast` precisa rodar antes.

**Segunda checagem, e ela pega mais gente que a primeira: o cânone descreve o que se encontra na
atividade central do mundo?** Se a história é de descer em masmorra, existe descrição do que há
lá dentro — criatura, ameaça, arquitetura? Se é de torneio, existe descrição de como é uma luta?

Se não existir, **pare e diga isso antes de escrever qualquer prompt.** Não invente a ameaça
sozinho: é decisão de mundo, não de imagem. Aconteceu na Academia de Aferição — o cânone
mencionava combate, salas que se movem e três mortes, e nunca dizia o que estava no poço. A
direção visual saiu correta e o mundo pareceu normal, porque a imagem não pode mostrar o que
ninguém escreveu. O conserto foi no `canon/`, não aqui.

## A regra que vale mais que todas as outras

**Traduza a escala de poder em elemento visual.** `[P1]`

Se o mundo tem patamares, eles precisam ser legíveis na imagem: insígnia, cor de gola, número de
faixas, estado do uniforme, marca no crachá. Assim o retrato carrega a régua sozinho, sem
legenda, e a legibilidade que o Lucas exige aparece antes de qualquer texto.

Faça isso explicitamente: uma tabela **patamar → marca visual**, em `canon/visual.md`. Todo
prompt de personagem usa a marca do patamar dele.

## A segunda regra: todo quadro carrega o que o mundo FAZ

Traduzir a escala não basta. Se a imagem só mostra o que a instituição **é** — crachá, uniforme,
mural, papel — o resultado é um retrato de estagiário de secretaria: tecnicamente correto e sem
gênero nenhum. Aconteceu na primeira geração da Academia de Aferição, e o Lucas reconheceu na
hora: *"não parece um mundo com masmorras de anime e tal"*.

**Todo personagem carrega pelo menos dois objetos da atividade central do mundo.** Se o mundo é
de descer em buracos: corda, arreio, mosquetão, lampião, giz, bota suja, punho puído. Se for
outro mundo, a lista é outra — mas ela existe, e você a escreve numa seção própria do
`canon/visual.md`.

Ausência de equipamento só vale como **exceção declarada**, quando ela mesma caracteriza: o
aferidor que parou de descer não carrega nada, e é isso que a imagem conta sobre ele.

Duas coisas mais, que valem tanto quanto:

- **Luz que implica o lugar.** Uma linha do tipo `amber lamplight from below` põe um buraco no
  chão em todo quadro sem precisar mostrar o buraco. É a palavra que rende mais por caractere.
- **Paleta análoga achata.** Este é o erro que mais custou na Academia de Aferição: oliva, cinza
  e âmbar, tudo morno, e o mundo saiu parecendo normal. O que separa uma capa de manhwa de
  dungeon de uma ilustração comum **não é quantidade de efeito, é contraste de cores
  complementares entre luz e sombra**. Toda paleta precisa de um par que brigue — quente de um
  lado, frio do outro. Sem isso, nem traço nem efeito salvam.

### Brilho: permitido, desde que diga alguma coisa

Não proíba brilho por reflexo. Proibir `magic glow` sem pôr nada no lugar deixa o sistema de
poder invisível e o mundo sem gênero — foi o que aconteceu na primeira rodada da Academia.

A regra certa é outra: **brilho é leitura, não decoração.** Faça a luz codificar informação que
o jogador precise, e aí ela vira o `[P1]` operando na imagem em vez de no texto. Na Academia,
temperatura de cor diz de quem é a forma: âmbar quente é amarra com dono, âmbar piscando é
amarra escapando, ciano frio é forma sem dono. O jogador lê perigo por cor antes de ler
qualquer outra coisa.

Proíba só o que **não tem causa**: partícula flutuante, faísca decorativa, aura genérica. Todo
brilho sai de uma fonte nomeada do mundo.

### Pesquise a PLATAFORMA, não só o gênero

O erro mais caro da Academia de Aferição não foi de gosto, foi de método. Pesquisei **painel de
manhwa** — o miolo do Solo Leveling — e derivei traço duro, contorno definido e cel shading de
alto contraste. Isso produz quadrinho americano, e o Lucas chamou de "cartunesco" na primeira
olhada.

**Painel de manhwa e capa de OOC são produtos diferentes.** Um é lido rolando; o outro é
escolhido numa grade de miniaturas. O que performa em capa de plataforma é **arte de gacha /
key visual de anime**: gradiente macio, pele luminosa, olho grande e refletivo, linha fina ou
quase invisível, cor saturada, fundo claro estourado, e **rosto grande ocupando 40 a 60% do
quadro**.

Então, antes de escrever a âncora: **peça ao Lucas capas de histórias populares do OOC**, ou
use as que ele já mandou. Meia dúzia de referências da plataforma vale mais que qualquer
pesquisa de estilo na internet, porque é o dado do lugar onde a história vai ser publicada.

E cuidado com a armadilha de sempre: separe **renderização** de **conteúdo**. A âncora manda no
traço e na luz; o mundo manda no que está em quadro. Dá para ter renderização glossy de gacha
com conteúdo sujo e subterrâneo — e é isso que se quer.

### Saiba quando parar de mexer no prompt

Existe um diagnóstico limpo para separar prompt ruim de ferramenta errada, e ele economiza
rodadas caras:

**Se instrução de CONTEÚDO entra e instrução de RENDERIZAÇÃO não entra, o problema é a
ferramenta.**

Na Academia de Aferição isso apareceu três vezes seguidas. Equipamento, anel aceso, lampião,
guincho, fundo — tudo que era *o que desenhar* obedeceu na primeira tentativa. `no heavy black
outlines`, `no comic book inking`, `close-up, face large in frame` — tudo que era *como
desenhar* foi ignorado nas três, inclusive no prompt positivo.

Ferramenta com estilo de casa travado (a classe do Gemini e parecidos) desenha o que você pede,
do jeito que ela desenha. Nesse ponto, **pare de reescrever a âncora e troque de ferramenta**;
continuar iterando gasta crédito e passa a impressão de que a direção está errada quando não
está.

Modelo de anime treinado em tags — NovelAI, ou checkpoints SDXL tipo Illustrious, NoobAI e Pony
no Tensor.Art, PixAI e SeaArt — dá contorno fino, gradiente aerografado e íris grande com
reflexo, que é o traço das capas que performam no OOC. E neles o campo de negativo funciona de
verdade, o que resolve de quebra o texto aparecendo nas placas.

Por isso o `ready-to-paste.md` traz sempre os **dois formatos**: não é redundância, é rota de
fuga quando uma ferramenta trava.

### A capa é personagem

Convenção do gênero, e eu errei nela: capa de webtoon é meio-corpo de frente com o fundo se
abrindo atrás, ou **silhueta em contra-luz**. Uma capa só de cenário parece material
institucional.

A silhueta resolve a tensão com a regra do jogador sem rosto: figura de costas ou recortada em
contra-luz, no limiar do lugar onde a história acontece. Genre-correta e compatível com a regra.

## A terceira regra: proibição vai no prompt positivo

**Nem toda ferramenta tem campo de negativo de verdade.** Gemini e parecidos ignoram; NovelAI,
PixAI e Stable Diffusion respeitam. Contar com o negativo é apostar na ferramenta que o Lucas
não necessariamente vai usar.

Então tudo que **precisa** não aparecer vai escrito como instrução dentro do prompt positivo, e
o negativo fica como reforço para quem o respeita. O caso que sempre morde é texto: com `text`
só no negativo, voltaram cartazes escrevendo "WARNING" e um caderno com "NOTEBOOK" na capa. A
linha que resolve é `all signage labels and papers blank or illegible, no readable lettering
anywhere`, no positivo, dentro da âncora.

Isso importa dobrado porque a régua de rank é desenhada para ser contada, não lida — é o mesmo
motivo pelo qual ela usa barras e não letras.

## A quarta regra: o jogador não tem rosto

No OOC o jogador é o protagonista. Fixar o rosto dele em arte tira dele o lugar que ele veio
ocupar — e o Lucas disse explicitamente, sobre Wistoria, que queria "jogar como eu mesmo nesse
mundo".

Portanto:

- O elenco ganha rosto. O jogador, não.
- **Capa:** composição sem o rosto do protagonista. Objeto do mundo, ambiente, ou figura de
  costas, em silhueta, ou cortada acima da linha dos olhos.
- Se houver imagem do jogador em cena, use **enquadramento de primeira pessoa**: as mãos, o
  crachá, a vista dele.

## Estrutura de `canon/visual.md`

```markdown
# Direção visual — <mundo>

## Âncora de estilo
(Um bloco único, colado igual em TODOS os prompts. Escolha uma linha e não misture.
 Derive do tom do mundo, não do gosto genérico.)

## Paleta
(3 a 5 cores com função: a cor da instituição, a cor do jogador, a cor do perigo.)

## Escala → marca visual  [P1]
| Patamar | Marca visível | Onde aparece |

## O poder no corpo  [P3]
(A marca física que substitui o brilho proibido. Contável, para o teto de habilidades
 aparecer no quadro sem legenda.)

## O equipamento não é opcional
(A lista de objetos da atividade central do mundo. Todo personagem carrega pelo menos dois.
 Exceção só quando a ausência caracteriza — e aí declare qual personagem e por quê.)

## Ficha visual por personagem
### <nome>
- idade aparente, gênero
- cabelo: cor, comprimento, corte
- olhos: cor, formato
- pele e traços: tom, cicatriz, sinal
- roupa: peça principal, cor, detalhes
- marca distintiva: a única coisa que ninguém mais tem
- equipamento: os dois ou mais objetos da atividade do mundo
- marca do poder no corpo: (da seção acima)
- expressão padrão
- marca do patamar: (da tabela acima)

## O que NÃO desenhar
(Segredos que a imagem entregaria cedo demais. Ver canon/secrets.md.)  [P7]
```

A seção final é **obrigatória** e costuma ser esquecida: uma imagem pode revelar em um segundo o
que o arco levaria dez turnos para entregar. Liste o que fica fora do quadro.

## Estrutura de `visual/prompts.md`

Para cada imagem, **os dois formatos**. Um bloco por imagem, em ordem de geração.

**Ordem de geração** — obedeça, ela economiza crédito de ferramenta gratuita:

1. Um personagem do elenco (o mais central) — itere até ficar bom. É o padrão de estilo de tudo.
2. Os demais do elenco, usando o primeiro como referência de imagem.
3. Capa.
4. Cards de final.
5. Imagens de cena, se sobrar fôlego.

**Formato natural** (Midjourney, NijiJourney, Gemini, Leonardo):

```
<enquadramento> de <nome>, <ficha visual completa>, <marca do patamar>,
<fundo>, <ÂNCORA DE ESTILO>, --ar 2:3
```

**Formato tags** (NovelAI, PixAI, Tensor.Art, Stable Diffusion, ComfyUI):

```
1girl/1boy, solo, <cabelo>, <olhos>, <roupa>, <marca do patamar>,
upper body, <fundo>, <ÂNCORA EM TAGS>, masterpiece, best quality
```

**Negativos:** `lowres, bad anatomy, bad hands, extra digits, watermark, signature, text, jpeg
artifacts, blurry, deformed face, multiple views`

**Proporções:** ending card 1.005 × 1.490 px (2:3). Gere em 832×1248 ou 1024×1536 e faça
upscale. Use 2:3 também para retrato — reaproveita enquadramento.

## Estrutura de `visual/ready-to-paste.md`

O `prompts.md` é bom para pensar e ruim para usar: quem está no gerador de imagem não quer ler
raciocínio, quer copiar e colar. Este arquivo é só produção, e tem **uma regra que vale para
tudo dentro dele: cada bloco é autossuficiente.**

Isso significa, sem exceção:

- **A âncora de estilo vai escrita por extenso dentro de cada prompt.** Nunca por referência,
  nunca "cole a âncora aqui". Se o Lucas precisar juntar pedaço, o arquivo falhou.
- **O negativo é repetido em cada bloco.** Não só uma vez no topo. Repetir 13 vezes é feio e é
  certo: ninguém rola a página para cima no meio de uma sessão de geração.
- **Nada de explicação entre os blocos.** O porquê de cada enquadramento e o que ficou fora do
  quadro moram no `prompts.md`.
- **Mesma ordem de geração** do `prompts.md`, com o primeiro marcado como o padrão de estilo.
- **Marque as obrigatórias:** a capa e um card por final. São elas que travam o formulário.

Cabeçalho curto, e só com o que muda a mão de quem cola:

- qual formato serve qual ferramenta;
- que no Midjourney o negativo vai como `--no ...` no fim da linha, e não em campo separado;
- os tamanhos, com destaque para o ending card em 1.005 × 1.490 px.

Antes de entregar, confira: todo bloco tem a âncora completa dentro do prompt, e todo bloco tem
negativo próprio. Um bloco que dependa de outra parte do arquivo é defeito, não economia.

Deixe no topo do `prompts.md` um aviso de uma linha apontando para cá, senão o Lucas abre o
arquivo errado.

## `build/ooc/05-media.md`

Campos do app, com os limites:

- **Scene** (≤100): quando esta imagem aparece
- **Application Scope:** qual cenário inicial
- **Image Hint** (≤80): a dica mostrada ao jogador antes de desbloquear

O **Image Hint é oportunidade narrativa, não legenda.** Escreva como indício `[P7]`: ele deve dar
vontade sem entregar. Amarre aos segredos e aos momentos do arco.

Sugestão de cobertura mínima para um piloto: **3 a 6 imagens de cena**, ancoradas em momentos que
o arco garante que vão acontecer, não em momentos opcionais.

## Restrições

- **Nunca gere personagem de obra existente**, nem por descrição indireta. Referência de estilo
  (webtoon, cel shading, key visual) é permitida; visual de personagem conhecido, não. O OOC
  avisa que imagem inadequada pode gerar sanção permanente.
- **Respeite o Age Restriction** que o mundo escolheu. Nada sugestivo se a história foi marcada
  como adequada para menores.
- **Não invente aparência que contradiga a ficha.** Se a ficha do NPC não diz a cor do cabelo,
  proponha duas opções ao Lucas em vez de decidir sozinho.

## Ao terminar

1. Tabela com todas as imagens planejadas: nome, uso, proporção, prioridade.
2. Diga quantas imagens o piloto realmente precisa (costuma ser menos do que parece) e quais
   podem esperar.
3. Aponte o que ficou pendente de decisão dele (cor de cabelo, ferramenta, âncora de estilo entre
   duas opções).
