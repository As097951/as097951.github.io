# Design: Portfólio Gustavo Idalgo (v0)

Status: **aprovado em 2026-12-11**
Base: [requisitos.md](requisitos.md) (aprovado em 2026-12-11)

## 1. Tecnologia

- **Next.js com TypeScript.** O site é gerado como páginas prontas (exportação estática), sem servidor, sem login e sem banco de dados.
- **Conteúdo separado do código.** Textos, cases, experiências e aprendizados ficam em arquivos de conteúdo. O site e o currículo leem esses mesmos arquivos (ver seção 9).

## 2. Hospedagem

- **GitHub Pages**, no endereço `gustavo-idalgo.github.io`.
- Repositório `gustavo-idalgo/gustavo-idalgo.github.io`, que é o nome que o GitHub exige para esse endereço.
- Toda mudança salva na branch principal é publicada automaticamente por um passo do GitHub Actions.
- A prévia roda no computador do Gustavo antes de publicar.
- Sem domínio próprio por enquanto.

```gherkin
Dado que uma mudança foi salva na branch principal
Quando a publicação automática termina
Então o site em gustavo-idalgo.github.io mostra a mudança
```

## 3. Estrutura de páginas

- `/`: página inicial com todas as seções dos requisitos (apresentação, cases, projetos, aprendizados, experiência e contato).
- `/cases/setup-guiado`: case do setup guiado.
- `/cases/este-site`: case da construção do site.

Cada case tem endereço próprio, para o link poder ir direto num post do LinkedIn.

```gherkin
Dado que alguém recebe o link de um case pelo LinkedIn
Quando abre o link
Então cai direto na página do case
E consegue voltar para a página inicial
```

## 4. Idioma

- A v0 sai só em português.
- Os textos ficam organizados por idioma desde o início, para a versão em inglês (v1) entrar sem refazer a estrutura.

## 5. Visual

### 5.1 Paleta Pinho

| Papel | Claro | Escuro |
|---|---|---|
| Fundo | `#F7F9F8` | `#0F1715` |
| Texto | `#14211D` | `#E3ECE8` |
| Texto secundário | `#4B5B56` | `#9DB0A9` |
| Destaque (botões e links) | `#2E6256` | `#6FCDB3` |
| Texto sobre botão | `#FFFFFF` | `#0F1715` |

Contraste calculado (mínimo do WCAG AA: 4,5):

| | Claro | Escuro |
|---|---|---|
| Texto | 15,7 | 15,1 |
| Texto secundário | 6,8 | 8,0 |
| Destaque | 6,6 | 9,6 |
| Texto sobre botão | 7,0 | 9,6 |

Uso das cores na regra 60-30-10: fundo neutro na maior parte, texto em segundo plano e destaque só em botões, links e detalhes.

### 5.2 Tipografia

- **Inter**, uma única família, a mesma do currículo.
- Só dois pesos: regular e médio.

### 5.3 Tema claro e escuro

- Na primeira visita, o site segue a configuração do computador ou do celular de quem visita.
- Um botão troca o tema, e a escolha fica salva para a próxima visita.

```gherkin
Dado que o visitante usa o computador no modo escuro
Quando abre o site pela primeira vez
Então o site aparece no tema escuro

Dado que o visitante trocou o tema no botão
Quando volta ao site outro dia
Então o site abre no tema que ele escolheu
```

### 5.4 Painel de acessibilidade

Um botão fácil de achar, no topo, abre um painel com:
- **Fonte maior** (normal, grande e muito grande);
- **Mais espaço entre as linhas**.

As escolhas ficam salvas para a próxima visita.

```gherkin
Dado que o visitante abriu o painel de acessibilidade
Quando escolhe "fonte grande"
Então todo o texto do site aumenta
E nada fica cortado ou sobreposto

Dado que o visitante ativou "mais espaço entre linhas"
Quando lê qualquer seção
Então as linhas aparecem mais espaçadas
```

