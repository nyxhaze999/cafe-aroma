# Café Aroma — Projeto de Programação Web

## Identificação do projeto
- **Unidade curricular:** Programação Web — Cliente
- **Tema:** Website de uma cafetaria fictícia
- **Nome do projeto:** Café Aroma
- **Elementos do grupo:** Tiago Bilotti Nunes (`nyxhaze999`) e Brian Miguel Guerreiro Almeida (`TokoyamiShadow`)
- **Público-alvo:** Pessoas da comunidade local, estudantes, trabalhadores e visitantes que procuram café, pequenos-almoços e pastelaria.
- **Repositório:** `https://github.com/nyxhaze999/cafe-aroma`
- **URL público:** `https://nyxhaze999.github.io/cafe-aroma/`

## Objetivo
Criar um website estático, acessível (WCAG 2.2) e responsivo para apresentar a cafetaria, o seu menu, a sua história, os contactos, a comparação técnica de frameworks CSS e um artigo académico sobre Inteligência Artificial e Acessibilidade Web.

## Páginas do sítio
- `index.html` — página inicial e destaques do espaço
- `menu.html` — menu, cartões de bebidas e tabela geral de preços
- `historia.html` — história, valores e ambiente da cafetaria
- `contacto.html` — morada, horário e formulário de contacto/reservas
- `comparacao.html` — comparação técnica do mesmo componente em Bootstrap, Foundation e W3.CSS
- `artigo/artigo.html` — artigo sobre IA e Acessibilidade Web com estudo empírico sobre atributos `alt` (disponível também em `artigo.pdf`)

## Tecnologias e Frameworks
- **HTML5 semântico e CSS3** (folha de estilos externa em `css/estilos.css`, baseada em `docs/guia-estilo.md`)
- **Framework CSS adotada:** Bootstrap v5.3.3 (via CDN, justificada em `docs/decisao-framework.md`)
- **JavaScript (Vanilla JS):** `js/script.js` para funcionalidades interativas sem erros na consola

## Instruções de utilização
1. Clonar o repositório: `git clone https://github.com/nyxhaze999/cafe-aroma.git`
2. Abrir `index.html` no navegador ou iniciar um servidor local (ex.: extensão *Live Server* no VS Code/Codespaces ou `python -m http.server 8000`).

## Contribuição individual
- **Tiago Bilotti Nunes (`nyxhaze999`):** Criação do repositório e README, sitemap, wireframes, páginas HTML, imagens, validação no W3C e documentação da entrega, guia de estilo, folha de estilos `css/estilos.css`, ligação às 5 páginas, `aria-current` na navegação, correção da caixa de seleção do formulário, validação HTML e CSS e relatório, verificação e revisão dos elementos HTML5 semânticos modernos aplicados no código, implementação de todo o código, layout responsivo e documentação da fase E5: estrutura mobile-first com media queries, navegação flexbox, grelha CSS Grid, implementação de elementos `<picture>` para imagens responsivas, ajuste de alvos de toque (24x24 px), captura de testes de responsividade e redação da documentação, implementação completa da fase E7: desenvolvimento da página `comparacao.html` com comparação visual e técnica entre Bootstrap, Foundation e W3.CSS; redação da justificação técnica em `docs/decisao-framework.md`; execução e documentação da experiência prática com IA sobre atributos `alt` em `artigo/artigo.html`; finalização dos conteúdos de todas as páginas, correção de contraste/acessibilidade da auditoria E6 e redação da checklist e registo de contribuição, revisão geral da entrega final.
- **Brian Miguel Guerreiro Almeida (`TokoyamiShadow`):** Criação de `contacto.html` com formulário e validações, desenvolvimento de `artigo.html`, padronização acessível do `<header>` em todas as páginas, ficheiro de planeamento, checklist, contribuicao e provas de validação W3C, conferência dos rácios de contraste da secção 4 do guia de estilo, implementação de todo o código e conteúdo da fase E4: organização da pasta `artigo`, criação do artigo completo com referências e datas, formatação de formulários e tabelas, aplicação do foco visível (`:focus-visible`), testes de navegação por teclado e redação dos relatórios de teste, implementação e integração da framework Bootstrap 5.3.3, desenvolvimento dos componentes e personalizações em `css/estilos.css`, aplicação da grelha no `index.html` e `menu.html`, redação completa do artigo sobre IA e Acessibilidade em `artigo/artigo.html`, execução da auditoria de 3 páginas e criação do respetivo relatório de validação, Consolidação final do sítio Web, validação de HTML/CSS e métricas Lighthouse, finalização e exportação do artigo em PDF com declaração de utilização de IA, publicação em URL público, atualização do `README.md`, redação do guião da apresentação e criação da checklist e registo de contribuição da E8, atualização de todo o código com comentários das funcionalidades, revisão do feedback do professor e atualização do projeto consoante o feedback.

## Estrutura do repositório
- `artigo/` — artigo académico em HTML e versão em PDF
- `css/` — folha de estilos personalizada
- `js/` — scripts de interatividade
- `imagens/` — recursos gráficos vetoriais (`SVG`)
- `docs/` — planeamento, guia de estilo, decisão de framework, guião de apresentação, relatórios de auditoria/validação, checklists e registos de contribuição