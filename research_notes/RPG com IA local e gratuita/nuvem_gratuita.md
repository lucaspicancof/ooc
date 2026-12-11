# LLMs grandes de graça na nuvem para RPG longo com mestre IA (situação em dez/2026)

Pesquisa feita em 11/12/2026. **Aviso geral:** quase todas as cotas gratuitas mudaram muito em 2026, e várias fontes oficiais já não publicam números ("veja no seu console"). Muitas fontes abaixo são agregadores de terceiros. Os números vêm deles e não foram conferidos nos painéis dos provedores. Antes de montar algo, confira cada número no console do provedor.

## 1. APIs com camada gratuita: quais continuam grátis no fim de 2026 e quais os limites

### Takeaway
Em dez/2026 sobram poucas APIs grátis de verdade, sem cartão e permanentes: **Google Gemini (AI Studio)**, **Groq**, **OpenRouter `:free`**, **Cloudflare Workers AI**, **NVIDIA build.nvidia.com** (só para protótipo), **Z.ai GLM-Flash** e o trial do Cohere. Mistral, Hugging Face, GitHub Models, Cerebras (agora pede cartão), SambaNova (para contas novas), Together, Chutes e DeepSeek deixaram de ter API grátis ou nunca tiveram. Para um mestre de RPG longo, o Gemini Flash é o que mais aguenta: contexto de cerca de 1M de tokens e o modelo mais capaz desta lista.

### Cited Findings

