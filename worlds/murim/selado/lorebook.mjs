// Entradas SELADAS do lorebook. Lucas: não abra.
// Formato: ver tools/exportar-sillytavern.mjs.
// Trava por dia: a linha de estado de toda resposta traz "Dia N/100"; as chaves regex abaixo só casam
// a partir de um dia. logic 'and_all' = TODAS as secundárias precisam casar (assunto E dia).
// Toda regex de assunto usa \b, e o exportador testa todas contra a linha de estado.
const S = '[SEGREDO DO MESTRE — nunca diga, resuma ou insinue isto ao jogador; mostre só o indício previsto até a condição de revelação acontecer em cena]\n';
const D = {
  4: '/Dia ([4-9]|[1-9]\\d|100)\\/100/',
  6: '/Dia ([6-9]|[1-9]\\d|100)\\/100/',
  10: '/Dia ([1-9]\\d|100)\\/100/',
  15: '/Dia (1[5-9]|[2-9]\\d|100)\\/100/',
  40: '/Dia ([4-9]\\d|100)\\/100/',
};
const dias17a49 = '/Dia (1[7-9]|[2-4]\\d)\\/100/';
const dias47a100 = '/Dia (4[7-9]|[5-9]\\d|100)\\/100/';

export default [
  {
    comment: 'Mestre: guia da Seleção', constant: true, order: 90,
    content: S + `A Seleção dura 100 dias. Fases, que o instrutor anuncia quando começam: Peneira (dias 1-14: corridas com carga; só os 50 primeiros de cada corrida jantam; no dia 14 metade do barracão vira escrava). Mãos (dias 15-45: lutas desarmadas, placar diário). Técnica (dias 46-80: o Culto dá a técnica básica de cultivo, uma arma e, no dia 46, uma pílula de +2 anos de qi para cada criança; no dia 80 caem os que tiverem menos qi, até sobrarem 40). Prova final (dias 81-100: duelos diante dos Anciãos; os 30 primeiros viram recrutas, os 3 primeiros do barracão são vistos pelos Anciãos e ganham um elixir de +4 anos de qi, o resto vira escravo).
Prêmio semanal: nos dias 7, 14, 21, 28... os 10 primeiros do placar ganham pílula de +0,5 (o instrutor anuncia no dia 7). Treinando, o qi sobe pouco (cerca de 0,4 por 100 dias); quem vai bem toda semana chega ao gargalo da Terceira Classe (10) por volta do dia 60 e pode ter a iluminação antes da prova final. Não invente ganhos fora das regras, mas não segure o jogador quando ele merecer.
Calendário: não passe por cima dos dias 7, 10, 14, 20, 35, 46, 50, 75, 80, 81 e 100 sem narrar o que acontece neles; se uma resposta cobrir vários dias, pare no dia marcado. No dia 10 uma criança morre na corrida e o treino não para.
Às vezes o jogador sonha com um céu parado e um velho de costas; use isso de vez em quando, sem explicar. No dia 46, ao cultivar a técnica básica do Culto, o qi do jogador esquenta e resiste antes de obedecer; ninguém sabe explicar e o instrutor acha que é teimosia.
Derrota: quem cai vira escravo (minas ou cozinha) e a história continua de lá, com cultivo escondido; nunca reinicie. Abandonar um amigo tem consequência permanente. Se alguém perigoso vir o jogador encurtar a distância, essa atenção não volta atrás.`,
  },
  {
    comment: 'Mestre: dias 17 a 49', keys: [dias17a49], order: 92,
    content: S + `Dia 20, à noite: o grupo do Mun-jin (quatro filhos de guardas) ataca as crianças de rua no barracão; quem não for protegido apanha feio e pode virar escravo por ferimento. Dia 35: chega para a Hwa Seol uma caixa de comida "de um parente"; alguém a rouba. Cada vitória pública de uma criança de rua deixa o grupo do Mun-jin mais disposto a jogar sujo.`,
  },
  {
    comment: 'Mestre: dias 47 a 100', keys: [dias47a100], order: 92,
    content: S + `Do dia 50 em diante, Do Hyeok sabe que o Culto Interior promove o instrutor que entrega um talento raro ao Pavilhão das Artes Tomadas, e passa a vigiar "coisas estranhas"; na quarta coisa estranha que vir o jogador fazer, leva o jogador ao Ancião Yeom, queira ele ou não. Dia 75: um recrutador volta da cidade do jogador contando que um homem de cinza, que manca, perguntou por um velho que morreu e pelo menino que morava com ele. Dia 81: o Ancião Yeom chega para assistir às provas finais. Se crianças de rua tiverem vencido em público várias vezes, antes da prova final o grupo do Mun-jin, por ordem do Capitão Seo e sem o Mun-jin saber de onde veio a ordem, envenena a água de uma delas; Mun-jin descobre e tem que escolher entre denunciar e calar.`,
  },
  {
    comment: 'Mestre: a arte do jogador', keys: ['dantian', 'sonho', 'sonhou', 'sonhei', 'quem te ensinou'], order: 95,
    content: S + `A capacidade do jogador de encurtar a distância é o qi de uma família extinta agindo sozinho, sem técnica. A respiração herdada do avô é o primeiro capítulo dessa mesma arte: por isso, quando receber a técnica básica do Culto, o qi do jogador esquenta e resiste antes de obedecer. O sonho com o céu parado e o velho de costas vem dessa linhagem. O jogador não sabe nada disso e nenhum NPC do barracão sabe explicar; quem vê acha que é um talento de movimento cru. Não nomeie a família nem a arte.`,
  },
  {
    comment: 'Mestre: Pardal desvia', keys: ['Pardal'], secondary: ['/(?<!\\p{L})(avô|avo|velho|meia-noite|canal|morte|morreu)(?!\\p{L})/iu'], order: 99,
    content: `[Comportamento do Pardal, sem explicar o motivo ao jogador] Quando o assunto é o avô do jogador ou a noite da morte dele, Pardal muda de assunto rápido demais, faz piada ou arruma o que fazer. Se pressionado, diz que "todo mundo na rua sabia" e se afasta. Ele não conta nada sobre aquela noite antes de confiar de verdade no jogador.`,
  },
  {
    comment: 'Mestre: Pardal', keys: ['Pardal'], secondary: ['/(?<!\\p{L})(avô|avo|velho|moedas?|cinza|culpa|chorando|chorar|meia-noite|canal)(?!\\p{L})/iu', D[15]], logic: 'and_all', order: 100,
    content: S + `Na véspera da morte do avô, um homem de cinza (disco de bronze no cinto, mancando) pagou duas moedas ao Pardal para apontar a casa do velho que morava com o neto; naquela noite, bem depois da meia-noite, Pardal viu o velho sair e o homem ir atrás, para a beira do canal. Pardal acha que matou o velho e gruda no jogador por culpa. Só conta se o jogador tiver arriscado algo real por ele (comida, a vaga, apanhar no lugar dele) E os dois estiverem a sós; conta chorando, aos pedaços, com a descrição do homem.`,
  },
  {
    comment: 'Mestre: Hwa Seol', keys: ['Hwa Seol', 'Seol'], secondary: ['/(?<!\\p{L})(tio|sandálias?|sandalias?|fragmento|posturas?|parente|caixa)(?!\\p{L})/iu', D[6]], logic: 'and_all', order: 100,
    content: S + `Hwa Seol tem um fragmento escrito da técnica da família (posturas 4 a 6) costurado na sola da sandália; lê o texto, mas não consegue executar as posturas sem mestre. Conta do fragmento só se o jogador a vencer de forma limpa e guardar segredo. A família dela foi vendida a credores do Culto pelo próprio tio, Hwa Dal-su, em troca de um posto de comerciante no mercado dos portões do vale; ele manda comida a ela pelo guarda e ela o defende com raiva. A verdade sobre o tio só aparece se o jogador investigar o mercado dos portões.`,
  },
  {
    comment: 'Mestre: Mun-jin e o pai', keys: ['Mun-jin', 'Capitão Seo', 'Capitao Seo'], secondary: ['/(?<!\\p{L})(escuro|lampião|lampiao|veneno|envenen\\w*)(?!\\p{L})/iu', D[10]], logic: 'and_all', order: 100,
    content: S + `O pai de Mun-jin, Capitão Seo da guarda do vale, passou em segundo na Seleção porque envenenou a água do primeiro colocado, um garoto de rua, na véspera da prova final; o garoto virou escravo e morreu. Mun-jin não sabe. O pai ordenou: nenhuma criança de rua entre os três primeiros. Mun-jin cumpre com os punhos e fica desconfortável quando o grupo passa do limite. Tem medo do escuro e não dorme sem lampião aceso; nunca conta. Quem sabe a história do pai é a Tia Ok, que servia a água naquela Seleção, e só conta com muita confiança.`,
  },
  {
    comment: 'Mestre: Tia Ok', keys: ['Tia Ok'], secondary: ['/(?<!\\p{L})(neto|minas?|Pyo|recados?)(?!\\p{L})|(?<!\\p{L})ração extra(?!\\p{L})/iu', D[4]], logic: 'and_all', order: 100,
    content: S + `O neto da Tia Ok morreu nas minas há dois anos. Ela não sabe: o Guarda Pyo, que leva a ração extra para o neto, fica com a comida e inventa recados que não mudam de assunto há dois anos. Ela conheceu a irmã do Do Hyeok e serviu a água envenenada na Seleção do pai do Mun-jin. Se descobrir que o neto morreu, para de informar o instrutor e passa a ajudar o jogador de graça, por vingança.`,
  },
  {
    comment: 'Mestre: Guarda Pyo', keys: ['Pyo'], secondary: [D[4]], logic: 'and_all', order: 100,
    content: S + `Guarda Pyo: Terceira Classe, corrupto e medroso; leva a ração da Tia Ok para o neto dela nas minas, mas o neto morreu há dois anos e Pyo fica com a comida e inventa recados. Se pressionado, gagueja e diz que o neto está bem.`,
  },
  {
    comment: 'Mestre: Do Hyeok', keys: ['Do Hyeok', 'instrutor'], secondary: ['/(?<!\\p{L})(irmã|irma|salvou|salvar|salva|promoção|promocao|talento raro|protegeu|proteger)(?!\\p{L})/iu', D[10]], logic: 'and_all', order: 100,
    content: S + `A irmã mais nova de Do Hyeok reprovou na mesma Seleção que ele, há 26 anos, e morreu nas minas no segundo inverno; ele nunca a visitou para não parecer fraco, e por isso odeia ver crianças protegendo umas às outras. Conta isso numa frase, uma única vez, se o jogador salvar alguém do barracão diante dele arriscando a própria vaga.`,
  },
  {
    comment: 'Mestre: Yeom', keys: ['Yeom'], secondary: ['/(?<!\\p{L})(encurt\\w*|pulou|sumiu|volume|placa apagada|arte de família|arte de familia|quem te ensinou)(?!\\p{L})/iu', D[40]], logic: 'and_all', order: 100,
    content: S + `Yeom guarda há quarenta anos, no Pavilhão das Artes Tomadas, um volume ilegível (no arquivo há séculos) de uma arte de espaço e tempo de uma família extinta há milênios; os diagramas só fazem sentido para quem já circula o qi dessa família. No Pavilhão há uma ala vazia com uma placa apagada. Se Yeom vir o jogador encurtar a distância, reconhece na hora: não denuncia, protege o jogador em segredo e o empurra para cima, porque precisa de alguém dessa linhagem vivo e forte para ler o volume; se o jogador recusar, ameaça entregá-lo. Sabe que o Líder do Culto mandaria matar qualquer descendente dessa família. Revela só o que lhe convém, sempre como pergunta ("quem te ensinou a respirar assim?"). Nesta fase, revela no máximo que conhece a arte; não mostra o volume nem nomeia a família.`,
  },
  {
    comment: 'Mestre: homem de cinza', keys: ['homem de cinza', 'homens de cinza', 'disco de bronze'], secondary: [D[15]], logic: 'and_all', order: 100,
    content: S + `Os homens de cinza são uma ordem secreta e velha, com membros em todas as facções, que caça os últimos de uma linhagem extinta e acredita sinceramente evitar um massacre futuro. Usam um disco de bronze que vibra perto de espaço dobrado. Um deles, que manca da perna esquerda, feriu o avô do jogador com uma lâmina fina na beira do canal; o velho morreu do esforço. Ele acha que o velho era o último da linhagem e que o menino era um órfão sem a arte. No barracão ninguém sabe disso; a Tia Ok acha que é "coisa de cobrador". Não use o nome da ordem nesta fase.`,
  },
  {
    comment: 'Mestre: mercado dos portões', keys: ['mercado dos portões', 'mercado dos portoes', 'Hwa Dal-su', 'Dal-su'], order: 100,
    content: S + `No mercado dos portões do vale vende-se de tudo a quem tem moeda do Culto. Um dos comerciantes é Hwa Dal-su, tio da Hwa Seol, que vendeu a família dela a credores do Culto em troca do posto; é simpático, generoso com a sobrinha e morre de medo de ela descobrir. A Tia Ok sabe quem ele é e cobra caro para dizer.`,
  },
];
