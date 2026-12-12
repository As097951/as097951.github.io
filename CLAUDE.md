# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## O projeto

Portfólio pessoal do Gustavo Idalgo (Product Manager), publicado em `gustavo-idalgo.github.io`. O trabalho segue spec-driven development: a fonte de verdade é a pasta `specs/`.

- `specs/requisitos.md`: o que o site faz, com critérios de aceite em Gherkin.
- `specs/design.md`: tecnologia, visual, acessibilidade, medição e currículo.
- `specs/tarefas.md`: a ordem de construção. Cada tarefa vira um PR e cita a seção da spec que atende.
- `specs/conteudo/`: textos aprovados pelo Gustavo (cases, aprendizados, habilidades).

Antes de construir qualquer coisa, leia a tarefa em `specs/tarefas.md` e a seção da spec que ela cita. Os critérios em Gherkin dessa seção são o "pronto". Se algo novo não está na spec, atualize a spec (com o ok do Gustavo) antes de escrever código.

## Comandos

```bash
npm run dev     # prévia local em http://localhost:3000
npm run build   # gera o site estático em out/
npm run lint    # ESLint
```

Ainda não há testes automatizados.

## Arquitetura

- Next.js (App Router) com TypeScript, em `src/app/`. A versão do Next.js é mais nova que o seu treinamento: siga o `AGENTS.md` e leia os guias em `node_modules/next/dist/docs/` antes de usar uma API.
- Exportação estática (`output: "export"` em `next.config.ts`). Não existe servidor: nada de Route Handlers, Server Actions, `cookies()`/`headers()` ou outra função que dependa da requisição. `cacheComponents` e `partialPrefetching` ficam desligados porque não funcionam com exportação estática. Imagens usam `unoptimized`.
- Publicação: `.github/workflows/publicar.yml` gera o site e publica no GitHub Pages a cada push na `main`.
- Conteúdo separado do código: todo texto do site está em `src/conteudo/pt.ts` (cases, história, habilidades, ferramentas, aprendizados, contato). Os componentes só leem esse arquivo.
- Seções da página inicial, na ordem: apresentação, cases e projetos, minha história, habilidades, ferramentas, fotos (só aparece se houver foto), aprendizados e contato. Cada case tem página própria em `/cases/<slug>/`.
- Animações: quase todas em CSS (`src/app/globals.css`), com curvas `--ease-out` e `--ease-in-out` e animações guiadas pela rolagem (`animation-timeline: view()`) tratadas como enfeite. Todo elemento animado precisa de estado final visível quando o aparelho pede menos movimento.
- Componentes no navegador ("use client"): botão de tema, painel de acessibilidade, medição, copiar e-mail e trilha das etapas do case. O resto é gerado no build.
- Logos das ferramentas, nesta ordem de preferência: Simple Icons (pacote `simple-icons`), pacote "logos" do Iconify (já extraído em `src/componentes/logosColoridos.json`) e, por último, um ícone de traço do Lucide com a cor da marca.
- O GitHub Pages guarda arquivos no navegador por até 10 minutos. Ao trocar uma imagem, use um nome de arquivo novo.
- Textos organizados por idioma desde o início. A v0 é só em português, e o inglês entra depois sem refazer a estrutura.

## Regras de conteúdo (valem para todo texto do site)

- Nenhum número inventado. Toda métrica precisa de origem confirmada pelo Gustavo.
- Nada que ele não sustente numa entrevista. Afirmações sobre o trabalho dele precisam ser confirmadas com as palavras dele.
- Nunca citar outras pessoas pelo nome.
- O nome das empresas onde ele trabalhou não aparece nos cases nem nas specs (os textos dizem "fintech B2B"). Os nomes só aparecem na seção de experiência e no currículo.
- As specs são públicas: nada de nomes de pessoas, empresas, outros projetos dele ou caminhos do computador dentro de `specs/`.
- Sem dados, prints ou nomes de clientes de empresas onde ele trabalhou.
- Textos voltados ao público: sem travessão (— ou –), frases curtas, sem cara de texto de IA.

## Visual e acessibilidade

- Paleta Pinho, com os valores e o contraste em `specs/design.md` 5.1, mais o coral de detalhe e o fundo claro quente da seção 20. Toda cor nova precisa passar no WCAG AA (4,5 para texto) nos temas claro e escuro.
- Fonte Inter, só os pesos 400 e 500. Exceções: a assinatura "Idalgo" usa Caveat (design 14) e os detalhes (datas, números, etiquetas) usam JetBrains Mono (design 19).
- Tema claro e escuro, painel de acessibilidade (fonte maior e espaço entre linhas) e nenhuma animação quando o aparelho pede menos movimento.

## Imagens e currículo

- `public/fotos/perfil-original.webp`: foto da apresentação.
- `public/projetos/`: telas do app de academia (o número do CREF está desfocado).
- `public/logos/`: ícones oficiais das empresas da experiência, usados só na história.
- `public/curriculo.pdf`: gerado fora do repositório a partir de um HTML do Gustavo. O botão "Currículo (PDF)" só aparece se o arquivo existir. Site e currículo devem dizer as mesmas coisas.
- Não publicar fotos com rostos de outras pessoas, slides com dados ou nomes de clientes.

## Medição (PostHog)

- Um único projeto, "Gustavo Idalgo" (região EUA), compartilhado com outro app do Gustavo.
- Todo evento do site leva `projeto: "Portfólio"`. Toda métrica, insight ou dashboard começa com "Portfólio · ".
- Nada é enviado antes de o visitante aceitar os cookies.
- Eventos: `$pageview`, `case_aberto`, `curriculo_baixado` e `link_clicado` (com `destino`). A chave do projeto fica em `src/componentes/Medicao.tsx` e é pública por natureza.

## Como trabalhar com o Gustavo

- Uma fase por vez: perguntar, registrar na spec, construir, conferir no navegador (computador e celular) e só então publicar.
- Mostrar texto público antes de publicar; ele chama-se Idalgo no site ("Oi, eu sou o Gustavo Idalgo." e a assinatura "Idalgo").
- Ainda pendente: post de lançamento no LinkedIn (T11), currículo novo com a identidade do site (T12), fotos falando em público (C6) e a parte de resultados do case do site (depois de ter números no PostHog).
