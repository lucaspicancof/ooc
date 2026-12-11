# LLMs locais e gratuitos para RPG de texto em RTX 4050 Laptop (6 GB VRAM) + i7-13620H + 16 GB RAM (dez/2026)

Notas de pesquisa feitas em 11/12/2026. Aviso geral: o ecossistema muda toda semana e grande parte das fontes de 2026 encontradas são guias de blog/SEO (alguns dizem ser escritos por IA) e não benchmarks controlados. Nenhuma fonte testou exatamente este notebook. Números de velocidade são de máquinas parecidas e devem ser tratados como ordem de grandeza.

## 1. Quais modelos abertos (fim de 2026) servem para escrita criativa / roleplay / mestre de jogo neste hardware? E em PT-BR?

### Takeaway
Há dois caminhos. (a) **Modelo denso pequeno inteiro na GPU** (8–12B em Q4/IQ4): rápido, contexto curto a médio. Inclui os finetunes de RP clássicos (Wayfarer-2-12B da Latitude, feito para aventura em 2ª pessoa; Rocinante/Mag-Mell 12B; Stheno 8B) e gerais como Qwen3.5-9B. (b) **MoE grande com especialistas na RAM** (Gemma 4 26B-A4B, Qwen3.5/3.6 35B-A3B, gpt-oss-20b): mais "cérebro" com ~15–20 tok/s em GPUs de 6–8 GB. Os 16 GB de RAM são o gargalo desse segundo caminho. Para PT-BR, as famílias Qwen e Gemma são as mais citadas. Os finetunes de RP são treinados quase só em inglês, e não achei nenhum benchmark de RP em português.

