# gustavo-idalgo.github.io

Portfólio do Gustavo Idalgo, Product Manager de SaaS financeiro B2B. No ar em **https://gustavo-idalgo.github.io/**.

O site foi construído com spec-driven development: requisitos, design e tarefas foram escritos e aprovados antes do código, e toda mudança passa primeiro pela spec. O processo é contado no case "Este site", dentro do próprio portfólio.

## Rodar no computador

```bash
npm install
npm run dev     # prévia local em http://localhost:3000
npm run build   # gera o site estático em out/
npm run lint    # verificação de código
```

Para ver exatamente o que vai ao ar, gere com `npm run build` e sirva a pasta `out/` (por exemplo, `python -m http.server 4321 --directory out`).

## Publicar

Todo push na branch `main` gera e publica o site no GitHub Pages pelo workflow `.github/workflows/publicar.yml`. Não há outro passo.

O GitHub Pages deixa o navegador guardar arquivos por até 10 minutos. Ao trocar uma imagem, use um nome de arquivo novo para todo mundo ver a versão nova na hora.

## Onde fica cada coisa

| O quê | Onde |
|---|---|
| Spec (fonte de verdade) | `specs/requisitos.md`, `specs/design.md`, `specs/tarefas.md` |
| Textos aprovados | `specs/conteudo/` |
| Todos os textos do site | `src/conteudo/pt.ts` |
| Links (LinkedIn, GitHub) | `src/conteudo/index.ts` |
| Página inicial | `src/app/page.tsx` |
| Página de cada case | `src/app/cases/[slug]/page.tsx` e `src/componentes/Case.tsx` |
| Seções (cases, história, habilidades, ferramentas, aprendizados, contato) | `src/componentes/Secoes.tsx` |
| Apresentação (título, foto, botões) | `src/componentes/Apresentacao.tsx` |
| Visual, cores e animações | `src/app/globals.css` |
| Logos das ferramentas | `src/componentes/Icones.tsx` e `src/componentes/logosColoridos.json` |
| Medição e aviso de cookies | `src/componentes/Medicao.tsx` |
| Foto, telas do app, logos das empresas e currículo | `public/` |

## Tarefas comuns

- **Mudar um texto:** edite `src/conteudo/pt.ts`. Se for um texto sobre a carreira, confirme antes que ele se sustenta numa entrevista.
- **Trocar a foto:** coloque a imagem em `public/fotos/` com um nome novo e atualize `fotoPerfil` em `src/conteudo/pt.ts`.
- **Adicionar uma ferramenta:** inclua o nome no grupo certo em `src/conteudo/pt.ts` e o logo em `src/componentes/Icones.tsx` (Simple Icons primeiro, depois o pacote "logos" do Iconify, depois um ícone de traço).
- **Adicionar uma foto falando em público:** inclua em `fotos.itens` (`src/conteudo/pt.ts`). A seção "No palco" só aparece quando existe ao menos uma foto.
- **Atualizar o currículo:** o PDF é gerado a partir de um HTML que fica fora deste repositório. Depois de gerar, copie o PDF para `public/curriculo.pdf`. O botão "Currículo (PDF)" só aparece quando esse arquivo existe.

## Créditos

- Logos: [Simple Icons](https://simpleicons.org/) (CC0) e [logos do Iconify](https://github.com/gilbarbara/logos) (CC0). Ícones: [Lucide](https://lucide.dev/) (ISC).
- Revisões de design guiadas pelas skills [unslop](https://github.com/heydamir/unslop), de Damir Sokolovsky (CC BY 4.0), e [emilkowalski/skills](https://github.com/emilkowalski/skills), de Emil Kowalski (MIT).
- Fontes: Inter, JetBrains Mono e Caveat (Google Fonts).
