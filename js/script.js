/* jshint esversion: 6 */

// Aguarda que todo o DOM esteja carregado antes de associar eventos e manipular elementos
document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // Menu móvel acessível (abertura/fecho e atualização de atributos ARIA)
  // =========================================================================
  const menuToggle = document.getElementById("menu-toggle");
  const menuPrincipal = document.getElementById("menu-principal");

  if (menuToggle && menuPrincipal) {
    menuToggle.addEventListener("click", () => {
      // Verifica o estado atual do botão através do atributo aria-expanded
      const estaAberto = menuToggle.getAttribute("aria-expanded") === "true";

      // Alterna o estado acessível e a classe visual de navegação ativa
      menuToggle.setAttribute("aria-expanded", !estaAberto);
      menuPrincipal.classList.toggle("nav-ativa");

      // Atualiza o rótulo acessível conforme a próxima ação possível
      menuToggle.setAttribute(
        "aria-label",
        estaAberto ? "Abrir menu de navegação" : "Fechar menu de navegação"
      );
    });
  }

  // =========================================================================
  // 1. Alternador de alto contraste (ícones sol/lua + persistência em localStorage)
  // =========================================================================
  const contrasteBtn = document.getElementById("toggle-contraste");
  const chaveContraste = "cafe_aroma_alto_contraste";

  if (contrasteBtn) {
    // Ícones SVG inline simples para alternar visualmente entre modos
    const iconeSol =
      '<svg class="icone-tema" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="4"></circle>' +
      '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>' +
      "</svg>";

    const iconeLua =
      '<svg class="icone-tema" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
      '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>' +
      "</svg>";

    // Aplica ou remove o modo de alto contraste no documento, botão e storage
    const aplicarContraste = (ativo) => {
      document.documentElement.classList.toggle("alto-contraste", ativo);
      document.body.classList.toggle("alto-contraste", ativo);
      contrasteBtn.setAttribute("aria-pressed", String(ativo));

      // Alto contraste ativo -> mostra o sol (voltar ao modo normal)
      // Modo normal ativo -> mostra a lua (ativar alto contraste)
      contrasteBtn.innerHTML = ativo ? iconeSol : iconeLua;
      contrasteBtn.setAttribute(
        "aria-label",
        ativo ? "Desativar alto contraste (voltar ao modo normal)" : "Ativar alto contraste"
      );
      contrasteBtn.setAttribute("title", ativo ? "Modo normal" : "Alto contraste");

      // Guarda a preferência do utilizador, ignorando erros caso o storage esteja bloqueado
      try {
        localStorage.setItem(chaveContraste, ativo ? "1" : "0");
      } catch (_) {}
    };

    // Recupera a preferência guardada anteriormente ao carregar a página
    let guardado = false;
    try {
      guardado = localStorage.getItem(chaveContraste) === "1";
    } catch (_) {
      guardado = false;
    }

    aplicarContraste(guardado);

    // Alterna o estado ao clicar no botão de contraste
    contrasteBtn.addEventListener("click", () => {
      const estaAtivo = document.body.classList.contains("alto-contraste");
      aplicarContraste(!estaAtivo);
    });
  }

  // =========================================================================
  // 2. Componente interativo: filtro de itens por categoria (ex.: Menu)
  // =========================================================================
  const botoesFiltro = Array.from(document.querySelectorAll("[data-filtro]"));
  const itensFiltraveis = Array.from(document.querySelectorAll("[data-categoria]"));
  const estadoFiltro = document.getElementById("estado-filtro");

  if (botoesFiltro.length > 0 && itensFiltraveis.length > 0) {
    // Filtra os elementos visíveis, atualiza o estado dos botões e o contador acessível
    const aplicarFiltro = (categoria) => {
      let visiveis = 0;

      itensFiltraveis.forEach((item) => {
        const catItem = item.getAttribute("data-categoria");
        const mostrar = categoria === "todos" || catItem === categoria;
        item.hidden = !mostrar;
        if (mostrar) visiveis += 1;
      });

      // Marca visual e semanticamente qual o filtro ativo
      botoesFiltro.forEach((btn) => {
        const ativo = btn.getAttribute("data-filtro") === categoria;
        btn.setAttribute("aria-pressed", String(ativo));
      });

      // Atualiza a mensagem de estado (útil para leitores de ecrã e feedback visual)
      if (estadoFiltro) {
        estadoFiltro.textContent =
          `A mostrar ${visiveis} ${visiveis === 1 ? "item" : "itens"}` +
          (categoria === "todos" ? "." : ` na categoria ${categoria}.`);
      }
    };

    // Inicializa com todos os itens visíveis
    aplicarFiltro("todos");

    // Associa o clique de cada botão à respetiva categoria
    botoesFiltro.forEach((btn) => {
      btn.addEventListener("click", () => {
        aplicarFiltro(btn.getAttribute("data-filtro") || "todos");
      });
    });
  }

  // =========================================================================
  // 3. Validação acessível do formulário de contacto
  // =========================================================================
  const formulario = document.getElementById("form-contacto");
  const feedbackForm = document.getElementById("feedback-formulario");

  if (formulario) {
    // Recolhe apenas os campos interativos de dados que devem ser validados
    const campos = Array.from(formulario.querySelectorAll("input, select, textarea")).filter(
      (el) => !["hidden", "submit", "reset", "checkbox"].includes(el.type) && !el.disabled
    );

    // Valida um campo individual e atualiza aria-invalid e a mensagem associada
    const validarCampo = (campo) => {
      const valor = campo.value.trim();
      let erro = "";

      if (campo.required && !valor) {
        erro = "Este campo é obrigatório.";
      } else if (campo.type === "email" && valor && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
        erro = "Introduza um endereço de e-mail válido.";
      } else if (campo.pattern && valor && !new RegExp(`^(?:${campo.pattern})$`).test(valor)) {
        erro = campo.getAttribute("data-erro-pattern") || "O formato introduzido não é válido.";
      } else if (!campo.checkValidity()) {
        erro = campo.validationMessage || "Verifique o valor introduzido.";
      }

      campo.setAttribute("aria-invalid", String(Boolean(erro)));

      // Mostra ou esconde a mensagem de erro ligada via aria-describedby
      const idDescricao = campo.getAttribute("aria-describedby");
      if (idDescricao) {
        const msgEl = document.getElementById(idDescricao);
        if (msgEl) {
          msgEl.textContent = erro;
          msgEl.hidden = !erro;
        }
      }

      return erro;
    };

    // Valida ao sair do campo (blur) e revalida em tempo real se já estava inválido
    campos.forEach((campo) => {
      campo.addEventListener("blur", () => validarCampo(campo));
      campo.addEventListener("input", () => {
        if (campo.getAttribute("aria-invalid") === "true") {
          validarCampo(campo);
        }
      });
    });

    // Intercetar submissão para validar todos os campos antes de dar feedback
    formulario.addEventListener("submit", (event) => {
      event.preventDefault();

      let primeiroInvalido = null;
      let totalErros = 0;

      campos.forEach((campo) => {
        const erro = validarCampo(campo);
        if (erro) {
          totalErros += 1;
          if (!primeiroInvalido) primeiroInvalido = campo;
        }
      });

      // Se houver erros, apresenta resumo e move o foco para o primeiro campo inválido
      if (totalErros > 0) {
        if (feedbackForm) {
          feedbackForm.hidden = false;
          feedbackForm.textContent =
            `Existem ${totalErros} ${totalErros === 1 ? "campo por corrigir" : "campos por corrigir"}.`;
        }
        if (primeiroInvalido) primeiroInvalido.focus();
        return;
      }

      // Se tudo estiver válido, confirma registo e limpa os campos e estados de erro
      if (feedbackForm) {
        feedbackForm.hidden = false;
        feedbackForm.textContent = "Formulário validado com sucesso. A mensagem foi registada.";
      }
      formulario.reset();
      campos.forEach((campo) => campo.setAttribute("aria-invalid", "false"));
    });
  }
});