### 5.5 Animação

- Entre média e mínima: os elementos aparecem suavemente ao rolar a página, e nada além disso.
- Quem configurou o aparelho para reduzir movimento vê o site sem animação nenhuma.

```gherkin
Dado que o visitante ativou "reduzir movimento" no aparelho
Quando rola a página
Então nenhum elemento é animado
```

### 5.6 Foco visível

Quem navega pelo teclado sempre vê qual elemento está selecionado, nos dois temas (WCAG 2.2, critério 2.4.13).

## 6. Medição (PostHog)

O objetivo é gerar números reais para o case do site, cumprindo a regra R1.

Eventos medidos:
- visita, com a origem (por exemplo, LinkedIn);
- clique em "Currículo" (download);
- clique em LinkedIn, GitHub e e-mail;
- abertura de cada case.

Separação por projeto: o PostHog tem um projeto só ("Gustavo Idalgo"), dividido entre o portfólio e o app de academia. Por isso:
- todo evento enviado pelo site leva a propriedade `projeto: "Portfólio"`;
- toda métrica, insight ou dashboard criado começa com o nome do projeto, como em "Portfólio · Downloads do currículo".

Aviso de cookies: a medição só começa depois que o visitante aceita. Quem recusa navega normalmente, sem ser medido.

```gherkin
Dado que o visitante abriu o site pela primeira vez
Quando o aviso de cookies aparece
Então ele pode aceitar ou recusar com um clique

Dado que o visitante recusou os cookies
Quando navega pelo site
Então nenhum evento é enviado ao PostHog

Dado que o visitante aceitou os cookies
Quando clica em "Currículo"
Então o download é registrado no PostHog
```

## 7. Projetos do GitHub

Na v0, a lista de projetos fica escrita nos arquivos de conteúdo, sem buscar nada no GitHub em tempo real. É mais simples e não quebra se o GitHub estiver fora do ar.

## 8. Referências e licenças

- Outros portfólios servem só de inspiração de estrutura e visual. Nenhum código de terceiros é copiado sem licença que permita.
- Código ou skills de terceiros com licença aberta (como MIT) podem ser adaptados, mantendo o aviso de licença e o crédito no próprio arquivo.

## 9. Currículo

Etapa 1 (junto com o site):
- O site usa o currículo atual, corrigindo só o link do LinkedIn para `linkedin.com/in/gustavo-idalgo`.

Etapa 2 (logo depois do site):
- Currículo novo com a paleta Pinho e a fonte Inter, gerado a partir dos mesmos arquivos de conteúdo do site.
- Fundo branco, com cor só em detalhes. Nenhum texto branco em faixa escura, porque os sistemas que filtram currículo (ATS) podem não ler.
- O PDF gerado substitui o atual no botão "Currículo".

```gherkin
Dado que um texto de experiência mudou nos arquivos de conteúdo
Quando o site e o currículo são gerados de novo
Então os dois mostram o texto atualizado

Dado que o currículo novo foi gerado
Quando passa por um leitor de ATS
Então nome, contato e experiências são lidos como texto
```

## 10. Pendências

- [ ] Confirmar o nome do repositório (`gustavo-idalgo.github.io`)
- [x] Conta no PostHog: já existe, região EUA (`us.i.posthog.com`). Já havia um projeto, usado por outro app do Gustavo.
- [x] Projeto do PostHog: um único projeto, renomeado para "Gustavo Idalgo" em 2026-12-11. Ele é compartilhado entre o portfólio e outro app do Gustavo.
- [x] Anonimização de IP ligada em 2026-12-11 (vale para o projeto inteiro, inclusive o app)
- [ ] Escolher a ferramenta que gera o PDF do currículo (fica para a etapa 2)

## 11. Redesign v0.1 (aprovado em 2026-12-11)

Técnicas escolhidas pelo Gustavo, todas compatíveis com o site estático:

