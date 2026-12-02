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

## Estrutura do repositório
- `artigo/` — artigo académico em HTML e versão em PDF
- `css/` — folha de estilos personalizada
- `js/` — scripts de interatividade
- `imagens/` — recursos gráficos vetoriais (`SVG`)
- `docs/` — planeamento, guia de estilo, decisão de framework, guião de apresentação, relatórios de auditoria/validação, checklists e registos de contribuição