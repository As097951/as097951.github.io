# Requisitos: Portfólio Gustavo Idalgo (v0)

Status: **aprovado em 2026-12-11**

## 1. Problema

Recrutadores e gestores de produto precisam entender em poucos segundos quem é o Gustavo e por que vale chamá-lo para uma entrevista de PM Júnior ou Pleno. Hoje só existe o LinkedIn, que é igual ao de todo mundo e não mostra como ele pensa nem o que ele constrói.

## 2. Objetivo

Um site que:
- mostra em 30 segundos quem ele é, a vaga que busca e como falar com ele;
- prova a forma de pensar dele com cases verificáveis;
- serve de conteúdo para o LinkedIn, porque o próprio site é um case construído com IA.

## 3. Público

- **Principal:** recrutadores e gestores de produto de B2B SaaS e fintech.
- **Secundário:** pessoas que acompanham o Gustavo no LinkedIn.

## 4. Regras gerais

- **R1. Nenhum número inventado.** Toda métrica precisa ter uma origem confirmada pelo Gustavo. Se não tiver, o resultado entra sem número.
- **R2. Nada confidencial.** Nenhum dado, print ou nome de cliente das empresas onde ele trabalhou.
- **R3. Nada que não se sustente numa entrevista.** Toda afirmação sobre o que o Gustavo fez precisa ser confirmada com as palavras dele. (Revisado em 2026-12-11. A versão anterior exigia aplicação para cada curso.)

## 5. Seções da v0

### 5.1 Apresentação
Nome, cargo ("Product Manager de SaaS financeiro B2B"), vaga buscada (PM Júnior/Pleno) e 3 botões: LinkedIn, Currículo e GitHub.

Revisado em 2026-12-11, com referência em outros portfólios:
- selo "Disponível para novas oportunidades" com um ponto verde, sempre visível no topo;
- cargo em letras grandes, com uma foto do Gustavo junto.

```gherkin
Dado que o Gustavo está buscando vaga
Quando qualquer pessoa abre o site
Então vê no topo o selo "Disponível para novas oportunidades"
E o selo continua visível ao rolar a página

Dado que a foto não carregou
Quando o visitante vê a apresentação
Então nome, cargo e botões continuam legíveis
```

```gherkin
Dado que um recrutador abre o site pela primeira vez
Quando a página termina de carregar
Então ele vê nome, cargo e a vaga buscada sem rolar a tela
E vê os botões LinkedIn, Currículo e GitHub

Dado que o recrutador está na apresentação
Quando clica em "Currículo"
Então o PDF do currículo atual é baixado

Dado que o recrutador está na apresentação
Quando clica em "LinkedIn" ou "GitHub"
Então o perfil abre em uma nova aba
```

### 5.2 Cases
Dois cases, contados no formato: problema, contexto, o que ele fez, decisões e o que aprendeu.
- **Setup guiado:** sem citar o nome da empresa (decisão de 2026-12-11), contado pelo processo, do discovery até produção, sem métricas (R1, R2).
- **Este site:** construído com IA usando spec-driven development.

```gherkin
Dado que o visitante abre um case
Quando lê o conteúdo
Então encontra problema, contexto, o que foi feito, decisões e aprendizados
E não encontra nenhum número sem origem confirmada
E não encontra nenhum dado ou print da empresa
```

### 5.3 Projetos
Card do app de academia com o selo "No ar em janeiro" e link para o GitHub.

```gherkin
Dado que o app de academia ainda não está publicado
Quando o visitante vê a seção de projetos
Então o card do app mostra o selo "No ar em janeiro"
E o card não tem link para um app que não existe
```

### 5.4 Aprendizados
Revisado em 2026-12-11: sem aprofundar nos cursos. Duas listas, "Concluídos" e "Em andamento". Conteúdo em [conteudo/aprendizados.md](conteudo/aprendizados.md).

```gherkin
Dado que o visitante chega à seção de aprendizados
Quando lê a seção
Então vê separados os cursos concluídos e os que estão em andamento
```

### 5.4b Habilidades (adicionado em 2026-12-11)
Blocos que abrem ao clicar (acordeão), por área de PM. As áreas e os itens saem da tarefa de conteúdo C4.

```gherkin
Dado que o visitante vê a seção de habilidades
Quando clica no nome de uma área
Então a lista daquela área abre
E clicando de novo, ela fecha

Dado que o visitante navega pelo teclado
Quando seleciona uma área e aperta Enter
Então a lista abre, e o leitor de tela anuncia se ela está aberta ou fechada
```

### 5.4e Espaço reservado para fotos (adicionado em 2026-12-11)
As fotos ainda não foram escolhidas. O site é construído com o espaço delas já reservado, e trocar uma foto não exige mexer no layout.

