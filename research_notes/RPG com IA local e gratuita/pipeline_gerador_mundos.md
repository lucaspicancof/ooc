# Pipeline de gerador de mundos e histórias exportável para RPG com IA (formatos, boas práticas, segredos sem spoiler, solo RPG)

Pesquisa feita em 11/12/2026. Fontes primárias priorizadas (specs no GitHub, docs do SillyTavern, NovelAI, Tomkin Press). Guias comunitários (rentry) marcados como tal.

## 1. Formatos de exportação: Character Card V2/V3, World Info standalone, outros apps. Um cânone gera todos?

### Takeaway
O formato que mais apps aceitam é o Character Card (V2, e V3 como sucessor) com lorebook embutido em `character_book`; o lorebook também pode ser exportado sozinho (`{spec: 'lorebook_v3', data: ...}` no V3). Um cânone em Markdown estruturado pode gerar cartão V3 + V2 (backfill sem decorators) + World Info do SillyTavern; para Talemate/KoboldCpp/Agnaistic o caminho é o próprio cartão V2, com suporte variável e mal documentado.

### Cited Findings
**Card V3 (spec kwaroran)**
- Topo: `spec: "chara_card_v3"`, `spec_version: "3.0"`. Campos herdados do V2 em `data`: name, description, tags, creator, character_version, mes_example, extensions, system_prompt, post_history_instructions, first_mes, alternate_greetings, personality, scenario. — [SPEC_V3](https://github.com/kwaroran/character-card-spec-v3/blob/main/SPEC_V3.md)
- Novos no V3: `assets`, `nickname` (usado em `{{char}}`), `creator_notes_multilingual` (chaves ISO 639-1), `source`, `group_only_greetings` (obrigatório, pode ser vazio), `creation_date`/`modification_date`. — [SPEC_V3](https://github.com/kwaroran/character-card-spec-v3/blob/main/SPEC_V3.md)
- Lorebook (`character_book`): name, description, scan_depth, token_budget, recursive_scanning, extensions, entries. Entrada: obrigatórios keys, content, extensions, enabled, insertion_order, use_regex; opcionais case_sensitive, constant, name, priority, id, comment, selective, secondary_keys, position (`before_char`/`after_char`). `insertion_order` menor entra primeiro; `priority` e `token_budget` decidem o corte quando o contexto enche. — [SPEC_V3](https://github.com/kwaroran/character-card-spec-v3/blob/main/SPEC_V3.md)
- Decorators V3 (linhas `@@nome valor` no início do `content`, removidas antes da inserção): `@@activate_only_after N`, `@@activate_only_every N`, `@@keep_activate_after_match`, `@@dont_activate_after_match`, `@@depth N`, `@@reverse_depth`, `@@role`, `@@scan_depth`, `@@is_greeting N`, `@@position` (after_desc, before_desc, personality, scenario), `@@ignore_on_max_context`, `@@additional_keys`, `@@exclude_keys`, `@@dont_activate`, `@@activate`, `@@disable_ui_prompt`. Fallback com `@@@` na linha seguinte. Ao converter para V2, os decorators devem ser removidos. — [SPEC_V3](https://github.com/kwaroran/character-card-spec-v3/blob/main/SPEC_V3.md)
- Macros V3: `{{random:A,B}}`, `{{pick:A,B}}` (sorteio estável), `{{roll:d20}}`, `{{// comentário oculto}}`, `{{hidden_key:A}}` (oculto, mas conta para ativação recursiva do lorebook), `{{comment: A}}`. — [SPEC_V3](https://github.com/kwaroran/character-card-spec-v3/blob/main/SPEC_V3.md)
- Lorebook standalone V3: `{ spec: 'lorebook_v3', data: Lorebook }`. Embutir: PNG com chunk tEXt `ccv3` (JSON em base64); se houver `ccv3` e `chara` (V2), usa-se `ccv3`. Alternativa CHARX: zip com `card.json` na raiz e `assets/...`. — [SPEC_V3](https://github.com/kwaroran/character-card-spec-v3/blob/main/SPEC_V3.md)
**Card V2 (spec malfoyslastname)**
- `system_prompt` do cartão substitui o prompt de sistema global do usuário por padrão; vazio = usa o do usuário. `post_history_instructions` substitui o "jailbreak/UJB" (vai depois do histórico). Ambos devem suportar `{{original}}` para incluir o prompt global. — [spec_v2](https://github.com/malfoyslastname/character-card-spec-v2/blob/main/spec_v2.md)
- `alternate_greetings`: cada string vira um "swipe" da primeira mensagem (útil para várias aberturas do mesmo mundo). — [spec_v2](https://github.com/malfoyslastname/character-card-spec-v2/blob/main/spec_v2.md)
- `character_book` deve ser usado por padrão, empilha com o world book do usuário e tem precedência sobre ele. `creator_notes` nunca vai para o prompt (é para humanos). `extensions` deve ser preservado; apps usam namespace próprio (ex.: `"agnai": {...}`). — [spec_v2](https://github.com/malfoyslastname/character-card-spec-v2/blob/main/spec_v2.md)
**SillyTavern**
- Ao exportar um personagem, só o lorebook primário vinculado é embutido no cartão; lorebooks extras ficam de fora. Fontes de lore: Chat Lore, Persona Lore, Character Lore, Global. — [ST World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/)
**Outros apps**
- Talemate (AGPL-3.0): agentes separados (narrador, diretor, world state, resumo etc.), importa cartão de personagem, backends locais llama.cpp, KoboldCpp, oobabooga, LM Studio, TabbyAPI, Ollama. A doc tem página "character card import". — [Talemate GitHub](https://github.com/vegu-ai/talemate); [Talemate card import](https://vegu-ai.github.io/talemate/user-guide/character-card-import)
- Talemate tem "world state templates" reutilizáveis entre jogos (Character Attribute, Character Detail, Writing Style, Spice, Scene Type, State Reinforcement). — [Talemate templates](https://vegu-ai.github.io/talemate/user-guide/world-editor/templates)
- KoboldCpp: discussão antiga no repo diz que World Info pode ser importado de save KoboldAI via "Show Advanced Load"; importar cartão só de world info falhou para o autor. — [KoboldCpp discussion 515](https://github.com/LostRuins/koboldcpp/discussions/515)
- NovelAI importa .json, .lorebook e PNG com lorebook embutido. — [NovelAI Lorebook](https://docs.novelai.net/en/text/lorebook)

### Inferences
- Arquitetura recomendada: um cânone-fonte (Markdown/YAML com entidades tipadas: lugar, facção, NPC, regra de poder, segredo, gancho) e "exportadores" separados: (a) cartão V3 JSON/PNG com `character_book`; (b) backfill V2 sem decorators; (c) World Info standalone; (d) o "build" atual de OOC (campos com limite de caracteres). Mesmo padrão canon → build → review já existente, só com mais alvos.
- O "personagem" do cartão para RPG deve ser o Narrador/Mestre (não um NPC), com o mundo no lorebook; NPCs principais viram entradas de lore ou cartões separados para group chat.
- Usar recursos só-V3 (decorators) é arriscado para portabilidade: exportar sempre também V2 limpo e usar no núcleo apenas keys/secondary_keys/constant/insertion_order, que todos os apps entendem.

### Gaps
- Não encontrei documentação atual sobre o formato de "memory book" do Agnaistic nem sobre o suporte exato do KoboldCpp atual a `character_book` V2/V3.
- Não confirmei se o Talemate importa o `character_book` como entradas do mundo dele.
- Não achei limite numérico oficial de tamanho de lorebook; ver seção 2.

## 2. Boas práticas para entradas de lorebook e prompt de "mestre" para modelos pequenos

### Takeaway
Entradas curtas, autocontidas e com o nome do assunto dentro do texto; poucas entradas constantes; chaves com variações de nome; recursão para ligar entradas em vez de entradas gigantes; orçamento total de lore em centenas a ~2 mil tokens para modelos de 8–12B com contexto de 8k+. O prompt do mestre deve ser direto e o motor numérico (dados, oráculo) fica fora do modelo.

### Cited Findings
**Mecânica do World Info (SillyTavern)**
- Chaves sem diferenciar maiúsculas por padrão; regex com `/.../`. Lógica de chaves secundárias: AND ANY, AND ALL, NOT ANY, NOT ALL. Entradas constantes (círculo azul) entram sempre; as normais só por chave; "vetorizadas" por similaridade (menos previsível). — [ST World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/)
- Ordem: número maior entra mais perto do fim do contexto (mais influência). Posições: antes/depois da definição do personagem, nota do autor, `@ Depth` com papel, "Outlet". — [ST World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/)
- Orçamento (Context % ou tokens): constantes entram primeiro, depois por ordem; esgotado, nada mais entra. Recursão: o conteúdo de uma entrada ativa outras; opções "Non-recursable", "Prevent further recursion", "Delay until recursion"; Max Recursion Steps 1 desliga recursão. — [ST World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/)
- Grupos de inclusão (só uma entrada do grupo entra, sorteada por peso), Probabilidade (Trigger %), e efeitos temporais: Sticky (fica N mensagens), Cooldown, Delay (só após N mensagens no chat). — [ST World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/)
- Só o campo Content chega à IA (chave, título e memo não); por isso cada entrada deve ser autocontida e citar o próprio nome. Manter conciso por causa do orçamento; interligar por recursão em vez de concentrar. — [ST World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/); mesma regra na [NovelAI](https://docs.novelai.net/en/text/lorebook) ("o título não é visível à IA")
**Guia comunitário (World Info Encyclopedia, rentry)**
- Lugares em PList curta (`Mossford(The town of Moss): town, mossy buildings, ...`); coisas menores em uma palavra associada (`Mossford(town)`); manter o mesmo formato do personagem (texto corrido com texto corrido). — [World Info Encyclopedia](https://rentry.org/world-info-encyclopedia)
- Context % padrão 25%, o autor usa 45%; ou orçamento fixo: o autor usa 1800 tokens no modo aventura e sobe com o contexto do modelo. Scan depth padrão 2, autor usa 4, aventura 15. "Não marque coisas demais como importantes; só inclua o que vai aparecer na conversa." — [World Info Encyclopedia](https://rentry.org/world-info-encyclopedia)
- Chaves: nome, apelidos e termos relacionados (`Mossford,town,moss`); chave secundária AND para desambiguar. Entradas de reação de personagem como Non-Recursable para economizar tokens. — [World Info Encyclopedia](https://rentry.org/world-info-encyclopedia)
- Outros guias: 1 token ≈ 0,75 palavra em inglês; informação mais importante primeiro; chave genérica dispara no lugar errado (ex.: "zombie"); testar se cada linha da entrada é necessária. — [Wyvern Lorebooks](https://rentry.co/Wyvlorebook); [Yumina entries](https://docs.yumina.io/creator/advanced/entries-deep)
**Prompt de mestre / modelos pequenos**
- Guia de solo TTRPG com IA: mínimo ~8k de contexto, lorebook de pelo menos 512 tokens, modelo 12B+ (7B Mistral com 4k funciona com mais atrito); testou variantes de Mistral Nemo. A IA é "Co-GM" (narração, NPCs), não o mestre completo; "modelos ainda são horríveis em matemática", então dados e números ficam com o jogador/ferramenta. Dar instrução direta no início, senão "faz coisas aleatórias". — [StatuoTTRPG](https://rentry.co/StatuoTTRPG)
- A IA tende a dizer "sim" (viés positivo) quando usada como oráculo; usar só para perguntas amplas. — [StatuoTTRPG](https://rentry.co/StatuoTTRPG)
- Presets prontos de GM (Sphiratrioth) miram respostas de 1–3 parágrafos (~150–350 tokens); templates de contexto/instruct precisam bater com o modelo; trocar prompt de sistema no meio do chat pode só valer após novo chat. — [Sphiratrioth presets](https://huggingface.co/sphiratrioth666/SillyTavern-Presets-Sphiratrioth)
- Estudo ChatRPG (GPT-4): mestre "agêntico" com dois agentes (Narrador com ferramentas de dano/cura/batalha + Arquivista que atualiza o estado) superou o mestre de prompt único em coerência da história (1,00 → 2,25, p=0,040), imersão, domínio e satisfação; n=12. Exemplos few-shot nas descrições das ferramentas foram o que mais garantiu consistência; pequenas mudanças de redação mudam o comportamento. — [arXiv 2502.19519](https://arxiv.org/html/2502.19519v1)
- Prova de conceito: modelos pequenos só deram bom conteúdo de jogo quando bem ajustados e usados em sistema agêntico; modelos pequenos sem ajuste deram saída ruim. — [arXiv 2601.23206](https://arxiv.org/html/2601.23206)

### Inferences
- Regras práticas para o exportador: (1) entrada = 1 assunto, 50–150 tokens, frase inicial com o nome; (2) no máximo 2–4 entradas constantes (tom/regras do mundo, estado atual); (3) chaves = nome + apelidos + 1–2 termos; nada de palavras comuns; (4) cada fato existe em um lugar só (evita contradição); (5) o review automático do repo pode checar tamanho, duplicatas de fato e chaves genéricas.
- Prompt do mestre para 8–12B: curto (poucas centenas de tokens), imperativo, em frases simples, com o "contrato": narrar em 2ª pessoa, nunca decidir pelo jogador, terminar em escolha/pergunta, não revelar entradas marcadas como segredo, e devolver ao jogador as rolagens. `post_history_instructions` é o lugar para lembretes curtos que precisam pesar mais (ex.: tamanho da resposta).
- A separação Narrador/Arquivista do ChatRPG casa com o estado que o Lucas já usa (`estado.md`): um passo à parte atualiza o estado entre sessões.

### Gaps
- Nenhuma fonte primária dá tamanho ideal de lorebook por tamanho de modelo; os números acima são de guias comunitários.
- Não verifiquei benchmarks de roleplay em português de modelos pequenos.

## 3. Fluxos e ferramentas de worldbuilding assistido por IA

### Takeaway
Há vários projetos abertos (Talemate, NarrativeEngine-P, LoreMind, LoreKit, LoreSystem), mas nenhum combina geração de mundo, cânone versionado e exportação multi-alvo; a lição comum é separar estado estruturado (fatos, entidades, estado) da prosa gerada.

### Cited Findings
- Talemate: foco em "narração forte e rastreamento consistente de mundo e estado", agentes separados, cada um podendo usar modelo diferente. — [Talemate](https://github.com/vegu-ai/talemate)
- NarrativeEngine-P: app web local para campanhas conduzidas por LLM, compatível com Ollama, DeepSeek e qualquer API OpenAI-compatível. — [NarrativeEngine-P wiki](https://github.com/Sagesheep/NarrativeEngine-P/wiki)
- LoreMind: ferramenta gratuita e aberta (AGPL v3) para preparar e conduzir campanhas, desktop ou Docker. — [DM Loremind (itch)](https://ietm64.itch.io/dm-loremind)
- LoreSystem: transforma texto narrativo bruto em lore estruturado e validado (mais voltado a game dev). — [bivex/loresystem](https://github.com/bivex/loresystem)
- WorldWeaver (UPenn): geração interativa de mundos com repositório. — [WorldWeaver PDF](https://cis.upenn.edu/~ccb/publications/worldweaver.pdf)
- Datasworn: tabelas de oráculo e movimentos de Ironsworn/Starforged em JSON com schema (ferramental MIT, conteúdo CC BY 4.0 ou CC BY-NC 4.0, licença por item em `_source`) — base pronta para tabelas aleatórias procedurais. — [rsek/datasworn](https://github.com/rsek/datasworn)

### Inferences
- Lição transferível: o gerador deve produzir dados (entidades tipadas com IDs, relações, segredos com condição de revelação) e só depois renderizar prosa por alvo. Isso permite validar contradições por código e gerar vários formatos do mesmo cânone.
- Híbrido procedural + LLM: sortear com tabelas (Datasworn, tabelas próprias) e pedir ao LLM só que costure/explique o sorteio. Mantém surpresa e reduz o viés de "clichê" do LLM.

### Gaps
- Não li o código de NarrativeEngine-P, LoreKit ou WorldWeaver; não sei se exportam cartões ou lorebooks.
- Não pesquisei World Anvil/Kanka (estrutura de templates) nesta rodada.

## 4. Gerar um mundo para si mesmo sem spoiler (segredos ocultos)

### Takeaway
Não achei no SillyTavern um recurso nativo para esconder entradas do próprio usuário; o NovelAI tem o botão "Hide". O padrão viável é: segredos ficam fora do contexto até a condição de revelação (gatilhos por chave, delay, `@@activate_only_after`), e o arquivo de segredos não é aberto pelo jogador (mesma lógica do `NAO-ABRA.md` + crítico cego que o Lucas já usa).

### Cited Findings
- NovelAI: "Hide" marca a entrada como oculta; não dá para ver o conteúdo sem escolher revelar, e ela some também do visualizador de contexto. Feito para compartilhar cenários escondendo detalhes do jogador. — [NovelAI Lorebook](https://docs.novelai.net/en/text/lorebook)
- SillyTavern tem efeitos que seguram revelações: Delay (só após N mensagens), Sticky, Cooldown, Probabilidade, "Delay until recursion" (só entra se outra entrada ativar). — [ST World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/)
- V3: `@@activate_only_after N`, `@@dont_activate` (só ativa com `@@activate`), `{{hidden_key:A}}` (chave oculta que serve para recursão), `{{// comentário}}` some do prompt. — [SPEC_V3](https://github.com/kwaroran/character-card-spec-v3/blob/main/SPEC_V3.md)
- Compêndio comunitário recomenda colocar segredos e revelações no lorebook com delay/cooldown. — [Lorebook compendium](https://aceeenvw.github.io/lorebook-compendium/)
- Thread no r/Chub_AI pergunta se é ruim a IA sempre saber os segredos; sem resposta conclusiva. — [r/Chub_AI](https://axebps-redlib.hf.space/r/Chub_AI/comments/1l9k0q5/lorebook_questions_please_help_me)
- Guia de solo: "se você sabe tudo, nunca será surpreendido"; em módulos prontos, leia só a sinopse do capítulo atual. — [StatuoTTRPG](https://rentry.co/StatuoTTRPG)

### Inferences
- Fluxo proposto (inferência, não achei fonte que descreva exatamente): (1) o Claude gera o cânone em duas camadas: `mundo-publico/` (o que o personagem do jogador sabe) e `selado/` (segredos, reviravoltas, verdades das facções); (2) o review é feito por um agente que lê o selado e devolve só "ok/problemas" sem citar conteúdo; (3) o exportador gera o lorebook com as entradas seladas já embutidas, com chaves que só aparecem quando o jogador chega lá, `Delay`/`@@activate_only_after`, ou "Delay until recursion" amarradas a entradas-pista; (4) o Lucas importa o arquivo sem abrir o JSON (o editor do SillyTavern mostra o texto se ele clicar na entrada, então a regra é "não abrir o lorebook", como o `NAO-ABRA.md`).
- Camada extra opcional: deixar segredos em entradas desabilitadas com nome neutro ("S-03") e um mestre-agente separado (Talemate ou passo do Claude entre sessões) que as habilita quando a condição é cumprida. Criptografar não ajuda contra o modelo (ele precisa ler em claro na hora), só contra o olho do jogador.
- Risco conhecido: se o segredo estiver em entrada constante ou no system_prompt, um modelo pequeno tende a vazá-lo cedo; manter segredos sempre condicionais.

### Gaps
- Não encontrei extensão do SillyTavern que esconda entradas do usuário (equivalente ao Hide do NovelAI). Vale procurar no catálogo de extensões.
- Não encontrei relatos de r/Solo_Roleplaying sobre "segredos gerados por IA que o próprio jogador não lê".

## 5. Práticas de solo RPG de mesa combinadas com IA

### Takeaway
Divisão que funciona: oráculo e dados com o jogador (ou ferramenta), narração e NPCs com a IA; perguntas sim/não com 6 resultados ("Não, e" … "Sim, e"), tabelas aleatórias e progresso visível. Ironsworn/Starforged tem oráculos e movimentos com licença aberta e em JSON.

### Cited Findings
- Oráculo sim/não com d6 em 6 resultados: Não, e / Não / Não, mas / Sim, mas / Sim / Sim, e. Para "e", improvisar no estilo "sim, e". Não encadear mais de ~3 perguntas seguidas. Escolher o "estilo de mestre" (cruel, tranquilo, power fantasy) antes da sessão. Começar com one-shot: um lugar, uma trama, 1–2 combates, 1–2 cenas sociais. Manter lorebook de lugares e NPCs e usar nota do autor para o resumo. — [StatuoTTRPG](https://rentry.co/StatuoTTRPG)
- Mythic GME 2ª edição é o oráculo recomendado pelo guia; é produto vendido no itch. Existe servidor MCP de Mythic GME para jogar sem mestre. — [Mythic GME 2e (itch)](https://wordmillgames.itch.io/mythic-game-master-emulator-second-edition); [mcp-mythic](https://www.val.town/x/dcm31/mcp-mythic/branch/main/version/13/code/README.md)
- Setup relatado: o jogador roda o Mythic e compartilha rolagens e respostas com a IA, que narra o resultado. — [My Solo RPG Setup](https://kingcounty.substack.com/p/my-solo-rpg-setup)
- Ironsworn: SRD sob CC BY 4.0 (uso comercial permitido com atribuição); livro completo CC BY-NC-SA 4.0. Starforged Reference Guide (movimentos e oráculos) sob CC BY 4.0. — [Tomkin Press licensing](https://tomkinpress.com/pages/licensing); [Ironsworn licensing](https://www.ironswornrpg.com/licensing)
- Há jogo no Steam baseado em Ironsworn (CC BY 4.0) adaptado para solo com LLM. — [Steam 5156570](https://store.steampowered.com/app/5156570)
- Starforged se apresenta com geradores e tabelas para responder perguntas em solo/co-op. — [Tomkin Press Starforged](https://tomkinpress.com/starforged)

### Inferences
- Para o repo: gerar junto com o mundo um "kit de mesa" em Markdown: tabelas próprias do mundo (encontros, nomes, rumores, complicações), relógios de facção (ex.: 6 segmentos para "o culto abre o portal") e trilhas de progresso por arco. O jogador rola (dado físico ou `{{roll:d6}}`) e cola o resultado; a IA só narra. Isso dá rigor (a IA não decide sozinha) e surpresa (o jogador não escolhe o resultado).
- Relógios de facção podem ser entradas seladas: o jogador vê "Relógio 3/6" no estado, sem saber o que acontece ao completar.
- Mythic é pago; para cumprir "só gratuito", usar oráculos de Ironsworn/Starforged (CC BY) ou um oráculo próprio de 6 resultados, escrito no repo.

### Gaps
- Não encontrei fonte que descreva relógios/trilhas de progresso conduzidos por LLM em Ironsworn.
- Não verifiquei preço atual do Mythic GME 2e nem alternativas gratuitas específicas (ex.: One Page Solo Engine) nesta rodada.
