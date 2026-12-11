# Design de um mestre de RPG por IA: coerente, rigoroso e divertido em campanhas solo longas (com modelos pequenos)

Pesquisa feita em 11/12/2026. Fontes: arXiv/ACL/AAAI, documentação oficial (SillyTavern, AI Dungeon, Hugging Face), PRs de código aberto e guias da comunidade. Onde só vi resumo ou trecho de busca, e não o texto completo, isso está marcado.

## 1. Separar regras de narração (código decide, LLM narra)

### Takeaway
As evidências apontam na mesma direção: o LLM sozinho não acompanha bem o estado do jogo. A arquitetura mais confiável põe dados, ficha, inventário e relógio em código determinístico. O LLM interpreta a intenção do jogador e narra o resultado que o código já decidiu. Com modelos pequenos, saída estruturada funciona para esquemas simples (chamada de ferramenta, JSON curto). Esquemas complexos e raciocínio dentro do JSON pioram o resultado. O melhor padrão é o modelo pensar em texto livre e converter para JSON num segundo passo, ou usar gramática só no trecho estruturado.

### Cited Findings
- Um trabalho de 2022 sobre D&D como desafio de diálogo testou se um LLM ajustado (fine-tuned) conseguia acompanhar o estado do jogo. Os autores concluíram que acompanhar o estado completo com precisão pode exigir maquinário além do LLM. — [Dungeons and Dragons as a Dialog Challenge for AI (arXiv 2210.07109)](https://arxiv.org/pdf/2210.07109)
- FIREBALL (2023) é um dataset de partidas reais de D&D com estado de jogo estruturado (vindo do bot Avrae, no Discord). Serve para treinar e avaliar modelos que leem o estado. É um dataset, não uma arquitetura. — [FIREBALL (arXiv 2305.01528)](https://arxiv.org/pdf/2305.01528)
- DungeonBench (2026): um motor de regras de combate de D&D 2014 lista as opções legais, e o LLM apenas escolhe entre elas. Cada decisão chega ao modelo como estado tático completo mais uma lista indexada de opções legais. É o padrão "o motor enumera, o modelo escolhe". — [DungeonBench (arXiv 2607.29577)](https://arxiv.org/pdf/2607.29577)
- Projetos de código aberto seguem a mesma regra: dados, regras e estado em código determinístico, e o LLM narra e decide a intenção ("o modelo propõe, o motor decide"). Não são estudos com avaliação. — [ai-dungeon-master (GitHub)](https://github.com/OleksandrBoikov/ai-dungeon-master); [Dungeons-and-Agents (GitHub)](https://github.com/Mohit-Kundu/Dungeons-and-Agents)
- CriticaLLM (UCLouvain, out/2026) não usa motor determinístico para as regras. Usa um "LLM juiz" que valida cada ação do jogador contra estado, regras, história e tema antes de passá-la ao LLM mestre. Os mapas vêm de procedimento (random walk), e o texto de cada evento fica guardado na casa do mapa. Modelos testados: Llama 3.3 70B, Gemma 2 9B, Mistral Small e GPT-4o-mini. Gemma 2 9B foi o que melhor resistiu a 11 categorias de ataques de persuasão. Llama 3.3 aceitou intenção maliciosa muito mais vezes. Falhas: o juiz recusou uma flecha num fantasma "por razões de física real" (rigidez com a lógica de fantasia) e teve viés de gênero (recusou exploração solo de personagem feminina e aceitou a mesma ação de um personagem masculino). Teste com só 9 jogadores. — [CriticaLLM (arXiv 2610.21525)](https://arxiv.org/html/2610.21525)
- PANGeA (SMU, AIIDE 2024): o LLM avalia a entrada livre do jogador contra regras do jogo definidas pelo designer. Segundo os autores, essa validação alinha as respostas à narrativa e faz o Llama-3 8B render de forma comparável ao GPT-4. A avaliação é pequena (demo "Dark Shadows" em Unity). — [PANGeA (arXiv 2404.19721)](https://arxiv.org/abs/2404.19721); [AIIDE](https://ojs.aaai.org/index.php/AIIDE/article/view/31876)
- "Let Me Speak Freely?" (Tam et al., EMNLP 2024 Industry): restringir o formato derruba o raciocínio do LLM, e quanto mais rígido o formato, maior a queda. A ordem relatada é JSON mode < instrução de formato < texto livre convertido depois em formato ≈ texto livre. *Vi só o resumo e análises secundárias, não os números exatos.* — [arXiv 2408.02442](https://arxiv.org/abs/2408.02442v2); [ACL Anthology](https://aclanthology.org/2024.emnlp-industry.91)
- Em modelos de 0,5B a 8B, a decodificação com gramática (constrained decoding) já permite uso confiável no próprio aparelho para tarefas bem definidas, como chamada de ferramenta e JSON com esquema. Com gramáticas complexas, modelos pequenos podem degenerar. *Visto só em trecho de busca.* — [IJCAI 2026](https://www.ijcai.org/proceedings/2026/0267.pdf)
- XGrammar-2 com Llama-3.1-8B no BFCL-v3 (function calling): diferença de no máximo 6% em relação à geração sem restrição. Outro motor (llguidance v1.2.0) provocou deriva de idioma no Llama 3.1 8B (saía do inglês para outras línguas), um risco relevante para quem escreve em português. *Trecho de busca.* — [XGrammar-2 (arXiv 2601.04426)](https://arxiv.org/pdf/2601.04426)
- "The Constraint Tax" (2026) mede a perda de acurácia que o formato estruturado causa em modelos pequenos: "o invólucro pode mudar a resposta". *Não vi os números.* — [arXiv 2605.26128](https://arxiv.org/pdf/2605.26128)
- JSONSchemaBench compara seis motores de decodificação com restrição em 10 mil esquemas reais (cobertura, velocidade, acurácia). — [arXiv 2501.10868](https://arxiv.org/html/2501.10868v3)

### Inferences
- Para modelo pequeno, o desenho recomendado é um ciclo em três passos. (1) O LLM classifica a intenção do jogador num JSON mínimo, com gramática: `{acao, alvo, pericia}`. (2) O código rola os dados, aplica as regras e atualiza ficha, inventário e relógio. (3) O LLM recebe o resultado já decidido ("FALHOU, perdeu 4 PV, a tocha apagou") e só narra, em texto livre. O resultado vem antes da narração, então o modelo não precisa "decidir se o jogador vence". Isso combate o viés positivo (seção 3) na raiz.
- O padrão do DungeonBench (motor enumera as opções legais, o LLM escolhe por índice) é o mais seguro para modelos de 7B a 12B, porque troca geração aberta por escolha fechada.
- Um "juiz" LLM como o do CriticaLLM é mais barato de construir que um motor completo, mas herda viés e rigidez. Se usar, combine com regras em código para o que é numérico.

### Gaps
- Não encontrei medição publicada da taxa de erro de modelos de 7B a 12B mantendo ficha e inventário só por texto, sem código, ao longo de centenas de turnos.
- Não li o texto completo de "Static vs. Agentic GM" (arXiv 2502.19519). Só o resumo, que não detalha ferramentas nem modelos.

## 2. Memória em campanhas longas (contextos de 8k a 32k)

### Takeaway
A janela anunciada mente: a maioria dos modelos perde muito desempenho bem antes do limite. Isso favorece contexto curto e montado com cuidado, em vez de despejar histórico. O padrão consolidado em produtos (AI Dungeon, SillyTavern) é montar o contexto em camadas, cada uma com orçamento: instruções fixas → fatos essenciais → fichas acionadas por palavra-chave (lorebook) → resumo da história → memórias recuperadas por similaridade → histórico recente. Para regras e números, use um arquivo de estado explícito, mantido pelo código.

### Cited Findings
- NoLiMa (Adobe, 2025): 13 LLMs que anunciam 128k ou mais vão bem abaixo de 1k tokens, mas caem muito à medida que o contexto cresce. A 32k, 11 dos 13 ficam com metade do desempenho que têm em contexto curto. "Comprimento efetivo" = maior contexto em que o modelo mantém 85% da nota base. — [NoLiMa (arXiv 2502.05167)](https://arxiv.org/html/2502.05167v3); [README](https://raw.githubusercontent.com/adobe-research/NoLiMa/main/README.md)
- RULER (NVIDIA): todos os modelos acertam quase 100% no "agulha no palheiro" simples, mas degradam muito em tarefas de rastreio multi-salto e agregação. Dos modelos que anunciam 32k ou mais, só 4 de fato funcionavam bem a 32k. — [RULER (arXiv 2404.06654)](https://arxiv.org/html/2404.06654v3); [GitHub](https://github.com/nvidia/RULER)
- AI Dungeon (documentação oficial): o "Memory System" combina Auto Summarization com um Memory Bank (pacotes condensados de trechos da história, recuperados por embeddings/vetores conforme a relevância). Story Cards são fichas de personagem, lugar ou facção acionadas por palavra-chave na entrada ou na saída. — [What is the Memory System?](https://help.aidungeon.com/faq/the-memory-system); [Story Cards](https://help.aidungeon.com/faq/story-cards)
- AI Dungeon, ordem do contexto: Instructions → Plot Essentials → Story Cards → Story Summary → Memory Bank → History. Divisão do espaço que sobra: cerca de 25% para Story Cards, 50% para History (75% sem Memory Bank) e 25% para o Memory Bank. As cards são priorizadas pela recência e frequência do gatilho. — [What goes into the context](https://help.aidungeon.com/faq/what-goes-into-the-context-sent-to-the-ai); [How do I manage my Context?](https://help.aidungeon.com/how-do-i-manage-context)
- A própria documentação do AI Dungeon admite que a IA nem sempre usa ou repete a memória com precisão, embora a saída seja influenciada por ela. — [What is Memory?](https://help.aidungeon.io/faq/all-about-memory)
- SillyTavern World Info (lorebook): cada entrada tem palavras-chave (sem diferenciar maiúsculas por padrão, aceita regex) e pode acionar outras entradas em cadeia (ativação recursiva). Só o campo Content entra no contexto, então cada entrada precisa se explicar sozinha. — [SillyTavern World Info](https://docs.sillytavern.app/usage/worldinfo)
- Armadilha comum: a entrada não dispara porque a palavra-chave está fora das últimas mensagens verificadas (padrão citado: 2). Por isso é preciso aumentar a profundidade de varredura. *Guia da comunidade.* — [guia de lorebook](https://sillycard-web.pages.dev/blog/silly-tavern-lorebook-world-info-guide)
- O SillyTavern traz uma extensão Summarize que gera e guarda resumos automáticos dos eventos do chat. — [Summarize](https://docs.sillytavern.app/extensions/summarize/)
- A extensão comunitária MessageSummarize argumenta que resumir o chat inteiro de uma vez gera imprecisões e omissões, e resume cada mensagem individualmente (resumo incremental). — [qvink/SillyTavern-MessageSummarize](https://github.com/qvink/SillyTavern-MessageSummarize)
- CriticaLLM: cada saída do mestre gera um resumo curto. O prompt leva o resumo do enredo mais as 3 últimas fases de jogo. Eventos ficam presos às casas do mapa e voltam ao contexto quando o jogador se aproxima (memória espacial). Lição dos autores: prompt curto, só com ações recentes, deixa tudo rápido, mas prejudica a adaptação de longo prazo, e os jogadores sentiram que suas escolhas pouco importavam. — [CriticaLLM](https://arxiv.org/html/2610.21525)

### Inferences
- Com 8k a 32k, use cerca de 8k a 16k de contexto mesmo quando o modelo aceita mais (NoLiMa/RULER). Orçamento sugerido, adaptado do AI Dungeon: regras e estilo fixos (~1k), estado do jogo em código (~0,5k), lorebook acionado (~25%), resumo hierárquico (~15%), histórico literal recente (~50%).
- Resumo hierárquico funciona assim: um resumo curto por cena (incremental, como o MessageSummarize), e a cada "capítulo" os resumos de cena se fundem num resumo de capítulo. O capítulo vira o ponto de "reset" do histórico literal.
- Fatos que não podem mudar (PV, ouro, quem sabe o quê, relógio) vão num arquivo de estado mantido pelo código, nunca no resumo, porque o resumo do LLM deriva.
- Memória espacial ou por entidade (evento preso ao lugar ou ao NPC) é um gatilho mais confiável que similaridade vetorial pura para RPG.

### Gaps
- Não encontrei comparação controlada e publicada entre resumo, lorebook e RAG vetorial especificamente em RPG com modelos pequenos. As recomendações acima são inferência a partir de produtos e benchmarks gerais.
- MemGPT/Letta (memória paginada pelo próprio agente) não foi verificado nesta pesquisa.

## 3. Falhas típicas do mestre LLM e como corrigir (viés positivo, bajulação, trilhos, esquecimento, repetição, prosa roxa)

### Takeaway
O viés positivo vem do alinhamento (RLHF) e é difícil de tirar só com prompt. As soluções comprovadas são (a) o código decidir o resultado antes da narração (seção 1) e (b) usar modelos ajustados para RPG "negativo", como o Wayfarer da Latitude, de código aberto e licença Apache-2.0. Repetição se trata melhor com samplers modernos (min-p + DRY, com XTC opcional) do que com repetition penalty alto. Trilhos e falta de desafio aparecem nos estudos com jogadores.

### Cited Findings
- Latitude (AI Dungeon): os jogadores reclamavam que os modelos modernos são "bonzinhos demais" e nunca os deixam falhar ou morrer. Para a Latitude, o RLHF afasta os modelos de escuridão e conflito e enfraquece a oposição nas histórias. O Wayfarer foi feito para ter tom pessimista, falha frequente e nenhuma "armadura de roteiro". — [Wayfarer-12B (Hugging Face)](https://huggingface.co/LatitudeGames/Wayfarer-12B)
- Treino do Wayfarer-12B: base Mistral-Nemo-Base-2407, SFT em duas etapas (cerca de 180 mil instâncias de instrução, depois 50/50 aventuras sintéticas de 8k e roleplay). As aventuras foram simuladas por dois LLMs (narrador e jogador) e cinco arquétipos de jogador, até 8k tokens ou até a morte do personagem. Formato ChatML. Licença Apache-2.0. — [Wayfarer-12B](https://huggingface.co/LatitudeGames/Wayfarer-12B)
- Samplers recomendados para o Wayfarer-12B: temperatura 0,8, repetition penalty 1,05, min-p 0,025. Os autores avisam que o Nemo é sensível a temperatura alta. — [Wayfarer-12B](https://huggingface.co/LatitudeGames/Wayfarer-12B)
- O Wayfarer 2 deixa o ritmo mais lento, aumenta o detalhe e traz risco maior, com falha e morte frequentes. Existe também um Wayfarer Large 70B (Llama 3.3). — [Wayfarer 2 12B (Featherless)](https://featherless.ai/models/LatitudeGames/Wayfarer-2-12B); [OpenRouter](https://openrouter.ai/latitudegames/wayfarer-large-70b-llama-3.3); Ollama: [Wayfarer-12B GGUF](https://ollama.com/Desmon2D/Wayfarer-12B)
- Tese de Sakellaridis (Utrecht, 2024): mestre de IA sobre ChatGPT, com transcrições de Critical Role, regras de D&D e a aventura *Sunless Citadel*, contra um mestre humano, um jogador por sessão, em texto. A IA venceu em imersão dos ambientes (4,13 contra 3,35 de 5). Perdeu em competência, fluidez e progressão. Os problemas foram trilhos (não acomodava escolhas imprevisíveis), falta de ameaças e desafio, ritmo ruim e informação da aventura passada tarde ou mal, o que deixou arcos incompletos. — [Wargamer](https://www.wargamer.com/dnd/ai-railroads-players); [Boing Boing](https://boingboing.net/2025/01/14/ai-might-be-your-next-dungeon-master.html); [tese (Utrecht)](https://studenttheses.uu.nl/server/api/core/bitstreams/dcb3568b-64a8-4bec-97e3-02f99f0486d0/content)
- CriticaLLM: jogadores acharam o enredo coerente e os inimigos críveis, mas a adaptabilidade foi fraca (escolhas com pouco impacto, intenção mal entendida). Os enredos se repetem: similaridade de cosseno média acima de 0,7 entre 200 enredos por modelo. O Gemma 2 9B foi o menos repetitivo. Os autores descrevem uma tensão entre coerência e adaptabilidade. — [CriticaLLM](https://arxiv.org/html/2610.21525)
- DRY (Don't Repeat Yourself, de p-e-w): penaliza tokens que estenderiam uma sequência já presente no contexto, com penalidade `multiplier * base^(n - allowed_length)`. Padrões: multiplier 0,8, base 1,75, allowed_length 2, quebradores `\n`, `:`, `"`, `*` (nomes podem ser adicionados). Com bons parâmetros, o laço verbatim fica "literalmente impossível", mas a repetição parafraseada continua. Um usuário relatou lentidão por volta de 19k de contexto. — [PR do DRY, text-generation-webui #5677](https://github.com/oobabooga/text-generation-webui/pull/5677)
- XTC (Exclude Top Choices, de p-e-w, 2024): com certa probabilidade, remove os tokens MAIS prováveis acima de um limiar, mantendo o menos provável deles. Exemplo do autor: threshold 0,1 e probability 0,5. O autor diz que o XTC quebra clichês e reduz repetição estrutural ou parafraseada. Um artigo formal (2026, relatado como aceito na NeurIPS 2026) diz que 62,3% de 150 avaliadores preferiram o XTC em criatividade, sem perda de fluência. *Vi só o resumo.* — [XTC paper (alphaxiv 2608.22758)](https://www.alphaxiv.org/abs/2608.22758); [NeurIPS 2026](https://neurips.cc/virtual/2026/poster/155382)
- Min-p: truncamento dinâmico que mantém coerência mesmo com temperatura alta. — [Turning Up the Heat: Min-p Sampling (arXiv 2407.01082)](https://arxiv.org/html/2407.01082v4)
- Comunidade: min-p de 0,05 a 0,1 como base, DRY moderado (com contexto grande, DRY forte piora, por exemplo engolindo o espaço depois do nome do usuário) e XTC opcional e controverso ("solto demais" para alguns; KoboldCpp sugere threshold 0,15 e probability 0,5). A ordem dos samplers varia por backend. *Opinião da comunidade, não testada.* — [Virt-io SillyTavern Presets](https://huggingface.co/Virt-io/SillyTavern-Presets); [discussão XTC/DRY](https://huggingface.co/schnapper79/lumikabra-123B_v0.4/discussions/3); [Sphiratrioth presets](https://huggingface.co/sphiratrioth666/SillyTavern-Presets-Sphiratrioth)
- CALYPSO (Zhu, Martin, Head, Callison-Burch, AIIDE 2023): o LLM só usou conhecimento temático de senso comum quando foi pedido explicitamente. Houve alucinações frequentes. O LLM funcionou melhor como "co-mestre" e parceiro de brainstorming do que como substituto. — [CALYPSO (arXiv 2308.07540)](https://arxiv.org/abs/2308.07540v1); [The Decoder](https://the-decoder.com/llm-interface-calypso-inspires-dungeons-dragons-gamemasters/)

### Inferences
- Contra o viés positivo: (1) o código rola o dado e passa o resultado como fato ("FALHA"); (2) um modelo ajustado para risco (Wayfarer 12B roda localmente em GGUF); (3) no prompt, peça explicitamente consequências permanentes e pense numa tabela de "custos" (ferimento, item perdido, tempo, reputação) que o código sorteia.
- Contra trilhos e escolhas sem peso: guarde as "frentes" e ameaças em estado (relógios de progresso em código). As escolhas do jogador movem esses relógios, o que dá impacto visível e mensurável.
- Contra power creep e ficha inconsistente: o LLM não escreve números. Só o código altera PV, XP e itens.
- Contra NPC que "sabe demais": uma ficha de NPC com o campo "sabe:" no lorebook, e o código registrando quais fatos foram revelados a quem.
- Contra repetição: min-p ~0,05 + DRY (0,8/1,75/2) como base. XTC só se a prosa ficar previsível. Repetition penalty baixo (≤1,05).

### Gaps
- Não encontrei estudo controlado medindo bajulação (concordar com o jogador) especificamente em mestres de RPG, nem prompts testados com números para reduzir prosa roxa.
- Não achei o post original do blog da Latitude sobre o Wayfarer, só o card do modelo, que repete o argumento.

## 4. Informação oculta (segredos e reviravoltas que o jogador não vê)

### Takeaway
LLMs vazam segredos: falam demais e caem em engenharia social. A solução que aparece na literatura é separar papéis. Um agente ou componente guarda o estado e os segredos (arquivista ou planejador), e o narrador só recebe o que pode revelar naquele momento. O código decide quando um segredo é liberado.

### Cited Findings
- "Static vs. Agentic Game Master AI for Solo Role-Playing" (Jørgensen et al., 2025): a versão 2 usa vários agentes ReAct (Narrator e Archivist) e, segundo o resumo, melhorou modularidade, imersão e curiosidade em relação à versão de prompt único. Os autores apontam o uso de múltiplos agentes como achado-chave. *Só li o resumo e trechos.* — [arXiv 2502.19519](https://arxiv.org/pdf/2502.19519)
- "Tricking LLM-Based NPCs into Spilling Secrets" (2025): injeção de prompt faz NPCs baseados em LLM revelarem segredos de fundo que deviam ficar ocultos. — [arXiv 2508.19288](https://arxiv.org/pdf/2508.19288v1)
- No jogo The Chameleon, agentes LLM revelam informação demais a agentes de identidade desconhecida. — [arXiv 2501.19398](https://arxiv.org/abs/2501.19398)
- Tese sobre Secret Hitler: LLMs vão mal em papéis que exigem esconder informação e vazam o que deveriam ocultar. — [Bauer 2025 (Göttingen)](https://gipplab.uni-goettingen.de/wp-content/papercite-data/pdf/bauer2025.pdf)
- Geração de mistério por vários agentes (ACL Findings 2026): um OutlineAgent constrói primeiro a narrativa do crime com motivos e segredos, e outros agentes (personagem, crítico, pistas) trabalham depois. É um padrão de planejador separado. — [ACL Findings 2026](https://aclanthology.org/2026.findings-acl.774.pdf)

### Inferences
- Para segredo de verdade, o segredo NÃO deve estar no prompt do narrador. Ele fica num arquivo do planejador, e o código injeta só a pista liberada (por exemplo, `pistas_reveladas += ["anel tem brasão"]`). Se estiver no contexto, um modelo pequeno acaba vazando: as pesquisas acima mostram vazamento até em modelos grandes.
- Arquitetura barata com um só modelo pequeno: duas chamadas por turno com prompts diferentes. (1) "Planejador" (vê os segredos, responde num JSON curto: qual pista liberar, que ameaça avança). (2) "Narrador" (não vê os segredos, recebe só o resultado).

### Gaps
- Não encontrei avaliação quantitativa de vazamento de segredos com e sem separação planejador/narrador em RPG.

## 5. Pesquisa acadêmica 2023–2026 sobre mestres LLM: lições práticas

### Takeaway
A literatura converge em quatro pontos. O LLM é bom em ambiente, descrição e voz de personagens. É fraco em estado, regras, ritmo, desafio e adaptação a escolhas imprevistas. Sistemas que funcionam juntam LLM com componentes de validação (juiz, regras, motor) e com vários agentes especializados. Modelos de ~9B são viáveis quando o sistema em volta faz o trabalho pesado.

### Cited Findings
- CALYPSO (AIIDE 2023): o LLM funciona como assistente e "co-mestre", útil para brainstorm e texto para leitura em voz alta. Precisa de pedido explícito para usar senso comum temático. — [arXiv 2308.07540](https://arxiv.org/abs/2308.07540v1); [AAAI](https://ojs.aaai.org/index.php/AIIDE/article/view/27534)
- FIREBALL (ACL 2023): dados de jogo real com estado estruturado mostram o valor de alimentar o modelo com o estado. — [arXiv 2305.01528](https://arxiv.org/pdf/2305.01528)
- PANGeA (AIIDE 2024): validação de entrada contra regras do designer, com o Llama-3 8B chegando perto do GPT-4. — [arXiv 2404.19721](https://arxiv.org/abs/2404.19721)
- Tese de Sakellaridis (2024): imersão alta, mas trilhos, pouco desafio e ritmo ruim. — [Wargamer](https://www.wargamer.com/dnd/ai-railroads-players)
- Static vs. Agentic GM (2025): multiagente (narrador + arquivista) é melhor que prompt único. — [arXiv 2502.19519](https://arxiv.org/pdf/2502.19519)
- "D&D Agents" (relatado como NeurIPS 2025): simulador de combate em que LLMs fazem jogadores, mestre e monstros, avaliado em seis eixos. O Claude 3.5 Haiku se destacou em manter vozes de personagem diversas. *Visto só em resumo de busca.* — [Setting the DC (Lacuna)](https://lacuna.tiptreesystems.com/work/setting-the-dc-tool-grounded-d-d-simulations-to-test-llm-agents/wrk_2d879bce4bc1c80d6efe27aa6a4c2490)
- DungeonBench (2026): o motor de regras enumera as opções legais e o LLM escolhe. — [arXiv 2607.29577](https://arxiv.org/pdf/2607.29577)
- CriticaLLM (out/2026): LLM juiz + LLM mestre. Gemma 2 9B com o melhor custo-benefício e resistência. Tensão entre coerência e adaptabilidade, viés do juiz e enredos repetitivos. — [arXiv 2610.21525](https://arxiv.org/html/2610.21525)
- Geração de RPG em pipeline de dependências (mundo → missões) para manter a coerência. — [From World-Gen to Quest-Line (arXiv 2604.25482)](https://arxiv.org/pdf/2604.25482)

### Inferences
- Lição prática para um projeto solo: gaste o esforço no "sistema em volta" (estado, regras, relógios, memória), não em prompt gigante. O modelo pequeno fica responsável só pela prosa e pela interpretação.
- Para variar os enredos (similaridade >0,7 no CriticaLLM), sorteie elementos com tabelas em código (antagonista, motivação, reviravolta) em vez de pedir ao modelo para "ser original".

### Gaps
- Não achei um artigo com o título exato "Can LLMs be good DMs". Os estudos mais próximos estão listados acima.
- Não consegui verificar os números completos da avaliação do Static vs. Agentic nem do D&D Agents.

## 6. Escrever em português do Brasil com LLMs: armadilhas

### Takeaway
Há pouca pesquisa sobre escrita criativa em PT-BR com modelos pequenos. O que existe aponta para tradução literal, perda de intenção pragmática e expressões idiomáticas, anglicismos, pronomes possessivos mal administrados, e o risco de o modelo trocar de idioma (deriva) quando há restrição de gramática. Entre modelos grandes, o GPT-4o e a família Sabiá-3 lideraram em geração em português num estudo de 2025.

### Cited Findings
- "Exploring Brazil's LLM Fauna" (JBCS 2025): a série GPT-4o teve o melhor desempenho generativo em português, seguida de perto pela família Sabiá-3 (Maritaca). Não isola modelos pequenos nem escrita criativa. — [JBCS](https://journals-sol.sbc.org.br/index.php/jbcs/article/view/5814)
- Tradução PT-BR→EN (PROPOR 2026): os sistemas tendem a padronizar a saída e neutralizar a intenção pragmática original. A adaptação cultural segue irregular. — [PROPOR 2026](https://aclanthology.org/2026.propor-2.30.pdf)
- Experimento com microconto traduzido por chatbots: problemas com pronomes possessivos, uma travessia indesejada e um título inventado por um dos chatbots. — [Texto Livre (UFMG)](https://periodicos.ufmg.br/index.php/textolivre/article/view/60103/49604)
- Anglicismo e tradução literal: o exemplo *The Murder on the Links* → *O assassinato nos links* mostra como manter o termo em inglês produz algo sem sentido para o leitor brasileiro. — [Aletria (UFMG)](https://periodicos.ufmg.br/index.php/aletria/article/view/61026/51280)
- Deriva de idioma sob decodificação com gramática (llguidance no Llama 3.1 8B). — [XGrammar-2](https://arxiv.org/pdf/2601.04426)

### Inferences
- Modelos pequenos ajustados para RPG (Wayfarer, Nemo) foram treinados sobretudo em inglês. Em PT-BR é provável ver "inglês traduzido": calques, "Ele não pôde evitar sorrir", vocativos estranhos, mistura de tu/você. Vale testar e, se preciso, (a) ter um exemplo de estilo em PT-BR no prompt, (b) usar JSON com chaves em inglês e só a narração em português, (c) fazer um passo de revisão ou "tradução" com um modelo melhor em português.
- Fixar no prompt o tratamento (você/tu), o registro e uma lista de expressões proibidas típicas de tradução.

### Gaps
- Não encontrei avaliação de escrita criativa ou roleplay em PT-BR com modelos de 7B a 14B (Qwen, Gemma, Llama, Mistral Nemo), nem comparativo de modelos locais ajustados em português para ficção.
- O trabalho "Modestos e Sustentáveis" (STIL 2024) sobre ajuste de modelos menores em português foi encontrado, mas não verifiquei as conclusões.
