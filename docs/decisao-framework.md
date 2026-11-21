# Decisão de Framework CSS — Café Aroma

**Projeto:** Café Aroma | **Framework Adotada:** Bootstrap v5.3.3 | **Fase:** E7

## 1. Contexto e Objetivo

Para estruturar os componentes visuais e a grelha responsiva do sítio **Café Aroma** sem comprometer a acessibilidade (WCAG 2.2) nem a identidade visual definida no guia de estilo (`docs/guia-estilo.md`), avaliámos três frameworks CSS: **Bootstrap v5.3.3**, **Foundation v6.8.1** e **W3.CSS v4.15**, cujas medições constam em `comparacao.html`.

## 2. Justificação da Escolha (Bootstrap v5.3.3)

A equipa decidiu adotar o **Bootstrap v5.3.3** com base em quatro fatores técnicos objetivos:

1. **Equilíbrio entre funcionalidade e independência de bibliotecas:** Ao contrário do Foundation v6.8.1 (que exige 118,4 KB de JavaScript próprio somados a 87,5 KB de jQuery), o Bootstrap 5 funciona sem dependências externas e permite carregar apenas a folha CSS (`31,8 KB` comprimida via CDN) mantendo os scripts próprios em Vanilla JS (`js/script.js`).
2. **Sistema de grelha moderno e previsível:** A grelha responsiva de 12 colunas baseada em Flexbox (`row`, `col-12`, `col-md-4`, `col-md-6`) simplificou a organização dos cartões e tabelas em `index.html` e `menu.html`, garantindo adaptação fluida entre telemóveis (360 px) e computadores (1280 px).
3. **Compatibilidade com personalização externa e variáveis CSS:** O Bootstrap permite sobrepor estilos de forma limpa através da folha `css/estilos.css` (preservando os tons castanhos `--cor-principal: #5A3825` e creme `--cor-fundo: #FFF8F0`), enquanto o W3.CSS exige classes utilitárias rígidas diretamente no HTML e carece de variáveis CSS nativas.
4. **Acessibilidade e maturidade da documentação:** A documentação oficial do Bootstrap fornece padrões validados para tabelas responsivas (`table-responsive`), cartões semânticos e estados de foco consistentes, facilitando a obtenção de 0 erros no WAVE e pontuações máximas de acessibilidade no Google Lighthouse.

## 3. Compromisso Assumido

Embora o W3.CSS apresente um ficheiro inicial mais leve (`4,9 KB` Gzip face aos `31,8 KB` do Bootstrap), o ganho em consistência visual, acessibilidade por defeito e facilidade de manutenção justifica a escolha do Bootstrap v5.3.3, mitigando o peso extra através do carregamento por CDN com *cache* no navegador.