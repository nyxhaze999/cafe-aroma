# Guião da Apresentação Oral — Café Aroma

**Unidade Curricular:** Programação Web - Cliente | **Fase:** E8 (Entrega Final)  
**Grupo:** Tiago Bilotti Nunes (`nyxhaze999`) e Brian Miguel Guerreiro Almeida (`TokoyamiShadow`)

---

## 1. Enquadramento e Tema (≈ 1 min)
* **Apresentação do Projeto:** Introdução ao sítio Web do **Café Aroma** (cafetaria fictícia), focando a experiência do utilizador na descoberta da ementa, história e contactos.
* **Estrutura de Páginas:** Navegação coerente composta por 5 páginas principais (`index.html`, `menu.html`, `historia.html`, `contacto.html`, `artigo/artigo.html`) e páginas auxiliares (`comparacao.html`).
* **Repositório Git:** Organização do histórico de commits, tags de controlo (`E1` a `E8`) e estrutura da documentação em `docs/`.

---

## 2. Arquitetura, Design Responsivo e Framework (≈ 1,5 min)
* **Layout Responsivo:** Implementação da abordagem *mobile-first* com 3 pontos de rutura em *media queries* (600px, 900px, 1200px), Flexbox na navegação e CSS Grid na grelha de conteúdos.
* **Validação sem Deslocação:** Ausência total de rolamento horizontal em 360 px (móvel) e 1280 px (desktop).
* **Integração de Framework CSS:** Adoção e personalização do Bootstrap 5.3.3 em ficheiro CSS separado (`css/estilos.css`), sem alteração direta da framework.
* **Estudo Comparativo:** Apresentação da análise em `comparacao.html` entre Bootstrap, Foundation e W3.CSS, fundamentando a escolha no documento `docs/decisao-framework.md`.

---

## 3. Demonstração Prática ao Vivo (≈ 1,5 min)
* **Funcionalidades JavaScript (`js/script.js`):**
  1. *Validação Acessível do Formulário:* Verificação em tempo real de campos obrigatórios com mensagens visuais e de leitores de ecrã (`aria-live`).
  2. *Componente Interativo:* Filtragem dinâmica de categorias na ementa ou acordeão de perguntas frequentes.
  3. *Alternador de Tema / Alto Contraste:* Alteração dinâmica de classes no documento com persistência visual.
* **Verificação da Consola:** Demonstração da ausência total de erros no *DevTools*.
* **Qualidade Técnica:** Apresentação da validação HTML5/CSS3 (0 erros no W3C) e pontuações do Google Lighthouse (Acessibilidade e SEO ≥ 90 em dispositivo móvel).

---

## 4. Artigo sobre IA e Acessibilidade Web (≈ 1 min)
* **Resumo e Questão Orientadora:** Síntese da investigação sobre o impacto de ferramentas generativas na otimização da acessibilidade segundo o WCAG 2.2 e Decreto-Lei n.º 82/2022.
* **Experiência Prática (Ponto 5 do Artigo):** Avaliação comparativa entre descrições de texto alternativo (`alt`) geradas por IA e redação manual para 5 imagens do projeto.
* **Limitações e Conclusões:**