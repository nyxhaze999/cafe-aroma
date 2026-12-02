/* jshint esversion: 6 */
document.addEventListener("DOMContentLoaded", () => {
  // Menu móvel acessível
  const menuToggle = document.getElementById("menu-toggle");
  const menuPrincipal = document.getElementById("menu-principal");

  if (menuToggle && menuPrincipal) {
    menuToggle.addEventListener("click", () => {
      const estaAberto = menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute("aria-expanded", !estaAberto);
      menuPrincipal.classList.toggle("nav-ativa");

      menuToggle.setAttribute(
        "aria-label",
        estaAberto ? "Abrir menu de navegação" : "Fechar menu de navegação"
      );
    });
  }

  // 1. Alternador de alto contraste
  const contrasteBtn = document.getElementById("toggle-contraste");
  const chaveContraste = "cafe_aroma_alto_contraste";

  if (contrasteBtn) {
    const aplicarContraste = (ativo) => {
      document.documentElement.classList.toggle("alto-contraste", ativo);
      document.body.classList.toggle("alto-contraste", ativo);
      contrasteBtn.setAttribute("aria-pressed", String(ativo));
      contrasteBtn.textContent = ativo ? "Contraste normal" : "Alto contraste";

      try {
        localStorage.setItem(chaveContraste, ativo ? "1" : "0");
      } catch (_) {}
    };

    let guardado = false;
    try {
      guardado = localStorage.getItem(chaveContraste) === "1";
    } catch (_) {
      guardado = false;
    }

    aplicarContraste(guardado);

    contrasteBtn.addEventListener("click", () => {
      const estaAtivo = document.body.classList.contains("alto-contraste");
      aplicarContraste(!estaAtivo);
    });
  }

  // 2. Componente interativo: filtro de itens por categoria
  const botoesFiltro = Array.from(document.querySelectorAll("[data-filtro]"));
  const itensFiltraveis = Array.from(document.querySelectorAll("[data-categoria]"));
  const estadoFiltro = document.getElementById("estado-filtro");

  if (botoesFiltro.length > 0 && itensFiltraveis.length > 0) {
    const aplicarFiltro = (categoria) => {
      let visiveis = 0;

      itensFiltraveis.forEach((item) => {
        const catItem = item.getAttribute("data-categoria");
        const mostrar = categoria === "todos" || catItem === categoria;
        item.hidden = !mostrar;
        if (mostrar) visiveis += 1;
      });

      botoesFiltro.forEach((btn) => {
        const ativo = btn.getAttribute("data-filtro") === categoria;
        btn.setAttribute("aria-pressed", String(ativo));
      });

      if (estadoFiltro) {
        estadoFiltro.textContent =
          `A mostrar ${visiveis} ${visiveis === 1 ? "item" : "itens"}` +
          (categoria === "todos" ? "." : ` na categoria ${categoria}.`);
      }
    };

    aplicarFiltro("todos");

    botoesFiltro.forEach((btn) => {
      btn.addEventListener("click", () => {
        aplicarFiltro(btn.getAttribute("data-filtro") || "todos");
      });
    });
  }

  // 3. Validação acessível do formulário
  const formulario = document.getElementById("form-contacto");
  const feedbackForm = document.getElementById("feedback-formulario");

  if (formulario) {
    const campos = Array.from(formulario.querySelectorAll("input, select, textarea")).filter(
      (el) => !["hidden", "submit", "reset", "checkbox"].includes(el.type) && !el.disabled
    );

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

    campos.forEach((campo) => {
      campo.addEventListener("blur", () => validarCampo(campo));
      campo.addEventListener("input", () => {
        if (campo.getAttribute("aria-invalid") === "true") {
          validarCampo(campo);
        }
      });
    });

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

      if (totalErros > 0) {
        if (feedbackForm) {
          feedbackForm.hidden = false;
          feedbackForm.textContent =
            `Existem ${totalErros} ${totalErros === 1 ? "campo por corrigir" : "campos por corrigir"}.`;
        }
        if (primeiroInvalido) primeiroInvalido.focus();
        return;
      }

      if (feedbackForm) {
        feedbackForm.hidden = false;
        feedbackForm.textContent = "Formulário validado com sucesso. A mensagem foi registada.";
      }
      formulario.reset();
      campos.forEach((campo) => campo.setAttribute("aria-invalid", "false"));
    });
  }
});