1. **História presa na tela durante a rolagem:** `position: sticky` com animações guiadas pela rolagem (`animation-timeline: view()`).
2. **Animações guiadas pela rolagem em CSS:** tratadas como enfeite. Sem suporte no navegador, o conteúdo aparece normal.
3. **Cases em grade bento:** CSS Grid com áreas nomeadas; uma coluna no celular, na ordem de leitura.
4. **Tipografia em movimento no título:** entrada em sequência só no primeiro carregamento; o título continua sendo texto.
5. **Cards que reagem ao mouse e ao teclado:** `:hover` e `:focus-visible` com o mesmo efeito.
6. **Transição entre a página inicial e o case:** View Transitions, conferindo antes o suporte na versão do Next.js; desligada para quem pede menos movimento.
7. **Textura e profundidade no fundo:** grão sutil em SVG e brilho em Pinho com `radial-gradient`.
8. **Detalhes de tipografia:** `text-wrap: balance` nos títulos e números alinhados nas datas.

Regras:
- Com movimento reduzido, todo elemento animado tem o estado final definido (nunca opacidade 0).
- Toda cor nova passa no WCAG AA nos dois temas.
- Sem cursor personalizado.
- Seções numeradas ("01 / Cases").

## 12. Polimento com o unslop (aprovado em 2026-12-12)

