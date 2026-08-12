(() => {
  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const yearEl = document.getElementById("year");
  const form = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header style on scroll
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
      });
    });
  }

  // Contact form → abre e-mail comercial
  if (form && formNote) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = new FormData(form);
      const nome = String(data.get("nome") || "").trim();
      const telefone = String(data.get("telefone") || "").trim();
      const mensagem = String(data.get("mensagem") || "").trim();

      if (!nome || !telefone || !mensagem) {
        formNote.textContent = "Preencha todos os campos para continuar.";
        formNote.classList.add("is-error");
        return;
      }

      const subject = encodeURIComponent(`Contato site Solar Sampa — ${nome}`);
      const body = encodeURIComponent(
        `Nome: ${nome}\nTelefone/WhatsApp: ${telefone}\n\nMensagem:\n${mensagem}`
      );
      window.location.href = `mailto:Ajuda@energiasolarsamp.com?subject=${subject}&body=${body}`;

      formNote.classList.remove("is-error");
      formNote.textContent = "Abrindo seu aplicativo de e-mail…";
      form.reset();
    });
  }
})();
