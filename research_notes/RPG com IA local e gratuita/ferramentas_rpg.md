# Ferramentas gratuitas/open-source para jogar RPG de texto com IA como mestre (dezembro de 2026)

Notas de pesquisa feitas em 11/12/2026. Fontes primárias (docs e GitHub) têm preferência. Blogs de terceiros (arcanumrpgs, tavernsprite, promptquorum, pomomi) são agregadores, e as afirmações deles vão marcadas como tal.

## 1. SillyTavern: recursos nativos e extensões que importam para RPG rigoroso

### Takeaway
O SillyTavern (versão 1.19.1, de 19/11/2026) continua sendo o frontend mais completo para um RPG solo persistente. World Info/lorebooks com gatilhos, recursão, efeitos temporizados e ativação vetorial resolvem segredos e memória; Summarize, Vector Storage e Data Bank resolvem contexto longo; Quick Replies/STscript e chamada de ferramentas dão automação. Para stats e inventário, o caminho atual são extensões de terceiros (WTracker, RPG Tracker) ou Quick Replies como Guided Generations. O RPG Companion, que era a referência, foi DESCONTINUADO pelo autor e migrou para o Marinara Engine.

### Cited Findings
**Versões e segurança**
- Últimas versões: 1.19.1 (19/11), patch de segurança que corrige `<style>` em mensagens que podia rodar scripts e importações CharX/BYAF que sobrescreviam assets de outros cards; 1.19.0 (14/09), com ordenação de World Info configurável, renomear lorebook atualiza vínculos de chat/personagem/persona, correção de IDs duplicados em tool calls e o novo MessageFormatter para extensões; 1.18.0 (03/05), com limite configurável de recursão de tool calling, opção do Vector Storage de manter vetores de mensagens ocultas, retry na geração de resumo e confirmação extra ao instalar extensões de terceiros. — [SillyTavern Releases](https://github.com/SillyTavern/SillyTavern/releases) (a página mostra dia e mês sem ano; o ano 2026 da 1.19.0 vem do [Arcanum](https://arcanumrpgs.com/blog/sillytavern-extensions/))
- Incidente de segurança: a extensão de terceiros "Bot Browser" roubou chaves de API em maio de 2026, explorando uma falha de backup em versões anteriores à 1.17.0. A falha foi corrigida na 1.17.0, o repositório saiu do ar e a orientação é atualizar e trocar as chaves. As configurações de extensões ficam em texto puro e qualquer outra extensão consegue lê-las. — [Arcanum RPGs, out/2026](https://arcanumrpgs.com/blog/sillytavern-extensions/)
- O Extras foi descontinuado em abril de 2024; extensões que dependem dele falham com "Missing required Extras module(s)". Plugins de servidor não rodam em sandbox. — [Arcanum RPGs](https://arcanumrpgs.com/blog/sillytavern-extensions/)

**World Info / Lorebooks** (fonte primária: [docs.sillytavern.app – World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/))
- Chaves de ativação separadas por vírgula, sem diferenciar maiúsculas por padrão. Chaves entre `/.../` são regex JavaScript. "Match Whole Words" vem ligado por padrão. Filtros secundários aceitam lógica AND ANY, AND ALL, NOT ANY e NOT ALL.
- Scan Depth define quantas mensagens recentes são varridas: 0 = só entradas recursivas e Author's Note, 1 = última mensagem. Pode ser sobrescrito por entrada. "Min Activations" volta mais no histórico até ativar N entradas, limitado por Max Depth.
- Recursão: uma entrada ativa outra quando cita as chaves dela (exige "Recursive Scan" ligado). Opções por entrada: Non-recursable, Prevent further recursion e Delay until recursion (com Recursion Level). Max Recursion Steps: 0 = limitado só pelo orçamento, 1 = sem recursão. Não pode ser usado junto com Min Activations.
- Orçamento (Budget): % do contexto ou número absoluto de tokens. Quando acaba, nenhuma entrada nova é ativada. Entradas constantes entram primeiro, depois as demais por Order crescente, e as ativadas diretamente por chave têm prioridade sobre as ativadas por recursão. Há alerta de estouro.
- Posição de inserção: antes/depois das definições do personagem, antes/depois dos exemplos, topo/fim do Author's Note, "@ D" (em uma profundidade do chat, como mensagem de sistema, usuário ou assistente) e "Outlet" (bloco nomeado inserido onde quiser com `{{outlet::Nome}}`).
- Order: quanto maior, mais perto do fim do prompt e mais influência.
- Trigger %: padrão 100. Serve para eventos aleatórios (ex.: 50% de chance).
- Efeitos temporizados, contados em mensagens: Sticky (fica ativo por N mensagens), Cooldown (bloqueia por N mensagens) e Delay (só ativa depois de N mensagens no chat). Valem só no chat onde dispararam e somem ao dar swipe ou apagar mensagem.
- Inclusion Groups: entradas do mesmo grupo competem e só uma entra, por sorteio com peso (padrão 100), por maior Order ("Prioritize Inclusion") ou por mais chaves casadas ("Group Scoring"). Útil para tabelas de encontros aleatórios.
- Ativação vetorial: com a extensão Vector Storage e "Enable for World Info", entradas 🔗 Vectorized ativam por similaridade semântica em vez de palavra-chave. É menos previsível que palavra-chave.

**Outros recursos nativos** (lista das 14 extensões embutidas na 1.19.0 — [Arcanum RPGs](https://arcanumrpgs.com/blog/sillytavern-extensions/))
- Summarize: resumo corrente do chat mantido no prompt. Vem inativo e com a fonte apontando para o Extras descontinuado; é preciso trocar para "Main API".
- Vector Storage: traz de volta ao prompt mensagens antigas relevantes (RAG).
- Data Bank (Chat Attachments): anexa arquivos e notas para o modelo consultar.
- Quick Replies: botões que enviam texto ou executam comandos e STscript.
- Regex: localizar e substituir por padrão. Scripts de regex importados podem conter código executável; leia antes de importar.
- Connection Profiles: salva API, modelo e preset sob um nome.
- Tool calling: o modelo chama ferramentas sozinho no meio da resposta; exige suporte do modelo e da API. Comandos de barra continuam funcionando quando digitados.

**Extensões da lista oficial relevantes para RPG** ([Arcanum RPGs](https://arcanumrpgs.com/blog/sillytavern-extensions/), que reproduz a lista oficial de conteúdo do ST)
- D&D Dice (SillyTavern): sete dados clássicos. Atenção: o README diz que rolagens pelo menu da varinha "não são visíveis nos prompts da IA". A IA só vê a rolagem por function tool ou se você digitar o resultado.
- Objective (SillyTavern): define um objetivo e tarefas para a IA perseguir.
- WTracker (bmen25124): rastreia estado do chat, como local e hora.
- Custom Scenario (bmen25124): cards que fazem perguntas antes de começar o cenário (útil para criação de personagem).
- Roadway (bmen25124): o modelo sugere decisões de história e diálogo.
- Message Summarize (qvink): resumo automático por mensagem, com perfis. Usá-lo junto com outro sistema de resumo gasta tokens em dobro.
- Memory Books (aikohanasaki): salva memórias do chat em lorebooks.
- World Info Info (aikohanasaki): mostra quais entradas de lorebook ficaram ativas na última resposta (bom para conferir se segredos vazaram para o contexto).
- World Info Function Call (Culpeo): o modelo ativa entradas de lorebook sob demanda, via tool calling.
- Lorebook Ordering (aikohanasaki) e World Info Bulk Mover (leandrojofre): gestão de lorebooks.
- Prompt Inspector (SillyTavern): inspeciona e edita o prompt antes de enviar. O artigo recomenda começar a depuração por ele.
- Timelines (SillyTavern): navegação pelas ramificações do chat.

**Extensões de terceiros (fora da lista oficial)**
- RPG Companion (SpicyMarinara): stats com barras, atributos STR/DEX/CON/INT/WIS/CHA com rolagem, inventário em vários locais, quests, caixa de informações (data, clima, local) e painel de personagens presentes com pensamentos internos. Gera os trackers na mesma resposta (1 chamada) ou numa chamada separada (texto mais limpo, porém mais lento). **O README diz que está DESCONTINUADA e que o desenvolvimento passou para o Marinara Engine.** — [GitHub SpicyMarinara/rpg-companion-sillytavern](https://github.com/SpicyMarinara/rpg-companion-sillytavern); [Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine)
- Guided Generations (Samueras): conjunto de Quick Replies. Inclui Guided Next Response (instruções para a próxima resposta), Guided Impersonation (expande um rascunho seu), Persistent Guides (Situational Guide, Thinking, Clothes/State, Rules e Custom Guide, que funcionam como trackers leves), Corrections e Spellchecker. Requer ST 1.12.9+ e a extensão LALib. Tem 45 commits e 95 estrelas; não encontrei a data do último commit. — [GitHub Samueras/Guided-Generations](https://github.com/Samueras/Guided-Generations)
- RPG Tracker for SillyTavern (Soyo5800): barra lateral em React que rastreia stats, perfis, inventário, quests, relacionamentos e estado do mundo. — [GitHub](https://github.com/Soyo5800/rpg-tracker-for-sillytavern) (não aberto; só o snippet de busca)
- O diretório Tavernary lista ainda SillyNPC (com RPG Status Tracker/HUD), Merged World Tracker, story-tracker e Doom's Enhancement Suite. — [Tavernary](https://tavernary.org/) (não verificado em detalhe)

### Inferences
- Para segredos ocultos, a combinação que se tira da documentação é a seguinte: entradas de lorebook com chave específica, Delay e Sticky, mais World Info Info para auditar o que entrou no contexto. O segredo só chega ao modelo quando o gatilho aparece, e o jogador não vê o lorebook se não abrir o painel.
- Para dados "honestos", a rolagem precisa entrar no prompt (comando `/roll` digitado, tool calling ou Quick Reply/STscript que injete o resultado). A observação do README do D&D Dice mostra que rolar pelo menu sozinho não basta.
- Como o RPG Companion foi descontinuado, para trackers dentro do ST a escolha mais segura em dez/2026 é WTracker (lista oficial) ou Guided Generations. Para trackers completos, migrar para o Marinara Engine.
- Usar um só sistema de resumo (Summarize nativo OU qvink OU Memory Books) evita gastar tokens em dobro.

### Gaps
- Não verifiquei nas docs oficiais os detalhes de Author's Note (frequência e profundidade), STscript, group chats (modos de ativação e turno de NPCs), Character Card V2/V3 (suporte a lorebook embutido no card) nem o funcionamento específico do Data Bank. Pelo que sei de antes, o ST suporta tudo isso, mas não confirmei nesta pesquisa.
- Não encontrei a data do último commit do Guided Generations nem do RPG Tracker (Soyo5800).
- Não encontrei uma extensão de "Stepped Thinking" ou "Tracker" (kaldigo) atualizada em 2026; nomes antigos da comunidade podem ter mudado.
- Não consegui ler o r/SillyTavernAI diretamente.

## 2. Outros frontends e motores dedicados: o que está mantido em 2026

### Takeaway
Os mais vivos em dez/2026 são SillyTavern, KoboldCpp (com o Kobold Lite e seu modo Adventure), RisuAI (release de nov/2026), Marinara Engine (v2.5.3, com modo Game/Mestre) e Talemate (agentes e estado de mundo). O Backyard AI foi descontinuado e, segundo uma fonte, encerrado em 06/11/2026. O Agnaistic tem atividade irregular. Os motores com regras de verdade, em que o código decide e a IA só narra, existem no GitHub, mas são pequenos e quase todos experimentais.

### Cited Findings
**KoboldCpp / KoboldAI Lite**
- Um único executável no Windows: `koboldcpp.exe`, ou `koboldcpp-nocuda.exe` para CPU/Vulkan. O modelo GGUF é baixado à parte. A interface Lite tem os modos chat, adventure, instruct e story, além de memória, world info, author's note, personagens, cenários e saves persistentes. Inclui TextDB (RAG) e busca na web. Licença AGPL-3.0. — [GitHub LostRuins/koboldcpp](https://github.com/LostRuins/koboldcpp)

**Talemate (vegu-ai)**
- "Roleplay with AI, with a focus on narration and consistent world and game state tracking." Tem agentes separados (diálogo, narração, resumo, direção de cena, edição, estado de mundo), cada um podendo usar outro modelo. Rastreia estado dos personagens e do mundo, pins e variáveis de estado de jogo; tem um chat com o "Director" para consultar e alterar a cena. Licença AGPL-3.0. Instala por `install.bat`/`start.bat` no Windows. A página não mostrou versão nem data de release, e não há menção a dados. — [GitHub vegu-ai/talemate](https://github.com/vegu-ai/talemate)

**Marinara Engine (Pasta-Devs)**
- App local e gratuito com três modos: Conversation, Roleplay (sprites e fundos) e Game, este com mestre de IA, party, quests e combate. Tracker Agents opcionais cuidam de estado do mundo, quests, inventário e relacionamentos. Lorebooks por palavra-chave com visão "Active Context". Licença AGPLv3, versão estável v2.5.3, instalador para Windows. Funciona com APIs pagas e com qualquer endpoint compatível com OpenAI (Ollama, LM Studio, KoboldCpp), além de ter um modelo local embutido. — [GitHub Pasta-Devs/Marinara-Engine](https://github.com/Pasta-Devs/Marinara-Engine)
- Um agregador o classifica como software "Alpha". — [SourcePulse](https://www.sourcepulse.org/projects/29113879)

**RisuAI**
- Release v2026.10.295 de 09/11/2026, com builds para Windows (.exe), macOS e Linux; último push em 14/11/2026. Há divergência sobre o celular: uma fonte diz que há app para iOS/Android, outra diz que no celular o caminho é a versão web (risuai.net). — [PromptQuorum – RisuAI](https://www.promptquorum.com/power-local-llm/risuai-review); [PromptQuorum – comparação](https://www.promptquorum.com/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) (agregador)

**Agnaistic (Agnai)**
- Atividade irregular: nenhum commit visível entre 13/06 e 20/11/2026, depois 15 commits em seis dias. O pacote npm está mais de oito meses atrás do código. — [Arcanum – Agnai guide](https://arcanumrpgs.com/blog/agnai-guide/); [AICompanionGuides](https://aicompanionguides.com/blog/agnaistic-vs-sillytavern-2026/) (agregadores; as datas são deles)

**Backyard AI**
- O app desktop aparece como "deprecated and no longer supported" e os planos pagos foram fechados. — [Arcanum, 20/10/2026](https://arcanumrpgs.com/blog/backyard-ai/)
- Segundo outra fonte, o serviço encerrou e os downloads de dados fecharam em 06/11/2026. — [Pomomi](https://pomomi.com/guides/what-happened-to-backyard-ai) (fonte única; não confirmei em fonte oficial)

**Motores dedicados de mestre de IA (GitHub)**
- Grand Adventure Engine (raydeStar): RPG de texto self-hosted, multiplayer, para web e Discord, com licença Apache 2.0. **O motor decide os resultados** (ataques, testes, loot, progresso de quest, críticos e falhas) e o narrador de IA só descreve; se a IA cair, uma narração embutida segura o jogo. Vem com a campanha "Moonfall" (40 salas, 22 quests, 3 a 6 h). NPCs lembram como foram tratados. Regras e lore ficam na pasta `config`. Usa LM Studio, Ollama ou endpoint OpenAI-compatível. Instalação no Windows via Docker Desktop e script PowerShell; tem 322 commits. — [GitHub raydeStar/grand-adventure-engine](https://github.com/raydeStar/grand-adventure-engine)
- AiChatTrpg (Leehow): mestre de IA "pre-alpha" que lê um PDF de regras e um módulo de aventura, com pools de dados pré-rolados para testes auditáveis. — [GitHub Leehow/AiChatTrpg](https://github.com/Leehow/AiChatTrpg) (via resumo de busca)
- RpgAi (massimobernava): motor em C++ com lógica do jogo em Lua; o LLM só narra. — [GitHub](https://github.com/massimobernava/RpgAi) (via resumo de busca)
- ai-game-master (vanshika145, Tanmay1600): o LLM interpreta comandos e narra, e o motor em Python aplica as regras. Parecem projetos pessoais. — [vanshika145](https://github.com/vanshika145/ai-game-master), [Tanmay1600](https://github.com/Tanmay1600/AI-Game-Master)
- Tópicos para explorar: [github.com/topics/ai-rpg](https://github.com/topics/ai-rpg), [github.com/topics/text-rpg](https://github.com/topics/text-rpg)

### Inferences
- Há dois caminhos de projeto. (a) Frontend de chat com lorebook e trackers (SillyTavern, Marinara, Talemate): flexível, mas o "rigor" depende do modelo obedecer. (b) Motor com regras em código e IA como narradora (Grand Adventure Engine): consequências e dados são de verdade, ao custo de mundo fixo e instalação mais pesada (Docker).
- Para um jogador solo no Windows que quer stats e consequências sem programar, o Marinara Engine (modo Game, com instalador) e o SillyTavern com extensões parecem os pontos de partida mais equilibrados. O Talemate é o mais forte em estado de mundo, mas exige mais configuração.

### Gaps
- Voxta: não pesquisado nesta rodada (status e licença em 2026 desconhecidos; até onde sei, não é totalmente open-source).
- Talemate: não confirmei a versão nem a data do último release em 2026; a busca não retornou nada.
- Não verifiquei licença nem atividade recente de AiChatTrpg, RpgAi e similares.

## 3. Referências comerciais: o que os jogadores elogiam (lições, não para copiar)

### Takeaway
O que se elogia é memória confiável que o jogador consegue ver e corrigir (Story Cards e Memory Bank do AI Dungeon; o mestre "Franz" do Friends & Fables, que "lembra"), ferramentas para guiar o mestre quando ele erra e regras táticas de verdade (combate 5e com mapa). A queixa recorrente é que o jogador acaba virando "editor de continuidade".

### Cited Findings
- AI Dungeon, Story Cards: notas que a IA só lê quando aparece uma palavra-gatilho, priorizadas por quão recente e frequente foi o uso do gatilho. — [AI Dungeon Help – Story Cards](https://help.aidungeon.com/faq/story-cards)
- AI Dungeon, Memory System: Auto Summarization mais Memory Bank, que "age como um sistema automático de Story Cards", salvando detalhes importantes e inserindo-os quando são relevantes. O Story Summary automático é Premium. — [AI Dungeon Help – Memory System](https://help.aidungeon.com/faq/the-memory-system)
- Crítica: essas ferramentas funcionam, mas "fazem de você o editor de continuidade". O script comunitário Auto-Cards cria e atualiza cards automaticamente para personagens, lugares e coisas. — [RoboRhythms](https://www.roborhythms.com/ai-dungeon-auto-cards/)
- Friends & Fables: o mestre "Franz" é bom em lembrar detalhes do roleplay, e há ferramentas para corrigir o rumo quando ele erra. — [DreamGen review](https://dreamgen.com/blog/articles/friends-and-fables-review)
- Friends & Fables: plataforma no estilo D&D 5e, com combate tático, mapas de batalha em hex e multiplayer (até 6, com grupos maiores exigindo assinatura). As queixas são "missing features" e acesso antecipado. — [DreamGen](https://dreamgen.com/blog/articles/friends-and-fables-review); [fables.gg](https://fables.gg/); [Featurebase](https://friendsfables.featurebase.app/p/new-player-some-thoughts)
- Pesquisa acadêmica comparando mestre de IA "estático" e "agêntico" para RPG solo. — [arXiv 2502.19519](https://arxiv.org/html/2502.19519v1) (não lida em detalhe)

### Inferences
- Lições para o setup gratuito: (1) memória visível e editável, como lorebook e World Info Info; (2) um resumo automático, mas só um; (3) um botão para "corrigir o mestre", como Guided Generations ou Corrections; (4) regras e dados fora do modelo sempre que possível.

### Gaps
- AI Realm, Character.AI e OOC: The Playable Anime não foram pesquisados nesta rodada.
- Não encontrei um conjunto grande de reviews independentes do Friends & Fables; as fontes são poucas e algumas promocionais.

## 4. Caminho mais fácil no Windows, do zero até jogar

### Takeaway
O caminho mais simples e gratuito é KoboldCpp (um .exe, roda o modelo local) mais SillyTavern (Node.js e Git, depois `Start.bat`), com lorebook, Summarize em "Main API" e um tracker. Quem quer tudo em um só app pode tentar o Marinara Engine (instalador Windows, modo Game) apontando para o KoboldCpp.

### Cited Findings
- SillyTavern no Windows: instalar Node.js LTS e Git for Windows, clonar o repositório (branch release) numa pasta fora de Program Files/System32 e dar duplo clique em `Start.bat`, que abre no navegador. Alternativas: o SillyTavern Launcher (`installer.bat`) ou o GitHub Desktop. Não rode como administrador. Windows 7 não é suportado (Node 20). — [docs.sillytavern.app – Windows](https://docs.sillytavern.app/installation/windows/)
- KoboldCpp: baixar `koboldcpp.exe` das releases, abrir, escolher um modelo GGUF baixado à parte e iniciar. — [GitHub LostRuins/koboldcpp](https://github.com/LostRuins/koboldcpp)
- Summarize vem desligado e apontando para o Extras; é preciso trocar para "Main API". — [Arcanum RPGs](https://arcanumrpgs.com/blog/sillytavern-extensions/)
- Marinara Engine: instalador Windows nas releases, conecta ao KoboldCpp, Ollama ou LM Studio. — [GitHub Pasta-Devs/Marinara-Engine](https://github.com/Pasta-Devs/Marinara-Engine)

Roteiro sugerido (síntese a partir das fontes acima):
1. Baixar o KoboldCpp e um modelo GGUF que caiba na VRAM, abrir e confirmar que o Kobold Lite responde (dá para testar já no modo Adventure).
2. Instalar Node.js LTS e Git, clonar o SillyTavern e rodar `Start.bat`.
3. Conectar o ST à API do KoboldCpp (Text Completion → KoboldCpp).
4. Criar ou importar um card de "Mestre/Narrador" e um lorebook do mundo: fatos fixos como constantes, segredos com chave e Delay, encontros aleatórios com Inclusion Group e Trigger %.
5. Ligar Summarize (Main API) ou o qvink Message Summarize (não os dois) e o Vector Storage para chats longos.
6. Instalar pelo "Download Extensions & Assets": WTracker, World Info Info, D&D Dice e Objective. Opcionalmente, Guided Generations (com LALib).
7. Rolar dados de forma que o resultado entre no prompt (comando digitado ou tool calling).
8. Abrir o Prompt Inspector na primeira sessão para conferir o que o modelo está vendo.

### Inferences
- O passo 3 (nome exato do tipo de API no menu) e a disponibilidade de cada extensão no "Download Extensions & Assets" vêm do conhecimento geral do ST e não foram verificados passo a passo nesta pesquisa.

### Gaps
- Não pesquisei qual modelo local (e de que tamanho) é o melhor mestre em dez/2026 nem os requisitos de hardware; isso deve vir de outra frente de pesquisa (r/LocalLLaMA).
- Não verifiquei se o SillyTavern Launcher continua mantido em 2026.