Revisão guiada pela lista de sinais da skill [unslop](https://github.com/heydamir/unslop), de Damir Sokolovsky (licença CC BY 4.0). No modo polimento: a direção, as cores e o layout aprovados continuam iguais.

1. Sem mancha de cor radial atrás do conteúdo; o fundo fica liso com grão sutil.
2. Rótulos escritos normalmente, sem maiúsculas espaçadas. O título "PRODUCT MANAGER" continua em maiúsculas, por ser o elemento principal da apresentação.
3. Arredondamento proporcional ao tamanho, sem pílulas em todo lugar.
4. No hover, os cards mudam só a borda e o fundo, sem sombra colorida nem salto.
5. O verde forte fica no case principal, no botão principal e no ponto de "disponível". O resto fica neutro.
6. Espaçamentos em múltiplos de 4 px.

Mantidos de propósito, mesmo contra a lista do unslop: a saudação "Oi, eu sou o Idalgo" e a história que acende com a rolagem, porque o Gustavo pediu os dois.

## 13. Ícones e animações com propósito (aprovado em 2026-12-12)

Ícones:
- Ferramentas com o logo de cada uma, do pacote Simple Icons (licença CC0). Sem logo disponível, a ferramenta fica só com o nome.
- Contatos (LinkedIn, GitHub, e-mail e currículo) como ícones redondos, com nome para o leitor de tela e dica ao passar o mouse.
- Um ícone de traço por área de habilidade, do pacote Lucide (licença ISC).

Animações (todas paradas e visíveis para quem pede menos movimento):
1. Faixa de ferramentas em loop, que para com o mouse em cima.
2. Linha da história que se desenha com a rolagem.
3. Títulos de seção que entram ao aparecer na tela.
4. Case principal que se revela como uma cortina; os outros aparecem em seguida.
5. Acordeão que abre suave.
6. Ponto de "disponível" pulsando devagar.
7. Ícones com um pequeno movimento ao passar o mouse.

## 14. Animações de fit alto (aprovado em 2026-12-12)

Referência: lista de exemplos de animação da SVGator. Todas ficam paradas e visíveis para quem pede menos movimento.

1. **Scrollytelling:** cada etapa da história ganha espaço e um ano grande, e se revela conforme a rolagem.
2. **Tipografia expressiva:** "PRODUCT MANAGER" entra letra por letra e encolhe um pouco quando a pessoa rola para fora da apresentação. O título continua sendo texto para o leitor de tela.
3. **Desenho que se faz sozinho:** a assinatura "Idalgo" se desenha na apresentação, e um sublinhado à mão se desenha embaixo de "MANAGER". Exceção à regra de fonte: a assinatura usa uma fonte manuscrita (Caveat), só nela.
4. **Desenhos de traço na história:** cada etapa tem um ícone de traço que se desenha ao aparecer (mochila, troféu, avião, prancheta e bússola).
5. **Ícones animados:** os ícones das habilidades se desenham ao abrir a área.
6. **Microinterações:** botão para copiar o e-mail com a confirmação "Copiado"; o sol vira lua no botão de tema.
7. **Apresentação animada:** junta os itens 2 e 3.
8. **Prévia no hover:** os cards dos cases mostram as etapas do case ao passar o mouse ou focar pelo teclado. Em telas de toque, a prévia fica sempre visível.
9. **Card que vira página:** ao abrir um case, o card cresce até virar a página do case.

## 15. Animações de fit médio (aprovado em 2026-12-12)

Todas ficam paradas e visíveis para quem pede menos movimento.

1. **Logo animado:** o monograma "GI", no lugar da foto, se desenha em traço e depois se preenche.
2. **Falso 3D:** o case principal inclina de leve em perspectiva quando o mouse passa.
3. **Rabiscos à mão:** uma seta desenhada com "comece por aqui" apontando para o case principal, e um círculo à mão em volta do "Hoje" da história. Só esses dois, para não ficar infantil.
4. **Movimento de fundo:** um padrão de pontos que se move bem devagar, só na apresentação.
5. **Rolagem horizontal:** no computador, os cursos dos aprendizados passam de lado enquanto a pessoa rola para baixo. No celular, viram uma lista normal.
   *Revisado em 2026-12-12: removido. Com poucos cursos, a seção ficava com muito espaço vazio. Os aprendizados viraram uma grade simples, com os cursos em andamento em destaque.*

Ficam para quando as fotos chegarem: mídia mista (fotos com traços por cima) e o "GI" que se transforma na foto.

## 16. Ferramentas em cartões (revisado em 2026-12-12)

As ferramentas ficam em cartões por grupo (gestão, design, dados, técnico e IA), em grade. Ferramenta sem logo no Simple Icons ganha a inicial num quadradinho, para manter o alinhamento.

## 17. Acabamento com as regras do Emil Kowalski (aprovado em 2026-12-12)

Revisão guiada pelas skills de [emilkowalski/skills](https://github.com/emilkowalski/skills) (licença MIT), de Emil Kowalski.

1. **Curvas padronizadas:** `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` para o que entra e responde, e `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` para o que se move ou se desenha. `linear` só para movimento contínuo (faixa e rolagem).
2. **Resposta ao clique:** botões e ícones afundam para `scale(0.97)` ao pressionar, e os cards para `scale(0.99)`.
3. **Hover só com mouse:** em telas de toque, os efeitos de hover são desfeitos, para nada ficar "grudado" depois do toque.
4. **Menos fade-in:** só a apresentação, os cases e a história animam ao aparecer. Os títulos de seção e os outros blocos aparecem direto.
5. **Fundo de pontos mais leve:** move com `transform` numa camada própria, em vez de redesenhar o fundo a cada quadro.
6. **Pulso do "disponível" mais leve:** um círculo que cresce e some, com `transform` e `opacity`, no lugar da sombra animada.
7. **Nada surge do zero:** as entradas partem de deslocamentos menores e de `scale(0.96)` a `scale(0.98)`.

## 18. Página do case redesenhada (aprovado em 2026-12-12)

Os textos aprovados dos cases não mudam, só a forma de apresentar.

1. **Topo com resumo em 10 segundos:** título e um quadro de fatos (meu papel, contexto, métrica-alvo e resultado).
2. **Processo como trilha:** as etapas do case aparecem numa trilha fixa no topo, que marca a etapa em que a pessoa está. Cada etapa aparece ao rolar.
3. **Ilustração simples, sem print de empresa:** no setup guiado, um "antes e depois" do onboarding; no case do site, o fluxo spec, IA, código e medição.
4. **Versões em cartões:** v0, v1 e versão final lado a lado, com a v0 marcada como "Em produção".
5. **Como eu mediria em painel:** cada métrica num cartão, com o selo "Plano, não medido".
6. **Aprendizado em destaque:** "O que eu faria diferente" como citação grande no final.
7. **Próximo case:** no fim, um cartão levando ao outro case.

```gherkin
Dado que um recrutador abre um case
Quando a página carrega
Então ele vê o título e o quadro de fatos sem rolar a tela

Dado que o visitante rola a página do case
Quando passa por uma etapa
Então a trilha do topo marca essa etapa

Dado que o visitante chega ao fim de um case
Quando vê o cartão de próximo case
Então consegue abrir o outro case com um clique
```

## 19. Mais imagens, com referência no site do Yudi (aprovado em 2026-12-12)

1. **Capas ilustradas nos cards dos cases:** cada card da página inicial ganha uma ilustração própria, no estilo das ilustrações da página do case.
2. **Fonte mono nos detalhes:** datas, números de seção, etiquetas e a trilha do case usam JetBrains Mono. O texto principal continua em Inter (exceção à regra de fonte, como a assinatura).
3. **Telas do Konova FIT:** o card do app mostra 3 telas num carrossel (entrada, ficha do aluno e painel do personal). As telas são do protótipo do Gustavo.
4. **Logos da Omie e da Kamino na história:** pequenos, ao lado do nome da empresa. Baixados dos sites oficiais. Os nomes continuam fora dos cases.

## 20. Mais cor e vida (aprovado em 2026-12-12)

1. **Segunda cor, quente (coral):** `#B4472F` no claro (contraste 5,1) e `#FF8A65` no escuro (7,9). Usada só em detalhes com significado: o "Hoje" da história, os rabiscos à mão, o sublinhado da apresentação, o curso em andamento, o selo do projeto e o selo "Plano, não medido".
2. **Faixas de cor de ponta a ponta:** a história num verde suave e o contato num bloco verde cheio.
3. **Logos das ferramentas com a cor da marca.** Marcas muito escuras usam a cor do texto no tema escuro.
4. **Tema claro mais quente:** fundo `#FAF8F4` (contraste do texto 15,7; do secundário 6,8; do destaque 6,6).

*Revisão de 2026-12-12 da seção 16: as ferramentas ficam em colunas tipo mosaico, cada cartão com a altura do próprio conteúdo. O Lovable passou para "Design e protótipo".*

## 21. Layout das seções a partir das telas do Gustavo (aprovado em 2026-12-12)

O Gustavo pediu uma revisão de design a outra IA e escolheu estas telas:

1. **Botões da apresentação:** "Ver cases" (leva até os cases), "Currículo (PDF)" com ícone, um divisor e os ícones do LinkedIn e do GitHub.
2. **Cabeçalho à esquerda com subtítulo:** história, habilidades e aprendizados têm o título e uma frase curta à esquerda, e o conteúdo à direita.
3. **Habilidades com prévia:** cada área mostra três técnicas na própria linha, antes de abrir.
4. **Aprendizados:** "Em andamento" com fundo e borda coral e um ponto; "Concluídos" em cartões neutros; rótulos em mono maiúsculo.
5. **Ferramentas:** grade de 3 colunas, grupos renomeados (Dados e analytics, Técnico e observabilidade, Inteligência artificial, Desenvolvimento e automação) e logos de marca para Slack, Amplitude, RudderStack, Looker Studio, Antigravity, Lovable, Intercom, n8n e Gemini (pacote "logos" do Iconify, CC0). Excel, ConfigCat e Codex usam ícones de traço com a cor da marca.

Texto ajustado: o subtítulo sugerido para a história dizia "liderança de produto" e "7 anos". Ficou "De aprendiz de Customer Success a Product Manager: anos resolvendo onde o cliente trava.", para não afirmar um cargo de liderança nem um número que o currículo não sustenta.