### Cited Findings
**Finetunes de RP / aventura**
- Wayfarer-12B (Latitude Games, criadores do AI Dungeon) é um modelo de aventura feito para "tornar os jogos mais difíceis e perigosos". Foi treinado com partidas simuladas de AI Dungeon sobre o Mistral Nemo Base, em duas etapas de SFT (180K exemplos de instrução, depois 50/50 aventuras de texto sintéticas com 8K de contexto e roleplay). Usa formato ChatML e foi treinado com narração em **2ª pessoa no presente** ("você..."); outros estilos funcionam pior. GGUF oficial em LatitudeGames/Wayfarer-12B-GGUF — [HF Wayfarer-12B](https://huggingface.co/LatitudeGames/Wayfarer-12B)
- **Wayfarer-2-12B** é o sucessor: base Mistral-Nemo-Base-2407, licença **apache-2.0**, ChatML. Muda o ritmo (mais lento), dá respostas mais longas e detalhadas e torna a morte possível para todos os personagens, não só o jogador. Amostrador sugerido: temperature 0.8, repetition_penalty 1.05, min_p 0.025, com o aviso de que "a arquitetura Nemo é sensível a temperaturas altas". Co-treinado com Gryphe. Data de lançamento e contexto não aparecem no card — [HF Wayfarer-2-12B](https://huggingface.co/LatitudeGames/Wayfarer-2-12B)
- TheDrummer: **Rocinante-X-12B-v1** (capturas de jan/2026) é o sucessor do Rocinante 12B v1.1, focado em RP, com formatos Mistral v3 Tekken ou Metharme — [HF Rocinante-X](https://huggingface.co/TheDrummer/Rocinante-X-12B-v1). **Rocinante-XL-16B-v1** tem quants imatrix de ~6,5 GB (Q2_K) a ~7,7 GB (IQ3_M) — [bartowski Rocinante-XL GGUF](https://huggingface.co/bartowski/TheDrummer_Rocinante-XL-16B-v1-GGUF). A linha Cydonia 24B chegou à v4.3 — [HF Cydonia v4.3 GGUF](https://huggingface.co/TheDrummer/Cydonia-24B-v4.3-GGUF)
- Lista da Midona (atualizada em 09/10/2026), por VRAM: 8 GB → Stheno 3.2 8B (8K ctx). 12 GB → Mag-Mell 12B, Rocinante 12B, MN Violet Lotus 12B, Mistral-Nemo Instruct 12B. 24 GB → Cydonia 24B (o "daily driver" testado pelo site), Magidonia 24B, Pantheon 24B, Big Tiger Gemma V3 27B, Mistral Small 24B. Não há faixa de 6 GB — [Midona model picker](https://midona.app/library/help/model-picker)
- Guias de 2026 para 8 GB apontam o **Qwen3.5-9B** como a principal escolha ("se for baixar um só"). O L3-8B-Stheno-v3.2 segue como clássico (o readme do KoboldCpp ainda o recomenda) e o Anubis-Mini-8B aparece como opção nova. Os guias discordam entre si, e alguns são de sites que vendem ferramentas — [LMSA 8GB guide](https://lmsa.app/blog/best-lm-studio-roleplay-models-for-8gb-vram-2026-guide/); [isekaizero SillyTavern guide](https://www.isekaizero.ai/blog/sillytavern-setup-guide); [multiic.space 6–16GB](https://multiic.space/blog/best-local-llms-roleplay/) (não consegui abrir: erro de DNS)
- Finetune da comunidade **Gryphe/Qwen3.6-35B-A3B-StyleTune**: o autor diz que cortou 46,9% dos clichês por 100 palavras em 200 prompts de RP contra o instruct base, mudando um único tensor. É alegação do próprio autor — [HF Gryphe StyleTune](https://huggingface.co/Gryphe/Qwen3.6-35B-A3B-StyleTune)
- Um blogueiro deu nota 3 em escrita criativa ao Qwen3.6 35B-A3B ("um pouco arrastado") e o considera ótimo para código — [Cody Sandahl](https://www.codysandahl.com/tag/qwen/)

**Modelos gerais grandes (MoE) que cabem com offload**
- **Gemma 4 26B-A4B** (26B no total, ~4B ativos por token): o GGUF Unsloth QAT UD-Q4_K_XL tem ~13–14 GB — [repo ricardodeazambuja](https://github.com/ricardodeazambuja/gemma4-26B-only-8B-VRAM); [post no X](https://x.com/analogalok/status/2063582549566468359). A família Gemma 4 tem E2B, E4B, 12B, 26B-A4B e 31B — [knightli](https://knightli.com/en/2026/05/01/gemma-4-local-vram-quantization-table/)
- **Qwen3.6 35B-A3B** (~3B ativos) em Q4_K_M rodou numa GTX 1060 6 GB — [jpmrblood](https://jpmrblood.codeberg.page/2026/06/02-llama-cpp-35b-model-6gb-vram-guide/)
- **gpt-oss-20b** (OpenAI, MoE com pesos nativos em 4 bits MXFP4) — [Kaitchup](https://kaitchup.substack.com/p/openai-gpt-oss-native-4-bit-moe-models); [NVIDIA blog](https://blogs.nvidia.com/blog/rtx-ai-garage-openai-oss)

**Português do Brasil**
- A PromptQuorum diz que o Qwen3 8B roda em 8 GB de VRAM com PT-BR preciso e, numa edição de jul/2026, aponta o Qwen3.6 27B como o de melhor suporte nativo a PT-BR (mas pede ~17 GB). Sugere Gemma 4 E2B para máquinas pequenas. Um dos guias admite que a lista é editorial, sem benchmark próprio de fluência — [PromptQuorum PT](https://www.promptquorum.com/pt/local-llms/best-local-llms-portuguese-language-2026)
- Modelos brasileiros citados: Sabiá, Tucano, Boto-9B, Cabra. Não achei dados de desempenho em RP — [USP KEML](https://sites.usp.br/keml/?p=2473); [inteligenciasetorial](https://inteligenciasetorial.com.br/linguagem-llm-em-portugues-melhores-opcoes-atuais/)
- Qwen não é a primeira escolha quando se quer menos recusas em RP adulto, a não ser nas versões "abliterated" da comunidade — [airmore PT](https://airmore.ai/pt/ai-review/best-local-open-source-llms)

**Licenças**
- Wayfarer-2-12B: apache-2.0 ([HF](https://huggingface.co/LatitudeGames/Wayfarer-2-12B)). gpt-oss-20b é apache-2.0 segundo o lançamento da OpenAI, mas não verifiquei nesta pesquisa. Gemma usa os termos de uso do Google, Qwen geralmente apache-2.0, e os finetunes herdam a licença da base. Confira no card de cada modelo.

### Inferences
- Para **mestre de jogo** (narrar, manter estado, punir más decisões), o candidato mais alinhado ao propósito é o **Wayfarer-2-12B**. Em IQ4_XS/Q4_K_S (~6,5–7 GB) ele não cabe inteiro em 6 GB e precisa de algumas camadas na CPU, ou então usar IQ3_M/Q3_K (~5,5–6 GB). Por ser denso, cada camada na CPU custa velocidade.
- Para **PT-BR com mais inteligência**, a aposta é Gemma 4 26B-A4B ou Qwen3.5/3.6 35B-A3B com especialistas na RAM. Os finetunes de RP em Nemo/Llama tendem a escrever em português pior (traduzido, com anglicismos). Isso é inferência: não há benchmark.
- Os números de versão (Qwen3.5/3.6/3.8, Gemma 4) vêm dos resultados de 2026. Os cards oficiais da Qwen e do Google não foram abertos nesta pesquisa.

### Gaps
- Não consegui ler o megathread semanal de dezembro/2026 do r/SillyTavernAI. O consenso mais recente da comunidade não está verificado.
- Não há benchmark de RP/narrativa em PT-BR para modelos locais.
- Não verifiquei se existem Wayfarer maiores ou outros modelos novos da Latitude, nem lançamentos de 2026 do Sao10K.

## 2. Até onde vão os MoE com offload para CPU (--n-cpu-moe / -ot) e qual a velocidade real?

### Takeaway
É a principal técnica para rodar modelos de 20–35B em 6 GB. Atenção, KV cache e camadas densas ficam na GPU, e os especialistas ficam na RAM. Resultados relatados em GPUs de 6–8 GB: **~17 tok/s** (Qwen3.6-35B-A3B Q4_K_M, GTX 1060 6 GB) e **~20–23 tok/s** (Gemma 4 26B-A4B Q4_K_XL, RTX 2070/4060 8 GB). Com 16 GB de RAM, um GGUF de 13–20 GB fica no limite ou não cabe. Esse é o verdadeiro teto desta máquina.

### Cited Findings
- `--cpu-moe` coloca todos os especialistas na CPU. `--n-cpu-moe N` coloca na CPU só os especialistas das N primeiras camadas e equivale a uma regra `--override-tensor` (`-ot`) por camada. O `-ot` aceita regex `padrão=buffer` e vale a primeira regra que casar. Fórmula para escolher N: (tamanho Q4 − (VRAM − 1 GB)) / GB de especialistas por camada. O Qwen3-30B-A3B tem ~0,36 GB de especialistas por camada. Exemplo do site: gpt-oss-20b numa GPU de 8 GB com `--n-cpu-moe 16` fica com ~7,0 GB na GPU e ~7,6 GB na RAM (estimativa, não medição) — [LLMHardware.io (nov/2026)](https://llmhardware.io/guides/moe-hybrid-gpu-cpu-offloading-guide)
- No mesmo site: DDR5-5600 em dual channel tem pico de 89,6 GB/s, ~1/10 de uma RTX 3090. No offload de MoE, a maior parte do tempo por token é leitura da RAM, então RAM mais rápida sobe o teto mais que uma GPU melhor. O site recomenda quantizar o KV cache antes de mandar mais especialistas para a CPU. O Ollama não tem offload só de especialistas — [LLMHardware.io](https://llmhardware.io/guides/moe-hybrid-gpu-cpu-offloading-guide)
- **Caso 6 GB (GTX 1060, i3-8100, 24 GB RAM)**, Qwen3.6-35B-A3B Q4_K_M (bartowski): offload padrão só com `-ngl` dá ~3 tok/s. Com `--n-cpu-moe 36` sobe para ~10, com `--no-mmap` para ~13,5 e com `-ngl 99` ajustado à VRAM livre para ~17 tok/s. Usou `--mlock` e ctx 128K. Com o fork "TurboQuant" (KV K=turbo4, V=turbo3) chegou a 256K de contexto sem perder velocidade. Speculative decoding **não funcionou** com MoE+SSM. Ressalvas: o site diz que o conteúdo é majoritariamente gerado por IA e se baseia num vídeo do YouTube (Codacus, 04/05/2026). A velocidade de prompt não foi informada — [jpmrblood (02/06/2026)](https://jpmrblood.codeberg.page/2026/06/02-llama-cpp-35b-model-6gb-vram-guide/)
- **Caso notebook 8 GB (RTX 2070 Max-Q, i7-8750H, 31 GB RAM)**, Gemma 4 26B-A4B QAT UD-Q4_K_XL (~14 GB) com `--cpu-moe`: **23,5 tok/s em CUDA**, contra 4,9 em Vulkan e 1,9 só na CPU. Segundo a página, 16 GB de RAM bastam. Problemas relatados: driver antigo dá "device kernel image is invalid" (solução: Vulkan). Com modelos de raciocínio, o `max_tokens` precisa ser alto senão o content sai vazio. Para comparar, o **denso** Qwen3.8-27B rodou a só ~2,5 tok/s na mesma máquina — [ricardodeazambuja/gemma4-26B-only-8B-VRAM](https://github.com/ricardodeazambuja/gemma4-26B-only-8B-VRAM)
- Gemma 4 26B no RTX 4060 Laptop 8 GB com `-cmoe`: ~20 tok/s e 250K de contexto (post no X, relato informal) — [X/analogalok](https://x.com/analogalok/status/2063582549566468359)
- Guia de 05/08/2026 para Gemma 4 26B-A4B em 8 GB: IQ3_XS (~8–9 GB) inteiro na GPU com ctx 4096 dá ~25–30 tok/s. Q4_K_M com 18 de 30 camadas na GPU dá ~15–22 tok/s. IQ4_XS com 25/30 camadas dá ~20–25 tok/s. Gemma 4 E4B Q4_K_M numa RTX 4060 dá 60–70 tok/s. O guia recomenda **32 GB de RAM** como mínimo confortável para offload: 16 GB "funciona tecnicamente", mas sobra pouco para o sistema. Os números são aproximados e há outra fonte que diz que o 26B "não cabe" em 8 GB — [botmonster](https://botmonster.com/ai/gemma-4-26b-moe-8gb-vram-budget-hardware-setup-guide/); [resumo do conflito no WebSearch: vdf.ai](https://vdf.ai/blog/gemma-4-on-premises-deployment/)
- Qwen3-30B-A3B: ~19,4 tok/s numa RTX 3060 Ti + 32 GB de RAM (67% CPU / 33% GPU). Um relato coreano com 8 GB e especialistas todos na CPU dá 134 tok/s de prompt e 25 tok/s de geração — [dev.to](https://dev.to/ionel_brulea_e08988936646/moe-models-how-a-30b-llm-runs-on-a-pc-with-8-gb-of-vram-2b4); [GeekNews](https://news.hada.io/topic?id=22490)
- gpt-oss-20b na RTX 4050 Laptop 6 GB: uma calculadora **estima** ~4 tok/s em Q4_K_M, sem offload de MoE. Não é medição e parece pessimista — [willitrunai](https://willitrunai.com/can-run/gpt-oss-20b-on-rtx-4050-laptop-6gb)

### Inferences
- Para este notebook, a expectativa realista para MoE de ~3–4B ativos com especialistas na RAM é **~10–20 tok/s de geração**. É jogável, porque a leitura humana fica em ~5–8 tok/s. O processamento do prompt longo de uma sessão de RPG (vários milhares de tokens) é lento quando não está em cache. Reaproveitar o prefixo (KoboldCpp/llama-server fazem isso) é essencial.
- **RAM é o limite duro:** Windows + navegador ocupam ~4–6 GB dos 16 GB. GGUFs de ~13–14 GB (Gemma 4 26B Q4 QAT, gpt-oss-20b MXFP4 ~12–13 GB) cabem só porque parte vai para os 6 GB da GPU. Qwen 35B-A3B Q4_K_M (~20 GB) não cabe confortavelmente: exigiria Q3/IQ3 (~14–16 GB) ou paginação via mmap, o que derruba a velocidade.
- Com `--no-mmap` o modelo inteiro precisa caber na RAM. Com 16 GB, talvez seja melhor manter o mmap e fechar outros programas. Teste as duas opções.
- O i7-13620H suporta DDR5-5200 dual channel (~83 GB/s teóricos). Se o notebook tiver só um pente (single channel), a velocidade do offload cai pela metade. Vale conferir no Gerenciador de Tarefas → Memória → "Slots usados". (Isto é conhecimento geral, sem fonte citada aqui.)

### Gaps
- Nenhuma medição para RTX 4050 6 GB + 16 GB de RAM com `--n-cpu-moe`.
- Nenhuma medição confiável do gpt-oss-20b com offload em 6 GB.

## 3. Quantização, KV cache, flash attention e contexto

### Takeaway
GGUF é o formato prático (EXL2/EXL3 exigem o modelo inteiro na VRAM, o que em 6 GB só serve para modelos de ≤8B). Q4_K_M / IQ4_XS é o ponto doce. IQ3 serve para encaixar, com perda visível. Quantizar o KV cache para q8_0 (exige flash attention) quase dobra o contexto com pouca perda. Q4 no KV é mais arriscado. Em 6 GB, um 12B denso cabe com ~8–16K de contexto. Um MoE com especialistas na RAM libera VRAM para 32K+.

### Cited Findings
- Gemma 4 26B-A4B: IQ3_XS ~8–9 GB, IQ4_XS ~10–11 GB, UD-Q4_K_XL ~16–18 GB segundo esse guia. A versão QAT da Unsloth em UD-Q4_K_XL tem 13,2 GB. Em 8K de contexto o KV cache fica abaixo de 1 GB. O guia avisa que o contexto padrão de 256K estoura a memória, então é preciso fixar `--ctx-size` — [botmonster](https://botmonster.com/ai/gemma-4-26b-moe-8gb-vram-budget-hardware-setup-guide/); [X/analogalok](https://x.com/analogalok/status/2063582549566468359)
- KV cache do Qwen3-30B-A3B em 16.384 tokens: ~1,6 GB (estimativa) — [LLMHardware.io](https://llmhardware.io/guides/moe-hybrid-gpu-cpu-offloading-guide)
- KV "TurboQuant" (K 4 bits / V 3 bits) via fork TheTom do llama.cpp permitiu 256K numa GPU de 6 GB — [jpmrblood](https://jpmrblood.codeberg.page/2026/06/02-llama-cpp-35b-model-6gb-vram-guide/). **Contradição:** o botmonster (ago/2026) diz que a compressão TurboQuant existe só no MLX/Apple e "ainda não" no llama.cpp CUDA — [botmonster](https://botmonster.com/ai/gemma-4-26b-moe-8gb-vram-budget-hardware-setup-guide/). Provável explicação: existe em fork, não no llama.cpp oficial.
- KoboldCpp: flash attention vem **ligado por padrão** desde a 1.107.2 (desliga com `--noflashattention`). KV quantizado exige flash attention. A partir da 1.112, `--quantkv` recebe o tipo (`f16/bf16/q8_0/q5_1/q4_0`) em vez de número. A 1.112.1 corrigiu `-ncmoe`/`--moecpu` (offload de especialistas) para Gemma 4. A versão mais recente citada é a 1.120 — [KoboldCpp releases](https://github.com/LostRuins/koboldcpp/releases); [newreleases v1.112](https://newreleases.io/project/github/LostRuins/koboldcpp/release/v1.112); [aiweekly v1.120](https://aiweekly.co/alerts/koboldcpp-v1120-adds-directio-load-mode-qwen38-flash-next)
- O Rocinante-XL-16B tem quants imatrix de 6,5 GB (Q2_K) a 7,7 GB (IQ3_M) — [bartowski](https://huggingface.co/bartowski/TheDrummer_Rocinante-XL-16B-v1-GGUF)
- Q2_K do modelo 12B coder foi relatado como "quebrado" — [ricardodeazambuja](https://github.com/ricardodeazambuja/gemma4-26B-only-8B-VRAM)

### Inferences
- Regra prática para 6 GB: 8–9B denso em Q5_K_M/Q4_K_M inteiro na GPU com 16–32K de contexto (KV q8_0). 12B denso em IQ4_XS/Q4_K_S com 1–4 camadas na CPU, ou IQ3_M inteiro na GPU com ~8–12K de contexto. 24B denso (Cydonia) em 6 GB fica a ~2–4 tok/s, o que é lento demais (compare os 2,5 tok/s do 27B denso em 8 GB citado acima).
- Prefira quants **imatrix** (bartowski, mradermacher i1, Unsloth "UD") abaixo de Q4.
- EXL2/EXL3 (TabbyAPI) não fazem offload eficiente para CPU, então ficam pouco úteis aqui. Isso é conhecimento geral, não verificado nesta pesquisa.

### Gaps
- Não achei medição de perda de qualidade do KV q4_0 vs q8_0 em escrita criativa.
- Não verifiquei se o TurboQuant já entrou no llama.cpp oficial em dez/2026.

## 4. Runtimes no Windows: prós e contras

### Takeaway
**KoboldCpp** (um .exe só, interface de aventura/história embutida, flash attention padrão, `--quantkv`, `--moecpu`, API compatível com SillyTavern) é a melhor escolha para RPG de texto neste caso. **llama.cpp (llama-server)** dá o controle mais fino (`-ot`, `--n-cpu-moe`) e recebe as novidades primeiro. **LM Studio** é o mais fácil e tem opção de offload de especialistas na interface, mas não confirmei isso nesta pesquisa. **Ollama** não permite escolher quais tensores vão para a CPU, o que é ruim para MoE em 6 GB.

### Cited Findings
- No Ollama não há configuração para mandar só os especialistas para a CPU. `ollama ps` mostra a divisão CPU/GPU, mas não dá para escolher os tensores — [LLMHardware.io](https://llmhardware.io/guides/moe-hybrid-gpu-cpu-offloading-guide)
- Em Ollama, a divisão por camadas (`num_gpu` 18 para o gemma4:26b, download de 18 GB) é a alternativa, e é mais lenta que o offload de especialistas — [botmonster](https://botmonster.com/ai/gemma-4-26b-moe-8gb-vram-budget-hardware-setup-guide/)
- CUDA é ~5× mais rápido que Vulkan no mesmo notebook (23,5 vs 4,9 tok/s) — [ricardodeazambuja](https://github.com/ricardodeazambuja/gemma4-26B-only-8B-VRAM)
- Recursos do KoboldCpp em 2026 (FA padrão, quantkv, moecpu, DirectIO na 1.120) — [KoboldCpp releases](https://github.com/LostRuins/koboldcpp/releases); [aiweekly](https://aiweekly.co/alerts/koboldcpp-v1120-adds-directio-load-mode-qwen38-flash-next)
- O SillyTavern é o front-end padrão da comunidade de RP, ligado a um backend local — [isekaizero](https://www.isekaizero.ai/blog/sillytavern-setup-guide); [bestllmfor](https://bestllmfor.com/guides/sillytavern-local-llm-setup/)

### Inferences
- Todos são gratuitos e de código aberto (LM Studio é gratuito mas fechado). Use o build **CUDA 12** no Windows com driver NVIDIA atualizado.
- Para "mestre de jogo", o modo Adventure do KoboldCpp Lite ou o SillyTavern com lorebook/World Info ajudam a manter o estado do mundo além do contexto.

### Gaps
- Não confirmei o suporte atual do LM Studio a "force MoE experts to CPU" nem o estado do TabbyAPI no Windows.

## 5. Upgrade de RAM (32/64 GB) vale a pena?

### Takeaway
Sim, é a alavanca barata mais forte (embora não seja gratuita). Os guias recomendam 32 GB como mínimo confortável para offload de MoE. Com 32 GB cabem Qwen 35B-A3B em Q4_K_M (~20 GB) e gpt-oss-20b com folga. Com 64 GB entram MoEs bem maiores, mais lentos.

### Cited Findings
- 32 GB é o mínimo recomendado para offload. 16 GB funciona "tecnicamente", sem folga — [botmonster](https://botmonster.com/ai/gemma-4-26b-moe-8gb-vram-budget-hardware-setup-guide/)
- A banda da RAM (dual channel) domina a velocidade do offload — [LLMHardware.io](https://llmhardware.io/guides/moe-hybrid-gpu-cpu-offloading-guide)

### Inferences
- Se o notebook vier com um pente de 16 GB, colocar outro igual dá ao mesmo tempo **mais capacidade e dual channel**. É o melhor custo-benefício possível.

### Gaps
- Preço e slots do modelo exato do notebook não foram verificados.

## 6. Benchmarks/leaderboards de escrita criativa e RP

### Takeaway
EQ-Bench Creative Writing v3, UGI Leaderboard e os benchmarks de escrita de Lech Mazur existem e estão ativos em 2026. As tabelas são carregadas por JavaScript e não consegui extrair a posição dos modelos pequenos. Os agregadores discordam entre si. A conclusão consistente é que qualidade de escrita acompanha o tamanho, e modelos pequenos ficam bem abaixo dos de fronteira.

### Cited Findings
- EQ-Bench Creative Writing v3: as colunas são Abilities, Style, Slop, Repetition, Length, Rubric Score e Elo. O juiz recomendado é o claude-sonnet-4-6. A página não tem data — [eqbench.com](https://eqbench.com/creative_writing.html); [GitHub creative-writing-bench](https://github.com/EQ-bench/creative-writing-bench)
- Em ago/2026, claude-opus-5 estava em 1º e kimi-k3 em 2º no EQ-Bench. A análise conclui que "os leaderboards discordam" — [digitalapplied](https://www.digitalapplied.com/blog/which-ai-model-writes-best-leaderboards-disagree)
- O UGI Leaderboard mede o conhecimento "sem censura", a disposição a responder (W/10), a inteligência natural (NatInt) e a escrita (Writing). As perguntas são privadas para evitar que modelos sejam treinados para elas — [UGI HF](https://huggingface.co/spaces/DontPlanToEnd/UGI-Leaderboard); [toolcenter review](https://www.toolcenter.ai/en/articles/ugi-leaderboard-review-2026); [UGI Index](https://darkc0de-ugi-index.hf.space/)
- Lech Mazur mantém benchmarks de escrita (contos com elementos obrigatórios) — [github lechmazur/writing](https://github.com/lechmazur/writing)
- "A qualidade de escrita acompanha o tamanho do modelo mais que qualquer outra carga" — [ModelFit](https://modelfit.io/use-cases/creative-writing/) (página sem data, com notas estimadas, não medidas)

### Inferences
- Para escolher entre modelos pequenos, é melhor fazer um teste cego próprio: a mesma cena inicial de RPG em PT-BR, em 3–4 modelos. Os leaderboards quase não cobrem finetunes de 8–12B nem português.

### Gaps
- Não obtive a pontuação de nenhum modelo ≤35B no EQ-Bench v3 nem no UGI (as páginas dependem de JS).
