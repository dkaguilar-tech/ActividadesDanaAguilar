/* Nombre: Dana Kissell Aguilar Martinez */
/* Asignatura: Desarrollo Web */

document.addEventListener("DOMContentLoaded", () => {
  // Inicializar íconos de Lucide
  const renderIcons = () => {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  };
  renderIcons();

  // Año actual en el pie de página
  const currentYearEl = document.getElementById("current-year");
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // Menú móvil
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  const setMenuState = (isOpen) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    mobileNav.hidden = !isOpen;
  };

  if (menuToggle && mobileNav) {
    setMenuState(false);

    menuToggle.addEventListener("click", () => {
      const isCurrentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!isCurrentlyOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setMenuState(false);
      });
    });
  }

  // Validación del formulario
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    const fields = {
      name: {
        input: document.getElementById("name"),
        error: document.getElementById("error-name"),
      },
      email: {
        input: document.getElementById("email"),
        error: document.getElementById("error-email"),
      },
      message: {
        input: document.getElementById("message"),
        error: document.getElementById("error-message"),
      },
    };

    const validateForm = () => {
      const errors = {};
      const nameVal = fields.name.input ? fields.name.input.value : "";
      const emailVal = fields.email.input ? fields.email.input.value : "";
      const messageVal = fields.message.input ? fields.message.input.value : "";

      if (!nameVal.trim()) {
        errors.name = "nombre incompleto";
      } else if (nameVal.length > 100) {
        errors.name = "Máximo 100 caracteres.";
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal.trim())) {
        errors.email = "Ingresa un correo válido.";
      }

      if (messageVal.trim().length < 10) {
        errors.message = "El mensaje debe tener al menos 10 caracteres.";
      } else if (messageVal.length > 1000) {
        errors.message = "Máximo 1000 caracteres.";
      }

      return errors;
    };

    const renderErrors = (errors) => {
      Object.keys(fields).forEach((key) => {
        const { input, error } = fields[key];
        if (!input || !error) return;

        if (errors[key]) {
          error.textContent = errors[key];
          input.classList.add("is-invalid");
        } else {
          error.textContent = "";
          input.classList.remove("is-invalid");
        }
      });
    };

    // Limpiar el estado al escribir para volver a enviar otro mensaje
    Object.values(fields).forEach(({ input }) => {
      if (!input) return;
      input.addEventListener("input", () => {
        if (formStatus) {
          formStatus.hidden = true;
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const errors = validateForm();
      renderErrors(errors);

      const isValid = Object.keys(errors).length === 0;

      if (formStatus) {
        if (isValid) {
          formStatus.textContent = "¡Gracias por escribirnos!";
          formStatus.hidden = false;
          contactForm.reset();
        } else {
          formStatus.hidden = true;
        }
      }
    });
  }
});

// Respaldo para íconos de Lucide si cargan después de DOMContentLoaded
window.addEventListener("load", () => {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
});