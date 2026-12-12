# Tarefas: Portfólio Gustavo Idalgo (v0)

Status: **aprovado em 2026-12-11**
Base: [requisitos.md](requisitos.md) e [design.md](design.md), ambos aprovados em 2026-12-11

## Onde estamos (atualizado em 2026-12-12)

- **No ar:** v0 completa e redesenhada em https://gustavo-idalgo.github.io/ (tarefas T1 a T10 e T13 a T29).
- **Falta para fechar a v0:** o post de lançamento no LinkedIn (parte da T11), escrito com o Gustavo e aprovado por ele antes de publicar.
- **Depois:** currículo novo com a identidade do site (T12), fotos falando em público (C6), resultados do case do site quando houver números no PostHog e a lista "Depois da v0" no fim deste arquivo.
- **Observação:** a spec pede um PR por tarefa; na prática, as tarefas foram publicadas em commits direto na `main`.

## Como ler

- Cada tarefa entrega algo que dá para ver funcionando e vira um PR.
- **Atende** aponta para a seção da spec. Os critérios em Gherkin dessa seção são o "pronto" da tarefa.
- **Depende de** diz o que precisa estar pronto antes.
- **[P]** marca a tarefa que pode andar em paralelo com as outras.
- Por enquanto, este arquivo é o único lugar onde as tarefas ficam (o Linear chegou ao limite de times). Depois vamos criar um quadro pessoal, no Trello ou no Linear, com estas tarefas, e ele também vai aparecer no site como parte do portfólio.

## Etapa 1: site v0

- [x] **T1. Preparar o terreno**
  Repositório `gustavo-idalgo/gustavo-idalgo.github.io`, projeto Next.js com TypeScript, CLAUDE.md com as regras do projeto (via `init`), publicação automática no GitHub Pages e uma página "em construção" no ar.
  Atende: design 1, 2. Depende de: nada.

- [x] **T2. Base visual**
  Paleta Pinho, fonte Inter, tema claro e escuro com botão de troca, foco visível e estrutura dos textos por idioma.
  Atende: design 4, 5.1, 5.2, 5.3, 5.6. Depende de: T1.

- [x] **T3. Painel de acessibilidade e animação**
  Fonte maior, mais espaço entre linhas, escolhas salvas, animação mínima e nenhuma animação para quem pediu menos movimento.
  Atende: design 5.4, 5.5. Depende de: T2.

- [x] **T4. Apresentação**
  Nome, cargo em letras grandes com foto, vaga buscada, selo "Disponível para novas oportunidades" e os 3 botões (LinkedIn, Currículo, GitHub). Usa o currículo atual com o link do LinkedIn corrigido.
  Atende: requisitos 5.1, 5.4e, design 9 (etapa 1). Depende de: T2. A foto (C5) entra depois, no espaço reservado.

- [x] **T13. Habilidades em acordeão**
  Áreas de PM que abrem ao clicar, acessíveis pelo teclado e pelo leitor de tela.
  Atende: requisitos 5.4b. Depende de: T2, C4.

- [x] **T14. Ferramentas e fotos de comunicação**
  Seção de ferramentas em etiquetas e bloco de fotos com legendas e descrição para leitor de tela.
  Atende: requisitos 5.4c, 5.4d, 5.4e. Depende de: T2, C4. As fotos (C6) entram depois; até lá, a seção de fotos fica escondida.

- [x] **T5. Experiência e contato**
  As duas empresas da experiência, sem métricas. Contato com LinkedIn e e-mail direto.
  Atende: requisitos 5.5, 5.6. Depende de: T2.

- [x] **T6. Projetos**
  Card do app de academia com o selo "No ar em janeiro", sem link para app que não existe, e lista de projetos escrita à mão.
  Atende: requisitos 5.3, design 7. Depende de: T2.

- [x] **T7. Aprendizados**
  Duas listas: cursos concluídos e em andamento.
  Atende: requisitos 5.4. Depende de: T2, C1.

- [x] **T8. Página do case do setup guiado**
  Página `/cases/setup-guiado` e o card na página inicial.
  Atende: requisitos 5.2, design 3. Depende de: T2, C2.

- [x] **T9. Página do case deste site**
  Página `/cases/este-site` e o card na página inicial. Conta o processo com spec e IA.
  Atende: requisitos 5.2, design 3. Depende de: T2, C3.