**Comparativos agregados (ponto de partida)**
- Linha do tempo das mudanças em 2026: GitHub Models fechou para clientes novos em 16/06 e foi aposentado em 30/07. Cerebras trocou o grátis por um trial de US$5 com cartão em 16/07. Groq tirou Llama 3.3 70B e 3.1 8B do plano grátis em 16/08. SambaNova parou de dar créditos a contas novas em agosto. Até setembro, nenhum dos modelos grátis de junho do OpenRouter continuava grátis. Em novembro, Mistral e Hugging Face passaram a recusar chamadas de contas grátis. Em 01/12, as chamadas ao Gemini 2.5 Pro passaram a ser roteadas para o 3.8 Flash. — [Klymentiev, "Free LLM APIs 2026", atualizado em 11/12/2026](https://klymentiev.com/blog/free-llm-api)
- O tracker Plugsky (dados de 19–20/11/2026) marca 163 células como [VERIFY], ou seja, valor não publicado, só visível no console ou em conflito entre fontes. A Plugsky vende planos pagos. — [Plugsky](https://plugsky.com/free-llm-api)
- A lista "cheahjs/free-llm-api-resources" no GitHub devolveu 404 (tanto o repositório quanto o README raw) em 11/12/2026. Pode ter sido removida ou renomeada. — [github.com/cheahjs/free-llm-api-resources](https://github.com/cheahjs/free-llm-api-resources)
- Outras listas de 2026 que não abri: [OpenRouter blog: 13 opções](https://openrouter.ai/blog/tutorials/free-llm-apis-compared/), [awesome-free-llm-apis](https://github.com/amardeeplakshkar/awesome-free-llm-apis), [freellmpool](https://0xzr.github.io/freellmpool/free-llm-api-providers-list.html)

**Google Gemini API / AI Studio**
- A página oficial de preços lista como "Free of charge" no Standard: Gemini 4 Hydrogen, Gemini 3.8 Flash, 3.6 Flash, 3.5 Flash-Lite, 3.1 Flash-Lite, 3 Flash Preview e 2.5 Flash-Lite, entre outros. **Não têm camada grátis:** Gemini 4 Carbon, 4 Neon, 4 Argon e 3.1 Pro Preview. — [Google AI Studio, Pricing](https://aistudio.google.com/docs/pricing)
- No cartão do Free tier: "Content used to improve our products", ou seja, o Google treina com o que você manda. — [Google AI Studio, Pricing](https://aistudio.google.com/docs/pricing)
- Segundo o Klymentiev, as respostas do free tier podem ser lidas por revisores humanos, e no pago isso não acontece. — [Klymentiev](https://klymentiev.com/blog/free-llm-api)
- A página oficial de rate limits não publica mais RPM/TPM/RPD por modelo. Os valores aparecem na tela de limites do AI Studio de cada projeto. — [ai.google.dev rate limits](https://ai.google.dev/gemini-api/docs/rate-limits)
- A cota diária reinicia à meia-noite do Pacífico. Não pede cartão, basta conta Google. Gemma 4 (31B e 26B A4B) também é grátis. O trial de US$300 do Google Cloud deixou de pagar a API Gemini em contas abertas depois de 02/03/2026. — [Klymentiev](https://klymentiev.com/blog/free-llm-api)
- Contexto de 1.048.576 tokens no gemini-3.8-flash e no 3.6-flash. A cláusula de treino não vale para EEE, Suíça e Reino Unido, e portanto **vale no Brasil**. — [Plugsky](https://plugsky.com/free-llm-api)
- Um terceiro diz que o free tier fica em cerca de 5–15 RPM. Não está confirmado pelo Google. — [Activepieces](https://www.activepieces.com/blog/gemini-api-rate-limits-for-every-tier-in-2026.md)

**Groq**
- No free tier, por modelo (gpt-oss-120b, gpt-oss-20b, Qwen 3.6/3.8 27B): 30 RPM, 1.000 RPD, 8.000 TPM e 200.000 TPD. Não pede cartão. Por padrão não retém dados (logs de abuso por até 30 dias). — [Klymentiev](https://klymentiev.com/blog/free-llm-api); [Plugsky](https://plugsky.com/free-llm-api) confirma os mesmos números e contexto de 131.072.
- A documentação oficial só mostra a tabela do plano Developer e manda ver os limites do Free em `/settings/limits` no console. — [Groq docs](https://console.groq.com/docs/rate-limits)
- Uma fonte cita 20 RPM e 200 RPD, em conflito com as outras. — [busca agregada; ver OpenRouter blog](https://openrouter.ai/blog/tutorials/free-llm-apis-compared/)

**OpenRouter (modelos `:free`)**
- Oficial: 20 req/min sempre. 50 req/dia para quem comprou menos de 10 créditos na vida da conta e 1.000 req/dia para quem comprou pelo menos 10 (o limite maior já vale a partir de 9). Estourar dá 429, e saldo negativo pode dar 402 até nos modelos grátis. BYOK não conta no limite diário. — [OpenRouter docs, Limits](https://openrouter.ai/docs/api/reference/limits)
- O contador reinicia à meia-noite UTC. O endpoint da chave mostra `free_model_daily_requests`. — [OpenRouter SDK docs](https://openrouter.ai/docs/client-sdks/typescript/models/freemodeldailyrequests.md)
- Há uns 19 modelos de texto `:free` (Nemotron 3, Gemma 4, Poolside Laguna, inclusionAI Ling) e o roteador `openrouter/free`. Nenhum dos grátis de junho continua grátis. No teste de 11/09, 4 dos 19 deram 429 por fila do provedor. — [Klymentiev](https://klymentiev.com/blog/free-llm-api)
- Os termos de dados variam por modelo e por provedor. — [Plugsky](https://plugsky.com/free-llm-api)

**Cloudflare Workers AI**
- 10.000 Neurons/dia, com reinício às 00:00 UTC. 300 req/min por padrão e 20/min nos modelos maiores. Isso rende algo como 49 mil tokens de saída por dia no Llama 3.3 70B ou 147 mil no gpt-oss-120b. Modelos grátis: Llama 3.3 70B, Llama 4 Scout, gpt-oss-120b, Qwen3 30B, QwQ 32B, Gemma 3/4, Mistral Small 3.1, Nemotron 3 120B, Kimi K2.5 e GLM-4.7-Flash. Kimi K2.6+, GLM-5.x e DeepSeek V4 exigem plano pago. Não pede cartão, não treina com os dados e tem endpoint compatível com OpenAI. — [Klymentiev](https://klymentiev.com/blog/free-llm-api)
- O contexto é de 128K no gpt-oss-120b e de 24K no Llama 3.3 70B. Alguns modelos passaram para o Workers Paid (US$5/mês) em 28/07/2026. — [Plugsky](https://plugsky.com/free-llm-api)

**NVIDIA build.nvidia.com (NIM)**
- Até 40 RPM nos modelos marcados "Free Endpoint". São uns 80 modelos, entre eles DeepSeek V4 Pro e V4 Flash, Kimi K3, MiniMax M3 e Nemotron 3 Ultra. O uso é só para protótipo, pesquisa e teste, e produção exige licença NVIDIA AI Enterprise. — [Klymentiev](https://klymentiev.com/blog/free-llm-api)
- Não pede cartão. Treina com os dados (API Trial ToS §3.3). Não há teto mensal publicado. — [Plugsky](https://plugsky.com/free-llm-api)

**Z.ai / Zhipu (GLM)**
- GLM-4.7-Flash (200K de contexto), GLM-4.5-Flash (128K) e GLM-4.6V-Flash são grátis. Os limites aparecem só no console, e há relato de 1 requisição simultânea. Não pede cartão e não treina (termos §IV.7). — [Plugsky](https://plugsky.com/free-llm-api); [Klymentiev](https://klymentiev.com/blog/free-llm-api)

**Cohere**
- A chave de trial dá 1.000 chamadas por mês no total e 20 req/min no chat. Inclui Command A+ e Command A Reasoning. Não pede cartão e é proibido usar em produção ou comercialmente. — [Klymentiev](https://klymentiev.com/blog/free-llm-api)

**SambaNova**
- 20 RPM, 20 RPD e 200K TPD em gpt-oss-120b, Llama 3.3 70B, DeepSeek-V3.1 e Gemma-4-31B (contexto não verificado). — [Plugsky](https://plugsky.com/free-llm-api). Conflito: o Klymentiev diz que a SambaNova parou de dar créditos a contas novas em agosto/2026 — [Klymentiev](https://klymentiev.com/blog/free-llm-api)

**Créditos que acabam (uma vez só)**
- Alibaba Model Studio (Qwen): cerca de 1M de tokens grátis por modelo, válidos por 90 dias, só na região Singapura. — [Klymentiev](https://klymentiev.com/blog/free-llm-api). Inclui qwen3.7-max com 1M de contexto e 600 RPM. — [Plugsky](https://plugsky.com/free-llm-api)
- Moonshot (Kimi): voucher de CNY 15 por 3 meses, ligado a conta e verificação da China continental. — [Plugsky](https://plugsky.com/free-llm-api)
- Cerebras: crédito de US$5 por 30 dias, só com método de pagamento verificado. gpt-oss-120b a 5 RPM com contexto de cerca de 64K. — [Klymentiev](https://klymentiev.com/blog/free-llm-api)
- Fireworks: US$1 sem cartão, 10 RPM. — [Klymentiev](https://klymentiev.com/blog/free-llm-api)

**Sem API grátis em dez/2026**
- Mistral (API grátis acabou em nov/2026), Hugging Face (conta grátis recebe HTTP 402 desde nov/2026), Together (mínimo de US$5), DeepSeek (sem crédito inicial), GitHub Models (aposentado), Chutes. — [Klymentiev](https://klymentiev.com/blog/free-llm-api); [Plugsky](https://plugsky.com/free-llm-api). A Plugsky diz que os documentos da Mistral se contradizem e deixa o status da Mistral "não resolvido".

### Inferences
- Para mestrar RPG, a melhor opção grátis é o **Gemini 3.8 Flash ou 3.6 Flash pelo AI Studio**: tem o maior contexto (cerca de 1M), é o modelo mais capaz desta lista e tem endpoint compatível com OpenAI (o Google oferece um, e o SillyTavern também tem conector nativo para "Google AI Studio"). O custo é a privacidade: no Brasil o Google treina com os prompts e humanos podem ler.
- O Groq é rápido, mas 8.000 TPM corta campanhas longas. Um prompt com 6–8K tokens de histórico já gasta o minuto inteiro em uma requisição. Serve para cenas curtas, ou com resumo agressivo do histórico.
- O NVIDIA build dá acesso de graça a modelos de primeira linha (DeepSeek V4, Kimi K3). Os termos falam em protótipo e treinam com os dados. É bom para testar o modelo, não para uso diário pesado.
- Os modelos grátis do OpenRouter trocam o tempo todo, e o limite de 50 req/dia dá para uma sessão curta. US$10 comprados uma vez sobem para 1.000/dia. Isso foge do "sem gasto", mas vale citar.

### Gaps
- Não achei números oficiais de RPM/RPD do Gemini free nem do Groq free: os dois só mostram no console.
- Os nomes de modelo (gemini-3.8-flash, qwen3.8-27b etc.) vêm de agregadores e da página do Google. Não testei.
- Não confirmei em fonte primária a disponibilidade de cada provedor a partir do Brasil. Nenhuma fonte citou bloqueio ao Brasil. Kimi e Qwen têm restrições de região (China e Singapura).
- Não li os termos de uso de cada provedor sobre ficção violenta ou adulta (veja a seção 4).

## 2. Rodar modelos abertos grandes em GPU grátis (Colab, Kaggle e outros)

### Takeaway
Dá para rodar, mas mal. O Colab grátis **proíbe** interagir principalmente por web UI, conectar a proxies remotos e usar SSH, que é exatamente o que um KoboldCpp ou um túnel para o SillyTavern fazem. O Kaggle dá cerca de 30 h/semana de T4/P100 (16 GB), o que segura modelos de 12–24B quantizados, não os "grandes". Para RPG, as APIs da seção 1 rendem mais modelo por menos trabalho.

### Cited Findings
- FAQ do Colab: em todos os runtimes é proibido "connecting to remote proxies" e minerar cripto. No free sem saldo de compute units também é proibido "remote control such as SSH shells, remote desktops", "bypassing the notebook UI to interact primarily via a web UI" e "running distributed computing workers". Usuários do free costumam ter o runtime encerrado quando usam "a web UI on a Colab managed runtime for content generation". A sessão dura no máximo 12 h. — [Colab FAQ](https://research.google.com/colaboratory/faq.html)
- Colab grátis: a GPU não é informada (usuários relatam T4), o acesso é "muito limitado" e não há cota publicada. — [gpuperhour, set/2026](https://gpuperhour.com/blog/free-cloud-gpus-and-credits)
- Kaggle: GPUs T4 e P100, sessões de 12 h e cerca de 30 h/semana de GPU (número relatado por usuários e não publicado nos docs). — [gpuperhour](https://gpuperhour.com/blog/free-cloud-gpus-and-credits). Outra fonte fala em 30 h ou mais, conforme a demanda. — [aicreditmart](https://aicreditmart.com/ai-credits-providers/kaggle-free-gpu-tpu-30-hours-week-access-guide-2026/)
- Lightning AI free: 1 Studio ativo, que reinicia a cada 4 h, com 50 GB de disco. Não há valor de crédito mensal confirmado. — [gpuperhour](https://gpuperhour.com/blog/free-cloud-gpus-and-credits)
- Modal Starter: "$30 / month free compute", serverless, só por código. — [gpuperhour](https://gpuperhour.com/blog/free-cloud-gpus-and-credits)
- Hugging Face ZeroGPU: 5 min de GPU por dia para contas grátis, só em Spaces Gradio. — [gpuperhour](https://gpuperhour.com/blog/free-cloud-gpus-and-credits)
- Paperspace Free: M4000 de 8 GB, desliga em no máximo 6 h. SageMaker Studio Lab não aceita mais clientes novos. — [gpuperhour](https://gpuperhour.com/blog/free-cloud-gpus-and-credits)

### Inferences
- Com US$30/mês, o Modal é o único que comporta um modelo de 70B quantizado em GPU grande por algumas horas por mês. Dá trabalho (código Python, deploy) e cobra o excedente, então pede cartão na prática. Não verifiquei isso.
- O Kaggle com 2×T4 (32 GB somados) roda um modelo de cerca de 24–32B em Q4. Os termos do Kaggle sobre servir LLM por túnel não foram verificados.

### Gaps
- Não achei os termos do Kaggle nem do Lightning sobre túneis e servidores de chat.
- O Oracle Cloud Always Free não foi pesquisado. Pelo que se sabe, é só CPU ARM, sem GPU, mas não verifiquei.
- Não verifiquei se o notebook oficial do KoboldCpp para Colab ainda existe e funciona em dez/2026.

## 3. AI Horde (KoboldAI Horde): inferência coletiva grátis

### Takeaway
É grátis e sem cadastro, mas a fila depende de voluntários. Quem é anônimo fica por último na fila, os modelos costumam ser pequenos ou médios, e **workers podem, tecnicamente, ler seus prompts**. Funciona direto no SillyTavern e no KoboldAI Lite.

### Cited Findings
- Kudos é a moeda do Horde: você ganha emprestando sua GPU, e quanto mais kudos, mais rápido vem a resposta. — [SillyTavern docs, Horde](https://docs.sillytavern.app/usage/api-connections/horde/)
- Anônimos têm a menor prioridade e podem ser restringidos quando há muita carga. A conta anônima vai acumulando kudos negativos. — [síntese da busca: SillyTavern docs e FAQ do AI Horde](https://aihorde.net/faq)
- Privacidade: o FAQ do Horde diz que "technically, yes", workers modificados podem ver e salvar prompts e resultados, mas não veem seu ID nem seu IP. O SillyTavern oferece a opção "Trusted Workers Only". — [SillyTavern docs](https://docs.sillytavern.app/usage/api-connections/horde/); [AI Horde FAQ](https://aihorde.net/faq)
- A política de privacidade do Horde é de 18/03/2024. — [aihorde.net/privacy](https://aihorde.net/privacy)

### Gaps
- Não achei dados atuais sobre quais modelos e tamanhos estão online, nem sobre o tempo de fila em dez/2026. A página do FAQ só trouxe títulos.

## 4. Chats de consumo grátis e a assinatura Claude que o usuário já paga

### Takeaway
ChatGPT, Gemini, DeepSeek e Grok têm uso grátis no app e no site, sem API, com limites cada vez menos publicados e controlados por carga. Para quem já paga Claude, o RPG no claude.ai ou no Claude Code **consome a mesma cota** da janela de 5 h e do limite semanal que o trabalho no Claude Code.

### Cited Findings
- ChatGPT free: fontes recentes dizem que a OpenAI acabou com o teto de mensagens de texto em ago/2026. Uma fonte antiga falava em cerca de 16 mensagens. — [busca agregada; Engadget](https://engadget.com/2234173/chatgpt-free-features-2026); [TechRepublic](https://www.techrepublic.com/article/news-what-is-free-chatgpt-2026/)
- Gemini app free: limite por compute que renova a cada 5 h, segundo uma fonte. Outra fala em cerca de 30 prompts/dia. — [tech-insider](https://tech-insider.org/chatgpt-vs-claude-vs-gemini-free-tier-2026/)
- DeepSeek chat: sem limite declarado, com throttling opaco conforme a demanda (as fontes divergem). — [tech-insider](https://tech-insider.org/ie/chatgpt-vs-gemini-vs-deepseek-free-tier-2026/)
- Grok: a xAI teria aposentado o limite de "10 prompts a cada 2 h" em jun/2026 e trocado por uma franquia não publicada. — [positioniseverything](https://www.positioniseverything.net/are-chatgpt-and-grok-free-plans-limits-and-what-you-get-in-2026/)
- Claude Pro: janela móvel de 5 h mais um teto semanal para todos os modelos. Chat, Desktop e Claude Code tiram do mesmo bolo. — [UC Strategies, 07/12/2026](https://ucstrategies.com/news/claude-usage-limits/); [Claude Help, Pro usage](https://support.claude.com/en/articles/8324991-about-claude-s-pro-plan-usage)
- Em 06/05/2026 a Anthropic dobrou os limites de 5 h do Claude Code. — [Verdent](https://www.verdent.ai/guides/claude-code-limits-doubled-may-2026). Houve uma promoção de +50% no limite semanal de 13/05 a 31/08/2026. — [Claude Help](https://support.claude.com/en/articles/15910845-claude-code-may-july-2026-weekly-limits-promotion). Outra fonte diz que o semanal ficou 25% acima do padrão antigo de forma permanente. — [Morphllm](https://www.morphllm.com/claude-code-usage-limits)

### Inferences
- Para RPG, os apps de consumo não se ligam ao SillyTavern (não há API), mas o ChatGPT e o Gemini app permitem jogar direto no chat, com memória e projetos. A assinatura Claude dá o modelo de melhor qualidade narrativa que o usuário já tem, mas uma sessão longa (contexto grande reenviado a cada turno) consome rápido a cota de 5 h que o estúdio também usa.

### Gaps
- Não li as políticas de uso (violência e temas adultos em ficção) de Google, Groq, OpenRouter, Cloudflare e NVIDIA. Em geral, os provedores proíbem conteúdo sexual explícito e com menores e toleram violência ficcional, mas isso **não foi verificado** nesta pesquisa.
- Não achei números atuais de tokens do Claude Pro.

## 5. Estratégia: combinar provedores para chegar perto de "ilimitado"

### Takeaway
Somar as cotas grátis, com fallback, rende uma boa folga diária. Mas cada provedor tem um modelo diferente (o mestre muda de "voz") e limite de TPM, o que pesa com contexto longo. O mais prático é usar o Gemini Flash como principal e Groq, Cloudflare e OpenRouter `:free` como reserva.

### Cited Findings
- O OpenRouter tem o roteador `openrouter/free`, que escolhe sozinho um modelo grátis disponível. — [Klymentiev](https://klymentiev.com/blog/free-llm-api)
- Exemplo de soma: Groq com 1.000 RPD e 200K TPD por modelo, mais Cloudflare com cerca de 147K tokens/dia no gpt-oss-120b, mais OpenRouter com 50 RPD, mais NVIDIA com 40 RPM. — [Klymentiev](https://klymentiev.com/blog/free-llm-api); [Plugsky](https://plugsky.com/free-llm-api)

### Inferences
- O SillyTavern troca de "Connection Profile" com um clique. Um proxy local (LiteLLM, por exemplo) pode fazer fallback automático entre endpoints compatíveis com OpenAI. Não verifiquei o estado dessas ferramentas em dez/2026.
- O gargalo do RPG longo é o tamanho do contexto. Resumos e lorebooks/World Info reduzem os tokens por turno e deixam caber nos limites de TPM do Groq e do Cloudflare.

### Gaps
- Não achei threads de dez/2026 no r/SillyTavernAI e r/LocalLLaMA com o que funciona na prática (a busca não trouxe nada).