```gherkin
Dado que a foto da apresentação ainda não existe
Quando o visitante abre o site
Então vê, no lugar dela, um bloco neutro com as iniciais "GI"
E o layout não fica com buraco nem quebrado

Dado que nenhuma foto de apresentação foi adicionada
Quando o site é publicado
Então a seção de fotos de comunicação não aparece

Dado que uma foto foi adicionada nos arquivos de conteúdo
Quando o site é gerado de novo
Então a foto aparece no espaço reservado, sem outra mudança
```

### 5.4c Ferramentas (adicionado em 2026-12-11)
Etiquetas pequenas, agrupadas por uso: gestão, design, dados, técnico e IA. Conteúdo em [conteudo/habilidades.md](conteudo/habilidades.md).

### 5.4d Comunicação em fotos (adicionado em 2026-12-11)
Fotos do Gustavo apresentando para clientes e para a empresa, cada uma com uma legenda curta. Nenhum rosto de outra pessoa reconhecível, nenhum logo de cliente, nenhuma tela com dados e nenhum nome de empresa ou pessoa na legenda.

```gherkin
Dado que o visitante vê a seção de fotos
Quando olha uma foto
Então vê o Gustavo apresentando e uma legenda que diz o contexto
E não reconhece nenhum cliente, pessoa ou dado

Dado que o visitante usa leitor de tela
Quando chega a uma foto
Então ouve uma descrição da cena
```

### 5.5 Experiência
As duas empresas onde ele trabalhou (PM e CSM na fintech; CS e implementação na anterior), com período e responsabilidades, sem métricas.

### 5.6 Contato
LinkedIn e e-mail direto, sem formulário.

```gherkin
Dado que o visitante chega à seção de contato
Quando clica no e-mail
Então o programa de e-mail dele abre com o endereço preenchido
```

## 6. Idioma

A v0 sai **só em português**. A estrutura precisa permitir inglês depois, sem refazer o site.

A versão em inglês (v1) mostra o nível real dele:
> Leio e escrevo com tranquilidade. Entendo muito bem quando ouço. A conversação ainda está em desenvolvimento, mas consigo manter um diálogo.

```gherkin
Dado que a versão em inglês está disponível (v1)
Quando o visitante troca o idioma
Então vê o aviso sobre o nível de inglês do Gustavo
```

## 7. Fora da v0

- Versão em inglês (v1)
- Depoimentos (v1). Primeiras candidatas: pessoas que trabalharam com o Gustavo. O pedido sai em nome dele e só depois do ok dele no texto.
- Tema de festas com liga e desliga (v1)
- Artigos e blog
- Formulário de contato

## 8. Pendências

- [x] Currículo atual: guardado localmente pelo Gustavo, fora do repositório
- [x] O telefone continua no PDF público (decisão do Gustavo em 2026-12-11)
- [x] Link do LinkedIn: `linkedin.com/in/gustavo-idalgo`
- [ ] Corrigir o link do LinkedIn no currículo, que hoje usa `gustavoidalgo`, antes de publicar o PDF no site
- [ ] Confirmar a pergunta dos aprendizados (a recomendação foi aplicada na seção 5.4)
- [ ] Lista dos temas de aprendizado e onde cada um foi aplicado
- [ ] Texto do case do setup guiado (rodada de perguntas própria)

## 9. Redesign v0.1 (aprovado em 2026-12-11)

Motivo: a v0 ficou "muito seca". Direção escolhida pelo Gustavo: visual ousado (tipografia gigante, blocos de cor, seções numeradas) com a clareza de um site limpo, e texto em forma de história, em primeira pessoa.

### 9.1 Apresentação com voz pessoal
Abre com "Oi, eu sou o Gustavo Idalgo", com a assinatura "Idalgo" logo abaixo, o cargo em letras gigantes e uma frase que resume a trajetória. O selo de disponível e os botões continuam.

### 9.2 Minha história (substitui a lista de experiência)
Linha do tempo da carreira contada em primeira pessoa: aprendiz, analista de implantação, Customer Success Manager, Produto e o foco de hoje. Os detalhes de cada cargo ficam no currículo. Texto em [conteudo/historia-texto.md](conteudo/historia-texto.md).

```gherkin
Dado que o visitante rola até a história
Quando passa por cada etapa
Então a etapa ganha destaque e a linha do tempo avança

Dado que o visitante pediu menos movimento no aparelho
Quando chega à história
Então vê todas as etapas, paradas e legíveis
```

### 9.3 Cases em destaque
Os cases ficam numa grade de blocos de tamanhos diferentes (bento). O case principal ocupa o bloco maior, em cor de destaque. Ao passar o mouse ou focar pelo teclado, o card reage e mostra o resumo.

```gherkin
Dado que o visitante está no celular
Quando vê os cases
Então eles aparecem em uma coluna, na mesma ordem da leitura

Dado que o visitante navega pelo teclado
Quando foca um case
Então o card mostra o mesmo destaque do mouse
```

### 9.4 Regra de movimento revisada
Mais animação do que na v0, concentrada nos cases, na história e na entrada da apresentação. Quem pede menos movimento vê o estado final, parado, e nenhum conteúdo fica invisível.