- [x] **T10. Medição e aviso de cookies**
  PostHog com os eventos da spec, a etiqueta `projeto: "Portfólio"` e a medição só depois do aceite.
  Atende: design 6. Depende de: T4.

- [ ] **T11. Revisão final e lançamento**
  Conferir todos os critérios em Gherkin, contraste nos dois temas, celular, leitura com o painel de acessibilidade e nenhum número sem origem (R1). Depois, publicar e anunciar no LinkedIn.
  Atende: requisitos 4 e todos os critérios. Depende de: todas as anteriores.

## Conteúdo (depende do Gustavo, roda em paralelo)

- [x] **C1. [P] Lista de aprendizados**: concluídos e em andamento ([conteudo/aprendizados.md](conteudo/aprendizados.md)).
- [x] **C2. [P] Texto do case do setup guiado**: aprovado ([conteudo/case-setup-guiado-texto.md](conteudo/case-setup-guiado-texto.md)).
- [x] **C3. [P] Texto do case deste site**: aprovado ([conteudo/case-este-site-texto.md](conteudo/case-este-site-texto.md)). A parte de resultados entra depois do lançamento.
- [x] **C4. [P] Habilidades**: hard skills, ferramentas e soft skills com evidência ([conteudo/habilidades.md](conteudo/habilidades.md)).
- [x] **C5. [P] Foto**: uma foto do Gustavo para a apresentação.
- [ ] **C6. [P] Fotos de apresentações** (a foto da palestra saiu em 2026-12-12; a seção fica escondida até haver outra): escolher e conferir as fotos (sem rostos de clientes, logos ou dados) e escrever as legendas.

## Etapa 1.5: redesign v0.1 (aprovado em 2026-12-11)

- [x] **C7. Texto da história**: rascunho em [conteudo/historia-texto.md](conteudo/historia-texto.md), aprovado pelo Gustavo.
- [x] **T15. Fundo, textura e tipografia**: grão, brilho, seções numeradas e detalhes de tipografia. Atende: design 11 (7, 8).
- [x] **T16. Apresentação nova**: voz pessoal e título com entrada animada. Atende: requisitos 9.1, design 11 (4). Depende de: C7.
- [x] **T17. Cases em bento**: grade, card principal em cor e reação ao mouse e ao teclado. Atende: requisitos 9.3, design 11 (3, 5).
- [x] **T18. Minha história**: linha do tempo presa na tela com animação pela rolagem. Atende: requisitos 9.2, design 11 (1, 2). Depende de: C7.
- [x] **T19. Transição para o case**: View Transitions. Atende: design 11 (6).
- [x] **T20. Revisão do redesign**: movimento reduzido, contraste, celular, teclado e leitor de tela.

- [x] **T21. Ícones**: contatos, ferramentas e habilidades. Atende: design 13.
- [x] **T22. Animações com propósito**: as 7 da seção 13 do design, com movimento reduzido. Atende: design 13.

- [x] **T23. Animações de fit alto**: as 9 da seção 14 do design. Atende: design 14.

- [x] **T24. Animações de fit médio**: as 5 da seção 15 do design. Atende: design 15.

- [x] **T25. Acabamento de animação**: as 7 correções da seção 17 do design. Atende: design 17.

- [x] **T26. Página do case redesenhada**: as 7 partes da seção 18 do design. Atende: design 18.

- [x] **T27. Mais imagens**: as 4 mudanças da seção 19 do design. Atende: design 19.

- [x] **T28. Mais cor e vida**: as 4 mudanças da seção 20 do design. Atende: design 20.

- [x] **T29. Layout das seções a partir das telas do Gustavo**: seção 21 do design. Atende: design 21.

## Etapa 2: currículo novo

- [ ] **T12. Currículo gerado a partir do conteúdo do site**
  Paleta Pinho, fonte Inter, fundo branco e legível por ATS. O PDF substitui o atual no botão "Currículo".
  Atende: design 9 (etapa 2). Depende de: T11.

## Depois da v0 (fora deste plano)

- Versão em inglês
- Depoimentos
- Tema de festas
- Criar um quadro pessoal (Trello ou Linear) com estas tarefas e mostrar no site como portfólio
