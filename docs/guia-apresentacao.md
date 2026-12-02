# Guião da Apresentação Oral — Café Aroma

**Unidade Curricular:** Programação Web - Cliente | **Entrega:** E8 (Entrega Final)  
**Grupo:** Tiago Bilotti Nunes (`nyxhaze999`) e Brian Miguel Guerreiro Almeida (`TokoyamiShadow`)

---

## Parte 1: Arranque, Planeamento e Estrutura Semântica (E1 a E3)

- **Enquadramento do Projeto:** Apresentação do sítio Web estático do **Café Aroma** (cafetaria de especialidade fictícia), concebido como um espaço digital acessível, responsivo e semanticamente estruturado.
- **Planeamento e Sitemap (E1–E2):** Organização de 6 páginas (`index.html`, `menu.html`, `historia.html`, `contacto.html`, `comparacao.html` e `artigo/artigo.html`), com planeamento por etapas e wireframes de baixa fidelidade em `docs/`.
- **HTML5 Semântico e Formulário (E2):** Uso de elementos semânticos (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`), um único `<h1>` por página e formulário de contacto com 6 ou mais controlos com `<label>` associado e validação nativa HTML5 (`required`, `type`, `pattern`).
- **Guia de Estilo CSS e Contraste (E3):** Folha externa `css/estilos.css`, guia de estilo em `docs/guia-estilo.md` (5+ cores e tipografia definida) e rácios de contraste validados segundo as WCAG 2.2 (≥ 4,5:1 no texto normal e ≥ 3:1 no texto grande).

---

## Parte 2: Modelo de Caixa, Layout Responsivo e Frameworks (E4 a E7)

- **Modelo de Caixa e Acessibilidade de Teclado (E4):** Espaçamentos consistentes, formatação coerente de tabelas e formulários, foco visível (`:focus-visible`) e navegação por teclado documentada em `docs/teste-teclado.md`.
- **Design Responsivo Mobile-First (E5):** Abordagem *mobile-first* com 3 pontos de rutura em *media queries* (600px, 900px e 1200px), Flexbox na navegação e CSS Grid na grelha de conteúdos, sem deslocação horizontal a 360px e 1280px, e alvos de toque ≥ 24×24 px.
- **Comparação de Frameworks CSS (E6–E7):** Apresentação de `comparacao.html` com o mesmo cartão implementado em Bootstrap 5.3.3, Foundation 6.8.1 e W3.CSS 4.15, acompanhado de tabela comparativa com critérios medidos e metodologia explicada.
- **Escolha e Personalização (E6–E7):** Adoção do Bootstrap 5.3.3 fundamentada em `docs/decisao-framework.md`, com personalizações num ficheiro CSS separado sem alterar a framework.

---

## Parte 3: Demonstração ao Vivo das Funcionalidades JS e Auditoria (E8)

- **Abertura do URL Público:** Navegação no sítio publicado no GitHub Pages (`https://nyxhaze999.github.io/cafe-aroma/`).
- **Três Funcionalidades JavaScript (`js/script.js`):**
  1. *Alternador de Alto Contraste:* Ativação do botão com ícones SVG sol/lua, alteração de tema e atualização do estado (`aria-pressed`).
  2. *Filtro Interativo da Ementa (`menu.html`):* Filtragem por categoria com atualização da região `aria-live="polite"`.
  3. *Validação Acessível do Formulário (`contacto.html`):* Demonstração da validação em JavaScript puro com mensagens de erro associadas (`aria-describedby`) e foco no campo inválido.
- **Qualidade Técnica e Lighthouse:** Verificação da ausência de erros na consola e no validador HTML/CSS do W3C, e apresentação das provas em `docs/provas-E8/` (pontuações de Acessibilidade e SEO ≥ 90 em dispositivo móvel).

---

## Parte 4: Artigo sobre IA, Declaração e Conclusões (E6–E8)

- **Artigo Académico (`artigo/artigo.html` e PDF):** Análise do contributo da IA generativa para a acessibilidade Web à luz das WCAG 2.2 e do Decreto-Lei n.º 82/2022, incluindo a declaração formal de utilização de IA.
- **Experiência Prática (Ponto 5 do Artigo):** Comparação entre textos alternativos (`alt`) gerados pelo Google Gemini 2.5 Pro e textos redig