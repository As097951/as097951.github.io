# Rascunho do texto: case deste site

Status: **aprovado em 2026-12-11**. A parte de resultados só pode ser escrita depois do lançamento.

---

# Este site: construído com IA, a partir de uma spec

## Por que construir assim

Eu queria colocar em prática o uso de IA e ter a experiência de aplicar os conceitos que venho estudando. Um template pronto resolveria o site, mas não me ensinaria nada sobre construir com IA.

## Como eu trabalhei

Usei spec-driven development, com ferramentas de IA como Claude Code, Codex e Antigravity. Antes de qualquer linha de código, escrevi três documentos com a IA: requisitos (o que o site faz e para quem), design (como ele é construído) e tarefas (a ordem de construção). Cada documento só avançava depois da minha aprovação, e cada requisito tem critérios de aceite em Gherkin, os mesmos que eu usava nos cards do trabalho.

Também escrevi os textos antes de criar o repositório. Nenhuma página começa a ser construída sem o conteúdo pronto.

## Decisões

- Nenhum número inventado. Eu não tinha dados para provar resultados dos meus cases. Em vez de estimar, decidi medir o próprio site com o PostHog: visitas que vêm do LinkedIn, downloads do currículo, cases abertos. A medição só começa depois que o visitante aceita os cookies, e o IP fica anônimo.
- Identidade nova para o site e o currículo. Pesquisei combinações de cores e calculei o contraste de cada uma pelo padrão de acessibilidade WCAG antes de escolher. Na pesquisa, descobri que meu currículo atual tinha meu nome em texto branco sobre fundo escuro, que alguns sistemas de triagem (ATS) podem não ler. O currículo novo vai ser refeito com a mesma identidade do site.
## O que eu aprendi

A documentação precisa estar muito bem feita para o desenvolvimento dar certo. E ela não fica pronta de primeira: a spec mudou várias vezes no caminho, quando eu revi a regra dos aprendizados, quando decidi não citar a empresa no case e quando acrescentei seções novas depois de estudar outros portfólios. A cada mudança, eu atualizei a spec antes de seguir.

## Resultados

(A escrever depois do lançamento, só com os números do PostHog.)

